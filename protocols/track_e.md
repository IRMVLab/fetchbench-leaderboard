# Track E · Computer-Use Agents

Start with the [reproduction kit](../track_e/README.md) or [中文指南](../track_e/README_CN.md) for a one-task test and four model-free click replays. The reference budget and uncapped research runs below have separate reporting rules.

Track E measures whether a model can retrieve the highlighted red object by operating a simulated robot console. It uses the same [52 public tasks](public_tasks.json) and [mesh and disturbance checks](evaluation_protocol.md) as the other FetchBench++ tracks. Rank the two control profiles separately. Use paired outcomes on identical tasks to compare them.

## Interface

The agent receives a 1440 × 840 screenshot with an external RGB view and a wrist RGB view, both rendered at 512 × 512. The panel displays fingertip position, width, control settings, feedback and remaining simulation steps. The only operation is a left mouse click at an absolute screen pixel. The evaluator handles browser events and simulation. There is no reset, task selector, direct robot RPC, program execution, DOM access, raw depth, target pose, ground-truth geometry or scoring feedback in the agent loop.

| Capability | E1 · `gui-basic` | E2 · `gui-vamp` |
| --- | --- | --- |
| Translate in base XYZ or along the tool | 5, 10, 20, 40, 60 or 100 mm | Same |
| Rotate about local XYZ at the fingertips | 5° or 15° per click | Same |
| Open or close the gripper | Yes | Yes |
| Cartesian interpolation and damped IK | Yes | Yes |
| Select an image point for a 60 mm pregrasp | No | Yes |
| Align laterally to a fresh point within 100 mm | No | Yes |
| VAMP planning to pregrasp or home | No | Yes |

E1 is incremental Cartesian control with IK. Motor torques and raw joint commands are outside this interface. Short motions interpolate approximately every 3 mm without collision avoidance. Tracking and contact can deflect the executed path. VAMP can plan a direct connection in joint space. The long moves impose no straight-line constraint on the fingertip.

E2 uses calibrated depth and a rendered robot mask inside the controller. The planner uses a two-view point cloud and can estimate carried points from visible red pixels near the closed fingers. The agent chooses the point, grasp direction and in-plane angle. The evaluator supplies no grasp candidate. Differences between E1 and E2 measure this entire assistance package. A planner-only claim would require matching perception and alignment across conditions. The separate [console probes](../scripts/robot_console.md) include cuRobo v2 fast and hand-calibrated controls. They do not contribute to these scores.

Record the VAMP adapter revision for E2. The original adapter applied a hard-coded Panda interval to all seven FR3 joints and reported every failure as joint 6. The [FR3 patch](../scripts/patches/vamp-fr3.patch) checks the FR3 limits on the start, IK candidates, supplied joint goals and returned waypoints. It preserves the Panda sampling distribution, collision spheres, observed obstacles and attachment checks. The final mesh audit is independent of these spheres. A solved path can still exceed the remaining simulation steps. Count planner solves, executed motions and task successes separately.

## Reference client and budget

The [local runner](../scripts/track_e.py) requests `gpt-6.3-astra` with low reasoning through the signed-in Codex runtime. Each decision starts a new ephemeral client with a fixed prompt, the current screenshot, a countdown and the previous state note of at most 400 characters. The agent returns up to eight clicks and one note. Model tools are disabled. The harness dispatches the clicks sequentially, waiting for the UI to settle between clicks. The next model observation arrives after the batch. Local browser requests are served in process.

Report this baseline as a Codex screenshot-and-click agent. It uses neither the native Computer Use API nor a specific Skydive client. The executable, model setting, concurrency, login route and network latency can influence results under a wall-clock cap.

The optional [Freefall runner](../scripts/track_e_freefall.py) uses Freefall's ChatGPT provider and command parser on Linux. It keeps one Codex app server per worker and starts a fresh ephemeral thread per decision. Its only model tool returns text through `freefall_commands`. The local runner accepts up to eight single left clicks and a final state note. Other commands reject the entire batch. The host desktop, microphone and OS input drivers are outside the experiment. Freefall reports the last token-usage event for each decision, which can omit earlier model calls. Keep the two clients in separate output directories.

