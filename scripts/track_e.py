"""Isolated screenshot-only evaluation of FetchBench++ E1/E2 in a private offscreen browser."""

import argparse
from contextlib import nullcontext
import hashlib
import json
import os
from pathlib import Path
import shutil
import signal
import subprocess
import sys
import tempfile
import time

import jsonschema
from playwright.sync_api import sync_playwright

from console_sim import CASES, PUBLIC_CASES, PUBLIC_TASKS, TICK_LIMIT
from robot_console import Pilot, create_app
from track_e_deepseek import DeepSeek, MODEL as DEEPSEEK_MODEL
from track_e_freefall import Freefall


HERE = Path(__file__).resolve().parent
ORIGIN = "https://localhost"
MODEL = "gpt-6.3-astra"
MODES = {"E1": "raw", "E2": "vamp"}
VIEWPORT = {"width": 1440, "height": 840}
WALL_SECONDS = 300
TURN_LIMIT = 32
CLICK_SCHEMA = {
    "type": "object", "additionalProperties": False, "required": ["clicks", "memory"],
    "properties": {
        "clicks": {"type": "array", "maxItems": 8, "items": {
            "type": "object", "additionalProperties": False, "required": ["x", "y"],
            "properties": {"x": {"type": "integer", "minimum": 0, "maximum": 1439},
                           "y": {"type": "integer", "minimum": 0, "maximum": 839}},
        }},
        "memory": {"type": "string", "maxLength": 400},
    },
}
PROMPT = """You control only a simulated FetchBench++ robot through the pictured control panel.
Your task: pick up the RED object and bring it back close to the robot base without hitting other objects or the surroundings. Keep it grasped. The object center must end at X <= 150 mm and Z >= 280 mm. Avoid moving distractors by 100 mm or more. The targets are in robot-base coordinates.
The current screenshot is attached. Output ONLY a list of left mouse clicks in absolute screenshot pixels (1440 x 840, top-left origin) and a brief state note to yourself (estimates, last actions, next waypoint). No other tools. A new screenshot follows each batch. Batch deterministic sequences of up to eight clicks to save time. Verify visually and correct mistakes. You have 32 decisions, 300 seconds and 1050 simulation ticks. No reset.
Left image: external view. Right image: wrist view. XYZ is the fingertip center in mm. +X goes away from the base, +Z is up. Width is the gripper opening. Choose the step size before clicking an axis. 前进/后退 move forward/back along the tool axis, initially down/up. Rotate about local axes in 5 or 15 degree increments. 张开 opens, 闭合 closes. If the point planning section is visible, click the target in a view then 到预抓位 to plan to a standoff 60 mm from the surface. 横向对齐 after selecting a fresh point aligns laterally only, not in depth. 规划回位 plans back to the starting pose. Short motions do not automatically avoid collisions. Look at both views and gripper state. You must close, lift and retrieve the object, without releasing it. Click 结束并保存 when done or if unable to continue. Then stop immediately. Do not describe a plan or ask questions."""
DISABLED = ("shell_tool", "unified_exec", "apps", "plugins", "computer_use", "view_image",
            "multi_agent", "multi_agent_v2")


def write_json(path, data):
    scratch = path.with_suffix(".tmp")
    scratch.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    scratch.replace(path)


def manifest():
    rows = json.loads((HERE.parent / "protocols/public_tasks.json").read_text())
    pairs = [(row["scene_name"], row["task_id"]) for row in rows]
    if len(rows) != 52 or set(pairs) != set(PUBLIC_TASKS):
        raise ValueError("SDK and 52-task manifest disagree")
    if any(PUBLIC_TASKS[pair] != row["category"] for pair, row in zip(pairs, rows)):
        raise ValueError("Task category mismatch")
    return [PUBLIC_CASES[pair] for pair in pairs]


