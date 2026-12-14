"""Audit trajectory evidence on CPU or replay it against trusted CAD assets."""
import hashlib
import importlib.util
import inspect
import json
import os
import shutil
import stat
import tempfile
import urllib.error
import urllib.request
import zipfile
from itertools import combinations
from pathlib import Path

import numpy as np

from validate_submission import (
    FILE_LIMIT, ROOT, TIER1, TIER2, TIER3, TIER4, ValidationError, arguments, check_files, check_https,
    check_mesh_report, check_release_url, finite, is_partial_mode, load_meta, read_json, require,
    schema_check, submission_dirs, verify_signature,
)

from fr3_model import Q_MIN, Q_MAX

MAX_STEP_RAD = 0.10
MAX_FRAMES = 20_000
MAX_EXPANDED_BYTES = 80_000_000
PHASES = {"approach": ("pure_approach_ok", "app_gt_mesh_col"),
          "retrieval": ("pure_retrieval_ok", "ret_gt_mesh_col")}
RELEASE_CDN = {"release-assets.githubusercontent.com", "objects.githubusercontent.com",
               "github-releases.githubusercontent.com"}


def clear_mesh_report(frames=0):
    return {"audited_pts": frames, "col_steps": 0, "col_step": -1,
            "col_body": "", "max_pen_mm": 0.0}


class ReleaseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        parts = check_https(newurl)
        require(parts.netloc in RELEASE_CDN, "release redirect must stay on GitHub asset CDN")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def _file_sha256(path):
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        while chunk := fh.read(1 << 20):
            digest.update(chunk)
    return digest.hexdigest()


def download_release(manifest, destination, *, cache_dir=None):
    check_release_url(manifest["url"])
    cache_root = cache_dir if cache_dir is not None else os.environ.get("FETCHBENCH_RELEASE_CACHE")
    cached = None
    if cache_root:
        cache_path = Path(cache_root)
        cache_path.mkdir(parents=True, exist_ok=True)
        cached = cache_path / f"{manifest['sha256']}.npz"
        if cached.is_file() and cached.stat().st_size == manifest["size_bytes"]:
            if _file_sha256(cached) == manifest["sha256"]:
                shutil.copyfile(cached, destination)
                return
    opener = urllib.request.build_opener(ReleaseRedirect())
    digest = hashlib.sha256()
    remaining = manifest["size_bytes"]
    try:
        with opener.open(manifest["url"], timeout=20) as response, destination.open("wb") as out:
            while chunk := response.read(min(1 << 20, remaining + 1)):
                remaining -= len(chunk)
                require(remaining >= 0, "release asset exceeds declared size")
                digest.update(chunk)
                out.write(chunk)
    except (OSError, urllib.error.URLError) as exc:
        raise ValidationError(f"unable to retrieve public Release asset: {exc}") from exc
    require(remaining == 0, "release asset size differs from manifest")
    require(digest.hexdigest() == manifest["sha256"], "release asset SHA-256 differs from manifest")
    if cached is not None:
        tmp_cache = cached.with_suffix(".tmp")
        shutil.copyfile(destination, tmp_cache)
        tmp_cache.replace(cached)


def trajectory_keys(tasks):
    expected = {}
    for task in tasks:
        for phase, (solved_flag, _) in PHASES.items():
            key = f"{task['scene_name']}__t{task['task_id']}__{phase}"
            expected[key] = task[solved_flag], task, phase
    return expected


def command_sha256(samples):
    """Hash the evaluator-accepted commands in canonical row-major little-endian float32."""
    return hashlib.sha256(np.asarray(samples, dtype="<f4").tobytes(order="C")).hexdigest()


def execution_payload(meta, tasks, record, version):
    """Bytes signed by the evaluator that accepted and recorded this run."""
    fields = ("submission_id", "track", "mode", "repo_url", "commit_sha", "pack_sha256",
              "fairness_declaration", "budget_tier", "timeout_s", "hardware")
    context = {key: meta[key] for key in fields if key in meta}
    for opt in ("protocol_version", "sim_backend", "upstream_assets_commit", "isolation", "compute_device", "grasp_eval_meta"):
        if opt in meta:
            context[opt] = meta[opt]
    body = {"type": "fetchbench.execution", "protocol": version, "context": context,
            "key_id": record["key_id"], "tasks": tasks, "phases": record["phases"]}
    if "partial_observation_sha256" in record:
        body["partial_observation_sha256"] = record["partial_observation_sha256"]
    return json.dumps(body, sort_keys=True, separators=(",", ":"), allow_nan=False).encode("ascii")


