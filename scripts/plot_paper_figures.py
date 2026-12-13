#!/usr/bin/env python3
"""Generate publication-ready IEEE (ICRA/IROS/RA-L/T-RO) and AI-venue (CoRL/RSS/NeurIPS/CVPR)
figures (vector PDF + 300 DPI PNG) and booktabs LaTeX tables from FetchBench++ results.

Examples
--------
# IEEE two-column figures + LaTeX table for Track A Partial-PC
python3 scripts/plot_paper_figures.py --style ieee --track motion_planning --mode partial-pc --latex

# AI-venue figures overlaying a local user run onto the Main Track (Joint Grasp-Motion)
python3 scripts/plot_paper_figures.py --style ai --track joint_grasp_motion --mode partial-pc \
  --add-run /path/to/my_protocol_run --add-label "Ours" --compare-modes --latex
"""
from __future__ import annotations

import argparse
import json
import math
import statistics
import sys
from pathlib import Path
from typing import Any

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import FixedFormatter, FixedLocator
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DATA = ROOT / "site" / "data" / "leaderboard.json"

MODES = ("exact-mesh", "full-pc", "partial-pc")
MODE_LABELS = {
    "exact-mesh": "Exact-Mesh",
    "full-pc": "Full-PC",
    "partial-pc": "Partial-PC",
}
TRACK_LABELS = {
    "joint_grasp_motion": "Joint Grasp-Motion (Track C)",
    "motion_planning": "Motion Planning (Track A)",
    "grasp_planning": "Grasp Planning (Track B)",
}
METRIC_LABELS = {
    "strict_cf_success": "StrictCF Success (%)",
    "official_zxe": "Original Protocol (z&x&e) (%)",
    "official_success": "Fetch (z&x) (%)",
}
CATEGORIES = (
    ("on_table", "On Table\n(n=4)"),
    ("in_drawer", "In Drawer\n(n=8)"),
    ("on_shelf", "On Shelf\n(n=22)"),
    ("in_basket", "In Basket\n(n=18)"),
)
BUCKETS = (
    ("success", "Success (StrictCF)", "#2b6e49"),
    ("physical_grasp_slip", "Physical slip", "#cf853a"),
    ("retrieval_plan_fail", "Retrieval plan fail", "#6479a6"),
    ("retrieval_collision", "Retrieval collision", "#b93840"),
    ("approach_plan_fail", "Approach plan fail", "#826fa0"),
    ("approach_collision", "Approach collision", "#de7b7d"),
    ("start_invalid", "Invalid start", "#8b9590"),
)
TIMING_PHASES = (
    ("build", "Scene build", "#3d8b6c"),
    ("ik", "Online IK", "#8fa14c"),
    ("plan", "Motion plan", "#345d99"),
)

# Colorblind-safe academic palettes
METHOD_PALETTE_IEEE = ["#0072B2", "#009E73", "#D55E00", "#CC79A7", "#E69F00", "#56B4E9", "#332288"]
METHOD_PALETTE_AI = ["#2563EB", "#0D9488", "#D97706", "#7C3AED", "#E11D48", "#0891B2", "#4F46E5"]
MODE_STYLE = {
    "exact-mesh": ("#0F766E", "o"),
    "full-pc": ("#4F46E5", "s"),
    "partial-pc": ("#0284C7", "^"),
}

STYLE_PRESETS: dict[str, dict[str, Any]] = {
    "ieee": {
        "name": "IEEE (ICRA / IROS / RA-L / T-RO)",
        "widths": {"single": 3.50, "double": 7.16, "wide": 7.16},
        "rc": {
            "font.family": "serif",
            "font.serif": ["Times New Roman", "Nimbus Roman", "Liberation Serif", "DejaVu Serif"],
            "mathtext.fontset": "stix",
            "font.size": 8.0,
            "axes.titlesize": 8.5,
            "axes.labelsize": 8.0,
            "xtick.labelsize": 7.5,
            "ytick.labelsize": 7.5,
            "legend.fontsize": 7.0,
            "axes.linewidth": 0.65,
            "grid.linewidth": 0.45,
            "grid.alpha": 0.55,
            "grid.color": "#cbd5e1",
            "lines.linewidth": 1.25,
            "xtick.major.width": 0.6,
            "ytick.major.width": 0.6,
            "xtick.direction": "in",
            "ytick.direction": "in",
            "pdf.fonttype": 42,
            "ps.fonttype": 42,
            "savefig.bbox": "tight",
            "savefig.pad_inches": 0.03,
        },
        "palette": METHOD_PALETTE_IEEE,
    },
    "ai": {
        "name": "AI Venues (CoRL / RSS / NeurIPS / ICLR / CVPR)",
        "widths": {"single": 5.50, "double": 6.75, "wide": 7.20},
        "rc": {
            "font.family": "sans-serif",
            "font.sans-serif": ["Inter", "Helvetica", "Nimbus Sans", "Liberation Sans", "DejaVu Sans"],
            "mathtext.fontset": "dejavusans",
            "font.size": 8.8,
            "axes.titlesize": 9.5,
            "axes.labelsize": 8.8,
            "xtick.labelsize": 8.0,
            "ytick.labelsize": 8.0,
            "legend.fontsize": 7.6,
            "axes.linewidth": 0.75,
            "grid.linewidth": 0.55,
            "grid.alpha": 0.60,
            "grid.color": "#e2e8f0",
            "lines.linewidth": 1.45,
            "xtick.major.width": 0.65,
            "ytick.major.width": 0.65,
            "xtick.direction": "out",
            "ytick.direction": "out",
            "pdf.fonttype": 42,
            "ps.fonttype": 42,
            "savefig.bbox": "tight",
            "savefig.pad_inches": 0.04,
        },
        "palette": METHOD_PALETTE_AI,
    },
}


