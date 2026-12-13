"""Sign a Tier 1 maintainer reproduction attestation (`maintainer.json`) for a submission."""
import argparse
import base64
import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from tempfile import NamedTemporaryFile

from validate_submission import (
    ROOT, TIER1, ValidationError, attestation_payload, check_https, load_meta,
    read_json, require, schema_check, verify_signature,
)


def sign_attestation(path, key_id, private_key, reproduction_url, lock, *, signed_on=None, hidden_tier2=False):
    path = Path(path)
    meta = load_meta(path)
    require(not meta.get("demo"), "cannot sign maintainer attestation for synthetic demo fixture")
    require(meta.get("verification_tier") == TIER1,
            f"expected meta.verification_tier == {TIER1!r}, got {meta.get('verification_tier')!r}")
    check_https(reproduction_url)
    public_key = lock["production"]["maintainer_public_keys"].get(key_id)
    require(public_key, f"maintainer public key {key_id!r} is not registered in protocols/pack_checksums.json")
    record = {
        "key_id": key_id,
        "signed_on": signed_on or datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "reproduction_url": reproduction_url,
        "hidden_tier2": bool(hidden_tier2),
    }
    message = attestation_payload(path, record, lock["protocol_version"])
    with NamedTemporaryFile() as payload:
        payload.write(message)
        payload.flush()
        sig = subprocess.check_output(
            ["openssl", "pkeyutl", "-sign", "-rawin", "-inkey", str(private_key), "-in", payload.name],
            timeout=10,
        )
    record["signature"] = base64.b64encode(sig).decode("ascii")
    schema_check("maintainer", record)
    verify_signature(public_key, record["signature"], message, "maintainer")
    return record


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("submission_dir", type=Path)
    parser.add_argument("--reproduction-url", required=True, help="HTTPS URL of public reproduction log/release")
    parser.add_argument("--key-id", default="maintainer-2026-v2")
    parser.add_argument("--private-key", type=Path, required=True)
    parser.add_argument("--signed-on", default=None, help="ISO date YYYY-MM-DD (defaults to today UTC)")
    parser.add_argument("--hidden-tier2", action="store_true")
    args = parser.parse_args()
    try:
        lock = read_json(ROOT / "protocols" / "pack_checksums.json")
        record = sign_attestation(
            args.submission_dir,
            args.key_id,
            args.private_key,
            args.reproduction_url,
            lock,
            signed_on=args.signed_on,
            hidden_tier2=args.hidden_tier2,
        )
        with NamedTemporaryFile(mode="w", encoding="utf-8", dir=args.submission_dir, delete=False) as out:
            json.dump(record, out, indent=2)
            out.write("\n")
        Path(out.name).replace(args.submission_dir / "maintainer.json")
        print(f"Signed {args.submission_dir / 'maintainer.json'} with key {args.key_id}.")
    except (ValidationError, OSError, subprocess.SubprocessError) as exc:
        raise SystemExit(f"Maintainer attestation signing failed: {exc}") from exc