- Start each task with empty memory. Use one trial per task and profile. Never select a best attempt.
- Allow 300 seconds from the first decision request, 32 decisions and 1050 simulation control steps. Clicks during a batch stop at the first applicable limit. The simulator is paused during inference. Rejected commands use time and decisions but advance no physics.
- A transport error allows one retry on the same screenshot within the original deadline. Keep infrastructure failures separate from evaluated trajectories. Record interruptions before resuming.
- The finish button, an empty click list, a decision or simulation cap, or timeout ends the episode. Timeouts score as failures even if a previous movement reached the goal. Keep the final physical flags and report unfiltered pose counts too.
- The time budget includes inference, UI interaction, IK, planning and execution. Reset, first render, offline auditing and process cleanup are outside the budget. Raw elapsed time may exceed 300 s during cleanup. The exported charged duration is capped at 300 s. The legacy timing schema puts end-to-end elapsed time in `plan_ms` with zero in the two unsplit columns. This field cannot isolate planning latency.

## Scoring and evidence

The final target center of mass must reach z ≥ 0.28 m and x ≤ 0.15 m in robot coordinates. Fetch counts this within budget. The original-protocol column adds final non-target displacement below 0.10 m. StrictCF also requires the approach disturbance check and zero prohibited mesh intersections in either phase.

Both finger contact forces must exceed 1 N for three consecutive control steps to mark the first stable grasp. The audit splits there, sharing the boundary frame. Before that point it excludes the grasp target. After that point it attaches the target mesh at the measured hand-relative pose. Slips or regrasping can invalidate this rigid attachment assumption. Report first stable contact, final stable contact, and the additional console pass requiring final contact and valid joint limits separately. Collision counts refer to affected tasks. Per-phase frame counts may include a shared boundary.

For the common per-task schema the phase indicators describe executed motion before and after the split. A trial without motion is an approach failure. Approach collisions take precedence, followed by retrieval collisions. With no such collision a missed goal while still holding the object is a retrieval failure. Loss or absence of grip is a grasp failure. Keep the termination reason separate from these buckets.

The screen evidence binds the initial screenshot and ordered mouse records, each containing the resulting screenshot SHA-256. Hash the initial PNG bytes followed by each compact, sorted-key JSON mouse record encoded as UTF-8 with no delimiter. The log counts completed decisions. Interrupted requests can consume additional usage. A matching digest checks consistency and does not authenticate the evaluator.

## Reproduction on Linux

Use Chrome, a working Codex login and a compatible build of the v2.1.0 protocol SDK with its example VAMP adapter. Set the asset root and example path to the local installation. Preflight runs the simulator and captures the initial screens without sending model requests.

```sh
python3 -m pip install '.[console,exact,protocol,vamp,track-e]'
export FETCHBENCH_ASSETS=/path/to/public52_assets
export PYTHONPATH=/path/to/fetchbench-protocol/examples
export OPENBLAS_NUM_THREADS=1 MUJOCO_GL=egl
out=runs/robot-console/track-e/reproduction
python3 scripts/track_e.py --output "$out" --preflight
```

The following run consumes the signed-in model quota. The reference run launched both `desk` profiles first, then distributed the other 102 trials over eight workers. Use a new directory for a new experiment. A completed marker skips that trial on resume.

```sh
python3 scripts/track_e.py --output "$out" --cases desk --profiles E1 &
python3 scripts/track_e.py --output "$out" --cases desk --profiles E2 &
for i in 0 1 2 3 4 5 6 7; do
  python3 scripts/track_e.py --output "$out" --shards 8 --shard "$i" --exclude desk > "$out/worker-$i.log" 2>&1 &
done
wait
python3 scripts/track_e_recheck.py "$out"
python3 scripts/track_e_report.py "$out"
```

### Freefall and FR3 reproduction

