"""Regression tests for publication-ready IEEE & AI-venue plotting and LaTeX export."""
from pathlib import Path
import pytest

ROOT = Path(__file__).resolve().parents[1]


def test_plot_paper_figures_ieee_and_ai(tmp_path):
    pytest.importorskip("matplotlib")
    import plot_paper_figures as ppf

    for style, layout, track in (
        ("ieee", "single", "motion_planning"),
        ("ai", "double", "joint_grasp_motion"),
    ):
        out = tmp_path / style
        rc = ppf.main([
            "--style", style,
            "--layout", layout,
            "--track", track,
            "--mode", "partial-pc",
            "--figures", "all",
            "--formats", "pdf", "png",
            "--latex",
            "--out-dir", str(out),
        ])
        assert rc == 0
        pdfs = list(out.glob("*.pdf"))
        pngs = list(out.glob("*.png"))
        texs = list(out.glob("*.tex"))
        assert len(pdfs) == 5
        assert len(pngs) == 5
        assert len(texs) == 1
        for pdf in pdfs:
            assert pdf.read_bytes().startswith(b"%PDF-")
        tex = texs[0].read_text(encoding="utf-8")
        assert r"\toprule" in tex
        assert "Orig. Proto" in tex
        assert "StrictCF" in tex
        assert "Wall (s" in tex
        if track == "motion_planning":
            assert "Dev." in tex and "CPU" in tex and "GPU" in tex

    # Compute-class filtering on Track A (--compute cpu / --compute gpu)
    for comp in ("cpu", "gpu"):
        out_c = tmp_path / f"trackA_{comp}"
        rc = ppf.main([
            "--style", "ieee",
            "--layout", "double",
            "--track", "motion_planning",
            "--mode", "partial-pc",
            "--compute", comp,
            "--figures", "pareto",
            "--formats", "png",
            "--latex",
            "--out-dir", str(out_c),
        ])
        assert rc == 0
        tex_c = (out_c / "ieee_motion_planning_partial_pc_table.tex").read_text(encoding="utf-8")
        assert "Dev." not in tex_c  # single compute class omits redundant Dev. column


def test_plot_paper_figures_add_user_run(tmp_path):
    pytest.importorskip("matplotlib")
    import plot_paper_figures as ppf

    sample_run = ROOT / "submissions/joint_grasp_motion/graspgen-curobo-v2-fast-1451-partial-pc"
    out = tmp_path / "overlay"
    rc = ppf.main([
        "--style", "ai",
        "--track", "joint_grasp_motion",
        "--mode", "partial-pc",
        "--figures", "pareto", "timing",
        "--add-run", str(sample_run),
        "--add-label", "Ours (MethodX)",
        "--formats", "pdf",
        "--latex",
        "--out-dir", str(out),
    ])
    assert rc == 0
    tex = (out / "ai_joint_grasp_motion_partial_pc_table.tex").read_text(encoding="utf-8")
    assert r"\textbf{Ours (MethodX)}" in tex


def test_plot_paper_figures_dense_smart_labels(tmp_path):
    pytest.importorskip("matplotlib")
    import json
    import plot_paper_figures as ppf

    base = json.loads((ROOT / "site/data/leaderboard.json").read_text(encoding="utf-8"))
    tmpl = next(e for e in base["entries"] if e["meta"]["track"] == "motion_planning")
    dense_entries = []
    specs = [
        ("FastPlanner-A", 180, 19.2), ("FastPlanner-B", 240, 21.2), ("RRT-Light", 310, 15.4),
        ("cuRobo-v2 (61-sph)", 420, 26.9), ("VAMP-Quick", 435, 25.0), ("MotionPolicy-S", 460, 23.1),
        ("DiffPlan-Base", 520, 25.0), ("DiffPlan-Fast", 550, 21.2), ("NeuralMP-v1", 610, 28.8),
        ("NeuralMP-v2", 640, 26.9), ("TrajOpt-GPU", 710, 30.8), ("cuRobo-v2 (1451-sph)", 780, 34.6),
        ("Hybrid-RRT", 950, 30.8), ("PRM-Star", 1400, 28.8), ("AIT-Star", 2100, 36.5),
        ("BIT-Star", 3600, 38.5), ("OMPL-RRTConnect", 7800, 42.3), ("OMPL-LBKPIECE", 14200, 34.6),
    ]
    for i, (name, wall_ms, pct) in enumerate(specs):
        item = json.loads(json.dumps(tmpl))
        item["meta"]["submission_id"] = f"syn-{i:02d}"
        item["meta"]["method_name"] = name
        item["meta"]["mode"] = "partial-pc"
        item["summary"]["metrics"]["strict_cf_success"]["pct"] = pct
        item["summary"]["timing_breakdown_ms"]["total_wall_med_ms"] = wall_ms
        dense_entries.append(item)

    data_path = tmp_path / "dense_leaderboard.json"
    data_path.write_text(json.dumps({"entries": dense_entries}), encoding="utf-8")

    for lmode in ("smart", "all"):
        out = tmp_path / f"dense_{lmode}"
        rc = ppf.main([
            "--data", str(data_path),
            "--style", "ieee",
            "--layout", "double",
            "--track", "motion_planning",
            "--mode", "partial-pc",
            "--figures", "pareto",
            "--label-mode", lmode,
            *(["--no-title"] if lmode == "all" else []),
            "--formats", "pdf", "png",
            "--out-dir", str(out),
        ])
        assert rc == 0
        assert (out / "ieee_motion_planning_partial_pc_pareto.pdf").is_file()
        assert (out / "ieee_motion_planning_partial_pc_pareto.png").is_file()
