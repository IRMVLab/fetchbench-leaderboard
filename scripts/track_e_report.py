"""Check local GUI evidence and build a paired, unsigned FetchBench++ Track E report."""

import argparse
from collections import Counter
import hashlib
from html import escape
import json
from pathlib import Path
from statistics import median

import numpy as np

from partial_observation import CLOSED_LOOP_POLICIES, verify_partial_log
from validate_submission import (CATEGORIES, check_tasks, finite, public_tasks, read_json, require,
                                 schema_check, summarize)


PROFILES = {"E1": ("raw", "gui-basic"), "E2": ("vamp", "gui-vamp")}
UNCAPPED = {"deepseek_cua": "max", "deepseek_freefall": "disabled"}
OPS = {"step", "rotate", "open", "close"}
POLICY = CLOSED_LOOP_POLICIES["computer_use"]


def save(path, value):
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False, allow_nan=False) + "\n")


def lines(path):
    return [json.loads(line) for line in path.read_text().splitlines()] if path.exists() else []


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def check_trace(directory, run, diag):
    mouse = lines(directory / "mouse.jsonl")
    actions = lines(directory / "actions.jsonl")
    client = lines(directory / "client.jsonl")
    require(len(mouse) == len(client) == run["turns"], "missing decision or mouse event")
    require(len(actions) == run["commands"] == diag["attempts"], "command count mismatch")
    require(run["ticks"] == diag["ticks"], "tick count mismatch")
    with np.load(directory / "trajectory.npz", allow_pickle=False) as trajectory:
        q = trajectory["qpos"]
        require(q.ndim == 2 and q.shape[0] == run["ticks"] + 1 and q.shape[1] >= 9
                and np.isfinite(q).all(), "invalid trajectory")
    allowed = OPS if run["profile"] == "E1" else OPS | {"approach", "home", "align"}
    ticks = 0
    for i, event in enumerate(actions, 1):
        require(event["sequence"] == i and event["source"] == "screen"
                and event["action"]["op"] in allowed, "invalid robot command")
        require(ticks <= event["ticks"] <= 1050 and (event["ticks"] == ticks) == bool(event["error"]),
                "unexpected simulation step count")
        ticks = event["ticks"]
    require(ticks == run["ticks"], "unlogged motion")
    trace = hashlib.sha256((directory / "screen-000.png").read_bytes())
    clicks = commands = 0
    usage = Counter()
    for i, (event, answer) in enumerate(zip(mouse, client), 1):
        require(i == event["turn"] == answer["turn"] and event["clicks"] == answer["decision"]["clicks"],
                "decision and mouse event disagree")
        require(0 <= event["executed"] <= len(event["clicks"]) <= 8, "invalid click count")
        for pt in event["clicks"]:
            require(set(pt) == {"x", "y"} and type(pt["x"]) == type(pt["y"]) == int
                    and 0 <= pt["x"] < 1440 and 0 <= pt["y"] < 840, "invalid click")
        require(0 <= event["commands"] - commands <= event["executed"], "command without a click")
        clicks += event["executed"]
        commands = event["commands"]
        require(commands <= len(actions) and event["ticks"] == (actions[commands-1]["ticks"] if commands else 0),
                "command and mouse logs disagree")
        require(digest(directory / f"screen-{i:03d}.png") == event["sha256"], "screenshot mismatch")
        trace.update(json.dumps(event, sort_keys=True, separators=(",", ":")).encode())
        usage.update(answer["usage"])
    require(commands == len(actions) and dict(usage) == run["usage"], "missing commands or usage")
    evidence = dict(mode=PROFILES[run["profile"]][1], end=run["reason"], turns=len(mouse),
                    clicks=clicks, commands=commands, ticks=ticks, trace_sha256=trace.hexdigest())
    return evidence, actions, hashlib.sha256(q[0].tobytes()).hexdigest()