def verified_phases(path, meta, tasks, lock):
    receipt = read_json(path / "execution_receipt.json")
    finite(receipt)
    schema_check("execution_receipt", receipt)
    expected = {key for key, (solved, _, _) in trajectory_keys(tasks).items() if solved}
    require(receipt["phases"].keys() == expected, "execution receipt must cover exactly the solved task phases")
    if is_partial_mode(meta["mode"]) and not meta.get("demo"):
        require("partial_observation_sha256" in receipt, "missing signed Partial-PC observation evidence")
    receipt_version = receipt.get("protocol", meta.get("protocol_version", "1.2" if meta.get("demo") else lock["protocol_version"]))
    payload = execution_payload(meta, tasks, receipt, receipt_version)
    if meta.get("demo"):
        digest = lock["demo"]["execution_receipt_sha256"].get(meta["submission_id"])
        require(hashlib.sha256(payload).hexdigest() == digest, "demo execution receipt differs from trusted fixture")
    else:
        public_key = lock["production"]["evaluator_public_keys"].get(receipt["key_id"])
        require(public_key and "signature" in receipt, "execution receipt requires a registered evaluator signature")
        verify_signature(public_key, receipt["signature"], payload, "evaluator")
    return receipt["phases"]


def check_execution(key, q, reference):
    for sample, field in ((q[0], "q_start"), (q[-1], "q_goal")):
        require(np.allclose(sample, reference[field], rtol=0, atol=0.001),
                f"{key}: trajectory endpoint differs from evaluator {field}")
    require(command_sha256(q) == reference["command_sha256"],
            f"{key}: trajectory differs from evaluator command digest")


def inspect_member(file, info):
    require(not info.is_dir() and not stat.S_ISLNK(info.external_attr >> 16),
            f"{info.filename}: expected regular trajectory member")
    version = np.lib.format.read_magic(file)
    readers = {(1, 0): np.lib.format.read_array_header_1_0, (2, 0): np.lib.format.read_array_header_2_0}
    require(version in readers, f"{info.filename}: unsupported NPY header")
    shape, _, dtype = readers[version](file, max_header_size=1024)
    require(dtype == np.dtype("<f4") and len(shape) == 2 and shape[1] == 7 and
            1 <= shape[0] <= MAX_FRAMES, f"{info.filename}: expected nonempty (T, 7) float32 trajectory")
    require(info.file_size - file.tell() == shape[0] * 7 * 4, f"{info.filename}: NPY size mismatch")


