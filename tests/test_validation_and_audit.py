import base64
import copy
import hashlib
import io
import json
import shutil
import subprocess
import zipfile
from pathlib import Path

import numpy as np
import pytest
import yaml

import audit_trajectories as audit
import review_pr
import source_commit
from sign_execution_receipt import sign_receipt
import validate_submission as checker
from build_leaderboard import build
from generate_sample_submissions import generate, write_npz
from validate_submission import ROOT, ValidationError, validate_submission


@pytest.fixture(scope="session")
def fixtures(tmp_path_factory):
    root = tmp_path_factory.mktemp("submissions")
    generate(root)
    return root


@pytest.fixture
def atlas(tmp_path, fixtures):
    source = fixtures / "motion_planning" / "demo-atlas"
    return Path(shutil.copytree(source, tmp_path / source.parent.name / source.name))


@pytest.fixture
def canopy(tmp_path, fixtures):
    source = fixtures / "grasp_planning" / "demo-canopy"
    return Path(shutil.copytree(source, tmp_path / source.parent.name / source.name))


def edit_json(path, change):
    value = json.loads(path.read_text())
    change(value)
    path.write_text(json.dumps(value))


def edit_meta(path, change):
    meta = yaml.safe_load(path.read_text())
    change(meta)
    path.write_text(yaml.safe_dump(meta))


def test_tier2_tier3_and_build(fixtures, tmp_path):
    entries = [validate_submission(path, allow_demo=True) for path in checker.submission_dirs(fixtures)]
    assert len(entries) == 4
    assert {entry["audit"] for entry in entries} == {"trajectory_cpu", "log"}
    for entry in entries:
        summary = entry["summary"]
        assert summary["n"] == sum(summary["failure_buckets"].values()) == 52
        assert {k: v["n"] for k, v in summary["categories"].items()} == checker.CATEGORIES
        assert entry["meta"]["demo"]
    output = tmp_path / "site/data/leaderboard.json"
    payload = build(fixtures, output)
    assert json.loads(output.read_text()) == payload
    assert output.with_suffix(".js").read_text().startswith("window.FETCHBENCH_LOCAL_DATA")
    assert payload["production_ready"]
    assert payload["protocol_version"] == "2.0"
    assert payload["denominator"] == 52


@pytest.mark.parametrize(("mutate", "reason"), [
    (lambda tasks: tasks.pop(), "expected minItems 52, got 51"),
    (lambda tasks: tasks.__setitem__(0, copy.deepcopy(tasks[1])), "duplicate public task"),
    (lambda tasks: tasks[0].update(category="on_table"), "incorrect category"),
    (lambda tasks: tasks[0].update(strict_cf_success=True, official_success=False), "requires official_success"),
    (lambda tasks: tasks[0].update(total_wall_ms=1), "total_wall_ms"),
])
def test_per_task_forgery(atlas, mutate, reason):
    edit_json(atlas / "per_task.json", mutate)
    with pytest.raises(ValidationError, match=reason):
        validate_submission(atlas, allow_demo=True)


@pytest.mark.parametrize(("mutate", "reason"), [
    (lambda doc: doc["metrics"]["official_success"].update(pct=17), r"summary\.metrics\.official_success\.pct"),
    (lambda doc: doc["failure_buckets"].update(start_invalid=0), "7 bucket counts must sum to 52"),
    (lambda doc: doc["categories"]["on_shelf"].update(n=18), r"summary.*on_shelf\.n"),
    (lambda doc: doc["timing_breakdown_ms"].update(total_wall_med_ms=1), "total_wall_med_ms"),
])
def test_summary_forgery(atlas, mutate, reason):
    edit_json(atlas / "summary.json", mutate)
    with pytest.raises(ValidationError, match=reason):
        validate_submission(atlas, allow_demo=True)


@pytest.mark.parametrize(("mutate", "reason"), [
    (lambda meta: meta["pack_sha256"].update(ga_pack="f" * 64), "pack_sha256.ga_pack"),
    (lambda meta: meta["fairness_declaration"].pop("online_ik_included"), "online_ik_included"),
    (lambda meta: meta["fairness_declaration"].update(zero_scene_cache=False), "zero_scene_cache"),
    (lambda meta: meta.update(verification_tier=checker.TIER1), "maintainer-only"),
    (lambda meta: meta.update(verification_tier=checker.TIER4), "maintainer-only"),
    (lambda meta: meta.update(timeout_s=5.1), "fast_5s"),
])
def test_meta_tampering(atlas, mutate, reason):
    edit_meta(atlas / "meta.yaml", mutate)
    with pytest.raises(ValidationError, match=reason):
        validate_submission(atlas, allow_demo=True)


