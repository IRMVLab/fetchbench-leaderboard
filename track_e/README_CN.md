# 赛道 E · 回放机器人轨迹，用自己的模型做测试

[English](README.md) · [评测协议](../protocols/track_e.md) · [本地控制台与 JSON 接口](../scripts/robot_console.md)

**如果拿到的是演示压缩包，解压后双击 `START.html`。** 选一条记录，用左右方向键或进度条逐轮查看原始截图。圆点数字表示下一轮的点击顺序。播放速度按决策轮次控制，页面另列真实用时。观看无需安装 Python、下载资产、登录账号或联网。

| 用途 | 需要准备 | 可以验证 |
| --- | --- | --- |
| 看原始回放 | 演示包，或单次导出的 HTML | 模型看到了什么、按什么顺序点击 |
| 用相同点击重跑仿真 | 模拟器、Chrome、场景资产和点击文件 | 动作、仿真步数、逐帧位置能否复现 |
| 用自己的 GPT 或 DeepSeek 重测 | 上述仿真环境和自己的模型凭证 | 一次全新的决策过程、轨迹及本地成绩 |

![本地仿真控制台，左侧第三方和腕部相机，右侧选点规划、平移、旋转和夹爪](console.png)

目标是抓住红色物体，避开障碍，抬起并带回基座附近。**E1** 支持基座与工具轴平移、局部旋转和夹爪开合。**E2** 增加图像选点、距表面 60 mm 的预抓、横向对齐及 VAMP 规划回位。短距离移动使用逆运动学，不自动避障。评测窗口固定为 1440 × 840，两个相机各 512 × 512，评测时隐藏切换任务与重置入口。

## 1 · 安装与试运行