def audit_npz(path, tasks, phases, exact=None, *, protocol_version="1.2"):
    expected = trajectory_keys(tasks)
    seen = set()
    for name, (solved, task, phase) in expected.items():
        if "exact_mesh_audit" in task:
            check_mesh_report(task["exact_mesh_audit"][phase], solved, task[PHASES[phase][1]], name)
    try:
        with zipfile.ZipFile(path) as archive:
            members = archive.infolist()
            require(len(members) <= len(expected) and
                    sum(info.file_size for info in members) <= MAX_EXPANDED_BYTES,
                    "trajectory archive exceeds member or expanded-byte limit")
            for info in members:
                name = info.filename.removesuffix(".npy")
                require(info.filename.endswith(".npy") and name in expected, f"unexpected trajectory key {info.filename}")
                require(name not in seen, f"duplicate trajectory key {name}")
                solved, task, phase = expected[name]
                require(solved, f"{name}: trajectory for a stage declared unsolved")
                with archive.open(info) as file:
                    inspect_member(file, info)
                    file.seek(0)
                    q = np.lib.format.read_array(file, allow_pickle=False, max_header_size=1024)
                require(np.isfinite(q).all(), f"{name}: NaN/Inf in trajectory")
                require(np.all((q >= Q_MIN) & (q <= Q_MAX)), f"{name}: FetchBench FR3 joint limit violation")
                if len(q) > 1:
                    require(np.max(np.abs(np.diff(q, axis=0))) <= MAX_STEP_RAD,
                            f"{name}: joint step exceeds {MAX_STEP_RAD} rad")
                check_execution(name, q, phases[name])
                if "exact_mesh_audit" in task:
                    expected_pts = (len(q) - 1 if protocol_version == "2.0" and phase == "retrieval" and len(q) > 1
                                    else len(q))
                    require(task["exact_mesh_audit"][phase]["audited_pts"] == expected_pts,
                            f"{name}: audited_pts differs from executed frame count")
                if exact is not None:
                    args = task["scene_name"], task["task_id"], phase, q
                    if "exact_mesh_audit" in task:
                        detailed_replay = getattr(exact, "audit_path", None)
                        require(callable(detailed_replay), f"{name}: exact hook must support detailed replay")
                        actual = detailed_replay(*args)
                        require(actual == task["exact_mesh_audit"][phase],
                                f"{name}: exact GT mesh diagnostics differ from replay")
                        collided = bool(actual["col_steps"])
                    else:
                        collided = exact.collides(*args)
                    require(bool(collided) == task[PHASES[phase][1]],
                            f"{name}: exact GT mesh collision differs from declared flag")
                seen.add(name)
    except (OSError, RuntimeError, ValueError, EOFError, zipfile.BadZipFile, NotImplementedError) as exc:
        if isinstance(exc, ValidationError):
            raise
        raise ValidationError(f"invalid trajectories.npz: {exc}") from exc
    for name, (solved, _, _) in expected.items():
        require(not solved or name in seen, f"missing required trajectory {name}")
    return "exact_gt_mesh" if exact else "trajectory_cpu"


