# FetchBench++ 本地仿真控制台

本实验使用 FetchBench 公开资产和 v2.1.0 SDK 的 MuJoCo 后端。只操作本机仿真。网页和 JSON 接口共用同一台模拟机械臂，单用户、单回合串行执行。运行过程不会请求云端模型、读 API 密钥或写入排行榜。

要用自己的 GPT 或 DeepSeek 运行一题、回放原始点击或打包结果，请先看[赛道 E 复现指南](../track_e/README_CN.md)。[评测协议](../protocols/track_e.md)使用独立的受限界面，在线运行会消耗相应模型额度。下文的手工回放仅用于检查控制器。

## 准备与启动

在仓库根目录运行下面的命令。将 `FETCHBENCH_ASSETS` 设为已经准备好的公开资产根目录。SDK 必须包含可用的本机 C++ 扩展。两个示例适配器随协议源码提供，需单独把同版源码的 `examples` 目录加入 Python 模块路径。

```sh
python3 -m pip install '.[console,protocol,vamp]'
export FETCHBENCH_ASSETS=/path/to/public52_assets
export PYTHONPATH=/path/to/fetchbench-protocol/examples
export OPENBLAS_NUM_THREADS=1
export MUJOCO_GL=egl
python3 scripts/robot_console.py --mode vamp
```

