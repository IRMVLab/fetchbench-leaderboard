"""Trusted Track A Partial-PC egress checks. Compatible with the Isaac Gym Python 3.8 runtime."""
import base64
import hashlib
import json
import math
import re

import numpy as np

POLICY = "partial-camera-fk-v1"
POLICY_V2 = "partial-camera-fk-v2"
CLOSED_LOOP_POLICIES = {
    "closed_loop_vla": "closed-loop-rgb-v2",
    "agentic_rua": "closed-loop-rgbd-v2",
    "computer_use": "gui-screenshot-v1",
}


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
    if not isinstance(log, dict):
        raise ValueError("partial observation evidence must be a JSON object")
    keys = {"%s__t%d" % (t["scene_name"], t["task_id"]) for t in tasks}
    if len(tasks) != 52 or len(keys) != 52:
        raise ValueError("partial observation evidence must cover all 52 tasks")

    if track == "computer_use" and log.get("policy") != CLOSED_LOOP_POLICIES[track]:
        raise ValueError("Track E requires the screenshot policy")

    # Closed-loop sensor egress logs (Tracks C2, D and E).
    if set(log) == {"policy", "tasks"} and log.get("policy") in CLOSED_LOOP_POLICIES.values():
        expected_policy = CLOSED_LOOP_POLICIES.get(track)
        if not expected_policy or log["policy"] != expected_policy:
            raise ValueError("closed-loop observation policy does not match track")
        task_logs = log["tasks"]
        if not isinstance(task_logs, dict) or set(task_logs) != keys:
            raise ValueError("partial observation evidence must cover all 52 tasks")
        for task in tasks:
            tk = "%s__t%d" % (task["scene_name"], task["task_id"])
            rec = task_logs[tk]
            if track == "computer_use":
                if (not isinstance(rec, dict) or rec.get("cameras") != ["screen"]
                        or set(rec) != {"policy", "cameras", "queries", "sha256"}):
                    raise ValueError("Track E exposes only the rendered screen")
                evidence = task.get("screen_eval", {})
                if rec["sha256"] != evidence.get("trace_sha256") or rec["queries"] != evidence.get("turns"):
                    raise ValueError("Track E trace and decision count must match the task")
            if (not isinstance(rec, dict) or rec.get("policy") != expected_policy
                    or not re.fullmatch("[a-f0-9]{64}", str(rec.get("sha256", "")))
                    or type(rec.get("queries")) != int or rec["queries"] < 0
                    or not isinstance(rec.get("cameras"), list) or not rec["cameras"]):
                raise ValueError("invalid closed-loop observation evidence")
        return hashlib.sha256(json.dumps(log, sort_keys=True, separators=(",", ":")).encode()).hexdigest()

    # Protocol v2.0 open-loop Partial-PC egress envelope vs legacy v1.2 flat mapping
    if set(log) == {"policy", "tasks"} and log.get("policy") == POLICY_V2:
        expected_policy = POLICY_V2
        task_logs = log["tasks"]
        if not isinstance(task_logs, dict) or set(task_logs) != keys:
            raise ValueError("partial observation evidence must cover all 52 tasks")
    else:
        expected_policy = POLICY
        task_logs = log
        if set(task_logs) != keys:
            raise ValueError("partial observation evidence must cover all 52 tasks")

    for t in tasks:
        phases = task_logs["%s__t%d" % (t["scene_name"], t["task_id"])]
        if not isinstance(phases, dict):
            raise ValueError("missing Partial-PC phase evidence")
        expected = {"approach", "retrieval"} if t["pure_approach_ok"] else {"approach"}
        if track == "grasp_planning" or (track == "joint_grasp_motion" and "propose_grasps" in phases):
            expected.add("propose_grasps")
        if set(phases) != expected:
            raise ValueError("missing Partial-PC phase evidence")
        for phase, record in phases.items():
            if phase == "propose_grasps":
                solved = (bool(t.get("grasp_candidates"))
                          or (isinstance(t.get("grasp_diag"), dict) and t["grasp_diag"].get("n_so3_valid", 0) > 0))
            else:
                solved = t["pure_" + phase + "_ok"]
            if record is None and not solved:
                continue  # No request sent. Includes pre-dispatch timeout or invalid start.
            if (not isinstance(record, dict) or set(record) != {"policy", "scene_points", "target_points", "sha256"}
                    or record["policy"] != expected_policy or not re.fullmatch("[a-f0-9]{64}", record["sha256"])
                    or any(type(record[k]) != int or not 0 <= record[k] <= 1000000 for k in ("scene_points", "target_points"))
                    or (solved and (record["scene_points"] == 0 or phase == "retrieval" and record["target_points"] < 4))):
                raise ValueError("invalid Partial-PC phase evidence")
    return hashlib.sha256(json.dumps(log, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
