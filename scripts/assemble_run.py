"""Assemble trusted evaluator captures after per-frame replay of the run's CAD snapshots."""
import argparse
import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory

import numpy as np
import yaml

from audit_trajectories import ExactGTMeshAuditor, audit_npz, clear_mesh_report
from evaluator_settings import LOCKED_CONTROLLER
from fr3_model import match_goal
from sign_execution_receipt import sign_receipt
from validate_submission import (ROOT, TIER2, check_meta_rules, check_tasks, load_meta, public_tasks,
                                 read_json, require, schema_check, summarize)


def task_record(row, times, collisions):
    flags = dict(z=row["z_threshold"], x=row["x_threshold"], e=row["e_threshold"], approach_e=row["approach_e_ok"])
    app, ret = row["approach_found"], row["retrieval_found"]
    app_col, ret_col = collisions["approach"], collisions["retrieval"]
    official = flags["z"] and flags["x"]
    strict = official and flags["e"] and flags["approach_e"] and not (app_col or ret_col)
    if strict:
        bucket = "success"
    elif not app:
        bucket = "start_invalid" if row["approach_reason"] == "start_invalid" else "approach_plan_fail"
    elif app_col or not flags["approach_e"]:
        bucket = "approach_collision"
    elif ret and (ret_col or not flags["e"]):
        bucket = "retrieval_collision"
    elif not ret and row["grasp_contact"] and row["retract_contact"]:
        bucket = "retrieval_plan_fail"
    else:
        bucket = "physical_grasp_slip"
    build, ik, plan, wall = times
    return {"scene_name": row["scene_name"], "task_id": row["task_idx"],
            "category": row["label"].removeprefix("rigid_obj_"), "eval_flags": flags,
            "official_success": official, "strict_cf_success": strict, "failure_bucket": bucket,
            "pure_approach_ok": app, "pure_retrieval_ok": ret,
            "app_gt_mesh_col": app_col, "ret_gt_mesh_col": ret_col,
            "build_ms": build, "ik_ms": ik, "plan_ms": plan, "total_wall_ms": wall}


def check_capture_clock(record, budget_ms):
    """Reconcile untruncated evaluator clocks with the shared deadline and submitted wall."""
    require(record.get("controller") == LOCKED_CONTROLLER, "capture controller differs from the locked evaluator settings")
    row = record["row"]
    phases = ["approach", "retrieval"] if row["approach_found"] else ["approach"]
    clocks = record.get("rpc_clocks")
    require(isinstance(clocks, dict) and set(clocks) == set(phases), "missing or unexpected evaluator RPC clocks")
    charged = 0.0
    for phase in phases:
        clock = clocks[phase]
        require(isinstance(clock, dict) and all(type(clock.get(key)) in (float, int) and
                np.isfinite(clock[key]) and clock[key] >= 0 for key in
                ("elapsed_ms", "budget_charged_ms", "deadline_overrun_ms")), "invalid evaluator RPC clock")
        elapsed = clock["elapsed_ms"]
        used = min(elapsed, max(0.0, budget_ms - charged))
        require(abs(used - clock["budget_charged_ms"]) < 1e-6 and
                abs(elapsed - used - clock["deadline_overrun_ms"]) < 1e-6, "evaluator deadline charge differs from elapsed time")
        require(elapsed <= used or not row[phase + "_found"], "late planner path accepted")
        charged += used
    require(abs(charged - record["timing"][3]) < 1e-6, "evaluator clocks differ from task wall time")


