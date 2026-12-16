"""Protocol v2.0 (/52 denominator, MuJoCo backend, OMPL RRT-Connect Track B lock) regression tests."""
import json
import os
import shutil
from pathlib import Path

import numpy as np
import pytest
import yaml

import audit_trajectories as audit
import partial_observation
import source_commit
import validate_submission as checker
from build_leaderboard import build
from validate_submission import ROOT, TIER1, TIER3, ValidationError, validate_submission


def _as_tier3_copy(src: Path, dst: Path) -> Path:
    """Copy a submission dir into a Tier 3 log-only working copy for tamper tests."""
    copied = Path(shutil.copytree(src, dst))
    for name in ("maintainer.json", "execution_receipt.json", "trajectories.manifest.json", "trajectories.npz"):
        p = copied / name
        if p.exists():
            p.unlink()
    meta = yaml.safe_load((copied / "meta.yaml").read_text(encoding="utf-8"))
    meta["verification_tier"] = TIER3
    (copied / "meta.yaml").write_text(yaml.safe_dump(meta, sort_keys=False), encoding="utf-8")
    return copied


def test_real_v2_submissions_validate_and_build(tmp_path, monkeypatch):
    monkeypatch.setattr(source_commit, "verify_public_commit", lambda *args: None)
    paths = checker.submission_dirs(ROOT / "submissions")
    assert len(paths) == 74
    tracks = {}
    tier1_count = 0
    for path in paths:
        res = validate_submission(
            path,
            allow_maintainer_tier1=True,
            allow_maintainer_in_process=True,
            download=True,
        )
        assert res["meta"]["protocol_version"] == "2.0"
        assert res["meta"]["sim_backend"] == "mujoco"
        assert res["summary"]["n"] == 52
        assert res["summary"]["settle_diagnostics"]["n_dropped"] == 0
        assert "official_zxe" in res["summary"]["metrics"]
        if res["meta"]["verification_tier"] == TIER1:
            assert res["attestation"] is not None
            assert res["audit"] == "trajectory_cpu"
            tier1_count += 1
        tracks[res["meta"]["track"]] = tracks.get(res["meta"]["track"], 0) + 1
    assert tracks == {
        "motion_planning": 24,
        "grasp_planning": 18,
        "joint_grasp_motion": 15,
        "closed_loop_vla": 3,
        "agentic_rua": 4,
        "computer_use": 10,
    }
    cpu_subs = [p.name for p in paths if yaml.safe_load((p / "meta.yaml").read_text())["compute_device"] == "cpu"]
    gpu_subs = [p.name for p in paths if yaml.safe_load((p / "meta.yaml").read_text())["compute_device"] == "gpu"]
    assert len(cpu_subs) == 12 and len(gpu_subs) == 62
    assert all(name.startswith(("ompl-", "vamp-")) for name in cpu_subs)

    out = tmp_path / "leaderboard.json"
    payload = build(ROOT / "submissions", out, download=True)
    assert payload["protocol_version"] == "2.0"
    assert payload["production_ready"] is True
    assert payload["denominator"] == 52
    assert len(payload["entries"]) == 74
    assert sum(1 for e in payload["entries"] if e["meta"]["verification_tier"] == TIER1) == tier1_count


