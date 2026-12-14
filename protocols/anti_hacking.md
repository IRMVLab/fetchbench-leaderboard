# Evidence and verification policy

The public board combines five independently useful controls. CPU evidence checks establish format and internal consistency. Maintainer reproduction establishes how a result was obtained.

1. **Evaluator isolation.** The evaluator owns the simulator, execution, and scoring. The planner receives whitelisted RPC data and runs without any dataset mount in Partial-PC. Treat declared isolation as an assertion until a maintainer reproduces the run.
2. **Per-task and path evidence.** The trusted base branch checker reads all 52 rows, recomputes score and timing aggregates, binds pack hashes, and checks trajectory names, representation, FetchBench FR3 limits, and continuity against evaluator-signed evidence. For Track B it checks actual SE(3) proposals and their count, SO(3), and the frozen planner version. A 5 MB decimal Git file cap applies to changed blobs. Larger trajectory archives go on public GitHub Releases. The manifest binds the asset URL, SHA-256, and byte length. CI downloads and verifies the bytes before assigning trajectory audit status.
3. **Hidden dataset.** Maintain a disjoint Hidden Tier-2 from FetchBench-family instances such as private `*_1` or `*_2` variants, or use unreleased perturbation seeds around scenes. A publicly distributed variant can serve as a development set. Draw sealed held-out instances before submissions and record a seed or manifest commitment with its evaluator version. Run participant images by digest on a single reference GPU/CPU configuration. Publish aggregate hidden evidence separately. Hidden scores never change Public Tier-1's denominator or leaderboard scores.
4. **Compute accounting & CPU vs GPU separation.** Keep all attempts and count scene build, online IK and target selection, and planning by deadline, compute class (`compute_device: cpu | gpu`), and effective hardware. Pure-CPU methods (`compute_device: cpu`, e.g., OMPL and VAMP in Track A) never get attributed to an idle host GPU; SOTA comparisons are grouped by track, mode, deadline, compute class, and effective hardware (CPU + threads + RAM for `cpu`; GPU + CPU + threads + RAM for `gpu`), awarding separate **`♛ CPU SOTA`** and **`♛ GPU SOTA`** crowns whenever both compute classes coexist in a slice. Display a notice when a slice mixes CPU-only and GPU methods, or crosses hardware platforms.
5. **Signed verification.** Publication and ranking use the evidence tiers below. Synthetic fixtures use an isolated demo lock and never qualify for SOTA.

| Tier | Evidence | Crown |
| --- | --- | --- |
| 🥇 `tier1_docker_reproduced` | Maintainer reproduction on the exclusive reference host or Docker image, complete logs, audited trajectories (`trajectories.npz` or verified Release manifest), evaluator receipt, and signed maintainer attestation (`isolation` disclosed in provenance). Hidden Tier-2 is optional and disclosed. | Top signed StrictCF within a comparable group, with Official as the first tie-break. |
| 🥈 `tier2_traj_audited` | Complete logs, a verified public commit, and CPU-audited trajectories bound to an evaluator receipt. Maintainers can additionally run exact mesh replay. | Ineligible |
| 🥉 `tier3_log_verified` | Complete per-task logs and a public commit. | Ineligible |
| ⚪ `tier4_paper_reported` | Maintainer-entered paper result with defensible provenance on this fixed public /52 set. Use null for unavailable metrics or evidence. | Ineligible |

External PRs may request Tier 2 or Tier 3. The repository owner and the GitHub numeric user IDs listed under `production.maintainer_github_user_ids` can file maintenance records through the PR gate. Tier 1 also requires a valid signature against a registered Ed25519 public key. A flag grants the local validator permission to evaluate the signature. The flag by itself cannot certify a result.

## Maintainer release and promotion

