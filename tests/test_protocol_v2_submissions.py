"""Protocol v2.0 (/52 denominator, MuJoCo backend, OMPL RRT-Connect Track B lock) regression tests."""
import json
import shutil
from pathlib import Path

import pytest
import yaml

import source_commit
import validate_submission as checker
from build_leaderboard import build
from validate_submission import ROOT, ValidationError, validate_submission


def test_real_v2_submissions_validate_and_build(tmp_path, monkeypatch):
    monkeypatch.setattr(source_commit, "verify_public_commit", lambda *args: None)
    paths = checker.submission_dirs(ROOT / "submissions")
    assert len(paths) == 15
    tracks = {}
    for path in paths:
        res = validate_submission(path, allow_maintainer_in_process=True)
        assert res["meta"]["protocol_version"] == "2.0"
        assert res["meta"]["sim_backend"] == "mujoco"
        assert res["summary"]["n"] == 52
        assert res["summary"]["settle_diagnostics"]["n_dropped"] == 0
        assert "official_zxe" in res["summary"]["metrics"]
        tracks[res["meta"]["track"]] = tracks.get(res["meta"]["track"], 0) + 1
    assert tracks == {"motion_planning": 12, "joint_grasp_motion": 3}

    out = tmp_path / "leaderboard.json"
    payload = build(ROOT / "submissions", out)
    assert payload["protocol_version"] == "2.0"
    assert payload["production_ready"] is True
    assert payload["denominator"] == 52
    assert len(payload["entries"]) == 15


def test_v2_track_b_rrtconnect_lock_and_external_partial_pc_gate(tmp_path, monkeypatch):
    monkeypatch.setattr(source_commit, "verify_public_commit", lambda *args: None)
    # 1. Track B production lock requires ompl_rrtconnect (RRTConnect); tampering fails closed
    tb_dir = Path(shutil.copytree(
        ROOT / "submissions/joint_grasp_motion/graspgen-curobo-v2-fast-1451-mesh",
        tmp_path / "grasp_planning/graspgen-rrtconnect-mesh",
    ))
    meta = yaml.safe_load((tb_dir / "meta.yaml").read_text())
    meta["submission_id"] = "graspgen-rrtconnect-mesh"
    meta["track"] = "grasp_planning"
    meta["grasp_eval_meta"] = {
        "fixed_motion_planner_id": "ompl_rrtconnect",
        "fixed_motion_planner_version": "fetchbench-protocol==2.0.0",
        "ompl_planner": "RRTConnect",
        "max_grasp_candidates": 200,
    }
    (tb_dir / "meta.yaml").write_text(yaml.safe_dump(meta))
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
    mesh_copy = Path(shutil.copytree(
        ROOT / "submissions/motion_planning/ompl-rrtconnect-mesh",
        tmp_path / "motion_planning/ompl-rrtconnect-mesh",
    ))
    tasks = json.loads((mesh_copy / "per_task.json").read_text())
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
    partial_copy = Path(shutil.copytree(
        ROOT / "submissions/joint_grasp_motion/graspgen-curobo-v2-fast-1451-partial-pc",
        tmp_path / "joint_grasp_motion/graspgen-curobo-v2-fast-1451-partial-pc",
    ))
    with pytest.raises(ValidationError, match="evaluator receipt"):
        validate_submission(partial_copy, allow_maintainer_in_process=False)
    assert validate_submission(partial_copy, allow_maintainer_in_process=True)["audit"] == "log_in_process"