def score(run, diag, evidence):
    audit = diag["audit"]
    app_ok = diag["ticks"] > 0
    ret_ok = "retrieval" in audit
    app_col = audit["approach"]["col_steps"] > 0
    ret_col = audit.get("retrieval", {}).get("col_steps", 0) > 0
    flags = dict(z=diag["lift"], x=diag["retrieved"], e=diag["disturbance_ok"],
                 approach_e=diag["approach_disturbance_ok"])
    timed_out = run["reason"] == "timeout"
    fetch = flags["z"] and flags["x"] and not timed_out
    strict = fetch and flags["e"] and flags["approach_e"] and not (app_col or ret_col)
    limits = any(a["limit_violated"] for a in audit.values())
    require(run["passed"] == (diag["pilot_pass"] and not timed_out) == (strict and diag["holding"] and not limits),
            "console pass disagrees with evaluator")
    if strict:
        bucket = "success"
    elif not app_ok:
        bucket = "approach_plan_fail"
    elif app_col or not flags["approach_e"]:
        bucket = "approach_collision"
    elif ret_ok and (ret_col or not flags["e"]):
        bucket = "retrieval_collision"
    elif diag["holding"]:
        bucket = "retrieval_plan_fail"
    else:
        bucket = "physical_grasp_slip"
    wall = 300000 if timed_out else round(1000 * run["elapsed_s"])
    if run.get("source") in UNCAPPED:
        require(run.get("wall_budget_s", 0) is None and not timed_out and run["elapsed_s"] >= 0
                and run.get("reasoning_effort") == UNCAPPED[run["source"]], "invalid uncapped episode")
    else:
        require((run["elapsed_s"] >= 300) if timed_out else (wall <= 300000), "inconsistent clock")
    return dict(scene_name=run["scene_name"], task_id=run["task_id"], category=run["category"],
                official_success=fetch, official_zxe=fetch and flags["e"], strict_cf_success=strict,
                pure_approach_ok=app_ok, pure_retrieval_ok=ret_ok, grasp_contact_ok=run["grasped"],
                retract_contact_ok=diag["holding"], app_gt_mesh_col=app_col, ret_gt_mesh_col=ret_col,
                failure_bucket=bucket, eval_flags=flags, screen_eval=evidence, settle_diag=diag["settling"],
                build_ms=0, ik_ms=0, plan_ms=wall, total_wall_ms=wall)


def read_episode(root, path, profile):
    run = read_json(path)
    require(run["profile"] == profile and run["source"] in ("codex", "freefall", "deepseek", *UNCAPPED)
            and (path.parents[2].name == "deepseek") == (run["source"] in ("deepseek", *UNCAPPED))
            and path.parent.name == run["case"]
            and Path(run["episode"]).name == run["episode"], "unexpected episode path or source")
    directory = path.parent / run["episode"]
    diag = read_json(directory / "diagnostics.json")
    require(diag["mode"] == PROFILES[profile][0] and diag["mesh_source"] == "fetchbench_collision_coacd"
            and not diag["settling"]["dropped"], "unexpected console setup")
    require(all(run[k] == diag[k] for k in ("scene_name", "task_id", "holding"))
            and run["grasped"] == (diag["grasp_frame"] is not None)
            and run["fetched"] == (diag["lift"] and diag["retrieved"])
            and run["colliding_frames"] == sum(phase["col_steps"] for phase in diag["audit"].values()),
            "result and diagnostics disagree")
    require(run["reason"] == diag["end"] or (run["reason"] == "timeout" and diag["end"] == "finish"),
            "termination mismatch")
    evidence, actions, initial = check_trace(directory, run, diag)
    row = score(run, diag, evidence)
    details = dict(path=directory.relative_to(root).as_posix(), initial=initial, model=run["model"],
                   source=run["source"], vamp_identity=diag.get("vamp_identity"),
                   sdk=diag["protocol_sdk"], backend=diag["backend"], elapsed_s=run["elapsed_s"],
                   passed=run["passed"], usage=run["usage"], colliding_frames=run["colliding_frames"],
                   limit_violation=any(a["limit_violated"] for a in diag["audit"].values()),
                   ops=Counter(a["action"]["op"] for a in actions),
                   errors=Counter(a["action"]["op"] for a in actions if a["error"]),
                   step_budget_rejections=sum(a["error"] == "本动作超出剩余仿真步数，请结束本次尝试"
                                              for a in actions),
                   planner=Counter(p["reason"] for p in diag["planning"]))
    return row, details


