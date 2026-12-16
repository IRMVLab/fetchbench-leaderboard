"""Create a local Track E kit or a separate trajectory archive. No network or credentials."""
import argparse
import hashlib
from html import escape
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

from replay import ROOT, extract, tasks, viewer

# Never walk the working tree or include a raw run directory.
FILES = """
LICENSE pyproject.toml
track_e/README.md track_e/README_CN.md track_e/run.py track_e/replay.py track_e/setup.sh
track_e/viewer.html track_e/console.png track_e/package.py track_e/constraints-linux.txt
protocols/public_tasks.json protocols/evaluation_protocol.md protocols/track_e.md
scripts/robot_console.py scripts/robot_console.html scripts/robot_console.md
scripts/console_sim.py scripts/console_worker.py scripts/compare_console.py scripts/patches/vamp-fr3.patch
scripts/track_e.py scripts/track_e_freefall.py scripts/track_e_deepseek.py
scripts/track_e_cua.mjs scripts/track_e_systems.py scripts/track_e_freefall_worker.py
scripts/track_e_report.py scripts/track_e_time_audit.py scripts/track_e_recheck.py
scripts/partial_observation.py scripts/validate_submission.py
schemas/meta.schema.json schemas/per_task.schema.json schemas/summary.schema.json
tests/test_track_e_systems.py tests/test_robot_console.py tests/test_track_e_kit.py
""".split()
NAMES = ("gpt", "gpt-freefall", "deepseek", "deepseek-freefall")
DATA_GUIDE = """# FetchBench++ Track E trajectories

Use the companion Track E kit or the repository. The simulation requires Chrome, the SDK
and the original FetchBench assets. No provider login or API key is needed for replay.

Extract the archive next to the kit. From the kit directory, run the following command
with PATH set to one of the paths in `index.json` under `../fetchbench-trajectories/`.

    python3 track_e/replay.py simulate PATH/clicks.json --html

For the historical GPT direct E2 campaign (`codex/E2` with null `vamp_limits`), add
`--legacy-panda` to reproduce the original adapter. New model runs always use the FR3
patch installed by `bash track_e/setup.sh e2`. All other recordings use the default replay.

Each task pairs the executed pixel clicks with `trajectory.npz`. The replay checks its
SHA-256 and compares every position. Read the settled state and subsequent steps with
`numpy.load(path, allow_pickle=False)["qpos"]`. The first seven columns hold arm joint
angles and the next two hold the finger positions. See `comparison.json` in the new run.

The index uses `codex` for GPT direct, `freefall` for GPT with Freefall, `deepseek_cua`
for DeepSeek max and `deepseek_freefall` for DeepSeek with Freefall. The systems used
different planning, reasoning, history and timing settings. Null wall budgets are
uncapped. The `passed` field is the local console outcome. Retain failed attempts in
aggregate results. See the Track E protocol for official scoring.
"""


def index(items):
    cards = []
    for name, t in items:
        label = name.replace("-freefall", " + Freefall").replace("gpt", "GPT").replace("deepseek", "DeepSeek")
        cards.append(f'<article><small>{t["profile"]} · {escape(t["case"])} · {t["ticks"]} steps</small>'
                     f'<h2>{label}</h2><p>{len(t["turns"])} turns · '
                     f'{"Console pass" if t["passed"] else "No pass"}</p>'
                     f'<a href="offline/{name}/replay.html">Play recording →</a>　'
                     f'<a href="track_e/examples/{name}.npz" download>NPZ</a></article>')
    return f"""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>FetchBench++ · Track E</title>
<style>body{{background:#eff4f1;color:#133b34;max-width:940px;margin:6vh auto;padding:0 4vw;font:16px/1.5 system-ui}}
main{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(355px,100%),1fr));gap:18px}}
article{{background:white;border:1px solid #d4dfdb;padding:24px;border-radius:14px}}a{{color:#006951;font-weight:bold}}
h1,h2{{letter-spacing:-.03em;margin:.3em 0}}p,small{{color:#415f57}}</style>
<strong>FetchBench++　/　Track E</strong><h1>Robot console recordings</h1>
<p>Open a recording to step through the original screens and clicks. These four examples illustrate the interface.
They do not estimate success rates. No account or network connection is needed.</p>
<main>{''.join(cards)}</main><p>For simulation and fresh model runs see
<a href="track_e/README.md">the guide</a> · <a href="track_e/README_CN.md">中文复现说明</a></p></html>"""


