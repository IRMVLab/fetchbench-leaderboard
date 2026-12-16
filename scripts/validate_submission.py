"""Validate public FetchBench submission evidence and recompute its metrics."""
import argparse
import base64
import hashlib
import json
import math
import re
import statistics
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit

import numpy as np
import yaml
from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]
FILE_LIMIT = 5_000_000
EPS = 1e-6
TRACKS = ("motion_planning", "grasp_planning", "joint_grasp_motion", "closed_loop_vla", "agentic_rua", "computer_use")
GUI_MODES = ("gui-basic", "gui-vamp")
TIER1 = "tier1_docker_reproduced"
TIER2 = "tier2_traj_audited"
TIER3 = "tier3_log_verified"
TIER4 = "tier4_paper_reported"
BUCKETS = ("success", "physical_grasp_slip", "retrieval_plan_fail", "retrieval_collision",
           "approach_plan_fail", "approach_collision", "start_invalid")
CATEGORIES = {"on_table": 4, "in_drawer": 8, "on_shelf": 22, "in_basket": 18}
METRICS = ("official_success", "strict_cf_success", "pure_approach_ok", "pure_retrieval_ok",
           "app_gt_mesh_col", "ret_gt_mesh_col")
OPTIONAL_METRICS = ("official_zxe", "grasp_contact_ok", "retract_contact_ok")
TIMING = ("build", "ik", "plan", "total_wall")
SUBMISSION_FILES = {"meta.yaml", "summary.json", "per_task.json", "trajectories.npz",
                    "trajectories.manifest.json", "execution_receipt.json", "maintainer.json"}
RELEASE_PATH = re.compile(r"/[\w.-]+/[\w.-]+/releases/download/[^/]+/[^/]+", re.ASCII)


def is_partial_mode(mode):
    return mode in ("partial-pc", "closed-loop-rgb", "closed-loop-rgbd", *GUI_MODES) or mode.endswith("Partial-PC")


def canonical_observation(mode):
    if mode in ("exact-mesh", "full-pc", "partial-pc", "closed-loop-rgb", "closed-loop-rgbd", *GUI_MODES):
        return mode
    if mode.endswith("-Mesh"):
        return "exact-mesh"
    if mode.endswith("-Full-PC"):
        return "full-pc"
    return "partial-pc"


class ValidationError(ValueError):
    pass


def require(condition, message):
    if not condition:
        raise ValidationError(message)


def unique_mapping(pairs):
    result = {}
    for key, value in pairs:
        require(isinstance(key, str), "mapping keys must be strings")
        require(key not in result, f"duplicate mapping key {key!r}")
        result[key] = value
    return result


def read_json(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique_mapping)
    except (OSError, ValueError, RecursionError) as exc:
        raise ValidationError(f"{path.name}: {exc}") from exc


class MetaLoader(yaml.SafeLoader):
    # Dates are ISO strings so YAML and JSON Schema use the same representation.
    yaml_implicit_resolvers = {
        key: [(tag, matcher) for tag, matcher in values if tag != "tag:yaml.org,2002:timestamp"]
        for key, values in yaml.SafeLoader.yaml_implicit_resolvers.items()
    }

    def compose_node(self, parent, index):
        require(not self.check_event(yaml.AliasEvent), "YAML aliases are unsupported")
        return super().compose_node(parent, index)

    def construct_mapping(self, node, deep=False):
        return unique_mapping(self.construct_pairs(node, deep=deep))


def schema_check(name, data):
    schema = read_json(ROOT / "schemas" / f"{name}.schema.json")
    validator = Draft202012Validator(schema, format_checker=FormatChecker())
    error = next(validator.iter_errors(data), None)
    if error:
        if name == "summary" and error.context and isinstance(data, dict):
            branch = 1 if data.get("failure_buckets") is None else 0
            error = next((item for item in error.context if item.schema_path[0] == branch), error)
        if error.validator in ("minItems", "maxItems"):
            raise ValidationError(f"{name} {error.json_path}: expected {error.validator} {error.validator_value}, got {len(error.instance)}")
        raise ValidationError(f"{name} {error.json_path}: {error.message[:400]}")


def finite(value):
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        try:
            require(math.isfinite(value), "numeric values must be finite")
        except OverflowError as exc:
            raise ValidationError("numeric value exceeds supported range") from exc
    elif isinstance(value, dict):
        for item in value.values():
            finite(item)
    elif isinstance(value, list):
        for item in value:
            finite(item)


