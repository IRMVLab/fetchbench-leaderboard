import base64
from copy import deepcopy

import numpy as np
import pytest

from partial_observation import check_partial_params, verify_partial_log
from validate_submission import adjusted_scores, public_tasks, ValidationError


def observation_request():
    cloud = np.arange(12, dtype="<f4").reshape(-1, 3)
    packed = {"count": len(cloud), "f32le": base64.b64encode(cloud).decode()}
    return {"query_id": "a" * 32, "mode": "GA-Partial-PC", "deadline_ms": 5000,
            "observation": {"kind": "Partial-PC", "scene": packed, "goal": packed,
                            "pre_offset_m": .04, "finger_m": .02},
            "q_start": [0.] * 7, "permitted_goals": [[0.] * 7]}


def test_both_masks_recompute_numerator_by_identity():
    tasks = [dict(scene_name=s, task_id=i, official_success=True, strict_cf_success=True)
             for s, i in public_tasks()]
    for task in tasks:
        if task["scene_name"] == "RigidObjTriangleShelfDesk_0" and task["task_id"] == 0:
            task.update(official_success=False, strict_cf_success=False)
    scores = adjusted_scores(tasks)
    assert scores["official_success"] == dict(count=49, denominator=50, pct=98)
    assert scores["strict_cf_success"] == dict(count=48, denominator=48, pct=100)
    with pytest.raises(ValidationError, match="52"):
        adjusted_scores(tasks[1:])


@pytest.mark.parametrize("level,field", [("params","scene_name"),("params","T_ee_obj_plan"),
                                         ("obs","cad_path"),("cloud","true_pose")])
def test_partial_egress_rejects_undeclared_metadata(level, field):
    req = deepcopy(observation_request())
    {"params":req,"obs":req["observation"],"cloud":req["observation"]["goal"]}[level][field] = "private"
    with pytest.raises(ValueError):
        check_partial_params("retrieval", req)


def test_egress_log_binds_every_attempt_including_failed_tasks():
    evidence = check_partial_params("retrieval", observation_request())
    tasks = [dict(scene_name=s, task_id=i, pure_approach_ok=True, pure_retrieval_ok=True)
             for s, i in public_tasks()]
    log = {f"{s}__t{i}": dict(approach=evidence.copy(), retrieval=evidence.copy()) for s, i in public_tasks()}
    assert len(verify_partial_log(log, tasks)) == 64
    record = next(iter(log.values()))
    record["retrieval"]["target_points"] = 0
    with pytest.raises(ValueError, match="evidence"):
        verify_partial_log(log, tasks)
    record.pop("retrieval")
    with pytest.raises(ValueError, match="phase"):
        verify_partial_log(log, tasks)


def test_log_only_partial_requires_trusted_observation_signature(tmp_path):
    import json
    import shutil
    import subprocess
    import yaml
    from audit_trajectories import audit_submission
    from generate_sample_submissions import generate
    from sign_execution_receipt import sign_receipt
    from validate_submission import load_meta, read_json

    fixture_root = tmp_path / "fixtures"
    generate(fixture_root)
    path = tmp_path / "grasp_planning" / "real"
    shutil.copytree(fixture_root / "grasp_planning/demo-canopy", path)
    (path / "trajectories.npz").unlink()
    phases = read_json(path / "execution_receipt.json")["phases"]
    (path / "execution_receipt.json").unlink()
    meta = load_meta(path)
    meta.pop("demo")
    meta.update(submission_id="real", verification_tier="tier3_log_verified")
    (path / "meta.yaml").write_text(yaml.safe_dump(meta))
    tasks = read_json(path / "per_task.json")
    key = tmp_path / "fixture.pem"
    subprocess.run(["openssl", "genpkey", "-algorithm", "ED25519", "-out", key], check=True)
    public = subprocess.check_output(["openssl", "pkey", "-in", key, "-pubout"], text=True)
    lock = {"protocol_version": "1.2", "production": {"evaluator_public_keys": {"fixture": public}}}
    with pytest.raises(ValidationError, match="evaluator receipt"):
        audit_submission(path, meta, tasks, lock=lock)
    with pytest.raises(ValidationError, match="egress log"):
        sign_receipt(path, phases, "fixture", key, lock)
    ref = check_partial_params("approach", observation_request())
    log = {}
    for task in tasks:
        evidence = {"approach":ref, "propose_grasps":ref}
        if task["pure_approach_ok"]:
            evidence["retrieval"] = ref
        log[f"{task['scene_name']}__t{task['task_id']}"] = evidence
    record = sign_receipt(path, phases, "fixture", key, lock, log)
    (path / "execution_receipt.json").write_text(json.dumps(record))
    assert audit_submission(path, meta, tasks, lock=lock) == "log"
    record["partial_observation_sha256"] = "0"*64
    (path / "execution_receipt.json").write_text(json.dumps(record))
    with pytest.raises(ValidationError, match="signature"):
        audit_submission(path, meta, tasks, lock=lock)