def test_v2_track_b_rrtconnect_lock_and_external_partial_pc_gate(tmp_path, monkeypatch):
    monkeypatch.setattr(source_commit, "verify_public_commit", lambda *args: None)
    # 1. Track B production lock requires ompl_rrtconnect (RRTConnect); tampering fails closed
    tb_dir = _as_tier3_copy(
        ROOT / "submissions/grasp_planning/graspgen-mesh",
        tmp_path / "grasp_planning/graspgen-mesh",
    )
    meta = yaml.safe_load((tb_dir / "meta.yaml").read_text())
    assert validate_submission(tb_dir)["meta"]["grasp_eval_meta"]["ompl_planner"] == "RRTConnect"

    meta["grasp_eval_meta"]["ompl_planner"] = "BITstar"
    (tb_dir / "meta.yaml").write_text(yaml.safe_dump(meta))
    with pytest.raises(ValidationError, match="ompl_planner"):
        validate_submission(tb_dir)

    meta["grasp_eval_meta"]["ompl_planner"] = "RRTConnect"
    meta["grasp_eval_meta"]["fixed_motion_planner_id"] = "curobo_v2_fast"
    (tb_dir / "meta.yaml").write_text(yaml.safe_dump(meta))
    with pytest.raises(ValidationError, match="fixed_motion_planner_id"):
        validate_submission(tb_dir)

    # 2. Tampering official_zxe fails closed
    mesh_copy = _as_tier3_copy(
        ROOT / "submissions/motion_planning/ompl-rrtconnect-mesh",
        tmp_path / "motion_planning/ompl-rrtconnect-mesh",
    )
    tasks = json.loads((mesh_copy / "per_task.json").read_text())
    assert tasks[0]["exact_mesh_audit"]["auditor_mesh_source"] == "fetchbench_collision_coacd"
    tasks_bad_src = json.loads((mesh_copy / "per_task.json").read_text())
    tasks_bad_src[0]["exact_mesh_audit"]["auditor_mesh_source"] = "unknown_single_hull"
    (mesh_copy / "per_task.json").write_text(json.dumps(tasks_bad_src))
    with pytest.raises(ValidationError, match="auditor_mesh_source"):
        validate_submission(mesh_copy)

    tasks[0]["official_zxe"] = not tasks[0]["official_zxe"]
    (mesh_copy / "per_task.json").write_text(json.dumps(tasks))
    with pytest.raises(ValidationError, match="official_zxe"):
        validate_submission(mesh_copy)

    # 3. Tampering upstream_assets_commit fails closed
    meta2 = yaml.safe_load((mesh_copy / "meta.yaml").read_text())
    meta2["upstream_assets_commit"] = "f" * 40
    (mesh_copy / "meta.yaml").write_text(yaml.safe_dump(meta2))
    with pytest.raises(ValidationError, match="upstream_assets_commit"):
        validate_submission(mesh_copy)

    # 4. External PR submitting unreceipted Partial-PC MUST fail closed
    partial_copy = _as_tier3_copy(
        ROOT / "submissions/joint_grasp_motion/graspgen-curobo-v2-fast-1451-partial-pc",
        tmp_path / "joint_grasp_motion/graspgen-curobo-v2-fast-1451-partial-pc",
    )
    with pytest.raises(ValidationError, match="evaluator receipt"):
        validate_submission(partial_copy, allow_maintainer_in_process=False)
    assert validate_submission(partial_copy, allow_maintainer_in_process=True)["audit"] == "log_in_process"

    # 5. Closed-loop VLA & RUA tracks enforce exact sensor mode locking
    rua_copy = _as_tier3_copy(
        ROOT / "submissions/agentic_rua/fast-rua-9b-vamp-rgbd",
        tmp_path / "agentic_rua/fast-rua-9b-vamp-rgbd",
    )
    assert validate_submission(rua_copy, allow_maintainer_in_process=True)["meta"]["mode"] == "closed-loop-rgbd"
    rua_meta = yaml.safe_load((rua_copy / "meta.yaml").read_text())
    rua_meta["mode"] = "partial-pc"
    (rua_copy / "meta.yaml").write_text(yaml.safe_dump(rua_meta))
    with pytest.raises(ValidationError, match="closed-loop-rgbd"):
        validate_submission(rua_copy, allow_maintainer_in_process=True)


