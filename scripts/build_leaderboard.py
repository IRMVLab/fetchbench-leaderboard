"""Build the static site dataset from fully validated submissions."""
import argparse
import json
from pathlib import Path

from validate_submission import (
    CATEGORIES, ROOT, ValidationError, read_json, submission_dirs, validate_submission,
)


def build(submissions_dir, output, *, download=False):
    lock = read_json(ROOT / "protocols" / "pack_checksums.json")
    release = lock["production"]
    entries = [
        validate_submission(path, allow_demo=True, allow_maintainer_tier1=True, download=download)
        for path in submission_dirs(submissions_dir)
    ]
    payload = {
        "protocol_version": lock["protocol_version"],
        "protocol_repo": lock.get("protocol_repo"),
        "protocol_tag": lock.get("protocol_tag"),
        "production_ready": bool(
            release.get("fixed_eval_client_version")
            and release.get("upstream_assets_commit")
            and all(release["fixed_motion_planner"].values())
        ),
        "denominator": 52,
        "categories": CATEGORIES,
        "entries": entries,
    }
    output.parent.mkdir(parents=True, exist_ok=True)
    rendered = json.dumps(payload, indent=2, allow_nan=False, ensure_ascii=True)
    output.write_text(rendered + "\n", encoding="utf-8")
    # Browsers block fetch(file://). An equivalent classic script supports local previews.
    output.with_suffix(".js").write_text(
        "window.FETCHBENCH_LOCAL_DATA = " + rendered.replace("<", r"\u003c") + ";\n", encoding="utf-8")
    return payload


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--submissions-dir", type=Path, default=ROOT / "submissions")
    parser.add_argument("--output", type=Path, default=ROOT / "site" / "data" / "leaderboard.json")
    parser.add_argument("--download-release-assets", action="store_true")
    args = parser.parse_args()
    try:
        payload = build(args.submissions_dir, args.output, download=args.download_release_assets)
    except (ValidationError, OSError) as exc:
        raise SystemExit(f"Build failed: {exc}") from exc
    print(f"Built {args.output} with {len(payload['entries'])} entries.")