def command(binary, private, prompt, model=MODEL):
    args = [binary, "exec", "--ephemeral", "--ignore-user-config", "--skip-git-repo-check",
            "-s", "read-only", "-m", model, "--json", "-C", str(private)]
    for feature in DISABLED:
        args.extend(["--disable", feature])
    settings = {"web_search": "disabled", "model_reasoning_effort": "low"}
    for key, value in settings.items():
        args.extend(["-c", f"{key}={json.dumps(value)}"])
    return args + ["--output-schema", str(private / "schema.json"), "-i", str(private / "screen.png"), "--", prompt]


class Screen:
    def __init__(self, browser, pilot):
        self.pilot = pilot
        self.client = create_app(pilot, assessment=True).test_client()
        self.context = browser.new_context(viewport=VIEWPORT, device_scale_factor=1, service_workers="block")
        self.context.route("**/*", self._serve)
        self.page = self.context.new_page()
        self.page.set_default_timeout(18000)
        response = self.page.goto(ORIGIN + "/assessment")
        if not response or response.status != 200:
            raise RuntimeError("Local simulation page was not served")
        self._ready()

    def _serve(self, route):
        req = route.request
        if req.url == ORIGIN + "/action" and req.method == "POST":
            response = self.client.post("/action", base_url=ORIGIN, headers={"Origin": ORIGIN},
                                        data=req.post_data, content_type="application/json")
        elif req.url in (ORIGIN + "/assessment", ORIGIN + "/state") and req.method == "GET":
            response = self.client.get(req.url[len(ORIGIN):], base_url=ORIGIN)
        else:
            return route.abort()
        route.fulfill(status=response.status_code, body=response.data, content_type=response.content_type)

    def _ready(self):
        self.page.wait_for_selector('body[data-ready="true"]', state="attached")

    def capture(self, index):
        image = self.page.screenshot(type="png")
        (self.pilot.directory / f"screen-{index:03d}.png").write_bytes(image)
        return image

    def act(self, clicks, index, deadline):
        jsonschema.validate({"clicks": clicks, "memory": ""}, CLICK_SCHEMA)
        accepted = []
        for point in clicks:
            if self.pilot.finished or time.monotonic() >= deadline or self.pilot.sim.ticks >= TICK_LIMIT:
                break
            self.page.mouse.click(point["x"], point["y"])
            self._ready()
            accepted.append(point)
        pixels = self.capture(index)
        record = dict(turn=index, clicks=clicks, executed=len(accepted), commands=self.pilot.sequence,
                      ticks=self.pilot.sim.ticks, sha256=hashlib.sha256(pixels).hexdigest())
        with (self.pilot.directory / "mouse.jsonl").open("a") as log:
            print(json.dumps(record), file=log)
        return pixels


def decide(binary, pixels, prompt, timeout, model=MODEL):
    if isinstance(binary, DeepSeek):
        decision, usage = binary.decide(pixels, prompt, timeout)
        if (not jsonschema.Draft202012Validator(CLICK_SCHEMA).is_valid(decision)
                or any(type(v) is not int for point in decision["clicks"] for v in point.values())):
            binary.metadata["invalid_action"] = True
            return {"clicks": [], "memory": "Invalid DeepSeek click batch"}, usage
        return decision, usage
    if isinstance(binary, Freefall):
        decision, usage = binary.decide(pixels, prompt, timeout)
        jsonschema.validate(decision, CLICK_SCHEMA)
        return decision, usage
    with tempfile.TemporaryDirectory(prefix="fb-screen-", dir="/tmp") as folder:
        private = Path(folder)
        (private / "screen.png").write_bytes(pixels)
        write_json(private / "schema.json", CLICK_SCHEMA)
        process = subprocess.Popen(command(binary, private, prompt, model), cwd=private, stdin=subprocess.DEVNULL,
                                   stdout=subprocess.PIPE, stderr=subprocess.PIPE, start_new_session=True)
        try:
            output, errors = process.communicate(timeout=timeout)
        except subprocess.TimeoutExpired:
            os.killpg(process.pid, signal.SIGTERM)
            try:
                process.communicate(timeout=4)
            except subprocess.TimeoutExpired:
                os.killpg(process.pid, signal.SIGKILL)
                process.communicate()
            raise
    message = None
    usage = None
    for line in output.splitlines():
        event = json.loads(line)
        if event["type"] == "turn.completed":
            usage = event["usage"]
        if event["type"] == "item.completed":
            item = event["item"]
            if item["type"] == "agent_message":
                message = item["text"]
            elif item["type"] not in ("reasoning", "error", "plan_update"):
                raise RuntimeError("Unexpected item outside screen-only policy: " + item["type"])
    if process.returncode or not message or usage is None:
        print(errors.decode(errors="replace")[-350:], file=sys.stderr)
        print(output.decode(errors="replace")[-320:], file=sys.stderr)
        raise ConnectionError(f"Client failed ({process.returncode}), no complete answer")
    decision = json.loads(message)
    jsonschema.validate(decision, CLICK_SCHEMA)
    return decision, usage