def test_v2_retrieval_skip_first_frame_and_partial_v2_logs(tmp_path):
    # v2.0 retrieval_skip_first_frame: retrieval audits len(q) - 1 frames, approach audits len(q)
    q_app = np.zeros((5, 7), dtype="<f4")
    q_app[:, 5] = 1.5
    q_app[:, 3] = -1.5
    q_ret = np.zeros((6, 7), dtype="<f4")
    q_ret[:, 5] = 1.5
    q_ret[:, 3] = -1.5
    npz_path = tmp_path / "trajectories.npz"
    np.savez_compressed(
        npz_path,
        Scene_0__t0__approach=q_app,
        Scene_0__t0__retrieval=q_ret,
    )
    tasks = [{
        "scene_name": "Scene_0",
        "task_id": 0,
        "pure_approach_ok": True,
        "pure_retrieval_ok": True,
        "app_gt_mesh_col": False,
        "ret_gt_mesh_col": False,
        "exact_mesh_audit": {
            "auditor_mesh_source": "fetchbench_collision_cvx",
            "approach": {"audited_pts": 5, "col_steps": 0, "col_step": -1, "col_body": "", "max_pen_mm": 0.0},
            "retrieval": {"audited_pts": 5, "col_steps": 0, "col_step": -1, "col_body": "", "max_pen_mm": 0.0},
        },
    }]
    phases = {
        "Scene_0__t0__approach": {"q_start": q_app[0].tolist(), "q_goal": q_app[-1].tolist(),
                                  "command_sha256": audit.command_sha256(q_app)},
        "Scene_0__t0__retrieval": {"q_start": q_ret[0].tolist(), "q_goal": q_ret[-1].tolist(),
                                   "command_sha256": audit.command_sha256(q_ret)},
    }
    assert audit.audit_npz(npz_path, tasks, phases, protocol_version="2.0") == "trajectory_cpu"
    with pytest.raises(ValidationError, match="audited_pts"):
        audit.audit_npz(npz_path, tasks, phases, protocol_version="1.2")

    # v2.0 partial-camera-fk-v2 & closed-loop-rgb-v2 egress log verification
    pub_tasks = json.loads((ROOT / "protocols/public_tasks.json").read_text(encoding="utf-8"))
    mock_tasks = [{
        "scene_name": r["scene_name"],
        "task_id": r["task_id"],
        "pure_approach_ok": i % 2 == 0,
        "pure_retrieval_ok": False,
        "grasp_diag": {"n_proposed": 50, "n_so3_valid": 48},
    } for i, r in enumerate(pub_tasks)]
    v2_log = {
        "policy": "partial-camera-fk-v2",
        "tasks": {
            f"{t['scene_name']}__t{t['task_id']}": {
                "propose_grasps": {"policy": "partial-camera-fk-v2", "scene_points": 500, "target_points": 80, "sha256": "a" * 64},
                "approach": {"policy": "partial-camera-fk-v2", "scene_points": 500, "target_points": 80, "sha256": "b" * 64},
                **({"retrieval": None} if t["pure_approach_ok"] else {}),
            }
            for t in mock_tasks
        },
    }
    digest = partial_observation.verify_partial_log(v2_log, mock_tasks, track="grasp_planning")
    assert len(digest) == 64

    vla_log = {
        "policy": "closed-loop-rgb-v2",
        "tasks": {
            f"{t['scene_name']}__t{t['task_id']}": {
                "policy": "closed-loop-rgb-v2",
                "queries": 38,
                "cameras": ["cam_iso_left", "cam_wrist"],
                "sha256": "c" * 64,
            }
            for t in mock_tasks
        },
    }
    assert len(partial_observation.verify_partial_log(vla_log, mock_tasks, track="closed_loop_vla")) == 64
    with pytest.raises(ValueError, match="does not match track"):
        partial_observation.verify_partial_log(vla_log, mock_tasks, track="agentic_rua")


def test_tier1_tamper_fails_closed(tmp_path, monkeypatch):
    monkeypatch.setattr(source_commit, "verify_public_commit", lambda *args: None)
    tier1_dirs = [
        p for p in checker.submission_dirs(ROOT / "submissions")
        if yaml.safe_load((p / "meta.yaml").read_text(encoding="utf-8")).get("verification_tier") == TIER1
    ]
    if not tier1_dirs:
        pytest.skip("No Tier 1 submissions present yet")
    sample = tier1_dirs[0]
    copied = Path(shutil.copytree(sample, tmp_path / sample.parent.name / sample.name))
    # Without maintainer flag, Tier 1 must fail closed
    with pytest.raises(ValidationError, match="maintainer-only"):
        validate_submission(copied, allow_maintainer_tier1=False, download=True)
    # Tampering manifest URL must fail maintainer signature
    manifest_p = copied / "trajectories.manifest.json"
    if manifest_p.is_file():
        m = json.loads(manifest_p.read_text(encoding="utf-8"))
        m["url"] = m["url"].replace(".npz", "_tampered.npz")
        manifest_p.write_text(json.dumps(m, indent=2), encoding="utf-8")
        with pytest.raises(ValidationError, match="signature verification failed"):
            validate_submission(copied, allow_maintainer_tier1=True, download=True)
    # Tampering compute_device must fail signature verification
    copied2 = Path(shutil.copytree(sample, tmp_path / "tamper_dev" / sample.parent.name / sample.name))
    meta = yaml.safe_load((copied2 / "meta.yaml").read_text(encoding="utf-8"))
    meta["compute_device"] = "cpu" if meta.get("compute_device") == "gpu" else "gpu"
    (copied2 / "meta.yaml").write_text(yaml.safe_dump(meta, sort_keys=False), encoding="utf-8")
    with pytest.raises(ValidationError, match="signature verification failed"):
        validate_submission(copied2, allow_maintainer_tier1=True, download=True)
