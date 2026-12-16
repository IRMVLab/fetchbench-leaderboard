import base64
from io import BytesIO
import json
import os

import numpy as np
import pytest

pytest.importorskip("fetchbench_protocol", minversion="2.1.0")
pytest.importorskip("PIL")
pytest.importorskip("flask")
pytest.importorskip("scipy")
from PIL import Image

from compare_console import PROBES, commands, measure_motion
from console_sim import (
    CASES, RAW_ACTIONS, InvalidAction, backproject, carried_pixels, hand_pose, incremental_move,
    pregrasp, retime, tool_center,
)
from robot_console import Pilot, create_app

INITIAL = np.array([-.31267, -1.19966, .05782, -2.17675, .06495, .97864, .53001])


def test_pixel_to_pregrasp():
    depth = np.full((3, 3), 0.45)
    point = backproject(depth, 1, 1, 70, np.eye(3), np.array([0., 0., 1.]))
    np.testing.assert_allclose(point, [0, 0, .55])
    np.testing.assert_allclose(tool_center(pregrasp(point, "top", 90)), [0, 0, .61])
    np.testing.assert_allclose(tool_center(pregrasp(point, "front", -15)), [-.06, 0, .55], atol=1e-10)
    for column in (True, 3, -1, 1.5):
        with pytest.raises(InvalidAction):
            backproject(depth, column, 0, 70, np.eye(3), np.zeros(3))
    depth[0, 0] = np.nan
    with pytest.raises(InvalidAction):
        backproject(depth, 0, 0, 70, np.eye(3), np.zeros(3))
    with pytest.raises(InvalidAction):
        pregrasp(point, "top", 11)


def test_observed_attachment_excludes_ambiguous_depth():
    rgb = np.zeros((10, 10, 3), dtype=np.uint8)
    rgb[1:9, 2:8, 0] = 210
    depth = np.ones((10, 10))
    depth[3, 4] = 1.3
    interior, excluded = carried_pixels(rgb, depth)
    assert excluded[1, 2] and not interior[1, 2]
    assert not interior[3, 4] and not interior[4, 4]
    assert interior[6, 4] and not excluded[0, 0]


def test_commanded_straight_translation_and_rotation_about_tip():
    move = incremental_move(INITIAL, np.array([0.06, 0., 0.]), np.zeros(3))
    measured = measure_motion(np.vstack((INITIAL, move)))
    assert measured["distance_mm"] == pytest.approx(60, abs=0.25)
    assert measured["max_from_segment_mm"] < 0.1
    endpoint = incremental_move(INITIAL, np.array([0.06, 0., 0.]), np.zeros(3), straight=False)
    endpoint_motion = measure_motion(np.vstack((INITIAL, endpoint)))
    assert endpoint_motion["distance_mm"] == pytest.approx(60, abs=0.25)
    assert endpoint_motion["max_from_segment_mm"] > 0.5
    rotate = incremental_move(INITIAL, np.zeros(3), np.radians([0., 15., 0.]))
    measured = measure_motion(np.vstack((INITIAL, rotate)))
    assert measured["angle_deg"] == pytest.approx(15, abs=0.05)
    assert measured["max_from_start_mm"] < 0.25
    for bad_path in (move, np.zeros((2, 7)), np.full((2, 7), np.nan), [INITIAL, INITIAL]):
        with pytest.raises(InvalidAction):
            retime(bad_path, INITIAL, hand_pose(move[-1]))


@pytest.mark.parametrize("case", PROBES)
def test_controlled_comparison(case):
    actions = list(commands(case, "vamp"))
    assert actions == list(commands(case, "curobo_v2_fast"))
    assert actions[0]["view"] == "external" and actions[1]["view"] == "wrist"
    assert all(action["op"] in RAW_ACTIONS for action in commands(case, "raw"))
    fixed = list(commands(case, "vamp", adjustable=False))
    assert fixed[0]["angle"] == 0 and fixed[1:] == actions[1:]
    assert not any(action["op"] == "rotate" for action in commands(case, "raw", adjustable=False))


