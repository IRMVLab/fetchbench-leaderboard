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