def check_https(url):
    parts = urlsplit(url)
    require(parts.scheme == "https" and parts.hostname and not parts.username and
            not parts.password and not re.search(r"[\s\\\x00-\x1f]", url),
            "URLs require HTTPS and must omit credentials")
    return parts


def check_release_url(url):
    parts = check_https(url)
    require(parts.netloc == "github.com" and RELEASE_PATH.fullmatch(parts.path) and
            not parts.query and not parts.fragment, "expected a public GitHub Release asset URL")
    return parts


def check_media_urls(media):
    extensions = {"contact_sheet_url": {".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"},
                  "failure_video_url": {".mp4", ".webm", ".mov"}}
    for key, url in media.items():
        parts = check_https(url)
        if parts.hostname == "github.com":
            check_release_url(url)
        else:
            require(Path(parts.path).suffix.lower() in extensions[key],
                    f"{key}: use a GitHub Release asset or a direct static media URL")


def check_files(path):
    require(path.is_dir() and not path.is_symlink(), "submission must be a real directory")
    for item in path.iterdir():
        require(item.name in SUBMISSION_FILES, f"unexpected submission file {item.name}")
        require(item.is_file() and not item.is_symlink(), f"{item.name} must be a regular file")
        require(item.stat().st_size <= FILE_LIMIT, f"{item.name} exceeds the 5 MB Git limit")


def submission_dirs(root):
    require(root.is_dir() and not root.is_symlink(), "submissions directory is missing or invalid")
    paths = []
    for track in sorted(root.iterdir()):
        require(track.name in TRACKS and track.is_dir() and not track.is_symlink(),
                f"unexpected submissions entry {track.name}")
        paths.extend(child for child in sorted(track.iterdir()) if child.name != ".gitkeep")
    return paths


def load_meta(path):
    try:
        return yaml.load((path / "meta.yaml").read_text(encoding="utf-8"), Loader=MetaLoader)
    except (OSError, ValueError, yaml.YAMLError, RecursionError) as exc:
        raise ValidationError(f"meta.yaml: {exc}") from exc


def rate(count, denominator):
    return {"count": count, "pct": count * 100 / denominator}


def adjusted_scores(tasks):
    """Apply the published, method-independent masks to verified task identities."""
    registry = public_tasks()
    masks = read_json(ROOT / "protocols" / "score_masks.json")
    require(len(tasks) == 52 and {(t["scene_name"], t["task_id"]) for t in tasks} == registry.keys(),
            "adjustment requires all 52 task records")
    result = {}
    for metric, denominator in (("official_success", 50), ("strict_cf_success", 48)):
        excluded = {tuple(key) for key in masks[metric]}
        require(excluded <= registry.keys() and len(excluded) == 52 - denominator, "invalid score mask")
        count = sum(t[metric] for t in tasks if (t["scene_name"], t["task_id"]) not in excluded)
        result[metric] = dict(rate(count, denominator), denominator=denominator)
    return result


def summarize(tasks):
    metrics = {metric: rate(sum(task[metric] for task in tasks), len(tasks)) for metric in METRICS}
    for opt in OPTIONAL_METRICS:
        if all(opt in task for task in tasks):
            metrics[opt] = rate(sum(bool(task[opt]) for task in tasks), len(tasks))
    out = {
        "n": len(tasks),
        "metrics": metrics,
        "failure_buckets": {bucket: sum(task["failure_bucket"] == bucket for task in tasks) for bucket in BUCKETS},
        "categories": {
            category: {
                "n": n,
                "official": rate(sum(t["official_success"] for t in tasks if t["category"] == category), n),
                "strict_cf": rate(sum(t["strict_cf_success"] for t in tasks if t["category"] == category), n),
            }
            for category, n in CATEGORIES.items()
        },
        "timing_breakdown_ms": {
            **{f"{stage}_med_ms": statistics.median(float(t[f"{stage}_ms"]) for t in tasks) for stage in TIMING[:3]},
            "total_wall_med_ms": statistics.median(float(task_wall(t)) for t in tasks),
        },
    }
    settle_rows = [t["settle_diag"] for t in tasks if isinstance(t.get("settle_diag"), dict)]
    if settle_rows:
        out["settle_diagnostics"] = {
            "n_checked": len(settle_rows),
            "n_dropped": sum(bool(sd.get("dropped", False)) for sd in settle_rows),
            "max_target_drop_z_m": max(float(sd.get("target_drop_z_m", 0.0)) for sd in settle_rows),
            "max_target_disp_m": max(float(sd.get("target_disp_m", 0.0)) for sd in settle_rows),
            "max_distractor_disp_m": max(float(sd.get("max_distractor_disp_m", 0.0)) for sd in settle_rows),
        }
    return out