The second run used the [Freefall source](https://github.com/walidboulanouar/freefall/tree/d61d944c19eb80254e42f7c4b426fc69ef9b9e65) at `d61d944c19eb80254e42f7c4b426fc69ef9b9e65` and Python 3.13 for the provider. Set `FREEFALL_SRC` to that checkout's `src` directory and `FREEFALL_PYTHON` to its Python executable. The simulator continues to use the SDK interpreter. Use a clean SDK checkout at `3880b9488f06ef1f9e4c3ec91cbb35556d1677ec`. If the adapter already reports `fr3_all_joints_v1`, skip the patch step.

```sh
sdk=/path/to/fetchbench-protocol
git -C "$sdk" apply "$PWD/scripts/patches/vamp-fr3.patch"
export PYTHONPATH="$sdk/examples"
python3 -c 'from vamp_adapter import VAMPPlannerAdapter as V; assert V().identity()["joint_limits"] == "fr3_all_joints_v1"'
out=runs/robot-console/track-e/freefall-reproduction
mkdir -p "$out"
for profile in E1 E2; do
  for i in 0 1 2 3 4 5 6 7; do
    python3 scripts/track_e.py --output "$out" --profiles "$profile" --shards 8 --shard "$i" \
      --freefall-src "$FREEFALL_SRC" --freefall-python "$FREEFALL_PYTHON" \
      > "$out/worker-$profile-$i.log" 2>&1 &
  done
  wait
done
python3 scripts/track_e_recheck.py "$out"
python3 scripts/track_e_report.py "$out"
```

Changes across these two runs combine client, concurrency schedule and planner revision. To isolate a planner change, replay identical frozen requests with the same point cloud, target, start state, held points and sampler index.

### DeepSeek vision API on Linux

The [DeepSeek client](../scripts/track_e_deepseek.py) sends the same screenshot, task description, remaining time and state note to the [official Chat Completions API](https://api-docs.deepseek.com/api/create-chat-completion/). It requests JSON, original image detail and low reasoning effort. Each request is independent. The model receives no desktop tools, browser state or robot API. The harness checks all coordinates before dispatching any click. A truncated or malformed batch stops the trial and is marked `invalid_action` in the client log.

The [December 14 release](https://api-docs.deepseek.com/updates/) used the rolling model ID `deepseek-flash` for DeepSeek-V4.1-Flash-1214. Record the test date, returned model and fingerprint from `client.jsonl`. The alias alone cannot pin a future run to this revision.

Use the Linux simulator setup above. In a private terminal, run `python3 scripts/track_e_deepseek.py --configure` once to enter a key with echo disabled. It creates `~/.config/fetchbench/deepseek.key` with owner-only access and refuses to overwrite an existing file. The runner also accepts `DEEPSEEK_API_KEY` or `--deepseek-key-file /path/to/private/file`. An explicit file takes precedence over the environment. Never put a key in the command line or the repository.

The first command below checks the GUI locally. The second charges the DeepSeek account for two desk trials. Use a separate output directory for a full campaign and omit `--cases desk` to run all 52 tasks per profile. Keep smoke tests separate from the scored run.

```sh
out=runs/robot-console/track-e/deepseek-desk
python3 scripts/track_e.py --deepseek --output "$out" --cases desk --profiles E1 E2 --preflight
python3 scripts/track_e.py --deepseek --output "$out" --cases desk --profiles E1 E2
python3 scripts/track_e_recheck.py "$out"
python3 scripts/track_e_report.py "$out" --check-partial
```

Review the completed usage in `result.json`. Cached tokens are a subset of input tokens. Interrupted requests may still incur costs. The two full profiles use the same report command without `--check-partial`.

### DeepSeek direct and Freefall research runs

The [uncapped runner](../scripts/track_e_systems.py) uses one trial per public task and interface, 32 turns, at most eight single left clicks per turn and 1050 simulation ticks. Each policy sees the same fixed local 1440 × 840 window with external and wrist images. Both use Freefall's normalized 0–1000 coordinate convention before conversion to screenshot pixels. No agent receives privileged geometry, a browser DOM, a simulator API or host desktop access. The gesture executor accepts clicks only. Both runs use `deepseek-flash`.

- **Direct** uses [thinking enabled at max effort](https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/) and Chat Completions function calls. The client defines a single `cua` function, validates its arguments and dispatches each click and screenshot through [DeepSeek's DSH window API](https://github.com/deepseek-ai/deepseek-harness/tree/5cbf6b8d614020bb10f4c1343b0f26c61a40767f/packages/computer-use/cua) with a Linux simulator backend. This is an [external computer-use application](https://api-docs.deepseek.com/zh-cn/guides/computer_use/). It runs without the native desktop plugin. The client sends the whole tool history, including prior returned reasoning held in memory, on subsequent turns. A screenshot-only call can observe again. A final response with no tool call stops the episode.
- **Freefall** uses the [0.2.0 DeepSeek provider](https://github.com/walidboulanouar/freefall/blob/3353e6265c6103ae8f437257df86f4077e17bda8/src/freefall/providers/deepseek.py) and its planner loop, line parser, safety gate, notes, recent actions and repetition detection. The provider disables thinking, streams responses and uses the planner's 600-token cap. The [worker](../scripts/track_e_freefall_worker.py) posts complete commands while output is arriving. It supplies a fresh PNG at the turn boundary and a virtual click sink. The frame source has no continuous change counter. A third matching action sequence can trigger the planner's stuck stop. Drawing, asynchronous replanning, a separate decision model and post-task verification are off. This setup measures the Freefall planner on the benchmark console. It excludes voice, native screen capture and OS input latency. The earlier GPT Freefall run used only its provider and parser with a different control loop.

These are two system measurements. Effort, prompt, history, command language, client and streaming all vary. They do not isolate any individual effect. Infrastructure failures are archived separately before restarting an interrupted task. Transport retries before an action use the same input. Completed results are never reselected.

Use the [Linux setup and version constraints](../track_e/README.md) with your own DeepSeek credentials. The installer checks the VAMP adapter, DeepSeek window library and Freefall source against pinned SHA-256 digests. It uses Node 22 for DSH and a separate Python 3.13 interpreter for Freefall.

```sh
bash track_e/setup.sh e2 deepseek deepseek-freefall
export PYTHONPATH="$PWD/.venv/track-e-adapters"
python3 -m pytest -q tests/test_track_e_systems.py
```

The next two model runs incur API charges. Use separate sibling output directories. With `--shards 104`, shard indices 0 through 103 select one episode each, in manifest order with E1 followed by E2. The recorded run started the first pair of each system, then scheduled the remaining shards using 18 direct and nine Freefall workers. Concurrent uploads, inference and UI rendering affect the observed times. The serial commands below reproduce the task set with different load.

```sh
out=runs/robot-console/track-e
direct=$out/deepseek-1214-max-cua
fast=$out/deepseek-1214-freefall-fast
python3 scripts/track_e_systems.py --system direct --output "$direct"
python3 scripts/track_e_systems.py --system freefall --output "$fast"
python3 scripts/track_e_recheck.py "$direct"
python3 scripts/track_e_recheck.py "$fast"
python3 scripts/track_e_time_audit.py "$direct" "$fast"
```

The [time audit](../scripts/track_e_time_audit.py) checks per-click receipts and starting states, reports pixel differences and links to each trace. Elapsed time starts after the initial screenshot and includes inference, transport, live simulator work and final screen refresh. The stored click times distinguish the first input, first robot command and first observed motion. A retrospective deadline counts a success only if the entire episode ended before that deadline. A prefix includes only clicks fully acknowledged before the cutoff. A cutoff cannot predict how a policy given an explicit countdown would behave. No uncapped run is eligible for the 300-second export. Token estimates use the [Flash 1214 price schedule](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/) at response time for the December run and exclude unobserved usage.

### Verification

The [reporter](../scripts/track_e_report.py) checks each initial state pair, screenshot hashes, click and action logs, trajectory lengths and scores. It rejects mixed clients and mixed E2 adapter configurations. Use `--check-partial` to inspect completed trials without exporting. The final local HTML links to the underlying images and audits. Per-profile evidence includes the 52 task rows, recomputed summary, screen log and diagnostics. The local export has no maintainer signature, source attestation or public ranking. Public submissions still follow the [submission rules](../README.md#submit-a-result).

The [offline recheck](../scripts/track_e_recheck.py) resets each scene and recomputes kinematics, target and distractor flags and both mesh audits from saved positions. It uses the logged grasp split and the same SDK. The saved positions do not include forces or the exact intermediate attachment transform. Reconstructing that transform can change individual contact frames. The report preserves the original outcome and discloses disagreements. A flagged difference requires investigation before using a score.
