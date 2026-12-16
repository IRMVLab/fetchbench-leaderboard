"""DeepSeek screenshot client and optional local credential setup for Track E."""

import argparse
import base64
from datetime import datetime, timezone
from getpass import getpass
from http.client import HTTPException
import json
import os
from pathlib import Path
import stat
import subprocess
import sys
from urllib.error import HTTPError, URLError
from urllib.request import HTTPRedirectHandler, Request, build_opener


KEY_FILE = Path.home() / ".config" / "fetchbench" / "deepseek.key"
ENDPOINT = "https://api.deepseek.com/chat/completions"
MODEL = "deepseek-flash"
FORMAT = """Return only one JSON object, for example {"clicks":[{"x":123,"y":456}],"memory":"brief state note"}.
Use 0 to 8 single left clicks in order. Coordinates are absolute integer pixels, x=0..1439 and y=0..839.
Use a string of at most 400 characters for memory. An empty clicks array stops the trial."""


def clean_key(value):
    value = value.strip()
    if not value or not value.isascii() or not value.isprintable() or " " in value:
        raise ValueError("Expected a single DeepSeek key without spaces.")
    return value


def configure(path=KEY_FILE):
    if not sys.stdin.isatty():
        raise SystemExit("Run --configure interactively in a local terminal.")
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    key = clean_key(getpass("DeepSeek API Key（输入时不显示）> "))
    try:
        fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    except FileExistsError:
        raise SystemExit(f"Existing key file left unchanged: {path}") from None
    with os.fdopen(fd, "w", encoding="ascii") as f:
        f.write(key + "\n")
    print(f"密钥已保存到 {path}。未发起 API 调用。")


def read_key(path=None):
    if path is None and os.environ.get("DEEPSEEK_API_KEY"):
        return clean_key(os.environ["DEEPSEEK_API_KEY"])
    try:
        fd = os.open(path or KEY_FILE, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    except OSError:
        raise ValueError("Set DEEPSEEK_API_KEY or run scripts/track_e_deepseek.py --configure.") from None
    with os.fdopen(fd, encoding="utf-8") as f:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077:
            raise ValueError("The DeepSeek key file must be private to its owner (chmod 600).")
        return clean_key(f.read())


class _NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


class DeepSeek:
    """One independent vision request per turn. Never expose host tools or evaluator data."""

    def __init__(self, key_file=None):
        self._key = read_key(key_file)
        self._opener = build_opener(_NoRedirect())
        self.metadata = {}

    def decide(self, pixels, prompt, timeout):
        if timeout <= 0:
            raise subprocess.TimeoutExpired("DeepSeek", timeout)
        image = "data:image/png;base64," + base64.b64encode(pixels).decode("ascii")
        content = [{"type": "text", "text": prompt + "\n" + FORMAT},
                   {"type": "image_url", "image_url": {"url": image, "detail": "original"}}]
        # The API counts thinking tokens against max_tokens. Keep its default
        # and let the shared episode deadline bound the decision.
        body = dict(model=MODEL, messages=[{"role": "user", "content": content}],
                    reasoning_effort="low", stream=False,
                    response_format={"type": "json_object"})
        choice, cost = self.request(body, timeout)
        # An incomplete model action is a scored stop. Never dispatch partial clicks.
        try:
            if choice["finish_reason"] != "stop":
                raise ValueError
            decision = json.loads(choice["message"].get("content"))
        except (TypeError, ValueError):
            decision = None
        return decision, cost

    def request(self, body, timeout):
        """Send a Chat Completions request and retain only non-content metadata."""
        request = Request(ENDPOINT, data=json.dumps(body).encode("utf-8"),
                          headers={"Content-Type": "application/json"})
        request.add_unredirected_header("Authorization", "Bearer " + self._key)
        try:
            with self._opener.open(request, timeout=timeout) as response:
                data = json.load(response)
        except HTTPError as exc:
            exc.close()
            if exc.code in (408, 429) or exc.code >= 500:
                raise ConnectionError(f"DeepSeek HTTP {exc.code}") from None
            hint = {401: "check the DeepSeek key", 402: "check the DeepSeek balance",
                    403: "check API access"}.get(exc.code, "check the request format")
            raise RuntimeError(f"DeepSeek HTTP {exc.code}, {hint}") from None
        except TimeoutError:
            raise subprocess.TimeoutExpired("DeepSeek", timeout) from None
        except (URLError, OSError, HTTPException, ValueError):
            raise ConnectionError("DeepSeek request or response failed") from None

        try:
            choice = data["choices"][0]
            usage = data["usage"]
            cost = dict(input_tokens=usage["prompt_tokens"], output_tokens=usage["completion_tokens"],
                        cached_input_tokens=usage.get("prompt_cache_hit_tokens", 0))
            if not all(type(v) is int and v >= 0 for v in cost.values()):
                raise ValueError
            if not isinstance(choice["message"], dict):
                raise ValueError
            self.metadata = dict(received_utc=datetime.now(timezone.utc).isoformat(),
                                 response_model=data.get("model"), fingerprint=data.get("system_fingerprint"),
                                 finish_reason=choice["finish_reason"], reasoning_effort=body["reasoning_effort"],
                                 reasoning_tokens=(usage.get("completion_tokens_details") or {}).get("reasoning_tokens"))
        except (AttributeError, KeyError, TypeError, ValueError, IndexError):
            raise ConnectionError("Malformed DeepSeek response envelope") from None
        return choice, cost


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--configure", action="store_true", required=True, help="Save a local private API key")
    parser.parse_args()
    configure()