def task_wall(task):
    return task.get("total_wall_ms", sum(task[f"{stage}_ms"] for stage in TIMING[:3]))


def check_close(expected, observed, label):
    if isinstance(expected, dict):
        require(isinstance(observed, dict) and expected.keys() == observed.keys(), f"{label} has wrong fields")
        for key, value in expected.items():
            check_close(value, observed[key], f"{label}.{key}")
    elif type(expected) is int:
        require(observed == expected, f"{label}: expected {expected}, got {observed}")
    else:
        require(isinstance(observed, (int, float)) and abs(expected - observed) < EPS,
                f"{label}: expected {expected}, got {observed}")


def public_tasks():
    rows = read_json(ROOT / "protocols" / "public_tasks.json")
    tasks = {(row["scene_name"], row["task_id"]): row["category"] for row in rows}
    require(len(rows) == len(tasks) == 52 and
            {cat: sum(value == cat for value in tasks.values()) for cat in CATEGORIES} == CATEGORIES,
            "invalid trusted public task registry")
    return tasks


def check_meta_rules(meta, profile):
    require(meta["repo_url"] and meta["commit_sha"], "public repo_url and commit_sha are required")
    is_v2 = meta.get("protocol_version") == "2.0" and not meta.get("demo")
    if meta["track"] == "motion_planning":
        require(meta["mode"].startswith("GA-") or meta["mode"] in ("exact-mesh", "full-pc", "partial-pc"),
                "Track A requires ground-truth GA grasps")
    if meta["track"] == "closed_loop_vla":
        require(meta["mode"] == "closed-loop-rgb",
                "Track C2 (closed_loop_vla) requires mode closed-loop-rgb")
    if meta["track"] == "agentic_rua":
        require(meta["mode"] == "closed-loop-rgbd",
                "Track D (agentic_rua) requires mode closed-loop-rgbd")
    if meta["track"] == "computer_use":
        require(is_v2 and meta["mode"] in GUI_MODES, "Track E requires v2 gui-basic or gui-vamp")
        require(meta["budget_tier"] == "custom" and meta["timeout_s"] in (300, None),
                "Track E requires the custom 300 s or uncapped (null) budget")
    else:
        require(meta["mode"] not in GUI_MODES, "GUI modes are reserved for Track E")
    if "sim_backend" in meta and profile.get("sim_backends"):
        require(meta["sim_backend"] in profile["sim_backends"],
                f"unsupported sim_backend {meta['sim_backend']!r}")
    timeout = meta["timeout_s"]
    require(timeout is not None or meta["track"] == "computer_use", "timeout_s is required")
    if meta["budget_tier"] == "official_60s":
        require(timeout == 60, "official_60s requires timeout_s = 60")
    if meta["budget_tier"] == "fast_5s":
        require(timeout <= 5, "fast_5s requires timeout_s <= 5")
    require(profile["fixed_eval_client_version"], "production evaluator lock is pending")
    fairness = meta["fairness_declaration"]
    require(fairness["online_ik_included"], "online_ik_included must be true")
    require(fairness["zero_scene_cache"], "zero_scene_cache must be true")
    if is_partial_mode(meta["mode"]):
        require(fairness["partial_pc_no_gt_access"], "partial_pc_no_gt_access must be true for Partial-PC")
    allowed_clients = profile.get("fixed_eval_client_versions") or [profile["fixed_eval_client_version"]]
    require(fairness["fixed_eval_client_version"] in allowed_clients,
            "fixed_eval_client_version does not match lock")
    if is_v2:
        expected_assets = profile.get("upstream_assets_commit")
        if expected_assets:
            require(meta.get("upstream_assets_commit") == expected_assets,
                    "upstream_assets_commit does not match lock")
        for key, digest in meta.get("pack_sha256", {}).items():
            if digest is not None:
                lock = profile["packs"][key]
                require(isinstance(lock, str) and re.fullmatch("[0-9a-f]{64}", lock),
                        f"production pack lock pending for {key}")
                require(digest == lock, f"pack_sha256.{key} does not match lock")
    else:
        require("pack_sha256" in meta, "pack_sha256 is required for protocol v1.2")
        pack = "ga_pack" if meta["mode"].startswith("GA-") else "graspgen_pack"
        required = {pack, "frozen_ik_pack"}
        for key, digest in meta["pack_sha256"].items():
            if digest is not None or key in required:
                lock = profile["packs"][key]
                require(isinstance(lock, str) and re.fullmatch("[0-9a-f]{64}", lock),
                        f"production pack lock pending for {key}")
                require(digest == lock, f"pack_sha256.{key} does not match lock")
    if meta["track"] == "grasp_planning":
        expected = profile["fixed_motion_planner"]
        require(expected["version"] and expected["max_grasp_candidates"], "production Track B lock is pending")
        grasp = meta["grasp_eval_meta"]
        allowed_planner_versions = expected.get("versions") or [expected["version"]]
        require(grasp["fixed_motion_planner_id"] == expected["id"],
                "grasp_eval_meta.fixed_motion_planner_id does not match lock")
        require(grasp["fixed_motion_planner_version"] in allowed_planner_versions,
                "grasp_eval_meta.fixed_motion_planner_version does not match lock")
        require(grasp["max_grasp_candidates"] == expected["max_grasp_candidates"],
                "grasp_eval_meta.max_grasp_candidates does not match lock")
        if is_v2 and expected.get("ompl_planner"):
            require(grasp.get("ompl_planner") == expected["ompl_planner"],
                    "grasp_eval_meta.ompl_planner does not match lock")
        if is_v2 and expected.get("sphere_yml_sha256"):
            require(grasp.get("sphere_yml_sha256") == expected["sphere_yml_sha256"],
                    "grasp_eval_meta.sphere_yml_sha256 does not match lock")