def collect(root):
    registry = public_tasks()
    groups = {}
    for profile in PROFILES:
        group = {}
        paths = (path for provider in ("codex", "deepseek")
                 for path in (root / provider / profile).glob("*/result.json"))
        for path in sorted(paths):
            row, detail = read_episode(root, path, profile)
            key = row["scene_name"], row["task_id"]
            require(key not in group and registry.get(key) == row["category"], f"unknown or repeated {key}")
            group[key] = row, detail
        groups[profile] = group
    a, b = groups.values()
    for key in a.keys() & b.keys():
        require(a[key][1]["initial"] == b[key][1]["initial"], f"different initial states for {key}")
        b[key][1]["camera_deltas_vs_e1"] = camera_deltas(root / a[key][1]["path"], root / b[key][1]["path"])
    for field in ("model", "sdk", "backend", "source"):
        require(len({d[field] for group in groups.values() for _, d in group.values()}) <= 1,
                f"mixed {field} across trials")
    require(len({json.dumps(d["vamp_identity"], sort_keys=True) for _, d in b.values()}) <= 1,
            "mixed VAMP configurations across E2 trials")
    return groups


def camera_deltas(left, right):
    from PIL import Image
    stats = {}
    for view in ("external", "wrist"):
        a, b = (np.asarray(Image.open(path / f"000-{view}.png"), dtype=np.int16) for path in (left, right))
        require(a.shape == b.shape == (512, 512, 3), "unexpected initial image size")
        delta = np.abs(a - b).max(axis=2)
        stats[view] = dict(changed_pixels=int(np.count_nonzero(delta)), max_channel_delta=int(delta.max()))
    return stats


def aggregate(group):
    rows, details = zip(*group.values())
    info = dict(n=len(rows), source=details[0]["source"], vamp_identity=details[0]["vamp_identity"],
                grasp=sum(r["grasp_contact_ok"] for r in rows),
                hold=sum(r["retract_contact_ok"] for r in rows),
                fetch=sum(r["official_success"] for r in rows),
                zxe=sum(r["official_zxe"] for r in rows),
                strict=sum(r["strict_cf_success"] for r in rows), confirmed=sum(d["passed"] for d in details),
                pose=sum(r["eval_flags"]["z"] and r["eval_flags"]["x"] for r in rows),
                physical_strict=sum(all(r["eval_flags"].values()) and not r["app_gt_mesh_col"]
                                    and not r["ret_gt_mesh_col"] for r in rows),
                collision=sum(d["colliding_frames"] > 0 for d in details),
                approach_collision=sum(r["app_gt_mesh_col"] for r in rows),
                retrievals=sum(r["pure_retrieval_ok"] for r in rows),
                retrieval_collision=sum(r["ret_gt_mesh_col"] for r in rows),
                fetched_with_collision=sum(r["official_success"] and d["colliding_frames"] > 0
                                           for r, d in group.values()),
                violations=sum(d["limit_violation"] for d in details),
                timeout=sum(r["screen_eval"]["end"] == "timeout" for r in rows),
                step_budget_blocked=sum(d["step_budget_rejections"] > 0 for d in details),
                step_budget_rejections=sum(d["step_budget_rejections"] for d in details),
                ticks_med=median(r["screen_eval"]["ticks"] for r in rows),
                no_motion=sum(r["screen_eval"]["ticks"] == 0 for r in rows),
                wall_med_s=median(r["total_wall_ms"] for r in rows) / 1000,
                turns_med=median(r["screen_eval"]["turns"] for r in rows),
                end=Counter(r["screen_eval"]["end"] for r in rows))
    for field in ("turns", "clicks", "commands", "ticks"):
        info[field] = sum(r["screen_eval"][field] for r in rows)
    for field in ("usage", "ops", "errors", "planner"):
        counts = Counter()
        for detail in details:
            counts.update(detail[field])
        info[field] = counts
    return info


def export_profile(root, profile, group):
    require(all(d.get("source") not in UNCAPPED for _, d in group.values()),
            "uncapped research runs cannot be exported as 300-second submissions")
    dest = root / "evidence" / profile
    tasks = [r for r, _ in group.values()]
    meta = dict(track="computer_use", mode=PROFILES[profile][1], timeout_s=300)
    finite(tasks)
    schema_check("per_task", tasks)
    check_tasks(tasks, meta)
    summary = summarize(tasks)
    schema_check("summary", summary)
    screen = {"policy": POLICY, "tasks": {
        f"{scene}__t{task}": dict(policy=POLICY, cameras=["screen"], queries=r["screen_eval"]["turns"],
                                  sha256=r["screen_eval"]["trace_sha256"])
        for (scene, task), (r, _) in group.items()
    }}
    verify_partial_log(screen, tasks, meta["track"])
    dest.mkdir(parents=True, exist_ok=True)
    save(dest / "summary.json", summary)
    save(dest / "screen_log.json", screen)
    save(dest / "per_task.json", tasks)
    save(dest / "details.json", [dict(scene_name=s, task_id=t, **detail)
                                for (s, t), (_, detail) in group.items()])