在仓库根目录或解压后的 `fetchbench-track-e` 目录操作。参考环境使用 Linux x86-64、Python 3.10、Git、CMake、C++17 编译器、Google Chrome、EGL 驱动及中文字体。下面使用 [uv](https://docs.astral.sh/uv/)。E2 还需 curl、patch 和 sha256sum。建议使用干净的目录，选装组件会放在 `.venv/` 下。

先从 [FetchBench 原项目](https://github.com/princeton-vl/FetchBench-CORL2024#readme) 下载并解压 `asset_release.zip`，遵守上游数据和许可条款。将环境变量指向同时包含 `Task/benchmark_eval`、`benchmark_objects` 和 `benchmark_scenes` 的目录。场景资产需自行下载，机器人网格由协议 SDK 提供。

```sh
uv venv --python 3.10 .venv
. .venv/bin/activate
uv pip install -c track_e/constraints-linux.txt '.[console,exact,protocol,vamp,track-e,test]'
export FETCHBENCH_ASSETS=/absolute/path/to/assets
bash track_e/setup.sh e2
python3 track_e/run.py preflight --profile both
```

预检只渲染桌面题的两个界面，不调用模型。到输出目录查看两张 `screen-000.png`。出现方框字时先安装中文字体。没有 EGL 的环境可安装 OSMesa 并设置 `MUJOCO_GL=osmesa`。只跑 E1 可以省去 `vamp` 依赖和 `setup.sh e2`，预检改为 `--profile E1`。E2 安装会校验 VAMP 原始适配器及 FR3 关节限位补丁。

```sh
python3 track_e/run.py list
python3 track_e/run.py console --profile E2 --case basket
```

第一条列出 52 个任务标识。第二条启动后打开[本机控制台](http://127.0.0.1:8765/)。先在第三方视角点红色物体，点击“到预抓位”，再在腕部视角重新选点并点击“横向对齐”。按实际画面操作前进、闭合、后退、规划回位，最后点“结束并保存”。顶部菜单只改变下一轮配置，点击“开始新一轮”后生效。

## 2 · 不花模型额度，复现记录中的动作

```sh
python3 track_e/replay.py simulate track_e/examples/gpt.json --html
python3 track_e/replay.py simulate track_e/examples/deepseek.json
```

四条记录用于演示操作过程。评估成功率请使用完整任务集。

| [样例](examples/) | 路径 | 任务 | 原始结果 |
| --- | --- | --- | --- |
| `gpt.json` | GPT 直连 · E1 | basket | 取回成功，1034 步 |
| `gpt-freefall.json` | GPT + Freefall · E2 | basket | 取回成功，707 步 |
| `deepseek.json` | DeepSeek max · E2 | RigidObjDrawerShelf_0__t0 | 502.8 秒取回成功，超过 300 秒 |
| `deepseek-freefall.json` | DeepSeek + Freefall · E1 | RigidObjLargeShelf_0__t1 | 机械臂发生运动，未取回 |

程序会自动读取同目录、同名的 NPZ 原始轨迹，逐帧比对。对于导出的 `clicks.json`，也会自动查找旁边的 `trajectory.npz`。加 `--html` 可生成新仿真的离线回放。若原始轨迹另存于其他路径，用 `--reference` 指定。

```sh
python3 track_e/replay.py simulate track_e/examples/gpt.json --reference track_e/examples/gpt.npz
```

查看输出目录里的 `comparison.json`。它会记录点击与动作是否一致、从哪一轮起步数或命令数有差异。传入原始轨迹后，`qpos_identical` 和 `qpos_max_abs_delta` 分别表示逐帧位置是否完全一致和最大绝对偏差。用 `numpy.load(path, allow_pickle=False)["qpos"]` 读取机械臂与物体位置，第 0 行为静置后的初始状态。版本、字体和渲染差异都可能影响复现。重新调用模型会产生新的决策。

### 从完整轨迹包任选一题

将单独提供的轨迹包解压到复现包旁边。打开 `../fetchbench-trajectories/index.json`，用 `path` 找到某次尝试。目录名 `codex`、`freefall`、`deepseek_cua` 和 `deepseek_freefall` 分别对应 GPT 直连、GPT + Freefall、DeepSeek 直连和 DeepSeek + Freefall。每组包含 E1 和 E2 各 52 题，包含失败和零运动记录。

```sh
data=../fetchbench-trajectories
python3 track_e/replay.py simulate "$data/deepseek_cua/E2/desk/clicks.json" --html
python3 track_e/replay.py simulate "$data/codex/E2/desk/clicks.json" --legacy-panda
```

第二条命令专用于修复 VAMP 前的 GPT 直连 E2 历史记录，其 `vamp_limits` 为空。旧版本会拒绝部分在 FR3 限位内的动作。省略 `--legacy-panda` 可观察修复对同一组点击的影响。新测试始终使用安装步骤中的 FR3 补丁。回放失败的任务也能逐帧一致，任务是否成功和复现是否一致是两个独立结果。

## 3 · 用自己的模型测试

**下面启动模型的命令会消耗你自己的额度。** 模型接收独立仿真窗口的截图和任务上下文，不需要读取个人桌面。请勿把密钥放在仓库、命令行参数或分享包中。

**GPT**　安装 [Codex CLI](https://developers.openai.com/codex/cli/)，使用自己的账号[登录](https://developers.openai.com/codex/auth/)，用 `codex login status` 检查状态。默认模型是 `gpt-6.3-astra`。账号无法访问该模型时，可加 `--gpt-model 模型标识` 指定有权限的视觉模型，并在实验记录中注明变更。GPT 的 Freefall 路径需要 ChatGPT 登录。

```sh
python3 track_e/run.py gpt --case desk --profile E1 --output runs/robot-console/my-gpt
bash track_e/setup.sh gpt-freefall
python3 track_e/run.py gpt-freefall --case basket --profile E2
```

**DeepSeek**　使用自己的 [DeepSeek API Key](https://platform.deepseek.com/)。执行下面的配置命令，在隐藏提示中粘贴密钥，或私下设置 `DEEPSEEK_API_KEY`。配置命令将密钥保存在仅自己可读的 `~/.config/fetchbench/deepseek.key`。直连路径的 [DSH 接口](https://api-docs.deepseek.com/zh-cn/guides/computer_use/) 需要 Node.js 22 和 npm。Freefall 使用 uv 管理的独立 Python 3.13 环境。

```sh
python3 scripts/track_e_deepseek.py --configure
bash track_e/setup.sh deepseek deepseek-freefall
python3 track_e/run.py deepseek --case desk --profile E2 --output runs/robot-console/my-ds
python3 track_e/run.py deepseek-freefall --case desk --profile E2
```

| 路径 | 实际设置 | 单题时间 |
| --- | --- | --- |
| `gpt` | Codex 看截图，返回经校验的点击，低推理 | 300 秒 |
| `gpt-freefall` | Freefall 的 ChatGPT 适配器和命令解析器，经 Codex 低推理 | 300 秒 |
| `deepseek` | Flash 最高推理，多轮工具调用，官方 DSH 接口接入自建仿真窗口 | 不限时 |
| `deepseek-freefall` | Freefall 0.2.0 规划循环及原生适配器，关闭思考，流式执行 | 不限时 |
| `deepseek-json` | 早期低推理单轮截图与 JSON 客户端 | 300 秒 |

默认只运行一题的 E1。加 `--profile both` 运行同题的 E1、E2。**`--all --profile both` 会消耗 104 次任务的模型额度。** 每题最多 32 轮，每轮最多 8 次点击，共 1050 仿真步。不限时组的推理、历史管理和控制方式均不同，无法单独归因于某项机制。事后限时审计只计入截止前结束的成功回合。本地试验不直接计入榜单。详见[评测协议](../protocols/track_e.md)。

## 4 · 导出与分享

每次运行都会打印输出目录。以下命令将前面两次单题测试导出为点击记录 `clicks.json`、原始轨迹 `trajectory.npz` 和可独立打开的 `replay.html`。

```sh
python3 track_e/replay.py export runs/robot-console/my-gpt/codex/E1/desk/result.json --output runs/robot-console/shared-gpt --html
python3 track_e/replay.py export runs/robot-console/my-ds/deepseek/E2/desk/result.json --output runs/robot-console/shared-ds --html
```

检查截图后，可以分享导出的目录。导出内容不含模型笔记、API 响应或本机路径。原始运行目录另存有决策、点击、机器人指令和审计记录。每次测试请使用新目录，汇报评测时保留失败回合。

运行 `python3 track_e/package.py dist/track-e.zip` 可打包源码、四份点击样例和对应的位置数组。若持有原始记录，给打包命令加 `--demos` 并按上表顺序指定四个匹配的 `result.json`，即可附带原始截图和离线播放器。加 `--campaigns` 并指定完整的 104 回合目录，可另打包轨迹数据集。解压后可通过 `sha256sum -c SHA256SUMS` 检查完整性。渲染样例遵守 [FetchBench](https://github.com/princeton-vl/FetchBench-CORL2024) 上游数据条款。
