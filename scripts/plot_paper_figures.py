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
import matplotlib.colors as mcolors
import matplotlib.pyplot as plt
from matplotlib.patches import Patch
from matplotlib.ticker import FixedFormatter, FixedLocator
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DATA = ROOT / "site" / "data" / "leaderboard.json"

# Editorial ink & chrome tokens (charcoal ink + soft slate chrome, never pure #000)
INK_DARK = "#243038"
INK_MUTED = "#4B5964"
INK_SUBTLE = "#6B7885"
SPINE_COLOR = "#9EABB6"
GRID_COLOR = "#EDF1F4"
FRONTIER_COLOR = "#2F5E57"
GPU_FRONTIER_COLOR = "#9B6450"
DOMINATED_COLOR = "#A5B2BD"
USER_COLOR = "#943E4C"

MODES = ("exact-mesh", "full-pc", "partial-pc", "closed-loop-rgb", "closed-loop-rgbd", "gui-basic", "gui-vamp")
OPEN_LOOP_MODES = ("exact-mesh", "full-pc", "partial-pc")
MODE_LABELS = {
    "exact-mesh": "Exact-Mesh",
    "full-pc": "Full-PC",
    "partial-pc": "Partial-PC",
    "closed-loop-rgb": "Closed-Loop RGB",
    "closed-loop-rgbd": "Closed-Loop RGB-D",
    "gui-basic": "E1 · Basic GUI",
    "gui-vamp": "E2 · VAMP GUI",
}
TRACK_LABELS = {
    "joint_grasp_motion": "Joint Grasp-Motion (Track C)",
    "motion_planning": "Motion Planning (Track A)",
    "grasp_planning": "Grasp Planning (Track B)",
    "closed_loop_vla": "Closed-Loop VLA (Track C2)",
    "agentic_rua": "Agentic Robots / RUA (Track D)",
    "computer_use": "Computer-Use Agents (Track E)",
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
# Semantically grouped 7-bucket progression in low-chroma Nature/Morandi mineral tones (S <= 34%):
# Success -> Physical slip -> Collisions (Approach + Retrieval) -> Plan failures (Approach + Retrieval) -> Invalid start
BUCKETS = (
    ("success", "Success (StrictCF)", "#4A7865"),
    ("physical_grasp_slip", "Physical slip", "#C9B38C"),
    ("approach_collision", "Approach col.", "#CFA3A0"),
    ("retrieval_collision", "Retrieval col.", "#A66265"),
    ("approach_plan_fail", "Approach fail", "#B6C3D0"),
    ("retrieval_plan_fail", "Retrieval fail", "#6D829B"),
    ("start_invalid", "Invalid start", "#E2E6EA"),
)
LIGHT_BUCKETS = {"physical_grasp_slip", "approach_collision", "approach_plan_fail", "start_invalid"}
TIMING_PHASES = (
    ("build", "Scene build", "#578073"),
    ("ik", "Online IK", "#C7B084"),
    ("plan", "Motion plan", "#4E6B87"),
)

# Serene low-chroma mineral editorial palette (S ~ 20-34%, colorblind-safe & grayscale-distinct)
METHOD_PALETTE_IEEE = ["#4A6680", "#46736C", "#B07B66", "#7B6D86", "#B69C6E", "#6F8EA3", "#778A74"]
METHOD_PALETTE_AI = ["#4A6680", "#46736C", "#B07B66", "#7B6D86", "#B69C6E", "#6F8EA3", "#778A74"]
# Coherent low-chroma modality ramp: privileged GT (deep slate-teal) -> complete PC (mist steel) -> occluded (warm clay-sand)
MODE_STYLE = {
    "exact-mesh": ("#315A5C", "o"),
    "full-pc": ("#6E8FA2", "s"),
    "partial-pc": ("#B88B72", "^"),
    "closed-loop-rgb": ("#8A6D8B", "D"),
    "closed-loop-rgbd": ("#5B7B6B", "P"),
    "gui-basic": ("#405390", "X"),
    "gui-vamp": ("#217665", "v"),
}

STYLE_PRESETS: dict[str, dict[str, Any]] = {
    "ieee": {
        "name": "IEEE (ICRA / IROS / RA-L / T-RO)",
        "widths": {"single": 3.50, "double": 7.16, "wide": 7.16},
        "rc": {
            "font.family": "serif",
            "font.serif": ["Times New Roman", "Nimbus Roman", "Liberation Serif", "DejaVu Serif"],
            "mathtext.fontset": "stix",
            "text.color": INK_DARK,
            "axes.labelcolor": INK_MUTED,
            "axes.edgecolor": SPINE_COLOR,
            "xtick.color": INK_SUBTLE,
            "ytick.color": INK_DARK,
            "font.size": 8.0,
            "axes.titlesize": 8.6,
            "axes.labelsize": 8.0,
            "xtick.labelsize": 7.4,
            "ytick.labelsize": 7.4,
            "legend.fontsize": 7.1,
            "axes.linewidth": 0.65,
            "grid.linewidth": 0.50,
            "grid.alpha": 1.0,
            "grid.color": GRID_COLOR,
            "lines.linewidth": 1.35,
            "xtick.major.width": 0.6,
            "ytick.major.width": 0.6,
            "xtick.major.size": 3.0,
            "ytick.major.size": 3.0,
            "xtick.direction": "out",
            "ytick.direction": "out",
            "pdf.fonttype": 42,
            "ps.fonttype": 42,
            "savefig.bbox": "tight",
            "savefig.pad_inches": 0.04,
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
            "text.color": INK_DARK,
            "axes.labelcolor": INK_MUTED,
            "axes.edgecolor": SPINE_COLOR,
            "xtick.color": INK_SUBTLE,
            "ytick.color": INK_DARK,
            "font.size": 8.6,
            "axes.titlesize": 9.4,
            "axes.labelsize": 8.4,
            "xtick.labelsize": 7.8,
            "ytick.labelsize": 7.8,
            "legend.fontsize": 7.5,
            "axes.linewidth": 0.72,
            "grid.linewidth": 0.55,
            "grid.alpha": 1.0,
            "grid.color": GRID_COLOR,
            "lines.linewidth": 1.45,
            "xtick.major.width": 0.65,
            "ytick.major.width": 0.65,
            "xtick.major.size": 3.2,
            "ytick.major.size": 3.2,
            "xtick.direction": "out",
            "ytick.direction": "out",
            "pdf.fonttype": 42,
            "ps.fonttype": 42,
            "savefig.bbox": "tight",
            "savefig.pad_inches": 0.05,
        },
        "palette": METHOD_PALETTE_AI,
    },
}


def canonical_obs(mode: str) -> str:
    m = str(mode or "").strip().lower()
    if m in ("gui-basic", "gui-vamp"):
        return m
    if m in ("closed-loop-rgb", "closed_loop_rgb"):
        return "closed-loop-rgb"
    if m in ("closed-loop-rgbd", "closed_loop_rgbd"):
        return "closed-loop-rgbd"
    if m in ("exact-mesh", "mesh") or m.endswith("-mesh"):
        return "exact-mesh"
    if m in ("full-pc", "full_pc") or m.endswith("-full-pc"):
        return "full-pc"
    return "partial-pc"


def compute_of(entry: dict[str, Any]) -> str:
    meta = entry.get("meta", {})
    dev = meta.get("compute_device")
    if dev in ("cpu", "gpu"):
        return str(dev)
    gpu = str((meta.get("hardware") or {}).get("gpu", "")).strip().lower()
    return "cpu" if (not gpu or gpu.startswith(("none", "cpu", "n/a", "unknown"))) else "gpu"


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
        .replace("curobo_v2_fast (61-sph FR3)", "cuRobo-v2 (61-sph)")
        .replace("curobo_v2_fast (61-sph default)", "cuRobo-v2 (61-sph)")
        .replace("GraspGen + curobo_v2_fast (1451-sph)", "GraspGen + cuRobo-v2")
        .replace("EdgeGraspNet + curobo_v2_fast (1451-sph)", "EdgeGraspNet + cuRobo-v2")
        .replace("Neural MP (TTO + In-Hand)", "Neural MP")
    )


