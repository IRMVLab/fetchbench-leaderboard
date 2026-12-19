# FetchBench++ Public Leaderboard

**English** | [简体中文](README_CN.md)

[![arXiv](https://img.shields.io/badge/arXiv-2612.25782-B31B1B.svg)](https://arxiv.org/abs/2612.25782)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Live Leaderboard](https://img.shields.io/badge/Live_Leaderboard-IRMVLab_Pages-2F5E57.svg)](https://irmvlab.github.io/fetchbench-leaderboard/)
[![Protocol v2.1.0](https://img.shields.io/badge/Protocol-fetchbench--protocol%20v2.1.0-246744.svg)](https://github.com/IRMVLab/fetchbench-protocol)

A GitHub Pages leaderboard and evidence checker spanning **six manipulation paradigms** on the fixed **52-task** FetchBench evaluation suite — **Joint Grasp-Motion (Main Track C1)**, **Motion Planning (Track A)**, **Grasp Planning (Track B)**, **Closed-Loop VLA (Track C2)**, **Agentic Robots / RUA (Track D)**, and **[Computer-Use Agents (Track E)](protocols/track_e.md)** — accompanying **[Where Does Cluttered Manipulation Stand? A Six-Paradigm SOTA Audit on FetchBench++ (arXiv:2612.25782)](https://arxiv.org/abs/2612.25782)**, powered by **[fetchbench-protocol v2.1.0](https://github.com/IRMVLab/fetchbench-protocol)**, and grounded in [Han et al., CoRL 2024](https://proceedings.mlr.press/v270/han25a.html).

<p align="center">
  <img src="site/assets/showcase/showcase_4cat_strictcf.gif" alt="FetchBench++ StrictCF Zero-Collision Rollouts across On Table, In Drawer, On Shelf, and In Basket" width="88%">
  <br>
  <em>74 validated runs spanning all six paradigms (64 open-source RTX 4090 runs across Tracks A–D plus 10 paired Track E Computer-Use Agent runs). The clips show collision-free StrictCF rollouts across all four geometry categories.</em>
</p>

### Why FetchBench++?

Original FetchBench relied on deprecated Python 3.8 Isaac Gym (serial runs taking 15–40 min, occasional PhysX settling drops), lacked exact triangle-mesh collision auditing (allowing shelf-clipping "dirty successes"), and mixed GT Mesh IK checks into PointCloud mode. **FetchBench++ (`v2.0`)** fixes these bottlenecks so classical, GPU, neural, grasp, VLA, and agentic methods can be compared rapidly, cleanly, and reproducibly:

- **~99 s full 52-task evaluation**: 8-worker MuJoCo in `fetchbench-protocol v2.1.0` (with planner-pool concurrency) runs all 52 tasks in **`~99 s`** on a single RTX 4090, with **`< 1 s`** C++17 exact-mesh collision auditing against bundled SHA-256-locked **24-piece FR3 CoACD concave convex decompositions (`collision_coacd/*.obj`)**.
- **Zero settling drops & 52/52 primary denominator**: aligned 35 N MuJoCo gripper dynamics yield **0/52 settling drops** across all 74 runs (3,848 task rollouts, max target Δz ≤ `1.86 mm`).
- **Zero-collision `StrictCF` + six-track evaluation**: Track A fixes GT GA grasps (classical OMPL, SIMD VAMP, GPU cuRoboV2, neural Neural MP & MπNets); Track B locks open-source C++ OMPL `RRT-Connect` (`ompl_rrtconnect`, cap 200 grasps) to compare 8 public 6-DoF grasp generators spanning both Acronym/synthetic 3D (`EdgeGraspNet`, `VN-EdgeGraspNet`, `M2T2`, `Contact-GraspNet`, `GraspGen`) and GraspNet-1Billion tabletop SOTA (`RNGNet`, `EconomicGrasp`, `FineGrasp`); Track C1 evaluates modular joint pipelines; Track C2 evaluates zero-shot closed-loop RGB VLAs (`π0.5-DROID`, `π0-FAST-DROID`, and native Panda-Hand `π0.5-LIBERO`); Track D evaluates multi-turn RGB-D code-executing Robot-Use Agents (`Fast-RUA-4B/9B`, native IK vs. VAMP, `v2.1.0` CoACD); Track E evaluates screenshot-and-click Computer-Use Agents (`gpt-6.3-astra` & `DeepSeek-V4.1-Flash-1214`, paired `E1 gui-basic` vs. `E2 gui-vamp`, 300 s cap and uncapped research runs).

## Preview and build

Open [site/index.html](site/index.html) directly in a browser (it automatically loads the generated JavaScript mirror `site/data/leaderboard.js`), or serve `site/` over HTTP. To run the test suite, validate all submissions, and rebuild the site data:

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install '.[test,exact]'
pytest -q
python3 scripts/validate_submission.py --all
python3 scripts/audit_trajectories.py --all
python3 scripts/build_leaderboard.py
python3 -m http.server 8000 --directory site
```

To also install the companion protocol SDK (`fetchbench-protocol v2.1.0`):

```sh
python -m pip install '.[protocol]'
```

## Track E · Replay a trajectory or test your own GPT or DeepSeek

**[Setup and model login](track_e/README.md)** · [Four click traces](track_e/examples/) · [Manual controls and JSON API](scripts/robot_console.md) · [Scoring](protocols/track_e.md)

<img src="track_e/console.png" width="840" alt="Local FetchBench++ simulation with external and wrist cameras and the VAMP controls">

Use the same 52 tasks with **E1** Cartesian controls or **E2** point selection and VAMP assistance. The model sees the console and clicks within the simulated window. After [installing the simulator and assets](track_e/README.md), try a recorded trajectory without credentials.

```sh
python3 track_e/run.py preflight --profile both
python3 track_e/replay.py simulate track_e/examples/gpt.json
```

For a new single-task test, run `python3 track_e/run.py gpt` or `python3 track_e/run.py deepseek` after configuring your own account. These commands use model quota. The [guide](track_e/README.md) also covers Freefall, exporting an offline HTML replay and comparing recorded positions. Local trials stay outside public rankings.

## Submit a result

1. **Install the locked evaluation protocol** (`fetchbench-protocol v2.1.0`):
   ```sh
   pip install "git+https://github.com/IRMVLab/fetchbench-protocol.git@v2.1.0"
   ```
2. **Run all 52 public tasks** via `fb.evaluate(...)` (implementing a thin `fb.Planner` / `fb.GraspGenerator` adapter — see `examples/` in [fetchbench-protocol](https://github.com/IRMVLab/fetchbench-protocol)) and save the output bundle with `output_dir=...`. Retain all 52 tasks including failures and timeouts.
3. **Convert to a leaderboard submission folder** under `submissions/<track>/<submission_id>/`:
   ```sh
   python3 scripts/import_protocol_run.py /path/to/protocol_run \
     submissions/motion_planning/my-planner-mesh \
     --submission-id my-planner-mesh \
     --method-name "My Planner" \
     --authors "Alice Author" "Bob Author" \
     --affiliation "Your Lab" \
     --paper-url "https://arxiv.org/abs/xxxx.xxxxx" \
     --repo-url "https://github.com/your-org/your-repo" \
     --commit-sha "<40-char-public-commit-sha>" \
     --compute-device cpu   # or gpu (distinguishes pure-CPU vs GPU-accelerated methods)
   ```
   For **Tier 2** (`tier2_traj_audited`), include the evaluator-signed `execution_receipt.json` and either inline `trajectories.npz` (≤ 5 MB) or a verified GitHub Release `trajectories.manifest.json`. For Track B Tier 1–2 under Protocol v2.0, evaluator-signed `grasp_diag` counts (or full `grasp_candidates`) verify `SO(3)` validity and candidate caps.
4. **Validate locally and open a data-only PR**:
   ```sh
   python3 scripts/validate_submission.py submissions/<track>/<submission_id>
   ```
   Production validation checks schema compliance, exact `/52` metric recomputation, timing conservation (`build + ik + plan == total_wall`), public source reachability at `commit_sha`, and (for Tier 1–2 / isolated Partial-PC) Ed25519 receipt and trajectory checks.

### Scoring metrics

| Column | Definition (Denominator = **52**) |
| --- | --- |
| **Fetch (`z&x`)** | Target lifted (`z ≥ 0.28 m`) and retrieved into free space (`x ≤ 0.15 m`). |
| **Original Protocol (`z&x&e`)** | Original FetchBench paper (CoRL 2024) `eval()["success"]`: `z & x` plus non-target displacement `< 0.10 m`. |
| **StrictCF (zero-col)** | FetchBench++ official primary metric: `Original Protocol (z&x&e)` + approach disturbance `approach_e` + zero exact FR3/scene/carried triangle-mesh intersections on both planned phases. |

Expand any row on the leaderboard to inspect 7-bucket failure attribution, per-category breakdowns (`on_table`, `in_drawer`, `on_shelf`, `in_basket`), timing shares, and hardware/backend provenance. See [protocols/evaluation_protocol.md](protocols/evaluation_protocol.md) and [protocols/anti_hacking.md](protocols/anti_hacking.md).

### Paper figures & LaTeX tables (IEEE / AI venues)

Generate vector `.pdf` (Type-42 embedded fonts for IEEE PDF eXpress), 300 DPI `.png` figures (Pareto frontier, 7-bucket failure attribution, geometry breakdown, 3-modality perception gap, and phase timing in `s`), and `booktabs` `.tex` tables directly from `site/data/leaderboard.json` — optionally overlaying your own local evaluation folder with `--add-run`:

```sh
python -m pip install '.[plot]'

# IEEE two-column / single-column preset (ICRA, IROS, RA-L, T-RO)
python3 scripts/plot_paper_figures.py --style ieee --layout double \
  --track motion_planning --mode partial-pc --latex --out-dir paper_figures/ieee

# AI-venue preset (CoRL, RSS, NeurIPS, ICLR, CVPR) + overlay your own run
python3 scripts/plot_paper_figures.py --style ai --layout double \
  --track joint_grasp_motion --mode partial-pc --compare-modes \
  --add-run /path/to/my_protocol_run --add-label "Ours" --latex --out-dir paper_figures/ai
```

Useful flags: `--label-mode smart|all` (default `smart` declutters dense Pareto frontiers automatically) and `--no-title` (omits internal figure titles when using LaTeX `\caption{}`). You can also click **Copy LaTeX** or **Export SVG ↓** (and drag-to-zoom dense clusters) directly on the live leaderboard page.

## Citation

If you use the FetchBench++ audit, protocol, or leaderboard in your research, please cite **both** our paper ([arXiv:2612.25782](https://arxiv.org/abs/2612.25782)) and the original **FetchBench** benchmark:

```bibtex
@article{zhou2026fetchbenchplusplus,
  title   = {Where Does Cluttered Manipulation Stand? A Six-Paradigm SOTA Audit on FetchBench++},
  author  = {Zhou, Yixuan and Huang, Tianyu and Wang, Hesheng},
  journal = {arXiv preprint arXiv:2612.25782},
  year    = {2026},
  url     = {https://arxiv.org/abs/2612.25782}
}

@inproceedings{han2024fetchbench,
  title     = {FetchBench: A Simulation Benchmark for Robot Fetching},
  author    = {Han, Beining and Parakh, Meenal and Geng, Derek and Defay, Jack A and Gan, Luyang and Deng, Jia},
  booktitle = {Proceedings of the 8th Conference on Robot Learning (CoRL)},
  series    = {Proceedings of Machine Learning Research},
  volume    = {270},
  pages     = {3053--3071},
  year      = {2024},
  publisher = {PMLR},
  url       = {https://proceedings.mlr.press/v270/han25a.html}
}
```

## GitHub Pages

Enable **Settings → Pages → Build and deployment → GitHub Actions**. The [Deploy GitHub Pages](.github/workflows/deploy-pages.yml) workflow validates every submission, rebuilds `site/data/leaderboard.{json,js}`, and publishes `site/` once the repository is public.

## License

Source code, schemas, validation tools, and site assets are licensed under the [MIT License](LICENSE) (`Copyright (c) 2026 Yixuan Zhou, Tianyu Huang, Hesheng Wang`). Upstream FetchBench scenes and robot meshes remain governed by their original licenses.
