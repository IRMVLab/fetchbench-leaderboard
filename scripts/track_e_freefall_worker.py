"""Freefall 0.2.0 isolated brain. Only a virtual screen and single left clicks cross the pipe."""
import asyncio
import base64
from datetime import datetime, timezone
import json
import re
import sys
import time

import httpx
from freefall.act.events import HeldState
from freefall.act.executor import ExecResult
from freefall.brain.loop import Brain, BrainConfig
from freefall.clock import SessionClock
from freefall.commands import NORM1000
from freefall.providers import _http, openai_compatible
from freefall.providers.base import ProviderError
from freefall.providers.deepseek import DeepSeekProvider
from freefall.safety.gate import SafetyGate
from freefall.safety.killswitch import KillSwitch
from freefall.types import Frame


def exchange(msg):
    print(json.dumps(msg), flush=True)
    return json.loads(sys.stdin.readline())


class PNG(Frame):
    def data_url(self):
        return "data:image/png;base64," + self.b64()


class VirtualScreen:
    def __init__(self, clock, init):
        self.clock = clock
        self.held = HeldState()
        self.killswitch = KillSwitch()
        self.update(init, 0)

    def update(self, data, seq):
        self.frame = PNG(base64.b64decode(data["png"], validate=True), 1440, 840, self.clock.now(), seq=seq)
        self.grid = []
        self.refused = 0

    def newest(self):
        return self.frame

    def latest(self, n=1):
        return [self.frame]

    async def wait_first(self, timeout):
        return self.frame

    async def wait_change_after(self, t, timeout):
        # The simulator delivers one screenshot per turn at the dispatch barrier.
        return self.frame if self.frame.t > t else None

    def release_all(self):
        return []

    async def execute(self, cmd, frame):
        if cmd.verb in ("note", "done", "say", "answer"):
            return ExecResult(cmd)
        args = cmd.args
        if (cmd.verb == "click" and set(args) == {"x", "y", "button", "count"}
                and args["button"] == "left" and args["count"] == 1 and len(self.grid) < 8):
            coords = re.fullmatch(r"click\s+(\d+)\s+(\d+)(?:\s+left)?(?:\s+1)?", cmd.as_written.strip(), re.I)
            original = dict(x=int(coords[1]), y=int(coords[2])) if coords else None
            point = dict(x=args["x"], y=args["y"])
            posted = self.clock.now()
            reply = await asyncio.to_thread(exchange, dict(kind="click", point=point, original=original))
            if reply["accepted"]:
                self.grid.append(original)
                return ExecResult(cmd, posted_t=posted, injected=True)
        self.refused += 1
        return ExecResult(cmd, error="Only up to eight single left clicks on the simulator are available.")


class LoggedBrain(Brain):
    async def _turn(self, turn):
        result = await super()._turn(turn)
        p = self.provider.timing
        info = self.provider.info
        info.update(received_utc=datetime.now(timezone.utc).isoformat(),
                    start_s=round(p.request_start - self.origin, 4),
                    end_s=round((p.done_at or time.monotonic()) - self.origin, 4),
                    ttft_s=round(p.first_token_at - p.request_start, 4) if p.first_token_at else None,
                    refused=self.ring.refused, commands=result[0])
        cost = dict(input_tokens=p.input_tokens or 0, output_tokens=p.output_tokens or 0,
                    cached_input_tokens=info.pop("cached", 0))
        reply = exchange(dict(kind="turn", api=info, usage=cost, grid=self.ring.grid))
        if reply.get("stop"):
            self.killswitch.trigger(reply["stop"])
        else:
            self.ring.update(reply, turn)
        return result


def monitor(provider):
    """Audit the real streaming payload and usage without retaining message text."""
    original = openai_compatible.sse_json

    async def monitored(url, **kwargs):
        body = kwargs["payload"]
        if (url != "https://api.deepseek.com/chat/completions" or body["model"] != "deepseek-flash"
                or body["thinking"] != {"type": "disabled"} or not body["stream"]):
            raise RuntimeError("Unexpected Freefall provider settings")
        info = provider.info = dict(thinking="disabled", stream=True, max_tokens=body["max_tokens"])
        sent = False
        for attempt in range(5):
            info["retries"] = attempt
            try:
                async for event in original(url, **kwargs):
                    if event.get("model"):
                        info["response_model"] = event["model"]
                    if event.get("system_fingerprint"):
                        info["fingerprint"] = event["system_fingerprint"]
                    for choice in event.get("choices") or []:
                        if choice.get("finish_reason"):
                            info["finish_reason"] = choice["finish_reason"]
                        if (choice.get("delta") or {}).get("content"):
                            sent = True
                    usage = event.get("usage")
                    if usage:
                        info["cached"] = usage.get("prompt_cache_hit_tokens", 0)
                        info["reasoning_tokens"] = (usage.get("completion_tokens_details") or {}).get("reasoning_tokens")
                    yield event
                return
            except (httpx.TransportError, ProviderError) as exc:
                if isinstance(exc, ProviderError) and not re.search(r"HTTP (408|429|5\d\d)", str(exc)):
                    raise
                if sent:
                    # Never replay a click that may already be in the dispatch queue.
                    info["truncated_stream"] = True
                    # A partial command is invalid. Discard any unterminated line.
                    yield {"choices": [{"delta": {"content": " <truncated>\n"}}]}
                    return
                if attempt == 4:
                    raise
                await asyncio.sleep(2 ** attempt)

    openai_compatible.sse_json = monitored


async def main():
    init = exchange(dict(kind="ready"))
    screen = VirtualScreen(SessionClock(), init)
    provider = DeepSeekProvider("deepseek-flash", init.pop("key"), "https://api.deepseek.com")
    if provider.coordinate_space != NORM1000:
        raise RuntimeError("Unexpected coordinate convention")
    monitor(provider)
    config = BrainConfig(max_turns=init["turns"], max_seconds=float("inf"), dry_run=False, draw=False,
                         platform="linux", verify_done=False, early_done_threshold=None, replan_check=False)
    brain = LoggedBrain(provider=provider, decider=None, ring=screen, executor=screen, gate=SafetyGate(),
                        clock=screen.clock, config=config, printer=lambda *_: None)
    brain.origin = init["origin"]
    try:
        result = await brain.run(init["prompt"])
        if result.status == "error":
            error = re.search(r"HTTP \d{3}", result.error or "")
            print(json.dumps(dict(kind="error", code=error[0] if error else
                                  (result.error or "").split(":")[0][:35])), flush=True)
        else:
            print(json.dumps(dict(kind="done", status=result.status, turns=result.turns)), flush=True)
    finally:
        await _http.aclose_all()


if __name__ == "__main__":
    asyncio.run(main())