def assign_color(entry: dict[str, Any], palette: list[str], idx: int) -> str:
    if entry.get("_is_user"):
        return USER_COLOR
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


def style_axes(ax: plt.Axes, *, hide_left: bool = False) -> None:
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    if hide_left:
        ax.spines["left"].set_visible(False)
    for sp in ("bottom", "left"):
        if ax.spines[sp].get_visible():
            ax.spines[sp].set_color(SPINE_COLOR)
    ax.set_axisbelow(True)


def set_clean_title(ax: plt.Axes, title: str, *, show_title: bool, pad: float = 8.0) -> None:
    if show_title and title:
        ax.set_title(title, loc="left", pad=pad, fontweight="semibold", color=INK_DARK)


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
    label_mode: str = "smart",
    show_title: bool = True,
    out_stem: Path,
    formats: list[str],
) -> list[Path]:
    preset = STYLE_PRESETS[style]
    palette = preset["palette"]
    use_multi = compare_modes or (len(entries) <= 1 and len(all_mode_entries) > len(entries))
    pool = all_mode_entries if use_multi else entries

    pts = []
    has_mixed_compute = len({compute_of(e) for e in pool}) > 1
    for idx, e in enumerate(pool):
        tm = e["summary"].get("timing_breakdown_ms") or {}
        wall_ms = tm.get("total_wall_med_ms")
        m_obj = e["summary"]["metrics"].get(metric)
        if not wall_ms or wall_ms <= 0 or m_obj is None:
            continue
        obs = canonical_obs(e["meta"]["mode"])
        dev = compute_of(e)
        color = MODE_STYLE[obs][0] if use_multi else assign_color(e, palette, idx)
        if e.get("_is_user"):
            marker = "*"
        elif use_multi:
            marker = MODE_STYLE[obs][1]
        else:
            marker = "s" if (has_mixed_compute and dev == "cpu") else "o"
        pts.append({
            "entry": e,
            "name": short_method_name(e["meta"]["method_name"]),
            "obs": obs,
            "dev": dev,
            "sec": float(wall_ms) / 1000.0,
            "pct": float(m_obj["pct"]),
            "color": color,
            "marker": marker,
            "is_user": bool(e.get("_is_user")),
        })
    if not pts:
        return []

    pts.sort(key=lambda d: (d["sec"], -d["pct"]))
    height_in = max(2.20, width_in * (0.64 if width_in < 4.5 else 0.43))
    fig, ax = plt.subplots(figsize=(width_in, height_in))
    style_axes(ax)
    ax.set_xscale("log")
    ax.grid(True, which="major", axis="both", linestyle="-", color=GRID_COLOR, linewidth=0.55)

    # Clean log X-axis limits & ticks in seconds
    min_s = min(d["sec"] for d in pts)
    max_s = max(d["sec"] for d in pts)
    log_lo = math.log10(min_s) - (0.26 if abs(math.log10(max_s) - math.log10(min_s)) < 0.1 else 0.16)
    log_hi = math.log10(max_s) + (0.38 if width_in < 4.5 else 0.26)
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

    # Frontier envelope or cross-modality degradation paths
    def _calc_frontier(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
        out: list[dict[str, Any]] = []
        best_v = -1.0
        for item in items:
            if item["pct"] > best_v:
                best_v = item["pct"]
                out.append(item)
        return out

    def _draw_frontier(fr: list[dict[str, Any]], color: str, label: str, *, fill: bool) -> None:
        if len(fr) <= 1:
            return
        fx = [f["sec"] for f in fr]
        fy = [f["pct"] for f in fr]
        if fill and (len(fr) >= 3 or (math.log10(fx[-1]) - math.log10(fx[0]) >= 0.25)):
            ax.fill_between(fx, [y_lo] * len(fx), fy, color=color, alpha=0.045, linewidth=0, zorder=1)
        ax.plot(
            fx, fy,
            linestyle="-", color=color, linewidth=1.45, alpha=0.86,
            solid_capstyle="round", solid_joinstyle="round",
            label=label, zorder=3,
        )

    frontier: list[dict[str, Any]] = []
    cpu_frontier: list[dict[str, Any]] = []
    gpu_frontier: list[dict[str, Any]] = []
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
                linestyle="-", color="#CBD5E1",
                linewidth=0.85 if len(by_method) > 5 else 1.15,
                alpha=0.55 if len(by_method) > 5 else 0.85, zorder=2,
            )
    elif has_mixed_compute:
        cpu_frontier = _calc_frontier([d for d in pts if d["dev"] == "cpu"])
        gpu_frontier = _calc_frontier([d for d in pts if d["dev"] == "gpu"])
        frontier = cpu_frontier + gpu_frontier
        _draw_frontier(cpu_frontier, FRONTIER_COLOR, "CPU frontier", fill=True)
        _draw_frontier(gpu_frontier, GPU_FRONTIER_COLOR, "GPU frontier", fill=False)
    else:
        frontier = _calc_frontier(pts)
        _draw_frontier(frontier, FRONTIER_COLOR, "Pareto frontier", fill=True)

    frontier_ids = {id(f) for f in frontier}
    dense_single = (not use_multi) and len(pts) > 6

    # Visual hierarchy: when dense (>6), quiet muted slate for dominated points so frontier(s) & user pop cleanly
    seen_legend: set[str] = set()
    has_dom = False
    draw_pts = sorted(pts, key=lambda d: (id(d) in frontier_ids or d["is_user"]))
    for d in draw_pts:
        is_fr = id(d) in frontier_ids
        is_dom = dense_single and (not is_fr) and (not d["is_user"])
        if is_dom:
            has_dom = True
        lbl = MODE_LABELS[d["obs"]] if use_multi else None
        if lbl in seen_legend:
            lbl = None
        elif lbl:
            seen_legend.add(lbl)
        base_ms = 46 if width_in >= 5.0 else 36
        ms = 120 if d["is_user"] else (base_ms * 0.56 if is_dom else base_ms)
        fr_color = GPU_FRONTIER_COLOR if (has_mixed_compute and d["dev"] == "gpu") else FRONTIER_COLOR
        dot_color = USER_COLOR if d["is_user"] else (
            DOMINATED_COLOR if is_dom else (fr_color if dense_single else d["color"])
        )
        if (is_fr and dense_single) or d["is_user"]:
            ax.scatter(
                [d["sec"]], [d["pct"]],
                s=ms * 2.4, c=dot_color, marker=d["marker"], alpha=0.14, linewidths=0, zorder=4,
            )
        ax.scatter(
            [d["sec"]], [d["pct"]],
            s=ms, c=dot_color, marker=d["marker"],
            alpha=0.70 if is_dom else 0.96,
            edgecolors="white", linewidths=0.7 if is_dom else 1.05,
            zorder=3 if is_dom else (6 if d["is_user"] else 5), label=lbl,
        )
    if (not use_multi) and has_mixed_compute:
        if len(cpu_frontier) <= 1:
            ax.scatter([], [], s=32, c=FRONTIER_COLOR, marker="s", edgecolors="white", linewidths=0.7, label="CPU frontier")
        if len(gpu_frontier) <= 1:
            ax.scatter([], [], s=32, c=GPU_FRONTIER_COLOR, marker="o", edgecolors="white", linewidths=0.7, label="GPU frontier")
        if has_dom:
            ax.scatter([], [], s=24, c=DOMINATED_COLOR, alpha=0.72, edgecolors="white", linewidths=0.6, label="Other methods")
        ax.scatter([], [], s=22, c=INK_MUTED, marker="s", edgecolors="white", linewidths=0.5, label="CPU-only")
        ax.scatter([], [], s=22, c=INK_MUTED, marker="o", edgecolors="white", linewidths=0.5, label="GPU")
    elif has_dom:
        ax.scatter([], [], s=24, c=DOMINATED_COLOR, alpha=0.72, edgecolors="white", linewidths=0.6, label="Other methods")

    # Measure exact axes geometry in points so collision boxes match rendered glyphs accurately
    fig.canvas.draw()
    ax_bb = ax.get_window_extent()
    ax_w_pt = max(120.0, float(ax_bb.width) * 72.0 / float(fig.dpi))
    ax_h_pt = max(85.0, float(ax_bb.height) * 72.0 / float(fig.dpi))
    dot_rx = 7.5 / ax_w_pt
    dot_ry = 7.5 / ax_h_pt

    # Reserve upper-right legend region & upper-left cue region so point annotations never collide
    leg_x0 = 0.68 if width_in < 4.5 else 0.77
    placed: list[tuple[float, float, float, float]] = [
        (0.0, 0.87, 0.36, 1.0),
        (leg_x0, 0.80, 1.0, 1.0),
    ]
    for d in pts:
        nx = (math.log10(d["sec"]) - log_lo) / (log_hi - log_lo)
        ny = (d["pct"] - y_lo) / (y_hi - y_lo)
        placed.append((nx - dot_rx, ny - dot_ry, nx + dot_rx, ny + dot_ry))

    def _overlaps(a: tuple[float, float, float, float], b: tuple[float, float, float, float]) -> bool:
        return not (a[2] < b[0] or a[0] > b[2] or a[3] < b[1] or a[1] > b[3])

    def _priority(item: dict[str, Any]) -> tuple[int, float, float]:
        if item["is_user"]:
            p = 0
        elif (not use_multi) and id(item) in frontier_ids:
            p = 1
        else:
            p = 2
        return (p, -item["pct"], item["sec"])

    max_smart_labels = 6 if width_in < 4.5 else 10
    placed_labels = 0
    fontsize = 6.4 if width_in < 4.5 else 7.2
    top_pt = max(pts, key=lambda x: (x["pct"], -x["sec"]))
    fast_pt = min(pts, key=lambda x: (x["sec"], -x["pct"]))
    cand_pts = [
        (9, 0, "left", "center"),
        (-9, 0, "right", "center"),
        (8, 7, "left", "bottom"),
        (8, -8, "left", "top"),
        (0, 10, "center", "bottom"),
        (0, -11, "center", "top"),
        (-8, 7, "right", "bottom"),
        (-8, -8, "right", "top"),
        (-4, 14, "left", "bottom"),
        (-4, -15, "left", "top"),
        (4, 14, "right", "bottom"),
        (4, -15, "right", "top"),
        (16, 16, "left", "bottom"),
        (16, -18, "left", "top"),
        (-16, 16, "right", "bottom"),
        (-16, -18, "right", "top"),
        (0, 24, "center", "bottom"),
        (0, -26, "center", "top"),
        (-4, 28, "left", "bottom"),
        (-4, -30, "left", "top"),
        (26, 24, "left", "bottom"),
        (26, -26, "left", "top"),
        (-26, 24, "right", "bottom"),
        (-26, -26, "right", "top"),
        (0, 40, "center", "bottom"),
        (0, -42, "center", "top"),
    ]
    for d in sorted(pts, key=_priority):
        is_key = d["is_user"] or (d is top_pt) or (d is fast_pt)
        is_must = (label_mode == "all") or len(pts) <= 6 or is_key
        if (not is_must) and placed_labels >= max_smart_labels:
            continue
        nx = (math.log10(d["sec"]) - log_lo) / (log_hi - log_lo)
        ny = (d["pct"] - y_lo) / (y_hi - y_lo)
        tag = f"{d['name']} [{MODE_LABELS[d['obs']]}]" if (use_multi and len({p['name'] for p in pts}) > 1) else (
            MODE_LABELS[d["obs"]] if use_multi else d["name"]
        )
        sub_txt = f"{d['pct']:.1f}% · {fmt_sec(d['sec']*1000)} s"
        text = f"{tag}\n{sub_txt}"
        max_chars = max(len(tag), len(sub_txt))
        est_w = (max_chars * fontsize * 0.62 + 8.0) / ax_w_pt
        est_h = (fontsize * 2.75 + 5.0) / ax_h_pt

        def _cand_rect(dx_pt: float, dy_pt: float, ha: str, va: str) -> tuple[float, float, float, float]:
            cx = nx + dx_pt / ax_w_pt
            cy = ny + dy_pt / ax_h_pt
            rx1 = cx if ha == "left" else (cx - est_w if ha == "right" else cx - est_w / 2.0)
            ry1 = cy if va == "bottom" else (cy - est_h if va == "top" else cy - est_h / 2.0)
            return (rx1, ry1, rx1 + est_w, ry1 + est_h)

        chosen = cand_pts[0]
        chosen_rect = _cand_rect(*chosen)
        found = False
        pad_x = 3.0 / ax_w_pt
        pad_y = 2.5 / ax_h_pt
        for cand in cand_pts:
            rect = _cand_rect(*cand)
            if 0.01 <= rect[0] and rect[2] <= 0.99 and 0.02 <= rect[1] and rect[3] <= 0.97:
                if not any(_overlaps(rect, p) for p in placed):
                    chosen = cand
                    chosen_rect = rect
                    found = True
                    break
        if not found:
            if not is_must:
                continue
            def _pen(cand: tuple[float, float, str, str]) -> float:
                r = _cand_rect(*cand)
                oob = max(0.0, 0.01 - r[0]) + max(0.0, r[2] - 0.99) + max(0.0, 0.02 - r[1]) + max(0.0, r[3] - 0.97)
                ov = sum(
                    max(0.0, min(r[2], p[2]) - max(r[0], p[0])) * max(0.0, min(r[3], p[3]) - max(r[1], p[1]))
                    for p in placed
                )
                return oob * 10.0 + ov * 8.0 + math.hypot(cand[0], cand[1]) * 1e-4
            chosen = min(cand_pts, key=_pen)
            chosen_rect = _cand_rect(*chosen)
        placed.append((chosen_rect[0] - pad_x, chosen_rect[1] - pad_y, chosen_rect[2] + pad_x, chosen_rect[3] + pad_y))
        placed_labels += 1
        need_leader = math.hypot(chosen[0], chosen[1]) > 15
        ax.annotate(
            text,
            xy=(d["sec"], d["pct"]),
            xytext=(chosen[0], chosen[1]),
            textcoords="offset points",
            ha=chosen[2],
            va=chosen[3],
            fontsize=fontsize,
            fontweight="semibold" if (d["is_user"] or (dense_single and id(d) in frontier_ids)) else "normal",
            color=USER_COLOR if d["is_user"] else INK_DARK,
            arrowprops=dict(arrowstyle="-", color="#CBD5E1", lw=0.65, shrinkA=2, shrinkB=4) if need_leader else None,
            bbox=dict(boxstyle="round,pad=0.14", facecolor="white", edgecolor="none", alpha=0.88),
            zorder=7,
        )

    ax.text(
        0.022, 0.945, "↖ Higher success · faster",
        transform=ax.transAxes, ha="left", va="top",
        fontsize=6.5 if width_in < 4.5 else 7.3,
        fontweight="semibold", color=FRONTIER_COLOR,
    )
    ax.set_xlabel("Median Planning Wall Time (s, log scale)")
    ax.set_ylabel(METRIC_LABELS.get(metric, metric))
    subtitle = "All Observation Inputs" if use_multi else MODE_LABELS[mode]
    set_clean_title(ax, f"{TRACK_LABELS[track]} · {subtitle}", show_title=show_title, pad=8)
    if use_multi or len(pts) > 1:
        handles, labels = ax.get_legend_handles_labels()
        if handles:
            ax.legend(frameon=False, loc="upper right", handlelength=1.6, borderaxespad=0.5)
    fig.tight_layout()
    return save_figure(fig, out_stem, formats)