def test_demo_and_production_boundaries(atlas):
    with pytest.raises(ValidationError, match="synthetic demo"):
        validate_submission(atlas)
    edit_meta(atlas / "meta.yaml", lambda m: m.pop("demo"))
    with pytest.raises(ValidationError, match="fixed_eval_client_version does not match lock"):
        validate_submission(atlas)


def test_partial_pc_no_gt_claim(canopy):
    edit_meta(canopy / "meta.yaml", lambda m: m["fairness_declaration"].update(partial_pc_no_gt_access=False))
    with pytest.raises(ValidationError, match="partial_pc_no_gt_access"):
        validate_submission(canopy, allow_demo=True)


@pytest.mark.parametrize(("mutate", "reason"), [
    (lambda rows: rows[0]["rotation"][0].__setitem__(0, -1), r"SO\(3\)"),
    (lambda rows: rows[0]["rotation"][0].__setitem__(0, 1.01), r"SO\(3\)"),
    (lambda rows: rows.extend(copy.deepcopy(rows) * 32), "too many grasp candidates"),
])
def test_track_b_actual_grasps(canopy, mutate, reason):
    edit_json(canopy / "per_task.json", lambda tasks: mutate(next(t["grasp_candidates"] for t in tasks if t["grasp_candidates"])))
    with pytest.raises(ValidationError, match=reason):
        validate_submission(canopy, allow_demo=True)


def test_track_b_planner_lock(canopy):
    edit_meta(canopy / "meta.yaml", lambda m: m["grasp_eval_meta"].update(fixed_motion_planner_version="other"))
    with pytest.raises(ValidationError, match="fixed_motion_planner_version"):
        validate_submission(canopy, allow_demo=True)


@pytest.fixture
def evaluator(tmp_path):
    private = tmp_path / "evaluator.pem"
    subprocess.run(["openssl", "genpkey", "-algorithm", "ED25519", "-out", str(private)], check=True)
    public = subprocess.check_output(["openssl", "pkey", "-in", str(private), "-pubout"], text=True)

    def sign(path, locks):
        locks["production"]["evaluator_public_keys"] = {"test-evaluator": public}
        receipt_path = path / "execution_receipt.json"
        phases = checker.read_json(receipt_path)["phases"]
        signed = sign_receipt(path, phases, "test-evaluator", private, locks)
        receipt_path.write_text(json.dumps(signed))
    return sign


def test_pr_gate_reads_head_blobs_without_checkout(atlas, tmp_path, monkeypatch, evaluator):
    repo = tmp_path / "repo"
    repo.mkdir()
    monkeypatch.setattr(review_pr, "ROOT", repo)
    locks = checker.read_json(ROOT / "protocols" / "pack_checksums.json")
    locks["production"] = locks["demo"]
    original_read = checker.read_json
    def trusted_read(path):
        return locks if path.name == "pack_checksums.json" else original_read(path)

    monkeypatch.setattr(checker, "read_json", trusted_read)
    monkeypatch.setattr(review_pr, "read_json", trusted_read)

    def git(*args):
        return subprocess.check_output(["git", *args], cwd=repo, text=True).strip()

    git("init", "-q")
    git("config", "user.name", "Fixture")
    git("config", "user.email", "fixture@example.org")
    git("commit", "-q", "--allow-empty", "-m", "base")
    base = git("rev-parse", "HEAD")
    path = repo / "submissions" / "motion_planning" / atlas.name
    shutil.copytree(atlas, path)
    edit_meta(path / "meta.yaml", lambda m: m.pop("demo"))
    evaluator(path, locks)
    monkeypatch.setattr(source_commit, "verify_public_commit", lambda *args: None)
    git("add", "submissions")
    git("commit", "-qm", "candidate")
    head = git("rev-parse", "HEAD")
    edit_meta(path / "meta.yaml", lambda m: m.update(verification_tier=checker.TIER1))
    git("commit", "-qam", "self-promotion")
    promoted = git("rev-parse", "HEAD")
    (repo / "pyproject.toml").write_text("# proposed validator change\n")
    git("add", "pyproject.toml")
    git("commit", "-qm", "policy change")
    mixed = git("rev-parse", "HEAD")
    git("checkout", "-q", "--detach", base)
    assert "32/52 | 29/52" in review_pr.review(base, head, False, 12345)
    assert git("rev-parse", "HEAD") == base
    with pytest.raises(ValidationError, match="maintainer-only"):
        review_pr.review(base, promoted, False, 12345)
    with pytest.raises(ValidationError, match="separate submission changes"):
        review_pr.review(base, mixed, False, 12345)


