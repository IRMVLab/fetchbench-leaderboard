"""Retrospective completion deadlines for uncapped Track E recordings. No submission export."""
import argparse
from collections import Counter
from datetime import datetime, timedelta, timezone
from html import escape
from pathlib import Path
from statistics import median
import math

import numpy as np

from track_e_report import UNCAPPED, aggregate, camera_deltas, cell, collect, digest, lines, read_json, require, save

DEADLINES = (60, 120, 300, 600, 900, 1200, 1800, 2400, 3600)
BEIJING = timezone(timedelta(hours=8))


def estimated_yuan(turn):
    # Flash 1214 rates. Response receipt approximates billing time on these December weekdays.
    stamp = datetime.fromisoformat(turn["api"]["received_utc"]).astimezone(BEIJING)
    peak = stamp.weekday() < 5 and (9 <= stamp.hour < 12 or 14 <= stamp.hour < 18)
    usage = turn["usage"]
    hit = usage.get("cached_input_tokens", 0)
    miss = usage["input_tokens"] - hit
    require(hit >= 0 and miss >= 0, "invalid token split")
    return (hit * .02 + miss + usage["output_tokens"] * 4) * (2 if peak else 1) / 1e6


def distribution(values):
    values = sorted(v for v in values if v is not None)
    info = dict(n=len(values), median=None, p90=None, maximum=None)
    if values:
        info.update(median=round(median(values), 4), p90=round(values[math.ceil(.9 * len(values))-1], 4),
                    maximum=round(values[-1], 4))
    return info


def deadline(rows, limit):
    # The original runner checks >= deadline before accepting the episode.
    completed = [r for r in rows if limit is None or r["elapsed_s"] < limit]
    return dict(seconds=limit, n=len(rows), completed=len(completed), late=len(rows)-len(completed),
                begun_motion=sum(r["first_motion_s"] is not None and
                                 (limit is None or r["first_motion_s"] < limit) for r in rows),
                **{k: sum(r[k] for r in completed) for k in ("grasp", "fetch", "strict", "confirmed")})