def assemble(run, output, assets, key_id=None, private_key=None):
    meta = load_meta(run)
    schema_check("meta", meta)
    require(not meta.get("demo") and meta["track"] == "motion_planning" and meta["verification_tier"] == TIER2,
            "expected a Track A Tier 2 production capture")
    require(bool(private_key) == bool(key_id), "provide both signing arguments")
    config = read_json(run / "run.json")
    if private_key:
        source = config["planner_source"]
        require(source["commit"] == meta["commit_sha"] and source["dirty"] is False,
                "signing requires the captured clean planner build to match commit_sha")
    digest = hashlib.sha256((run / "meta.yaml").read_bytes()).hexdigest()
    require(config["meta_sha256"] == digest, "capture metadata changed")
    registry = public_tasks()
    expected = {run / "tasks" / scene / f"t{i}" / "record.json" for scene, i in registry}
    require(set((run / "tasks").glob("*/*/record.json")) == expected, "expected exactly 52 captured public tasks")
    replay = ExactGTMeshAuditor(assets)
    binding = read_json(assets / "capture_binding.json")
    require(config["run_id"] == binding["run_id"] and binding["meta_sha256"] == digest,
            "CAD replay assets belong to a different run")
    tasks, paths, evidence = [], {}, {}
    partial_log = {} if meta["mode"].endswith("Partial-PC") else None
    for scene, i in sorted(registry):
        task_dir = run / "tasks" / scene / f"t{i}"
        source = task_dir / "record.json"
        require(binding["tasks"].get(f"{scene}__t{i}") == hashlib.sha256(source.read_bytes()).hexdigest(),
                "CAD snapshot does not match captured task")
        record = read_json(source)
        if partial_log is not None:
            require(isinstance(record.get("partial_rpc"), dict), "missing trusted Partial-PC egress evidence")
            partial_log[f"{scene}__t{i}"] = record["partial_rpc"]
        check_capture_clock(record, meta["timeout_s"] * 1000)
        row = record["row"]
        require(record["run_id"] == config["run_id"] and record["meta_sha256"] == digest and
                (row["scene_name"], row["task_idx"], row["mode"]) == (scene, i, meta["mode"]),
                "capture identity mismatch")
        solved = {phase for phase in ("approach", "retrieval") if row[phase + "_found"]}
        require(solved == set(record["phases"]) == set(record["accepted_goals"]), "missing or unexpected phase evidence")
        audits = {phase: clear_mesh_report() for phase in ("approach", "retrieval")}
        with np.load(task_dir / "commands.npz", allow_pickle=False) as commands:
            require(set(commands.files) == solved, "missing or unexpected captured commands")
            for phase in sorted(solved):
                key = f"{scene}__t{i}__{phase}"
                paths[key] = commands[phase]
                evidence[key] = record["phases"][phase]
                target = record["accepted_goals"][phase]
                require(match_goal(paths[key][-1], [target["goal"]], phase, target["pre_offset_m"]) == 0,
                        f"{key}: executed endpoint misses the evaluator-authorized goal")
                audits[phase] = replay.audit_path(scene, i, phase, paths[key])
        collisions = {phase: bool(report["col_steps"]) for phase, report in audits.items()}
        task = task_record(row, record["timing"], collisions)
        task["exact_mesh_audit"] = {"auditor_mesh_source": "fetchbench_collision_cvx", **audits}
        tasks.append(task)
    if partial_log is not None:
        from partial_observation import verify_partial_log
        verify_partial_log(partial_log, tasks)
    schema_check("per_task", tasks)
    check_tasks(tasks, meta)
    summary = summarize(tasks)
    meta["timing_breakdown_ms"] = summary["timing_breakdown_ms"]
    output.parent.mkdir(exist_ok=True, parents=True)
    require(not output.exists(), "output directory already exists")
    with TemporaryDirectory(dir=output.parent) as tmp:
        folder = Path(tmp) / output.name
        folder.mkdir()
        (folder / "meta.yaml").write_text(yaml.safe_dump(meta, sort_keys=False))
        for name, obj in (("per_task", tasks), ("summary", summary)):
            (folder / f"{name}.json").write_text(json.dumps(obj, indent=2, allow_nan=False) + "\n")
        archive = folder / "trajectories.npz"
        np.savez_compressed(archive, **paths)
        audit_npz(archive, tasks, evidence)
        if private_key:
            lock = read_json(ROOT / "protocols/pack_checksums.json")
            check_meta_rules(meta, lock["production"])
            receipt = sign_receipt(folder, evidence, key_id, private_key, lock, partial_log)
            (folder / "execution_receipt.json").write_text(json.dumps(receipt, indent=2) + "\n")
        folder.rename(output)
    return summary


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("run", type=Path)
    ap.add_argument("output", type=Path)
    ap.add_argument("--assets-dir", required=True, type=Path)
    ap.add_argument("--key-id")
    ap.add_argument("--private-key", type=Path)
    args = ap.parse_args()
    result = assemble(args.run, args.output, args.assets_dir, args.key_id, args.private_key)
    label = "signed" if args.private_key else "unsigned"
    print(f"Assembled {result['n']} tasks ({label}) in {args.output}.")
