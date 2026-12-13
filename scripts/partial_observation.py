"""Trusted Track A Partial-PC egress checks. Compatible with the Isaac Gym Python 3.8 runtime."""
import base64
import hashlib
import json
import math
import re

import numpy as np

POLICY = "partial-camera-fk-v1"


def xyz_count(value):
    if not isinstance(value, dict) or set(value) != {"count", "f32le"}:
        raise ValueError("expected only packed XYZ samples")
    n = value["count"]
    if type(n) != int or not 0 <= n <= 1000000 or not isinstance(value["f32le"], str) or len(value["f32le"]) != n * 16:
        raise ValueError("invalid XYZ sample count")
    raw = base64.b64decode(value["f32le"], validate=True)
    if len(raw) != n * 12 or not np.isfinite(np.frombuffer(raw, dtype="<f4")).all():
        raise ValueError("invalid XYZ coordinates")
    return n


def check_partial_params(phase, params):
    if phase not in ("approach", "retrieval") or set(params) != {
        "query_id", "mode", "deadline_ms", "observation", "q_start", "permitted_goals"
    }:
        raise ValueError("unapproved Partial-PC RPC fields")
    obs = params["observation"]
    if (params["mode"] != "GA-Partial-PC" or obs.get("kind") != "Partial-PC"
            or set(obs) != {"scene", "goal", "kind", "finger_m", "pre_offset_m"}
            or not re.fullmatch("[a-f0-9]{32}", params["query_id"])):
        raise ValueError("unapproved Partial-PC observation")
    for v in [params["deadline_ms"], obs["finger_m"], obs["pre_offset_m"]]:
        if type(v) not in (float, int) or not math.isfinite(v) or v < 0:
            raise ValueError("invalid RPC scalar")
    q, goals = np.asarray(params["q_start"]), np.asarray(params["permitted_goals"])
    if q.shape != (7,) or q.dtype.kind not in "ifu" or not np.isfinite(q).all():
        raise ValueError("invalid proprioception")
    if goals.size and (goals.ndim != 2 or goals.shape[1] != 7 or goals.dtype.kind not in "ifu" or not np.isfinite(goals).all()):
        raise ValueError("invalid authorized goals")
    if not goals.size and params["permitted_goals"] != []:
        raise ValueError("invalid empty goal list")
    n_scene, n_goal = xyz_count(obs["scene"]), xyz_count(obs["goal"])
    payload = json.dumps(params, sort_keys=True, separators=(",", ":"), allow_nan=False).encode()
    return {"policy": POLICY, "scene_points": n_scene, "target_points": n_goal,
            "sha256": hashlib.sha256(payload).hexdigest()}


def verify_partial_log(log, tasks, track="motion_planning"):
    """Bind a complete trusted evaluator egress log to the outcomes used for signing."""
    keys = {"%s__t%d" % (t["scene_name"], t["task_id"]) for t in tasks}
    if len(tasks) != 52 or len(keys) != 52 or set(log) != keys:
        raise ValueError("partial observation evidence must cover all 52 tasks")
    for t in tasks:
        phases = log["%s__t%d" % (t["scene_name"], t["task_id"])]
        expected = {"approach", "retrieval"} if t["pure_approach_ok"] else {"approach"}
        if track == "grasp_planning" or (track == "joint_grasp_motion" and "propose_grasps" in phases):
            expected.add("propose_grasps")
        if set(phases) != expected:
            raise ValueError("missing Partial-PC phase evidence")
        for phase, record in phases.items():
            solved = bool(t.get("grasp_candidates")) if phase == "propose_grasps" else t["pure_" + phase + "_ok"]
            if record is None and not solved:
                continue  # No request sent. Includes pre-dispatch timeout or invalid start.
            if (not isinstance(record, dict) or set(record) != {"policy","scene_points","target_points","sha256"}
                    or record["policy"] != POLICY or not re.fullmatch("[a-f0-9]{64}", record["sha256"])
                    or any(type(record[k]) != int or not 0 <= record[k] <= 1000000 for k in ("scene_points", "target_points"))
                    or (solved and (record["scene_points"] == 0 or phase == "retrieval" and record["target_points"] < 4))):
                raise ValueError("invalid Partial-PC phase evidence")
    return hashlib.sha256(json.dumps(log, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
