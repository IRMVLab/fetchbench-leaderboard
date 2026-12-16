"""Track E evidence is separate from direct robot-tool and VLA submissions."""

import copy
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys

import numpy as np
import pytest

import validate_submission as check
from partial_observation import verify_partial_log
import track_e_report
from track_e_report import POLICY, check_trace, export_profile, score


def test_mixed_screen_clients_and_planner_configurations(tmp_path, monkeypatch):
    sources = ["freefall", "codex"]
    configs = [{"joint_limits": "fr3_all_joints_v1"}] * 2
    registry = {("scene", i): "on_table" for i in range(2)}
    for _, i in registry:
        path = tmp_path / "codex" / "E2" / str(i) / "result.json"
        path.parent.mkdir(parents=True)
        path.touch()

    def episode(root, path, profile):
        i = int(path.parent.name)
        return (dict(scene_name="scene", task_id=i, category="on_table"),
                dict(model="model", sdk="sdk", backend="sim", source=sources[i], vamp_identity=configs[i]))

    monkeypatch.setattr(track_e_report, "public_tasks", lambda: registry)
    monkeypatch.setattr(track_e_report, "read_episode", episode)
    with pytest.raises(check.ValidationError, match="mixed source"):
        track_e_report.collect(tmp_path)
    sources[1] = "freefall"
    assert len(track_e_report.collect(tmp_path)["E2"]) == 2
    configs[1] = None
    with pytest.raises(check.ValidationError, match="mixed VAMP"):
        track_e_report.collect(tmp_path)


@pytest.mark.skipif(not os.getenv("FREEFALL_SRC"), reason="needs a Freefall checkout")
def test_freefall_screen_only_commands():
    # The provider can require a newer Python than the simulator.
    env = dict(os.environ, PYTHONPATH=os.pathsep.join(
        (os.environ["FREEFALL_SRC"], str(Path(track_e_report.__file__).parent))))
    subprocess.run([os.environ.get("FREEFALL_PYTHON", sys.executable), "-c", r'''
from track_e_freefall import parse_decision
assert parse_decision('click 0 0\nclick 1439 839\nnote "test"') == {
    "clicks": [{"x": 0, "y": 0}, {"x": 1439, "y": 839}], "memory": "test"}
assert parse_decision('done "stop"') == {"clicks": [], "memory": "stop"}
assert len(parse_decision('note "' + "a"*450 + '"')["memory"]) == 400
assert len(parse_decision("click 3 4\n" * 8)["clicks"]) == 8
for invalid in ["click 3 4\n"*9, "click 1 2 right", "double 10 20", "click 1440 840", "click #2",
                "click 0 0\npress Enter", 'note "a"\nclick 1 1', 'type "text"', "click -1 3", "hello"]:
    try:
        parse_decision(invalid)
    except ValueError:
        continue
    raise AssertionError(invalid)
'''], env=env, check=True)


def example_profile():
    path = check.ROOT / "submissions/agentic_rua/fast-rua-9b-vamp-rgbd"
    meta = check.load_meta(path)
    meta.update(track="computer_use", mode="gui-vamp", timeout_s=300)
    return meta


def test_peak_joint_violation_identifies_executed_action():
    pytest.importorskip("fetchbench_protocol")
    from track_e_recheck import FR3_Q_MAX, FR3_Q_MIN, peak_joint_violation
    q = np.tile((FR3_Q_MIN + FR3_Q_MAX)/2, (4, 1))
    actions = [dict(sequence=i+1, ticks=t, action=dict(op=op))
               for i, (t, op) in enumerate([(1, "step"), (1, "home"), (3, "rotate")])]
    assert peak_joint_violation(q, actions) is None
    q[1, 5] = FR3_Q_MAX[5] + 0.001
    assert peak_joint_violation(q, actions)["sequence"] == 1
    q[2, 1] = FR3_Q_MIN[1] - 0.002
    peak = peak_joint_violation(q, actions)
    assert (peak["joint"], peak["side"], peak["tick"], peak["sequence"]) == (2, "lower", 2, 3)
    assert peak["overshoot_rad"] == pytest.approx(0.002)


