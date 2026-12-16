# Track E · Replay a robot trajectory or test your own model

[中文指南](README_CN.md) · [Evaluation protocol](../protocols/track_e.md) · [Console API](../scripts/robot_console.md)

**Have the demo ZIP?** Extract it and open `START.html`. Use the arrow keys or drag the slider to inspect the original screenshots. Numbered marks show the next clicks in order. Playback advances one decision at a time. No login, network, Python or scene download is needed to watch.

| What you want to do | What you need | What you will see |
| --- | --- | --- |
| Inspect a recording | Demo ZIP or an exported HTML file | Exact screens and click order |
| Reproduce the physical trajectory | Simulator, Chrome, scene assets and recorded clicks | New MuJoCo states and a comparison with the recording |
| Test a model | The simulator plus your own Codex login or DeepSeek API key | New decisions, screenshots, trajectory and a local score |

![Manual console with external and wrist camera views, target selection and motion controls](console.png)

The task is to pick up the red object, lift it and bring it back to the robot base while avoiding obstacles. **E1** provides Cartesian steps, local rotations and gripper control. **E2** adds point selection, a 60 mm pregrasp, lateral alignment and VAMP-assisted return. Short moves use inverse kinematics without automatic obstacle avoidance. The assessment window uses a fixed 1440 × 840 layout with two 512 × 512 camera views. Only the manual console exposes scene and controller selection.

## 1 · Set up the simulator

