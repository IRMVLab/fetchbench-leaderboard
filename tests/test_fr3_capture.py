import numpy as np
import pytest

from assemble_run import check_capture_clock, task_record
from evaluator_settings import LOCKED_CONTROLLER
from audit_trajectories import ExactGTMeshAuditor, audit_npz, clear_mesh_report, command_sha256
from fr3_model import MODEL, Q_MIN, Q_MAX, collision_poses, load_chain
from validate_submission import ValidationError


@pytest.mark.parametrize("j6,allowed", [(0., False), (4., True), (.5445, True), (4.5169, True)])
def test_real_fr3_joint6_through_npz(tmp_path, j6, allowed):
    q = np.array([[0, -.4, 0, -1.6, 0, j6, .6]], dtype="<f4")
    key = "RigidObjDesk_0__t0__approach"
    archive = tmp_path / "trajectories.npz"
    np.savez(archive, **{key: q})
    row = dict(scene_name="RigidObjDesk_0", task_id=0, pure_approach_ok=True, pure_retrieval_ok=False)
    phase = {key: {"q_start": q[0], "q_goal": q[-1], "command_sha256": command_sha256(q)}}
    if allowed:
        assert audit_npz(archive, [row], phase) == "trajectory_cpu"
    else:
        with pytest.raises(ValidationError, match="FR3 joint limit"):
            audit_npz(archive, [row], phase)


def test_robot_asset_identity_and_fk(tmp_path):
    bad = tmp_path / "robot.urdf"
    bad.write_bytes(MODEL.read_bytes() + b" ")
    with pytest.raises(ValueError, match="pinned"):
        load_chain(bad)
    np.testing.assert_allclose(Q_MIN, [-2.7437,-1.7837,-2.900,-3.0421,-2.8065,.5445,-3.0159])
    np.testing.assert_allclose(Q_MAX, [2.7437,1.7837,2.900,-.1518,2.8065,4.5169,3.0159])
    poses = collision_poses([0]*7, [.01, .03], np.eye(4))
    hand = poses["panda_hand"]
    np.testing.assert_allclose(poses["carried_object"], hand)
    for side, y in (("left", .01), ("right", -.03)):
        local = np.linalg.inv(hand) @ poses["panda_" + side + "finger"]
        np.testing.assert_allclose(local[:3, 3], [0, y, .0584], atol=1e-9)
    assert np.linalg.det(poses["panda_rightfinger"][:3,:3]) == pytest.approx(1)


def test_official_and_strict_use_separate_evidence():
    row = dict(scene_name="RigidObjDesk_0", task_idx=0, label="rigid_obj_on_table",
               z_threshold=True, x_threshold=True, e_threshold=True, approach_e_ok=True,
               approach_found=True, retrieval_found=True, grasp_contact=True, retract_contact=True)
    record = task_record(row, [2, 3, 4, 9], {"approach": False, "retrieval": True})
    assert record["official_success"] and not record["strict_cf_success"]
    assert record["failure_bucket"] == "retrieval_collision"
    assert record["ik_ms"] == 3 and record["total_wall_ms"] == 9


def test_capture_preserves_full_rpc_elapsed_and_refuses_late_paths():
    record = {
        "controller": dict(LOCKED_CONTROLLER),
        "row": {"approach_found": True, "retrieval_found": False},
        "timing": [5, 20, 35, 60],
        "rpc_clocks": {
            "approach": {"elapsed_ms": 40, "budget_charged_ms": 40, "deadline_overrun_ms": 0},
            "retrieval": {"elapsed_ms": 30, "budget_charged_ms": 20, "deadline_overrun_ms": 10},
        },
    }
    check_capture_clock(record, 60)
    record["row"]["retrieval_found"] = True
    with pytest.raises(ValidationError, match="late planner path"):
        check_capture_clock(record, 60)
    record["row"]["retrieval_found"] = False
    record["rpc_clocks"]["retrieval"]["deadline_overrun_ms"] = 0
    with pytest.raises(ValidationError, match="deadline charge"):
        check_capture_clock(record, 60)
    record["controller"]["attach_object_z_offset"] = .007
    with pytest.raises(ValidationError, match="locked evaluator settings"):
        check_capture_clock(record, 60)


def test_replay_loads_all_uv_mapped_collision_triangles_without_textures(tmp_path):
    trimesh = pytest.importorskip("trimesh")
    # FetchBench desk meshes have texture coordinates, multiple groups and optional materials.
    obj = tmp_path / "desk.obj"
    obj.write_text("v 0 0 0\nv 1 0 0\nv 0 1 0\nv 2 0 0\nv 3 0 0\nv 2 1 0\n"
                   "vt 0 0\nvt 1 0\nvt 0 1\n"
                   "usemtl desk\nf 1/1 2/2 3/3\nusemtl wall\nf 4/1 5/2 6/3\n")
    replay = object.__new__(ExactGTMeshAuditor)
    replay.root, replay.trimesh, replay.meshes = tmp_path, trimesh, {}
    mesh = replay.mesh(obj.name)
    assert len(mesh.faces) == 2
    np.testing.assert_allclose(mesh.bounds, [[0, 0, 0], [3, 1, 0]])
    assert mesh.visual.kind != "texture"


@pytest.fixture
def single_command_audit(tmp_path):
    q = np.array([[0, -.4, 0, -1.6, 0, 2., .6]], dtype="<f4")
    key = "example__t0__approach"
    archive = tmp_path / "commands.npz"
    np.savez(archive, **{key: q})
    trace = {key: {"q_start": q[0], "q_goal": q[-1], "command_sha256": command_sha256(q)}}
    task = dict(scene_name="example", task_id=0, pure_approach_ok=True, pure_retrieval_ok=False,
                app_gt_mesh_col=False, ret_gt_mesh_col=False, exact_mesh_audit={
                    "auditor_mesh_source": "fetchbench_collision_cvx", "retrieval": clear_mesh_report(),
                    "approach": clear_mesh_report(1)})
    return archive, trace, task


@pytest.mark.parametrize("detail,reason", [
    ({"audited_pts": 2}, "executed frame count"),
    ({"col_step": 0}, "clear phase"),
    ({"col_steps": 1, "col_body": "panda_hand"}, "frame counts"),
])
def test_cpu_rejects_inconsistent_mesh_diagnostics(single_command_audit, detail, reason):
    archive, trace, task = single_command_audit
    task["exact_mesh_audit"]["approach"].update(detail)
    with pytest.raises(ValidationError, match=reason):
        audit_npz(archive, [task], trace)


def test_exact_gate_recomputes_claimed_contact_details(single_command_audit):
    archive, trace, task = single_command_audit
    contact = dict(audited_pts=1, col_step=0, col_steps=1, col_body="panda_hand", max_pen_mm=0.0)
    task["exact_mesh_audit"]["approach"] = contact.copy()
    task["app_gt_mesh_col"] = True

    class Replay:
        def audit_path(self, scene_name, task_id, phase, q):
            return contact

    assert audit_npz(archive, [task], trace, Replay()) == "exact_gt_mesh"
    task["exact_mesh_audit"]["approach"]["col_body"] = "carried_goal"
    with pytest.raises(ValidationError, match="diagnostics differ from replay"):
        audit_npz(archive, [task], trace, Replay())
