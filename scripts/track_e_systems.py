"""Run uncapped DeepSeek GUI episodes with either DSH or Freefall."""
import argparse
import base64
from collections import Counter
from contextlib import contextmanager
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import subprocess
import time

import jsonschema
from playwright.sync_api import sync_playwright

from track_e import CASES, HERE, MODES, PROMPT, TURN_LIMIT, TICK_LIMIT, VIEWPORT, manifest, run_one, write_json
from track_e_deepseek import DeepSeek, MODEL, read_key

GRID = {"type": "integer", "minimum": 0, "maximum": 1000}
PARAMETERS = {"type": "object", "required": ["clicks"], "additionalProperties": False,
              "properties": {"clicks": {"type": "array", "maxItems": 8, "items": {
                  "type": "object", "required": ["x", "y"], "additionalProperties": False,
                  "properties": {"x": GRID, "y": GRID}}}}}
TOOL = {"type": "function", "function": {"name": "cua", "parameters": PARAMETERS,
        "description": "Click in the FetchBench window and receive the new screenshot. "
        "Ordered single left clicks. Use a normalized 0-1000 grid on BOTH axes, "
        "top left (0,0), bottom right (1000,1000). Use [] to observe."}}
SETTINGS = dict(model=MODEL, tools=[TOOL], reasoning_effort="max", thinking={"type": "enabled"}, stream=False)
TARGET = {"appHandle": "fetchbench", "windowId": "console"}


def task(instruction):
    lines = PROMPT.splitlines()
    lines[2] = (instruction + " Use at most 8 single left clicks per turn in order. "
                "Both axes use the 0-1000 grid over the entire screenshot with top-left origin. "
                "Check the fresh screenshot each turn and correct mistakes. "
                f"You have {TURN_LIMIT} turns and {TICK_LIMIT} simulation ticks. No reset.")
    return "\n".join(lines)


def b64(pixels):
    return base64.b64encode(pixels).decode("ascii")


def observation(text, pixels):
    return [{"type": "text", "text": text}, {"type": "image_url", "image_url": {
        "url": "data:image/png;base64," + b64(pixels), "detail": "original"}}]


def points(calls):
    """Reject the entire batch before performing any partial or invalid operation."""
    batch = []
    for call in calls:
        if call["type"] != "function" or call["function"]["name"] != "cua":
            raise ValueError
        args = json.loads(call["function"]["arguments"])
        jsonschema.validate(args, PARAMETERS)
        batch.extend(args["clicks"])
    if len(batch) > 8 or any(type(n) is not int for p in batch for n in p.values()):
        raise ValueError
    return batch


def to_pixel(point):
    # Match Freefall's norm1000 grid_to_px convention, including the far edge.
    return {axis: int(min(999, point[axis]) / 1000 * VIEWPORT[size])
            for axis, size in (("x", "width"), ("y", "height"))}


def send(proc, data):
    print(json.dumps(data), file=proc.stdin, flush=True)


def recv(proc):
    line = proc.stdout.readline()
    if not line:
        raise RuntimeError("GUI worker closed unexpectedly")
    return json.loads(line)


@contextmanager
def worker(command, env):
    with subprocess.Popen(command, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          text=True, env=env) as proc:
        try:
            yield proc
        finally:
            proc.stdin.close()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()