打开 [本机网页](http://127.0.0.1:8765/)。无需 VAMP 时可只装 `.[console,protocol]` 并以 `--mode raw` 启动。下拉菜单按场景列出全部 52 题。可运行 `python3 track_e/run.py list` 查询标识，再通过 `--case` 指定。下拉框只改变下一轮配置，点击“开始新一轮”后归档当前轨迹并重置。无效或不可达的指令也会记入尝试次数。

cuRobo 需另备兼容的 CUDA、PyTorch、cuRobo v2 和 `curobo_v2_fast_adapter.py`。若与网页在同一 Python 环境，菜单会按可导入的模块列出选项。若在独立环境，给启动命令添加 `--curobo-worker '/path/to/gpu/python -u /path/to/scripts/console_worker.py'`。两个进程都需能导入同版 SDK。在 GPU 环境放置 `console_sim.py` 和 `console_worker.py`，并确保可以导入适配器。启动命令仅由本机操作者配置，工作进程经标准输入输出接收观测和规划请求，无需开放网络端口。切换到其他模式会关闭独立 GPU 进程。首次加载可能需要编译。旧版 PyTorch 若缺少共享内存属性，适配层在本进程内改用 CUDA 设备查询。

## 可用能力

| 操作 | 裸动作 | VAMP / cuRobo v2 fast |
| --- | --- | --- |
| 第三方与腕部各 512 × 512 RGB、指尖位置、夹爪开度、步数 | 有 | 有 |
| `step` 基座 XYZ 或沿工具轴平移、`rotate` 绕指尖局部轴旋转、`open`、`close` | 有 | 有 |
| `approach` 反投影所选表面点，规划到相距 60 mm 的预抓位 | 无 | 上方或正面，绕工具轴 ±90°，每档 15° |
| `align` 按选点修正工具轴垂直平面内的位置 | 无 | 最多 100 mm，采用局部逆解 |
| `home` 带观测到的抓取物规划回初始手部位姿 | 无 | 有，末端位姿相同不要求关节角相同 |
| 自动选择抓取、自动重试、仿真真值反馈 | 无 | 无 |

裸动作定义为末端位姿增量和夹爪开合。底层仍有阻尼最小二乘逆运动学和关节控制，没有电机力矩接口。正 X 远离基座，正 Z 向上，正工具轴沿夹爪前进方向。单步可选 5、10、20、40、60、100 mm，旋转可选 5° 或 15°，均可反向。

默认平移在笛卡尔空间每约 3 mm 生成一个逆解目标，旋转以指尖中心为支点。平移、旋转、横向对齐都没有自动避障。实际轨迹会受逆解误差、控制器和接触影响。两种规划器只负责预抓和回位，不施加末端全程走直线的约束。VAMP 的关节直连与指尖直线是两种不同的几何条件。

第三方视角适合全局选点。到预抓位后建议用腕部画面选点对齐，再执行下探、闭爪、抬起和回位。每一步后必须使用最新画面。第三方相机为 `cam_iso_left`，腕部画面复用 `cam_top`，随手部位姿更新。规划器使用两路带标定的深度、仿真渲染的机器人自身掩码以及红色目标的可见表面。夹爪闭合且有开度时，若红色内点接近指尖，按该场景唯一红色目标的假设估计携带点云，排除颜色和深度边缘。遮挡、极细物体和混色会导致误判。没有给规划器传真实目标网格或抓取位姿。

## 本地 JSON 接口

`GET /state` 返回当前 `frame`、`images.external`、`images.wrist`、`actions`、`ticks`、`limit`、`xyz`、`width` 等。图像为 PNG 数据 URL。每次向 `POST /action` 发送最新的 `frame` 和一个 `action`，从返回值更新画面。HTTP 409 表示旧画面，重新获取状态。HTTP 200 且 `error` 非空表示尝试被拒绝，不能当作运动完成。下面的片段将开始一个新回合并进行一次平移。

```python
import json
from urllib.request import Request, urlopen

base = "http://127.0.0.1:8765"
with urlopen(base + "/state") as response:
    state = json.load(response)
for action in [{"op": "start", "case": "desk", "mode": "raw"},
               {"op": "step", "axis": "z", "mm": -40},
               {"op": "finish"}]:
    body = json.dumps({"frame": state["frame"], "action": action}).encode()
    request = Request(base + "/action", body, {"Content-Type": "application/json"})
    with urlopen(request) as response:
        state = json.load(response)
    if state.get("error"):
        raise RuntimeError(state["error"])
```

其他指令可参考 [固定脚本](compare_console.py) 的 `commands`。像素的原点为图像左上角。列向右、行向下，取值均为 0 到 511。网页以相同格式发送动作。外部模型可以直接按此结构生成动作，也可以通过截图和点击操作网页。两条路径的观察内容、决策次数和耗时需要分别记录。保留 `Origin` 的浏览器请求记为 `gui`，无此头的请求记为 `json`，此分类只用于调试。

## 对照回放

在能同时导入两个适配器及其依赖的环境运行。每个输出目录必须是新目录。可选 `--cases desk` 执行单题。只有 CPU 时使用 `--modes vamp raw`。

```sh
python3 scripts/compare_console.py --assets-root "$FETCHBENCH_ASSETS" --output runs/robot-console/full --modes curobo_v2_fast vamp raw
```

| 设置 | 平移与对齐 | 主动调角 |
| --- | --- | --- |
| 默认 | 逐点逆解 | 开 |
| `--endpoint-only` | 只求终点逆解，关节线性插值 | 开 |
| `--fixed-angle` | 逐点逆解 | 关 |
| 两个选项同时使用 | 只求终点逆解，关节线性插值 | 关 |

固定角度将预抓限制为从上方、角度为零，并去掉裸动作的旋转指令。只有篮筐脚本原先使用 90° 主动调角。固定像素在不同手部姿态下可能对应不同的空间点。四题是桌面 3、抽屉 0、圆桌篮筐 0、置物架 0。两套规划器使用相同像素与控制序列，裸动作使用单独手工标定的增量。没有按观测自动纠错。每次规划器计时包含适配器调用，排除预热、网页和模型决策。若通过独立进程调用，还包含通信开销。

## 记录与判定

每轮保留图像、`trajectory.npz` 的逐步关节和物体状态、`diagnostics.json`。交互轮次另有 `actions.jsonl`。批量回放附带 `summary.json` 和每步指尖相对实际起止线段的最大偏离。预算为 1050 个仿真控制步，拒绝超预算的整条指令。控制器在等待用户时停止推进仿真。

- `pilot_pass` 需要末状态满足 SDK 的高度、回收和扰动条件，接近阶段扰动合格，双侧夹指接触力均大于 1 N 且连续保持至少三帧，分阶段精确网格审计无碰撞和关节限位违规。
- `script_pass` 还要求脚本完整执行。若最后一条指令被预算拒绝，上一帧可能已完成物理任务，两个值会不同。
- 评测端使用首次稳定夹持时的相对变换进行带物审计，接近阶段忽略与目标的接触。放开后重抓或滑移不适合按同一固定变换判定。诊断文件和轨迹含评测真值，应置于模型可读范围之外。

本工具采用自定义相机、单进程仿真、固定四题和控制步预算，未执行正式赛道的隔离、完整时限或 52 题协议。所有记录仅供接口诊断，不能作为正式 StrictCF 成绩或模型自主成功率提交。