@pytest.mark.parametrize(("mutate", "reason"), [
    (lambda paths, key: paths[key].__setitem__((0, 0), 4), "joint limit"),
    (lambda paths, key: paths[key].__setitem__((0, 0), np.nan), "NaN/Inf"),
    (lambda paths, key: paths[key].__setitem__((0, 0), np.inf), "NaN/Inf"),
    (lambda paths, key: paths[key].__setitem__((0, 0), 1), "joint step"),
    (lambda paths, key: paths.update({key: paths[key].astype(np.float64)}), "float32"),
    (lambda paths, key: paths.update({key: paths[key][:, :6]}), "float32"),
    (lambda paths, key: paths.update({key: paths[key][:0]}), "nonempty"),
    (lambda paths, key: paths.pop(key), "missing required trajectory"),
    (lambda paths, key: paths.update({"invalid_key": paths.pop(key)}), "unexpected trajectory key"),
])
def test_trajectory_cheats(atlas, mutate, reason):
    trajectory = atlas / "trajectories.npz"
    with np.load(trajectory, allow_pickle=False) as archive:
        values = dict(archive)
    mutate(values, next(iter(values)))
    write_npz(trajectory, values)
    with pytest.raises(ValidationError, match=reason):
        validate_submission(atlas, allow_demo=True)


def test_duplicate_trajectory_member(atlas):
    path = atlas / "trajectories.npz"
    with zipfile.ZipFile(path, "a") as z:
        key = z.namelist()[0]
        with pytest.warns(UserWarning, match="Duplicate name"):
            z.writestr(key, z.read(key))
    with pytest.raises(ValidationError, match="duplicate trajectory key"):
        validate_submission(atlas, allow_demo=True)


def test_manifest_requires_verified_release_bytes(atlas, monkeypatch):
    path = atlas / "trajectories.npz"
    content = path.read_bytes()
    path.unlink()
    manifest = atlas / "trajectories.manifest.json"
    manifest.write_text(json.dumps({
        "url": "https://github.com/example/fetchbench/releases/download/v1/traj.npz",
        "size_bytes": len(content), "sha256": hashlib.sha256(content).hexdigest(),
    }))

    class StubOpener:
        def open(self, url, *, timeout):
            assert url.endswith("/v1/traj.npz") and timeout == 20
            return io.BytesIO(content)

    monkeypatch.setattr(audit.urllib.request, "build_opener", lambda handler: StubOpener())
    with pytest.raises(ValidationError, match="byte-level audit"):
        validate_submission(atlas, allow_demo=True)
    assert validate_submission(atlas, allow_demo=True, download=True)["audit"] == "trajectory_cpu"
    edit_json(manifest, lambda m: m.update(sha256="0" * 64))
    with pytest.raises(ValidationError, match="asset SHA-256"):
        validate_submission(atlas, allow_demo=True, download=True)
    edit_json(manifest, lambda m: m.update(url="https://other.example/traj.npz"))
    with pytest.raises(ValidationError, match="public GitHub Release asset"):
        validate_submission(atlas, allow_demo=True, download=True)


@pytest.mark.parametrize("flag", [True, False])
def test_exact_hook_compares_declared_collision(atlas, monkeypatch, flag):
    class Exact:
        def __init__(self, path):
            assert path == atlas
            self.frames = 0

        def collides(self, scene_name, task_id, phase, q):
            self.frames += len(q)
            assert scene_name.startswith("RigidObj") and task_id in range(4)
            assert phase in audit.PHASES and q.shape == (20, 7)
            return flag

    monkeypatch.setattr(audit, "ExactGTMeshAuditor", Exact)
    if flag:
        with pytest.raises(ValidationError, match="exact GT mesh collision differs"):
            validate_submission(atlas, allow_demo=True, strict_fcl=True, assets_dir=atlas)
    else:
        result = validate_submission(atlas, allow_demo=True, strict_fcl=True, assets_dir=atlas)
        assert result["audit"] == "exact_gt_mesh"