def model_turns(binary, screen, first, model=MODEL):
    pilot = screen.pilot
    turns, usage, memory, pixels = 0, {}, "", first
    started = time.monotonic()
    deadline = started + WALL_SECONDS
    reason = "turn_limit"
    while turns < TURN_LIMIT:
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            reason = "timeout"
            break
        prompt = PROMPT + f"\nDecision {turns+1} of {TURN_LIMIT}, {int(remaining)} seconds left. Your prior state note: {memory}"
        try:
            try:
                decision, cost = decide(binary, pixels, prompt, remaining, model)
            except ConnectionError:
                if deadline <= time.monotonic():
                    reason = "timeout"
                    break
                decision, cost = decide(binary, pixels, prompt, deadline - time.monotonic(), model)
        except subprocess.TimeoutExpired:
            reason = "timeout"
            break
        turns += 1
        for key, value in cost.items():
            usage[key] = usage.get(key, 0) + value
        memory = decision["memory"]
        extra = {"api": binary.metadata} if isinstance(binary, DeepSeek) else {}
        with (pilot.directory / "client.jsonl").open("a") as log:
            print(json.dumps(dict(turn=turns, elapsed_s=round(time.monotonic() - started, 3),
                                  usage=cost, decision=decision, **extra), ensure_ascii=False), file=log)
        pixels = screen.act(decision["clicks"], turns, deadline)
        if time.monotonic() >= deadline:
            reason = "timeout"
            break
        if pilot.finished:
            reason = "finish"
            break
        if pilot.sim.ticks >= TICK_LIMIT:
            reason = "tick_limit"
            break
        if not decision["clicks"]:
            reason = "model_stop"
            break
    return reason, turns, round(time.monotonic() - started, 3), usage