1. Publish stable archives and retain the exact archived bytes. Record SHA-256 values with `sha256sum ga_pack.tar.gz graspgen_pack.tar.gz frozen_ik_pack.tar.gz`. Put the lowercase hashes under `production.packs` in [pack_checksums.json](pack_checksums.json). Lock the evaluator version to an immutable commit and/or OCI digest and record the Track B planner ID, immutable version, and candidate cap. Review the evaluator’s ownership of contacts, observation release, timing, and reset.
2. Review the task manifest and redistribution rights before release. Register public keys as PEM strings in `production.maintainer_public_keys`. Keep private keys outside the repository and runners processing external PRs. The preview demo hashes are derived by SHA-256 over the UTF-8 string `fetchbench synthetic fixture v1: <pack_key>\n`, with a final newline.
3. Reproduce the method from its public commit and content-addressed image. Verify the assets and all outputs, then set the record to Tier 1. Initialize `maintainer.json` with `key_id`, ISO `signed_on`, HTTPS `reproduction_url`, and boolean `hidden_tier2`. Generate bytes with `attestation_payload(path, record, protocol_version)` from `scripts/validate_submission.py`. Sign them using `openssl pkeyutl -sign -rawin -inkey key.pem -in payload -out signature.bin`, then insert the Base64 signature into `maintainer.json`.
4. Validate the final directory with `--allow-maintainer-tier1 --download-release-assets` before publication. The signature covers the track, submission ID, protocol revision, file hashes, and attestation fields. Any evidence edit requires signing again. The reproduction link should document the image digest, evaluator, asset digests, hardware, and evidence locations.

## Public source verification

For production Tiers 1–3, the checker fetches the repository anonymously over HTTPS. It requires the exact commit to be reachable from the advertised default HEAD or the optional `meta.source_ref` (a full `refs/heads/…` or `refs/tags/…` name). Use the canonical clone URL. Approved Git hosts are listed in `public_git_hosts` in the trusted lock. Maintainers can register additional public Git hosts through protocol review. An unavailable source prevents verification. Bundled synthetic examples can be validated offline.

## Evaluator receipt

For each solved task phase, the isolated evaluator records the requested seven-joint start, the independently accepted goal configuration, and the SHA-256 of the complete command array it received for that phase. Hash the row-major little-endian float32 samples, before NPZ compression. Record the command submitted to the execution gate even when the gate stops execution. Under online IK or joint planning, the evaluator first checks that the selected goal satisfies the task's pose and contact constraints. Keep the evaluator's per-task outcome and timing log alongside these phase records.

Register the evaluator's Ed25519 public PEM under `production.evaluator_public_keys`. The trusted evaluator signs its own run directory using the following command. The private key belongs on evaluator infrastructure with access to authoritative run logs. Author-controlled containers and PR jobs receive only public keys.

```sh
python3 scripts/sign_execution_receipt.py /runs/<submission_id> \
  --phases /runs/logs/phases.json --key-id <registered-id> --private-key /keys/evaluator.pem
```

The phase log is an object keyed by the exact NPZ stage keys. Each value has `q_start`, `q_goal` and `command_sha256`. Include `execution_receipt.json` from the run directory with inline or Release-hosted trajectories. Verification binds the signature to all 52 logged outcomes and timings, the run's track, mode, source commit, evaluator, hardware, budget, packs, and stage evidence. It checks every stored path against both endpoints (absolute per-joint tolerance 0.001 rad) and the exact command digest. A maintainer reproduction signature for Tier 1 is a separate endorsement. Synthetic examples use receipt digests pinned in the demo profile.

The capture assembler verifies all 52 task identities, per-run CAD bindings, recorded start and goal, and the exact float32 command stream before signing. It replays every frame against the trusted CAD snapshot, including finger positions at command time.

For pre-v2.0 trajectories, obtain a receipt from trusted retained run logs or repeat the run with `fetchbench-protocol v2.1.0`. External production Partial-PC submissions require a signed evaluator receipt at every log or trajectory tier. For a log-only entry omit trajectories and retain the signed receipt. Unreceipted maintainer-owned Tier 3 in-process reference baselines without trajectories are explicitly marked `In-process` on the board and never qualify for Tier 1–2 or SOTA crowns; once backed by audited trajectories, evaluator-signed `execution_receipt.json` (with `partial_observation_sha256` on Partial-PC / closed-loop modes), and maintainer Ed25519 `maintainer.json`, maintainer reproductions qualify for Tier 1 with their execution isolation disclosed in provenance.

## CPU and exact mesh trajectory audit

