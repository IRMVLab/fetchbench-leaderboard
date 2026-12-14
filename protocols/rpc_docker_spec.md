# Evaluator RPC, SDK, and Docker contract (v2.0)

## Reference runtime (`fetchbench-protocol v2.1.0`)

Protocol v2.0 standardizes the evaluator, physics invariants, and exact-mesh audit in the open-source **[fetchbench-protocol](https://github.com/ZhouYixuanRobtic/fetchbench-protocol)** package (`v2.1.0`, commit `9689dcacfbc029d3e0152505eae2bc257566e2a2`, bundled SHA-256-locked 24-piece FR3 CoACD concave link decompositions):

- **One-line evaluation**: implement a thin `fb.Planner` (or `fb.GraspGenerator`) adapter and invoke `fb.evaluate(adapter, track=..., observation=..., assets_root=..., output_dir=...)`, or expose the method over TCP with `fb.serve(adapter, host=..., port=...)`.
- **Dual simulation backends**:
  - **MuJoCo (`mujoco`, default in v2.0)**: aligned FR3 kinematics, 35 N effective gripper clamp force (matching upstream FetchBench's `700 × 0.05 = 35 N`), 90 close steps, `pre_grasp_offset = 0.04 m`, `retract_offset = 0.02 m`, `attach_object_z_offset = 0.0025 m`, and **0/52 settling drops** across all 52 public tasks.
  - **Isaac Gym (`isaacgym`)**: pins upstream commit `2ed02606aff62372e842d6238517ebc248500da6` with `velocity_scale = 0.1`, `attach_object_z_offset = 0.0025 m`, velocity gripper (90 close steps), and upstream `eval()` thresholds (`z >= 0.28 m`, `x <= 0.15 m`, `e < 0.10 m`).
- **Locked Track B planner**: open-source C++ OMPL `RRT-Connect` (`ompl_rrtconnect`, exact FCL BVH in Mesh mode / 5 mm voxel in PointCloud mode, `max_grasp_candidates = 200`).

## Wire protocol (`FBV2` binary + JSON-RPC 2.0)

`fetchbench-protocol v2.0` auto-negotiates over TCP between:

1. **`FBV2` framed binary transport** (default in `fb.serve()` / subprocess isolation): zero-copy float32 arrays for point clouds, meshes, and trajectories over length-prefixed frames with strict payload limits.
2. **Newline-delimited JSON-RPC 2.0** (backwards-compatible with v1.2 Docker planners): UTF-8 one-request-per-line JSON (`<= 16 MiB`), supporting `ping`, `propose_grasps`, `plan_approach`, `plan_retrieval`, and `plan_pose`.

| Method | Parameters | Result |
| --- | --- | --- |
| `ping` | `{protocol_version}` | `{protocol_version, readiness, source}` |
| `propose_grasps` | `{query_id, mode, deadline_ms, observation, q_start, candidate_limit}` | `{candidates: [{translation_m, rotation}], scores?}` |
| `plan_approach` | `{query_id, mode, deadline_ms, observation, q_start, permitted_goals}` | `{found, path, candidate_index, grasp?, reason}` |
| `plan_retrieval` | `{query_id, mode, deadline_ms, observation, q_start, permitted_goals, grasp_context}` | `{found, path, reason}` |

The evaluator owns monotonic wall-clock timing, deadline enforcement, goal matching (`pose_pos_m = 5 mm`, `pose_rot_rad = 0.05 rad`, `joint_rad = 1e-3 rad`), C++17 FCL exact-mesh auditing, and Ed25519 receipt signing.

## Partial-PC isolation boundary

For **Tier 1 / Tier 2** and external **Partial-PC** submissions, run the planner inside an isolated subprocess or `--network fetchbench-eval` internal Docker container with no dataset mounts or ground-truth CAD access:

```sh
docker network create --internal fetchbench-eval
docker run --rm --name planner --network fetchbench-eval --gpus device=0 \
  --read-only --cap-drop ALL --security-opt no-new-privileges \
  --tmpfs /tmp:rw,nosuid,nodev,size=512m \
  ghcr.io/participant/method@sha256:<image_digest>
```

At retrieval, the evaluator captures a fresh segmented camera observation after grasp closure and retraction, transforms only visible target points to the hand frame (`+0.0025 m` base-Z offset), logs the egress SHA-256 digest per phase, and signs `partial_observation_sha256` inside `execution_receipt.json`. Maintainer-owned Tier 3 in-process reference baselines are explicitly tagged as `isolation: in_process` and `In-process` on the leaderboard UI and never qualify for Tier 1–2 or SOTA crowns.