def canonical_obs(mode: str) -> str:
    m = str(mode or "").strip().lower()
    if m in ("exact-mesh", "mesh") or m.endswith("-mesh"):
        return "exact-mesh"
    if m in ("full-pc", "full_pc") or m.endswith("-full-pc"):
        return "full-pc"
    return "partial-pc"


def fmt_sec(ms: float | None) -> str:
    if ms is None:
        return "—"
    s = float(ms) / 1000.0
    if s == 0.0:
        return "0"
    if s >= 10.0:
        return f"{s:.1f}"
    if s >= 0.05:
        return f"{s:.2f}"
    return f"{s:.3f}".rstrip("0").rstrip(".")


def short_method_name(name: str) -> str:
    return (
        name.replace("curobo_v2_fast (1451-sph FR3)", "cuRobo-v2 (1451-sph)")
        .replace("curobo_v2_fast (61-sph default)", "cuRobo-v2 (61-sph)")
        .replace("GraspGen + curobo_v2_fast (1451-sph)", "GraspGen + cuRobo-v2")
    )


def assign_color(entry: dict[str, Any], palette: list[str], idx: int) -> str:
    if entry.get("_is_user"):
        return "#D9264B"
    n = entry["meta"]["method_name"].lower()
    if "ompl" in n:
        return palette[0]
    if "1451" in n and "graspgen" not in n:
        return palette[1]
    if "61-sph" in n or "61 sph" in n:
        return palette[2]
    if "graspgen" in n:
        return palette[3]
    if "vamp" in n:
        return palette[4]
    return palette[idx % len(palette)]


def load_user_run(run_dir: Path, label: str, track: str, mode_override: str | None) -> dict[str, Any]:
    """Load either a leaderboard submission folder or raw fetchbench-protocol output folder."""
    run_dir = run_dir.resolve()
    per_task_path = run_dir / "per_task.json"
    summary_path = run_dir / "summary.json"
    meta_path = run_dir / "meta.yaml"
    if not per_task_path.is_file():
        raise FileNotFoundError(f"Missing per_task.json in {run_dir}")

    raw_tasks = json.loads(per_task_path.read_text(encoding="utf-8"))
    obs = mode_override
    gpu = "Custom"
    budget_tier = "official_60s"
    if meta_path.is_file():
        import yaml
        m = yaml.safe_load(meta_path.read_text(encoding="utf-8")) or {}
        if obs is None:
            obs = canonical_obs(m.get("mode", m.get("observation", "partial-pc")))
        hw = m.get("hardware", {}) or {}
        gpu = str(hw.get("gpu", "Custom")).split(",")[0].strip()
        if "budget_tier" in m:
            budget_tier = str(m["budget_tier"])
    obs = canonical_obs(obs or "partial-pc")

    if summary_path.is_file():
        summary = json.loads(summary_path.read_text(encoding="utf-8"))
    else:
        summary = {}

    # Normalize raw fetchbench-protocol per_task if summary lacks leaderboard schema
    if "metrics" not in summary or "strict_cf_success" not in summary.get("metrics", {}):
        n = len(raw_tasks)
        def _rate(c: int, d: int = n) -> dict[str, Any]:
            return {"count": c, "pct": 100.0 * c / max(d, 1)}
        off_zx = sum(bool(r.get("official_success", r.get("eval_flags", {}).get("z") and r.get("eval_flags", {}).get("x"))) for r in raw_tasks)
        off_zxe = sum(bool(r.get("official_zxe", r.get("eval_flags", {}).get("z") and r.get("eval_flags", {}).get("x") and r.get("eval_flags", {}).get("e"))) for r in raw_tasks)
        scf = sum(bool(r.get("strict_cf_success")) for r in raw_tasks)
        p_app = sum(bool(r.get("pure_approach_ok")) for r in raw_tasks)
        p_ret = sum(bool(r.get("pure_retrieval_ok")) for r in raw_tasks)
        a_col = sum(bool(r.get("app_gt_mesh_col")) for r in raw_tasks)
        r_col = sum(bool(r.get("ret_gt_mesh_col")) for r in raw_tasks)
        b_cnt = {b: sum(r.get("failure_bucket") == b for r in raw_tasks) for b, _, _ in BUCKETS}
        cats = {}
        for cid, _ in CATEGORIES:
            sub = [r for r in raw_tasks if r.get("category") == cid]
            nc = len(sub)
            c_off = sum(bool(r.get("official_success", r.get("eval_flags", {}).get("z") and r.get("eval_flags", {}).get("x"))) for r in sub)
            c_scf = sum(bool(r.get("strict_cf_success")) for r in sub)
            cats[cid] = {"n": nc, "official": _rate(c_off, nc), "strict_cf": _rate(c_scf, nc)}
        b_ms = [float(r.get("build_ms", 0.0)) for r in raw_tasks]
        i_ms = [float(r.get("ik_ms", 0.0)) for r in raw_tasks]
        p_ms = [float(r.get("plan_ms", 0.0)) for r in raw_tasks]
        w_ms = [float(r.get("total_wall_ms", b + i + p)) for r, b, i, p in zip(raw_tasks, b_ms, i_ms, p_ms)]
        summary = {
            "n": n,
            "metrics": {
                "official_success": _rate(off_zx),
                "official_zxe": _rate(off_zxe),
                "strict_cf_success": _rate(scf),
                "pure_approach_ok": _rate(p_app),
                "pure_retrieval_ok": _rate(p_ret),
                "app_gt_mesh_col": _rate(a_col),
                "ret_gt_mesh_col": _rate(r_col),
            },
            "failure_buckets": b_cnt,
            "categories": cats,
            "timing_breakdown_ms": {
                "build_med_ms": statistics.median(b_ms) if b_ms else 0.0,
                "ik_med_ms": statistics.median(i_ms) if i_ms else 0.0,
                "plan_med_ms": statistics.median(p_ms) if p_ms else 0.0,
                "total_wall_med_ms": statistics.median(w_ms) if w_ms else 0.0,
            },
        }

    phase_totals = {
        "build": sum(float(r.get("build_ms", 0.0)) for r in raw_tasks),
        "ik": sum(float(r.get("ik_ms", 0.0)) for r in raw_tasks),
        "plan": sum(float(r.get("plan_ms", 0.0)) for r in raw_tasks),
    }

    return {
        "_is_user": True,
        "meta": {
            "submission_id": f"user-{label.lower().replace(' ', '-')}",
            "method_name": label,
            "track": track,
            "mode": obs,
            "budget_tier": budget_tier,
            "verification_tier": "tier2_traj_audited",
            "hardware": {"gpu": gpu},
        },
        "summary": summary,
        "phase_totals_ms": phase_totals,
    }


