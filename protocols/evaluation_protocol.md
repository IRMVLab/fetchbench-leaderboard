# Evaluation protocol v2.0

## Tracks and scene inputs

| Track | Held fixed | Compared |
| --- | --- | --- |
| Motion planning (`motion_planning`) | Evaluator-supplied ground-truth grasp annotations (GA) | Motion planner and online selection among authorized grasps |
| Grasp planning (`grasp_planning`) | Locked open-source OMPL `RRT-Connect` (`ompl_rrtconnect` in `fetchbench-protocol==2.0.0`, FCL exact mesh / 5 mm voxel, cap 200) | Participant grasp generator (`SO(3)` verified) |
| Joint grasp-motion (`joint_grasp_motion`) | Robot, controller, tasks and physical scoring | End-to-end or joint grasp + motion method |

The three canonical scene inputs are **`exact-mesh`**, **`full-pc`**, and **`partial-pc`** (legacy v1.2 prefixes `GA-*` / `GraspGen-*` remain supported for historical records). Every submission declares its simulation backend (`mujoco` or `isaacgym`) via `sim_backend`; the leaderboard never cross-crowns SOTA across different backends or GPUs.

## Public task identity (52 fixed tasks)

The [task manifest](public_tasks.json) fixes 13 upstream `*_0` scenes × 4 task indices (`0..3`):

| Geometry | Tasks |
| --- | ---: |
| `on_table` | 4 |
| `in_drawer` | 8 |
| `on_shelf` | 22 |
| `in_basket` | 18 |
| **Total (Primary Denominator)** | **52** |

Every submission includes all 52 task records (`per_task.json`), retaining timeouts, invalid starts, failed IK, grasp slips, missing paths, and collisions.

## Success and planning diagnostics

- **Fetch (`z&x`, `official_success`)**: conjunction of final target lift (`z >= 0.28 m`) and free-space retrieval (`x <= 0.15 m`) in robot-relative coordinates.
- **Original Protocol (`z&x&e`, `official_zxe`)**: original FetchBench paper (CoRL 2024) `eval()["success"]`, requiring `z & x` plus max non-target displacement `< 0.10 m`.
- **StrictCF (`strict_cf_success`)**: FetchBench++ official primary metric — requires `Original Protocol (z&x&e)`, approach disturbance check `approach_e`, and zero prohibited exact triangle-mesh intersections (`app_gt_mesh_col == False` and `ret_gt_mesh_col == False`) against the SHA-256-locked FetchBench `collision_cvx/*.obj` robot geometry, static scene meshes, self-collision pairs, and carried object geometry.
- **Pure Approach / Pure Retrieval**: tasks on which the respective planning stage returned a valid, limit-safe path within budget.
- **GT Mesh Col (App / Ret)**: tasks with at least one prohibited exact triangle-mesh intersection on the submitted phase trajectory (denominator = 52).

## Seven buckets on all 52 tasks

Every task is assigned to exactly one mutually exclusive bucket (sum = 52), enforcing `(failure_bucket == "success") == strict_cf_success`:

| Bucket | Assignment |
| --- | --- |
| `success` | The task passes `StrictCF`. |
| `start_invalid` | Evaluator invalidated `q_start` or authorized GA goal set before approach. |
| `approach_plan_fail` | Valid approach query produced no path under budget. |
| `approach_collision` | Planned approach intersects prohibited geometry or fails `approach_e`. |
| `retrieval_collision` | Planned retrieval intersects prohibited geometry or fails final `e`. |
| `retrieval_plan_fail` | Grasp and retract held contact, but retrieval produced no path under budget. |
| `physical_grasp_slip` | Grasp acquisition, retract lift, or object holding failed without a colliding retrieval path. |

## Computation budget and hardware

Per-task wall time is measured by a synchronized monotonic clock on the evaluator (`total_wall_ms == build_ms + ik_ms + plan_ms` within `1e-6` ms). One timeout budget is shared across approach and retrieval:

- `official_60s`: `timeout_s == 60`
- `fast_5s`: `timeout_s <= 5`
- `custom`: any positive stated `timeout_s`

## Backend physics parity & 52-task denominator

Under **[fetchbench-protocol v2.0.0](https://github.com/ZhouYixuanRobtic/fetchbench-protocol)** with the aligned MuJoCo 35 N gripper backend (calibrated to upstream FetchBench's `700 × 0.05 = 35 N` effective clamp force), all 52 public tasks exhibit **0/52 settling drops** (`max target Δz = 0.31 mm`). Therefore, Protocol v2.0 reports **all leaderboard metrics over the full 52 tasks**.
