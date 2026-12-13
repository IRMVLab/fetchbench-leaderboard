"""Generate deterministic synthetic examples of the submission format."""
import argparse
import io
import json
import zipfile
from pathlib import Path

import numpy as np
import yaml

from audit_trajectories import command_sha256
from validate_submission import ROOT, TIER2, TIER3, public_tasks, read_json, require, summarize


FIXTURES = [
    ("motion_planning", "demo-atlas", "Atlas RRT", "GA-Mesh", TIER2, "NVIDIA RTX 4090", 0.5, 29),
    ("motion_planning", "demo-orbit", "Orbit Planner", "GA-Mesh", TIER3, "NVIDIA A100", 1.4, 33),
    ("grasp_planning", "demo-canopy", "Canopy Grasp", "GraspGen-Partial-PC", TIER2, "NVIDIA L40S", 1.2, 26),
    ("joint_grasp_motion", "demo-vector", "Vector Joint", "GraspGen-Full-PC", TIER2, "NVIDIA RTX 4090", 3.5, 38),
]


def write_npz(path, trajectories):
    with zipfile.ZipFile(path, "w") as archive:
        for name, samples in sorted(trajectories.items()):
            payload = io.BytesIO()
            np.lib.format.write_array(payload, samples, allow_pickle=False)
            info = zipfile.ZipInfo(f"{name}.npy")
            archive.writestr(info, payload.getvalue(), compress_type=zipfile.ZIP_DEFLATED, compresslevel=6)


def generate(root):
    registry = public_tasks()
    locks = read_json(ROOT / "protocols" / "pack_checksums.json")
    profile = locks["demo"]
    for method_index, (track, slug, name, mode, tier, gpu, scale, n_success) in enumerate(FIXTURES):
        path = root / track / slug
        path.mkdir(parents=True, exist_ok=True)
        require(not path.is_symlink() and not path.parent.is_symlink(), "fixture path must be a real directory")
        if (path / "meta.yaml").exists():
            require(yaml.safe_load((path / "meta.yaml").read_text()).get("demo") is True,
                    f"would overwrite real submission {path}")
        rng = np.random.default_rng(1031 + method_index)
        order = rng.permutation(52)
        failures = ["physical_grasp_slip", "retrieval_plan_fail", "approach_plan_fail", "start_invalid",
                    "approach_collision", "retrieval_collision"]
        tasks, trajectories, phases = [], {}, {}
        for index, ((scene, task_id), category) in enumerate(registry.items()):
            rank = int(order[index])
            bucket = "success" if rank < n_success else failures[(rank - n_success) % len(failures)]
            # Atlas has zero mesh intersection, with disturbance-only collision buckets.
            app_col = bucket == "approach_collision" and method_index != 0
            ret_col = bucket == "retrieval_collision" and method_index != 0
            app = bucket not in ("approach_plan_fail", "start_invalid")
            ret = bucket in ("success", "retrieval_collision")
            strict = bucket == "success"
            official = strict or (bucket == "retrieval_collision" and rank % 2 == 0)
            factor = scale * (1 + index / 104)
            build, ik, plan = (round(factor * value, 9) for value in (83, 104, 415))
            task = {
                "scene_name": scene, "task_id": task_id, "category": category,
                "official_success": official, "strict_cf_success": strict,
                "pure_approach_ok": app, "pure_retrieval_ok": ret,
                "app_gt_mesh_col": app_col, "ret_gt_mesh_col": ret_col,
                "failure_bucket": bucket, "build_ms": build, "ik_ms": ik, "plan_ms": plan,
                "total_wall_ms": build + ik + plan,
                "eval_flags": {"z": official, "x": official, "e": bucket not in ("approach_collision", "retrieval_collision"),
                               "approach_e": bucket != "approach_collision"},
            }
            if track == "grasp_planning":
                task["grasp_candidates"] = [
                    {"translation_m": [0.45, 0.02, 0.32], "rotation": [[1, 0, 0], [0, 1, 0], [0, 0, 1]]}
                ] if app else []
            tasks.append(task)
            q0 = np.array([0.0, -0.3, 0.0, -1.95, 0.0, 1.75, 0.6]) + rng.uniform(-0.1, 0.1, 7)
            q1 = q0 + rng.uniform(-0.15, 0.15, 7)
            q2 = q1 + rng.uniform(-0.15, 0.15, 7)
            for phase, found, start, goal in (("approach", app, q0, q1), ("retrieval", ret, q1, q2)):
                if found:
                    key = f"{scene}__t{task_id}__{phase}"
                    samples = np.linspace(start, goal, 20, dtype=np.float32)
                    trajectories[key] = samples
                    phases[key] = {"q_start": start.tolist(), "q_goal": goal.tolist(),
                                   "command_sha256": command_sha256(samples)}
        summary = summarize(tasks)
        expected_pack = "ga_pack" if mode.startswith("GA-") else "graspgen_pack"
        meta = {
            "submission_id": slug, "method_name": name, "track": track, "mode": mode,
            "authors": ["Leaderboard demonstration"], "affiliation": "Synthetic fixture",
            "paper_url": None, "repo_url": "https://github.com/princeton-vl/FetchBench-CORL2024",
            "commit_sha": locks["upstream_commit"], "date": "2026-12-10", "verification_tier": tier,
            "budget_tier": "fast_5s" if method_index % 2 == 0 else "official_60s",
            "timeout_s": 5 if method_index % 2 == 0 else 60, "demo": True,
            "hardware": {"gpu": gpu, "cpu": "Demo CPU", "num_threads": 8, "ram_gb": 32},
            "fairness_declaration": {"online_ik_included": True, "zero_scene_cache": True,
                                     "partial_pc_no_gt_access": mode.endswith("Partial-PC"),
                                     "fixed_eval_client_version": profile["fixed_eval_client_version"]},
            "pack_sha256": {key: digest if key in (expected_pack, "frozen_ik_pack") else None
                            for key, digest in profile["packs"].items()},
            "timing_breakdown_ms": summary["timing_breakdown_ms"],
        }
        if track == "grasp_planning":
            planner = profile["fixed_motion_planner"]
            meta["grasp_eval_meta"] = {
                "fixed_motion_planner_id": planner["id"], "fixed_motion_planner_version": planner["version"],
                "max_grasp_candidates": planner["max_grasp_candidates"], "so3_orthogonality_max_err": 0.0,
            }
        (path / "meta.yaml").write_text(yaml.safe_dump(meta, sort_keys=False), encoding="utf-8")
        for filename, data in (("per_task.json", tasks), ("summary.json", summary)):
            (path / filename).write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
        if tier == TIER2:
            receipt = {"key_id": "demo", "phases": phases}
            (path / "execution_receipt.json").write_text(json.dumps(receipt, indent=2) + "\n", encoding="utf-8")
            write_npz(path / "trajectories.npz", trajectories)
        print(f"Generated {track}/{slug}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--submissions-dir", type=Path, default=ROOT / "submissions")
    generate(parser.parse_args().submissions_dir)