def sort_entries(entries: list[dict[str, Any]], metric: str = "strict_cf_success") -> list[dict[str, Any]]:
    def key_fn(e: dict[str, Any]) -> tuple[float, float, float, str]:
        m = e["summary"]["metrics"]
        p1 = float((m.get(metric) or {}).get("pct", -1.0))
        p2 = float((m.get("official_zxe") or {}).get("pct", -1.0))
        w = float((e["summary"].get("timing_breakdown_ms") or {}).get("total_wall_med_ms", 1e9))
        return (-p1, -p2, w, e["meta"]["method_name"])
    return sorted(entries, key=key_fn)


def save_figure(fig: plt.Figure, out_stem: Path, formats: list[str]) -> list[Path]:
    out_stem.parent.mkdir(parents=True, exist_ok=True)
    saved: list[Path] = []
    for fmt in formats:
        p = out_stem.with_suffix(f".{fmt}")
        fig.savefig(p, dpi=300 if fmt == "png" else None)
        saved.append(p)
    plt.close(fig)
    return saved


def style_axes(ax: plt.Axes) -> None:
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.set_axisbelow(True)


def plot_pareto(
    entries: list[dict[str, Any]],
    *,
    all_mode_entries: list[dict[str, Any]],
    style: str,
    width_in: float,
    track: str,
    mode: str,
    metric: str,
    compare_modes: bool,
    out_stem: Path,
    formats: list[str],
) -> list[Path]:
    preset = STYLE_PRESETS[style]
    palette = preset["palette"]
    use_multi = compare_modes or (len(entries) <= 1 and len(all_mode_entries) > len(entries))
    pool = all_mode_entries if use_multi else entries

    pts = []
    for idx, e in enumerate(pool):
        tm = e["summary"].get("timing_breakdown_ms") or {}
        wall_ms = tm.get("total_wall_med_ms")
        m_obj = e["summary"]["metrics"].get(metric)
        if not wall_ms or wall_ms <= 0 or m_obj is None:
            continue
        obs = canonical_obs(e["meta"]["mode"])
        color = MODE_STYLE[obs][0] if use_multi else assign_color(e, palette, idx)
        marker = "*" if e.get("_is_user") else (MODE_STYLE[obs][1] if use_multi else "o")
        pts.append({
            "entry": e,
            "name": short_method_name(e["meta"]["method_name"]),
            "obs": obs,
            "sec": float(wall_ms) / 1000.0,
            "pct": float(m_obj["pct"]),
            "color": color,
            "marker": marker,
            "is_user": bool(e.get("_is_user")),
        })
    if not pts:
        return []

    pts.sort(key=lambda d: (d["sec"], -d["pct"]))
    height_in = max(2.25, width_in * (0.64 if width_in < 4.5 else 0.46))
    fig, ax = plt.subplots(figsize=(width_in, height_in))
    style_axes(ax)
    ax.set_xscale("log")
    ax.grid(True, which="major", axis="both", linestyle="--")

    # Frontier or cross-modality degradation paths
    if use_multi:
        by_method: dict[str, list[dict[str, Any]]] = {}
        for d in pts:
            by_method.setdefault(d["name"], []).append(d)
        order = {"exact-mesh": 0, "full-pc": 1, "partial-pc": 2}
        for grp in by_method.values():
            if len(grp) < 2:
                continue
            grp.sort(key=lambda x: order.get(x["obs"], 9))
            ax.plot(
                [g["sec"] for g in grp], [g["pct"] for g in grp],
                linestyle="--", color="#64748b", linewidth=1.0, alpha=0.75, zorder=2,
            )
    else:
        best = -1.0
        frontier = []
        for d in pts:
            if d["pct"] > best:
                best = d["pct"]
                frontier.append(d)
        if len(frontier) > 1:
            ax.plot(
                [f["sec"] for f in frontier], [f["pct"] for f in frontier],
                linestyle="--", color="#0f766e", linewidth=1.35, label="Pareto frontier", zorder=2,
            )

    # Scatter dots
    seen_legend: set[str] = set()
    for d in pts:
        lbl = MODE_LABELS[d["obs"]] if use_multi else None
        if lbl in seen_legend:
            lbl = None
        elif lbl:
            seen_legend.add(lbl)
        ms = 115 if d["is_user"] else (52 if width_in >= 5.0 else 38)
        ax.scatter(
            [d["sec"]], [d["pct"]],
            s=ms, c=d["color"], marker=d["marker"],
            edgecolors="white", linewidths=0.9, zorder=4, label=lbl,
        )

    # Clean log X-axis limits & ticks in seconds
    min_s = min(d["sec"] for d in pts)
    max_s = max(d["sec"] for d in pts)
    log_lo = math.log10(min_s) - (0.28 if abs(math.log10(max_s) - math.log10(min_s)) < 0.1 else 0.18)
    log_hi = math.log10(max_s) + (0.42 if width_in < 4.5 else 0.34)
    ax.set_xlim(10**log_lo, 10**log_hi)
    cand_ticks = [0.05, 0.1, 0.2, 0.25, 0.5, 0.75, 1.0, 1.5, 2.0, 3.0, 5.0, 10.0, 20.0, 60.0]
    ticks = [tk for tk in cand_ticks if 10**log_lo * 1.01 <= tk <= 10**log_hi * 0.99]
    if len(ticks) > 6:
        major = [0.1, 0.2, 0.5, 1.0, 2.0, 5.0, 10.0, 30.0]
        f_ticks = [tk for tk in major if 10**log_lo * 1.01 <= tk <= 10**log_hi * 0.99]
        if len(f_ticks) >= 2:
            ticks = f_ticks
    ax.xaxis.set_major_locator(FixedLocator(ticks))
    ax.xaxis.set_major_formatter(FixedFormatter([f"{tk:g} s" for tk in ticks]))
    ax.minorticks_off()

    # Clean Y-axis bounds
    min_y = min(d["pct"] for d in pts)
    max_y = max(d["pct"] for d in pts)
    span_y = max(max_y - min_y, 12.0)
    y_lo = max(0.0, math.floor((min_y - span_y * 0.22) / 5.0) * 5.0)
    y_hi = min(100.0, math.ceil((max_y + span_y * 0.28) / 5.0) * 5.0)
    if y_hi - y_lo < 20.0:
        y_hi = min(100.0, y_lo + 20.0)
    ax.set_ylim(y_lo, y_hi)

    # Reserve upper-right legend region & upper-left cue region so point annotations never collide
    placed: list[tuple[float, float, float, float]] = [
        (0.0, 0.90, 0.34, 1.0),
        (0.64, 0.80, 1.0, 1.0),
    ]
    for d in pts:
        nx = (math.log10(d["sec"]) - log_lo) / (log_hi - log_lo)
        ny = (d["pct"] - y_lo) / (y_hi - y_lo)
        placed.append((nx - 0.020, ny - 0.035, nx + 0.020, ny + 0.035))

    def _overlaps(a: tuple[float, float, float, float], b: tuple[float, float, float, float]) -> bool:
        return not (a[2] < b[0] or a[0] > b[2] or a[3] < b[1] or a[1] > b[3])

    for d in sorted(pts, key=lambda item: (-item["pct"], item["sec"])):
        nx = (math.log10(d["sec"]) - log_lo) / (log_hi - log_lo)
        ny = (d["pct"] - y_lo) / (y_hi - y_lo)
        tag = f"{d['name']} [{MODE_LABELS[d['obs']]}]" if (use_multi and len({p['name'] for p in pts}) > 1) else (
            MODE_LABELS[d["obs"]] if use_multi else d["name"]
        )
        text = f"{tag}\n{d['pct']:.1f}% · {fmt_sec(d['sec']*1000)} s"
        est_w = min(0.40, max(0.16, len(tag) * (0.016 if width_in < 4.5 else 0.010)))
        est_h = 0.14 if width_in < 4.5 else 0.12
        cands = [
            (8, 5, "left", "bottom", 0.030, 0.035),
            (8, -14, "left", "top", 0.030, -0.045 - est_h),
            (0, 11, "center", "bottom", -est_w / 2, 0.055),
            (0, -16, "center", "top", -est_w / 2, -0.055 - est_h),
            (-8, 5, "right", "bottom", -0.030 - est_w, 0.035),
            (-8, -14, "right", "top", -0.030 - est_w, -0.045 - est_h),
            (18, -22, "left", "top", 0.08, -0.11 - est_h),
            (18, 16, "left", "bottom", 0.08, 0.10),
            (26, -38, "left", "top", 0.11, -0.20 - est_h),
            (-18, 16, "right", "bottom", -0.08 - est_w, 0.10),
        ]
        chosen = cands[0]
        chosen_rect = (nx + chosen[4], ny + chosen[5], nx + chosen[4] + est_w, ny + chosen[5] + est_h)
        found = False
        for cand in cands:
            rx1 = nx + cand[4]
            ry1 = ny + cand[5]
            rect = (rx1, ry1, rx1 + est_w, ry1 + est_h)
            if 0.01 <= rect[0] and rect[2] <= 0.99 and 0.02 <= rect[1] and rect[3] <= 0.95:
                if not any(_overlaps(rect, p) for p in placed):
                    chosen = cand
                    chosen_rect = rect
                    found = True
                    break
        if not found:
            # Pick candidate with minimum overlap area inside axes bounds
            def _pen(cand: tuple[Any, ...]) -> float:
                rx1, ry1 = nx + cand[4], ny + cand[5]
                r = (rx1, ry1, rx1 + est_w, ry1 + est_h)
                oob = max(0.0, 0.01 - r[0]) + max(0.0, r[2] - 0.99) + max(0.0, 0.02 - r[1]) + max(0.0, r[3] - 0.95)
                ov = sum(
                    max(0.0, min(r[2], p[2]) - max(r[0], p[0])) * max(0.0, min(r[3], p[3]) - max(r[1], p[1]))
                    for p in placed
                )
                return oob * 10.0 + ov
            chosen = min(cands, key=_pen)
            chosen_rect = (nx + chosen[4], ny + chosen[5], nx + chosen[4] + est_w, ny + chosen[5] + est_h)
        placed.append(chosen_rect)
        need_leader = math.hypot(chosen[0], chosen[1]) > 22
        ax.annotate(
            text,
            xy=(d["sec"], d["pct"]),
            xytext=(chosen[0], chosen[1]),
            textcoords="offset points",
            ha=chosen[2],
            va=chosen[3],
            fontsize=6.4 if width_in < 4.5 else 7.2,
            fontweight="bold" if d["is_user"] else "medium",
            color="#0f172a",
            arrowprops=dict(arrowstyle="-", color="#94a3b8", lw=0.6, shrinkA=2, shrinkB=4) if need_leader else None,
            bbox=dict(boxstyle="round,pad=0.14", facecolor="white", edgecolor="none", alpha=0.82),
            zorder=5,
        )

    ax.text(
        0.025, 0.94, "↖ Higher success, faster",
        transform=ax.transAxes, ha="left", va="top",
        fontsize=6.6 if width_in < 4.5 else 7.4,
        fontweight="bold", color="#0f766e",
    )
    ax.set_xlabel("Median Planning Wall Time (s, log scale)")
    ax.set_ylabel(METRIC_LABELS.get(metric, metric))
    subtitle = "All 3 Observation Inputs" if use_multi else MODE_LABELS[mode]
    ax.set_title(f"{TRACK_LABELS[track]} — {subtitle}", pad=6)
    if use_multi or len(pts) > 1:
        handles, labels = ax.get_legend_handles_labels()
        if handles:
            ax.legend(frameon=True, facecolor="white", edgecolor="#e2e8f0", loc="upper right")
    fig.tight_layout()
    return save_figure(fig, out_stem, formats)


