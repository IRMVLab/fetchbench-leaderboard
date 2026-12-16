"""Replay disclosed, hand-calibrated GUI probes, not a model evaluation."""

import argparse
import json
import time
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.spatial.transform import Rotation

from console_sim import CASES, ConsoleSim, InvalidAction, available_modes, hand_pose, tool_center


PROBES = {
    "desk": ((151, 371), 0, (235, 409), [40], 1),
    "drawer": ((201, 344), 0, (267, 322), [60, 10], 1),
    "basket": ((264, 271), 90, (243, 330), [60, 20], 2),
    "shelf": ((292, 213), 0, (240, 310), [60, 20], 1),
}

RAW_MOVES = {
    "desk": ("z-200 x300 y245 z-200 x165 z-130", "z300 x-465"),
    "drawer": ("z-200 x200 y195 x55 z-175", "z200 x-255"),
    "basket": ("z-200 x300 y-205 x180 z-125", "x-480"),
    "shelf": ("x200 y-195 x165 z-95", "x-365"),
}


def increments(sequence):
    from console_sim import STEPS_MM

    for token in sequence.split():
        remaining = int(token[1:])
        for step in reversed(STEPS_MM):
            while abs(remaining) >= step:
                distance = step if remaining > 0 else -step
                yield {"op": "step", "axis": token[0], "mm": distance}
                remaining -= distance
        if remaining:
            raise ValueError(f"Unsupported distance: {token}")


def commands(case, mode, *, adjustable=True):
    external, angle, wrist, insert, lifts = PROBES[case]
    if not adjustable:
        angle = 0
    before, after = RAW_MOVES[case]
    if mode == "raw":
        for _ in range(angle // 15):
            yield {"op": "rotate", "axis": "z", "degrees": 15}
        yield from increments(before)
    else:
        yield {"op": "approach", "view": "external", "column": external[0], "row": external[1],
               "direction": "top", "angle": angle}
        yield {"op": "align", "view": "wrist", "column": wrist[0], "row": wrist[1]}
        for distance in insert:
            yield {"op": "step", "axis": "tool", "mm": distance}
    yield {"op": "close"}
    for _ in range(lifts):
        yield {"op": "step", "axis": "tool", "mm": -100}
    if mode == "raw":
        yield from increments(after)
    else:
        yield {"op": "home"}


def measure_motion(history):
    poses = [hand_pose(frame[:7]) for frame in history]
    positions = np.array([tool_center(pose) for pose in poses])
    offset = positions - positions[0]
    distance = np.linalg.norm(offset[-1])
    if distance > 1e-8:
        direction = offset[-1] / distance
        along = np.clip(offset @ direction, 0, distance)
        deviation = offset - np.outer(along, direction)
    else:
        deviation = offset
    relative = poses[0][:3, :3].T @ poses[-1][:3, :3]
    return {
        "distance_mm": round(1000 * distance, 3),
        "max_from_segment_mm": round(1000 * np.linalg.norm(deviation, axis=1).max(), 3),
        "max_from_start_mm": round(1000 * np.linalg.norm(offset, axis=1).max(), 3),
        "angle_deg": round(float(np.degrees(Rotation.from_matrix(relative).magnitude())), 3),
    }


def run_probe(sim, case, mode, output):
    directory = output / f"{case}-{mode}"
    directory.mkdir()
    sim.reset(case, mode)
    started = time.monotonic()
    actions = []
    measurements = []
    error = None
    images = sim.observe()
    for index, action in enumerate(commands(case, mode, adjustable=sim.adjustable)):
        for name, pixels in images.items():
            Image.fromarray(pixels).save(directory / f"{index:03d}-{name}.png")
        actions.append(action)
        start = sim.ticks
        try:
            sim.execute(action)
        except InvalidAction as exc:
            error = str(exc)
            break
        measurements.append({"op": action["op"], "start": start, "end": sim.ticks,
                             **measure_motion(sim.history[start:])})
        images = sim.observe()
    elapsed = time.monotonic() - started
    for name, pixels in images.items():
        Image.fromarray(pixels).save(directory / f"final-{name}.png")
    np.savez_compressed(directory / "trajectory.npz", qpos=np.array(sim.history))
    diagnostics = sim.evaluate()
    scene, task = CASES[case]
    report = {"case": case, "scene_name": scene, "task_id": task, "mode": mode,
              "straight": sim.straight, "adjustable": sim.adjustable,
              "source": "calibrated_script", "actions": actions, "error": error,
              "motions": measurements, "script_completed": error is None,
              "wall_s": round(elapsed, 3), **diagnostics}
    report["script_pass"] = report["pilot_pass"] and error is None
    (directory / "diagnostics.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n")
    return {
        "case": case, "mode": mode, "straight": sim.straight, "adjustable": sim.adjustable,
        "attempts": len(actions), "error": error,
        "grasped": diagnostics["grasp_frame"] is not None, "holding": diagnostics["holding"],
        "fetch": diagnostics["lift"] and diagnostics["retrieved"],
        "colliding_frames": sum(phase["col_steps"] for phase in report["audit"].values()),
        "pilot_pass": report["pilot_pass"], "script_pass": report["script_pass"], "wall_s": report["wall_s"],
        "plan_s": [round(plan["seconds"], 4) for plan in report["planning"]],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--assets-root", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--modes", nargs="+", choices=available_modes(), required=True)
    parser.add_argument("--cases", nargs="+", choices=PROBES, default=list(PROBES))
    parser.add_argument("--endpoint-only", action="store_true", help="Solve translation IK once and interpolate joints")
    parser.add_argument("--fixed-angle", action="store_true", help="Disable rotations and use zero-angle top grasps")
    args = parser.parse_args()
    args.output.mkdir(exist_ok=False, parents=True)
    sim = ConsoleSim(args.assets_root, straight=not args.endpoint_only, adjustable=not args.fixed_angle)
    rows = []
    try:
        for mode in args.modes:
            for case in args.cases:
                row = run_probe(sim, case, mode, args.output)
                print(json.dumps(row, ensure_ascii=False), flush=True)
                rows.append(row)
                (args.output / "summary.json").write_text(json.dumps(rows, indent=2, ensure_ascii=False) + "\n")
    finally:
        sim.env.close()


if __name__ == "__main__":
    main()