Run these commands from the repository root or the extracted `fetchbench-track-e` directory. The reference platform is Linux x86-64 with CPython 3.10, Git, CMake, a C++17 compiler, Google Chrome, an EGL driver and CJK fonts. The example uses [uv](https://docs.astral.sh/uv/). The VAMP setup also needs curl, patch and sha256sum. Use a fresh directory. The helper installs pinned optional components under `.venv/`.

1. Download and extract the original [FetchBench environment assets](https://github.com/princeton-vl/FetchBench-CORL2024#readme) (`asset_release.zip`). Follow the upstream data and license terms. The code bundle excludes these assets.
2. Set `FETCHBENCH_ASSETS` to the directory containing `Task/benchmark_eval`, `benchmark_objects` and `benchmark_scenes`. The standalone robot meshes come with the protocol SDK.

```sh
uv venv --python 3.10 .venv
. .venv/bin/activate
uv pip install -c track_e/constraints-linux.txt '.[console,exact,protocol,vamp,track-e,test]'
export FETCHBENCH_ASSETS=/absolute/path/to/assets
bash track_e/setup.sh e2
python3 track_e/run.py preflight --profile both
```

Preflight renders the desk task once in each profile without sending a model request. Check the two `screen-000.png` files under the printed output folder. If labels are boxes, install a Simplified Chinese font before measuring clicks. For software rendering try `MUJOCO_GL=osmesa` with OSMesa installed. E1 works without the VAMP extra and the E2 adapter. Set `--profile E1` for that setup. The E2 installer verifies both the original adapter and our FR3 joint-limit patch.

```sh
python3 track_e/run.py list
python3 track_e/run.py console --profile E2 --case basket
```

Open [the local console](http://127.0.0.1:8765/) when the second command prints its URL. In the example above, click the red object in the left camera, select **到预抓位** (pregrasp), select a fresh point in the right camera, then use **横向对齐** (align). **前进** advances along the gripper axis, **闭合** closes, **后退** retracts, **规划回位** returns and **结束并保存** saves. The top menu selects the next task. **开始新一轮** archives the current episode and switches tasks.

## 2 · Replay saved clicks without a model

```sh
python3 track_e/replay.py simulate track_e/examples/gpt.json --html
python3 track_e/replay.py simulate track_e/examples/deepseek.json
```

The four examples illustrate selected trajectories. Use the full task suite for accuracy estimates.

| File under [examples](examples/) | Client | Task | Outcome |
| --- | --- | --- | --- |
| `gpt.json` | GPT via Codex · E1 | basket | Returned, 1034 steps |
| `gpt-freefall.json` | GPT via Freefall · E2 | basket | Returned, 707 steps |
| `deepseek.json` | DeepSeek max · E2 | RigidObjDrawerShelf_0__t0 | Returned in 502.8 s, outside 300 s |
| `deepseek-freefall.json` | DeepSeek via Freefall · E1 | RigidObjLargeShelf_0__t1 | Motion without a successful fetch |

The runner automatically compares a matching sibling NPZ file. For an exported `clicks.json`, it also checks for `trajectory.npz` alongside it. Add `--html` to watch the new simulation offline. For a separately saved trajectory, specify its path.

```sh
python3 track_e/replay.py simulate track_e/examples/gpt.json --reference track_e/examples/gpt.npz
```

`comparison.json` reports executed clicks, command agreement, divergent turns and step counts. With a reference it also compares every MuJoCo `qpos` value, including object positions. Load the array with `numpy.load(path, allow_pickle=False)["qpos"]`. The first row is the settled starting state. Array length is ticks + 1. A file hash checks the NPZ bytes. Physics, planner, font and rendering versions can affect replay even with fixed clicks. A fresh model run can choose entirely different clicks.

### Choose any attempt from the trajectory archive

Extract the separate data ZIP beside the kit. Find a `path` in `../fetchbench-trajectories/index.json`. The directories `codex`, `freefall`, `deepseek_cua` and `deepseek_freefall` correspond to GPT direct, GPT with Freefall, DeepSeek direct and DeepSeek with Freefall. Each campaign includes 52 tasks per profile, including failures and attempts with no motion.

```sh
data=../fetchbench-trajectories
python3 track_e/replay.py simulate "$data/deepseek_cua/E2/desk/clicks.json" --html
python3 track_e/replay.py simulate "$data/codex/E2/desk/clicks.json" --legacy-panda
```

The second command reproduces the historical GPT direct E2 run with null `vamp_limits`. The original VAMP adapter rejected some movements within FR3 limits. Omit `--legacy-panda` to see how the patch affects the same clicks. New evaluations use the corrected FR3 adapter from setup. A failed attempt can replay exactly. Check replay fidelity separately from task success.

## 3 · Run your own model

**Each command below that starts a model uses your own quota.** Only screenshots of the isolated simulation window and the task context go to the selected provider. No desktop capture or access to your other apps is needed. Keep API keys outside the repository.

**GPT** · Install the [Codex CLI](https://developers.openai.com/codex/cli/) and [sign in](https://developers.openai.com/codex/auth/) with your own account. Check `codex login status`. The default model is `gpt-6.3-astra`. If unavailable, add `--gpt-model MODEL_ID` with a vision-capable model your account can access and record the change. The Freefall GPT client requires a ChatGPT login.

```sh
python3 track_e/run.py gpt --case desk --profile E1 --output runs/robot-console/my-gpt
bash track_e/setup.sh gpt-freefall
python3 track_e/run.py gpt-freefall --case basket --profile E2
```

**DeepSeek** · Configure your own [DeepSeek API key](https://platform.deepseek.com/) once using the hidden prompt below, or set `DEEPSEEK_API_KEY` privately. The prompt creates `~/.config/fetchbench/deepseek.key` with owner-only access. Direct Computer Use needs Node.js 22 and npm for the [DSH bridge](https://api-docs.deepseek.com/zh-cn/guides/computer_use/). Freefall uses a separate Python 3.13 worker managed by uv.

```sh
python3 scripts/track_e_deepseek.py --configure
bash track_e/setup.sh deepseek deepseek-freefall
python3 track_e/run.py deepseek --case desk --profile E2 --output runs/robot-console/my-ds
python3 track_e/run.py deepseek-freefall --case desk --profile E2
```

| Client | Decision path | Wall clock |
| --- | --- | --- |
| `gpt` | Codex screenshot and validated click batch, low effort | 300 s |
| `gpt-freefall` | Freefall ChatGPT provider and command parser via Codex, low effort | 300 s |
| `deepseek` | Flash with max effort, multi-turn function calls through a custom DSH window backend | Uncapped |
| `deepseek-freefall` | Freefall 0.2.0 planner and native DeepSeek adapter, thinking disabled, commands dispatched while streaming | Uncapped |
| `deepseek-json` | Earlier independent screenshot and JSON client, low effort | 300 s |

Start with the default single desk task. `--profile both` runs E1 and E2. **`--all --profile both` spends quota on 104 episodes**. Each has at most 32 decisions, eight left clicks per decision and 1050 simulation steps. The two uncapped systems use different history and reasoning settings. A retrospective time cutoff only scores episodes that ended before the cutoff. These local results stay outside the official leaderboard. The [protocol](../protocols/track_e.md) describes rechecking and time audits.

## 4 · Inspect or share a run

Each invocation prints its output folder. The selected example below creates `clicks.json`, `trajectory.npz` and a standalone `replay.html` in a fresh directory.

```sh
python3 track_e/replay.py export runs/robot-console/my-gpt/codex/E1/desk/result.json --output runs/robot-console/shared-gpt --html
python3 track_e/replay.py export runs/robot-console/my-ds/deepseek/E2/desk/result.json --output runs/robot-console/shared-ds --html
```

Share the exported folder after reviewing its screenshots. The exporter omits model notes, API data and host paths. Local run folders also contain `client.jsonl`, `mouse.jsonl`, `actions.jsonl` when commands were issued, and `diagnostics.json`. Use a new output folder for each attempt. Keep unsuccessful attempts in any reported evaluation.

Build the source kit with `python3 track_e/package.py dist/track-e.zip`. The source kit includes four click traces and their reference arrays. To include original screenshots and the offline player, pass `--demos` followed by the four matching result paths in table order. A separate data ZIP can be created with `--campaigns` followed by complete 104-episode directories. Verify an extracted kit with `sha256sum -c SHA256SUMS`. The upstream [FetchBench](https://github.com/princeton-vl/FetchBench-CORL2024) data terms apply to the rendered examples.
