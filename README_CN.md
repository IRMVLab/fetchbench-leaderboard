# FetchBench++ 公开排行榜（Public Leaderboard）

[English](README.md) | **简体中文**

[![arXiv](https://img.shields.io/badge/arXiv-2612.25782-B31B1B.svg)](https://arxiv.org/abs/2612.25782)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![在线榜单](https://img.shields.io/badge/Live_Leaderboard-IRMVLab_Pages-2F5E57.svg)](https://irmvlab.github.io/fetchbench-leaderboard/)
[![Protocol v2.1.0](https://img.shields.io/badge/Protocol-fetchbench--protocol%20v2.1.0-246744.svg)](https://github.com/IRMVLab/fetchbench-protocol)

面向 FetchBench 固定 **52 任务**评测集的 GitHub Pages 公开排行榜与提交证据校验系统，覆盖**联合抓取-运动（主榜 C1）、运动规划（赛道 A）、抓取规划（赛道 B）、闭环 VLA 策略（赛道 C2）、具身智能体 RUA（赛道 D）和[计算机操作智能体（赛道 E）](protocols/track_e.md)**六个赛道，配套论文 **[Where Does Cluttered Manipulation Stand? A Six-Paradigm SOTA Audit on FetchBench++（arXiv:2612.25782）](https://arxiv.org/abs/2612.25782)**，底层由 **[fetchbench-protocol v2.1.0](https://github.com/IRMVLab/fetchbench-protocol)** 驱动，并基于 [Han et al., CoRL 2024](https://proceedings.mlr.press/v270/han25a.html)。

<p align="center">
  <img src="site/assets/showcase/showcase_4cat_strictcf.gif" alt="FetchBench++ 四类场景 StrictCF 严格零碰撞成功回放" width="88%">
  <br>
  <em>榜单现已收录 74 组核验记录，覆盖全部六大范式（Track A–D 64 组开源 RTX 4090 评测 + Track E 10 组配对计算机操作智能体评测）。画面展示桌面、抽屉、书架、篮筐四类场景的 StrictCF 零碰撞回放。</em>
</p>

### 为什么要发展 FetchBench++？

原版 FetchBench 依赖已停更的 Python 3.8 Isaac Gym（串行跑完 52 题需 15–40 分钟，且存在 PhysX 开局静置掉落）、缺少精确三角网格碰撞审计（机械臂穿模隔板仍可能算成功），并在点云模式下存在 GT Mesh IK 泄露。**FetchBench++（`v2.0`）** 针对性地解决了这些问题，让经典规划、GPU 优化、神经规划、抓取生成、VLA 策略与具身智能体能够在同一标尺下快速、公平、可复现地对比：

- **约 `99 秒` 跑完全量 52 题**：`fetchbench-protocol v2.1.0`（8 路并行 MuJoCo + 规划器进程池并发）在单卡 RTX 4090 上约 **`99 秒`** 即可跑完全部 52 题，全量 52 题 C++17 精确三角网格审计基于内置 SHA-256 锁定的 **24 块 FR3 CoACD 真实凹分解网格（`collision_coacd/*.obj`）**，仅需 **`< 1 s`**。
- **开局零掉落与 `52/52` 主分母**：对齐 35 N 稳态夹持力的 MuJoCo 后端在全部 74 组（3,848 题次）评测中实现 **0/52 开局掉落**（最大目标 Δz ≤ `1.86 mm`），主榜全面采用干净的 52 题分母。
- **严格零碰撞 `StrictCF` + 六赛道解耦**：Track A 固定真值抓取对比 OMPL / VAMP / cuRoboV2 / Neural MP / MπNets；Track B 锁定开源 C++ OMPL `RRT-Connect`（上限 200 抓取）横向对比 8 个 6-DoF 抓取网络，覆盖 Acronym/合成点云系（EdgeGraspNet / VN-EdgeGraspNet / M2T2 / Contact-GraspNet / GraspGen）与 GraspNet-1B 桌面系 SOTA（RNGNet / EconomicGrasp / FineGrasp）；Track C1 评测端到端联合抓取-运动流水线；Track C2 评测零样本闭环双目 RGB VLA（`π0.5-DROID`、`π0-FAST-DROID` 与原生 Panda Hand `π0.5-LIBERO`）；Track D 评测多轮 RGB-D 代码调用具身智能体（`Fast-RUA-4B/9B` 原生 IK vs. VAMP 避障工具，`v2.1.0` CoACD）；Track E 评测截屏点击式计算机操作智能体（`gpt-6.3-astra` 与 `DeepSeek-V4.1-Flash-1214`，配对 `E1 gui-basic` vs. `E2 gui-vamp`，含 300 s 上限与不限时研究组）。

---

## 本地预览与构建

用浏览器直接打开 [site/index.html](site/index.html) 即可本地预览（页面会自动加载同步生成的 `site/data/leaderboard.js`），也可以通过 HTTP 静态服务器查看。运行完整测试套件、校验全部提交并重新生成站点数据：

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

如需同时安装配套的协议 SDK（`fetchbench-protocol v2.1.0`）：

```sh
python -m pip install '.[protocol]'
```

---

## 赛道 E · 回放轨迹，用自己的 GPT 或 DeepSeek 测试

**[安装与账号配置](track_e/README_CN.md)** · [四份点击样例](track_e/examples/) · [手动控制与 JSON 接口](scripts/robot_console.md) · [评分协议](protocols/track_e.md)

<img src="track_e/console.png" width="840" alt="FetchBench++ 本地仿真控制台，左侧为第三方相机和腕部相机，右侧为 VAMP 和手动控制区">

同一组 52 题可用 **E1** 基础位移、旋转和夹爪控制，或用 **E2** 增加图像选点和 VAMP 辅助。模型只看仿真窗口的截图并点击操作。[准备好模拟器和场景资产](track_e/README_CN.md)后，先用原始点击复现轨迹，无需模型账号。

```sh
python3 track_e/run.py preflight --profile both
python3 track_e/replay.py simulate track_e/examples/gpt.json
```

配置自己的账号后，用 `python3 track_e/run.py gpt` 或 `python3 track_e/run.py deepseek` 重测单题。这两条命令会消耗模型额度。[复现指南](track_e/README_CN.md)另含 Freefall 运行、离线 HTML 回放导出及逐帧位置核验。本地试验不直接计入榜单。

## 如何提交榜单成绩

1. **安装锁定版评测协议**（`fetchbench-protocol v2.1.0`）：
   ```sh
   pip install "git+https://github.com/IRMVLab/fetchbench-protocol.git@v2.1.0"
   ```
2. **跑完全量 52 个公开任务**：通过 `fb.evaluate(...)` 运行你的轻量 `fb.Planner` 适配器（示例见 [fetchbench-protocol](https://github.com/IRMVLab/fetchbench-protocol) 中的 `examples/`），并使用 `output_dir=...` 保存完整评测包（必须保留所有 52 题记录，包含失败与超时任务）。
3. **一键转换为榜单提交目录**（输出到 `submissions/<track>/<submission_id>/`）：
   ```sh
   python3 scripts/import_protocol_run.py /path/to/protocol_run \
     submissions/motion_planning/my-planner-mesh \
     --submission-id my-planner-mesh \
     --method-name "My Planner" \
     --authors "Alice Author" "Bob Author" \
     --affiliation "Your Lab" \
     --paper-url "https://arxiv.org/abs/xxxx.xxxxx" \
     --repo-url "https://github.com/your-org/your-repo" \
     --commit-sha "<40位公开仓库commit SHA>" \
     --compute-device cpu   # 或 gpu（明确区分纯 CPU 与 GPU 加速方法）
   ```
   申请 **Tier 2**（`tier2_traj_audited`）时，请一并附上评测端签名的 `execution_receipt.json` 以及 `trajectories.npz`（≤ 5 MB）或经校验的 GitHub Release `trajectories.manifest.json`；Protocol v2.0 赛道 B Tier 1–2 支持以评测端签名的 `grasp_diag`（或完整 `grasp_candidates`）校验 `SO(3)` 合法性与候选上限。
4. **本地校验并提交纯数据 PR**：
   ```sh
   python3 scripts/validate_submission.py submissions/<track>/<submission_id>
   ```
   生产级校验会自动检查 JSON Schema 合规性、`/52` 指标与 7 桶归因精确重算、耗时守恒（`build + ik + plan == total_wall`）、公开仓库 `commit_sha` 匿名可达性，以及（针对 Tier 1–2 与隔离 Partial-PC）Ed25519 签名与轨迹合法性。

---

### 核心评分指标说明

| 指标列 | 定义（主分母 = **52**） |
| --- | --- |
| **Fetch (`z&x`)** | 目标物体被成功抬升（`z ≥ 0.28 m`）并取出至自由空间（`x ≤ 0.15 m`）。 |
| **原论文协议 (`z&x&e`)** | 原论文 FetchBench (CoRL 2024) `eval()["success"]`：在 `z & x` 基础上要求所有干扰物最大位移 `< 0.10 m`。 |
| **StrictCF (zero-col)** | FetchBench++ 官方主指标：在 `原论文协议 (z&x&e)` 基础上进一步要求接近阶段无干扰（`approach_e`）且接近与回撤两阶段**零精确三角网格碰撞**。 |

点击排行榜任意一行即可展开查看：7 桶失败归因条形图、四类场景几何分布（`on_table` / `in_drawer` / `on_shelf` / `in_basket`）、阶段耗时分解与硬件/仿真后端溯源。详细规则请参阅 [protocols/evaluation_protocol.md](protocols/evaluation_protocol.md) 与 [protocols/anti_hacking.md](protocols/anti_hacking.md)。

### 论文图表与 LaTeX 表格一键生成（IEEE / AI 顶会预设）

使用 [scripts/plot_paper_figures.py](scripts/plot_paper_figures.py) 可直接基于 `site/data/leaderboard.json` 生成适合论文排版的矢量 `.pdf`（Type-42 字体嵌入，兼容 IEEE PDF eXpress）、300 DPI `.png`（速度–成功率 Pareto 图、7 桶失败归因、四类几何分布、三模态观测退化图、耗时分解图，耗时统一为 `s`）及 `booktabs` LaTeX 表格，并支持用 `--add-run` 将你自己的本地评测目录一键叠画对比：

```sh
python -m pip install '.[plot]'

# IEEE 风格（ICRA / IROS / RA-L / T-RO，Times Serif，支持 single / double 栏宽）
python3 scripts/plot_paper_figures.py --style ieee --layout double \
  --track motion_planning --mode partial-pc --latex --out-dir paper_figures/ieee

# AI 顶会风格（CoRL / RSS / NeurIPS / ICLR / CVPR，无衬线）+ 叠加自跑结果
python3 scripts/plot_paper_figures.py --style ai --layout double \
  --track joint_grasp_motion --mode partial-pc --compare-modes \
  --add-run /path/to/my_protocol_run --add-label "Ours" --latex --out-dir paper_figures/ai
```

常用选项：`--label-mode smart|all`（默认 `smart` 自动避让密集 Pareto 前沿标注）与 `--no-title`（去掉图内标题以便直接配 LaTeX `\caption{}`）。此外，网页端榜单与图表下方也已直接提供 **复制 LaTeX 表格**、**导出矢量 SVG ↓** 以及 **拖拽框选放大** 功能。

---

## 引用格式（Citation）

如果你在研究中使用了 FetchBench++ 实证审计论文、评测协议或公开排行榜，请**同时引用**本论文（[arXiv:2612.25782](https://arxiv.org/abs/2612.25782)）与原始 **FetchBench** 基准论文：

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

---

## GitHub Pages 自动部署

在仓库设置中开启 **Settings → Pages → Build and deployment → GitHub Actions**。当仓库设为公开（Public）后，[Deploy GitHub Pages](.github/workflows/deploy-pages.yml) 工作流会在每次推送 `main` 时自动校验全部提交、重建 `site/data/leaderboard.{json,js}` 并发布 `site/` 静态站点。

---

## 开源协议（License）

本仓库源代码、Schema、校验脚本与站点资源均采用 **[MIT License](LICENSE)** 开源（`Copyright (c) 2026 Yixuan Zhou, Tianyu Huang, Hesheng Wang`）。上游 FetchBench 场景资产与机械臂网格仍遵循其原始许可协议。