def test_fcl_triangle_replay(tmp_path):
    pytest.importorskip("fcl")
    trimesh = pytest.importorskip("trimesh")
    trimesh.creation.box().export(tmp_path / "box.ply")
    links = [f"panda_link{i}" for i in range(8)] + ["panda_hand", "panda_leftfinger", "panda_rightfinger"]
    scene_tf = np.eye(4)
    scene_tf[0, 3] = 50.25
    manifest = {"scene__t0__approach": {"moving": dict.fromkeys(links, "box.ply"),
        "static": {"wall": {"mesh": "box.ply", "world_from_mesh": scene_tf.tolist()}},
        "ignore_self_pairs": [], "ignore_scene_pairs": []}}
    (tmp_path / "collision_manifest.json").write_text(json.dumps(manifest))
    (tmp_path / "fk_adapter.py").write_text(
        f"import numpy as np\nLINKS = {links!r}\n"
        "def frame_transforms(scene_name, task_id, phase, frame_idx, q):\n"
        "    poses = {link: np.eye(4) for link in LINKS}\n"
        "    for i, link in enumerate(LINKS):\n"
        "        poses[link][0, 3] = 3 * i\n"
        "    if q[0] < 0:\n"
        "        poses[LINKS[0]][0, 3] = 3.25\n"
        "    elif q[0] > 0:\n"
        "        poses[LINKS[0]][0, 3] = 50\n"
        "    return poses\n"
    )
    exact = audit.ExactGTMeshAuditor(tmp_path)
    initial = np.zeros((2, 7), dtype=np.float32)
    with pytest.raises(ValidationError, match="panda_link0: mesh differs from pinned"):
        exact.audit_path("scene", 0, "approach", initial)
    # Only this synthetic geometry fixture uses a box for every robot link.
    exact.robot_hashes = dict.fromkeys(links, hashlib.sha256((tmp_path / "box.ply").read_bytes()).hexdigest())
    assert exact.audit_path("scene", 0, "approach", initial) == audit.clear_mesh_report(2)
    for test_joint in [1, -1]:
        q = initial.copy()
        q[-1, 0] = test_joint
        report = exact.audit_path("scene", 0, "approach", q)
        assert report["audited_pts"] == 2 and report["col_step"] == 1 and report["col_steps"] == 1
        assert report["col_body"] == ("panda_link0" if test_joint == 1 else "panda_link0/panda_link1")
        assert report["max_pen_mm"] >= 0 and exact.collides("scene", 0, "approach", q)

    # Two simultaneous scene contacts count once. Excluding one pair leaves the other active.
    entry = exact.index["scene__t0__approach"]
    entry["static"]["second_wall"] = entry["static"]["wall"]
    entry["ignore_scene_pairs"] = [["panda_link0", "wall"]]
    q = np.ones((3, 7))
    report = exact.audit_path("scene", 0, "approach", q)
    assert (report["col_step"], report["col_steps"]) == (0, 3)
    entry["ignore_scene_pairs"].append(["panda_link0", "second_wall"])
    assert exact.audit_path("scene", 0, "approach", q) == audit.clear_mesh_report(3)

    # Retrieval starts with the held object on the wall. Its name and frame zero are preserved.
    entry["moving"]["carried_object"] = "box.ply"
    exact.index["scene__t0__retrieval"] = entry
    approach_fk = exact.transforms

    def retrieval_fk(scene, task, phase, frame, q):
        poses = approach_fk(scene, task, phase, frame, q)
        poses["carried_object"] = scene_tf.copy()
        poses["carried_object"][0, 3] += 0.25 if frame == 0 else 8
        return poses

    exact.transforms = retrieval_fk
    report = exact.audit_path("scene", 0, "retrieval", initial)
    assert (report["col_step"], report["col_steps"], report["col_body"]) == (0, 1, "carried_goal")


def test_triangle_bvh_preserves_gap_between_components(tmp_path):
    fcl = pytest.importorskip("fcl")
    trimesh = pytest.importorskip("trimesh")
    # The probe cuts through a face of the hull, in the gap between the original pieces.
    pieces = [trimesh.creation.box().apply_translation([0, y, 0]) for y in (-1, 1)]
    original = trimesh.util.concatenate(pieces)
    original.export(tmp_path / "multipart.obj")
    original.convex_hull.export(tmp_path / "hull.obj")
    trimesh.creation.box(extents=[.1] * 3).apply_translation([.5, 0, 0]).export(tmp_path / "probe.obj")
    (tmp_path / "collision_manifest.json").write_text("{}")
    (tmp_path / "fk_adapter.py").write_text("frame_transforms = None")
    replay = audit.ExactGTMeshAuditor(tmp_path)
    probe = replay.collision_object("probe.obj")
    for asset, expected in (("multipart.obj", False), ("hull.obj", True)):
        result = fcl.CollisionResult()
        fcl.collide(replay.collision_object(asset), probe, replay.request, result)
        assert result.is_collision == expected


