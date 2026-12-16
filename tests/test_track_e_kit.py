"""Lightweight packaging checks. No browser login, robot assets or provider access required."""
import copy
import hashlib
import importlib
import json
from pathlib import Path
import subprocess
import sys
import zipfile

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture
def kit(monkeypatch):
    monkeypatch.syspath_prepend(str(ROOT / "track_e"))
    return tuple(importlib.import_module(m) for m in ("run", "replay", "package"))


def test_one_task_default_and_client_routing(kit):
    run, _, _ = kit
    cases = list(run.tasks())
    assert len({c[0] for c in cases}) == len(cases) == 52
    assert ("desk", "RigidObjDesk_0", 3, "on_table") in cases
    for client in run.CLIENTS:
        args = type("Options", (), dict(client=client, case="desk", profile="E1", all=False,
                                        port=8765, gpt_model=None))()
        cmd = run.command(args, "out")
        assert cmd.count("desk") == 1
        if client != "console":
            assert cmd[cmd.index("--profiles")+1] == "E1"
        if client in ("deepseek", "deepseek-freefall"):
            assert cmd[0] == "track_e_systems.py"
            assert cmd[cmd.index("--system")+1] == ("freefall" if "freefall" in client else "direct")
        if client == "gpt-freefall":
            assert "--freefall-src" in cmd
        if client == "gpt":
            assert cmd[0] == "track_e.py" and "--deepseek" not in cmd
    assert len(subprocess.check_output([sys.executable, str(ROOT / "track_e/run.py"), "list"]).splitlines()) == 52


def test_safe_examples_and_click_limits(kit):
    _, replay, pkg = kit
    for name in pkg.NAMES:
        doc = json.loads((ROOT / f"track_e/examples/{name}.json").read_text())
        replay.validate(doc)
        assert "memory" not in str(doc) and "reasoning_content" not in str(doc)
        assert doc["turns"] and len(doc["trajectory_sha256"]) == 64
        trajectory = ROOT / f"track_e/examples/{name}.npz"
        assert replay.file_hash(trajectory) == doc["trajectory_sha256"]
        with np.load(trajectory, allow_pickle=False) as data:
            assert data.files == ["qpos"] and len(data["qpos"]) == doc["ticks"] + 1
            assert np.isfinite(data["qpos"]).all()
        for bad in ([[0, True]], [[1440, 0]], [[0, -1]], [[1, 1]]*9):
            altered = copy.deepcopy(doc)
            altered["turns"][0]["clicks"] = bad
            with pytest.raises(ValueError):
                replay.validate(altered)


def test_source_archive_is_allowlisted(tmp_path, kit):
    _, _, package = kit
    target = tmp_path / "kit.zip"
    package.build(target, [])
    with zipfile.ZipFile(target) as archive:
        prefix = "fetchbench-track-e/"
        checks = archive.read(prefix + "SHA256SUMS").decode().splitlines()
        assert len(checks)+1 == len(archive.namelist())
        for line in checks:
            digest, name = line.split("  ", 1)
            assert not {"runs", ".git", ".venv", "__pycache__", ".."}.intersection(Path(name).parts)
            assert not name.endswith((".key", ".jsonl", ".env"))
            assert hashlib.sha256(archive.read(prefix+name)).hexdigest() == digest
    with pytest.raises(FileExistsError):
        package.build(target, [])


def test_html_is_self_contained_and_escapes_data(tmp_path, kit):
    _, replay, _ = kit
    (tmp_path / "screen-000.png").write_bytes(b"\x89PNG\r\n\x1a\n")
    text = replay.viewer({"turns": [], "model": "</script><script>bad()</script>"}, tmp_path)
    assert "data:image/png;base64," in text and "/*REPLAY_DATA*/" not in text
    assert "</script><script>bad()" not in text and "default-src 'none'" in text


def test_reference_selection_and_legacy_guard(tmp_path, kit):
    _, replay, _ = kit
    path = tmp_path / "clicks.json"
    assert replay.reference_for(path) is None
    (tmp_path / "trajectory.npz").touch()
    assert replay.reference_for(path) == tmp_path / "trajectory.npz"
    assert replay.reference_for(tmp_path / "unrelated.json") is None
    path.with_suffix(".npz").touch()
    assert replay.reference_for(path) == path.with_suffix(".npz")
    for name in ("gpt", "gpt-freefall", "deepseek"):
        trace = json.loads((ROOT / f"track_e/examples/{name}.json").read_text())
        with pytest.raises(ValueError, match="pre-patch"):
            replay.replay(trace, tmp_path / "replay", legacy_panda=True)


def test_campaign_archive_pairs_and_validates_tasks(tmp_path, kit, monkeypatch):
    _, _, package = kit
    monkeypatch.setattr(package, "tasks", lambda: [("basket",)])
    records = {}
    for profile, name in (("E1", "gpt"), ("E2", "gpt-freefall")):
        folder = tmp_path / "run/codex" / profile / "basket"
        folder.mkdir(parents=True)
        (folder / "result.json").touch()
        doc = json.loads((ROOT / f"track_e/examples/{name}.json").read_text())
        doc["source"] = "codex"
        records[profile] = doc
        (folder / "trajectory.npz").write_bytes((ROOT / f"track_e/examples/{name}.npz").read_bytes())
    monkeypatch.setattr(package, "extract", lambda f: (records[f.parents[1].name], f.parent))
    target = tmp_path / "data.zip"
    package.build(target, [], [tmp_path / "run"])
    with zipfile.ZipFile(target) as archive:
        prefix = "fetchbench-trajectories/"
        index = json.loads(archive.read(prefix + "index.json"))
        assert {r["path"] for r in index} == {"codex/E1/basket", "codex/E2/basket"}
        for row in index:
            base = prefix + row["path"]
            trace = json.loads(archive.read(base + "/clicks.json"))
            assert trace["trajectory_sha256"] == hashlib.sha256(archive.read(base + "/trajectory.npz")).hexdigest()
    records["E2"]["source"] = "freefall"
    with pytest.raises(ValueError, match="one system"):
        package.build(tmp_path / "mixed.zip", [], [tmp_path / "run"])
    records["E2"].update(source="codex", profile="E1")
    with pytest.raises(ValueError, match="one system"):
        package.build(tmp_path / "duplicate.zip", [], [tmp_path / "run"])
