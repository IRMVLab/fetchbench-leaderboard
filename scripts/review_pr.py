"""Validate changed submission blobs with the base branch's trusted checker."""
import argparse
import re
import subprocess
from pathlib import Path, PurePosixPath
from tempfile import TemporaryDirectory

from validate_submission import (
    FILE_LIMIT, ROOT, SUBMISSION_FILES, TIER1, TIER4, TRACKS, ValidationError,
    load_meta, read_json, require, validate_submission,
)

MARKER = "<!-- fetchbench-evidence -->"


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)


def changed_paths(base, head):
    return [PurePosixPath(raw.decode("utf-8")) for raw in
            git("diff", "--no-renames", "--name-only", "-z", f"{base}...{head}", "--").split(b"\0") if raw]


def tree_entry(raw):
    header, _, name = raw.partition(b"\t")
    mode, kind, oid = header.decode("ascii").split()
    return mode, kind, oid, name.decode("utf-8")


def limited_blob(raw):
    mode, kind, oid, name = tree_entry(raw)
    require(mode in ("100644", "100755") and kind == "blob", f"{name}: expected a regular tracked file")
    size = int(git("cat-file", "-s", oid))
    require(size <= FILE_LIMIT, f"{name}: exceeds the 5 MB Git limit")
    return oid, name


def materialize(head, folder, destination):
    entries = git("ls-tree", "-r", "-z", head, "--", folder.as_posix() + "/").split(b"\0")
    require(any(entries), f"{folder}: submission deletion requires maintainer review")
    destination.mkdir(parents=True)
    for item in filter(None, entries):
        oid, name = limited_blob(item)
        relative = PurePosixPath(name).relative_to(folder)
        require(len(relative.parts) == 1 and relative.name in SUBMISSION_FILES,
                f"{name}: unexpected submission file")
        (destination / relative.name).write_bytes(git("cat-file", "blob", oid))


def review(base, head, allow_maintainer, author_id):
    for sha in (base, head):
        require(re.fullmatch("[0-9a-f]{40}", sha), "expected Git commit SHA")
    trusted = read_json(ROOT / "protocols" / "pack_checksums.json")["production"]
    maintainer = allow_maintainer or author_id in trusted.get("maintainer_github_user_ids", [])
    changed = changed_paths(base, head)
    submitted = set()
    control_changed = False
    for path in changed:
        if path.parts[0] == "submissions":
            require(len(path.parts) == 4 and path.parts[1] in TRACKS and
                    re.fullmatch("[a-z0-9][a-z0-9_-]{0,63}", path.parts[2]) and
                    path.name in SUBMISSION_FILES, f"{path}: invalid submission path")
            submitted.add(path.parent)
        if path.parts[0] not in {"submissions", "docs"} and path.as_posix() not in {"README.md", "README_CN.md"}:
            control_changed = True
        entries = git("ls-tree", "-z", head, "--", ":(literal)" + path.as_posix()).split(b"\0")
        for entry in filter(None, entries):
            limited_blob(entry)
    require(not (submitted and control_changed), "separate submission changes from validator/site/lock changes")
    require(len(submitted) <= 24, "submit at most 24 entries per PR")
    lines = [MARKER, "### FetchBench validation", "",
             "| Entry | Official (z&x) | StrictCF | Pure App / Ret | Mesh Col App / Ret | Wall median | Evidence |",
             "|---|---:|---:|---:|---:|---:|---|"]
    with TemporaryDirectory() as tmp:
        for folder in sorted(submitted):
            previous = ROOT / folder
            if previous.is_dir():
                old = load_meta(previous)
                require(not old.get("demo"), "bundled demo fixtures are maintained with the repository")
                require(maintainer or old["verification_tier"] not in (TIER1, TIER4),
                        "maintainer-owned records require a maintainer")
            path = Path(tmp) / folder
            materialize(head, folder, path)
            result = validate_submission(path, allow_maintainer_tier1=maintainer, download=True)
            summary = result["summary"]
            metrics = summary["metrics"]
            scores = [f"{metrics[key]['count']}/52" if metrics[key] is not None else "—"
                      for key in ("official_success", "strict_cf_success", "pure_approach_ok",
                                  "pure_retrieval_ok", "app_gt_mesh_col", "ret_gt_mesh_col")]
            timing = summary["timing_breakdown_ms"]
            wall = f"{timing['total_wall_med_ms']:.2f} ms" if timing else "—"
            lines.append(f"| `{folder.parts[1]}/{folder.name}` | {scores[0]} | {scores[1]} | "
                         f"{scores[2]} / {scores[3]} | {scores[4]} / {scores[5]} | "
                         f"{wall} | {result['audit']} |")
    if not submitted:
        return MARKER + "\n### FetchBench validation\n\nNo submission records changed.\n"
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", required=True)
    parser.add_argument("--head", required=True)
    parser.add_argument("--report", required=True, type=Path)
    parser.add_argument("--owner", choices=("true", "false"), default="false")
    parser.add_argument("--author-id", type=int, required=True)
    args = parser.parse_args()
    try:
        report = review(args.base, args.head, args.owner == "true", args.author_id)
        args.report.write_text(report, encoding="utf-8")
        print(report)
    except (ValidationError, OSError, subprocess.SubprocessError, ValueError) as exc:
        # Diagnostics stay in the read-only job log. The comment job receives a fixed status.
        print(f"Validation failed: {exc}")
        raise SystemExit(1) from exc
