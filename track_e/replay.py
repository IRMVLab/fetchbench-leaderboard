"""Export a result, create an offline screenshot viewer, or replay clicks without a model."""
import argparse
import base64
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import sys

from run import ROOT, SCRIPTS, environment, tasks

FORMAT = "fetchbench-track-e-clicks-v1"
VIEWPORT = (1440, 840)


def check(condition, message):
    if not condition:
        raise ValueError(message)


def read_lines(path):
    return [json.loads(s) for s in path.read_text().splitlines()] if path.exists() else []


def file_hash(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def validate(trace):
    check(trace["format"] == FORMAT and tuple(trace["viewport"]) == VIEWPORT, "Unknown replay format")
    check(trace["profile"] in ("E1", "E2") and
          any((trace["case"], trace["scene_name"], trace["task_id"]) == row[:3] for row in tasks()),
          "Unknown profile or task")
    check(0 <= len(trace["turns"]) <= 32 and 0 <= trace["ticks"] <= 1050, "Invalid episode size")
    count = 0
    previous = 0
    for turn in trace["turns"]:
        check(isinstance(turn["clicks"], list) and len(turn["clicks"]) <= 8, "Invalid click batch")
        for xy in turn["clicks"]:
            check(isinstance(xy, list) and len(xy) == 2 and
                  all(type(v) is int and 0 <= v < end for v, end in zip(xy, VIEWPORT)), "Invalid click")
        check(count <= turn["commands"] <= count + len(turn["clicks"]), "Invalid command count")
        check(previous <= turn["ticks"] <= trace["ticks"], "Invalid step count")
        count, previous = turn["commands"], turn["ticks"]
    check(count == len(trace["actions"]) and previous == trace["ticks"], "Incomplete timeline")
    return trace


def extract(result_path):
    result = json.loads(result_path.read_text())
    check(re.fullmatch(r"[\w.-]+", result["episode"]) and result["episode"] not in (".", ".."),
          "Invalid episode directory")
    folder = result_path.parent / result["episode"]
    check(folder.resolve().parent == result_path.parent.resolve(), "Episode outside output folder")
    diag = json.loads((folder / "diagnostics.json").read_text())
    mouse, client = read_lines(folder / "mouse.jsonl"), read_lines(folder / "client.jsonl")
    actions = read_lines(folder / "actions.jsonl")
    check(result["turns"] == len(mouse) == len(client) and result["commands"] == len(actions),
          "Missing decisions or commands")
    check(result["source"] in ("codex", "freefall", "deepseek", "deepseek_cua", "deepseek_freefall"),
          "Expected a model episode")
    turns = []
    for i, (event, response) in enumerate(zip(mouse, client), 1):
        check(i == event["turn"] == response["turn"] and
              response["decision"]["clicks"] == event["clicks"] and
              0 <= event["executed"] <= len(event["clicks"]) <= 8, "Mismatched click log")
        check(file_hash(folder / f"screen-{i:03d}.png") == event["sha256"], "Screenshot hash mismatch")
        clicks = [[p["x"], p["y"]] for p in event["clicks"][:event["executed"]]]
        turns.append(dict(clicks=clicks, commands=event["commands"], ticks=event["ticks"]))
    trace = {k: result[k] for k in ("source", "model", "case", "scene_name", "task_id", "profile",
                                   "ticks", "elapsed_s", "reason", "grasped", "holding", "fetched", "passed")}
    trace.update(format=FORMAT, viewport=list(VIEWPORT), sdk=diag["protocol_sdk"],
                 vamp_limits=(diag.get("vamp_identity") or {}).get("joint_limits"),
                 effort=result.get("reasoning_effort", "low"), wall_budget_s=result.get("wall_budget_s", 300),
                 trajectory_sha256=file_hash(folder / "trajectory.npz"),
                 turns=turns, actions=[dict(action=a["action"], rejected=bool(a["error"]), ticks=a["ticks"])
                                      for a in actions])
    return validate(trace), folder


def viewer(trace, folder):
    images = []
    for i in range(len(trace["turns"])+1):
        image = (folder / f"screen-{i:03d}.png").read_bytes()
        check(image.startswith(b"\x89PNG\r\n\x1a\n"), "Expected PNG screenshot")
        images.append("data:image/png;base64," + base64.b64encode(image).decode("ascii"))
    data = json.dumps({"trace": trace, "images": images}, ensure_ascii=True).replace("<", r"\u003c")
    return Path(__file__).with_name("viewer.html").read_text().replace("/*REPLAY_DATA*/null", data)


def reference_for(path):
    sibling = path.with_suffix(".npz")
    if sibling.is_file():
        return sibling
    paired = path.with_name("trajectory.npz")
    if path.name == "clicks.json" and paired.is_file():
        return paired
    return None


def replay(trace, output, reference=None, html=False, legacy_panda=False):
    """Replay only validated pixel coordinates. Recorded command text never controls the simulator."""
    validate(trace)
    if legacy_panda:
        check(trace["profile"] == "E2" and trace["source"] == "codex" and trace.get("vamp_limits") is None,
              "--legacy-panda is only for pre-patch GPT direct E2 records")
    env = environment()
    if not env.get("FETCHBENCH_ASSETS"):
        raise ValueError("Set FETCHBENCH_ASSETS first")
    os.environ.update({k: env[k] for k in ("OPENBLAS_NUM_THREADS", "MUJOCO_GL") if k in env})
    for name in ("DEEPSEEK_API_KEY", "OPENAI_API_KEY"):
        os.environ.pop(name, None)
    sys.path[:0] = [str(SCRIPTS), str(ROOT / ".venv/track-e-adapters")]
    import numpy as np
    from track_e import MODES, Pilot, Screen, sync_playwright

    if reference:
        check(file_hash(reference) == trace["trajectory_sha256"], "Wrong reference NPZ")
    output.mkdir(parents=True, exist_ok=False)
    pilot = Pilot(Path(env["FETCHBENCH_ASSETS"]), output)
    different = []
    try:
        if legacy_panda:
            from vamp_adapter_legacy import VAMPPlannerAdapter
            planner = VAMPPlannerAdapter(max_iterations=120000, point_radius_m=0.006)
            planner.warmup()
            pilot.sim.planners["vamp"] = planner
        pilot.start(trace["case"], MODES[trace["profile"]])
        with sync_playwright() as driver:
            browser = driver.chromium.launch(channel="chrome", headless=True)
            try:
                screen = Screen(browser, pilot)
                screen.capture(0)
                for i, turn in enumerate(trace["turns"], 1):
                    points = [dict(x=x, y=y) for x, y in turn["clicks"]]
                    screen.act(points, i, float("inf"))
                    if (pilot.sequence, pilot.sim.ticks) != (turn["commands"], turn["ticks"]):
                        different.append(i)
            finally:
                browser.close()
        pilot.finish("click_replay")
        folder = pilot.directory
        diag = json.loads((folder / "diagnostics.json").read_text())
        events = [dict(action=a["action"], rejected=bool(a["error"]), ticks=a["ticks"])
                  for a in read_lines(folder / "actions.jsonl")]
        mouse = read_lines(folder / "mouse.jsonl")
        report = dict(kind="offline_click_replay", source=trace["source"], profile=trace["profile"],
                      vamp_limits="legacy_panda" if legacy_panda else
                      (diag.get("vamp_identity") or {}).get("joint_limits"),
                      case=trace["case"], turns=len(mouse), clicks=sum(m["executed"] for m in mouse),
                      clicks_match=all(m["executed"] == len(m["clicks"]) for m in mouse),
                      actions_match=events == trace["actions"], differing_turns=different,
                      ticks=diag["ticks"], commands=diag["attempts"], physical_pass=diag["pilot_pass"],
                      recorded_physical_pass=trace["passed"] if trace["reason"] != "timeout" else None,
                      archive_hash_match=file_hash(folder / "trajectory.npz") == trace["trajectory_sha256"])
        if reference:
            with np.load(reference, allow_pickle=False) as f:
                saved = f["qpos"]
            measured = np.asarray(pilot.sim.history)
            report["qpos_identical"] = np.array_equal(saved, measured)
            report["qpos_max_abs_delta"] = (float(np.max(np.abs(saved-measured)))
                                            if saved.shape == measured.shape else None)
        if html:
            replay_turns = [dict(clicks=t["clicks"][:m["executed"]], commands=m["commands"], ticks=m["ticks"])
                            for t, m in zip(trace["turns"], mouse)]
            actual = dict(trace, turns=replay_turns, reason="click_replay", passed=diag["pilot_pass"],
                          elapsed_s=diag["wall_s"], ticks=diag["ticks"])
            (output / "replay.html").write_text(viewer(actual, folder))
        (output / "comparison.json").write_text(json.dumps(report, indent=2) + "\n")
        return report
    finally:
        pilot.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="op", required=True)
    export = sub.add_parser("export", help="Export one result to portable clicks and optionally a viewer")
    export.add_argument("result", type=Path)
    export.add_argument("--output", type=Path, required=True)
    export.add_argument("--html", action="store_true", help="Include a self-contained browser replay")
    sim = sub.add_parser("simulate", help="Play recorded clicks in a fresh headless simulator")
    sim.add_argument("trace", type=Path)
    sim.add_argument("--output", type=Path)
    sim.add_argument("--reference", type=Path, help="Optional original trajectory.npz for numeric comparison")
    sim.add_argument("--legacy-panda", action="store_true",
                     help="Reproduce the historical GPT direct E2 run with its original VAMP limits")
    sim.add_argument("--html", action="store_true", help="Render a self-contained viewer of the new simulation")
    args = parser.parse_args()
    if args.op == "export":
        trace, folder = extract(args.result)
        args.output.mkdir(parents=True, exist_ok=False)
        (args.output / "clicks.json").write_text(json.dumps(trace, indent=2) + "\n")
        (args.output / "trajectory.npz").write_bytes((folder / "trajectory.npz").read_bytes())
        if args.html:
            (args.output / "replay.html").write_text(viewer(trace, folder))
        print(args.output.resolve())
    else:
        stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S-%f")
        dest = args.output or ROOT / "runs/robot-console" / ("replay-" + stamp)
        reference = args.reference or reference_for(args.trace)
        report = replay(json.loads(args.trace.read_text()), dest, reference, args.html, args.legacy_panda)
        print(json.dumps(report, indent=2))
        print(dest.resolve())


if __name__ == "__main__":
    main()