def check_grasps(meta, tasks):
    grasp = meta["grasp_eval_meta"]
    has_full_candidates = any("grasp_candidates" in task for task in tasks)
    is_v2 = meta.get("protocol_version") == "2.0" and not meta.get("demo")
    if (not is_v2 and meta["verification_tier"] in (TIER1, TIER2)) or has_full_candidates:
        require("so3_orthogonality_max_err" in grasp, "grasp_eval_meta.so3_orthogonality_max_err is required")
        worst_error = 0.0
        for task in tasks:
            label = f"{task['scene_name']}/t{task['task_id']}"
            candidates = task.get("grasp_candidates")
            require(candidates is not None, f"{label}: Track B requires grasp_candidates")
            require(len(candidates) <= grasp["max_grasp_candidates"], f"{label}: too many grasp candidates")
            require(candidates or not task["pure_approach_ok"], f"{label}: approach needs a grasp candidate")
            for candidate in candidates:
                rotation = np.asarray(candidate["rotation"], dtype=np.float64)
                require(np.max(np.abs(rotation)) < 2, f"{label}: invalid grasp rotation magnitude")
                error = float(np.linalg.norm(rotation.T @ rotation - np.eye(3), ord="fro"))
                require(error < 1e-4 and abs(np.linalg.det(rotation) - 1.0) < 1e-4,
                        f"{label}: grasp rotation must be in SO(3)")
                worst_error = max(worst_error, error)
        check_close(worst_error, grasp["so3_orthogonality_max_err"], "grasp SO(3) maximum error")
        return
    for task in tasks:
        label = f"{task['scene_name']}/t{task['task_id']}"
        diag = task.get("grasp_diag")
        require(isinstance(diag, dict), f"{label}: Track B requires grasp_candidates or grasp_diag")
        require(0 <= diag["n_so3_valid"] <= diag["n_proposed"] <= grasp["max_grasp_candidates"],
                f"{label}: grasp_diag counts exceed max_grasp_candidates")
        require(diag["n_so3_valid"] > 0 or not task["pure_approach_ok"],
                f"{label}: approach needs at least one SO(3)-valid grasp candidate")