def paired(groups):
    a, b = groups.values()
    outcomes = {}
    for key in ("grasp_contact_ok", "official_success", "strict_cf_success"):
        counts = Counter()
        for task in a:
            left, right = a[task][0][key], b[task][0][key]
            counts["both" if left and right else "E1" if left else "E2" if right else "neither"] += 1
        outcomes[key] = dict.fromkeys(("both", "E1", "E2", "neither"), 0) | counts
    return outcomes


LABELS = {"on_table": "桌面", "in_basket": "篮筐", "on_shelf": "货架", "in_drawer": "抽屉"}


def cell(item):
    row, detail = item
    evidence = row["screen_eval"]
    links = escape(detail["path"], quote=True)
    parts = []
    for field, label in [("grasp_contact_ok", "抓住"), ("official_success", "取回"),
                         ("app_gt_mesh_col", "接近碰撞"), ("ret_gt_mesh_col", "撤回碰撞")]:
        if row[field]:
            parts.append(label)
    if not evidence["ticks"]:
        parts.append("未移动")
    if detail["limit_violation"]:
        parts.append("关节越限")
    if row["strict_cf_success"] and not row["retract_contact_ok"]:
        parts.append("终局未夹持")
    if evidence["end"] == "timeout":
        parts.append("超时")
        if row["eval_flags"]["z"] and row["eval_flags"]["x"]:
            parts.append("位置达标")
    label = " · ".join(parts) or "未抓住"
    result = "<b>StrictCF ✓</b> " if row["strict_cf_success"] else ""
    clicks = evidence["clicks"]
    turns = evidence["turns"]
    return (f'<td>{result}{label}<br><small>{turns} 轮 · {clicks} 点击 · {row["total_wall_ms"]/1000:g} s'
            f' · <a href="{links}/screen-000.png">初始</a> <a href="{links}/screen-{turns:03d}.png">终局</a>'
            f' <a href="{links}/diagnostics.json">审计</a> <a href="{links}/">全部记录</a></small></td>')


