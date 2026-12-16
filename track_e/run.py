"""One console, one task by default. Dry runs and replay never contact a model."""
import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "scripts"
DEPS = ROOT / ".venv"
CASES = {("RigidObjDesk_0", 3): "desk", ("RigidObjDrawer_0", 0): "drawer",
         ("RigidObjRoundTable_0", 0): "basket", ("RigidObjDeskWall_0", 0): "shelf"}
CLIENTS = ("preflight", "console", "gpt", "gpt-freefall", "deepseek", "deepseek-freefall", "deepseek-json")


def tasks():
    for row in json.loads((ROOT / "protocols/public_tasks.json").read_text()):
        name, task = row["scene_name"], row["task_id"]
        yield CASES.get((name, task), f"{name}__t{task}"), name, task, row["category"]


def environment():
    env = os.environ.copy()
    env["OPENBLAS_NUM_THREADS"] = "1"
    if sys.platform.startswith("linux"):
        env.setdefault("MUJOCO_GL", "egl")
    adapters = DEPS / "track-e-adapters"
    if adapters.is_dir():
        env["PYTHONPATH"] = os.pathsep.join(filter(None, [str(adapters), env.get("PYTHONPATH")]))
    return env


def command(args, out):
    if args.client == "console":
        if args.all or args.profile == "both":
            raise ValueError("Select one case and one profile in the manual console")
        return ["robot_console.py", "--mode", "raw" if args.profile == "E1" else "vamp",
                "--case", args.case, "--output", str(out), "--port", str(args.port)]
    common = ["--output", str(out)]
    if not args.all:
        common += ["--cases", args.case]
    if args.profile != "both":
        common += ["--profiles", args.profile]
    if args.client in ("deepseek", "deepseek-freefall"):
        return ["track_e_systems.py", "--system", "direct" if args.client == "deepseek" else "freefall", *common]
    if args.client == "preflight":
        common.append("--preflight")
    if args.client == "deepseek-json":
        common.append("--deepseek")
    if args.client == "gpt-freefall":
        ff = DEPS / "track-e-freefall"
        common += ["--freefall-src", os.getenv("FREEFALL_SRC", str(ff / "src")),
                   "--freefall-python", os.getenv("FREEFALL_PYTHON", str(ff / "venv/bin/python"))]
    if args.gpt_model:
        common += ["--gpt-model", args.gpt_model]
    return ["track_e.py", *common]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("client", choices=(*CLIENTS, "list"))
    target = parser.add_mutually_exclusive_group()
    target.add_argument("--case", default="desk", help="One case from list (default desk)")
    target.add_argument("--all", action="store_true", help="All 52 tasks per selected profile")
    parser.add_argument("--profile", choices=("E1", "E2", "both"), default="E1")
    parser.add_argument("--gpt-model", help="Override the Codex model for a GPT client")
    parser.add_argument("--port", type=int, default=8765, help="Manual console only")
    parser.add_argument("--output", type=Path, help="Fresh output folder, default runs/robot-console/<client>-<UTC>")
    args = parser.parse_args()
    if args.client == "list":
        for case, scene, number, category in tasks():
            print(f"{case:40} {scene:36} {number}  {category}")
        return
    if args.case not in {row[0] for row in tasks()}:
        parser.error("Unknown case. Use python3 track_e/run.py list")
    if args.gpt_model and not args.client.startswith("gpt"):
        parser.error("--gpt-model is only for GPT clients")
    env = environment()
    if not args.client.startswith("deepseek"):
        env.pop("DEEPSEEK_API_KEY", None)
    if not env.get("FETCHBENCH_ASSETS"):
        parser.error("Set FETCHBENCH_ASSETS to the directory containing Task, benchmark_objects and benchmark_scenes")
    assets = Path(env["FETCHBENCH_ASSETS"])
    if not all((assets / name).is_dir() for name in ("Task", "benchmark_objects", "benchmark_scenes")):
        parser.error("Missing Task, benchmark_objects or benchmark_scenes under FETCHBENCH_ASSETS")
    now = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S-%f")
    out = args.output or ROOT / "runs/robot-console" / (args.client + "-" + now)
    if out.exists() and (not out.is_dir() or any(out.iterdir())):
        parser.error("Use an empty output folder to keep existing results and credentials separate")
    try:
        entry, *cli = command(args, out)
    except ValueError as exc:
        parser.error(str(exc))
    if args.client not in ("console", "preflight"):
        count = (52 if args.all else 1) * (2 if args.profile == "both" else 1)
        print(f"{args.client} · {count} episode(s) · uses your own model quota", flush=True)
    print(f"Output: {out.resolve()}", flush=True)
    os.execve(sys.executable, [sys.executable, str(SCRIPTS / entry), *cli], env)


if __name__ == "__main__":
    main()