class ExactGTMeshAuditor:
    """Evaluate triangle intersections using evaluator-owned phase geometry and FK."""
    def __init__(self, assets_dir, *, mesh_source="fetchbench_collision_coacd"):
        try:
            import fcl
            import trimesh
        except ImportError as exc:
            raise ValidationError("install the exact-audit extra (trimesh and python-fcl)") from exc
        self.fcl = fcl
        self.trimesh = trimesh
        self.mesh_source = str(mesh_source)
        hash_files = {
            "fetchbench_collision_coacd": ROOT / "protocols/robot/collision_coacd_sha256.json",
            "fetchbench_collision_cvx": ROOT / "protocols/robot/collision_cvx_sha256.json",
        }
        require(self.mesh_source in hash_files, f"unsupported auditor_mesh_source {self.mesh_source!r}")
        self.robot_hashes = read_json(hash_files[self.mesh_source])
        self.digests = {}
        self.bvhs = {}
        self.request = fcl.CollisionRequest(num_max_contacts=8, enable_contact=True)
        self.root = Path(assets_dir).resolve()
        self.index = read_json(self.root / "collision_manifest.json")
        spec = importlib.util.spec_from_file_location("fetchbench_trusted_fk", self.root / "fk_adapter.py")
        adapter = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(adapter)
        self.transforms = adapter.frame_transforms
        self.meshes = {}

    def mesh(self, filename):
        path = (self.root / filename).resolve()
        require(path.is_relative_to(self.root) and path.is_file(), f"missing trusted mesh {filename}")
        if path not in self.meshes:
            scene = self.trimesh.load_scene(path, process=False, skip_materials=True)
            for geometry in scene.geometry.values():
                require(isinstance(geometry, self.trimesh.Trimesh), f"expected triangle geometry in {filename}")
                # Retain every object transform and triangle without copying renderer-only textures.
                geometry.visual = None
            mesh = scene.to_mesh()
            require(isinstance(mesh, self.trimesh.Trimesh) and len(mesh.faces) > 0 and
                    np.isfinite(mesh.vertices).all(), f"invalid trusted triangle mesh {filename}")
            self.meshes[path] = mesh
        return self.meshes[path]

    @staticmethod
    def rigid(transform):
        matrix = np.asarray(transform, dtype=np.float64)
        require(matrix.shape == (4, 4) and np.isfinite(matrix).all() and
                np.allclose(matrix[3], [0, 0, 0, 1], rtol=0, atol=1e-8) and
                np.allclose(matrix[:3, :3].T @ matrix[:3, :3], np.eye(3), rtol=0, atol=1e-6) and
                abs(np.linalg.det(matrix[:3, :3]) - 1.0) < 1e-6, "invalid trusted rigid transform")
        return matrix

    def collision_object(self, filename, link=None):
        path = (self.root / filename).resolve()
        require(path.is_relative_to(self.root) and path.is_file(), f"missing trusted mesh {filename}")
        if link in self.robot_hashes:
            if path not in self.digests:
                self.digests[path] = hashlib.sha256(path.read_bytes()).hexdigest()
            require(self.digests[path] == self.robot_hashes[link],
                    f"{link}: mesh differs from pinned {self.mesh_source}")
        if path not in self.bvhs:
            self.bvhs[path] = self.trimesh.collision.mesh_to_BVH(self.mesh(filename))
        return self.fcl.CollisionObject(self.bvhs[path])

    def place(self, obj, transform):
        matrix = self.rigid(transform)
        obj.setTransform(self.fcl.Transform(matrix[:3, :3], matrix[:3, 3]))

    def collides(self, scene_name, task_id, phase, q):
        return bool(self.audit_path(scene_name, task_id, phase, q)["col_steps"])

    def audit_path(self, scene_name, task_id, phase, q):
        key = f"{scene_name}__t{task_id}__{phase}"
        entry = self.index.get(key)
        require(entry is not None, f"{key}: trusted phase geometry is missing")
        moving, static = entry["moving"], entry["static"]
        required_links = set(self.robot_hashes)
        if phase == "retrieval":
            required_links.add("carried_object")
        require(required_links <= moving.keys() and static and not moving.keys() & static.keys(),
                f"{key}: incomplete or overlapping mesh roles")
        self_exclusions = {frozenset(pair) for pair in entry["ignore_self_pairs"]}
        scene_exclusions = {tuple(pair) for pair in entry["ignore_scene_pairs"]}
        require(all(len(pair) == 2 and pair <= moving.keys() for pair in self_exclusions) and
                all(len(pair) == 2 and pair[0] in moving and pair[1] in static for pair in scene_exclusions),
                f"{key}: invalid contact exclusions")
        robot = {name: self.collision_object(filename, name) for name, filename in moving.items()}
        scene = {}
        for name, asset in static.items():
            scene[name] = self.collision_object(asset["mesh"])
            self.place(scene[name], asset["world_from_mesh"])

        def body_name(name):
            return "carried_goal" if name == "carried_object" else name

        pairs = [(robot[a], robot[b], f"{body_name(a)}/{body_name(b)}")
                 for a, b in combinations(sorted(robot), 2) if frozenset((a, b)) not in self_exclusions]
        pairs.extend((robot[a], scene[b], body_name(a)) for a in sorted(robot) for b in sorted(scene)
                     if (a, b) not in scene_exclusions)
        report = clear_mesh_report(len(q))
        worst_depth_m = -1.0
        for frame_idx, joints in enumerate(q):
            transforms = self.transforms(scene_name, task_id, phase, frame_idx, joints)
            require(transforms.keys() == moving.keys(), f"{key}: missing or unexpected FK link transforms")
            for name, transform in transforms.items():
                self.place(robot[name], transform)
            hit = False
            for first, second, body in pairs:
                result = self.fcl.CollisionResult()
                self.fcl.collide(first, second, self.request, result)
                if result.is_collision:
                    hit = True
                    depth = max((abs(float(c.penetration_depth)) for c in result.contacts), default=0.0)
                    require(np.isfinite(depth), f"{key}: non-finite FCL contact depth")
                    if depth > worst_depth_m:
                        worst_depth_m = depth
                        report["col_body"] = body
            if hit:
                if report["col_steps"] == 0:
                    report["col_step"] = frame_idx
                report["col_steps"] += 1
        report["max_pen_mm"] = round(max(0.0, worst_depth_m) * 1000, 3)
        return report