def test_evidence_required_and_bound_to_profile(tmp_path):
    meta = example_profile()
    lock = check.read_json(check.ROOT / "protocols/pack_checksums.json")["production"]
    check.schema_check("meta", meta)
    check.check_meta_rules(meta, lock)
    for change in (dict(mode="closed-loop-rgbd"), dict(track="joint_grasp_motion"), dict(timeout_s=60)):
        with pytest.raises(check.ValidationError):
            check.check_meta_rules({**meta, **change}, lock)

    group = {}
    for (scene, task), category in check.public_tasks().items():
        run = dict(scene_name=scene, task_id=task, category=category, elapsed_s=300.02,
                   passed=False, reason="timeout", grasped=True)
        diag = dict(ticks=10, audit={p: dict(col_steps=0, limit_violated=False) for p in ("approach", "retrieval")},
                    holding=True, lift=True, retrieved=True, disturbance_ok=True, approach_disturbance_ok=True,
                    pilot_pass=True, settling={"dropped": False})
        evidence = dict(mode="gui-vamp", turns=1, clicks=2, commands=1, ticks=10, end="timeout",
                        trace_sha256=hashlib.sha256(f"{scene}/{task}".encode()).hexdigest())
        group[scene, task] = score(run, diag, evidence), {}
    export_profile(tmp_path, "E2", group)
    dest = tmp_path / "evidence/E2"
    tasks = check.read_json(dest / "per_task.json")
    assert all(t["eval_flags"]["x"] and t["eval_flags"]["z"] and not t["official_success"] for t in tasks)
    assert all(t["total_wall_ms"] == 300000 for t in tasks)
    for changes in ({"mode": "gui-basic"}, {"turns": 0}, {"commands": 3}, {"end": "tick_limit"}):
        altered = copy.deepcopy(tasks)
        altered[0]["screen_eval"].update(changes)
        with pytest.raises(check.ValidationError):
            check.check_tasks(altered, meta)
    log = check.read_json(dest / "screen_log.json")
    for changes in ({"cameras": ["screen", "depth"]}, {"queries": 2}, {"sha256": "a"*64}, {"extra": 1}):
        altered = copy.deepcopy(log)
        next(iter(altered["tasks"].values())).update(changes)
        with pytest.raises(ValueError):
            verify_partial_log(altered, tasks, "computer_use")
    assert log["policy"] == POLICY
    with pytest.raises(ValueError):
        verify_partial_log(log, tasks, "agentic_rua")
    with pytest.raises(check.ValidationError):
        check.check_tasks(tasks, {**meta, "track": "agentic_rua"})
    del tasks[0]["screen_eval"]
    with pytest.raises(check.ValidationError):
        check.check_tasks(tasks, meta)


def test_verify_screenshot_click_and_command(tmp_path):
    np.savez_compressed(tmp_path / "trajectory.npz", qpos=np.zeros((2, 9)))
    for i in (0, 1):
        (tmp_path / f"screen-{i:03d}.png").write_bytes(bytes([i]))
    clicks = [{"x": 1439, "y": 839}]
    run = dict(profile="E1", reason="finish", turns=1, commands=1, ticks=1, usage={})
    mouse = dict(turn=1, clicks=clicks, executed=1, commands=1, ticks=1, sha256=hashlib.sha256(b"\x01").hexdigest())
    client = dict(turn=1, decision={"clicks": clicks}, usage={})
    action = dict(sequence=1, source="screen", action={"op": "step"}, ticks=1, error=None)
    diag = dict(ticks=1, attempts=1)
    for key, record in [("client", client), ("mouse", mouse), ("actions", action)]:
        (tmp_path / f"{key}.jsonl").write_text(json.dumps(record))
    evidence, _, _ = check_trace(tmp_path, run, diag)
    assert evidence["clicks"] == 1
    (tmp_path / "screen-001.png").write_bytes(b"wrong")
    with pytest.raises(check.ValidationError, match="screenshot"):
        check_trace(tmp_path, run, diag)
    (tmp_path / "actions.jsonl").write_text(json.dumps({**action, "action": {"op": "home"}}))
    with pytest.raises(check.ValidationError, match="robot command"):
        check_trace(tmp_path, run, diag)


@pytest.mark.skipif(not shutil.which("google-chrome"), reason="needs Chrome")
def test_track_switching_in_offline_site():
    playwright = pytest.importorskip("playwright.sync_api")
    with playwright.sync_playwright() as engine:
        browser = engine.chromium.launch(channel="chrome", headless=True)
        try:
            page = browser.new_page()
            page.route("https://**/*", lambda route: route.abort())
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            url = (check.ROOT / "site/index.html").as_uri()
            page.goto(url + "?track=computer_use&mode=gui-vamp&lang=zh")
            page.wait_for_selector("#rows td", timeout=5000)
            assert page.locator("#screen-modes").is_visible()
            assert page.locator("#screen-modes [aria-pressed=true]").get_attribute("data-mode") == "gui-vamp"
            assert page.locator(".showcase-section").is_visible()
            assert "E2" in page.locator("#slice-spec").inner_text()
            assert page.locator(".replay-guide").get_attribute("href").endswith("/main/track_e/README_CN.md")
            page.locator("[data-mode=gui-basic]").click()
            assert "E1" in page.locator("#slice-spec").inner_text()
            page.locator("#track-a").click()
            assert page.locator(".replay-guide").count() == 0
            assert page.locator("#screen-modes").is_hidden()
            assert page.locator("#mode-tabs").is_visible()
            assert page.locator(".showcase-section").is_visible()
            page.goto(url + "?track=computer_use&mode=closed-loop-rgbd")
            page.wait_for_selector("#rows td", timeout=5000)
            assert "E1" in page.locator("#slice-spec").inner_text()
            assert not errors
        finally:
            browser.close()