@pytest.mark.skipif(not os.getenv("FETCHBENCH_ASSETS"), reason="needs FetchBench public assets")
def test_simulation_api_records_only_accepted_motion(tmp_path):
    pytest.importorskip("mujoco")
    pilot = Pilot(os.environ["FETCHBENCH_ASSETS"], tmp_path)
    try:
        pilot.start("desk", "raw")
        client = create_app(pilot).test_client()
        assert client.get("/").status_code == 200
        cases = client.get("/cases").get_json()
        assert len(cases) == 52 and {item["case"] for item in cases} == set(CASES)
        state = client.get("/state").get_json()
        assert set(state["images"]) == {"external", "wrist"}
        assert state["actions"] == list(RAW_ACTIONS)
        assert {"audit", "depth", "target", "holding", "pilot_pass"}.isdisjoint(state)
        assessment = create_app(pilot, assessment=True).test_client()
        assert assessment.get("/assessment").status_code == 200
        assert assessment.get("/").status_code == 404
        assert assessment.get("/cases").status_code == 404
        reset = {"frame": state["frame"], "action": {"op": "start", "case": "desk", "mode": "raw"}}
        assert assessment.post("/action", json=reset).status_code == 403
        assert assessment.get("/state").get_json()["frame"] == state["frame"]
        data = {"frame": state["frame"], "action": {"op": "home"}}
        assert client.post("/action", json=data, headers={"Origin": "http://other.local"}).status_code == 403
        assert client.get("/state", headers={"Host": "other.local"}).status_code == 400
        rejected = client.post("/action", json=data).get_json()
        assert rejected["error"] and rejected["ticks"] == 0
        assert client.post("/action", json=data).status_code == 409
        data = {"frame": rejected["frame"], "action": {"op": "rotate", "degrees": 15, "axis": "z"}}
        moved = client.post("/action", json=data).get_json()
        assert moved["error"] is None and moved["ticks"] > 0
        assert moved["images"]["wrist"] != state["images"]["wrist"]
        data = {"frame": moved["frame"], "action": {"op": "finish"}}
        finished = client.post("/action", json=data).get_json()
        assert finished["finished"] and not finished["actions"]
        assert client.post("/action", json={**data, "action": {"op": "open"}}).status_code == 400
        log = json.loads((pilot.directory / "diagnostics.json").read_text())
        assert log["attempts"] == 2 and not log["pilot_pass"] and not log["planning"]
        assert len(np.load(pilot.directory / "trajectory.npz")["qpos"]) == moved["ticks"] + 1
    finally:
        pilot.close()


@pytest.mark.skipif(not os.getenv("FETCHBENCH_ASSETS"), reason="needs FetchBench public assets")
def test_paired_vamp_and_raw_observations(tmp_path):
    pytest.importorskip("mujoco")
    pytest.importorskip("vamp")
    pytest.importorskip("vamp_adapter")
    pilot = Pilot(os.environ["FETCHBENCH_ASSETS"], tmp_path)
    try:
        raw = pilot.start("desk", "raw")
        raw_initial = pilot.sim.history[0].copy()
        client = create_app(pilot).test_client()
        state = client.post("/action", json={
            "frame": raw["frame"], "action": {"op": "start", "case": "desk", "mode": "vamp"}
        }).get_json()
        np.testing.assert_array_equal(raw_initial, pilot.sim.history[0])
        for view in ("external", "wrist"):
            # EGL can vary the final 8-bit rounding on a few pixels.
            a, b = (np.asarray(Image.open(BytesIO(base64.b64decode(record["images"][view].split(",")[1]))),
                               dtype=np.int16) for record in (raw, state))
            delta = np.abs(a - b).max(axis=2)
            assert delta.max() <= 1 and np.count_nonzero(delta) <= 32
        assert state["frame"] != raw["frame"] and "approach" in state["actions"]
        command = next(commands("desk", "vamp"))
        state = client.post("/action", json={"frame": state["frame"], "action": command}).get_json()
        assert not state["error"] and state["ticks"] > 0
        assert state["images"]["external"] != raw["images"]["external"]
        assert state["images"]["wrist"] != raw["images"]["wrist"]
        assert pilot.sim.plan_log[0]["op"] == "approach"
    finally:
        pilot.close()