def inspect_episode(root, profile, item):
    row, detail = item
    folder = root / detail["path"]
    config = read_json(folder / "run_config.json")
    src = detail["source"]
    require(src in UNCAPPED and src == config["source"] and config["wall_budget_s"] is None
            and config["turn_limit"] == 32 and config["tick_limit"] == 1050
            and digest(folder / "screen-000.png") == config["initial_sha256"], "invalid configuration")
    turns, mouse = lines(folder / "client.jsonl"), lines(folder / "mouse.jsonl")
    require(0 < len(turns) <= 32 and mouse[-1]["elapsed_s"] == detail["elapsed_s"], "invalid turns or timer")
    direct = src == "deepseek_cua"
    if direct:
        cfg = config["settings"]
        require(cfg["reasoning_effort"] == "max" and cfg["thinking"]["type"] == "enabled"
                and cfg["tools"][0]["function"]["name"] == "cua", "wrong direct mode")
    else:
        require(config["thinking"] == "disabled" and config["stream"], "wrong Freefall mode")
    receipts = []
    previous, count, ticks, early = 0., 0, 0, 0
    for t, m in zip(turns, mouse):
        api = t["api"]
        if direct:
            require(api["reasoning_effort"] == "max" and api["images"] == t["turn"], "wrong history")
            if m["clicks"]:
                require(api["call_ids"] and api["finish_reason"] == "tool_calls", "missing tool call")
        else:
            require(api["thinking"] == "disabled" and api["stream"], "expected Freefall streaming")
        require(api.get("response_model") == detail["model"] and
                previous <= api["start_s"] <= api["end_s"] <= m["elapsed_s"] == t["elapsed_s"],
                "inconsistent timing or model")
        require(len(m["receipts"]) == m["executed"] == len(m["clicks"]) <= len(t["grid"]) <= 8,
                "missing dispatch receipt")
        last = api["end_s"] if direct else api["start_s"]
        for point, click, receipt in zip(t["grid"], m["clicks"], m["receipts"]):
            require(point and all(type(point[k]) is int and 0 <= point[k] <= 1000 and
                                  int(min(999, point[k])/1000*size) == click[k]
                                  for k, size in (("x", 1440), ("y", 840))), "coordinate mismatch")
            require(last <= receipt["start_s"] <= receipt["elapsed_s"] <= m["elapsed_s"]
                    and count <= receipt["commands"] <= count+1 and ticks <= receipt["ticks"] <= 1050,
                    "inconsistent dispatch")
            last = receipt["elapsed_s"]
            count, ticks = receipt["commands"], receipt["ticks"]
            receipts.append(receipt)
            early += receipt["start_s"] < api["end_s"]
        require((count, ticks) == (m["commands"], m["ticks"]), "missing motion receipt")
        previous = m["elapsed_s"]
    motion = next((r["elapsed_s"] for r in receipts if r["ticks"]), None)
    command = next((r["elapsed_s"] for r in receipts if r["commands"]), None)
    first = receipts[0]["start_s"] if receipts else None
    data = dict(profile=profile, case=folder.parent.name, scene_name=row["scene_name"], task_id=row["task_id"],
                path=detail["path"], start=config["started_utc"], first_click_s=first,
                first_command_s=command, first_motion_s=motion, elapsed_s=detail["elapsed_s"],
                grasp=row["grasp_contact_ok"], hold=row["retract_contact_ok"], fetch=row["official_success"],
                zxe=row["official_zxe"], strict=row["strict_cf_success"], confirmed=detail["passed"],
                collision=bool(detail["colliding_frames"]), violation=detail["limit_violation"],
                end=row["screen_eval"]["end"], turns=len(turns), clicks=len(receipts), commands=count,
                ticks=ticks, clicks_before_response_end=early,
                estimated_cny=round(sum(estimated_yuan(t) for t in turns), 8),
                trace_sha256=row["screen_eval"]["trace_sha256"])
    if not direct:
        data["freefall_status"] = read_json(folder / "freefall.json")["status"]
    data["prefix"] = {}
    for cap in DEADLINES:
        at = [r for r in receipts if r["elapsed_s"] < cap]
        data["prefix"][str(cap)] = dict(closed=data["elapsed_s"] < cap, clicks=len(at),
                                        commands=at[-1]["commands"] if at else 0,
                                        ticks=at[-1]["ticks"] if at else 0)
    return data, turns


def analyze(root, groups):
    output = {}
    for profile, group in groups.items():
        require(len(group) == 52, f"{root}/{profile} incomplete")
        rows, requests = [], []
        for item in group.values():
            record, turns = inspect_episode(root, profile, item)
            rows.append(record)
            requests.extend(turns)
        stats = aggregate(group)
        stats["timing"] = {key: distribution(r[key] for r in rows)
                           for key in ("elapsed_s", "first_click_s", "first_command_s", "first_motion_s")}
        stats["timing"]["request_s"] = distribution(t["api"]["end_s"] - t["api"]["start_s"] for t in requests)
        stats["timing"]["first_token_s"] = distribution(t["api"].get("ttft_s") for t in requests)
        stats["deadlines"] = [deadline(rows, cap) for cap in (*DEADLINES, None)]
        stats["api"] = dict(fingerprints=Counter(str(t["api"].get("fingerprint")) for t in requests),
                            reasoning_tokens=sum(t["api"].get("reasoning_tokens") or 0 for t in requests),
                            function_calls=sum(len(t["api"].get("call_ids", ())) for t in requests),
                            invalid_batches=sum(bool(t["api"].get("invalid_action")) for t in requests),
                            retries=sum(t["api"]["retries"] for t in requests),
                            missing_usage=sum(not t["usage"]["input_tokens"] for t in requests),
                            truncated_streams=sum(bool(t["api"].get("truncated_stream")) for t in requests),
                            estimated_cny=round(sum(estimated_yuan(t) for t in requests), 6))
        stats["freefall_status"] = Counter(r["freefall_status"] for r in rows if "freefall_status" in r)
        stats["early_clicks"] = sum(r["clicks_before_response_end"] for r in rows)
        output[profile] = dict(summary=stats, episodes=rows)
    return output


