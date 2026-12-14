"""Sign an evaluator-owned record after a public benchmark run."""
import argparse
import base64
import json
import re
import subprocess
from pathlib import Path
from tempfile import NamedTemporaryFile

from audit_trajectories import execution_payload, trajectory_keys
from validate_submission import (ROOT, ValidationError, finite, is_partial_mode, load_meta, read_json,
                                 require, schema_check, verify_signature)


def sign_receipt(path, phases, key_id, private_key, lock, partial_log=None, *, partial_observation_sha256=None):
    meta = load_meta(path)
    tasks = read_json(path / "per_task.json")
    schema_check("meta", meta)
    schema_check("per_task", tasks)
    require(not meta.get("demo"), "sign only evaluator-owned production runs")
    record = {"key_id": key_id, "phases": phases}
    if is_partial_mode(meta["mode"]):
        if partial_log is not None:
            from partial_observation import verify_partial_log
            require(isinstance(partial_log, dict), "trusted evaluator Partial-PC egress log is required")
            record["partial_observation_sha256"] = verify_partial_log(partial_log, tasks, meta["track"])
        elif partial_observation_sha256 is not None:
            require(isinstance(partial_observation_sha256, str) and bool(re.fullmatch(r"[0-9a-f]{64}", partial_observation_sha256)),
                    "partial_observation_sha256 must be a lowercase 64-hex SHA-256 digest")
            record["partial_observation_sha256"] = partial_observation_sha256
        else:
            require(False, "trusted evaluator Partial-PC egress log is required")
    finite(record)
    schema_check("execution_receipt", record)
    public_key = lock["production"]["evaluator_public_keys"].get(key_id)
    require(public_key, "register the evaluator public key before signing")
    require(phases.keys() == {k for k, (ok, _, _) in trajectory_keys(tasks).items() if ok},
            "execution receipt must cover exactly the solved task phases")
    message = execution_payload(meta, tasks, record, lock["protocol_version"])
    with NamedTemporaryFile() as payload:
        payload.write(message)
        payload.flush()
        sig = subprocess.check_output(["openssl", "pkeyutl", "-sign", "-rawin", "-inkey",
                                       str(private_key), "-in", payload.name], timeout=10)
    record["signature"] = base64.b64encode(sig).decode("ascii")
    verify_signature(public_key, record["signature"], message, "evaluator")
    return record


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("run_dir", type=Path)
    parser.add_argument("--phases", type=Path, required=True, help="trusted evaluator phase log")
    parser.add_argument("--partial-log", type=Path, help="trusted evaluator egress log for all 52 Partial-PC tasks")
    parser.add_argument("--partial-observation-sha256", default=None,
                        help="previously verified 64-hex Partial-PC observation digest (for offline GT mesh re-audit)")
    parser.add_argument("--key-id", required=True)
    parser.add_argument("--private-key", type=Path, required=True)
    args = parser.parse_args()
    try:
        lock = read_json(ROOT / "protocols" / "pack_checksums.json")
        receipt = sign_receipt(
            args.run_dir,
            read_json(args.phases),
            args.key_id,
            args.private_key,
            lock,
            read_json(args.partial_log) if args.partial_log else None,
            partial_observation_sha256=args.partial_observation_sha256,
        )
        with NamedTemporaryFile(mode="w", encoding="utf-8", dir=args.run_dir, delete=False) as output:
            json.dump(receipt, output, indent=2)
            output.write("\n")
        Path(output.name).replace(args.run_dir / "execution_receipt.json")
    except (ValidationError, OSError, subprocess.SubprocessError) as exc:
        raise SystemExit(f"Execution receipt signing failed: {exc}") from exc