def test_maintainer_signature_binds_evidence(atlas, tmp_path, monkeypatch, evaluator):
    if not shutil.which("openssl"):
        pytest.skip("OpenSSL is unavailable")
    private, public = tmp_path / "key.pem", tmp_path / "public.pem"
    subprocess.run(["openssl", "genpkey", "-algorithm", "ED25519", "-out", str(private)], check=True)
    subprocess.run(["openssl", "pkey", "-in", str(private), "-pubout", "-out", str(public)], check=True)
    locks = checker.read_json(ROOT / "protocols" / "pack_checksums.json")
    profile = dict(locks["demo"], maintainer_public_keys={"test-key": public.read_text()})
    locks["production"] = profile
    original_read = checker.read_json
    monkeypatch.setattr(checker, "read_json", lambda path: locks if path.name == "pack_checksums.json" else original_read(path))

    def promote(meta):
        meta.pop("demo")
        meta["verification_tier"] = checker.TIER1

    edit_meta(atlas / "meta.yaml", promote)
    evaluator(atlas, locks)
    monkeypatch.setattr(source_commit, "verify_public_commit", lambda *args: None)
    record = {"key_id": "test-key", "signed_on": "2026-12-10", "reproduction_url": "https://example.org/repro",
              "hidden_tier2": True}
    payload = tmp_path / "payload"
    payload.write_bytes(checker.attestation_payload(atlas, record, locks["protocol_version"]))
    signature = subprocess.check_output(["openssl", "pkeyutl", "-sign", "-rawin", "-inkey", str(private),
                                         "-in", str(payload)])
    record["signature"] = base64.b64encode(signature).decode()
    (atlas / "maintainer.json").write_text(json.dumps(record))
    assert validate_submission(atlas, allow_maintainer_tier1=True)["attestation"]["hidden_tier2"]
    edit_meta(atlas / "meta.yaml", lambda meta: meta.update(affiliation="changed"))
    with pytest.raises(ValidationError, match="signature verification failed"):
        validate_submission(atlas, allow_maintainer_tier1=True)


def test_valid_medians_need_not_add(fixtures, tmp_path):
    src = fixtures / "motion_planning/demo-orbit"
    path = Path(shutil.copytree(src, tmp_path / src.parent.name / src.name))
    tasks = checker.read_json(path / "per_task.json")
    for index, task in enumerate(tasks):
        for stage, field in enumerate(("build_ms", "ik_ms", "plan_ms")):
            task[field] = 100 if stage == index % 3 else 0
        task["total_wall_ms"] = 100
    expected = checker.summarize(tasks)
    (path / "per_task.json").write_text(json.dumps(tasks))
    (path / "summary.json").write_text(json.dumps(expected))
    edit_meta(path / "meta.yaml", lambda m: m.update(timing_breakdown_ms=expected["timing_breakdown_ms"]))
    result = validate_submission(path, allow_demo=True)
    times = result["summary"]["timing_breakdown_ms"]
    assert list(times.values()) == [0, 0, 0, 100]
    assert result["phase_totals_ms"] == {"build": 1800, "ik": 1700, "plan": 1700}


@pytest.mark.parametrize(("edit", "reason"), [
    ("stationary", "evaluator q_"), ("goal", "evaluator q_goal"), ("interior", "evaluator command digest"),
    ("missing_receipt", "execution_receipt.json"), ("changed_receipt", "trusted fixture"),
])
def test_evaluator_path_binding(atlas, edit, reason):
    path = atlas / "trajectories.npz"
    receipt_path = atlas / "execution_receipt.json"
    if edit == "missing_receipt":
        receipt_path.unlink()
    elif edit == "changed_receipt":
        record = checker.read_json(receipt_path)
        next(iter(record["phases"].values()))["q_start"][0] += 0.02
        receipt_path.write_text(json.dumps(record))
    else:
        with np.load(path, allow_pickle=False) as pack:
            paths = dict(pack)
        first = next(iter(paths.values()))
        if edit == "stationary":
            paths = dict.fromkeys(paths, first[:1])
        elif edit == "goal":
            first[-1, 0] += 0.02
        else:
            first[3, 0] += 0.001
        write_npz(path, paths)
    with pytest.raises(ValidationError, match=reason):
        validate_submission(atlas, allow_demo=True)