def make_report(root):
    groups = collect(root)
    result = analyze(root, groups)
    recheck = read_json(root / "recheck.json")
    require(recheck["totals"]["episodes"] == 104 and
            {(r["profile"], r["scene_name"], r["task_id"]) for r in recheck["episodes"]} ==
            {(p, scene, task) for p in groups for scene, task in groups[p]}, "incomplete offline recheck")
    aborted = list((root / "infrastructure").glob("*/*/*/client.jsonl"))
    excluded = [t for f in aborted for t in lines(f)]
    result["audit"] = dict(recheck=recheck["totals"], interrupted=len(aborted),
                           interrupted_logged_cny=sum(estimated_yuan(t) for t in excluded))
    save(root / "time_audit.json", result)
    return groups, result


def compare_starts(roots, entries):
    from PIL import Image
    pairs = []
    for profile, group in entries[0][2].items():
        for key in group:
            left, right = [g[profile][key][1] for _, _, g, _ in entries]
            for field in ("initial", "sdk", "backend", "vamp_identity", "model"):
                require(left[field] == right[field], f"mismatched {field}")
            a, b = roots[0] / left["path"], roots[1] / right["path"]
            frames = [np.asarray(Image.open(path / "screen-000.png").convert("RGB"), dtype=np.int16)
                      for path in (a, b)]
            require(all(image.shape == (840, 1440, 3) for image in frames), "unexpected resolution")
            diff = np.abs(frames[0] - frames[1]).max(axis=2)
            pairs.append(dict(profile=profile, scene_name=key[0], task_id=key[1], qpos_sha256=left["initial"],
                              changed_pixels=int(np.count_nonzero(diff)), max_channel_delta=int(diff.max()),
                              cameras=camera_deltas(a, b)))
    return dict(count=len(pairs), pixel_identical=sum(p["changed_pixels"] == 0 for p in pairs),
                max_channel_delta=max(p["max_channel_delta"] for p in pairs),
                max_changed_pixels=max(p["changed_pixels"] for p in pairs), pairs=pairs)


