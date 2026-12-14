"""Convert a fetchbench-protocol v2.0 output directory into a validated leaderboard submission."""
import argparse
import json
import shutil
from datetime import datetime, timezone
from pathlib import Path

import yaml

from validate_submission import ROOT, TIER3, read_json, require, summarize, validate_submission

OBS_MAP = {
    "mesh": "exact-mesh",
    "exact-mesh": "exact-mesh",
    "full_pc": "full-pc",
    "full-pc": "full-pc",
    "partial_pc": "partial-pc",
    "partial-pc": "partial-pc",
    "closed_loop_rgb": "closed-loop-rgb",
    "closed-loop-rgb": "closed-loop-rgb",
    "closed_loop_rgbd": "closed-loop-rgbd",
    "closed-loop-rgbd": "closed-loop-rgbd",
}


def canonical_bucket(row):
    flags = row["eval_flags"]
    app = bool(row["pure_approach_ok"])
    ret = bool(row["pure_retrieval_ok"])
    app_col = bool(row["app_gt_mesh_col"])
    ret_col = bool(row["ret_gt_mesh_col"])
    strict = bool(row["strict_cf_success"])
    if strict:
        return "success"
    if not app:
        return "start_invalid" if row.get("failure_bucket") == "start_invalid" else "approach_plan_fail"
    if app_col or not bool(flags["approach_e"]):
        return "approach_collision"
    if ret and (ret_col or not bool(flags["e"])):
        return "retrieval_collision"
    if not ret and bool(row.get("grasp_contact_ok")) and bool(row.get("retract_contact_ok")):
        return "retrieval_plan_fail"
    return "physical_grasp_slip"


def phase_audit_5(raw, solved):
    if not solved or not isinstance(raw, dict):
        return {"audited_pts": 0, "col_steps": 0, "col_step": -1, "col_body": "", "max_pen_mm": 0.0}
    col_steps = int(raw.get("col_steps", 0))
    audited_pts = int(raw.get("audited_pts", 0))
    if col_steps == 0:
        return {"audited_pts": audited_pts, "col_steps": 0, "col_step": -1, "col_body": "", "max_pen_mm": 0.0}
    col_step = max(0, min(int(raw.get("col_step", 0)), max(0, audited_pts - 1)))
    col_steps = max(1, min(col_steps, max(1, audited_pts - col_step)))
    return {
        "audited_pts": audited_pts,
        "col_steps": col_steps,
        "col_step": col_step,
        "col_body": str(raw.get("col_body") or "unknown"),
        "max_pen_mm": round(max(0.0, float(raw.get("max_pen_mm", 0.0))), 3),
    }


def convert_tasks(raw_tasks):
    tasks = []
    for t in raw_tasks:
        flags = {
            "z": bool(t["eval_flags"]["z"]),
            "x": bool(t["eval_flags"]["x"]),
            "e": bool(t["eval_flags"]["e"]),
            "approach_e": bool(t["eval_flags"]["approach_e"]),
        }
        official = flags["z"] and flags["x"]
        official_zxe = official and flags["e"]
        app = bool(t["pure_approach_ok"])
        ret = bool(t["pure_retrieval_ok"])
        app_col = bool(t["app_gt_mesh_col"])
        ret_col = bool(t["ret_gt_mesh_col"])
        strict = official_zxe and flags["approach_e"] and not (app_col or ret_col)
        build_ms = round(float(t["build_ms"]), 6)
        ik_ms = round(float(t["ik_ms"]), 6)
        plan_ms = round(float(t["plan_ms"]), 6)
        total_wall_ms = round(build_ms + ik_ms + plan_ms, 6)
        row = {
            "scene_name": str(t["scene_name"]),
            "task_id": int(t["task_id"]),
            "category": str(t["category"]),
            "official_success": official,
            "official_zxe": official_zxe,
            "strict_cf_success": strict,
            "pure_approach_ok": app,
            "pure_retrieval_ok": ret,
            "grasp_contact_ok": bool(t.get("grasp_contact_ok", False)),
            "retract_contact_ok": bool(t.get("retract_contact_ok", False)),
            "app_gt_mesh_col": app_col,
            "ret_gt_mesh_col": ret_col,
            "eval_flags": flags,
            "failure_bucket": "",
            "build_ms": build_ms,
            "ik_ms": ik_ms,
            "plan_ms": plan_ms,
            "total_wall_ms": total_wall_ms,
            "exact_mesh_audit": {
                "auditor_mesh_source": str(t.get("auditor_mesh_source") or "fetchbench_collision_coacd"),
                "approach": phase_audit_5(t.get("app_audit"), app),
                "retrieval": phase_audit_5(t.get("ret_audit"), ret),
            },
        }
        row["failure_bucket"] = canonical_bucket(row)
        if isinstance(t.get("grasp_diag"), dict):
            row["grasp_diag"] = {
                "n_proposed": int(t["grasp_diag"]["n_proposed"]),
                "n_so3_valid": int(t["grasp_diag"]["n_so3_valid"]),
            }
        if isinstance(t.get("settle_diag"), dict):
            sd = t["settle_diag"]
            row["settle_diag"] = {
                "target_drop_z_m": float(sd.get("target_drop_z_m", 0.0)),
                "target_disp_m": float(sd.get("target_disp_m", 0.0)),
                "max_distractor_drop_z_m": float(sd.get("max_distractor_drop_z_m", 0.0)),
                "max_distractor_disp_m": float(sd.get("max_distractor_disp_m", 0.0)),
                "dropped": bool(sd.get("dropped", False)),
            }
        tasks.append(row)
    return tasks