def test_external_receipt_and_source_required(atlas, evaluator, monkeypatch):
    locks = checker.read_json(ROOT / "protocols/pack_checksums.json")
    locks["production"] = dict(locks["demo"], evaluator_public_keys={})
    original_read = checker.read_json
    monkeypatch.setattr(checker, "read_json", lambda p: locks if p.name == "pack_checksums.json" else original_read(p))
    edit_meta(atlas / "meta.yaml", lambda m: m.pop("demo"))
    with pytest.raises(ValidationError, match="registered evaluator"):
        validate_submission(atlas)
    edit_meta(atlas / "meta.yaml", lambda m: m.update(repo_url="https://example.invalid/review/method"))
    evaluator(atlas, locks)
    with pytest.raises(ValidationError, match="trusted public Git host"):
        validate_submission(atlas)
    # The record for this run cannot be moved to a different source commit.
    edit_meta(atlas / "meta.yaml", lambda m: m.update(commit_sha="f" * 40))
    with pytest.raises(ValidationError, match="evaluator Ed25519 signature"):
        validate_submission(atlas)


def test_tier3_requires_public_source(fixtures, tmp_path, monkeypatch):
    source = fixtures / "motion_planning/demo-orbit"
    path = Path(shutil.copytree(source, tmp_path / source.parent.name / source.name))
    locks = checker.read_json(ROOT / "protocols/pack_checksums.json")
    locks["production"] = locks["demo"]
    original_read = checker.read_json
    monkeypatch.setattr(checker, "read_json", lambda p: locks if p.name == "pack_checksums.json" else original_read(p))
    def external(meta):
        meta.pop("demo")
        meta.update(repo_url="https://example.invalid/review-method", commit_sha="f" * 40)
    edit_meta(path / "meta.yaml", external)
    with pytest.raises(ValidationError, match="trusted public Git host"):
        validate_submission(path)


def test_public_git_ref_reachability(tmp_path, monkeypatch):
    repo = tmp_path / "source"
    repo.mkdir()
    def git(*args):
        return subprocess.check_output(["git", *args], cwd=repo, text=True).strip()
    git("init", "-q", "-b", "main")
    git("config", "user.name", "Fixture")
    git("config", "user.email", "fixture@example.org")
    git("commit", "-qm", "initial", "--allow-empty")
    ancestor = git("rev-parse", "HEAD")
    git("tag", "-a", "v1", "-m", "release")
    git("switch", "-qc", "side")
    git("commit", "-qm", "side", "--allow-empty")
    side = git("rev-parse", "HEAD")
    git("switch", "-q", "main")
    git("commit", "-qm", "new tip", "--allow-empty")
    tip = git("rev-parse", "HEAD")
    url = "https://github.com/example/method"
    real_run = subprocess.run

    def local_transport(args, **kwargs):
        if "fetch" in args:
            assert kwargs["env"]["GIT_ALLOW_PROTOCOL"] == "https"
            assert kwargs["env"]["GIT_TERMINAL_PROMPT"] == "0"
            assert "GH_TOKEN" not in kwargs["env"]
            args = [repo.as_uri() if value == url else value for value in args]
            kwargs["env"] = dict(kwargs["env"], GIT_ALLOW_PROTOCOL="file")
        return real_run(args, **kwargs)

    monkeypatch.setattr(source_commit.subprocess, "run", local_transport)
    for sha, ref in ((tip, "HEAD"), (ancestor, "HEAD"), (ancestor, "refs/tags/v1"), (side, "refs/heads/side")):
        source_commit.verify_public_commit(url, sha, ref, ("github.com",))
    for sha in (side, "f" * 40):
        with pytest.raises(ValidationError, match="not reachable"):
            source_commit.verify_public_commit(url, sha, "HEAD", ("github.com",))


def test_unavailable_source_fails_closed(monkeypatch):
    def unreachable(args, **kwargs):
        raise subprocess.TimeoutExpired(args, 90)
    monkeypatch.setattr(source_commit.subprocess, "run", unreachable)
    with pytest.raises(ValidationError, match="could not verify public Git source"):
        source_commit.verify_public_commit("https://gitlab.com/example/offline", "f" * 40, "HEAD", ("gitlab.com",))