def plot_failure_buckets(
    entries: list[dict[str, Any]],
    *,
    style: str,
    width_in: float,
    track: str,
    mode: str,
    show_title: bool = True,
    out_stem: Path,
    formats: list[str],
) -> list[Path]:
    valid = [e for e in sort_entries(entries) if e["summary"].get("failure_buckets")]
    if not valid:
        return []

    n_rows = len(valid)
    height_in = max(2.05, 1.15 + 0.42 * n_rows)
    fig, ax = plt.subplots(figsize=(width_in, height_in))
    style_axes(ax)
    ax.grid(True, axis="x", linestyle="-", color=GRID_COLOR, linewidth=0.55)

    y_pos = np.arange(n_rows)[::-1]
    labels = [short_method_name(e["meta"]["method_name"]) for e in valid]
    left = np.zeros(n_rows, dtype=np.float64)

    for b_key, b_label, b_color in BUCKETS:
        vals = np.array([
            100.0 * float(e["summary"]["failure_buckets"].get(b_key, 0)) / max(float(e["summary"].get("n", 52)), 1.0)
            for e in valid
        ])
        ax.barh(y_pos, vals, left=left, height=0.52, color=b_color, edgecolor="white", linewidth=0.8, label=b_label)
        txt_col = INK_DARK if b_key in LIGHT_BUCKETS else "white"
        for i, v in enumerate(vals):
            if v >= (10.5 if width_in < 4.5 else 7.5):
                ax.text(
                    left[i] + v / 2.0, y_pos[i], f"{v:.0f}%",
                    ha="center", va="center", color=txt_col,
                    fontsize=6.3 if width_in < 4.5 else 6.9, fontweight="semibold",
                )
        left += vals

    ax.set_yticks(y_pos)
    ax.set_yticklabels(labels, color=INK_DARK)
    ax.tick_params(axis="y", length=0, pad=5)
    ax.set_xlim(0, 100)
    ax.set_xlabel("Share of 52 Fixed Tasks (%)")
    set_clean_title(ax, f"Failure Attribution · {MODE_LABELS[mode]}", show_title=show_title, pad=8)
    # Place frameless legend cleanly below the x-axis so title and legend can NEVER collide
    ax.legend(
        loc="upper center", bbox_to_anchor=(0.5, -0.25 if width_in >= 4.8 else -0.29),
        ncol=4 if width_in >= 4.8 else 2,
        frameon=False, handlelength=1.0, handleheight=0.8, columnspacing=1.1,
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
    show_title: bool = True,
    out_stem: Path,
    formats: list[str],
) -> list[Path]:
    valid = [e for e in sort_entries(entries) if e["summary"].get("categories")]
    if not valid:
        return []
    palette = STYLE_PRESETS[style]["palette"]
    n_m = len(valid)
    x = np.arange(len(CATEGORIES))
    bar_w = min(0.22, 0.74 / max(n_m, 1))
    height_in = max(2.25, width_in * (0.60 if width_in < 4.5 else 0.40))
    fig, ax = plt.subplots(figsize=(width_in, height_in))
    style_axes(ax)
    ax.grid(True, axis="y", linestyle="-", color=GRID_COLOR, linewidth=0.55)

    max_top = 0.0
    for idx, e in enumerate(valid):
        col = assign_color(e, palette, idx)
        offset = (idx - (n_m - 1) / 2.0) * bar_w
        cats = e["summary"]["categories"]
        off_vals = [float(cats[cid]["official"]["pct"]) for cid, _ in CATEGORIES]
        scf_vals = [float(cats[cid]["strict_cf"]["pct"]) for cid, _ in CATEGORIES]
        max_top = max(max_top, max(off_vals, default=0.0), max(scf_vals, default=0.0))
        # Soft tinted upper bar = Fetch (z&x) collision-tainted ceiling; solid base = StrictCF zero-collision
        ax.bar(
            x + offset, off_vals, width=bar_w * 0.86,
            facecolor=mcolors.to_rgba(col, 0.18),
            edgecolor=mcolors.to_rgba(col, 0.72),
            linewidth=0.75, zorder=2,
        )
        ax.bar(
            x + offset, scf_vals, width=bar_w * 0.86,
            color=col, edgecolor="white", linewidth=0.55, alpha=0.95,
            label=short_method_name(e["meta"]["method_name"]), zorder=3,
        )

    ax.set_xticks(x)
    ax.set_xticklabels([lbl for _, lbl in CATEGORIES], color=INK_DARK)
    y_top = min(105.0, max(50.0, math.ceil((max_top + 16.0) / 10.0) * 10.0))
    ax.set_ylim(0, y_top)
    ax.set_ylabel("Success Rate (%)")
    set_clean_title(ax, f"Geometry Breakdown · {MODE_LABELS[mode]}", show_title=show_title, pad=8)

    # Subtle key inside top-right explaining nested fill without cluttering the title
    ax.text(
        0.99, 0.96, "Solid: StrictCF  ·  Tinted: Fetch (z&x)",
        transform=ax.transAxes, ha="right", va="top",
        fontsize=6.3 if width_in < 4.5 else 7.0, color=INK_SUBTLE,
    )
    ax.legend(
        loc="upper center", bbox_to_anchor=(0.5, -0.21 if width_in >= 4.8 else -0.25),
        ncol=min(n_m, 4 if width_in >= 5.2 else 2),
        frameon=False, handlelength=1.1, columnspacing=1.1,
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
    show_title: bool = True,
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
    height_in = max(2.20, width_in * (0.58 if width_in < 4.5 else 0.40))
    fig, ax = plt.subplots(figsize=(width_in, height_in))
    style_axes(ax)
    ax.grid(True, axis="y", linestyle="-", color=GRID_COLOR, linewidth=0.55)

    max_v = 0.0
    for mi, obs in enumerate(MODES):
        vals = [by_method[m].get(obs, 0.0) for m in methods]
        max_v = max(max_v, max(vals, default=0.0))
        offset = (mi - 1.0) * bar_w
        bars = ax.bar(
            x + offset, vals, width=bar_w * 0.85,
            color=MODE_STYLE[obs][0], edgecolor="white", linewidth=0.5, alpha=0.95,
            label=MODE_LABELS[obs], zorder=3,
        )
        for rect, v in zip(bars, vals):
            if v > 0:
                ax.text(
                    rect.get_x() + rect.get_width() / 2.0, v + 0.9, f"{v:.1f}%",
                    ha="center", va="bottom",
                    fontsize=6.0 if width_in < 4.5 else 6.8,
                    color=INK_MUTED,
                )

    ax.set_xticks(x)
    ax.set_xticklabels(methods, rotation=10 if len(methods) > 3 and width_in < 5.0 else 0, color=INK_DARK)
    ax.set_ylim(0, min(100.0, max(25.0, math.ceil((max_v + 12.0) / 10.0) * 10.0)))
    ax.set_ylabel(METRIC_LABELS.get(metric, metric))
    set_clean_title(ax, f"Observation Modality Gap · {TRACK_LABELS[track]}", show_title=show_title, pad=8)
    ax.legend(frameon=False, ncol=3, loc="upper right", handlelength=1.1, columnspacing=1.2)
    fig.tight_layout()
    return save_figure(fig, out_stem, formats)


def plot_timing(
    entries: list[dict[str, Any]],
    *,
    style: str,
    width_in: float,
    track: str,
    mode: str,
    show_title: bool = True,
    out_stem: Path,
    formats: list[str],
) -> list[Path]:
    """Twin-panel latency figure: 100% phase composition + log-scale mean/median wall-clock lollipop."""
    valid = [e for e in sort_entries(entries) if (e["summary"].get("timing_breakdown_ms") or {}).get("total_wall_med_ms")]
    if not valid:
        return []
    n_rows = len(valid)
    y_pos = np.arange(n_rows)[::-1]
    mixed_compute = len({compute_of(e) for e in valid}) > 1
    labels = [
        f"{short_method_name(e['meta']['method_name'])} [{compute_of(e).upper()}]"
        if mixed_compute else short_method_name(e["meta"]["method_name"])
        for e in valid
    ]
    has_totals = all(isinstance(e.get("phase_totals_ms"), dict) for e in valid)

    phase_secs: dict[str, np.ndarray] = {}
    for p_key, _, _ in TIMING_PHASES:
        if has_totals:
            phase_secs[p_key] = np.array([
                float(e["phase_totals_ms"].get(p_key, 0.0)) / max(float(e["summary"].get("n", 52)), 1.0) / 1000.0
                for e in valid
            ])
        else:
            phase_secs[p_key] = np.array([
                float(e["summary"]["timing_breakdown_ms"].get(f"{p_key}_med_ms", 0.0)) / 1000.0
                for e in valid
            ])
    mean_s = sum(phase_secs.values())
    med_s = np.array([float(e["summary"]["timing_breakdown_ms"]["total_wall_med_ms"]) / 1000.0 for e in valid])
    denom_s = np.maximum(mean_s, 1e-9)

    height_in = max(2.05, 1.15 + 0.42 * n_rows)

    if width_in < 4.8:
        # Compact single-column layout: 100% phase share bar + crisp right-aligned mean (med) column
        fig, ax = plt.subplots(figsize=(width_in, height_in))
        style_axes(ax)
        ax.grid(True, axis="x", linestyle="-", color=GRID_COLOR, linewidth=0.55)
        left = np.zeros(n_rows, dtype=np.float64)
        for p_key, p_label, p_color in TIMING_PHASES:
            pcts = 100.0 * phase_secs[p_key] / denom_s
            ax.barh(y_pos, pcts, left=left, height=0.52, color=p_color, edgecolor="white", linewidth=0.75, label=p_label)
            for i, v in enumerate(pcts):
                if v >= 16.0:
                    ax.text(
                        left[i] + v / 2.0, y_pos[i], f"{v:.0f}%",
                        ha="center", va="center", color="white", fontsize=6.1, fontweight="semibold",
                    )
            left += pcts
        for i in range(n_rows):
            txt = f"{fmt_sec(mean_s[i]*1000)}s ({fmt_sec(med_s[i]*1000)})" if has_totals else f"{fmt_sec(med_s[i]*1000)}s"
            ax.text(103.5, y_pos[i], txt, ha="left", va="center", fontsize=6.2, fontweight="semibold", color=INK_DARK)
        ax.set_yticks(y_pos)
        ax.set_yticklabels(labels, color=INK_DARK)
        ax.tick_params(axis="y", length=0, pad=4)
        ax.set_xlim(0, 148)
        ax.spines["bottom"].set_bounds(0, 100)
        ax.set_xticks([0, 25, 50, 75, 100])
        ax.set_xticklabels(["0%", "25%", "50%", "75%", "100%"])
        ax.set_xlabel("Phase Share (%) · Right: Mean (Med)")
        set_clean_title(ax, f"Timing Breakdown · {MODE_LABELS[mode]}", show_title=show_title, pad=8)
        ax.legend(
            loc="upper center", bbox_to_anchor=(0.45, -0.27),
            ncol=3, frameon=False, handlelength=1.0, columnspacing=0.9,
        )
        fig.tight_layout()
        return save_figure(fig, out_stem, formats)

    # Double-column / AI layout: twin panel (Left: 100% phase share; Right: log-scale mean & median lollipop)
    fig, (ax_sh, ax_tm) = plt.subplots(
        1, 2, figsize=(width_in, height_in), sharey=True,
        gridspec_kw={"width_ratios": [1.18, 1.0], "wspace": 0.10},
    )
    style_axes(ax_sh)
    style_axes(ax_tm)
    ax_sh.grid(True, axis="x", linestyle="-", color=GRID_COLOR, linewidth=0.55)
    ax_tm.grid(True, axis="x", linestyle="-", color=GRID_COLOR, linewidth=0.55)

    # Left panel: 100% normalized phase composition
    left = np.zeros(n_rows, dtype=np.float64)
    for p_key, p_label, p_color in TIMING_PHASES:
        pcts = 100.0 * phase_secs[p_key] / denom_s
        ax_sh.barh(y_pos, pcts, left=left, height=0.50, color=p_color, edgecolor="white", linewidth=0.8, label=p_label)
        for i, v in enumerate(pcts):
            if v >= 13.0:
                ax_sh.text(
                    left[i] + v / 2.0, y_pos[i], f"{v:.0f}%",
                    ha="center", va="center", color="white", fontsize=6.7, fontweight="semibold",
                )
        left += pcts

    ax_sh.set_yticks(y_pos)
    ax_sh.set_yticklabels(labels, color=INK_DARK)
    ax_sh.tick_params(axis="y", length=0, pad=5)
    ax_sh.set_xlim(0, 100)
    ax_sh.set_xticks([0, 25, 50, 75, 100])
    ax_sh.set_xticklabels(["0%", "25%", "50%", "75%", "100%"])
    ax_sh.set_xlabel("Phase Composition (%)")
    set_clean_title(ax_sh, f"Phase Share · {MODE_LABELS[mode]}", show_title=show_title, pad=8)
    ax_sh.legend(
        loc="upper center", bbox_to_anchor=(0.5, -0.25),
        ncol=3, frameon=False, handlelength=1.0, columnspacing=1.0,
    )

    # Right panel: log-scale mean + median horizontal lollipop (zero long-tail whitespace desert)
    ax_tm.set_xscale("log")
    all_t = np.concatenate([mean_s, med_s])
    min_t = max(0.05, float(np.min(all_t)))
    max_t = max(min_t * 2.0, float(np.max(all_t)))
    x_lo = 10 ** (math.floor(math.log10(min_t) * 2.0) / 2.0 - 0.12)
    x_lo = min(x_lo, min_t * 0.55)
    x_hi = max_t * (5.2 if has_totals else 2.8)
    ax_tm.set_xlim(x_lo, x_hi)

    for i in range(n_rows):
        hi_v = max(float(mean_s[i]), float(med_s[i])) if has_totals else float(med_s[i])
        ax_tm.hlines(y_pos[i], x_lo, hi_v, color="#CBD5E1", linewidth=2.0, zorder=2)
        if has_totals:
            ax_tm.scatter(
                [mean_s[i]], [y_pos[i]], s=38, color=FRONTIER_COLOR, edgecolors="white",
                linewidths=0.8, zorder=4, label="Mean" if i == 0 else None,
            )
            ax_tm.scatter(
                [med_s[i]], [y_pos[i]], s=24, color="#B07B66", marker="D", edgecolors="white",
                linewidths=0.6, zorder=5, label="Median" if i == 0 else None,
            )
            txt = f"{fmt_sec(mean_s[i]*1000)} s (med {fmt_sec(med_s[i]*1000)} s)"
        else:
            ax_tm.scatter(
                [med_s[i]], [y_pos[i]], s=38, color=FRONTIER_COLOR, edgecolors="white",
                linewidths=0.8, zorder=4, label="Median" if i == 0 else None,
            )
            txt = f"{fmt_sec(med_s[i]*1000)} s"
        ax_tm.text(
            hi_v * 1.18, y_pos[i], txt,
            ha="left", va="center", fontsize=6.8, fontweight="semibold", color=INK_DARK,
        )

    cand_t = [0.1, 0.2, 0.5, 1.0, 2.0, 5.0, 10.0, 20.0, 50.0]
    t_ticks = [tk for tk in cand_t if x_lo * 1.02 <= tk <= x_hi * 0.92]
    if len(t_ticks) > 5:
        t_ticks = [tk for tk in [0.1, 0.5, 1.0, 5.0, 10.0, 50.0] if x_lo * 1.02 <= tk <= x_hi * 0.92]
    if t_ticks:
        ax_tm.xaxis.set_major_locator(FixedLocator(t_ticks))
        ax_tm.xaxis.set_major_formatter(FixedFormatter([f"{tk:g} s" for tk in t_ticks]))
    ax_tm.minorticks_off()
    ax_tm.tick_params(axis="y", length=0)
    ax_tm.set_xlabel("Wall Time per Task (s, log scale)")
    set_clean_title(ax_tm, "Latency (Mean & Median)", show_title=show_title, pad=8)
    ax_tm.legend(
        loc="upper center", bbox_to_anchor=(0.5, -0.25),
        ncol=2, frameon=False, handlelength=1.0, columnspacing=1.1,
    )
    fig.subplots_adjust(bottom=0.26)
    return save_figure(fig, out_stem, formats)


def _tex_escape(text: str) -> str:
    return (
        str(text)
        .replace("\\", r"\textbackslash{}")
        .replace("_", r"\_")
        .replace("&", r"\&")
        .replace("%", r"\%")
        .replace("#", r"\#")
        .replace("π", r"$\pi$")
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
    mixed_compute = len({compute_of(e) for e in ordered}) > 1
    lines = [
        "% Generated by FetchBench++ scripts/plot_paper_figures.py (requires \\usepackage{booktabs})",
        rf"\begin{{{env}}}[t]",
        r"\centering",
        rf"\caption{{FetchBench++ v2.0 results on \textbf{{{_tex_escape(TRACK_LABELS[track])}}} under \textbf{{{MODE_LABELS[mode]}}} (52 fixed tasks, MuJoCo 35\,N, C++17 exact triangle-mesh audit). \textbf{{Bold}}: best; \underline{{underline}}: second best.}}",
        rf"\label{{tab:fetchbench_{track}_{mode.replace('-', '_')}}}",
        r"\resizebox{\linewidth}{!}{%",
        r"\begin{tabular}{lc ccccccc c}" if mixed_compute else r"\begin{tabular}{lccccccc c}",
        r"\toprule",
        (r" & & \multicolumn{3}{c}{Task Success (\% $\uparrow$)} & \multicolumn{2}{c}{Pure Plan (\% $\uparrow$)} & \multicolumn{2}{c}{GT Col. (\% $\downarrow$)} & \\"
         if mixed_compute else
         r" & \multicolumn{3}{c}{Task Success (\% $\uparrow$)} & \multicolumn{2}{c}{Pure Plan (\% $\uparrow$)} & \multicolumn{2}{c}{GT Col. (\% $\downarrow$)} & \\"),
        r"\cmidrule(lr){3-5}\cmidrule(lr){6-7}\cmidrule(lr){8-9}" if mixed_compute else r"\cmidrule(lr){2-4}\cmidrule(lr){5-6}\cmidrule(lr){7-8}",
        (r"Method & Dev. & Fetch ($z\&x$) & Orig. Proto ($z\&x\&e$) & StrictCF & App & Ret & App & Ret & Wall (s $\downarrow$) \\"
         if mixed_compute else
         r"Method & Fetch ($z\&x$) & Orig. Proto ($z\&x\&e$) & StrictCF & App & Ret & App & Ret & Wall (s $\downarrow$) \\"),
        r"\midrule",
    ]
    for e in ordered:
        name = _tex_escape(short_method_name(e["meta"]["method_name"]))
        if e.get("_is_user"):
            name = rf"\textbf{{{name}}}"
        dev_col = f" & {compute_of(e).upper()}" if mixed_compute else ""
        row_cells = [fmt_cell(e, k) for k, _ in cols]
        lines.append(f"{name}{dev_col} & " + " & ".join(row_cells) + r" \\")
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
    parser.add_argument(
        "--track",
        choices=tuple(TRACK_LABELS),
        default="motion_planning",
    )
    parser.add_argument("--mode", choices=MODES, default="partial-pc")
    parser.add_argument("--compute", choices=("all", "cpu", "gpu"), default="all",
                        help="Filter methods by compute class: all, cpu (CPU-only), or gpu")
    parser.add_argument("--metric", choices=tuple(METRIC_LABELS.keys()), default="strict_cf_success")
    parser.add_argument(
        "--figures", nargs="+",
        choices=("all", "pareto", "failure_buckets", "categories", "modality_gap", "timing"),
        default=["all"],
    )
    parser.add_argument("--compare-modes", action="store_true", help="Plot all 3 modalities together on Pareto figure")
    parser.add_argument("--label-mode", choices=("smart", "all"), default="smart", help="Pareto label density: smart (frontier + non-overlapping) or all")
    parser.add_argument("--no-title", action="store_true", help="Omit internal figure titles (for LaTeX \\caption{} use)")
    parser.add_argument("--add-run", type=Path, action="append", default=[], help="Overlay local run directory (repeatable)")
    parser.add_argument("--add-label", action="append", default=[], help="Display label for each --add-run")
    parser.add_argument("--add-mode", action="append", default=[], help="Optional mode override for each --add-run")
    parser.add_argument("--formats", nargs="+", choices=("pdf", "png", "svg", "eps"), default=["pdf", "png"])
    parser.add_argument("--latex", action="store_true", help="Also emit booktabs LaTeX table (.tex)")
    parser.add_argument("--out-dir", type=Path, default=Path("paper_figures"))
    args = parser.parse_args(argv)

    payload = json.loads(args.data.read_text(encoding="utf-8"))
    all_entries = [e for e in payload["entries"] if e["meta"]["track"] == args.track]
    if args.compute != "all":
        all_entries = [e for e in all_entries if compute_of(e) == args.compute]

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

    show_title = not args.no_title
    written: list[Path] = []
    if "pareto" in figs:
        written.extend(plot_pareto(
            slice_entries, all_mode_entries=all_entries, style=args.style, width_in=width_in,
            track=args.track, mode=args.mode, metric=args.metric, compare_modes=args.compare_modes,
            label_mode=args.label_mode, show_title=show_title,
            out_stem=args.out_dir / f"{prefix}_pareto", formats=args.formats,
        ))
    if "failure_buckets" in figs:
        written.extend(plot_failure_buckets(
            slice_entries, style=args.style, width_in=width_in,
            track=args.track, mode=args.mode, show_title=show_title,
            out_stem=args.out_dir / f"{prefix}_failure_buckets", formats=args.formats,
        ))
    if "categories" in figs:
        written.extend(plot_categories(
            slice_entries, style=args.style, width_in=width_in,
            track=args.track, mode=args.mode, show_title=show_title,
            out_stem=args.out_dir / f"{prefix}_categories", formats=args.formats,
        ))
    if "modality_gap" in figs:
        written.extend(plot_modality_gap(
            all_entries, style=args.style, width_in=width_in,
            track=args.track, metric=args.metric, show_title=show_title,
            out_stem=args.out_dir / f"{args.style}_{args.track}_modality_gap", formats=args.formats,
        ))
    if "timing" in figs:
        written.extend(plot_timing(
            slice_entries, style=args.style, width_in=width_in,
            track=args.track, mode=args.mode, show_title=show_title,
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
