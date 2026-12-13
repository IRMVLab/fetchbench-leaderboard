# FetchBench++ Public Leaderboard

**English** | [简体中文](README_CN.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Protocol v2.0](https://img.shields.io/badge/Protocol-fetchbench--protocol%20v2.0.0-246744.svg)](https://github.com/ZhouYixuanRobtic/fetchbench-protocol)

A GitHub Pages leaderboard and evidence checker for three robotics manipulation planning tracks on the fixed **52-task** FetchBench evaluation suite, powered by **[fetchbench-protocol v2.0.0](https://github.com/ZhouYixuanRobtic/fetchbench-protocol)** and grounded in [Han et al., CoRL 2024](https://proceedings.mlr.press/v270/han25a.html).

<p align="center">
  <img src="site/assets/showcase/showcase_4cat_strictcf.gif" alt="FetchBench++ Top StrictCF Zero-Collision Rollouts across On Table, In Drawer, On Shelf, and In Basket" width="88%">
  <br>
  <em>Current #1 overall <code>StrictCF</code> baseline (<code>GraspGen + curobo_v2_fast (1,451 sph)</code>, 22/52 = 42.3% StrictCF, 0/52 settling drops) across all four geometry categories.</em>
</p>

### Why FetchBench++?

Original FetchBench relied on deprecated Python 3.8 Isaac Gym (serial runs taking 15–40 min, occasional PhysX settling drops), lacked exact triangle-mesh collision auditing (allowing shelf-clipping "dirty successes"), and mixed GT Mesh IK checks into PointCloud mode. **FetchBench++ (`v2.0`)** fixes these bottlenecks so methods can be compared rapidly, cleanly, and reproducibly:

- **~99 s full 52-task evaluation**: 8-worker MuJoCo in `fetchbench-protocol v2.0.0` runs all 52 tasks in **`92.5–107.4 s`** (`curobo_v2_fast` / `GraspGen`), **`101.5–126.1 s`** (`VAMP`), or **`198.5 s`** (`OMPL RRT-Connect` Mesh) on a single RTX 4090, with **`< 1 s`** C++17 exact-mesh collision auditing.
- **Zero settling drops & 52/52 primary denominator**: aligned 35 N MuJoCo gripper dynamics yield **0/52 settling drops** (max target Δz = `0.31 mm`), removing legacy PhysX masks from the main scoreboard.
- **Zero-collision `StrictCF` + locked 3-track protocol**: Track A fixes GA grasps; Track B locks open-source C++ OMPL `RRT-Connect` (`ompl_rrtconnect`, cap 200 grasps); Track C evaluates joint grasp-motion pipelines & policies with 7-bucket failure attribution and bilingual EN/中文 interactive leaderboard.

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

To also install the companion protocol SDK (`fetchbench-protocol v2.0.0`):

```sh
python -m pip install '.[protocol]'
```

## Submit a result

1. **Install the locked evaluation protocol** (`fetchbench-protocol v2.0.0`):
   ```sh
   pip install "git+https://github.com/ZhouYixuanRobtic/fetchbench-protocol.git@v2.0.0"
   ```
2. **Run all 52 public tasks** via `fb.evaluate(...)` (implementing a thin `fb.Planner` / `fb.GraspGenerator` adapter — see `examples/` in [fetchbench-protocol](https://github.com/ZhouYixuanRobtic/fetchbench-protocol)) and save the output bundle with `output_dir=...`. Retain all 52 tasks including failures and timeouts.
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
     --commit-sha "<40-char-public-commit-sha>"
   ```
   For **Tier 2** (`tier2_traj_audited`), include the evaluator-signed `execution_receipt.json` and either inline `trajectories.npz` (≤ 5 MB) or a verified GitHub Release `trajectories.manifest.json`. For Track B Tier 1–2, retain per-task `grasp_candidates`.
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

If you use the FetchBench++ protocol or leaderboard in your research, please cite **both** this project and the original **FetchBench** benchmark:

```bibtex
@misc{zhou2026fetchbenchprotocol,
  title   = {FetchBench++: Standardized Evaluation Protocol, Exact-Mesh Audit, and Public Leaderboard for Cluttered Fetch Manipulation},
  author  = {Zhou, Yixuan and Wang, Hesheng},
  year    = {2026},
  url     = {https://github.com/ZhouYixuanRobtic/fetchbench-protocol}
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

Source code, schemas, validation tools, and site assets are licensed under the [MIT License](LICENSE) (`Copyright (c) 2026 Yixuan Zhou, Hesheng Wang`). Upstream FetchBench scenes and robot meshes remain governed by their original licenses.
