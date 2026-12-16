"""No paid requests. Verify the real DSH and Freefall dispatch paths with scripted replies."""
from contextlib import contextmanager
import hashlib
import json
import os
from pathlib import Path
import shutil

import pytest

from track_e_report import export_profile, lines, score
from track_e_time_audit import deadline, estimated_yuan
from validate_submission import ValidationError


def test_retrospective_boundary_and_export(tmp_path):
    rows = [dict(elapsed_s=t, first_motion_s=1., grasp=True, fetch=True, strict=True, confirmed=True)
            for t in (299.9999, 300., 305.)]
    assert deadline(rows, 300) == dict(seconds=300, n=3, completed=1, late=2, begun_motion=3,
                                       grasp=1, fetch=1, strict=1, confirmed=1)
    assert deadline(rows, None)["confirmed"] == 3
    run = dict(scene_name="scene", task_id=0, category="on_table", reason="finish", elapsed_s=305.,
               source="deepseek_cua", passed=True, grasped=True, wall_budget_s=None, reasoning_effort="max")
    diag = dict(ticks=50, audit={"approach": dict(col_steps=0, limit_violated=False)},
                holding=True, lift=True, retrieved=True, disturbance_ok=True,
                approach_disturbance_ok=True, pilot_pass=True, settling={})
    row = score(run, diag, {})
    assert row["total_wall_ms"] == 305000 and row["strict_cf_success"]
    with pytest.raises(ValidationError, match="inconsistent clock"):
        score(dict(run, source="deepseek"), diag, {})
    with pytest.raises(ValidationError, match="cannot be exported"):
        export_profile(tmp_path, "E1", {("scene", 0): (row, {"source": run["source"]})})


def test_flash_pricing_boundary():
    req = dict(usage=dict(input_tokens=2000000, cached_input_tokens=1000000, output_tokens=1000000),
               api=dict(received_utc="2026-12-16T00:59:59+00:00"))
    assert estimated_yuan(req) == pytest.approx(5.02)
    req["api"]["received_utc"] = "2026-12-16T01:00:00+00:00"
    assert estimated_yuan(req) == pytest.approx(10.04)


@pytest.fixture
def systems():
    for name in ("playwright.sync_api", "fetchbench_protocol", "PIL", "flask", "scipy"):
        pytest.importorskip(name)
    import track_e_systems
    return track_e_systems


def test_cua_batch_validation(systems):
    def call(x, y):
        return dict(type="function", function=dict(name="cua", arguments=json.dumps(dict(clicks=[dict(x=x, y=y)]))))
    assert systems.points([call(1, 2), call(500, 500)]) == [{"x": 1, "y": 2}, {"x": 500, "y": 500}]
    assert systems.to_pixel({"x": 500, "y": 500}) == {"x": 720, "y": 420}
    for batch in ([call(-1, 0)], [call(True, 0)], [call(1., 0)], [call(1, 1)] * 9, [call(2, 1001)]):
        with pytest.raises((ValueError, systems.jsonschema.ValidationError)):
            systems.points(batch)


def fake_request(self, body, timeout):
    assert body["reasoning_effort"] == "max" and body["thinking"] == {"type": "enabled"}
    history = body["messages"]
    assert history[-1]["content"][-1]["type"] == "image_url"
    if len(history) == 1:
        reason = "tool_calls"
        args = json.dumps(dict(clicks=[{"x": 792, "y": 445}]))
        reply = dict(role="assistant", reasoning_content="private-test-value", content=None, tool_calls=[
            dict(type="function", id="1", function=dict(name="cua", arguments=args))])
    else:
        assert history[-2]["reasoning_content"] == "private-test-value"
        assert history[-1]["tool_call_id"] == "1"
        assert history[-1]["content"][-1] != history[0]["content"][-1]
        reason, reply = "stop", dict(content="done")
    self.metadata = dict(reasoning_effort="max", finish_reason=reason)
    return dict(finish_reason=reason, message=reply), dict(input_tokens=5, output_tokens=1)


MOCK_STREAM = '''
import asyncio
import track_e_freefall_worker as w
original = None
async def stream(url, **kwargs):
    global original
    payload = kwargs["payload"]
    assert payload["thinking"]["type"] == "disabled"
    data = payload["messages"][-1]["content"][0]["image_url"]["url"]
    if original is None:
        original = data
        yield {"choices":[{"delta":{"content":"click 792 "}}]}
        yield {"choices":[{"delta":{"content":"445\\n"}}]}
        await asyncio.sleep(0.15)
    else:
        assert original != data
        yield {"choices":[{"delta":{"content":'done "finished"\\n'}}]}
    yield {"choices":[],"usage":{"prompt_tokens":45, "completion_tokens":10}}
w.openai_compatible.sse_json = stream
asyncio.run(w.main())
'''


@pytest.mark.skipif(not (os.getenv("FETCHBENCH_ASSETS") and shutil.which("google-chrome")),
                    reason="requires simulation assets and Chrome")
@pytest.mark.parametrize("agent_name", ["Direct", "FreefallDS"])
def test_window_feedback(systems, agent_name, tmp_path, monkeypatch):
    from track_e import Pilot, Screen
    agent = getattr(systems, agent_name)
    root = systems.HERE.parent / ".venv"
    if agent is systems.FreefallDS:
        if not (root / "track-e-freefall-ds/src/freefall/providers/deepseek.py").exists():
            pytest.skip("Freefall 0.2.0 not installed")
        real_worker = systems.worker

        @contextmanager
        def stub(cmd, env):
            env["PYTHONPATH"] += os.pathsep + str(systems.HERE)
            with real_worker([cmd[0], "-c", MOCK_STREAM], env) as process:
                yield process

        monkeypatch.setattr(systems, "worker", stub)
    elif not (root / "track-e-cua/node_modules/@deepseek-ai/dsh-cua").is_dir():
        pytest.skip("DSH bridge not installed")
    monkeypatch.setattr(systems.Direct, "request", fake_request)
    monkeypatch.setenv("DEEPSEEK_API_KEY", "fake-offline-key")
    pilot = Pilot(os.environ["FETCHBENCH_ASSETS"], tmp_path)
    with systems.sync_playwright() as driver:
        browser = driver.chromium.launch(channel="chrome", headless=True)
        try:
            pilot.start("desk", "vamp")
            screen = Screen(browser, pilot)
            reason, turns, _, _ = agent().control(screen)
            assert turns == 2 and reason == "model_stop"
            assert pilot.sequence == 1 and pilot.sim.ticks > 0
            assert lines(pilot.directory / "actions.jsonl")[0]["action"] == dict(op="step", axis="x", mm=40)
            assert "private-test-value" not in (pilot.directory / "client.jsonl").read_text()
            mouse = lines(pilot.directory / "mouse.jsonl")
            assert mouse[0]["clicks"] == [dict(x=1140, y=373)]
            assert mouse[0]["sha256"] != hashlib.sha256((pilot.directory / "screen-000.png").read_bytes()).hexdigest()
            if agent is systems.FreefallDS:
                api = lines(pilot.directory / "client.jsonl")[0]["api"]
                assert mouse[0]["receipts"][0]["start_s"] < api["end_s"]
        finally:
            browser.close()
            pilot.close()