def plot_failure_buckets(
    entries: list[dict[str, Any]],
    *,
    style: str,
    width_in: float,
    track: str,
    mode: str,
    out_stem: Path,
    formats: list[str],
) -> list[Path]:
    valid = [e for e in sort_entries(entries) if e["summary"].get("failure_buckets")]
    if not valid:
        return []

    n_rows = len(valid)
    height_in = max(1.85, 0.95 + 0.42 * n_rows)
    fig, ax = plt.subplots(figsize=(width_in, height_in))
    style_axes(ax)

    y_pos = np.arange(n_rows)[::-1]
    labels = [short_method_name(e["meta"]["method_name"]) for e in valid]
    left = np.zeros(n_rows, dtype=np.float64)

    for b_key, b_label, b_color in BUCKETS:
        vals = np.array([
            100.0 * float(e["summary"]["failure_buckets"].get(b_key, 0)) / max(float(e["summary"].get("n", 52)), 1.0)
            for e in valid
        ])
        ax.barh(y_pos, vals, left=left, height=0.58, color=b_color, edgecolor="white", linewidth=0.5, label=b_label)
        for i, v in enumerate(vals):
            if v >= (10.5 if width_in < 4.5 else 7.5):
                ax.text(
                    left[i] + v / 2.0, y_pos[i], f"{v:.0f}%",
                    ha="center", va="center", color="white",
                    fontsize=6.4 if width_in < 4.5 else 7.0, fontweight="bold",
                )
        left += vals

    ax.set_yticks(y_pos)
    ax.set_yticklabels(labels)
    ax.set_xlim(0, 100)
    ax.set_xlabel("Share of 52 Fixed Tasks (%)")
    ax.set_title(f"7-Bucket Failure Attribution — {TRACK_LABELS[track]} · {MODE_LABELS[mode]}", pad=34 if width_in >= 5.2 else 44)
    ax.grid(True, axis="x", linestyle="--")
    ax.legend(
        loc="lower center", bbox_to_anchor=(0.5, 1.02),
        ncol=4 if width_in >= 5.2 else 2,
        frameon=False, handlelength=1.0, columnspacing=0.9,
    )
    fig.tight_layout()
    return save_figure(fig, out_stem, formats)