def check_mesh_report(report, solved, collision, label):
    frames, count, first = report["audited_pts"], report["col_steps"], report["col_step"]
    require(bool(frames) == solved and 0 <= count <= frames and bool(count) == collision,
            f"{label}: mesh audit frame counts disagree with phase flags")
    if count:
        require(0 <= first <= frames - count and bool(report["col_body"]),
                f"{label}: invalid first collision frame or body")
    else:
        require(first == -1 and report["col_body"] == "" and report["max_pen_mm"] == 0,
                f"{label}: clear phase contains contact diagnostics")


def check_tasks(tasks, meta):
    registry = public_tasks()
    seen = set()
    for task in tasks:
        key = task["scene_name"], task["task_id"]
        label = f"{key[0]}/t{key[1]}"
        require(key not in seen, f"duplicate public task {label}")
        require(registry.get(key) == task["category"], f"{label}: unknown task or incorrect category")
        seen.add(key)
        strict = task["strict_cf_success"]
        official = task["official_success"]
        evidence = task.get("screen_eval")
        if meta.get("track") == "computer_use":
            require(evidence and evidence["mode"] == meta["mode"], f"{label}: missing or mismatched GUI evidence")
            require(evidence["commands"] <= evidence["clicks"] <= evidence["turns"] * 8,
                    f"{label}: inconsistent screen action counts")
            require(evidence["end"] != "turn_limit" or evidence["turns"] == 32, f"{label}: premature turn limit")
            require(evidence["end"] != "tick_limit" or evidence["ticks"] == 1050, f"{label}: premature tick limit")
            require(evidence["end"] != "timeout" or not official, f"{label}: timeout cannot be a success")
            require(not official or evidence["commands"] > 0, f"{label}: success without robot commands")
        else:
            require(evidence is None, f"{label}: GUI evidence requires Track E")
        bucket = task["failure_bucket"]
        app_ok, ret_ok = task["pure_approach_ok"], task["pure_retrieval_ok"]
        app_col, ret_col = task["app_gt_mesh_col"], task["ret_gt_mesh_col"]
        if "exact_mesh_audit" in task:
            for phase, solved, collision in (("approach", app_ok, app_col), ("retrieval", ret_ok, ret_col)):
                check_mesh_report(task["exact_mesh_audit"][phase], solved, collision, f"{label}/{phase}")
        require(not strict or official, f"{label}: strict_cf_success requires official_success")
        require((bucket == "success") == strict, f"{label}: success bucket must equal strict_cf_success")
        require(not official or (app_ok and ret_ok), f"{label}: official success requires both planned paths")
        require(not ret_ok or app_ok, f"{label}: a retrieval path requires an approach path")
        require((not app_col or app_ok) and (not ret_col or ret_ok),
                f"{label}: GT mesh flags require a planned path for that stage")
        require(not strict or not (app_col or ret_col), f"{label}: StrictCF requires collision-free paths")
        flags = task.get("eval_flags")
        require(flags is not None or meta.get("demo"), f"{label}: raw eval_flags are required")
        if flags:
            within_budget = evidence is None or evidence["end"] != "timeout"
            require(official == (flags["z"] and flags["x"] and within_budget),
                    f"{label}: Official must equal z&x within budget")
            if "official_zxe" in task:
                require(task["official_zxe"] == (official and flags["e"]),
                        f"{label}: official_zxe must equal z&x&e")
            require(strict == (official and flags["e"] and flags["approach_e"] and not (app_col or ret_col)),
                    f"{label}: StrictCF disagrees with evaluator and GT flags")
        reason_ok = {
            "success": strict,
            "start_invalid": not app_ok,
            "approach_plan_fail": not app_ok,
            "approach_collision": app_ok and (app_col or flags is None or not flags["approach_e"]),
            "physical_grasp_slip": app_ok and not official,
            "retrieval_plan_fail": app_ok and (not ret_ok or (
                evidence is not None and not official and not ret_col and flags["e"]
                and task.get("retract_contact_ok") is True)),
            "retrieval_collision": ret_ok and (ret_col or flags is None or not flags["e"]),
        }
        require(reason_ok[bucket], f"{label}: inconsistent {bucket} attribution")
        require(flags is None or not app_ok or
                (bucket == "approach_collision") == (app_col or not flags["approach_e"]),
                f"{label}: approach collision takes precedence")
        if bucket == "physical_grasp_slip" and ret_ok:
            require(not ret_col and (flags is None or flags["e"]),
                    f"{label}: retrieval collision takes precedence over slip with a retrieval path")
        require("total_wall_ms" in task or meta.get("demo"), f"{label}: total_wall_ms is required")
        wall = task_wall(task)
        if evidence and evidence["end"] == "timeout":
            require(meta["timeout_s"] == 300 and wall == 300000,
                    f"{label}: a GUI timeout must exhaust the 300 s budget")
        check_close(sum(float(task[f"{s}_ms"]) for s in TIMING[:3]), wall, f"{label}.total_wall_ms")
        if meta["timeout_s"] is not None:
            require(wall <= meta["timeout_s"] * 1000 + EPS, f"{label}: per-task wall exceeds timeout_s")
    require(seen == registry.keys(), "expected exactly the 52 locked public tasks")