def run_one(browser, assets, output, case, profile, binary, check=False, *, cua=False, gpt_model=MODEL):
    directory = output / profile / case
    marker = directory / "result.json"
    source, model = "codex", gpt_model
    if check:
        source, model = "preflight", None
    elif cua:
        source, model = binary.source, DEEPSEEK_MODEL
    elif isinstance(binary, DeepSeek):
        source, model = "deepseek", DEEPSEEK_MODEL
    elif isinstance(binary, Freefall):
        source = "freefall"
    if marker.exists():
        previous = json.loads(marker.read_text())
        if previous["source"] != source or previous["model"] != model:
            raise ValueError("Use a separate output directory for each client")
        return previous
    if cua and (check or source not in ("deepseek_cua", "deepseek_freefall")
                or any(directory.glob("*/client.jsonl")) or any(directory.glob("*/actions.jsonl"))):
        raise ValueError("Expected a fresh DeepSeek CUA episode")
    pilot = Pilot(assets, directory)
    screen = None
    try:
        pilot.start(case, MODES[profile])
        screen = Screen(browser, pilot)
        if check:
            screen.capture(0)
            reason, turns, elapsed, usage = "preflight", 0, 0., None
        elif cua:
            reason, turns, elapsed, usage = binary.control(screen)
        else:
            reason, turns, elapsed, usage = model_turns(binary, screen, screen.capture(0), model)
        pilot.finish(reason)
        diag = json.loads((pilot.directory / "diagnostics.json").read_text())
        scene, task = CASES[case]
        result = dict(profile=profile, case=case, scene_name=scene, task_id=task,
                      category=PUBLIC_TASKS[scene, task], model=model, source=source,
                      episode=pilot.directory.name, reason=reason, elapsed_s=elapsed, turns=turns,
                      commands=pilot.sequence, ticks=diag["ticks"], grasped=diag["grasp_frame"] is not None,
                      holding=diag["holding"], fetched=diag["lift"] and diag["retrieved"],
                      colliding_frames=sum(phase["col_steps"] for phase in diag["audit"].values()),
                      passed=None if check else diag["pilot_pass"] and reason != "timeout", usage=usage)
        if cua:
            result.update(reasoning_effort=binary.effort, wall_budget_s=None)
        write_json(marker, result)
        return result
    finally:
        if screen:
            screen.context.close()
        pilot.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--assets-root", type=Path, default=os.getenv("FETCHBENCH_ASSETS"))
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--preflight", action="store_true")
    parser.add_argument("--profiles", choices=MODES, nargs="+", default=list(MODES))
    parser.add_argument("--cases", choices=CASES, nargs="+", default=manifest())
    parser.add_argument("--exclude", choices=CASES, nargs="+", default=[])
    parser.add_argument("--shards", type=int, default=1)
    parser.add_argument("--shard", type=int, default=0)
    parser.add_argument("--client", default=os.getenv("CODEX_APP_RUNTIME_CLI_PATH") or shutil.which("codex"))
    parser.add_argument("--gpt-model", default=MODEL, help="Codex model ID for the GPT clients")
    provider = parser.add_mutually_exclusive_group()
    provider.add_argument("--freefall-src", type=Path, help="Freefall src directory for its ChatGPT provider")
    provider.add_argument("--deepseek", action="store_true", help="DeepSeek Flash vision API")
    parser.add_argument("--deepseek-key-file", type=Path, help="Private file containing only the DeepSeek key")
    parser.add_argument("--freefall-python", default=sys.executable, help="Python 3.11+ for Freefall")
    if not (args := parser.parse_args()).assets_root or not 0 <= args.shard < args.shards:
        parser.error("Set FETCHBENCH_ASSETS and a valid shard")
    if args.deepseek_key_file and not args.deepseek:
        parser.error("--deepseek-key-file requires --deepseek")
    if not (args.deepseek or args.preflight) and not args.client:
        parser.error("Install the Codex CLI, sign in and check codex login status first")
    output = args.output / ("preflight" if args.preflight else ("deepseek" if args.deepseek else "codex"))
    work = [(case, profile) for case in args.cases if case not in args.exclude for profile in args.profiles]
    client = nullcontext(args.client)
    if args.deepseek and not args.preflight:
        try:
            client = nullcontext(DeepSeek(args.deepseek_key_file))
        except ValueError as error:
            parser.error(str(error))
    elif args.freefall_src and not args.preflight:
        client = Freefall(args.freefall_python, args.freefall_src, args.client, args.gpt_model)
    # Do not pass a provider credential through to Playwright, Chrome or Codex.
    os.environ.pop("DEEPSEEK_API_KEY", None)
    with client as active, sync_playwright() as driver:
        browser = driver.chromium.launch(channel="chrome", headless=True)
        try:
            for case, profile in work[args.shard::args.shards]:
                row = run_one(browser, args.assets_root, output, case, profile, active, args.preflight,
                              gpt_model=args.gpt_model)
                print(json.dumps(row, ensure_ascii=False), flush=True)
        finally:
            browser.close()


if __name__ == "__main__":
    main()