def plot_categories(
    entries: list[dict[str, Any]],
    *,
    style: str,
    width_in: float,
    track: str,
    mode: str,
    out_stem: Path,
    formats: list[str],
) -> list[Path]:
    valid = [e for e in sort_entries(entries) if e["summary"].get("categories")]
    if not valid:
        return []
    palette = STYLE_PRESETS[style]["palette"]
    n_m = len(valid)
    x = np.arange(len(CATEGORIES))
    bar_w = min(0.24, 0.78 / max(n_m, 1))
    height_in = max(2.25, width_in * (0.58 if width_in < 4.5 else 0.40))
    fig, ax = plt.subplots(figsize=(width_in, height_in))
    style_axes(ax)
    ax.grid(True, axis="y", linestyle="--")

    for idx, e in enumerate(valid):
        col = assign_color(e, palette, idx)
        offset = (idx - (n_m - 1) / 2.0) * bar_w
        cats = e["summary"]["categories"]
        off_vals = [float(cats[cid]["official"]["pct"]) for cid, _ in CATEGORIES]
        scf_vals = [float(cats[cid]["strict_cf"]["pct"]) for cid, _ in CATEGORIES]
        # Background translucent hatched bar = Fetch (z&x); Foreground solid = StrictCF
        ax.bar(
            x + offset, off_vals, width=bar_w * 0.92,
            facecolor="none", edgecolor=col, hatch="///", linewidth=0.75, alpha=0.55, zorder=2,
        )
        ax.bar(
            x + offset, scf_vals, width=bar_w * 0.92,
            color=col, edgecolor="white", linewidth=0.5,
            label=short_method_name(e["meta"]["method_name"]), zorder=3,
        )

    ax.set_xticks(x)
    ax.set_xticklabels([lbl for _, lbl in CATEGORIES])
    ax.set_ylim(0, 105)
    ax.set_ylabel("Success Rate (%)")
    ax.set_title(
        f"Geometry Breakdown — {MODE_LABELS[mode]} (Solid: StrictCF · Hatched: Fetch z&x)",
        pad=6,
    )
    ax.legend(
        frameon=True, facecolor="white", edgecolor="#e2e8f0",
        ncol=min(n_m, 3 if width_in >= 5.2 else 2), loc="upper right",
    )
    fig.tight_layout()
    return save_figure(fig, out_stem, formats)