def attestation_payload(path, record, version):
    files = {}
    for item in sorted(path.iterdir()):
        if item.name != "maintainer.json":
            files[item.name] = hashlib.sha256(item.read_bytes()).hexdigest()
    body = {"protocol": version, "track": path.parent.name, "id": path.name, "sha256": files,
            "attestation": {key: record[key] for key in record if key != "signature"}}
    return json.dumps(body, sort_keys=True, separators=(",", ":"), ensure_ascii=True).encode()


def verify_signature(key, signature, message, purpose):
    with TemporaryDirectory() as tmp:
        public_key, payload, sig = (Path(tmp) / name for name in ("public.pem", "payload", "sig"))
        public_key.write_text(key, encoding="ascii")
        payload.write_bytes(message)
        sig.write_bytes(base64.b64decode(signature, validate=True))
        try:
            result = subprocess.run(["openssl", "pkeyutl", "-verify", "-pubin", "-inkey", str(public_key),
                                     "-rawin", "-in", str(payload), "-sigfile", str(sig)],
                                    capture_output=True, timeout=10)
        except (OSError, subprocess.TimeoutExpired) as exc:
            raise ValidationError(f"OpenSSL signature verification unavailable: {exc}") from exc
        require(result.returncode == 0, f"{purpose} Ed25519 signature verification failed")


def verify_attestation(path, profile, version):
    record = read_json(path / "maintainer.json")
    schema_check("maintainer", record)
    check_https(record["reproduction_url"])
    key = profile["maintainer_public_keys"].get(record["key_id"])
    require(key, "maintainer signing key is not registered")
    verify_signature(key, record["signature"], attestation_payload(path, record, version), "maintainer")
    return {key: value for key, value in record.items() if key != "signature"}


def historical_summary(meta, summary):
    require(meta["paper_url"], "Tier 4 requires a paper URL")
    require(summary["failure_buckets"] is None and meta["timing_breakdown_ms"] is None,
            "Tier 4 uses historical summary with unavailable timing and diagnostics")
    metrics = summary["metrics"]
    require(metrics["official_success"] or metrics["strict_cf_success"], "paper must report a public /52 score")
    for key, value in metrics.items():
        if value is not None:
            check_close(rate(value["count"], 52), value, f"summary.metrics.{key}")
    if metrics["official_success"] and metrics["strict_cf_success"]:
        require(metrics["strict_cf_success"]["count"] <= metrics["official_success"]["count"],
                "historical strict success exceeds official success")