def build(output, demos, campaigns=()):
    if demos and len(demos) != len(NAMES):
        raise ValueError("Supply four results in order " + ", ".join(NAMES))
    if campaigns and demos:
        raise ValueError("Use a separate file for the trajectory archive")
    output.parent.mkdir(parents=True, exist_ok=True)
    checks = {}
    prefix = "fetchbench-trajectories" if campaigns else "fetchbench-track-e"
    with ZipFile(output, "x") as archive:
        def put(name, data):
            if name in checks:
                raise ValueError("Duplicate archive entry")
            data = data.encode() if isinstance(data, str) else data
            checks[name] = hashlib.sha256(data).hexdigest()
            entry = ZipInfo(prefix + "/" + name, (2026, 1, 1, 0, 0, 0))
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data, compress_type=ZIP_DEFLATED)

        if campaigns:
            records = []
            expected = {(p, task[0]) for p in ("E1", "E2") for task in tasks()}
            for root in campaigns:
                paths = sorted(root.glob("*/*/*/result.json"))
                if len(paths) != len(expected):
                    raise ValueError("Expected one completed campaign with 104 results per directory")
                remaining = expected.copy()
                source = None
                for path in paths:
                    trace, directory = extract(path)
                    source = source or trace["source"]
                    key = (trace["profile"], trace["case"])
                    if trace["source"] != source or key not in remaining:
                        raise ValueError("Expected one system and one attempt per profile and task")
                    remaining.remove(key)
                    name = trace["source"] + "/" + trace["profile"] + "/" + trace["case"]
                    put(name + "/clicks.json", json.dumps(trace, indent=2) + "\n")
                    put(name + "/trajectory.npz", (directory / "trajectory.npz").read_bytes())
                    fields = ("profile", "case", "model", "source", "vamp_limits", "effort", "wall_budget_s",
                              "elapsed_s", "ticks", "reason", "passed", "grasped", "holding", "fetched")
                    records.append(dict(path=name, **{k: trace[k] for k in fields}))
            put("index.json", json.dumps(records, indent=2))
            put("README.md", DATA_GUIDE)
        else:
            for name in FILES + [f"track_e/examples/{n}.{ext}" for n in NAMES for ext in ("json", "npz")]:
                put(name, (ROOT / name).read_bytes())
            put("README.md", "# FetchBench++ Track E\n\n[Setup and usage](track_e/README.md) · "
                "[中文说明](track_e/README_CN.md)\n\n" + ("Open START.html for offline replays.\n" if demos else ""))
            items = []
            for name, result in zip(NAMES, demos):
                trace, directory = extract(result)
                if trace != json.loads((ROOT / f"track_e/examples/{name}.json").read_text()):
                    raise ValueError("Example does not match the published clicks " + name)
                put(f"offline/{name}/replay.html", viewer(trace, directory))
                items.append((name, trace))
            if items:
                put("START.html", index(items))
        put("SHA256SUMS", "".join(f"{digest}  {key}\n" for key, digest in sorted(checks.items())))
    print(f"{output}  {len(checks)} files  {output.stat().st_size:,} bytes")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("output", type=Path, help="New ZIP path")
    cli.add_argument("--demos", type=Path, nargs=4, help="Matching result.json paths in order " + ", ".join(NAMES))
    cli.add_argument("--campaigns", type=Path, nargs="+", help="Full results roots for a separate data-only ZIP")
    args = cli.parse_args()
    build(args.output, args.demos or [], args.campaigns or [])
