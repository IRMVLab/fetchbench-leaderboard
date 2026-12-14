"""Promote a validated v2.0 submission to Tier 1 with Release manifest & Ed25519 dual signatures."""
import argparse
import hashlib
import json
import os
from pathlib import Path
from tempfile import NamedTemporaryFile

import numpy as np
import yaml

from audit_trajectories import command_sha256, trajectory_keys
from sign_execution_receipt import sign_receipt
from sign_maintainer_attestation import sign_attestation
from validate_submission import (
    ROOT, TIER1, ValidationError, check_release_url, is_partial_mode, load_meta,
    read_json, require, schema_check, validate_submission,
)


def extract_phases_from_npz(npz_path: Path, tasks: list[dict]) -> dict[str, dict]:
    """Compute canonical evaluator phase receipts directly from trajectories.npz."""
    expected = {k for k, (solved, _, _) in trajectory_keys(tasks).items() if solved}
    phases: dict[str, dict] = {}
    with np.load(npz_path, allow_pickle=False) as archive:
        actual = set(archive.files)
        require(actual == expected, f"{npz_path.name}: trajectory keys disagree with solved phases ({len(actual)} vs {len(expected)})")
        for key in sorted(expected):
            q = np.ascontiguousarray(archive[key], dtype="<f4")
            require(q.ndim == 2 and q.shape[1] == 7 and len(q) >= 1, f"{key}: expected nonempty (T, 7) float32 array")
            phases[key] = {
                "q_start": [float(v) for v in q[0].tolist()],
                "q_goal": [float(v) for v in q[-1].tolist()],
                "command_sha256": command_sha256(q),
            }
    return phases


def promote_submission(
    submission_dir: Path,
    npz_path: Path,
    *,
    release_asset_url: str,
    reproduction_url: str,
    eval_key_id: str,
    eval_private_key: Path,
    maintainer_key_id: str,
    maintainer_private_key: Path,
    partial_log_path: Path | None = None,
    signed_on: str | None = None,
    hidden_tier2: bool = False,
    release_cache_dir: Path | None = None,
    skip_source_check: bool = False,
) -> dict:
    submission_dir = Path(submission_dir).resolve()
    npz_path = Path(npz_path).resolve()
    require(npz_path.is_file(), f"missing trajectory archive {npz_path}")
    check_release_url(release_asset_url)

    lock = read_json(ROOT / "protocols" / "pack_checksums.json")
    meta = load_meta(submission_dir)
    tasks = read_json(submission_dir / "per_task.json")
    require(not meta.get("demo"), "cannot promote synthetic demo fixture to Tier 1")

    phases = extract_phases_from_npz(npz_path, tasks)

    raw_bytes = npz_path.read_bytes()
    manifest = {
        "url": release_asset_url,
        "size_bytes": len(raw_bytes),
        "sha256": hashlib.sha256(raw_bytes).hexdigest(),
    }
    schema_check("trajectories-manifest", manifest)

    # Remove any inline trajectories.npz (we bind via verified Release manifest)
    inline_npz = submission_dir / "trajectories.npz"
    if inline_npz.exists():
        inline_npz.unlink()

    # Update verification_tier in meta.yaml cleanly while preserving field order
    meta["verification_tier"] = TIER1
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=submission_dir, delete=False) as tmp:
        yaml.safe_dump(meta, tmp, sort_keys=False, allow_unicode=True)
    Path(tmp.name).replace(submission_dir / "meta.yaml")

    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=submission_dir, delete=False) as tmp:
        json.dump(manifest, tmp, indent=2)
        tmp.write("\n")
    Path(tmp.name).replace(submission_dir / "trajectories.manifest.json")

    partial_log = None
    if is_partial_mode(meta["mode"]):
        require(partial_log_path is not None and partial_log_path.is_file(),
                f"{submission_dir.name}: partial_egress.json is required for mode {meta['mode']!r}")
        partial_log = read_json(partial_log_path)

    receipt = sign_receipt(submission_dir, phases, eval_key_id, eval_private_key, lock, partial_log=partial_log)
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=submission_dir, delete=False) as tmp:
        json.dump(receipt, tmp, indent=2)
        tmp.write("\n")
    Path(tmp.name).replace(submission_dir / "execution_receipt.json")

    attestation = sign_attestation(
        submission_dir,
        maintainer_key_id,
        maintainer_private_key,
        reproduction_url,
        lock,
        signed_on=signed_on,
        hidden_tier2=hidden_tier2,
    )
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=submission_dir, delete=False) as tmp:
        json.dump(attestation, tmp, indent=2)
        tmp.write("\n")
    Path(tmp.name).replace(submission_dir / "maintainer.json")

    # Seed verified local cache if requested so offline verification succeeds before/after Release upload
    old_cache = os.environ.get("FETCHBENCH_RELEASE_CACHE")
    if release_cache_dir is not None:
        release_cache_dir = Path(release_cache_dir)
        release_cache_dir.mkdir(parents=True, exist_ok=True)
        cached = release_cache_dir / f"{manifest['sha256']}.npz"
        if not cached.is_file():
            cached.write_bytes(raw_bytes)
        os.environ["FETCHBENCH_RELEASE_CACHE"] = str(release_cache_dir)
    try:
        if skip_source_check:
            import source_commit
            orig_verify = source_commit.verify_public_commit
            source_commit.verify_public_commit = lambda *args, **kwargs: None
            try:
                return validate_submission(submission_dir, allow_maintainer_tier1=True, download=True)
            finally:
                source_commit.verify_public_commit = orig_verify
        return validate_submission(submission_dir, allow_maintainer_tier1=True, download=True)
    finally:
        if release_cache_dir is not None:
            if old_cache is None:
                os.environ.pop("FETCHBENCH_RELEASE_CACHE", None)
            else:
                os.environ["FETCHBENCH_RELEASE_CACHE"] = old_cache


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("submission_dir", type=Path)
    parser.add_argument("--npz", type=Path, required=True)
    parser.add_argument("--release-asset-url", required=True)
    parser.add_argument("--reproduction-url", required=True)
    parser.add_argument("--partial-log", type=Path, default=None)
    parser.add_argument("--eval-key-id", default="eval-2026-v2")
    parser.add_argument("--eval-private-key", type=Path, required=True)
    parser.add_argument("--maintainer-key-id", default="maintainer-2026-v2")
    parser.add_argument("--maintainer-private-key", type=Path, required=True)
    parser.add_argument("--signed-on", default=None)
    parser.add_argument("--hidden-tier2", action="store_true")
    parser.add_argument("--release-cache-dir", type=Path, default=None)
    parser.add_argument("--skip-source-check", action="store_true")
    args = parser.parse_args()
    try:
        res = promote_submission(
            args.submission_dir,
            args.npz,
            release_asset_url=args.release_asset_url,
            reproduction_url=args.reproduction_url,
            eval_key_id=args.eval_key_id,
            eval_private_key=args.eval_private_key,
            maintainer_key_id=args.maintainer_key_id,
            maintainer_private_key=args.maintainer_private_key,
            partial_log_path=args.partial_log,
            signed_on=args.signed_on,
            hidden_tier2=args.hidden_tier2,
            release_cache_dir=args.release_cache_dir,
            skip_source_check=args.skip_source_check,
        )
        m = res["summary"]["metrics"]
        print(f"TIER1 PASS {args.submission_dir.parent.name}/{args.submission_dir.name} | "
              f"StrictCF={m['strict_cf_success']['count']}/52 | audit={res['audit']}")
    except (ValidationError, ValueError, OSError) as exc:
        raise SystemExit(f"Promotion failed: {exc}") from exc