def validate_submission(path, *, allow_maintainer_tier1=False, allow_demo=False,
                        strict_fcl=False, assets_dir=None, download=False,
                        allow_maintainer_in_process=False):
    path = Path(path)
    check_files(path)
    meta = load_meta(path)
    finite(meta)
    schema_check("meta", meta)
    require((meta["track"], meta["submission_id"]) == (path.parent.name, path.name),
            "track and submission_id must match directory")
    tier = meta["verification_tier"]
    demo = meta.get("demo", False)
    require(tier not in (TIER1, TIER4) or allow_maintainer_tier1,
            f"{tier} is maintainer-only; wait for maintainer reproduction or review")
    require(not demo or (allow_demo and tier in (TIER2, TIER3)), "synthetic demo submissions are maintainer fixtures")
    require(tier == TIER1 or not (path / "maintainer.json").exists(), "maintainer.json is reserved for Tier 1")
    for url in [meta["paper_url"], meta["repo_url"]]:
        if url is not None:
            check_https(url)
    check_media_urls(meta.get("media_urls", {}))
    lock = read_json(ROOT / "protocols" / "pack_checksums.json")
    profile = lock["demo" if demo else "production"]
    summary = read_json(path / "summary.json")
    finite(summary)
    schema_check("summary", summary)
    if tier == TIER4:
        require(meta["track"] != "computer_use" and meta["mode"] not in GUI_MODES,
                "Track E requires per-task screen evidence")
        require(not any((path / name).exists() for name in ("per_task.json", "trajectories.npz",
                    "trajectories.manifest.json", "execution_receipt.json")), "Tier 4 is a paper-only record")
        historical_summary(meta, summary)
        return {"meta": meta, "summary": summary, "audit": "paper", "pack_verified": False}

    check_meta_rules(meta, profile)
    tasks = read_json(path / "per_task.json")
    finite(tasks)
    schema_check("per_task", tasks)
    require(summary["failure_buckets"] is not None and sum(summary["failure_buckets"].values()) == 52,
            "7 bucket counts must sum to 52")
    check_tasks(tasks, meta)
    if meta["track"] == "grasp_planning":
        check_grasps(meta, tasks)
    recomputed = summarize(tasks)
    check_close(recomputed, summary, "summary")
    times = recomputed["timing_breakdown_ms"]
    check_close(times, meta["timing_breakdown_ms"], "meta.timing_breakdown_ms")
    totals = {stage: sum(float(task[f"{stage}_ms"]) for task in tasks) for stage in TIMING[:3]}

    signed = verify_attestation(path, profile, lock["protocol_version"]) if tier == TIER1 else None
    from audit_trajectories import audit_submission
    audit = audit_submission(
        path, meta, tasks, strict_fcl=strict_fcl, assets_dir=assets_dir, download=download, lock=lock,
        allow_maintainer_in_process=allow_maintainer_in_process or allow_maintainer_tier1,
    )
    if not demo:
        from source_commit import verify_public_commit
        verify_public_commit(meta["repo_url"], meta["commit_sha"], meta.get("source_ref", "HEAD"),
                             tuple(lock["public_git_hosts"]))
    return {"meta": meta, "adjusted_scores": adjusted_scores(tasks), "summary": recomputed, "phase_totals_ms": totals,
            "audit": audit, "pack_verified": True, "attestation": signed}


def arguments(description):
    parser = argparse.ArgumentParser(description=description)
    parser.add_argument("submission", nargs="?", type=Path)
    parser.add_argument("--all", action="store_true", help="include the bundled synthetic fixtures")
    parser.add_argument("--submissions-dir", type=Path, default=ROOT / "submissions")
    parser.add_argument("--allow-maintainer-tier1", action="store_true", help="require trusted signature for Tier 1")
    parser.add_argument("--download-release-assets", action="store_true")
    parser.add_argument("--strict-fcl", action="store_true")
    parser.add_argument("--assets-dir", type=Path)
    args = parser.parse_args()
    if args.all == (args.submission is not None):
        parser.error("choose --all or a submission directory")
    if args.strict_fcl and not args.assets_dir:
        parser.error("--strict-fcl requires --assets-dir")
    return args


def main():
    args = arguments(__doc__)
    try:
        paths = submission_dirs(args.submissions_dir) if args.all else [args.submission]
        for path in paths:
            result = validate_submission(path, allow_maintainer_tier1=args.allow_maintainer_tier1,
                                         allow_demo=args.all, strict_fcl=args.strict_fcl,
                                         assets_dir=args.assets_dir, download=args.download_release_assets,
                                         allow_maintainer_in_process=args.all or args.allow_maintainer_tier1)
            scores = result["summary"]["metrics"]
            def displayed(key):
                score = scores.get(key)
                return f"{score['count']}/52" if score else "—"
            official, strict = map(displayed, METRICS[:2])
            print(f"PASS {path.parent.name}/{path.name} | "
                  f"Official {official} | "
                  f"StrictCF {strict} | {result['audit']}")
    except (ValidationError, OSError) as exc:
        raise SystemExit(f"FAIL {path if 'path' in locals() else 'submissions'}: {exc}") from exc
    print(f"Validated {len(paths)} submissions.")


if __name__ == "__main__":
    # Use the named module so the CLI and trajectory auditor share ValidationError.
    from validate_submission import main as cli_main

    cli_main()
