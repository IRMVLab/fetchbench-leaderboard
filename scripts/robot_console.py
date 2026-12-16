"""Run a single-user, loopback-only GUI and JSON interface to the simulation."""

import argparse
import base64
import json
import os
import shlex
import time
from pathlib import Path
from uuid import uuid4

import numpy as np
from flask import Flask, abort, request, send_file
from PIL import Image
from werkzeug.serving import make_server

from console_sim import CASES, PUBLIC_CASES, RAW_ACTIONS, STEPS_MM, TOOL_ACTIONS, ConsoleSim, InvalidAction, available_modes
from console_worker import CuRoboWorker


class Pilot:
    def __init__(self, assets_root, output, curobo_worker=None):
        self.sim = ConsoleSim(assets_root, curobo_worker)
        self.output = Path(output)
        self.directory = None
        self.modes = available_modes(curobo_worker)

    def start(self, case, mode):
        if case not in tuple(CASES) or mode not in self.modes:
            raise InvalidAction("无效任务或未安装所选控制器")
        if self.directory and not self.finished:
            self.finish("reset")
        self.sim.reset(case, mode)
        self.directory = self.output / f"{case}-{mode}-{uuid4().hex[:10]}"
        self.directory.mkdir(parents=True)
        self.finished = False
        self.sequence = 0
        self.started = time.monotonic()
        self._capture()
        return self.state()

    def _capture(self):
        self.images = {}
        for name, rgb in self.sim.observe().items():
            path = self.directory / f"{self.sequence:03d}-{name}.png"
            Image.fromarray(rgb).save(path)
            self.images[name] = "data:image/png;base64," + base64.b64encode(path.read_bytes()).decode()

    def state(self):
        actions = RAW_ACTIONS + (TOOL_ACTIONS if self.sim.mode != "raw" else ())
        return {
            "frame": f"{self.directory.name}:{self.sequence}", "finished": self.finished,
            "case": self.sim.case, "mode": self.sim.mode, "modes": self.modes,
            "actions": [] if self.finished else list(actions), "steps": list(STEPS_MM),
            "sequence": self.sequence, "images": self.images, **self.sim.telemetry(),
        }

    def step(self, action, source):
        if self.finished:
            raise InvalidAction("本次尝试已结束")
        error = None
        started = time.monotonic()
        try:
            self.sim.execute(action)
        except InvalidAction as exc:
            error = str(exc)
        self.sequence += 1
        event = {"sequence": self.sequence, "source": source, "action": action,
                 "elapsed_s": round(time.monotonic() - self.started, 4),
                 "execution_s": round(time.monotonic() - started, 4),
                 "error": error, **self.sim.telemetry()}
        with (self.directory / "actions.jsonl").open("a", encoding="utf-8") as log:
            print(json.dumps(event, ensure_ascii=False), file=log)
        self._capture()
        return {**self.state(), "error": error}

    def finish(self, reason="finish"):
        if self.finished:
            return self.state()
        scene, task = CASES[self.sim.case]
        metadata = {
            "scene_name": scene, "task_id": task, "mode": self.sim.mode, "end": reason,
            "attempts": self.sequence, "wall_s": round(time.monotonic() - self.started, 3),
        }
        np.savez_compressed(self.directory / "trajectory.npz", qpos=np.array(self.sim.history))
        report = {**metadata, **self.sim.evaluate()}
        (self.directory / "diagnostics.json").write_text(json.dumps(report, indent=2) + "\n")
        self.finished = True
        return self.state()

    def close(self):
        try:
            if self.directory and not self.finished:
                self.finish("shutdown")
        finally:
            if self.sim.worker:
                self.sim.worker.close()
            self.sim.env.close()


def create_app(pilot, *, assessment=False):
    app = Flask(__name__, static_folder=None)
    app.config.update(MAX_CONTENT_LENGTH=2048, TRUSTED_HOSTS=["localhost", "127.0.0.1"])

    @app.after_request
    def protect(response):
        response.headers["Cache-Control"] = "no-store"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["Cross-Origin-Resource-Policy"] = "same-origin"
        return response

    @app.get("/assessment" if assessment else "/")
    def console():
        return send_file(Path(__file__).with_name("robot_console.html"))

    @app.get("/state")
    def state():
        return pilot.state()

    if not assessment:
        @app.get("/cases")
        def cases():
            return [dict(case=case, scene=scene, task=task)
                    for (scene, task), case in sorted(PUBLIC_CASES.items())]

    @app.post("/action")
    def action():
        if request.headers.get("Origin") not in (None, request.host_url.rstrip("/")):
            abort(403)
        data = request.get_json()
        if not isinstance(data, dict) or not isinstance(data.get("action"), dict):
            return {"error": "请求格式错误"}, 400
        if data.get("frame") != pilot.state()["frame"]:
            return {"error": "画面已更新，未执行旧指令，请重新选点"}, 409
        command = data["action"]
        try:
            if command.get("op") == "start":
                if assessment:
                    abort(403)
                return pilot.start(command.get("case"), command.get("mode"))
            if command.get("op") == "finish":
                return pilot.finish()
            source = "gui" if request.headers.get("Origin") else "json"
            return pilot.step(command, "screen" if assessment else source)
        except InvalidAction as exc:
            return {"error": str(exc)}, 400

    return app


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--assets-root", type=Path, default=os.environ.get("FETCHBENCH_ASSETS"))
    parser.add_argument("--output", type=Path, default=Path("runs/robot-console"))
    parser.add_argument("--case", choices=CASES, default="desk")
    parser.add_argument("--mode", default="raw")
    parser.add_argument("--curobo-worker", help="Local command to run console_worker.py over stdin/stdout")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    if not args.assets_root:
        parser.error("--assets-root or FETCHBENCH_ASSETS is required; no synthetic fallback")
    worker = CuRoboWorker(shlex.split(args.curobo_worker)) if args.curobo_worker else None
    if args.mode not in available_modes(worker):
        parser.error("Requested controller unavailable")
    pilot = Pilot(args.assets_root, args.output, worker)
    try:
        with make_server("127.0.0.1", args.port, create_app(pilot), threaded=False) as server:
            pilot.start(args.case, args.mode)
            print(f"FetchBench++ simulation: http://127.0.0.1:{server.server_port}/", flush=True)
            server.serve_forever()
    finally:
        pilot.close()


if __name__ == "__main__":
    main()
