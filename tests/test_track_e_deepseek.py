"""Offline contract tests for the DeepSeek screenshot adapter."""
import base64
from io import BytesIO
import json
from urllib.error import HTTPError

import pytest

import track_e_deepseek as ds


def test_private_file_and_environment(tmp_path, monkeypatch):
    key = tmp_path / "test.key"
    key.write_text("file-test-value\n")
    key.chmod(0o644)
    monkeypatch.setenv("DEEPSEEK_API_KEY", "env-test-value")
    assert ds.read_key() == "env-test-value"
    with pytest.raises(ValueError, match="private"):
        ds.read_key(key)
    key.chmod(0o600)
    assert ds.read_key(key) == "file-test-value"
    link = tmp_path / "link"
    link.symlink_to(key)
    with pytest.raises(ValueError):
        ds.read_key(link)
    key.write_text("not\none\nkey")
    with pytest.raises(ValueError, match="single"):
        ds.read_key(key)


@pytest.fixture
def client(monkeypatch):
    monkeypatch.setenv("DEEPSEEK_API_KEY", "fake-test-value")
    return ds.DeepSeek()


def fake_reply(decision, reason="stop"):
    data = {"model": "deepseek-flash", "system_fingerprint": "test-fingerprint",
            "usage": {"prompt_tokens": 1200, "completion_tokens": 123, "prompt_cache_hit_tokens": 32,
                      "completion_tokens_details": {"reasoning_tokens": 100}},
            "choices": [{"finish_reason": reason, "message": {
                "content": json.dumps(decision), "reasoning_content": "never log this"}}]}
    return BytesIO(json.dumps(data).encode())


def test_vision_payload_and_usage(client, monkeypatch):
    decision = {"clicks": [{"x": 1439, "y": 839}], "memory": "ok"}

    def reply(request, timeout):
        assert request.full_url == "https://api.deepseek.com/chat/completions"
        assert request.get_header("Authorization") == "Bearer fake-test-value"
        assert timeout == 12
        body = json.loads(request.data)
        assert "tools" not in body and "max_tokens" not in body
        assert body["model"] == "deepseek-flash" and body["reasoning_effort"] == "low"
        assert body["response_format"] == {"type": "json_object"}
        text, image = body["messages"][0]["content"]
        assert text["text"].startswith("task") and "JSON" in text["text"]
        assert image["image_url"]["detail"] == "original"
        assert base64.b64decode(image["image_url"]["url"].split(",")[1]) == b"screen"
        assert b"fake-test-value" not in request.data
        return fake_reply(decision)

    monkeypatch.setattr(client._opener, "open", reply)
    action, usage = client.decide(b"screen", "task", 12)
    assert action == decision
    assert usage == {"input_tokens": 1200, "output_tokens": 123, "cached_input_tokens": 32}
    assert client.metadata["reasoning_tokens"] == 100
    assert "never log this" not in str(client.metadata)


@pytest.mark.parametrize("reason,points", [
    ("length", [{"x": 2, "y": 1}]), ("stop", [{"x": 1, "y": 2}]*9),
    ("stop", [{"x": 1440, "y": 1}]), ("stop", [{"x": 2.0, "y": 1}]),
    ("stop", [{"op": "home"}]), ("stop", [{"x": 2, "y": -1}]),
])
def test_reject_whole_invalid_batch(client, monkeypatch, reason, points):
    pytest.importorskip("fetchbench_protocol")
    pytest.importorskip("playwright.sync_api")
    pytest.importorskip("flask")
    from track_e import decide
    monkeypatch.setattr(client._opener, "open", lambda *a, **kw: fake_reply(
        {"clicks": points, "memory": "test"}, reason))
    decision, cost = decide(client, b"screen", "task", 30)
    assert not decision["clicks"] and client.metadata["invalid_action"] and cost["output_tokens"] == 123


@pytest.mark.parametrize("code,kind", [(401, RuntimeError), (402, RuntimeError), (429, ConnectionError)])
def test_http_errors_are_redacted(client, monkeypatch, code, kind):
    def denied(*args, **kwargs):
        raise HTTPError(ds.ENDPOINT, code, "fake-test-value", {}, BytesIO(b"fake-test-value"))
    monkeypatch.setattr(client._opener, "open", denied)
    with pytest.raises(kind, match=str(code)) as exc:
        client.decide(b"", "", 5)
    assert "fake-test-value" not in str(exc.value)
