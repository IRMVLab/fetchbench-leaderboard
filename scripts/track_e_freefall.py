"""Track E Freefall provider. The worker accepts only screenshots, prompt and remaining time."""

import asyncio
import base64
import json
import os
from pathlib import Path
import selectors
import signal
import subprocess
import sys
import tempfile
import time


def parse_decision(text):
    from freefall.commands import Command, LineParser

    parser = LineParser(width=1440, height=840)
    items = parser.feed(text) + parser.flush()
    clicks, memory = [], ""
    if parser.prose or not items:
        raise ValueError("expected click lines, an optional note, or done")
    for i, item in enumerate(items):
        if not isinstance(item, Command):
            raise ValueError("invalid command")
        args = item.args
        if item.verb in ("note", "done") and i == len(items)-1:
            memory = args["text"][:400]
        elif (item.verb == "click" and set(args) == {"x", "y", "button", "count"}
              and args["button"] == "left" and args["count"] == 1 and len(clicks) < 8):
            clicks.append(dict(x=args["x"], y=args["y"]))
        else:
            raise ValueError("only up to eight single left clicks and a final note are permitted")
    return dict(clicks=clicks, memory=memory)


async def worker(model):
    from freefall.providers import chatgpt
    from freefall.types import Frame, Message

    class ScreenPNG(Frame):
        def data_url(self):
            return "data:image/png;base64," + self.b64()

    binary = chatgpt.find_codex()
    if not binary or chatgpt.login_status(binary) != "chatgpt":
        raise RuntimeError("Freefall needs a trusted Codex CLI signed in with ChatGPT")
    with tempfile.TemporaryDirectory(prefix="fb-freefall-") as cwd:
        provider = chatgpt.ChatGPTProvider(model, codex_bin=binary, workdir=cwd, effort="low")
        try:
            client = await provider._client()
            if client.account.get("type") != "chatgpt":
                raise RuntimeError("Expected a ChatGPT login")
            print(json.dumps({"ready": True}), flush=True)
            while line := await asyncio.to_thread(sys.stdin.readline):
                req = json.loads(line)
                png = base64.b64decode(req["png"], validate=True)
                frame = ScreenPNG(png, 1440, 840, 0.0)
                prompt = req["prompt"].replace("Output ONLY a list of left mouse clicks",
                    'Use freefall_commands with one "click X Y" line per left mouse click')
                prompt += ('\nOnly single left clicks are allowed. Use up to 8 click lines, then one note "..." '
                           'line of at most 400 characters. To stop without a click use done "reason". '
                           'You control only this simulator. No other commands or prose.')
                messages = [Message("system", "You operate a private simulated robot console via screenshots."),
                            Message("user", prompt)]
                try:
                    async with asyncio.timeout(req["remaining"]):
                        provider.turn_timeout_s = req["remaining"]
                        answer = "".join([s async for s in provider.stream(messages, images=[frame])])
                except TimeoutError:
                    print(json.dumps({"timeout": True}), flush=True)
                    continue
                except chatgpt.ProviderError as exc:
                    print(json.dumps({"error": str(exc)[:220]}), flush=True)
                    continue
                try:
                    decision = parse_decision(answer)
                except ValueError as exc:
                    decision = dict(clicks=[], memory=f"Invalid response: {exc}")
                usage = {k: getattr(provider.timing, k) or 0 for k in ("input_tokens", "output_tokens")}
                print(json.dumps(dict(decision=decision, usage=usage)), flush=True)
        finally:
            await chatgpt.close_all()


class Freefall:
    def __init__(self, interpreter, source, binary, model):
        self.command = [str(interpreter), str(Path(__file__).resolve()), model]
        self.env = {k: v for k, v in os.environ.items() if k in {
            "HOME", "USER", "PATH", "LANG", "CODEX_HOME", "HTTPS_PROXY", "HTTP_PROXY", "ALL_PROXY",
            "NO_PROXY", "SSL_CERT_FILE", "SSL_CERT_DIR"}}
        self.env.update(FREEFALL_CODEX_BIN=binary, PYTHONPATH=str(source.resolve()))
        self.process = None

    def _receive(self, timeout):
        with selectors.DefaultSelector() as selector:
            selector.register(self.process.stdout, selectors.EVENT_READ)
            if not selector.select(max(timeout, 0)):
                raise subprocess.TimeoutExpired("Freefall", timeout)
        line = self.process.stdout.readline()
        if not line:
            raise ConnectionError("Freefall worker exited")
        return json.loads(line)

    def __enter__(self):
        self.process = subprocess.Popen(self.command, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                        env=self.env, text=True, start_new_session=True)
        try:
            if not self._receive(60).get("ready"):
                raise RuntimeError("Freefall did not initialize")
        except BaseException:
            self.close()
            raise
        return self

    def decide(self, pixels, prompt, remaining):
        end = time.monotonic() + remaining
        if not self.process:
            self.__enter__()
        msg = dict(png=base64.b64encode(pixels).decode(), prompt=prompt, remaining=max(0, end-time.monotonic()))
        print(json.dumps(msg), file=self.process.stdin, flush=True)
        try:
            result = self._receive(end - time.monotonic())
        except (subprocess.TimeoutExpired, ConnectionError):
            self.close()
            raise
        if result.get("timeout"):
            raise subprocess.TimeoutExpired("Freefall", remaining)
        if "error" in result:
            raise ConnectionError(result["error"])
        return result["decision"], result["usage"]

    def close(self):
        p, self.process = self.process, None
        if p is None:
            return
        p.stdin.close()
        try:
            p.wait(timeout=1)
        except subprocess.TimeoutExpired:
            os.killpg(p.pid, signal.SIGTERM)
            try:
                p.wait(timeout=3)
            except subprocess.TimeoutExpired:
                os.killpg(p.pid, signal.SIGKILL)
                p.wait()
        p.stdout.close()

    def __exit__(self, *exc):
        self.close()


if __name__ == "__main__":
    asyncio.run(worker(sys.argv[1]))
