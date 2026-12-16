"""Reconstruct evaluation flags and mesh contacts from the saved Track E positions, offline."""

import argparse
import os
from pathlib import Path

import numpy as np

import fetchbench_protocol as fb
from console_sim import FR3_Q_MAX, FR3_Q_MIN, hand_pose
from track_e_report import collect, lines, save
from validate_submission import read_json, require


def peak_joint_violation(qpos, actions):
    """Locate peak measured joint excess without changing the SDK audit decision."""
    q = qpos[:, :7]
    excess = np.maximum(FR3_Q_MIN - q, q - FR3_Q_MAX)
    tick, j = map(int, np.unravel_index(excess.argmax(), excess.shape))
    if excess[tick, j] <= 0:
        return None
    event = next((a for a in actions if a["ticks"] >= tick), None) if tick else None
    return dict(tick=tick, joint=j + 1, value_rad=float(q[tick, j]),
                side="lower" if q[tick, j] < FR3_Q_MIN[j] else "upper",
                overshoot_rad=float(excess[tick, j]),
                sequence=event["sequence"] if event else None, action=event["action"] if event else None)


def evaluate_trajectory(env, auditor, directory):
    diag = read_json(directory / "diagnostics.json")
    with np.load(directory / "trajectory.npz", allow_pickle=False) as record:
        qpos = record["qpos"]
    require(np.array_equal(qpos[0], env._data.qpos), f"{directory}: initial state mismatch")
    split = diag["grasp_frame"]
    if split is None:
        split = len(qpos) - 1
    approach_e = True
    for i, state in enumerate(qpos):
        env._data.qpos[:] = state
        env._mj.mj_kinematics(env._model, env._data)
        if i and i <= split:
            approach_e &= bool(env.eval_state().e)
        if i == split:
            target = env._data.body("target_obj")
            pose = np.eye(4)
            pose[:3, :3] = target.xmat.reshape(3, 3)
            pose[:3, 3] = target.xpos
            attachment = np.linalg.solve(hand_pose(state[:7]), pose)
    flags = env.eval_state()
    computed = {"lift": bool(flags.z), "retrieved": bool(flags.x),
                "disturbance_ok": bool(flags.e), "approach_disturbance_ok": approach_e}
    changed = [k for k, v in computed.items() if v != diag[k]]
    counts = {}
    for phase, path in (("approach", qpos[:split+1]), ("retrieval", qpos[split:])):
        if phase == "retrieval" and len(path) == 1:
            continue
        params = {} if phase == "approach" else dict(
            carried_mesh_path=env._carried_mesh_path, hand_from_object=attachment)
        report = auditor.audit_phase(phase, path[:, :7], env._gt_static_ret, fingers=path[:, 7:9],
                                     num_threads=2, **params)
        prior = diag["audit"][phase]
        counts[phase] = dict(original=prior["col_steps"], reconstructed=report.col_steps)
        if bool(report.col_steps) != bool(prior["col_steps"]):
            changed.append(phase + "_collision")
        if report.limit_violated != prior["limit_violated"]:
            changed.append(phase + "_limits")
    peak = peak_joint_violation(qpos, lines(directory / "actions.jsonl"))
    return dict(flags=computed, changed=changed, collision_frames=counts, states=len(qpos), peak_limit=peak)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path)
    parser.add_argument("--assets-root", type=Path, default=os.getenv("FETCHBENCH_ASSETS"))
    args = parser.parse_args()
    if not args.assets_root:
        parser.error("Set FETCHBENCH_ASSETS or --assets-root")
    groups = collect(args.root)
    env = fb.MuJoCoSimBackend(assets_root=args.assets_root, camera_width=512, camera_height=512)
    results = []
    limits = {profile: [] for profile in groups}
    try:
        for profile, group in groups.items():
            for (scene, task), (row, detail) in group.items():
                env.load_scene(scene, 4, fb.ObservationKind.PARTIAL_PC)
                env.reset_task(task)
                # The live runner creates a new mesh auditor for each episode.
                result = evaluate_trajectory(env, fb.ExactAuditor(), args.root / detail["path"])
                results.append(dict(profile=profile, scene_name=scene, task_id=task, **result))
                if detail["limit_violation"]:
                    limits[profile].append(dict(scene_name=scene, task_id=task,
                                                strict_cf_success=row["strict_cf_success"],
                                                peak=result["peak_limit"]))
    finally:
        env.close()
    require(results, "no completed episodes")
    total = dict(episodes=len(results), states=sum(r["states"] for r in results),
                 changed_flags=sum(bool(r["changed"]) for r in results),
                 changed_frame_counts=sum(any(v["original"] != v["reconstructed"]
                                               for v in r["collision_frames"].values()) for r in results))
    print(total)
    save(args.root / "recheck.json", dict(totals=total, episodes=results))
    save(args.root / "joint_limits.json", limits)
    require(not total["changed_flags"], "offline recomputation differs, inspect recheck.json")


if __name__ == "__main__":
    main()