Each solved phase needs one `<scene_name>__t<task_id>__approach` or `__retrieval` entry of nonempty `float32` `(T, 7)` positions in radians. An unsolved phase has no entry. Store the evaluator-accepted path sampled at its execution cadence. The CPU gate checks finiteness, the [FetchBench FR3 joint limits](robot/franka_r3_cvx.urdf), a per-joint maximum adjacent change of `0.10 rad`, a 20,000-row per-phase limit, and bounded NPZ decoding. The audit reads the seven revolute joints in command order from the byte-locked [upstream URDF](https://github.com/princeton-vl/FetchBench-CORL2024/blob/2ed02606aff62372e842d6238517ebc248500da6/InfiniGym/assets/urdf/franka_description/robots/franka_r3_cvx.urdf), distributed with its [Franka license](robot/franka-LICENSE.txt). Joint 6 spans 0.5445 to 4.5169 rad. Sampling and the controller remain necessary for meaningful continuity and velocity checks. Manifest downloads may be at most 50 MB and decoded NPZ content at most 80 MB.

Install `.[exact]` and run:

```sh
python3 scripts/audit_trajectories.py submissions/<track>/<id> \
  --strict-fcl --assets-dir /path/to/trusted-audit-assets --download-release-assets
```

The asset directory must come from a maintainer release and include:

- `collision_manifest.json`, indexed by the same task and phase keys. Each entry has `moving` mapping mesh IDs to asset-relative mesh files, `static` mapping IDs to `{mesh, world_from_mesh}`, `ignore_self_pairs` listing unordered pairs of moving IDs, and `ignore_scene_pairs` listing ordered moving/static pairs. Use Panda link 0 through 7, hand, and finger names from the adapter and `carried_object` during retrieval. Include the robot's collision meshes, scene meshes, and any target allowed-contact pairs under the release policy. Geometry is in meters.
- `fk_adapter.py` with `frame_transforms(scene_name, task_id, phase, frame_idx, q)` returning a `{mesh_id: 4×4 world_from_mesh}` mapping for the moving geometry. This is trusted evaluator code. Use the locked robot model, recorded gripper states, and recorded object attachment transform for held geometry. The static geometry defines that phase's audited scene snapshot.

Exact replay checks the bytes of each FR3 link against the [per-link CoACD SHA-256 lock](robot/collision_coacd_sha256.json) (default from `fetchbench-protocol v2.1.0`, derived from Apache-2.0 upstream `visual/*.dae` via exact zero-underfill / zero-outward-bloat 24-piece CoACD concave convex decomposition; legacy single-hull [collision_cvx_sha256.json](robot/collision_cvx_sha256.json) remains pinned for historical records). A missing mesh, convexified replacement, or swapped link fails the audit. FCL builds triangle BVHs from the full 24-piece concave decompositions across every link (`link0`–`link7`, `hand`, and both `finger` bodies).

The evaluator replays every accepted command at its recorded index (Protocol v2.0 sets `retrieval_skip_first_frame: true` in `upstream_lock.json`, auditing `len(q) - 1` frames after frame-0 resting contact on retrieval and all `len(q)` frames on approach). It checks forbidden self, robot–scene and carried-object contacts under the trusted pair policy. Any intersection sets the phase flag, including contact at zero reported depth. Replay is discrete and uses a phase snapshot. Simulator object motion is measured separately by the closed-loop disturbance predicates.

New assembled task rows carry an `exact_mesh_audit` object with `auditor_mesh_source = fetchbench_collision_coacd` (or legacy `fetchbench_collision_cvx` on un-reaudited historical logs) and one report per phase, produced by the C++17 FCL 0.7 `ExactMeshAuditor` in `fetchbench-protocol v2.1.0` (or verified via `scripts/audit_trajectories.py --strict-fcl`). Frame counts and body names follow the locked FR3 replay convention.

| Phase field | Meaning |
| --- | --- |
| `audited_pts` | Number of accepted command frames replayed. Zero for an unsolved phase. |
| `col_steps` | Number of distinct frames with at least one prohibited intersection. |
| `col_step` | Zero-based first such frame, or −1 if clear. |
| `col_body` | Body with the largest sampled absolute FCL depth. A self contact records both body names separated by a slash. The held target is `carried_goal`. A clear phase uses the empty string. |
| `max_pen_mm` | Largest absolute depth among up to eight returned contacts per tested pair per frame, in mm rounded to three decimals. A clear phase records zero. This diagnostic estimates contact severity and does not set the collision flag. |

The capture assembler derives the flags and details inside the trusted evaluator and includes them in its signed task records. Partial-PC planners cannot access CAD, contact diagnostics or evaluator snapshots. CPU validation checks counts, indices and consistency with the phase flags and command lengths. The optional FCL gate also recomputes and compares the measurements. Historical rows without detailed reports retain their original evidence level. Re-certifying them under the new geometry requires replaying their saved commands and assets.