def audit_submission(path, meta, tasks, *, strict_fcl=False, assets_dir=None, download=False, lock=None,
                     allow_maintainer_in_process=False):
    archive = path / "trajectories.npz"
    manifest_path = path / "trajectories.manifest.json"
    require(not (archive.exists() and manifest_path.exists()), "supply either NPZ or trajectory manifest")
    if not archive.exists() and not manifest_path.exists():
        require(meta["verification_tier"] not in (TIER1, TIER2), "Tier 1–2 require trajectory evidence")
        require(not strict_fcl, "strict FCL audit requires trajectory evidence")
        if is_partial_mode(meta["mode"]) and not meta.get("demo"):
            if (allow_maintainer_in_process and meta["verification_tier"] == TIER3 and
                    meta.get("isolation") in ("in_process", "external_tcp", "subprocess") and meta.get("protocol_version") == "2.0"):
                require(not (path / "execution_receipt.json").exists(), "execution receipt requires trajectory evidence")
                return "log_in_process"
            require((path / "execution_receipt.json").is_file(), "production Partial-PC requires an evaluator receipt")
            verified_phases(path, meta, tasks, lock or read_json(ROOT / "protocols" / "pack_checksums.json"))
        else:
            require(not (path / "execution_receipt.json").exists(), "execution receipt requires trajectory evidence")
        return "log"
    if lock is None:
        lock = read_json(ROOT / "protocols" / "pack_checksums.json")
    phases = verified_phases(path, meta, tasks, lock)
    if strict_fcl:
        require(assets_dir is not None, "strict FCL audit requires trusted assets_dir")
        sources = {
            t["exact_mesh_audit"]["auditor_mesh_source"]
            for t in tasks
            if isinstance(t.get("exact_mesh_audit"), dict) and "auditor_mesh_source" in t["exact_mesh_audit"]
        }
        require(len(sources) <= 1, f"mixed auditor_mesh_source values across tasks: {sorted(sources)}")
        if sources and "mesh_source" in inspect.signature(ExactGTMeshAuditor).parameters:
            exact = ExactGTMeshAuditor(assets_dir, mesh_source=next(iter(sources)))
        else:
            exact = ExactGTMeshAuditor(assets_dir)
    else:
        exact = None
    protocol_version = meta.get("protocol_version", "1.2")
    if archive.exists():
        require(archive.stat().st_size <= FILE_LIMIT, "inline trajectories.npz exceeds the 5 MB Git limit")
        return audit_npz(archive, tasks, phases, exact, protocol_version=protocol_version)
    manifest = read_json(manifest_path)
    schema_check("trajectories-manifest", manifest)
    check_release_url(manifest["url"])
    require(download, "Release manifest requires --download-release-assets for byte-level audit")
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / "trajectories.npz"
        download_release(manifest, path)
        return audit_npz(path, tasks, phases, exact, protocol_version=protocol_version)


def main():
    args = arguments(__doc__)
    try:
        paths = submission_dirs(args.submissions_dir) if args.all else [args.submission]
        for path in paths:
            check_files(path)
            meta = load_meta(path)
            schema_check("meta", meta)
            task_file = path / "per_task.json"
            if not task_file.exists() and (meta["verification_tier"] == TIER4):
                print(f"SKIP {path.name} | paper-only record")
                continue
            if args.all and args.strict_fcl and not any((path / name).exists() for name in (
                    "trajectories.npz", "trajectories.manifest.json")) and meta["verification_tier"] not in (TIER1, TIER2):
                print(f"SKIP {path.name} | log-only record")
                continue
            tasks = read_json(task_file)
            schema_check("per_task", tasks)
            status = audit_submission(path, meta, tasks, strict_fcl=args.strict_fcl,
                                      assets_dir=args.assets_dir, download=args.download_release_assets,
                                      allow_maintainer_in_process=args.all or args.allow_maintainer_tier1)
            print(f"{'SKIP' if status in ('log', 'log_in_process') else 'PASS'} {path.name} | {status}")
    except (ValidationError, OSError) as exc:
        raise SystemExit(f"FAIL {path if 'path' in locals() else 'submissions'}: {exc}") from exc


if __name__ == "__main__":
    main()