def plot_modality_gap(
    all_mode_entries: list[dict[str, Any]],
    *,
    style: str,
    width_in: float,
    track: str,
    metric: str,
    out_stem: Path,
    formats: list[str],
) -> list[Path]:
    by_method: dict[str, dict[str, float]] = {}
    for e in all_mode_entries:
        name = short_method_name(e["meta"]["method_name"])
        obs = canonical_obs(e["meta"]["mode"])
        val = (e["summary"]["metrics"].get(metric) or {}).get("pct")
        if val is not None:
            by_method.setdefault(name, {})[obs] = float(val)
    if not by_method:
        return []

    methods = sorted(
        by_method.keys(),
        key=lambda k: (-by_method[k].get("partial-pc", -1.0), -by_method[k].get("exact-mesh", -1.0), k),
    )
    x = np.arange(len(methods))
    bar_w = 0.24
    height_in = max(2.25, width_in * (0.58 if width_in < 4.5 else 0.42))
    fig, ax = plt.subplots(figsize=(width_in, height_in))
    style_axes(ax)
    ax.grid(True, axis="y", linestyle="--")

    max_v = 0.0
    for mi, obs in enumerate(MODES):
        vals = [by_method[m].get(obs, 0.0) for m in methods]
        max_v = max(max_v, max(vals, default=0.0))
        offset = (mi - 1.0) * bar_w
        bars = ax.bar(
            x + offset, vals, width=bar_w * 0.92,
            color=MODE_STYLE[obs][0], edgecolor="white", linewidth=0.5,
            label=MODE_LABELS[obs], zorder=3,
        )
        for rect, v in zip(bars, vals):
            if v > 0:
                ax.text(
                    rect.get_x() + rect.get_width() / 2.0, v + 1.1, f"{v:.1f}%",
                    ha="center", va="bottom",
                    fontsize=6.0 if width_in < 4.5 else 6.8,
                    color="#1e293b",
                )

    ax.set_xticks(x)
    ax.set_xticklabels(methods, rotation=10 if len(methods) > 3 and width_in < 5.0 else 0)
    ax.set_ylim(0, min(100.0, max(25.0, math.ceil((max_v + 10.0) / 10.0) * 10.0)))
    ax.set_ylabel(METRIC_LABELS.get(metric, metric))
    ax.set_title(f"Observation Modality Gap — {TRACK_LABELS[track]}", pad=6)
    ax.legend(frameon=True, facecolor="white", edgecolor="#e2e8f0", ncol=3, loc="upper right")
    fig.tight_layout()
    return save_figure(fig, out_stem, formats)