def render(destination, entries, starts):
    sections, overview, table, notes = [], [], [], []
    for label, folder, groups, report in entries:
        rel = escape(folder.relative_to(destination).as_posix(), quote=True)
        for p, group in groups.items():
            stats = report[p]["summary"]
            timing = stats["timing"]
            name = f"{label} · {p}"
            facts = [stats["n"]-stats["no_motion"], stats["grasp"], stats["fetch"], stats["strict"],
                     stats["confirmed"], stats["collision"]]
            overview.append(f"<tr><th>{name}</th>" + "".join(f"<td>{n}</td>" for n in facts)
                            + "".join(f'<td>{timing[k]["median"] if timing[k]["n"] else "—"}</td>'
                                      for k in ("first_click_s", "elapsed_s")) + "</tr>")
            d = stats["deadlines"]
            table.append(f"<tr><th>{name}</th>" +
                         "".join(f'<td>{r["completed"]} / {r["strict"]}</td>' for r in d) + "</tr>")
            body = []
            for (scene, task), item in sorted(group.items()):
                detail = cell(item).replace('href="', f'href="{rel}/')
                body.append(f"<tr><th>{escape(scene)} · {task}</th>{detail}</tr>")
            sections.append(f'<details><summary>{name} · 52 题</summary><table>{"".join(body)}</table></details>')
        audit = report["audit"]
        check = audit["recheck"]
        cost = sum(report[p]["summary"]["api"]["estimated_cny"] for p in groups)
        notes.append(f'<li>{label}　已记录用量估算 ¥{cost:.2f}，另有 {audit["interrupted"]} 次基础设施中断。'
                     f'离线核验 {check["states"]:,} 个状态，{check["changed_flags"]} 题判定有差异。'
                     f' <a href="{rel}/time_audit.json">逐题时间与用量</a> · <a href="{rel}/recheck.json">轨迹复核</a></li>')
    head = "".join(f"<th>{s}s</th>" for s in DEADLINES) + "<th>无限时</th>"
    html = f"""<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>FetchBench++ · DeepSeek 1214</title>
<style>body{{font:16px/1.7 system-ui,sans-serif;color:#152e44;max-width:1180px;padding:4vw;margin:auto}}
h1,h2{{line-height:1.3}}h2{{margin-top:2em}}table{{font-variant-numeric:tabular-nums;width:100%;border-collapse:collapse}}
th,td{{text-align:right;border-bottom:1px solid #dfebf1;padding:10px;white-space:nowrap}}
th:first-child,details td{{text-align:left}}thead{{background:#eff5f7}}div,details{{overflow-x:auto}}
small,p,li{{color:#425e70}}a,b,summary{{color:#007467}}summary{{cursor:pointer;font-weight:650;padding:12px 0}}
details th{{font:14px monospace}}strong{{color:#aa5113}}</style>
<small>FetchBench++　/　Track E　/　DeepSeek V4.1 Flash 1214</small>
<h1>同一仿真界面下的两条控制路径</h1>
<p>每行 52 个公开任务。E1 用基础位移、旋转与夹爪，E2 增加选点规划、横向对齐与回位。
两组都看第三方和腕部画面。直连使用 max 推理、完整工具历史和 DSH 窗口接口。Freefall 使用原生流式规划与关闭思考的 DeepSeek 适配器。
两条路径同时改变了推理、交互方式与历史管理，无法单独归因。<strong>无墙钟上限，未计入正式榜单。</strong></p>
<div><table><thead><tr><th>系统</th><th>有运动</th><th>曾抓稳</th><th>取回</th><th>StrictCF</th><th>终局合格</th><th>有碰撞</th><th>首次点击中位秒</th><th>总用时中位秒</th></tr></thead>
<tbody>{''.join(overview)}</tbody></table></div>
<p>取回按物体中心最终位置判定。StrictCF 额外要求两阶段无违规碰撞且干扰达标。终局合格再检查仍在夹持和关节限位。
首次点击只统计发生过点击的题，包含落在空白处的点击。总用时含推理、网络与界面刷新，受并发和链路负载影响。</p>
<h2>事后时限审计</h2><p>每格为截止前结束的任务数 / 其中 StrictCF 成功数，分母始终为 52。提前卡住也算结束。
未在截止前结束的轨迹按失败处理，不提前截取中间姿态。模型没有看到倒计时。事后结果不能预测限时重跑时的策略变化。</p>
<div><table><thead><tr><th>系统</th>{head}</tr></thead><tbody>{''.join(table)}</tbody></table></div>
<h2>证据与复核</h2><ul>{''.join(notes)}</ul>
<p>同任务同界面的 {starts["count"]} 对初始仿真位置完全一致，{starts["pixel_identical"]} 对初始截图逐像素一致。
单张截图最多有 {starts["max_changed_pixels"]} 个像素不同，单通道最大差值为 {starts["max_channel_delta"]}/255。
<a href="deepseek-1214-starts.json">初始画面核验</a></p>
<p>费用按回包时间与公开的 Flash 分时价格估算，缺失回包和中断另计。点击组名可展开每题的截图、命令和轨迹。</p>
{''.join(sections)}</html>"""
    (destination / "deepseek-1214-audit.html").write_text(html, encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("direct", type=Path)
    parser.add_argument("freefall", type=Path)
    args = parser.parse_args()
    roots = [args.direct.resolve(), args.freefall.resolve()]
    require(roots[0].parent == roots[1].parent, "use adjacent run directories")
    entries = []
    for folder, (source, label) in zip(roots, (("deepseek_cua", "直连 max"), ("deepseek_freefall", "Freefall"))):
        groups, report = make_report(folder)
        require(report["E1"]["summary"]["source"] == source, "wrong system")
        entries.append((label, folder, groups, report))
    starts = compare_starts(roots, entries)
    save(roots[0].parent / "deepseek-1214-starts.json", starts)
    render(roots[0].parent, entries, starts)


if __name__ == "__main__":
    main()