class Timeline:
    """Monotonic timestamps include inference, transport, simulation and screen refresh."""

    def __init__(self, screen):
        self.screen, self.pilot = screen, screen.pilot
        self.turn = 0
        self.usage = Counter()
        self.receipts = []
        self.clicks = []

    def start(self, first, **config):
        write_json(self.pilot.directory / "run_config.json", dict(
            wall_budget_s=None, turn_limit=TURN_LIMIT, tick_limit=TICK_LIMIT,
            initial_sha256=hashlib.sha256(first).hexdigest(), viewport=VIEWPORT,
            started_utc=datetime.now(timezone.utc).isoformat(), **config))
        self.pilot.started = time.monotonic()

    def now(self):
        return round(time.monotonic() - self.pilot.started, 4)

    def stop(self):
        if self.pilot.finished:
            return "finish"
        if self.pilot.sim.ticks >= TICK_LIMIT:
            return "tick_limit"
        if self.turn >= TURN_LIMIT:
            return "turn_limit"
        return None

    def click(self, point):
        if self.stop() or len(self.clicks) >= 8:
            return False
        if (set(point) != {"x", "y"} or any(type(v) is not int for v in point.values())
                or not 0 <= point["x"] < VIEWPORT["width"] or not 0 <= point["y"] < VIEWPORT["height"]):
            raise ValueError("Invalid window coordinates")
        start = self.now()
        self.screen.page.mouse.click(point["x"], point["y"])
        self.screen._ready()
        self.clicks.append(point)
        self.receipts.append(dict(start_s=start, elapsed_s=self.now(), commands=self.pilot.sequence,
                                  ticks=self.pilot.sim.ticks))
        return True

    def record(self, pixels, cost, api, grid):
        self.turn += 1
        self.usage.update(cost)
        self.elapsed = self.now()
        for name, data in (
            ("mouse", dict(clicks=self.clicks, executed=len(self.receipts), commands=self.pilot.sequence,
                           ticks=self.pilot.sim.ticks, receipts=self.receipts,
                           sha256=hashlib.sha256(pixels).hexdigest())),
            ("client", dict(usage=cost, decision=dict(clicks=self.clicks, memory=""), api=api, grid=grid)),
        ):
            with (self.pilot.directory / (name + ".jsonl")).open("a") as f:
                print(json.dumps(dict(turn=self.turn, elapsed_s=self.elapsed, **data)), file=f)
        self.receipts, self.clicks = [], []

    def result(self):
        return self.stop() or "model_stop", self.turn, self.elapsed, dict(self.usage)


def dispatch(proc, log, grid, *, initial=False):
    clicks = [to_pixel(p) for p in grid]
    send(proc, {"clicks": clicks})
    for point in clicks:
        expected = dict(TARGET, **point, mouseButton="left", clickCount=1)
        if recv(proc) != {"method": "click", "params": expected}:
            raise RuntimeError("Unexpected DSH click dispatch")
        dispatched = log.click(point)
        send(proc, {"dispatched": dispatched})
        if not dispatched:
            break
    if recv(proc) != {"method": "screenshot", "params": TARGET}:
        raise RuntimeError("Unexpected DSH screenshot dispatch")
    index = 0 if initial else log.turn + 1
    pixels = log.screen.capture(index)
    digest = hashlib.sha256(pixels).hexdigest()
    send(proc, dict(attachmentId=digest, path=f"screen-{index:03d}.png", **VIEWPORT))
    if recv(proc) != {"done": True, "digest": digest}:
        raise RuntimeError("DSH attachment mismatch")
    return pixels


class Direct(DeepSeek):
    source = "deepseek_cua"
    effort = "max"
    prompt = task("Use the cua tool once per turn. Each call returns the current window screenshot.")

    def control(self, screen):
        log = Timeline(screen)
        with worker(["node", str(HERE / "track_e_cua.mjs")], {"PATH": os.environ["PATH"]}) as proc:
            first = dispatch(proc, log, [], initial=True)
            log.start(first, source=self.source, prompt=self.prompt, settings=SETTINGS,
                      bridge="@deepseek-ai/dsh-cua@0.3.0-rc.2")
            # Keep full tool history including reasoning only in memory, isolated per episode.
            messages = [dict(role="user", content=observation(self.prompt, first))]
            while not log.stop():
                start = log.now()
                for retry in range(5):
                    try:
                        choice, cost = self.request(dict(SETTINGS, messages=messages), timeout=1200)
                        break
                    except (ConnectionError, subprocess.TimeoutExpired):
                        if retry == 4:
                            raise
                        time.sleep(2 ** retry)
                msg = choice["message"]
                calls = msg.get("tool_calls") or []
                api = dict(self.metadata, start_s=start, end_s=log.now(), retries=retry,
                           call_ids=[c["id"] for c in calls], images=log.turn + 1)
                valid = choice["finish_reason"] == "tool_calls" and bool(calls)
                try:
                    grid = points(calls) if valid else []
                    feedback = "Current window."
                except (jsonschema.ValidationError, TypeError, KeyError, ValueError):
                    grid = []
                    api["invalid_action"] = True
                    feedback = "Invalid batch. No clicks sent. Use a single cua call with up to 8 integer grid points."
                pixels = dispatch(proc, log, grid)
                log.record(pixels, cost, api, grid)
                if not valid or log.stop():
                    break
                messages.append({k: msg[k] for k in ("role", "content", "reasoning_content", "tool_calls") if k in msg})
                for call in calls[:-1]:
                    messages.append(dict(role="tool", tool_call_id=call["id"], content=feedback))
                feedback += f" Next turn {log.turn+1} of {TURN_LIMIT}."
                messages.append(dict(role="tool", tool_call_id=calls[-1]["id"], content=observation(feedback, pixels)))
        return log.result()


