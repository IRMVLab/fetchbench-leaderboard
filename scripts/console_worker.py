"""Run only cuRobo in a separate local Python environment over standard I/O."""

import io
import json
import os
import select
import subprocess
import sys

import numpy as np

from console_sim import InvalidAction, load_planner, request_path


class CuRoboWorker:
    def __init__(self, command):
        self.command = command
        self.process = None

    def close(self):
        if self.process is not None:
            process, self.process = self.process, None
            process.stdin.close()
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()
            finally:
                process.stdout.close()

    def _read(self, timeout):
        if not select.select([self.process.stdout], [], [], timeout)[0]:
            self.close()
            raise InvalidAction("cuRobo 响应超时，未执行动作")
        try:
            return json.loads(self.process.stdout.readline())
        except (ValueError, OSError) as exc:
            self.close()
            raise InvalidAction("cuRobo 进程不可用，请检查启动日志") from exc

    def warmup(self):
        if self.process and self.process.poll() is None:
            return
        self.close()
        try:
            self.process = subprocess.Popen(self.command, stdin=subprocess.PIPE, stdout=subprocess.PIPE)
        except OSError as exc:
            raise InvalidAction("无法启动 cuRobo 进程") from exc
        if self._read(240) != "ready":
            self.close()
            raise InvalidAction("cuRobo 初始化失败")

    def plan(self, **params):
        self.warmup()
        payload = io.BytesIO()
        np.savez(payload, **params)
        try:
            self.process.stdin.write(payload.tell().to_bytes(8, "big"))
            self.process.stdin.write(payload.getbuffer())
            self.process.stdin.flush()
        except OSError as exc:
            self.close()
            raise InvalidAction("未能发送规划请求") from exc
        result = self._read(30)
        return result["path"], result["reason"]


def serve():
    channel = os.fdopen(os.dup(sys.stdout.fileno()), "w", buffering=1)
    os.dup2(sys.stderr.fileno(), sys.stdout.fileno())
    planner = load_planner("curobo_v2_fast")
    planner.warmup()
    print(json.dumps("ready"), file=channel)
    source = sys.stdin.buffer
    while header := source.read(8):
        size = int.from_bytes(header, "big")
        if not 0 < size <= 12 * 1024 * 1024:
            raise ValueError("Unexpected planning request size")
        with np.load(io.BytesIO(source.read(size)), allow_pickle=False) as fields:
            params = {key: value.item() if value.ndim == 0 else value for key, value in fields.items()}
        path, reason = request_path(planner, **params)
        print(json.dumps({"reason": reason, "path": None if path is None else np.asarray(path).tolist()}),
              file=channel)


if __name__ == "__main__":
    serve()