def render(root, groups, stats, pairs):
    a, b = groups.values()
    spec = next(iter(a.values()))[1]
    freefall = spec["source"] == "freefall"
    client = {"deepseek": "DeepSeek 官方视觉 API", "freefall": "Freefall · Codex 应用登录",
              "codex": "Codex 应用登录"}[spec["source"]]
    usage_note = ("Freefall 仅返回每轮最后一次模型响应的用量。下表未覆盖全部调用，不能用于推算总额度。"
                  if freefall else "用量只统计返回完整结果的决策，包含输入缓存，未计入被中止的请求。")
    limits = (stats["E2"]["vamp_identity"] or {}).get("joint_limits")
    planner_note = ("以 FR3 七关节限位检查起点、候选终点和整条输出路径。VAMP 仍使用 Panda 采样器和碰撞球。"
                    if limits == "fr3_all_joints_v1" else "本次记录没有标注 FR3 七关节限位修复。")
    out = ['''<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>FetchBench++ · Track E</title>
<style>
body{font:16px/1.6 system-ui,sans-serif;color:#152d27;background:#fafbf9;margin:auto;max-width:1100px;padding:3vw}
h1,h2{line-height:1.2;letter-spacing:-.02em}h2{margin-top:2em}small,p{color:#465953}small{font-size:13px}
a,b{color:#046046}a{margin-right:.24em;text-underline-offset:3px}table{width:100%;border-collapse:collapse}
th,td{text-align:left;border-bottom:1px solid #dae3dd;padding:10px 8px;font-variant-numeric:tabular-nums}
th{background:#e9efe9;position:sticky;top:0}tr:hover{background:#eff5ee}
section{overflow-x:auto}em{font-size:12px;letter-spacing:.1em;font-style:normal;color:#046046;font-weight:700}
</style><em>FETCHBENCH++　/　TRACK E　·　LOCAL EVALUATION</em><h1>截图操作机械臂</h1>''',
           f'<p>{escape(spec["model"])} · {client} · low · MuJoCo · SDK {escape(spec["sdk"])}。'
           '公开 52 题，每种界面各一次。两组初始状态逐一配对。仅作本地研究，未经排行榜签名验证。</p>',
           '<p>E1 使用增量直线移动、旋转、开合和底层 IK。E2 另加像素选点、深度辅助对齐和 VAMP 预抓与回位。'
           f'{planner_note}两组均通过截图和鼠标坐标操作，未调用原生 Computer Use API。每题 300 秒、32 轮、1050 仿真步。</p>',
           '<section><table><tr><th>界面</th><th>抓住</th><th>结束仍持有</th><th>Fetch</th><th>+ e</th>'
           '<th>StrictCF</th><th>另需夹持且未越限</th><th>有碰撞</th><th>超时</th><th>未移动</th></tr>']
    for name, s in stats.items():
        out.append(f'<tr><td><a href="evidence/{name}/summary.json">{name}</a></td>' +
                   ''.join(f'<td>{s[k]}/52</td>' for k in ("grasp", "hold", "fetch", "zxe", "strict",
                                                          "confirmed", "collision", "timeout", "no_motion")) + '</tr>')
    out.append('</table></section><p>抓住要求双指对目标的接触力连续 3 步均超过 1 N。Fetch 要求按时达到高度和回撤阈值。'
               '+ e 加入终局干扰物位移限制。StrictCF 还检查接近过程中的干扰和两阶段网格碰撞。超时和碰撞可能重叠。'
               '额外一列在 StrictCF 的基础上，还要求终局保持夹持、仿真记录全程未越限。'
               '碰撞审计自第一次稳定抓持起按刚性附着估计物体轨迹，松脱或重抓后可能与实际位置有偏差。</p>')
    if (root / "joint_limits.json").exists():
        out.append('<p><a href="joint_limits.json">关节越限逐题复核</a>记录仿真中最大越限对应的动作、时刻和关节。'
                   '仿真控制器的跟踪误差和接触都可能使实际运动偏离规划指令。</p>')
    out.append(f'<p>按最终物理位置单独计算 z∧x，E1 为 {stats["E1"]["pose"]}/52，E2 为 {stats["E2"]["pose"]}/52。'
               f'按终局物理状态、干扰和网格审计计算，E1 为 {stats["E1"]["physical_strict"]}/52，'
               f'E2 为 {stats["E2"]["physical_strict"]}/52。这两项诊断包含已经取回但未在截止前结束的回合。'
               '上表 Fetch 和 StrictCF 均将超时计作失败。</p>')
    out.append('<h2>同题比较</h2><table><tr><th>指标</th><th>两组都达到</th><th>仅 E1</th><th>仅 E2</th><th>两组都未达到</th></tr>')
    for key, name in [("grasp_contact_ok", "抓住"), ("official_success", "Fetch"), ("strict_cf_success", "StrictCF")]:
        out.append(f'<tr><td>{name}</td>' + ''.join(f'<td>{pairs[key][k]}</td>' for k in ("both", "E1", "E2", "neither")) + '</tr>')
    out.append('</table><h2>碰撞发生在哪一段</h2><section><table><tr><th>界面</th><th>接近碰撞</th>'
               '<th>进入撤回</th><th>撤回碰撞</th><th>取回但碰撞</th><th>关节越限</th></tr>')
    for name, s in stats.items():
        out.append(f'<tr><td>{name}</td><td>{s["approach_collision"]}/52</td><td>{s["retrievals"]}/52</td>'
                   f'<td>{s["retrieval_collision"]}/52</td><td>{s["fetched_with_collision"]}/52</td>'
                   f'<td>{s["violations"]}/52</td></tr>')
    out.append('</table></section><p>以第一次稳定抓持为界，其后有运动记录即计为进入撤回。'
               '同一回合可能在两个阶段都发生碰撞。两组进入撤回的次数不同，撤回碰撞数只描述各组在整套任务上的表现。</p>')
    out.append('<h2>按场景拆分</h2><table><tr><th>场景</th><th>界面</th><th>抓住</th><th>Fetch</th>'
               '<th>StrictCF</th><th>有碰撞</th><th>超时</th></tr>')
    for cat, count in CATEGORIES.items():
        for name, group in groups.items():
            s = aggregate({k: item for k, item in group.items() if item[0]["category"] == cat})
            out.append(f'<tr><td>{LABELS[cat]}</td><td>{name}</td>' +
                       ''.join(f'<td>{s[k]}/{count}</td>' for k in ("grasp", "fetch", "strict", "collision", "timeout")) + '</tr>')
    out.append(f'</table><h2>决策与执行</h2><p>{usage_note}</p><section><table><tr><th>界面</th><th>完成决策</th><th>鼠标点击</th>'
               '<th>指令尝试</th><th>被拒指令</th><th>中位耗时</th><th>输入 tokens</th><th>输出 tokens</th></tr>')
    for name, s in stats.items():
        out.append(f'<tr><td><a href="evidence/{name}/details.json">{name}</a></td><td>{s["turns"]}</td>'
                   f'<td>{s["clicks"]}</td><td>{s["commands"]}</td><td>{sum(s["errors"].values())}</td>'
                   f'<td>{s["wall_med_s"]:.1f} s</td><td>{s["usage"].get("input_tokens", 0):,}</td>'
                   f'<td>{s["usage"].get("output_tokens", 0):,}</td></tr>')
    s = stats["E2"]
    out.append(f'</table></section><p>VAMP 返回有效路径 {s["planner"].get("solved", 0)} 次，共收到 '
               f'{sum(s["planner"].values())} 次规划请求。有效路径仍可能因仿真步数不足而未执行。'
               '<a href="comparison.json">汇总数据</a></p>')
    out.append('<details><summary>VAMP 求解结果明细</summary><ul>' +
               ''.join(f'<li>{escape(reason)}　{count} 次</li>' for reason, count in sorted(s["planner"].items())) +
               '</ul></details>')
    out.append('<p>' + '。'.join(
        f'{name} 的仿真步数中位数为 {s["ticks_med"]:g}/1050，{s["step_budget_blocked"]} 题出现剩余步数不足，'
        f'共拒绝 {s["step_budget_rejections"]} 次动作' for name, s in stats.items()) +
        '。被拒动作不推进仿真，仍可尝试更短的动作。步数不足和 300 秒超时分开统计。</p>')
    differences = [delta for _, detail in b.values() for delta in detail["camera_deltas_vs_e1"].values()]
    out.append('<h2>复核</h2><p>每对初始仿真位置逐项相同。两路相机各有 52 对初始图像，'
               f'每幅 512 × 512 图像最多有 {max(d["changed_pixels"] for d in differences)} 个像素不同，'
               f'单通道最大差值为 {max(d["max_channel_delta"] for d in differences)}/255。'
               '每个回合均核对了点击、动作、截图哈希和轨迹长度。</p>')
    if (root / "run_config.json").exists():
        out.append('<a href="run_config.json">实验配置和版本</a>')
    if (root / "recheck.json").exists():
        totals = read_json(root / "recheck.json")["totals"]
        out.append(f'<p>按每题独立审计，从 {totals["episodes"]} 个回合的 {totals["states"]:,} 帧位置记录重建物理状态。'
                   f'{totals["changed_flags"]} 个回合的判定存在差异，{totals["changed_frame_counts"]} 个回合的碰撞帧数有差异。'
                   '原始评分保持不变。<a href="recheck.json">逐回合复核</a></p>')
    if (root / "recheck_shared_auditor.json").exists():
        out.append('<p>另保留了<a href="recheck_shared_auditor.json">跨回合共用审计器的复核</a>。'
                   '该运行与逐题独立审计的差异仅用于排查复现问题。</p>')
    out.append('<h2>52 对回合</h2><table><tr><th>场景与任务</th><th>E1 · 基础界面</th><th>E2 · VAMP 辅助</th></tr>')
    for key, cat in public_tasks().items():
        out.append(f'<tr><td>{LABELS[cat]} · t{key[1]}<br><small>{escape(key[0])}</small></td>'
                   f'{cell(a[key])}{cell(b[key])}</tr>')
    out.append('</table></html>')
    (root / "report.html").write_text("\n".join(out))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path, help="the --output directory used by track_e.py")
    parser.add_argument("--check-partial", action="store_true", help="check completed trials without exporting")
    args = parser.parse_args()
    groups = collect(args.root)
    stats = {profile: aggregate(group) if group else {"n": 0} for profile, group in groups.items()}
    print(json.dumps(stats, indent=2))
    if args.check_partial:
        return
    require(all(len(group) == 52 for group in groups.values()), "incomplete campaign, need both sets of 52")
    for profile, group in groups.items():
        export_profile(args.root, profile, group)
    pairs = paired(groups)
    save(args.root / "comparison.json", dict(profiles=stats, paired=pairs, signed=False))
    render(args.root, groups, stats, pairs)


if __name__ == "__main__":
    main()