class FreefallDS:
    source = "deepseek_freefall"
    effort = "disabled"
    prompt = task('Only use "click X Y" lines, optional note lines and done. No other commands.')

    def __init__(self):
        self._key = read_key()

    def control(self, screen):
        env = {k: v for k, v in os.environ.items() if k in (
            "PATH", "LANG", "HTTPS_PROXY", "HTTP_PROXY", "ALL_PROXY", "NO_PROXY", "SSL_CERT_FILE", "SSL_CERT_DIR")}
        root = HERE.parent / ".venv"
        src = root / "track-e-freefall-ds"
        env["PYTHONPATH"] = os.pathsep.join(str(src / p) for p in ("src", "deps"))
        cmd = [str(root / "track-e-freefall/venv/bin/python"), str(HERE / "track_e_freefall_worker.py")]
        log = Timeline(screen)
        with worker(cmd, env) as proc:
            if recv(proc) != {"kind": "ready"}:
                raise RuntimeError("Freefall could not initialize")
            first = screen.capture(0)
            log.start(first, source=self.source, prompt=self.prompt, provider="deepseek:deepseek-flash",
                      freefall_revision="3353e6265c6103ae8f437257df86f4077e17bda8",
                      thinking="disabled", stream=True, coordinate_space="norm1000")
            send(proc, dict(png=b64(first), prompt=self.prompt, key=self._key,
                            origin=log.pilot.started, turns=TURN_LIMIT))
            while True:
                msg = recv(proc)
                if msg["kind"] == "click":
                    if msg["original"] is not None and to_pixel(msg["original"]) != msg["point"]:
                        raise ValueError("Freefall coordinate mismatch")
                    send(proc, dict(accepted=log.click(msg["point"])))
                elif msg["kind"] == "turn" and log.turn < TURN_LIMIT:
                    pixels = screen.capture(log.turn+1)
                    log.record(pixels, msg["usage"], msg["api"], msg["grid"])
                    send(proc, dict(stop=log.stop()) if log.stop() else dict(png=b64(pixels)))
                elif msg["kind"] == "done" and msg["turns"] == log.turn and log.turn:
                    write_json(screen.pilot.directory / "freefall.json", msg)
                    return log.result()
                else:
                    raise RuntimeError("Freefall worker failed: " + str(msg.get("code", "bad event")))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--system", choices=("direct", "freefall"), required=True)
    parser.add_argument("--profiles", choices=MODES, nargs="+", default=list(MODES))
    parser.add_argument("--cases", choices=CASES, nargs="+", default=manifest())
    parser.add_argument("--assets-root", type=Path, default=os.getenv("FETCHBENCH_ASSETS"))
    parser.add_argument("--shards", type=int, default=1)
    parser.add_argument("--shard", type=int, default=0)
    args = parser.parse_args()
    if not args.assets_root or not 0 <= args.shard < args.shards:
        parser.error("Set FETCHBENCH_ASSETS and a valid shard")
    agent = Direct() if args.system == "direct" else FreefallDS()
    os.environ.pop("DEEPSEEK_API_KEY", None)
    work = [(case, profile) for case in args.cases for profile in args.profiles]
    with sync_playwright() as driver:
        browser = driver.chromium.launch(channel="chrome", headless=True)
        try:
            for case, profile in work[args.shard::args.shards]:
                row = run_one(browser, args.assets_root, args.output / "deepseek", case, profile, agent, cua=True)
                print(json.dumps(row), flush=True)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