def detect_backend(raw_backend):
    text = str(raw_backend or "").lower()
    if "isaac" in text:
        return "isaacgym", str(raw_backend)
    return "mujoco", str(raw_backend or "mujoco")


def import_run(
    run_dir: Path,
    dest_dir: Path,
    *,
    submission_id: str,
    method_name: str,
    authors: list[str],
    affiliation: str,
    paper_url: str | None,
    repo_url: str,
    commit_sha: str,
    source_ref: str = "HEAD",
    tier: str = TIER3,
    track_override: str | None = None,
    compute_device: str | None = None,
    notes: str | None = None,
    overwrite: bool = False,
):
    lock = read_json(ROOT / "protocols" / "pack_checksums.json")
    prod = lock["production"]
    src_meta = yaml.safe_load((run_dir / "meta.yaml").read_text(encoding="utf-8"))
    raw_tasks = json.loads((run_dir / "per_task.json").read_text(encoding="utf-8"))
    require(len(raw_tasks) == 52, f"expected 52 tasks in {run_dir}, got {len(raw_tasks)}")

    tasks = convert_tasks(raw_tasks)
    summary = summarize(tasks)
    track = str(track_override or src_meta["track"])
    obs = OBS_MAP[str(src_meta["observation"])]
    timeout_s = float(src_meta.get("budget_s", 60.0))
    budget_tier = "official_60s" if abs(timeout_s - 60.0) < 1e-6 else ("fast_5s" if timeout_s <= 5.0 else "custom")
    sim_backend, sim_backend_version = detect_backend(src_meta.get("backend"))
    hw = src_meta.get("hardware", {})
    gpu_raw = str(hw.get("gpu", "unknown")).split(",")[0].strip()
    date_str = str(src_meta.get("timestamp_utc", ""))[:10] or datetime.now(timezone.utc).strftime("%Y-%m-%d")

    raw_iso = str(src_meta.get("isolation_effective", src_meta.get("isolation", "in_process")))
    iso_val = "subprocess" if raw_iso == "os_subprocess" else raw_iso
    if compute_device is None:
        raw_dev = src_meta.get("compute_device")
        if raw_dev in ("cpu", "gpu"):
            compute_device = str(raw_dev)
        else:
            low_id = f"{submission_id} {method_name}".lower()
            if track == "motion_planning" and any(k in low_id for k in ("ompl", "vamp", "rrt", "bitstar", "bit*", "fcit")):
                compute_device = "cpu"
            elif gpu_raw.lower() in ("", "none", "unknown", "cpu", "n/a"):
                compute_device = "cpu"
            else:
                compute_device = "gpu"
    meta = {
        "submission_id": submission_id,
        "method_name": method_name,
        "track": track,
        "mode": obs,
        "protocol_version": "2.0",
        "sim_backend": sim_backend,
        "sim_backend_version": sim_backend_version,
        "isolation": iso_val,
        "compute_device": compute_device,
        "upstream_assets_commit": prod["upstream_assets_commit"],
        "authors": authors,
        "affiliation": affiliation,
        "paper_url": paper_url,
        "repo_url": repo_url,
        "commit_sha": commit_sha,
        "source_ref": source_ref,
        "date": date_str,
        "verification_tier": tier,
        "budget_tier": budget_tier,
        "timeout_s": int(timeout_s) if timeout_s.is_integer() else timeout_s,
        "hardware": {
            "gpu": gpu_raw,
            "cpu": str(hw.get("cpu_model", hw.get("cpu", "unknown"))),
            "num_threads": int(hw.get("cpu_threads", hw.get("num_threads", 1))),
            "ram_gb": float(hw.get("ram_gb", 0.0) or 1.0),
        },
        "fairness_declaration": {
            "online_ik_included": True,
            "zero_scene_cache": True,
            "partial_pc_no_gt_access": obs in ("partial-pc", "closed-loop-rgb", "closed-loop-rgbd"),
            "fixed_eval_client_version": prod["fixed_eval_client_version"],
        },
        "timing_breakdown_ms": summary["timing_breakdown_ms"],
    }
    if notes:
        meta["notes"] = notes
    if track == "grasp_planning":
        fixed = prod["fixed_motion_planner"]
        gm = {
            "fixed_motion_planner_id": fixed["id"],
            "fixed_motion_planner_version": fixed["version"],
            "max_grasp_candidates": fixed["max_grasp_candidates"],
        }
        if fixed.get("ompl_planner"):
            gm["ompl_planner"] = fixed["ompl_planner"]
        if fixed.get("sphere_yml_sha256"):
            gm["sphere_yml_sha256"] = fixed["sphere_yml_sha256"]
        meta["grasp_eval_meta"] = gm

    if dest_dir.exists():
        require(overwrite, f"{dest_dir} already exists (pass --overwrite to replace)")
        shutil.rmtree(dest_dir)
    dest_dir.mkdir(parents=True, exist_ok=True)
    (dest_dir / "meta.yaml").write_text(yaml.safe_dump(meta, sort_keys=False), encoding="utf-8")
    (dest_dir / "per_task.json").write_text(json.dumps(tasks, indent=2, allow_nan=False) + "\n", encoding="utf-8")
    (dest_dir / "summary.json").write_text(json.dumps(summary, indent=2, allow_nan=False) + "\n", encoding="utf-8")
    return validate_submission(dest_dir, allow_maintainer_in_process=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("run_dir", type=Path)
    ap.add_argument("dest_dir", type=Path)
    ap.add_argument("--submission-id", required=True)
    ap.add_argument("--method-name", required=True)
    ap.add_argument("--authors", nargs="+", required=True)
    ap.add_argument("--affiliation", required=True)
    ap.add_argument("--paper-url", default=None)
    ap.add_argument("--repo-url", required=True)
    ap.add_argument("--commit-sha", required=True)
    ap.add_argument("--source-ref", default="HEAD")
    ap.add_argument("--tier", default=TIER3)
    ap.add_argument("--compute-device", choices=("cpu", "gpu"), default=None,
                    help="Algorithm compute class: cpu (CPU-only, 0 GPU) or gpu (CUDA/GPU-accelerated)")
    ap.add_argument("--notes", default=None)
    ap.add_argument("--overwrite", action="store_true")
    args = ap.parse_args()
    res = import_run(
        args.run_dir,
        args.dest_dir,
        submission_id=args.submission_id,
        method_name=args.method_name,
        authors=args.authors,
        affiliation=args.affiliation,
        paper_url=args.paper_url,
        repo_url=args.repo_url,
        commit_sha=args.commit_sha,
        source_ref=args.source_ref,
        tier=args.tier,
        compute_device=args.compute_device,
        notes=args.notes,
        overwrite=args.overwrite,
    )
    m = res["summary"]["metrics"]
    print(f"Imported {args.dest_dir.parent.name}/{args.submission_id}: "
          f"Official(z&x)={m['official_success']['count']}/52 "
          f"z&x&e={m['official_zxe']['count']}/52 StrictCF={m['strict_cf_success']['count']}/52")


if __name__ == "__main__":
    main()