def plot_timing(
    entries: list[dict[str, Any]],
    *,
    style: str,
    width_in: float,
    track: str,
    mode: str,
    out_stem: Path,
    formats: list[str],
) -> list[Path]:
    """Plot additive mean per-task phase breakdown (s) with total mean & median readout."""
    valid = [e for e in sort_entries(entries) if (e["summary"].get("timing_breakdown_ms") or {}).get("total_wall_med_ms")]
    if not valid:
        return []
    n_rows = len(valid)
    height_in = max(1.85, 0.95 + 0.44 * n_rows)
    fig, ax = plt.subplots(figsize=(width_in, height_in))
    style_axes(ax)
    ax.grid(True, axis="x", linestyle="--")

    y_pos = np.arange(n_rows)[::-1]
    labels = [short_method_name(e["meta"]["method_name"]) for e in valid]
    left = np.zeros(n_rows, dtype=np.float64)

    # Use exact additive mean phase time (phase_totals_ms / n) when available; fall back to phase medians
    has_totals = all(isinstance(e.get("phase_totals_ms"), dict) for e in valid)
    for p_key, p_label, p_color in TIMING_PHASES:
        if has_totals:
            vals = np.array([
                float(e["phase_totals_ms"].get(p_key, 0.0)) / max(float(e["summary"].get("n", 52)), 1.0) / 1000.0
                for e in valid
            ])
        else:
            vals = np.array([float(e["summary"]["timing_breakdown_ms"].get(f"{p_key}_med_ms", 0.0)) / 1000.0 for e in valid])
        ax.barh(y_pos, vals, left=left, height=0.56, color=p_color, edgecolor="white", linewidth=0.5, label=p_label)
        left += vals

    max_x = float(np.max(left)) if len(left) else 1.0
    for i, e in enumerate(valid):
        med_ms = float(e["summary"]["timing_breakdown_ms"]["total_wall_med_ms"])
        txt = f"{fmt_sec(left[i] * 1000)} s (med {fmt_sec(med_ms)} s)" if has_totals else f"{fmt_sec(med_ms)} s"
        ax.text(
            left[i] + max_x * 0.018, y_pos[i], txt,
            ha="left", va="center", fontsize=6.4 if width_in < 4.5 else 7.1, fontweight="bold", color="#0f172a",
        )

    ax.set_yticks(y_pos)
    ax.set_yticklabels(labels)
    ax.set_xlim(0, max_x * (1.42 if has_totals else 1.24))
    ax.set_xlabel("Mean Phase Time per Task over 52 Tasks (s)" if has_totals else "Median Phase Time per Task (s)")
    ax.set_title(f"Wall-Clock Phase Breakdown — {TRACK_LABELS[track]} · {MODE_LABELS[mode]}", pad=24)
    ax.legend(loc="lower center", bbox_to_anchor=(0.5, 1.02), ncol=3, frameon=False, handlelength=1.1)
    fig.tight_layout()
    return save_figure(fig, out_stem, formats)


def _tex_escape(text: str) -> str:
    return (
        str(text)
        .replace("\\", r"\textbackslash{}")
        .replace("_", r"\_")
        .replace("&", r"\&")
        .replace("%", r"\%")
        .replace("#", r"\#")
    )


def build_latex_table(
    entries: list[dict[str, Any]],
    *,
    track: str,
    mode: str,
    style: str,
) -> str:
    ordered = sort_entries(entries)
    if not ordered:
        return "% No entries available for this slice.\n"

    # Extract comparable columns to bold #1 and underline #2
    cols = [
        ("official_success", True),
        ("official_zxe", True),
        ("strict_cf_success", True),
        ("pure_approach_ok", True),
        ("pure_retrieval_ok", True),
        ("app_gt_mesh_col", False),
        ("ret_gt_mesh_col", False),
        ("wall", False),
    ]

    def get_val(e: dict[str, Any], k: str) -> float | None:
        if k == "wall":
            return (e["summary"].get("timing_breakdown_ms") or {}).get("total_wall_med_ms")
        m = e["summary"]["metrics"].get(k)
        return None if m is None else float(m["pct"])

    ranks: dict[str, tuple[float | None, float | None]] = {}
    for k, higher in cols:
        vals = sorted({round(v, 4) for e in ordered if (v := get_val(e, k)) is not None}, reverse=higher)
        best1 = vals[0] if len(vals) >= 1 and len(ordered) > 1 else None
        best2 = vals[1] if len(vals) >= 2 and len(ordered) > 2 else None
        ranks[k] = (best1, best2)

    def fmt_cell(e: dict[str, Any], k: str) -> str:
        v = get_val(e, k)
        if v is None:
            return "--"
        txt = f"{fmt_sec(v)}" if k == "wall" else f"{v:.1f}"
        b1, b2 = ranks[k]
        rv = round(v, 4)
        if b1 is not None and rv == b1:
            return rf"\textbf{{{txt}}}"
        if b2 is not None and rv == b2:
            return rf"\underline{{{txt}}}"
        return txt

    env = "table*" if style == "ieee" else "table"
    lines = [
        "% Generated by FetchBench++ scripts/plot_paper_figures.py (requires \\usepackage{booktabs})",
        rf"\begin{{{env}}}[t]",
        r"\centering",
        rf"\caption{{FetchBench++ v2.0 results on \textbf{{{_tex_escape(TRACK_LABELS[track])}}} under \textbf{{{MODE_LABELS[mode]}}} (52 fixed tasks, MuJoCo 35\,N, C++17 exact triangle-mesh audit). \textbf{{Bold}}: best; \underline{{underline}}: second best.}}",
        rf"\label{{tab:fetchbench_{track}_{mode.replace('-', '_')}}}",
        r"\resizebox{\linewidth}{!}{%",
        r"\begin{tabular}{lccccccc c}",
        r"\toprule",
        r" & \multicolumn{3}{c}{Task Success (\% $\uparrow$)} & \multicolumn{2}{c}{Pure Plan (\% $\uparrow$)} & \multicolumn{2}{c}{GT Col. (\% $\downarrow$)} & \\",
        r"\cmidrule(lr){2-4}\cmidrule(lr){5-6}\cmidrule(lr){7-8}",
        r"Method & Fetch ($z\&x$) & Orig. Proto ($z\&x\&e$) & StrictCF & App & Ret & App & Ret & Wall (s $\downarrow$) \\",
        r"\midrule",
    ]
    for e in ordered:
        name = _tex_escape(short_method_name(e["meta"]["method_name"]))
        if e.get("_is_user"):
            name = rf"\textbf{{{name}}}"
        row_cells = [fmt_cell(e, k) for k, _ in cols]
        lines.append(f"{name} & " + " & ".join(row_cells) + r" \\")
    lines.extend([
        r"\bottomrule",
        r"\end{tabular}%",
        r"}",
        rf"\end{{{env}}}",
        "",
    ])
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--data", type=Path, default=DEFAULT_DATA, help="Path to leaderboard.json")
    parser.add_argument("--style", choices=("ieee", "ai"), default="ieee", help="Journal/conference preset style")
    parser.add_argument("--layout", choices=("single", "double", "wide"), default="double", help="Figure width preset")
    parser.add_argument("--track", choices=("joint_grasp_motion", "motion_planning", "grasp_planning"), default="motion_planning")
    parser.add_argument("--mode", choices=MODES, default="partial-pc")
    parser.add_argument("--metric", choices=tuple(METRIC_LABELS.keys()), default="strict_cf_success")
    parser.add_argument(
        "--figures", nargs="+",
        choices=("all", "pareto", "failure_buckets", "categories", "modality_gap", "timing"),
        default=["all"],
    )
    parser.add_argument("--compare-modes", action="store_true", help="Plot all 3 modalities together on Pareto figure")
    parser.add_argument("--add-run", type=Path, action="append", default=[], help="Overlay local run directory (repeatable)")
    parser.add_argument("--add-label", action="append", default=[], help="Display label for each --add-run")
    parser.add_argument("--add-mode", action="append", default=[], help="Optional mode override for each --add-run")
    parser.add_argument("--formats", nargs="+", choices=("pdf", "png", "svg", "eps"), default=["pdf", "png"])
    parser.add_argument("--latex", action="store_true", help="Also emit booktabs LaTeX table (.tex)")
    parser.add_argument("--out-dir", type=Path, default=Path("paper_figures"))
    args = parser.parse_args(argv)

    payload = json.loads(args.data.read_text(encoding="utf-8"))
    all_entries = [e for e in payload["entries"] if e["meta"]["track"] == args.track]

    for i, rdir in enumerate(args.add_run):
        lbl = args.add_label[i] if i < len(args.add_label) else rdir.name
        m_ov = args.add_mode[i] if i < len(args.add_mode) else args.mode
        all_entries.append(load_user_run(rdir, lbl, args.track, m_ov))

    slice_entries = [e for e in all_entries if canonical_obs(e["meta"]["mode"]) == args.mode]
    if not all_entries:
        raise SystemExit(f"No entries found for track={args.track!r} in {args.data}")

    preset = STYLE_PRESETS[args.style]
    plt.rcParams.update(preset["rc"])
    width_in = float(preset["widths"][args.layout])
    figs = {"pareto", "failure_buckets", "categories", "modality_gap", "timing"} if "all" in args.figures else set(args.figures)
    prefix = f"{args.style}_{args.track}_{args.mode.replace('-', '_')}"

    written: list[Path] = []
    if "pareto" in figs:
        written.extend(plot_pareto(
            slice_entries, all_mode_entries=all_entries, style=args.style, width_in=width_in,
            track=args.track, mode=args.mode, metric=args.metric, compare_modes=args.compare_modes,
            out_stem=args.out_dir / f"{prefix}_pareto", formats=args.formats,
        ))
    if "failure_buckets" in figs:
        written.extend(plot_failure_buckets(
            slice_entries, style=args.style, width_in=width_in,
            track=args.track, mode=args.mode,
            out_stem=args.out_dir / f"{prefix}_failure_buckets", formats=args.formats,
        ))
    if "categories" in figs:
        written.extend(plot_categories(
            slice_entries, style=args.style, width_in=width_in,
            track=args.track, mode=args.mode,
            out_stem=args.out_dir / f"{prefix}_categories", formats=args.formats,
        ))
    if "modality_gap" in figs:
        written.extend(plot_modality_gap(
            all_entries, style=args.style, width_in=width_in,
            track=args.track, metric=args.metric,
            out_stem=args.out_dir / f"{args.style}_{args.track}_modality_gap", formats=args.formats,
        ))
    if "timing" in figs:
        written.extend(plot_timing(
            slice_entries, style=args.style, width_in=width_in,
            track=args.track, mode=args.mode,
            out_stem=args.out_dir / f"{prefix}_timing", formats=args.formats,
        ))
    if args.latex:
        args.out_dir.mkdir(parents=True, exist_ok=True)
        tex_path = args.out_dir / f"{prefix}_table.tex"
        tex_path.write_text(
            build_latex_table(slice_entries, track=args.track, mode=args.mode, style=args.style),
            encoding="utf-8",
        )
        written.append(tex_path)

    for p in written:
        print(f"[OK] {p}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
