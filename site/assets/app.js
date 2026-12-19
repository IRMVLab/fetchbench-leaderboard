"use strict";

const $ = (id) => document.getElementById(id);
const GUI_MODES = ["gui-basic", "gui-vamp"];
const MODES = ["partial-pc", "full-pc", "exact-mesh", "closed-loop-rgb", "closed-loop-rgbd", ...GUI_MODES];
const OPEN_LOOP_MODES = ["partial-pc", "full-pc", "exact-mesh"];
const TRACKS = ["joint_grasp_motion", "motion_planning", "grasp_planning", "closed_loop_vla", "agentic_rua", "computer_use"];
const CLOSED_LOOP_TRACKS = new Set(["closed_loop_vla", "agentic_rua", "computer_use"]);
const observation = mode => {
  if (MODES.includes(mode)) return mode;
  return mode.endsWith("-Mesh") ? "exact-mesh" : mode.endsWith("-Full-PC") ? "full-pc" : "partial-pc";
};
const backendOf = meta => meta.sim_backend || "mujoco";
const computeOf = meta => {
  if (meta.compute_device === "cpu" || meta.compute_device === "gpu") return meta.compute_device;
  const g = (meta.hardware?.gpu || "").trim();
  return (!g || /^(none|cpu|n\/a|unknown)/i.test(g)) ? "cpu" : "gpu";
};
const BACKEND_LABELS = { mujoco: "MuJoCo" };
const TRACK_MODE = {
  joint_grasp_motion: "partial-pc",
  motion_planning: "partial-pc",
  grasp_planning: "partial-pc",
  closed_loop_vla: "closed-loop-rgb",
  agentic_rua: "closed-loop-rgbd",
  computer_use: "gui-basic",
};
const TIER1 = "tier1_docker_reproduced";
const TIER4 = "tier4_paper_reported";

const SHOWCASE_CARDS = {
  "partial-pc": [
    { cat: "on_table",  task: "RigidObjDesk_0__t1",          labelKey: "sc_table_t1",  jointVerdict: "pass" },
    { cat: "in_drawer", task: "RigidObjDrawerShelf_0__t3",   labelKey: "sc_drawer_t3", jointVerdict: "pass" },
    { cat: "on_shelf",  task: "RigidObjLargeShelf_0__t1",    labelKey: "sc_shelf_t1",  jointVerdict: "pass" },
    { cat: "in_basket", task: "RigidObjLargeShelfDesk_0__t1",labelKey: "sc_basket_t1", jointVerdict: "ret_col" },
  ],
  "full-pc": [
    { cat: "on_table",  task: "RigidObjDesk_0__t1",          labelKey: "sc_table_t1",  jointVerdict: "pass" },
    { cat: "in_drawer", task: "RigidObjDrawerShelf_0__t0",   labelKey: "sc_drawer_t0", jointVerdict: "pass" },
    { cat: "on_shelf",  task: "RigidObjLargeShelf_0__t1",    labelKey: "sc_shelf_t1",  jointVerdict: "pass" },
    { cat: "in_basket", task: "RigidObjLargeShelfDesk_0__t0",labelKey: "sc_basket_t0", jointVerdict: "pass" },
  ],
  "exact-mesh": [
    { cat: "on_table",  task: "RigidObjDesk_0__t1",          labelKey: "sc_table_t1",  jointVerdict: "pass" },
    { cat: "in_drawer", task: "RigidObjDrawerShelf_0__t0",   labelKey: "sc_drawer_t0", jointVerdict: "pass" },
    { cat: "on_shelf",  task: "RigidObjLargeShelf_0__t1",    labelKey: "sc_shelf_t1",  jointVerdict: "pass" },
    { cat: "in_basket", task: "RigidObjLargeShelfDesk_0__t0",labelKey: "sc_basket_t0", jointVerdict: "pass" },
  ],
  "closed-loop-rgb": [
    { cat: "on_table",  task: "RigidObjDesk_0__t1",          labelKey: "sc_table_t1",  jointVerdict: "fail" },
    { cat: "in_drawer", task: "RigidObjDrawerShelf_0__t0",   labelKey: "sc_drawer_t0", jointVerdict: "fail" },
    { cat: "on_shelf",  task: "RigidObjLargeShelf_0__t1",    labelKey: "sc_shelf_t1",  jointVerdict: "fail" },
  ],
  "closed-loop-rgbd": [
    { cat: "on_table",  task: "RigidObjDesk_0__t1",          labelKey: "sc_table_t1",  jointVerdict: "pass" },
    { cat: "in_drawer", task: "RigidObjDrawerShelf_0__t0",   labelKey: "sc_drawer_t0", jointVerdict: "pass" },
    { cat: "on_shelf",  task: "RigidObjLargeShelf_0__t1",    labelKey: "sc_shelf_t1",  jointVerdict: "info" },
  ],
  "gui-vamp": [
    { cat: "on_table",  task: "RigidObjDesk_0__t1",          labelKey: "sc_table_t1",       jointVerdict: "pass" },
    { cat: "in_drawer", task: "RigidObjDrawerShelf_0__t0",   labelKey: "sc_drawer_t0",      jointVerdict: "pass" },
    { cat: "on_shelf",  task: "RigidObjEketShelf_0__t3",     labelKey: "sc_shelf_eket_t3",  jointVerdict: "pass" },
    { cat: "in_basket", task: "RigidObjRoundTable_0__t0",    labelKey: "sc_basket_rt_t0",   jointVerdict: "pass" },
  ],
  "gui-basic": [
    { cat: "on_table",  task: "RigidObjDesk_0__t1",          labelKey: "sc_table_t1",       jointVerdict: "fail" },
    { cat: "in_drawer", task: "RigidObjDrawer_0__t2",        labelKey: "sc_drawer_raw_t2",  jointVerdict: "pass" },
    { cat: "on_shelf",  task: "RigidObjEketShelf_0__t3",     labelKey: "sc_shelf_eket_t3",  jointVerdict: "app_col" },
    { cat: "in_basket", task: "RigidObjRoundTable_0__t0",    labelKey: "sc_basket_rt_t0",   jointVerdict: "pass" },
  ],
};

const I18N = {
  en: {
    page_title: "FetchBench++ · Public Leaderboard",
    nav_paper: "Paper (arXiv) ↗",
    nav_sdk: "Protocol SDK ↗",
    nav_protocol: "Protocol ↗",
    nav_submit: "Submit ↗",
    hero_eyebrow: "FETCHBENCH++ / PROTOCOL V2.0 · 52 TASKS · 6 TRACKS",
    hero_h1_top: "FetchBench++",
    hero_h1_bot: "Leaderboard",
    hero_desc: "52 fixed tasks with exact triangle-mesh collision auditing across six tracks. Compare motion and grasp planners, joint pipelines, VLA policies, robot-use agents and screenshot-based computer-use agents. Model decision time varies by track.",
    stat_tasks: "Fixed tasks",
    stat_speed: "Planner baseline",
    stat_inputs: "Scene inputs",
    stat_tracks: "Benchmark tracks",
    rankings: "Rankings",
    release_ready: v => `Protocol v${v} · 52 tasks`,
    release_preview: "Preview · production locks pending",
    badge_main: "MAIN",
    track_c: "Joint Grasp-Motion",
    track_a: "Motion Planning",
    track_b: "Grasp Planning",
    track_vla: "Closed-Loop VLA",
    track_rua: "Agentic RUA",
    track_cua: "Computer Use",
    e1: "E1 · Basic GUI",
    e2: "E2 · VAMP GUI",
    mode_names: {
      "gui-basic": "E1 · Basic GUI",
      "gui-vamp": "E2 · VAMP GUI",
      "partial-pc": "Partial-PC",
      "full-pc": "Full-PC",
      "exact-mesh": "Exact-Mesh",
      "closed-loop-rgb": "Closed-Loop RGB",
      "closed-loop-rgbd": "Closed-Loop RGB-D",
    },
    mode_partial_sub: "2-cam depth",
    mode_full_sub: "360° surface",
    mode_mesh_sub: "GT meshes",
    cl_mode_pill: {
      "closed-loop-rgb": ["Closed-Loop Dual RGB", "Front-left + wrist RGB · 15 Hz · zero GT"],
      "closed-loop-rgbd": ["Closed-Loop RGB-D + Code", "Calibrated dual RGB-D + Python sandbox · zero GT"],
    },
    slice_track: {
      joint_grasp_motion: ["Main Track (Track C1 · Joint Grasp-Motion)", "End-to-end modular grasp + motion pipelines · No GT grasps"],
      motion_planning:    ["Diagnostic Track A (Motion Planning)", "Evaluator supplies fixed GT grasps (GA) · Compares classical, GPU & neural motion planners"],
      grasp_planning:     ["Diagnostic Track B (Grasp Planning)", "Locked open-source OMPL RRT-Connect (cap 200) · Compares SO(3) grasp generators"],
      closed_loop_vla:    ["Diagnostic Track C2 (Closed-Loop VLA)", "Zero-shot closed-loop RGB vision-language-action policies · Exact triangle-mesh audit"],
      agentic_rua:        ["Diagnostic Track D (Agentic Robots · RUA)", "Multi-turn code-executing Robot-Use Agents with RGB-D 3D tools · Native IK vs. VAMP motion tool"],
      computer_use:       ["Track E · Computer-Use Agents", "One screenshot with two camera views · mouse clicks only · 300 s cap or uncapped research runs"],
    },
    slice_mode: {
      "partial-pc": "Input: Dual-camera EGL depth + seg partial point clouds (scene_xyz, goal_xyz) — realistic occlusion, no GT meshes",
      "full-pc":    "Input: Complete 360° surface-sampled point clouds (scene_xyz, goal_xyz) — no occlusion, no GT meshes",
      "exact-mesh": "Input: Privileged watertight GT triangle meshes & exact object poses",
      "closed-loop-rgb": "Input: Dual RGB streams (unobstructed front-left + calibrated eye-in-hand) + 7-DoF proprioception + text instruction — zero GT/depth",
      "closed-loop-rgbd": "Input: Dual calibrated RGB-D views + Python tool sandbox (HSV 3D perception + robot.goto) — zero GT mesh/pose leakage",
      "gui-basic": "E1 · Incremental translation, rotation and gripper control",
      "gui-vamp": "E2 · Adds point selection, lateral alignment and VAMP approach and return planning",
    },
    filter_budget: "Budget",
    filter_tier: "Verification",
    filter_compute: "Compute",
    filter_gpu: "Hardware",
    filter_search: "Search",
    search_placeholder: "Method or author",
    all_budgets: "All budgets",
    all_tiers: "All tiers",
    all_compute: "All compute",
    compute_cpu: "CPU-only",
    compute_gpu: "GPU",
    all_gpus: "All hardware",
    budget_official_60s: "Official 60s",
    budget_fast_5s: "Fast ≤5s",
    budget_custom: "Custom",
    budget_cua_300s: "300s cap",
    budget_cua_uncapped: "Uncapped",
    tier_opts: {
      tier1_docker_reproduced: "Tier 1 · Official reproduced",
      tier2_traj_audited: "Tier 2 · Trajectory audited",
      tier3_log_verified: "Tier 3 · Log verified",
      tier4_paper_reported: "Tier 4 · Paper reported",
    },
    tier_pills: {
      tier1_docker_reproduced: ["tier1", "🥇", "Tier 1", "Official reproduced"],
      tier2_traj_audited: ["tier2", "🥈", "Tier 2", "Trajectory audited"],
      tier3_log_verified: ["tier3", "🥉", "Tier 3", "Log verified"],
      tier4_paper_reported: ["tier4", "⚪", "Tier 4", "Paper reported"],
    },
    hw_warning: "⚠ Cross-hardware comparison · filter by Hardware to compare timings cleanly.",
    hw_mixed_compute: "Mixed CPU-only & GPU methods · filter by Compute to compare within the same compute class.",
    result_count: (n, modeLabel) => `${n} ${n === 1 ? "result" : "results"} in ${modeLabel} · 52 tasks per result`,
    col_method: "Method / evidence",
    col_fetch: "Fetch",
    col_official: "Original",
    col_strict: "StrictCF",
    col_strict_sub: "(zero-col)",
    col_pure: "Pure planning",
    col_mesh_col: "GT mesh col.",
    col_wall: "Wall med.",
    col_wall_sub: "s · B / IK / P",
    col_hw: "Budget / Compute",
    col_app: "App",
    col_ret: "Ret",
    badge_cpu: "CPU",
    badge_gpu: "GPU",
    badge_cpu_tip: hw => `CPU-only method (0 GPU used) · ${hw}`,
    badge_gpu_tip: hw => `GPU-accelerated method · ${hw}`,
    badge_in_process: "In-process",
    badge_in_process_tip: "Maintainer reference run executed in-process (not container-isolated)",
    badge_synthetic: "Synthetic",
    badge_sota_tip: "Top signed StrictCF result for this mode, compute class, budget and hardware",
    badge_sota_cpu: "♛ CPU SOTA",
    badge_sota_gpu: "♛ GPU SOTA",
    badge_sota_cpu_tip: "Top signed CPU-only StrictCF result on matching CPU hardware",
    badge_sota_gpu_tip: "Top signed GPU-accelerated StrictCF result on matching GPU hardware",
    link_code: "Code ↗",
    link_upstream: "Upstream ↗",
    link_paper: "Paper ↗",
    empty_table: "No results match these filters yet.",
    empty_trackb_title: "Track B · Grasp Planning is open for submissions",
    empty_trackb_body: "Track B fixes the open-source C++ OMPL RRT-Connect motion planner (FCL exact mesh / 5 mm voxel, cap 200 ranked grasps) so 6-DoF grasp generators are compared strictly apples-to-apples under MuJoCo 35 N physics and C++17 exact-mesh auditing.",
    empty_trackb_cta: "Submit a Track B Grasp Generator ↗",
    table_caption: "All primary rates use the full 52-task denominator (0/52 settling drops on MuJoCo via fetchbench-protocol v2.1.0). Fetch (z&x) measures target lift and pull; Original Protocol (z&x&e) matches the original FetchBench paper (CoRL 2024) by adding non-target disturbance < 0.10 m; StrictCF (FetchBench++ official primary metric) additionally enforces zero exact triangle-mesh collision on both planned phases against SHA-256-locked 24-piece FR3 CoACD concave link decompositions. Expand any row for 7-bucket failure attribution, category breakdown, timing shares, and provenance.",
    pareto_title: "Speed vs. Success Trade-off",
    pareto_sub: "Pareto frontier of median planning latency against 52-task success rate (higher & further left is better).",
    pareto_sub_all: "Comparing all 3 observation inputs (Exact-Mesh → Full-PC → Partial-PC) for the active track to highlight the sim-to-perception gap.",
    scope_current: "Current input",
    scope_all: "Compare 3 inputs",
    compare_hint: "Compare Partial-PC / Full-PC / Exact-Mesh →",
    compare_back: "← Back to current input only",
    btn_copy_latex: "Copy LaTeX",
    btn_copied_latex: "Copied LaTeX ✓",
    btn_export_svg: "Export SVG ↓",
    btn_reset_zoom: "Reset zoom",
    labels_smart: "Smart labels",
    labels_all: "All labels",
    axis_strict: "StrictCF",
    axis_official: "Original Protocol (z&x&e)",
    axis_fetch: "Fetch (z&x)",
    scale_zoom: "Auto-zoom",
    pareto_frontier: "Pareto frontier",
    legend_frontier: n => `Pareto frontier (${n})`,
    legend_cpu_frontier: n => `CPU frontier (${n})`,
    legend_gpu_frontier: n => `GPU frontier (${n})`,
    legend_dominated: n => `Other methods (${n})`,
    legend_cpu_shape: n => `CPU-only (${n})`,
    legend_gpu_shape: n => `GPU (${n})`,
    legend_hidden_labels: (shown, total) => `${shown}/${total} labeled · hover to spotlight · drag to zoom`,
    legend_drag_hint: "Hover to spotlight · Drag box to zoom",
    plot_zoomed_badge: "Zoomed · double-click to reset",
    gap_arrow_legend: "Exact-Mesh → Full-PC → Partial-PC",
    plot_note: "Click any point to inspect 52-task diagnostics above · Drag a box on the chart to zoom dense clusters.",
    plot_note_all: "Click any point to switch to its scene input and inspect above · Hover highlights a method's 3-input trajectory · Drag to zoom.",
    plot_missing: n => ` ${n} result(s) lack plottable diagnostics or positive wall time.`,
    plot_empty: "No results with timing and success diagnostics for this selection yet.",
    plot_better: "↖ Higher success · Faster",
    plot_x_axis: "Median Planning Wall Time (log scale · lower is faster)",
    plot_y_names: {
      strict_cf_success: "StrictCF Success",
      official_zxe: "Original Protocol Success (z&x&e)",
      official_success: "Fetch Success (z&x)",
    },
    tt_wall: "Wall median",
    tt_mode: "Scene input",
    tt_compute: "Compute",
    tt_breakdown: "Build / IK / Plan",
    tt_col: "GT Col (App / Ret)",
    tt_click: "Click to inspect",
    notes_title: "Dataset & MuJoCo Physics Notes",
    notes_p1: "Under Protocol v2.0 (fetchbench-protocol v2.1.0, MuJoCo 35 N aligned gripper, 8-worker parallel CPU execution), all 52 public tasks settle with 0/52 drops (max target Δz = 0.31 mm) and planner baselines evaluate in ~99 s (92.5–107.4 s for curobo_v2_fast / GraspGen; 101.5–126.1 s for VAMP; 198.5 s for OMPL RRT-Connect Mesh) with <1 s C++17 exact-mesh collision auditing against SHA-256-locked 24-piece FR3 CoACD concave link decompositions (0.001 mm max underfill, zero outward bloat beyond conv(visual/*.dae)). All primary leaderboard metrics use the full 52-task denominator.",
    footer_title: "FetchBench++ Public Leaderboard · MIT License",
    categories: {on_table: "On table", in_drawer: "In drawer", on_shelf: "On shelf", in_basket: "In basket"},
    failure: {
      success: ["Success", "#4A7865"],
      physical_grasp_slip: ["Physical slip", "#C9B38C"],
      approach_collision: ["Approach collision", "#CFA3A0"],
      retrieval_collision: ["Retrieval collision", "#A66265"],
      approach_plan_fail: ["Approach plan fail", "#B6C3D0"],
      retrieval_plan_fail: ["Retrieval plan fail", "#6D829B"],
      start_invalid: ["Invalid start", "#E2E6EA"],
    },
    timing: {build: ["Build", "#578073"], ik: ["Online IK", "#C7B084"], plan: ["Plan", "#4E6B87"]},
    drawer_failure: "Failure attribution",
    drawer_geom: "Geometry breakdown",
    drawer_cat: "Category",
    drawer_wall: "Wall time breakdown",
    drawer_wall_cap: "Phase medians and shares of accumulated time over 52 tasks.",
    drawer_median: "s median",
    drawer_no_diag: "Per-task diagnostics are unavailable for this historical paper record.",
    drawer_compliance: "Compliance and provenance",
    drawer_authors: "Authors",
    drawer_affil: "Affiliation",
    drawer_protocol: "Protocol",
    drawer_assets: "Upstream assets",
    drawer_pack: "Pack SHA-256",
    drawer_pack_demo: "Demo fixture match",
    drawer_pack_prod: "Production lock match",
    drawer_trackb: "Track B planner",
    drawer_sphere: "Sphere YAML SHA",
    drawer_evidence: "Evidence checked",
    drawer_commit: "Commit SHA",
    drawer_compute: "Compute class",
    drawer_compute_cpu: "CPU-only (0 GPU used)",
    drawer_compute_gpu: "GPU-accelerated",
    drawer_hw: "Hardware",
    drawer_host_gpu_unused: "host GPU unused",
    drawer_notes: "Notes",
    drawer_signed: "Signed",
    drawer_hidden: "Hidden Tier-2",
    drawer_included: "Included",
    drawer_public_only: "Public set only",
    drawer_declared: "Declared ✓",
    drawer_na: "N/A",
    drawer_unavailable: "Unavailable",
    drawer_full52: "Full 52-task",
    drawer_contact: "Grasp/Retract contact",
    drawer_drops: "Settling drops",
    drawer_repro: "Maintainer reproduction ↗",
    drawer_contact_sheet: "Open contact sheet ↗",
    drawer_failure_video: "Watch failure video ↗",
    drawer_failure_cases: "Failure cases",
    drawer_contact_preview: "Contact sheet preview",
    fairness_keys: {
      no_gt_mesh_in_pc: "No GT mesh in PC",
      no_oracle_pose_in_partial_pc: "No oracle pose in Partial-PC",
      no_task_specific_tuning: "No per-task tuning",
      public_code_available: "Public code available",
      same_timeout_all_tasks: "Uniform timeout across 52 tasks",
    },
    audit_text: {
      paper: "Published paper",
      log: "52-task log + C++17 exact-mesh diagnostics",
      log_in_process: "52-task log + C++17 exact-mesh diagnostics (in-process baseline)",
      trajectory_cpu: "Evaluator command digest, endpoints and CPU kinematics",
      exact_gt_mesh: "Exact GT mesh replay",
    },
    // Dynamic 3x3 Showcase strings
    sc_expand: "⤢ Inspect",
    sc_table_t1:  "On Table · Desk_0 t1",
    sc_drawer_t0: "In Drawer · DrawerShelf t0",
    sc_drawer_t3: "In Drawer · DrawerShelf t3",
    sc_drawer_raw_t2: "In Drawer · Drawer_0 t2",
    sc_shelf_t1:  "On Shelf · LargeShelf t1",
    sc_shelf_eket_t3: "On Shelf · EketShelf t3",
    sc_basket_t0: "In Basket · ShelfDesk t0",
    sc_basket_t1: "In Basket · ShelfDesk t1",
    sc_basket_rt_t0: "In Basket · RoundTable t0",
    sc_badge_pass: "StrictCF PASS",
    sc_badge_retcol: "Orig. Proto · Ret. Col.",
    sc_badge_fail: "0/52 Zero-Shot Gap",
    sc_badge_cua_fail: "E1 Timeout / Miss",
    sc_badge_cua_col: "E1 Approach Col.",
    sc_badge_rua: "Agentic RGB-D Rollout",
    sc_badge_ga_ref: "GA Fixed · Ref.",
    sc_badge_grasp_prev: "SO(3) Proposals",
    sc_title: (trackLabel, modeLabel) => `${trackLabel} · ${modeLabel} Simulation Showcase`,
    sc_sub_joint: (modeLabel, top) => top
      ? `MuJoCo 35 N rollouts synced to Joint Grasp-Motion (${modeLabel}). Current #1: ${top.name} (${top.count}/${top.n} = ${top.pct}% StrictCF). Click any rollout to inspect frame-by-frame.`
      : `MuJoCo 35 N rollouts showing the ${modeLabel} observation input for Joint Grasp-Motion.`,
    sc_sub_motion: (modeLabel, top) => top
      ? `Track A fixed-GA task setup & ${modeLabel} observation input (green forks = evaluator-supplied GT grasps). Current Track A #1 in ${modeLabel}: ${top.name} (${top.count}/${top.n} = ${top.pct}% StrictCF).`
      : `Track A fixed-GA task setup & ${modeLabel} observation input (green forks = evaluator-supplied GT grasps).`,
    sc_sub_grasp: (modeLabel, top) => top
      ? `Track B 6-DoF grasp evaluation under ${modeLabel} (locked OMPL RRT-Connect). Current #1: ${top.name} (${top.count}/${top.n} = ${top.pct}% StrictCF).`
      : `Track B protocol preview under ${modeLabel}: 6-DoF SE(3) grasp proposals evaluated on the active observation input before locked OMPL RRT-Connect execution (awaiting verified Track B submissions).`,
    sc_sub_vla: (modeLabel, top) => top
      ? `Track C2 zero-shot closed-loop VLA rollouts (front-left + eye-in-hand RGB, 15 Hz DROID native interface). Leading entry: ${top.name} (${top.count}/${top.n} = ${top.pct}% StrictCF).`
      : `Track C2 zero-shot closed-loop VLA rollouts (front-left + eye-in-hand RGB, 15 Hz).`,
    sc_sub_rua: (modeLabel, top) => top
      ? `Track D closed-loop Robot-Use Agent (RUA) rollouts (dual RGB-D + Python sandbox). Current #1: ${top.name} (${top.count}/${top.n} = ${top.pct}% StrictCF).`
      : `Track D closed-loop Robot-Use Agent (RUA) rollouts (dual RGB-D + Python sandbox).`,
    sc_sub_cua: (modeLabel, top) => top
      ? `Track E screenshot-and-click Computer-Use Agent (${modeLabel}) rollouts showing numbered model clicks and live MuJoCo dual-view execution. Current #1: ${top.name} (${top.count}/${top.n} = ${top.pct}% StrictCF).`
      : `Track E screenshot-and-click Computer-Use Agent (${modeLabel}) rollouts.`,
    sc_pill_mode: {
      "partial-pc": "2-cam Partial-PC input",
      "full-pc":    "360° Surface Full-PC input",
      "exact-mesh": "Exact GT Mesh · 0.0 mm audit",
      "closed-loop-rgb": "Dual RGB · 15 Hz Closed-Loop",
      "closed-loop-rgbd": "Dual RGB-D · Agentic Python Loop",
      "gui-basic": "1440×840 Screenshot · Raw Clicks",
      "gui-vamp": "1440×840 Screenshot · Clicks + VAMP",
    },
    sc_pill_trackb: "Protocol Preview · OMPL locked",
    sc_note_partial_joint: "Note: Under Partial-PC, In Basket (ShelfDesk t1) illustrates a classic 'dirty success' — it passes under the original FetchBench paper protocol (z&x&e), yet FetchBench++'s C++17 exact-mesh audit catches a retrieval collision against the occluded basket rim.",
    sc_note_motion: "Visualizing Track A's exact protocol inputs (authorized GT grasp annotations + active scene observation) with reference zero-collision FR3 execution across all 4 scene geometries.",
    sc_note_grasp: "Visualizing Track B's ranked SE(3) grasp candidate space (lime = top-ranked force-valid, emerald = valid, amber = rejected) over the active observation input prior to locked OMPL RRT-Connect planning.",
    sc_note_vla: "Side-by-side diagnostic rollouts showing the exact front-left and eye-in-hand RGB streams fed to zero-shot DROID VLA policies under MuJoCo 35 N physics and exact-mesh collision auditing.",
    sc_note_rua: "Diagnostic rollouts of multi-turn open-weight Robot-Use Agents executing RGB-D perception + Python tool calls with native Cartesian IK vs. collision-aware VAMP RRT-Connect.",
    sc_note_cua: "Recorded Track E browser console rollouts from gpt-6.3-astra (Codex CLI): numbered green markers show exact model pixel clicks (mouse.jsonl), paired with smooth MuJoCo playback from the recorded 60 Hz trajectory. Compare E2 (4/4 StrictCF PASS, incl. lateral 'front' cube-shelf entry on EketShelf t3) against E1 raw Cartesian clicks (approach collision on the same shelf).",
    sc_note_default: "Click any card to open full-size video inspection with playback controls and scrubbing.",
    leg_rgb_streams: "Front-Left & Eye-in-Hand RGB Streams",
    leg_rua_tools: "RGB-D 3D Tool Calls & Motion Execution",
    leg_cua_clicks: "Numbered Model Pixel Clicks (1440×840 GUI)",
    leg_cua_vamp: "Depth Pregrasp + Lateral Align + VAMP",
    leg_partial_scene: "Partial Scene PC (2-cam depth)",
    leg_full_scene: "Full 360° Scene PC (surface)",
    leg_target_pc: "Target Object PC (goal_xyz)",
    leg_cams: "Calibrated RGB-D Cameras",
    leg_ghost: "GT Scene Ghost (unobserved context)",
    leg_gt_scene: "GT Scene & Distractor Meshes",
    leg_gt_target: "Target Object Mesh",
    leg_joint_grasp: "Predicted Grasp & Joint EE Trail",
    leg_ga_grasps: "Fixed GT Grasps (GA) & Selected",
    leg_motion_trail: "Motion Planner EE Trail",
    leg_grasp_top: "Top-Ranked Valid SO(3) Grasps",
    leg_grasp_rej: "Rejected / Colliding Proposals",
    data_error: "Leaderboard data unavailable. Rebuild the site data and reload.",
  },
  zh: {
    page_title: "FetchBench++ · 公开排行榜",
    nav_paper: "论文 (arXiv) ↗",
    nav_sdk: "协议 SDK ↗",
    nav_protocol: "评测协议 ↗",
    nav_submit: "提交成绩 ↗",
    hero_eyebrow: "FETCHBENCH++ / 协议 V2.0 · 52 题 · 6 个赛道",
    hero_h1_top: "FetchBench++",
    hero_h1_bot: "公开排行榜",
    hero_desc: "六个赛道共用 52 道固定任务和精确三角网格碰撞审计，覆盖运动规划、抓取规划、联合抓取与运动、闭环 VLA、具身智能体和通过截图操作控制台的智能体。各赛道的模型决策耗时不同。",
    stat_tasks: "固定任务",
    stat_speed: "规划基线耗时",
    stat_inputs: "观测模态",
    stat_tracks: "评测赛道",
    rankings: "榜单排名",
    release_ready: v => `协议 v${v} · 全量 52 题`,
    release_preview: "预览状态 · 生产锁待定",
    badge_main: "主榜",
    track_c: "联合抓取-运动",
    track_a: "运动规划",
    track_b: "抓取规划",
    track_vla: "闭环 VLA",
    track_rua: "具身智能体 RUA",
    track_cua: "计算机操作智能体",
    e1: "E1 · 基础界面",
    e2: "E2 · VAMP 辅助",
    mode_names: {
      "gui-basic": "E1 · 基础界面",
      "gui-vamp": "E2 · VAMP 辅助",
      "partial-pc": "局部点云 Partial-PC",
      "full-pc": "完整点云 Full-PC",
      "exact-mesh": "精确网格 Exact-Mesh",
      "closed-loop-rgb": "闭环双目 RGB",
      "closed-loop-rgbd": "闭环 RGB-D + 代码工具",
    },
    mode_partial_sub: "双目深度点云",
    mode_full_sub: "360° 表面点云",
    mode_mesh_sub: "精确真值网格",
    cl_mode_pill: {
      "closed-loop-rgb": ["闭环双目 RGB", "前左视角 + 腕部相机 · 15 Hz · 零真值"],
      "closed-loop-rgbd": ["闭环 RGB-D + 代码沙箱", "标定双目 RGB-D + Python 工具调用 · 零真值"],
    },
    slice_track: {
      joint_grasp_motion: ["主榜 · 联合抓取-运动（赛道 C1）", "端到端模块化抓取+运动流水线 · 无真值抓取"],
      motion_planning:    ["诊断赛道 A · 运动规划", "评测器提供固定真值抓取 (GA) · 横向对比经典/GPU/神经运动规划器"],
      grasp_planning:     ["诊断赛道 B · 抓取规划", "锁定开源 OMPL RRT-Connect（上限 200 抓取）· 横向对比 6-DoF 抓取生成器"],
      closed_loop_vla:    ["诊断赛道 C2 · 闭环 VLA 策略", "零样本闭环 RGB 视觉-语言-动作策略 · 精确三角网格碰撞审计"],
      agentic_rua:        ["诊断赛道 D · 具身智能体 (RUA)", "多轮 Python 代码调用具身智能体 · 原生笛卡尔 IK 对比 VAMP 避障规划工具"],
      computer_use:       ["赛道 E · 计算机操作智能体", "仅通过双视角截图和鼠标点击操作机器人 · 300 s 上限或不限时研究组"],
    },
    slice_mode: {
      "partial-pc": "输入：双目 EGL 深度+分割局部点云（scene_xyz, goal_xyz），存在真实相机遮挡，无真值网格",
      "full-pc":    "输入：完整 360° 表面采样点云（scene_xyz, goal_xyz），无相机遮挡，无真值网格",
      "exact-mesh": "输入：特权精确三角网格（Exact GT Mesh）与真值位姿",
      "closed-loop-rgb": "输入：双路 RGB 图像流（无遮挡前左视角 + 标定腕部相机）+ 7-DoF 本体状态 + 文本指令，零真值/零深度",
      "closed-loop-rgbd": "输入：双目标定 RGB-D 视图 + Python 工具沙箱（HSV 3D 定位与测距 + robot.goto），严格零真值泄露",
      "gui-basic": "E1 · 增量平移、旋转和夹爪开合",
      "gui-vamp": "E2 · 增加图像选点、横向对齐以及 VAMP 预抓和回位规划",
    },
    filter_budget: "时间预算",
    filter_tier: "验证等级",
    filter_compute: "算力类型",
    filter_gpu: "硬件平台",
    filter_search: "搜索",
    search_placeholder: "方法名或作者",
    all_budgets: "全部预算",
    all_tiers: "全部等级",
    all_compute: "全部算力",
    compute_cpu: "纯 CPU",
    compute_gpu: "GPU 加速",
    all_gpus: "全部硬件",
    budget_official_60s: "官方 60s",
    budget_fast_5s: "快速 ≤5s",
    budget_custom: "自定义",
    budget_cua_300s: "300s 上限",
    budget_cua_uncapped: "不限时",
    tier_opts: {
      tier1_docker_reproduced: "Tier 1 · 官方复现",
      tier2_traj_audited: "Tier 2 · 轨迹签名审计",
      tier3_log_verified: "Tier 3 · 全量日志校验",
      tier4_paper_reported: "Tier 4 · 论文报告值",
    },
    tier_pills: {
      tier1_docker_reproduced: ["tier1", "🥇", "Tier 1", "官方复现"],
      tier2_traj_audited: ["tier2", "🥈", "Tier 2", "轨迹签名审计"],
      tier3_log_verified: ["tier3", "🥉", "Tier 3", "全量日志校验"],
      tier4_paper_reported: ["tier4", "⚪", "Tier 4", "论文报告值"],
    },
    hw_warning: "⚠ 当前混合了不同硬件平台 · 请筛选「硬件平台」后再横向对比耗时。",
    hw_mixed_compute: "当前同时包含纯 CPU 与 GPU 加速方法 · 可按「算力类型」分别横向对比耗时。",
    result_count: (n, modeLabel) => `${modeLabel} 共 ${n} 条记录 · 每条包含完整 52 题`,
    col_method: "方法 / 验证凭证",
    col_fetch: "取出率",
    col_official: "原论文协议",
    col_strict: "严格零碰",
    col_strict_sub: "(StrictCF)",
    col_pure: "纯规划成功率",
    col_mesh_col: "精确网格碰撞",
    col_wall: "中位耗时",
    col_wall_sub: "s · 构图/IK/规划",
    col_hw: "预算 / 算力",
    col_app: "接近",
    col_ret: "回撤",
    badge_cpu: "CPU",
    badge_gpu: "GPU",
    badge_cpu_tip: hw => `纯 CPU 方法（零 GPU 占用）· ${hw}`,
    badge_gpu_tip: hw => `GPU 加速方法 · ${hw}`,
    badge_in_process: "进程内基线",
    badge_in_process_tip: "维护者在同进程中运行的参考基线（非容器隔离）",
    badge_synthetic: "合成示例",
    badge_sota_tip: "同模态、算力类型、预算与硬件组内签名复现 StrictCF 第一名",
    badge_sota_cpu: "♛ CPU SOTA",
    badge_sota_gpu: "♛ GPU SOTA",
    badge_sota_cpu_tip: "同 CPU 硬件组内纯 CPU 方法 StrictCF 第一名",
    badge_sota_gpu_tip: "同 GPU 硬件组内 GPU 加速方法 StrictCF 第一名",
    link_code: "代码 ↗",
    link_upstream: "上游 ↗",
    link_paper: "论文 ↗",
    empty_table: "当前筛选条件下暂无已验证记录。",
    empty_trackb_title: "赛道 B · 抓取规划榜单开放提交中",
    empty_trackb_body: "赛道 B 锁定开源 C++ OMPL RRT-Connect 运动规划器（FCL 精确网格 / 5 mm 体素，最多 200 个排序候选抓取），在 MuJoCo 35 N 物理引擎与 C++17 精确网格审计下严格公平对比各类 6-DoF 抓取生成算法。",
    empty_trackb_cta: "提交赛道 B 抓取规划成绩 ↗",
    table_caption: "所有主榜指标均以完整 52 题为分母（fetchbench-protocol v2.1.0 MuJoCo 后端 0/52 开局掉落）。取出率 (z&x) 考核目标抬升与取出；原论文协议 (z&x&e) 沿用 FetchBench 原论文 (CoRL 2024) 指标，增加非目标物位移 < 0.10 m；StrictCF（FetchBench++ 官方主指标）进一步基于 SHA-256 锁定的 24 块 FR3 CoACD 真实凹分解网格，要求接近与回撤两阶段零精确三角网格碰撞。点击任意行可展开查看 7 桶失败归因、场景几何分布、阶段耗时与溯源信息。",
    pareto_title: "速度–成功率权衡曲线",
    pareto_sub: "中位规划耗时与 52 题成功率的帕累托前沿（越靠左上角代表成功率越高且速度越快）。",
    pareto_sub_all: "同屏对比当前赛道在 Exact-Mesh → Full-PC → Partial-PC 三种观测输入下的成功率与耗时变化。",
    scope_current: "当前模态",
    scope_all: "对比三模态",
    compare_hint: "一键对比三模态（Partial / Full / Mesh）→",
    compare_back: "← 仅看当前模态",
    btn_copy_latex: "复制 LaTeX 表格",
    btn_copied_latex: "已复制 LaTeX ✓",
    btn_export_svg: "导出矢量 SVG ↓",
    btn_reset_zoom: "重置缩放",
    labels_smart: "智能标注",
    labels_all: "全部标注",
    axis_strict: "严格零碰 (StrictCF)",
    axis_official: "原论文协议 (z&x&e)",
    axis_fetch: "取出率 (z&x)",
    scale_zoom: "自适应缩放",
    pareto_frontier: "帕累托前沿",
    legend_frontier: n => `帕累托前沿 (${n})`,
    legend_cpu_frontier: n => `CPU 前沿 (${n})`,
    legend_gpu_frontier: n => `GPU 前沿 (${n})`,
    legend_dominated: n => `非前沿方法 (${n})`,
    legend_cpu_shape: n => `纯 CPU (${n})`,
    legend_gpu_shape: n => `GPU 加速 (${n})`,
    legend_hidden_labels: (shown, total) => `已标 ${shown}/${total} 个 · 悬停聚焦 · 拖拽框选放大`,
    legend_drag_hint: "悬停聚焦 · 拖拽框选放大",
    plot_zoomed_badge: "已局部缩放 · 双击重置",
    gap_arrow_legend: "Exact-Mesh → Full-PC → Partial-PC 退化轨迹",
    plot_note: "点击节点展开上方 52 题详情 · 鼠标在图内拖拽框选可放大密集区域，双击重置。",
    plot_note_all: "点击节点切换模态并展开详情 · 悬停高亮同方法三模态轨迹 · 拖拽框选可放大密集区域。",
    plot_missing: n => ` 另有 ${n} 条记录缺少可绘制耗时或诊断字段。`,
    plot_empty: "当前筛选条件下暂无可绘制的耗时与成功率数据。",
    plot_better: "↖ 成功率更高 · 速度更快",
    plot_x_axis: "单任务中位规划耗时（对数坐标 · 越靠左越快）",
    plot_y_names: {
      strict_cf_success: "StrictCF 零碰撞成功率",
      official_zxe: "原论文协议成功率 (z&x&e)",
      official_success: "目标取出率 (z&x)",
    },
    tt_wall: "中位总耗时",
    tt_mode: "观测模态",
    tt_compute: "算力类型",
    tt_breakdown: "构图 / IK / 规划",
    tt_col: "精确碰撞 (近/回)",
    tt_click: "点击展开行详情",
    notes_title: "数据集与 MuJoCo 物理说明",
    notes_p1: "在 Protocol v2.0（fetchbench-protocol v2.1.0，MuJoCo 35 N 对齐夹爪，CPU 8 路并行）下，全部 52 题开局静置实现 0/52 掉落（最大目标 Δz = 0.31 mm），单卡 RTX 4090 跑完完整 52 题仅需约 99 秒（curobo_v2_fast / GraspGen 92.5–107.4 s，VAMP 101.5–126.1 s，OMPL RRT-Connect Mesh 198.5 s），全量 52 题 C++17 精确网格碰撞审计基于 SHA-256 锁定的 24 块 FR3 CoACD 真实凹分解网格（最大欠包络 0.001 mm、零外凸膨胀），耗时 <1 秒。主榜全部指标均以完整 52/52 题为分母。",
    footer_title: "FetchBench++ 公开排行榜 · MIT 开源协议",
    categories: {on_table: "桌面 (On table)", in_drawer: "抽屉 (In drawer)", on_shelf: "书架 (On shelf)", in_basket: "篮筐 (In basket)"},
    failure: {
      success: ["成功", "#4A7865"],
      physical_grasp_slip: ["物理滑脱", "#C9B38C"],
      approach_collision: ["接近碰撞", "#CFA3A0"],
      retrieval_collision: ["回撤碰撞", "#A66265"],
      approach_plan_fail: ["接近规划失败", "#B6C3D0"],
      retrieval_plan_fail: ["回撤规划失败", "#6D829B"],
      start_invalid: ["起点无效", "#E2E6EA"],
    },
    timing: {build: ["构图", "#578073"], ik: ["在线 IK", "#C7B084"], plan: ["规划", "#4E6B87"]},
    drawer_failure: "失败归因（7 桶）",
    drawer_geom: "场景几何分布",
    drawer_cat: "场景类别",
    drawer_wall: "耗时分解",
    drawer_wall_cap: "52 题各阶段中位数及累计总耗时占比。",
    drawer_median: "s 中位",
    drawer_no_diag: "该历史论文记录不包含逐题诊断数据。",
    drawer_compliance: "合规与溯源信息",
    drawer_authors: "作者",
    drawer_affil: "机构",
    drawer_protocol: "评测协议",
    drawer_assets: "上游资产提交",
    drawer_pack: "Pack SHA-256",
    drawer_pack_demo: "示例锁匹配",
    drawer_pack_prod: "生产锁匹配",
    drawer_trackb: "Track B 固定规划器",
    drawer_sphere: "球模型 YAML SHA",
    drawer_evidence: "已核验凭证",
    drawer_commit: "源码 Commit",
    drawer_compute: "算力类型",
    drawer_compute_cpu: "纯 CPU（零 GPU 占用）",
    drawer_compute_gpu: "GPU 加速",
    drawer_hw: "硬件配置",
    drawer_host_gpu_unused: "宿主机 GPU 未使用",
    drawer_notes: "备注",
    drawer_signed: "维护者签名",
    drawer_hidden: "隐藏测试集 Tier-2",
    drawer_included: "已包含",
    drawer_public_only: "仅公开集",
    drawer_declared: "已声明 ✓",
    drawer_na: "不适用",
    drawer_unavailable: "无",
    drawer_full52: "全量 52 题",
    drawer_contact: "抓取/抬升接触率",
    drawer_drops: "开局掉落",
    drawer_repro: "维护者复现记录 ↗",
    drawer_contact_sheet: "查看拼接图 ↗",
    drawer_failure_video: "观看失败回放 ↗",
    drawer_failure_cases: "失败案例",
    drawer_contact_preview: "拼接图预览",
    fairness_keys: {
      no_gt_mesh_in_pc: "点云模式禁用真值网格",
      no_oracle_pose_in_partial_pc: "局部点云禁用真值位姿",
      no_task_specific_tuning: "无单题调参",
      public_code_available: "公开代码仓库",
      same_timeout_all_tasks: "52 题统一超时预算",
    },
    audit_text: {
      paper: "已发表论文",
      log: "52 题完整日志 + C++17 精确网格诊断",
      log_in_process: "52 题完整日志 + C++17 精确网格诊断（进程内基线）",
      trajectory_cpu: "评测器指令摘要、端点与 CPU 运动学核验",
      exact_gt_mesh: "精确 GT 三角网格重放核验",
    },
    // Dynamic 3x3 Showcase strings
    sc_expand: "⤢ 放大检视",
    sc_table_t1:  "桌面 · Desk_0 t1",
    sc_drawer_t0: "抽屉 · DrawerShelf t0",
    sc_drawer_t3: "抽屉 · DrawerShelf t3",
    sc_drawer_raw_t2: "抽屉 · Drawer_0 t2",
    sc_shelf_t1:  "多层书架 · LargeShelf t1",
    sc_shelf_eket_t3: "方格书架 · EketShelf t3",
    sc_basket_t0: "篮筐 · ShelfDesk t0",
    sc_basket_t1: "篮筐 · ShelfDesk t1",
    sc_basket_rt_t0: "篮筐 · RoundTable t0",
    sc_badge_pass: "StrictCF 零碰通过",
    sc_badge_retcol: "原协议通过 · 回撤穿模",
    sc_badge_fail: "0/52 零样本鸿沟",
    sc_badge_cua_fail: "E1 裸点击未取回",
    sc_badge_cua_col: "E1 接近穿模碰撞",
    sc_badge_rua: "具身智能体 RGB-D 回放",
    sc_badge_ga_ref: "固定 GA · 参考回放",
    sc_badge_grasp_prev: "SO(3) 抓取候选",
    sc_title: (trackLabel, modeLabel) => `${trackLabel} · ${modeLabel} 仿真回放`,
    sc_sub_joint: (modeLabel, top) => top
      ? `与当前「联合抓取-运动 · ${modeLabel}」同步的 MuJoCo 35 N 仿真与观测输入呈现。当前第一：${top.name}（StrictCF ${top.count}/${top.n} = ${top.pct}%）。点击任意卡片可放大逐帧检视。`
      : `与当前「联合抓取-运动 · ${modeLabel}」同步的 MuJoCo 35 N 仿真与观测输入呈现。`,
    sc_sub_motion: (modeLabel, top) => top
      ? `赛道 A（运动规划）固定真值抓取 (GA) 与「${modeLabel}」输入呈现（绿色夹爪为评测器提供的授权真值抓取）。当前赛道 A 第一：${top.name}（StrictCF ${top.count}/${top.n} = ${top.pct}%）。`
      : `赛道 A（运动规划）固定真值抓取 (GA) 与「${modeLabel}」观测输入呈现。`,
    sc_sub_grasp: (modeLabel, top) => top
      ? `赛道 B（抓取规划 · 锁定 OMPL RRT-Connect）在「${modeLabel}」输入下的 6-DoF 抓取评测。当前第一：${top.name}（StrictCF ${top.count}/${top.n} = ${top.pct}%）。`
      : `赛道 B（抓取规划）协议示意：呈现「${modeLabel}」观测输入及目标物体上的 6-DoF SE(3) 候选抓取分布，随后交由锁定的 OMPL RRT-Connect 执行验证（等待首批赛道 B 提交）。`,
    sc_sub_vla: (modeLabel, top) => top
      ? `赛道 C2 零样本闭环 VLA 回放（前左+腕部双目 RGB，15 Hz DROID 原生接口）。当前记录：${top.name}（StrictCF ${top.count}/${top.n} = ${top.pct}%）。`
      : `赛道 C2 零样本闭环 VLA 仿真诊断回放（前左+腕部双目 RGB，15 Hz）。`,
    sc_sub_rua: (modeLabel, top) => top
      ? `赛道 D 闭环具身智能体 (RUA) 回放（双目 RGB-D + Python 工具沙箱）。当前第一：${top.name}（StrictCF ${top.count}/${top.n} = ${top.pct}%）。`
      : `赛道 D 闭环具身智能体 (RUA) 仿真诊断回放（双目 RGB-D + Python 工具沙箱）。`,
    sc_sub_cua: (modeLabel, top) => top
      ? `赛道 E 截屏点击式计算机操作智能体（${modeLabel}）真实控制台回放，叠加模型点击编号与连续 MuJoCo 双视角轨迹。当前第一：${top.name}（StrictCF ${top.count}/${top.n} = ${top.pct}%）。`
      : `赛道 E 截屏点击式计算机操作智能体（${modeLabel}）真实控制台回放。`,
    sc_pill_mode: {
      "partial-pc": "双目局部点云输入",
      "full-pc":    "360° 完整点云输入",
      "exact-mesh": "精确真值网格 · 0.0 mm 审计",
      "closed-loop-rgb": "双目 RGB · 15 Hz 闭环控制",
      "closed-loop-rgbd": "双目 RGB-D · 多轮代码工具闭环",
      "gui-basic": "1440×840 截图 · 裸笛卡尔点击",
      "gui-vamp": "1440×840 截图 · 点击 + VAMP",
    },
    sc_pill_trackb: "协议示意 · 锁定 OMPL",
    sc_note_partial_joint: "注：在局部点云 (Partial-PC) 下，篮筐（ShelfDesk t1）展示了 FetchBench++ 捕获的典型“伪成功”——按原论文协议 (z&x&e) 判为通过，但 FetchBench++ 的 C++17 精确三角网格审计检出回撤阶段擦碰了被相机遮挡的篮筐边缘。",
    sc_note_motion: "呈现赛道 A 的真实协议输入（绿色固定真值抓取 GA + 当前观测点云/网格）与四类场景几何下的 FR3 零碰撞参考执行；点击任意卡片可放大暂停查看。",
    sc_note_grasp: "呈现赛道 B 在当前观测模态下的 6-DoF 候选抓取空间（黄绿=高分有效抓取，青绿=有效抓取，橙黄=无效/碰撞候选），点击任意卡片可放大检视。",
    sc_note_vla: "左右分屏展示零样本 DROID VLA 策略实际接收的前左与腕部双目 RGB 视觉输入及 MuJoCo 35 N 物理闭环执行轨迹。",
    sc_note_rua: "展示开源权重具身智能体（Fast-RUA）通过 RGB-D 3D 感知与 Python 工具调用完成抓取与避障运动执行的闭环过程。",
    sc_note_cua: "呈现赛道 E 领跑模型 gpt-6.3-astra（Codex CLI）真实浏览器控制台回放：绿色编号标记为模型实际点击像素（mouse.jsonl），双相机区域由记录的 60 Hz 物理轨迹连续渲染。对比 E2（四类场景全部 StrictCF 零碰通过，含 EketShelf t3 侧向“从正面”探入）与 E1 裸笛卡尔点击（同书架接近碰撞）。",
    sc_note_default: "点击任意卡片即可打开大图检视窗口，支持暂停与拖拽时间轴逐帧观察点云与机械臂间隙。",
    leg_rgb_streams: "前左视角与腕部双目 RGB 流",
    leg_rua_tools: "RGB-D 3D 感知工具与运动执行",
    leg_cua_clicks: "模型实际鼠标点击坐标编号 (1440×840 GUI)",
    leg_cua_vamp: "深度预抓 + 横向对齐 + VAMP 规划",
    leg_partial_scene: "局部场景点云 (双目深度)",
    leg_full_scene: "完整 360° 场景点云 (表面采样)",
    leg_target_pc: "目标物体点云 (goal_xyz)",
    leg_cams: "标定双目 RGB-D 相机",
    leg_ghost: "GT 真值轮廓（遮挡对照）",
    leg_gt_scene: "真值场景与干扰物网格",
    leg_gt_target: "目标物体网格",
    leg_joint_grasp: "联合预测抓取与末端轨迹",
    leg_ga_grasps: "固定真值抓取 (GA) 与选中抓取",
    leg_motion_trail: "运动规划末端轨迹",
    leg_grasp_top: "高分有效 SO(3) 候选抓取",
    leg_grasp_rej: "无效 / 碰撞抓取候选",
    data_error: "排行榜数据加载失败，请重建站点数据后刷新页面。",
  },
};

function allowedMode(track, mode) {
  if (track === "computer_use") return GUI_MODES.includes(mode);
  if (CLOSED_LOOP_TRACKS.has(track)) return TRACK_MODE[track] === mode;
  return OPEN_LOOP_MODES.includes(mode);
}

function readInitialParams() {
  let lang = "en", track = "joint_grasp_motion", mode = null, scope = "current", labels = "smart", compute = "";
  try {
    const q = new URLSearchParams(location.search);
    const ql = q.get("lang");
    if (ql === "zh" || ql === "en") lang = ql;
    else {
      const saved = localStorage.getItem("fetchbench_lang");
      if (saved === "zh" || saved === "en") lang = saved;
    }
    const qt = q.get("track");
    if (TRACKS.includes(qt)) track = qt;
    const qm = q.get("mode");
    if (allowedMode(track, qm)) mode = qm;
    const qs = q.get("scope");
    if (qs === "all" || qs === "current") scope = qs;
    const qlab = q.get("labels");
    if (qlab === "smart" || qlab === "all") labels = qlab;
    const qc = q.get("compute");
    if (qc === "cpu" || qc === "gpu") compute = qc;
  } catch {}
  return { lang, track, mode, scope, labels, compute };
}

const initP = readInitialParams();
const state = {
  data: null,
  lang: initP.lang,
  track: initP.track,
  sort: "strict_cf_success",
  direction: -1,
  axis: "strict_cf_success",
  scale: "zoom",
  scope: initP.scope,
  labels: initP.labels,
  compute: initP.compute,
  zoom: null,
  expanded: null,
  modes: { ...TRACK_MODE, ...(initP.mode ? { [initP.track]: initP.mode } : {}) },
  showcaseKey: "",
};
const t = () => I18N[state.lang] || I18N.en;
const activeMode = () => state.modes[state.track] || "partial-pc";

function syncUrl() {
  try {
    if (location.protocol === "file:") return;
    const params = new URLSearchParams();
    if (state.track !== "joint_grasp_motion") params.set("track", state.track);
    if (activeMode() !== "partial-pc") params.set("mode", activeMode());
    if (state.compute) params.set("compute", state.compute);
    if (state.lang !== "en") params.set("lang", state.lang);
    const qs = params.toString();
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  } catch {}
}

const PALETTE = ["#4A6680", "#46736C", "#B07B66", "#7B6D86", "#B69C6E", "#6F8EA3", "#778A74", "#9E6A72"];
const FRONTIER_COLOR = "#2F5E57";
const GPU_FRONTIER_COLOR = "#9B6450";
const MODE_COLORS = { "exact-mesh": "#315A5C", "full-pc": "#6E8FA2", "partial-pc": "#B88B72" };

function methodColor(name) {
  const n = name.toLowerCase();
  if (n.includes("ompl") && n.includes("bit")) return "#6F8EA3";
  if (n.includes("ompl")) return "#4A6680";
  if (n.includes("graspgen")) return "#7B6D86";
  if (n.includes("vn-edge")) return "#9E6A72";
  if (n.includes("edgegrasp")) return "#46736C";
  if (n.includes("m2t2")) return "#B69C6E";
  if (n.includes("contact")) return "#B07B66";
  if (n.includes("neural mp")) return "#9E6A72";
  if (n.includes("mpinet") || n.includes("mπnet")) return "#778A74";
  if (n.includes("1451")) return "#46736C";
  if (n.includes("61-sph") || n.includes("61 sph")) return "#B07B66";
  if (n.includes("curobo")) return "#46736C";
  if (n.includes("fcit")) return "#778A74";
  if (n.includes("vamp")) return "#B69C6E";
  if (n.includes("gpt-6.3") && n.includes("freefall")) return "#B69C6E";
  if (n.includes("gpt-6.3")) return "#46736C";
  if (n.includes("deepseek") && n.includes("max")) return "#4A6680";
  if (n.includes("deepseek") && n.includes("freefall")) return "#9E6A72";
  if (n.includes("deepseek")) return "#7B6D86";
  if (n.includes("fast-rua-9b")) return "#46736C";
  if (n.includes("fast-rua-4b")) return "#B07B66";
  if (n.includes("pi0.5") || n.includes("π0.5")) return "#7B6D86";
  if (n.includes("fast")) return "#4A6680";
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTE[hash % PALETTE.length];
}

function shortGpu(gpu) {
  return (gpu || "").replace(/^NVIDIA\s+GeForce\s+/i, "").replace(/^NVIDIA\s+/i, "");
}

function shortCpu(cpu, threads) {
  let s = (cpu || "CPU")
    .replace(/\b\d+-Core Processor\b/i, "")
    .replace(/\bProcessor\b/i, "")
    .replace(/\bCPU\b/i, "")
    .replace(/^AMD\s+/i, "")
    .replace(/^Intel\(R\)\s+Core\(TM\)\s+/i, "Intel ")
    .replace(/^Intel\(R\)\s+Xeon\(R\)\s+/i, "Xeon ")
    .replace(/\s+/g, " ")
    .trim();
  if (s.length > 18) s = s.slice(0, 17).trimEnd() + "…";
  return threads ? `${s} · ${threads}T` : s;
}

function effectiveHardwareLabel(meta) {
  return computeOf(meta) === "cpu"
    ? shortCpu(meta.hardware?.cpu, meta.hardware?.num_threads)
    : shortGpu(meta.hardware?.gpu);
}

function effectiveHardwareKey(meta) {
  return computeOf(meta) === "cpu"
    ? `cpu:${meta.hardware?.cpu || "CPU"} (${meta.hardware?.num_threads || "?"}T)`
    : `gpu:${meta.hardware?.gpu || "GPU"}`;
}

function effectiveHardwareOptionText(key) {
  if (key.startsWith("cpu:")) return `CPU · ${key.slice(4)}`;
  if (key.startsWith("gpu:")) return `GPU · ${shortGpu(key.slice(4))}`;
  return key;
}

function formatSec(ms) {
  const s = ms / 1000;
  if (s === 0) return "0";
  if (s >= 10) return s.toFixed(1);
  if (s >= 0.05) return s.toFixed(2);
  return s.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
}

function formatLatency(ms) {
  return `${formatSec(ms)}s`;
}

function formatTickMs(ms) {
  const s = ms / 1000;
  return `${Number(s.toPrecision(3))} s`;
}

const number = new Intl.NumberFormat("en", {maximumFractionDigits: 1});
const percent = (value) => `${number.format(value)}%`;
const score = (value) => value ? percent(value.pct) : "—";

function el(tag, name = "", value = null) {
  const element = document.createElement(tag);
  if (name) element.className = name;
  if (value !== null) element.textContent = value;
  return element;
}

function add(parent, tag, name, value) {
  const element = el(tag, name, value);
  parent.append(element);
  return element;
}

function external(label, url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || parsed.username || parsed.password) return null;
    const anchor = el("a", "", label);
    anchor.href = parsed.href;
    anchor.rel = "noopener noreferrer";
    anchor.target = "_blank";
    return anchor;
  } catch {
    return null;
  }
}

function syncTabButtons() {
  const isCL = CLOSED_LOOP_TRACKS.has(state.track);
  for (const button of document.querySelectorAll("[data-track]")) {
    const active = button.dataset.track === state.track;
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
    if (active) $("rank-panel").setAttribute("aria-labelledby", button.id);
  }
  const mode = activeMode();
  const modeTabs = $("mode-tabs");
  const clPill = $("closed-loop-mode-pill");
  const isScreen = state.track === "computer_use";
  $("screen-modes").hidden = !isScreen;
  if (modeTabs) modeTabs.hidden = isCL;
  if (clPill) {
    clPill.hidden = !isCL || isScreen;
    if (isCL && !isScreen) {
      const [title, sub] = (t().cl_mode_pill && t().cl_mode_pill[mode]) || [mode, ""];
      clPill.replaceChildren();
      add(clPill, "strong", "", title);
      if (sub) add(clPill, "small", "", sub);
    }
  }
  const scopeToggle = $("scope-toggle");
  if (scopeToggle) scopeToggle.hidden = isCL;
  for (const button of document.querySelectorAll("[data-mode]")) {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  }
  for (const button of document.querySelectorAll("[data-scope]")) {
    button.setAttribute("aria-pressed", String(button.dataset.scope === state.scope));
  }
  for (const button of document.querySelectorAll("[data-labels]")) {
    button.setAttribute("aria-pressed", String(button.dataset.labels === state.labels));
  }
  for (const button of document.querySelectorAll("[data-axis]")) {
    button.setAttribute("aria-pressed", String(button.dataset.axis === state.axis));
  }
  for (const button of document.querySelectorAll("[data-scale]")) {
    button.setAttribute("aria-pressed", String(button.dataset.scale === state.scale));
  }
}

function renderSliceSpec() {
  const dict = t();
  const host = $("slice-spec");
  if (!host) return;
  const [trName, trDesc] = dict.slice_track[state.track];
  const modeDesc = dict.slice_mode[activeMode()];
  host.replaceChildren();
  add(host, "strong", "", trName);
  add(host, "span", "", trDesc);
  add(host, "span", "spec-sep", "·");
  add(host, "span", "", modeDesc);
  if (state.track === "computer_use") {
    const zh = state.lang === "zh";
    const guide = add(host, "a", "replay-guide", zh ? "复现轨迹与测试模型 ↗" : "Replay or test your model ↗");
    guide.href = new URL(zh ? "../track_e/README_CN.md" : "../track_e/README.md", $("protocol-link").href).href;
    guide.target = "_blank";
    guide.rel = "noopener noreferrer";
  }
}

function applyLanguage() {
  const dict = t();
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = dict.page_title;
  if ($("paper-link")) $("paper-link").textContent = dict.nav_paper;
  $("sdk-link").textContent = dict.nav_sdk;
  $("protocol-link").textContent = dict.nav_protocol;
  $("submit-link").textContent = dict.nav_submit;
  $("hero-eyebrow").textContent = dict.hero_eyebrow;
  const h1 = $("page-title");
  h1.replaceChildren(document.createTextNode(dict.hero_h1_top), document.createElement("br"),
    document.createTextNode(dict.hero_h1_bot), el("span", "", "."));
  $("hero-desc").textContent = dict.hero_desc;
  $("stat-tasks").textContent = dict.stat_tasks;
  $("stat-speed").textContent = dict.stat_speed;
  $("stat-inputs").textContent = dict.stat_inputs;
  $("stat-tracks").textContent = dict.stat_tracks;
  $("ranking-title").textContent = dict.rankings;
  $("hardware-notice").textContent = dict.hw_warning;
  $("table-caption").textContent = dict.table_caption;
  $("pareto-title").textContent = dict.pareto_title;
  $("notes-title").textContent = dict.notes_title;
  $("notes-p1").textContent = dict.notes_p1;
  $("footer-title").textContent = dict.footer_title;
  $("search").placeholder = dict.search_placeholder;

  document.querySelectorAll("[data-i18n]").forEach(node => {
    const key = node.dataset.i18n;
    if (typeof dict[key] === "string") node.textContent = dict[key];
  });
  document.querySelectorAll("[data-lang]").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  });

  const budSel = $("budget").value;
  $("budget").replaceChildren(
    new Option(dict.all_budgets, ""),
    new Option(dict.budget_official_60s, "official_60s"),
    new Option(dict.budget_fast_5s, "fast_5s"),
    new Option(dict.budget_custom, "custom"),
  );
  $("budget").value = budSel;

  const tSel = $("tier").value;
  $("tier").replaceChildren(
    new Option(dict.all_tiers, ""),
    ...Object.entries(dict.tier_opts).map(([k, v]) => new Option(v, k)),
  );
  $("tier").value = tSel;

  const cSel = state.compute || $("compute").value;
  $("compute").replaceChildren(
    new Option(dict.all_compute, ""),
    new Option(dict.compute_cpu, "cpu"),
    new Option(dict.compute_gpu, "gpu"),
  );
  $("compute").value = cSel;

  state.showcaseKey = "";
  if (state.data) {
    const release = $("release-state");
    release.textContent = state.data.production_ready
      ? dict.release_ready(state.data.protocol_version)
      : dict.release_preview;
    fillGpu();
    render();
  }
}

function rowValue(entry, field) {
  if (field === "wall") return entry.summary.timing_breakdown_ms?.total_wall_med_ms ?? null;
  return entry.summary.metrics[field]?.pct ?? null;
}

function tierRank(entry) {
  return Object.keys(I18N.en.tier_pills).indexOf(entry.meta.verification_tier);
}

function compareScores(a, b) {
  return (rowValue(b, "strict_cf_success") ?? -1) - (rowValue(a, "strict_cf_success") ?? -1)
    || (rowValue(b, "official_zxe") ?? -1) - (rowValue(a, "official_zxe") ?? -1)
    || (rowValue(b, "official_success") ?? -1) - (rowValue(a, "official_success") ?? -1)
    || a.meta.submission_id.localeCompare(b.meta.submission_id);
}

function crownWinners(entries) {
  const signed = entries.filter(item => item.meta.verification_tier === TIER1
    && item.attestation && !item.meta.demo).sort(compareScores);
  const sliceDevices = new Map();
  for (const entry of signed) {
    const m = entry.meta;
    const sk = `${m.track}|${observation(m.mode)}`;
    if (!sliceDevices.has(sk)) sliceDevices.set(sk, new Set());
    sliceDevices.get(sk).add(computeOf(m));
  }
  const winners = new Map();
  const groupWinner = new Map();
  for (const entry of signed) {
    const m = entry.meta;
    const dev = computeOf(m);
    const hwTuple = dev === "cpu"
      ? [m.hardware.cpu, m.hardware.num_threads, m.hardware.ram_gb]
      : [m.hardware.gpu, m.hardware.cpu, m.hardware.num_threads, m.hardware.ram_gb];
    const group = JSON.stringify([m.track, observation(m.mode), backendOf(m), m.budget_tier, m.timeout_s, dev, ...hwTuple]);
    if (!groupWinner.has(group)) {
      groupWinner.set(group, `${m.track}/${m.submission_id}`);
      const sk = `${m.track}|${observation(m.mode)}`;
      const mixed = (sliceDevices.get(sk)?.size || 0) > 1;
      winners.set(`${m.track}/${m.submission_id}`, mixed ? dev : "all");
    }
  }
  return winners;
}

function filterEntries({ allModes = false } = {}) {
  const query = $("search").value.trim().toLowerCase();
  const curMode = activeMode();
  const compVal = $("compute") ? $("compute").value : state.compute;
  return state.data.entries.filter(({meta: m}) =>
    m.track === state.track
    && (allModes || observation(m.mode) === curMode)
    && (!$("budget").value || m.budget_tier === $("budget").value)
    && (!$("tier").value || m.verification_tier === $("tier").value)
    && (!compVal || computeOf(m) === compVal)
    && (!$("gpu").value || effectiveHardwareKey(m) === $("gpu").value)
    && `${m.method_name} ${m.authors.join(" ")} ${m.affiliation}`.toLowerCase().includes(query)
  ).sort((a, b) => {
    const x = rowValue(a, state.sort);
    const y = rowValue(b, state.sort);
    return (x === null) - (y === null)
      || (x !== null && y !== null ? state.direction * (x - y) : 0)
      || tierRank(a) - tierRank(b) || compareScores(a, b);
  });
}

function currentEntries() {
  return filterEntries({ allModes: false });
}

function visibleGpus() {
  const curMode = activeMode();
  const compVal = $("compute") ? $("compute").value : state.compute;
  return [...new Set(state.data.entries.filter(({meta}) =>
    meta.track === state.track && observation(meta.mode) === curMode
    && (!compVal || computeOf(meta) === compVal))
    .map(({meta}) => effectiveHardwareKey(meta)))].sort();
}

function fillGpu() {
  const selected = $("gpu").value;
  const hwKeys = visibleGpus();
  $("gpu").replaceChildren(
    new Option(t().all_gpus, ""),
    ...hwKeys.map(key => new Option(effectiveHardwareOptionText(key), key)),
  );
  $("gpu").value = hwKeys.includes(selected) ? selected : "";
}

function metricCell(row, value, {count = false, denominator = 52, collision = false} = {}) {
  const cell = add(row, "td", "numeric");
  const style = collision && value
    ? (value.pct === 0 ? "col-zero" : value.pct > 5 ? "col-high" : "col-warn")
    : "";
  add(cell, "b", style, score(value));
  if (count && value) add(cell, "small", "", `${value.count}/${value.denominator ?? denominator}`);
}

function budgetLabel(tier, meta) {
  const dict = t();
  if (meta && meta.track === "computer_use") {
    return meta.timeout_s == null ? dict.budget_cua_uncapped : dict.budget_cua_300s;
  }
  return dict[`budget_${tier}`] || tier;
}

function renderRow(entry, winners, rank) {
  const dict = t();
  const {meta: m, summary, audit} = entry;
  const isOpen = state.expanded === m.submission_id;
  const row = el("tr", `entry${isOpen ? " open" : ""}${m.verification_tier === TIER4 ? " historical" : ""}`);

  const rankCell = add(row, "td", "rank-col");
  add(rankCell, "span", `rank-badge${rank <= 3 ? ` rank-${rank}` : ""}`, String(rank));

  const methodCell = add(row, "td");
  const button = add(methodCell, "button", "method");
  button.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) button.setAttribute("aria-controls", `details-${m.submission_id}`);
  const chevron = add(button, "span", "", isOpen ? "▾" : "▸");
  chevron.setAttribute("aria-hidden", "true");
  button.append(document.createTextNode(m.method_name));
  button.addEventListener("click", () => toggleDrawer(m.submission_id));
  row.addEventListener("click", (event) => {
    if (!event.target.closest("a, button")) toggleDrawer(m.submission_id);
  });
  const badges = add(methodCell, "div", "evidence");
  const [style, medal, shortTier, tierLabel] = dict.tier_pills[m.verification_tier];
  const badge = add(badges, "span", `pill ${style}`, `${medal} ${shortTier}`);
  badge.title = tierLabel;
  const bKey = backendOf(m);
  const bBadge = add(badges, "span", "pill backend", BACKEND_LABELS[bKey] || bKey);
  bBadge.title = m.sim_backend_version || bKey;
  const dev = computeOf(m);
  const cBadge = add(badges, "span", `pill compute-${dev}`, dev === "cpu" ? dict.badge_cpu : dict.badge_gpu);
  cBadge.title = dev === "cpu"
    ? dict.badge_cpu_tip(`${m.hardware.cpu} · ${m.hardware.num_threads}T`)
    : dict.badge_gpu_tip(`${m.hardware.gpu} · ${m.hardware.cpu}`);
  if (audit === "log_in_process") {
    const iso = add(badges, "span", "pill preview", dict.badge_in_process);
    iso.title = dict.badge_in_process_tip;
  }
  if (m.demo) add(badges, "span", "pill preview", dict.badge_synthetic);
  const crownKind = winners.get(`${m.track}/${m.submission_id}`);
  if (crownKind) {
    const crownText = crownKind === "cpu" ? dict.badge_sota_cpu : crownKind === "gpu" ? dict.badge_sota_gpu : "♛ SOTA";
    const crown = add(badges, "span", "pill crown", crownText);
    crown.title = crownKind === "cpu" ? dict.badge_sota_cpu_tip : crownKind === "gpu" ? dict.badge_sota_gpu_tip : dict.badge_sota_tip;
  }
  for (const link of [external(m.demo ? dict.link_upstream : dict.link_code, m.repo_url), external(dict.link_paper, m.paper_url)]) {
    if (link) badges.append(link);
  }

  const metrics = summary.metrics;
  const denom = summary.n || 52;
  metricCell(row, metrics.official_success, {count: true, denominator: denom});
  metricCell(row, metrics.official_zxe, {count: true, denominator: denom});
  metricCell(row, metrics.strict_cf_success, {count: true, denominator: denom});
  metricCell(row, metrics.pure_approach_ok);
  metricCell(row, metrics.pure_retrieval_ok);
  metricCell(row, metrics.app_gt_mesh_col, {collision: true});
  metricCell(row, metrics.ret_gt_mesh_col, {collision: true});
  const wall = rowValue(entry, "wall");
  const timing = add(row, "td", "numeric");
  add(timing, "b", "", wall === null ? "—" : `${formatSec(wall)} s`);
  if (wall !== null) add(timing, "small", "", Object.keys(dict.timing).map(key =>
    formatSec(summary.timing_breakdown_ms[`${key}_med_ms`])).join(" / "));
  const hardware = add(row, "td", "hardware");
  add(hardware, "span", "", budgetLabel(m.budget_tier, m));
  const hwEl = add(hardware, "small", "", effectiveHardwareLabel(m));
  hwEl.title = dev === "cpu"
    ? `${dict.drawer_compute_cpu} · ${m.hardware.cpu} (${m.hardware.num_threads}T, ${m.hardware.ram_gb} GB)`
    : `${m.hardware.gpu} · ${m.hardware.cpu} (${m.hardware.num_threads}T)`;
  return row;
}

function toggleDrawer(id) {
  state.expanded = state.expanded === id ? null : id;
  render();
  [...$("rows").querySelectorAll(".method")].find(button => button.dataset.id === id)?.focus({preventScroll: true});
}

function segments(parent, values, spec, total, display, visualLabel) {
  const bar = add(parent, "div", "segment-bar");
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", visualLabel);
  const legend = add(parent, "ul", "breakdown");
  for (const [id, [label, color]] of Object.entries(spec)) {
    const amount = values[id];
    const description = display(amount, total, id);
    if (amount > 0 && total > 0) {
      const segment = add(bar, "span");
      segment.style.backgroundColor = color;
      segment.style.width = `${100 * amount / total}%`;
      segment.title = `${label} · ${description}`;
      segment.setAttribute("aria-label", segment.title);
      segment.tabIndex = 0;
    }
    const bullet = add(legend, "li");
    add(bullet, "span", "swatch").style.backgroundColor = color;
    bullet.append(document.createTextNode(`${label} · ${description}`));
  }
}

function detailTerm(list, label, value, code = false) {
  add(list, "dt", "", label);
  const item = add(list, "dd");
  if (code) add(item, "code", "", value);
  else item.textContent = value;
}

function renderDetails({meta: m, summary, phase_totals_ms: phaseTotals, audit, pack_verified: packVerified, attestation}) {
  const dict = t();
  const row = el("tr", "drawer");
  row.id = `details-${m.submission_id}`;
  const cell = add(row, "td");
  cell.colSpan = 11;
  const raw = summary.metrics;
  const denom = summary.n || 52;
  const fraction = (v, d = denom) => v ? `${v.count}/${v.denominator ?? d} (${percent(v.pct)})` : "—";
  const headline = [
    `${dict.drawer_full52} · ${dict.col_fetch}(z&x) ${fraction(raw.official_success)}`,
    raw.official_zxe ? `${dict.col_official}(z&x&e) ${fraction(raw.official_zxe)}` : null,
    `StrictCF ${fraction(raw.strict_cf_success)}`,
    raw.grasp_contact_ok ? `${dict.drawer_contact} ${percent(raw.grasp_contact_ok.pct)} / ${percent(raw.retract_contact_ok.pct)}` : null,
    summary.settle_diagnostics ? `${dict.drawer_drops} ${summary.settle_diagnostics.n_dropped}/${summary.settle_diagnostics.n_checked}` : null,
  ].filter(Boolean).join(" · ");
  add(cell, "p", "caption", headline);
  const grid = add(cell, "div", "details-grid");
  if (summary.failure_buckets) {
    const failure = add(grid, "div", "details-card");
    add(failure, "h3", "", dict.drawer_failure);
    segments(failure, summary.failure_buckets, dict.failure, summary.n,
      (n, total) => `${n} · ${percent(100 * n / total)}`, dict.drawer_failure);
    const categories = add(grid, "div", "details-card");
    add(categories, "h3", "", dict.drawer_geom);
    const table = add(categories, "table");
    const headers = add(add(table, "thead"), "tr");
    for (const label of [dict.drawer_cat, `${dict.col_fetch} (z&x)`, "StrictCF"]) {
      add(headers, "th", "", label).scope = "col";
    }
    const body = add(table, "tbody");
    for (const [id, label] of Object.entries(dict.categories)) {
      const rates = summary.categories[id];
      const category = add(body, "tr");
      add(category, "th", "", label).scope = "row";
      for (const metric of [rates.official, rates.strict_cf]) {
        add(category, "td", "", `${metric.count}/${rates.n} · ${score(metric)}`);
      }
    }
    const timing = add(grid, "div", "details-card");
    add(timing, "h3", "", dict.drawer_wall);
    add(timing, "p", "caption", dict.drawer_wall_cap);
    const sum = Object.values(phaseTotals).reduce((a, b) => a + b, 0);
    segments(timing, phaseTotals, dict.timing, sum, (ms, total, phase) =>
      `${formatSec(summary.timing_breakdown_ms[`${phase}_med_ms`])} ${dict.drawer_median} · ${percent(total ? 100 * ms / total : 0)}`,
      dict.drawer_wall);
  } else {
    add(grid, "p", "caption", dict.drawer_no_diag);
  }
  const compliance = add(grid, "div", "details-card");
  add(compliance, "h3", "", dict.drawer_compliance);
  const info = add(compliance, "dl");
  detailTerm(info, dict.drawer_authors, m.authors.join(", "));
  detailTerm(info, dict.drawer_affil, m.affiliation);
  detailTerm(info, dict.drawer_protocol, `v${m.protocol_version || "1.2"} · ${m.sim_backend_version || backendOf(m)}${m.isolation ? ` · ${m.isolation}` : ""}`);
  if (m.upstream_assets_commit) {
    detailTerm(info, dict.drawer_assets, m.upstream_assets_commit, true);
  }
  if (packVerified && m.pack_sha256) {
    const activePacks = Object.entries(m.pack_sha256).filter(([, value]) => Boolean(value));
    if (activePacks.length) {
      detailTerm(info, dict.drawer_pack, m.demo ? dict.drawer_pack_demo : dict.drawer_pack_prod);
      for (const [key, value] of activePacks) detailTerm(info, key, value, true);
    }
  }
  if (m.grasp_eval_meta) {
    const g = m.grasp_eval_meta;
    detailTerm(info, dict.drawer_trackb, `${g.fixed_motion_planner_id} (${g.fixed_motion_planner_version}, cap ${g.max_grasp_candidates})`);
    if (g.sphere_yml_sha256) detailTerm(info, dict.drawer_sphere, g.sphere_yml_sha256, true);
  }
  if (m.verification_tier !== TIER4) {
    for (const [key, value] of Object.entries(m.fairness_declaration)) {
      const label = dict.fairness_keys[key] || key.replaceAll("_", " ");
      detailTerm(info, label, value === true ? dict.drawer_declared : value === false ? dict.drawer_na : value);
    }
  }
  detailTerm(info, dict.drawer_evidence, dict.audit_text[audit] || audit);
  detailTerm(info, dict.drawer_commit, m.commit_sha ?? dict.drawer_unavailable, Boolean(m.commit_sha));
  const devClass = computeOf(m);
  detailTerm(info, dict.drawer_compute, devClass === "cpu" ? dict.drawer_compute_cpu : dict.drawer_compute_gpu);
  const hwText = devClass === "cpu"
    ? `${m.hardware.cpu} · ${m.hardware.num_threads} threads · ${m.hardware.ram_gb} GB (${dict.drawer_host_gpu_unused})`
    : `${m.hardware.gpu} · ${m.hardware.cpu} · ${m.hardware.num_threads} threads · ${m.hardware.ram_gb} GB`;
  detailTerm(info, dict.drawer_hw, hwText);
  if (m.notes) detailTerm(info, dict.drawer_notes, m.notes);
  if (attestation) {
    const link = external(dict.drawer_repro, attestation.reproduction_url);
    detailTerm(info, dict.drawer_signed, `${attestation.signed_on} · ${attestation.key_id}`);
    detailTerm(info, dict.drawer_hidden, attestation.hidden_tier2 ? dict.drawer_included : dict.drawer_public_only);
    if (link) compliance.append(link);
  }
  const image = external(dict.drawer_contact_sheet, m.media_urls?.contact_sheet_url);
  const video = external(dict.drawer_failure_video, m.media_urls?.failure_video_url);
  if (image || video) {
    const media = add(grid, "div", "details-card");
    add(media, "h3", "", dict.drawer_failure_cases);
    if (image) {
      const disclosure = add(media, "details");
      add(disclosure, "summary", "", dict.drawer_contact_preview);
      disclosure.append(image);
      disclosure.addEventListener("toggle", () => {
        if (!disclosure.open || disclosure.querySelector("img")) return;
        const preview = add(disclosure, "img", "media-image");
        preview.alt = `${dict.drawer_contact_preview} · ${m.method_name}`;
        preview.referrerPolicy = "no-referrer";
        preview.src = image.href;
      });
    }
    if (video) media.append(video);
  }
  return row;
}

function svgNode(tag, attributes = {}, value = null) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, attr] of Object.entries(attributes)) node.setAttribute(key, attr);
  if (value !== null) node.textContent = value;
  return node;
}

function meshRate(entry) {
  const app = rowValue(entry, "app_gt_mesh_col");
  const ret = rowValue(entry, "ret_gt_mesh_col");
  return app === null || ret === null ? null : Math.max(app, ret);
}

function hideTooltip() {
  const tt = $("plot-tooltip");
  if (tt) tt.hidden = true;
}

function showTooltip(dot, cx, cy, svgW, svgH, color) {
  const tt = $("plot-tooltip");
  if (!tt) return;
  const dict = t();
  const {meta: m, summary} = dot.entry;
  const metrics = summary.metrics;
  const tm = summary.timing_breakdown_ms;
  const n = summary.n || 52;
  const obsKey = observation(m.mode);
  tt.replaceChildren();
  const head = add(tt, "div", "tt-head");
  add(head, "span", "tt-dot").style.backgroundColor = color;
  head.append(document.createTextNode(m.method_name));
  const grid = add(tt, "div", "tt-grid");
  const pair = (k, v) => { add(grid, "span", "tt-k", k); add(grid, "span", "tt-v", v); };
  const dev = computeOf(m);
  const hwShort = effectiveHardwareLabel(m);
  pair(dict.tt_mode, dict.mode_names[obsKey] || obsKey);
  pair(dict.tt_compute, dev === "cpu" ? `${dict.compute_cpu} · ${hwShort}` : `${dict.compute_gpu} · ${hwShort}`);
  pair("StrictCF", `${percent(metrics.strict_cf_success.pct)} (${metrics.strict_cf_success.count}/${metrics.strict_cf_success.denominator ?? n})`);
  if (metrics.official_zxe) pair(`${dict.col_official} (z&x&e)`, `${percent(metrics.official_zxe.pct)} (${metrics.official_zxe.count}/${metrics.official_zxe.denominator ?? n})`);
  pair(`${dict.col_fetch} (z&x)`, `${percent(metrics.official_success.pct)} (${metrics.official_success.count}/${metrics.official_success.denominator ?? n})`);
  pair(dict.tt_wall, `${formatSec(tm.total_wall_med_ms)} s`);
  pair(dict.tt_breakdown, `${formatSec(tm.build_med_ms)} / ${formatSec(tm.ik_med_ms)} / ${formatSec(tm.plan_med_ms)} s`);
  pair(dict.tt_col, `${percent(metrics.app_gt_mesh_col.pct)} / ${percent(metrics.ret_gt_mesh_col.pct)}`);
  add(tt, "div", "tt-foot", `${BACKEND_LABELS[backendOf(m)] || backendOf(m)} · ${dev.toUpperCase()} · ${hwShort} · ${dict.tt_click}`);
  tt.hidden = false;
  const stage = tt.parentElement;
  const px = (cx / svgW) * stage.clientWidth;
  const py = (cy / svgH) * stage.clientHeight;
  const tw = tt.offsetWidth || 240;
  const th = tt.offsetHeight || 175;
  let left = px + 16;
  if (left + tw > stage.clientWidth - 8) left = px - tw - 16;
  left = Math.max(8, left);
  let top = py - th / 2;
  top = Math.max(6, Math.min(stage.clientHeight - th - 6, top));
  tt.style.left = `${left}px`;
  tt.style.top = `${top}px`;
}

function compactMethodName(name, maxLen = 22) {
  if (!name || name.length <= maxLen) return name;
  return `${name.slice(0, maxLen - 1).trimEnd()}…`;
}

function buildXTicks(logLo, logHi, compact, xFn, box) {
  const major = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 60000];
  const fine = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500,
    600, 750, 1000, 1250, 1500, 2000, 2500, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 45000, 60000, 90000];
  const maxTicks = compact ? 5 : 8;
  const minPxGap = compact ? 54 : 66;
  const inRange = (arr) => arr.filter(t => Math.log10(t) >= logLo - 0.005 && Math.log10(t) <= logHi + 0.005);
  let ticks = inRange(fine);
  if (ticks.length > maxTicks) {
    const maj = inRange(major);
    if (maj.length >= 2) ticks = maj;
  }
  if (ticks.length < 2) {
    const loMs = 10 ** logLo;
    const hiMs = 10 ** logHi;
    const count = compact ? 3 : 4;
    ticks = [];
    for (let i = 1; i <= count; i++) {
      const val = loMs + ((hiMs - loMs) * i) / (count + 1);
      ticks.push(Number(val.toPrecision(3)));
    }
  }
  const thinned = [];
  let lastPx = -Infinity;
  for (const tick of ticks) {
    const px = xFn(tick);
    if (px < box.left - 2 || px > box.right + 2) continue;
    if (px - lastPx >= minPxGap) {
      thinned.push(tick);
      lastPx = px;
    }
  }
  return thinned.length ? thinned : ticks;
}

function buildYTicks(yMin, yMax) {
  const span = Math.max(0.5, yMax - yMin);
  const steps = [0.5, 1, 2, 2.5, 5, 10, 20, 25];
  const step = steps.find(s => span / s <= 6.2) || 25;
  const start = Math.ceil((yMin - 1e-6) / step) * step;
  const ticks = [];
  for (let v = start; v <= yMax + 1e-6; v += step) {
    ticks.push(Number(v.toFixed(2)));
  }
  if (ticks.length < 2) return [Number(yMin.toFixed(1)), Number(yMax.toFixed(1))];
  return ticks;
}

function formatYTick(v) {
  return `${Number.isInteger(v) ? v : Number(v.toFixed(1))}%`;
}

function microJostle(nodes, box) {
  const n = nodes.length;
  for (const node of nodes) {
    node.dx = node.rawX;
    node.dy = node.rawY;
  }
  const visited = new Uint8Array(n);
  const thresh = 14.0;
  for (let i = 0; i < n; i++) {
    if (visited[i]) continue;
    const cluster = [i];
    visited[i] = 1;
    for (let q = 0; q < cluster.length; q++) {
      const a = nodes[cluster[q]];
      for (let j = 0; j < n; j++) {
        if (visited[j]) continue;
        if (Math.hypot(a.rawX - nodes[j].rawX, a.rawY - nodes[j].rawY) < thresh) {
          visited[j] = 1;
          cluster.push(j);
        }
      }
    }
    if (cluster.length < 2) continue;
    cluster.sort((ia, ib) => nodes[ib].dot.pct - nodes[ia].dot.pct
      || nodes[ia].dot.time - nodes[ib].dot.time
      || nodes[ia].dot.entry.meta.submission_id.localeCompare(nodes[ib].dot.entry.meta.submission_id));
    const mx = cluster.reduce((s, idx) => s + nodes[idx].rawX, 0) / cluster.length;
    const my = cluster.reduce((s, idx) => s + nodes[idx].rawY, 0) / cluster.length;
    const rad = Math.min(9.5, 5.2 + (cluster.length - 1) * 1.15);
    let baseAngle = -Math.PI / 2;
    if (cluster.length === 2) {
      const a = nodes[cluster[0]], b = nodes[cluster[1]];
      const ddx = b.rawX - a.rawX, ddy = b.rawY - a.rawY;
      baseAngle = Math.hypot(ddx, ddy) > 0.5 ? Math.atan2(-ddy, -ddx) : Math.PI;
    }
    cluster.forEach((idx, k) => {
      const angle = baseAngle + (2 * Math.PI * k) / cluster.length;
      nodes[idx].dx = Math.max(box.left + 8, Math.min(box.right - 8, mx + rad * Math.cos(angle)));
      nodes[idx].dy = Math.max(box.top + 8, Math.min(box.bottom - 8, my + rad * Math.sin(angle)));
    });
  }
}

function overlapArea(a, b) {
  const ox = Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1));
  const oy = Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
  return ox * oy;
}

function buildLabelCandidates(hasOutgoingFrontier, allowFar) {
  const ring1 = hasOutgoingFrontier
    ? [
        {dx: 0, dy: -24, anchor: "middle"},
        {dx: -13, dy: -10, anchor: "end"},
        {dx: 13, dy: -22, anchor: "start"},
        {dx: 13, dy: 22, anchor: "start"},
        {dx: 0, dy: 28, anchor: "middle"},
        {dx: 13, dy: -4, anchor: "start"},
        {dx: -13, dy: 20, anchor: "end"},
        {dx: -13, dy: -24, anchor: "end"},
      ]
    : [
        {dx: 13, dy: -4, anchor: "start"},
        {dx: 13, dy: -22, anchor: "start"},
        {dx: 13, dy: 22, anchor: "start"},
        {dx: 0, dy: -25, anchor: "middle"},
        {dx: 0, dy: 27, anchor: "middle"},
        {dx: -13, dy: -4, anchor: "end"},
        {dx: -13, dy: -22, anchor: "end"},
        {dx: -13, dy: 22, anchor: "end"},
      ];
  const ring2 = [
    {dx: 28, dy: -18, anchor: "start"},
    {dx: 28, dy: 18, anchor: "start"},
    {dx: -28, dy: -18, anchor: "end"},
    {dx: -28, dy: 18, anchor: "end"},
    {dx: 0, dy: -42, anchor: "middle"},
    {dx: 0, dy: 44, anchor: "middle"},
    {dx: 36, dy: -4, anchor: "start"},
    {dx: -36, dy: -4, anchor: "end"},
    {dx: 24, dy: -36, anchor: "start"},
    {dx: -24, dy: -36, anchor: "end"},
    {dx: 24, dy: 38, anchor: "start"},
    {dx: -24, dy: 38, anchor: "end"},
  ];
  if (!allowFar) return [...ring1, ...ring2];
  const ring3 = [
    {dx: 48, dy: -32, anchor: "start"},
    {dx: 48, dy: 32, anchor: "start"},
    {dx: -48, dy: -32, anchor: "end"},
    {dx: -48, dy: 32, anchor: "end"},
    {dx: 0, dy: -62, anchor: "middle"},
    {dx: 0, dy: 64, anchor: "middle"},
    {dx: 62, dy: -4, anchor: "start"},
    {dx: -62, dy: -4, anchor: "end"},
    {dx: 36, dy: -54, anchor: "start"},
    {dx: -36, dy: -54, anchor: "end"},
    {dx: 36, dy: 56, anchor: "start"},
    {dx: -36, dy: 56, anchor: "end"},
  ];
  return [...ring1, ...ring2, ...ring3];
}

function drawPlot(entries) {
  const dict = t();
  const host = $("plot");
  const legend = $("chart-legend");
  const hintBtn = $("compare-hint-btn");
  const resetZoomBtn = $("reset-zoom-btn");
  host.replaceChildren();
  legend.replaceChildren();
  hideTooltip();

  const isCL = CLOSED_LOOP_TRACKS.has(state.track);
  const isAll = !isCL && state.scope === "all";
  $("pareto-sub").textContent = isAll ? dict.pareto_sub_all : dict.pareto_sub;
  const plotEntries = isAll ? filterEntries({ allModes: true }) : entries;

  const dots = plotEntries.filter(entry => entry.meta.verification_tier !== TIER4 && rowValue(entry, "wall") > 0 &&
      rowValue(entry, state.axis) !== null)
    .map((entry, idx) => {
      const obsKey = observation(entry.meta.mode);
      return {
        idx,
        entry,
        obs: obsKey,
        methodKey: `${entry.meta.method_name}|${backendOf(entry.meta)}|${entry.meta.hardware.gpu}`,
        time: rowValue(entry, "wall"),
        pct: rowValue(entry, state.axis),
        collision: meshRate(entry) ?? 0,
        color: isAll ? (MODE_COLORS[obsKey] || methodColor(entry.meta.method_name)) : methodColor(entry.meta.method_name),
      };
    })
    .sort((a, b) => a.time - b.time || b.pct - a.pct);
  dots.forEach((d, i) => { d.idx = i; });

  const missing = plotEntries.filter(entry => entry.meta.verification_tier !== TIER4).length - dots.length;
  $("plot-note").textContent = dots.length
    ? (isAll ? dict.plot_note_all : dict.plot_note) + (missing ? dict.plot_missing(missing) : "")
    : "";
  $("plot-note").hidden = !dots.length;

  const allCount = filterEntries({ allModes: true }).length;
  if (!isAll && dots.length === 1 && allCount > 1) {
    hintBtn.textContent = dict.compare_hint;
    hintBtn.hidden = false;
  } else if (isAll) {
    hintBtn.textContent = dict.compare_back;
    hintBtn.hidden = false;
  } else {
    hintBtn.hidden = true;
  }

  if (!dots.length) {
    $("export-svg-btn").hidden = true;
    if (resetZoomBtn) resetZoomBtn.hidden = true;
    add(host, "p", "empty", dict.plot_empty);
    return;
  }
  $("export-svg-btn").hidden = false;
  if (resetZoomBtn) resetZoomBtn.hidden = !state.zoom;

  const computeFrontier = (list) => {
    let bestPct = -1;
    return list.filter(dot => {
      if (dot.pct <= bestPct) return false;
      bestPct = dot.pct;
      return true;
    });
  };
  const cpuDotsCount = dots.filter(d => computeOf(d.entry.meta) === "cpu").length;
  const gpuDotsCount = dots.length - cpuDotsCount;
  const hasMixedCompute = cpuDotsCount > 0 && gpuDotsCount > 0;
  const cpuFrontier = (isAll || !hasMixedCompute) ? [] : computeFrontier(dots.filter(d => computeOf(d.entry.meta) === "cpu"));
  const gpuFrontier = (isAll || !hasMixedCompute) ? [] : computeFrontier(dots.filter(d => computeOf(d.entry.meta) === "gpu"));
  const frontier = isAll ? [] : (hasMixedCompute ? [...cpuFrontier, ...gpuFrontier] : computeFrontier(dots));
  const frontierSet = new Set(frontier);

  const compact = window.matchMedia("(max-width: 620px)").matches;
  const width = compact ? 360 : 1040;
  const height = compact ? 275 : (dots.length === 1 ? 290 : dots.length > 10 ? 415 : 375);
  const box = {left: compact ? 46 : 68, right: width - (compact ? 20 : 34), top: 28, bottom: height - 52};

  const minT = dots[0].time;
  const maxT = dots.at(-1).time;
  let logLo, logHi;
  if (state.zoom) {
    logLo = state.zoom.logLo;
    logHi = state.zoom.logHi;
  } else if (Math.abs(Math.log10(maxT) - Math.log10(minT)) < 0.05) {
    logLo = Math.log10(minT) - 0.36;
    logHi = Math.log10(maxT) + 0.44;
  } else {
    const span = Math.log10(maxT) - Math.log10(minT);
    logLo = Math.log10(minT) - Math.max(0.14, span * 0.18);
    logHi = Math.log10(maxT) + Math.max(0.22, span * 0.26);
  }

  let yMin = 0, yMax = 100;
  if (state.zoom) {
    yMin = state.zoom.yMin;
    yMax = state.zoom.yMax;
  } else if (state.scale === "zoom") {
    const minY = Math.min(...dots.map(d => d.pct));
    const maxY = Math.max(...dots.map(d => d.pct));
    const rawSpan = maxY - minY;
    const yStep = rawSpan <= 20 ? 5 : rawSpan <= 55 ? 10 : 20;
    yMin = Math.max(0, Math.floor((minY - yStep * 1.2) / yStep) * yStep);
    yMax = Math.min(100, Math.ceil((maxY + yStep * 1.4) / yStep) * yStep);
    if (yMax - yMin < yStep * 4) {
      yMax = Math.min(100, yMin + yStep * 4);
      if (yMax - yMin < yStep * 4) yMin = Math.max(0, yMax - yStep * 4);
    }
  }
  const yTicks = buildYTicks(yMin, yMax);

  const yAxis = dict.plot_y_names[state.axis] || state.axis;
  const x = (value) => box.left + (Math.log10(value) - logLo) / (logHi - logLo) * (box.right - box.left);
  const y = (value) => box.bottom - (value - yMin) / (yMax - yMin) * (box.bottom - box.top);
  const xTicks = buildXTicks(logLo, logHi, compact, x, box);

  const svg = svgNode("svg", {
    viewBox: `0 0 ${width} ${height}`, role: "group",
    "aria-label": `${yAxis} vs latency`,
  });

  const defs = svgNode("defs");
  const clip = svgNode("clipPath", {id: "plot-area-clip"});
  clip.append(svgNode("rect", {
    x: box.left, y: box.top, width: box.right - box.left, height: box.bottom - box.top,
  }));
  defs.append(clip);

  const pGrad = svgNode("linearGradient", {id: "pareto-area-grad", x1: "0", y1: "0", x2: "0", y2: "1"});
  pGrad.append(svgNode("stop", {offset: "0%", "stop-color": FRONTIER_COLOR, "stop-opacity": "0.075"}));
  pGrad.append(svgNode("stop", {offset: "100%", "stop-color": FRONTIER_COLOR, "stop-opacity": "0.0"}));
  defs.append(pGrad);

  const cornerGrad = svgNode("radialGradient", {id: "optimal-corner-grad", cx: "0%", cy: "0%", r: "52%"});
  cornerGrad.append(svgNode("stop", {offset: "0%", "stop-color": "#246744", "stop-opacity": "0.055"}));
  cornerGrad.append(svgNode("stop", {offset: "100%", "stop-color": "#246744", "stop-opacity": "0.0"}));
  defs.append(cornerGrad);

  const shadow = svgNode("filter", {id: "aa-dot-shadow", x: "-40%", y: "-40%", width: "180%", height: "180%"});
  shadow.append(svgNode("feDropShadow", {dx: "0", dy: "1.4", stdDeviation: "1.7", "flood-color": "#102621", "flood-opacity": "0.14"}));
  defs.append(shadow);
  svg.append(defs);

  svg.append(svgNode("rect", {
    x: box.left, y: box.top, width: box.right - box.left, height: box.bottom - box.top,
    fill: "url(#optimal-corner-grad)", rx: "6",
  }));

  for (const pct of yTicks) {
    const py = y(pct);
    if (py < box.top - 2 || py > box.bottom + 2) continue;
    svg.append(svgNode("line", {x1: box.left, x2: box.right, y1: py, y2: py, class: Math.abs(pct - yMin) < 1e-4 ? "axis-line" : "grid-h"}));
    svg.append(svgNode("text", {x: box.left - 10, y: py + 4, "text-anchor": "end", class: "tick-label"}, formatYTick(pct)));
  }

  for (const tick of xTicks) {
    const px = x(tick);
    if (px < box.left - 2 || px > box.right + 2) continue;
    svg.append(svgNode("line", {x1: px, x2: px, y1: box.top, y2: box.bottom, class: "grid-v"}));
    svg.append(svgNode("text", {x: px, y: box.bottom + 20, "text-anchor": "middle", class: "tick-label"}, formatTickMs(tick)));
  }

  svg.append(svgNode("line", {x1: box.left, x2: box.right, y1: box.bottom, y2: box.bottom, class: "axis-line"}));
  svg.append(svgNode("text", {x: box.left, y: 14, class: "axis-title"}, `${yAxis} (%)`));
  svg.append(svgNode("text", {
    x: (box.left + box.right) / 2, y: height - 9, "text-anchor": "middle", class: "axis-title",
  }, dict.plot_x_axis));
  svg.append(svgNode("text", {x: box.left + 12, y: box.top + 18, class: "better-badge"}, dict.plot_better));
  if (state.zoom) {
    svg.append(svgNode("text", {x: box.right - 10, y: box.top + 18, "text-anchor": "end", class: "zoom-badge"}, dict.plot_zoomed_badge));
  }

  const clippedLayer = svgNode("g", {"clip-path": "url(#plot-area-clip)"});
  const drawFrontierCurve = (frList, cls, withArea) => {
    if (frList.length <= 1) return;
    const pts = frList.map(d => `${x(d.time).toFixed(1)},${y(d.pct).toFixed(1)}`);
    if (withArea && (frList.length >= 3 || Math.log10(frList.at(-1).time) - Math.log10(frList[0].time) >= 0.25)) {
      const polyPts = [
        `${x(frList[0].time).toFixed(1)},${box.bottom.toFixed(1)}`,
        ...pts,
        `${x(frList.at(-1).time).toFixed(1)},${box.bottom.toFixed(1)}`,
      ].join(" ");
      clippedLayer.append(svgNode("polygon", {points: polyPts, fill: "url(#pareto-area-grad)"}));
    }
    clippedLayer.append(svgNode("polyline", {points: pts.join(" "), class: cls}));
  };
  if (hasMixedCompute && !isAll) {
    drawFrontierCurve(cpuFrontier, "pareto-line", true);
    drawFrontierCurve(gpuFrontier, "pareto-line gpu", false);
  } else {
    drawFrontierCurve(frontier, "pareto-line", true);
  }

  const gapLines = [];
  if (isAll) {
    const byMethod = new Map();
    for (const d of dots) {
      if (!byMethod.has(d.methodKey)) byMethod.set(d.methodKey, []);
      byMethod.get(d.methodKey).push(d);
    }
    const order = { "exact-mesh": 0, "full-pc": 1, "partial-pc": 2 };
    const denseLines = byMethod.size > 5;
    for (const [mKey, grp] of byMethod.entries()) {
      if (grp.length < 2) continue;
      grp.sort((a, b) => (order[a.obs] ?? 9) - (order[b.obs] ?? 9));
      const pts = grp.map(d => `${x(d.time).toFixed(1)},${y(d.pct).toFixed(1)}`).join(" ");
      const poly = svgNode("polyline", {
        points: pts,
        class: `gap-line${denseLines ? " dense" : ""}`,
        "data-method-key": mKey,
      });
      clippedLayer.append(poly);
      gapLines.push(poly);
    }
  }
  svg.append(clippedLayer);

  // Interactive drag-to-zoom capture layer beneath dots
  const zoomCapture = svgNode("rect", {
    x: box.left, y: box.top, width: box.right - box.left, height: box.bottom - box.top,
    fill: "transparent", class: "zoom-capture",
  });
  svg.append(zoomCapture);

  const curMode = activeMode();
  const visibleNodes = dots
    .map(dot => ({dot, rawX: x(dot.time), rawY: y(dot.pct)}))
    .filter(n => n.rawX >= box.left - 2 && n.rawX <= box.right + 2 && n.rawY >= box.top - 2 && n.rawY <= box.bottom + 2);

  microJostle(visibleNodes, box);

  const isDense = visibleNodes.length > 8;
  const isSmart = state.labels === "smart";

  // Precompute nearest-neighbor distance so isolated points are labeled before tight clusters
  for (let i = 0; i < visibleNodes.length; i++) {
    let minDist = Infinity;
    for (let j = 0; j < visibleNodes.length; j++) {
      if (i === j) continue;
      const dist = Math.hypot(visibleNodes[i].dx - visibleNodes[j].dx, visibleNodes[i].dy - visibleNodes[j].dy);
      if (dist < minDist) minDist = dist;
    }
    visibleNodes[i].nnDist = minDist;
  }

  // Determine label priority (0 = highest)
  const topYSet = new Set([...visibleNodes].sort((a, b) => b.dot.pct - a.dot.pct || a.dot.time - b.dot.time).slice(0, 3));
  const fastestNode = [...visibleNodes].sort((a, b) => a.dot.time - b.dot.time || b.dot.pct - a.dot.pct)[0];
  const allModeRepSet = new Set();
  if (isAll) {
    const byM = new Map();
    for (const node of visibleNodes) {
      if (!byM.has(node.dot.methodKey)) byM.set(node.dot.methodKey, []);
      byM.get(node.dot.methodKey).push(node);
    }
    for (const grp of byM.values()) {
      const rep = grp.find(n => n.dot.obs === curMode) || [...grp].sort((a, b) => b.dot.pct - a.dot.pct)[0];
      if (rep) allModeRepSet.add(rep);
    }
  }

  for (const node of visibleNodes) {
    node.isFrontier = frontierSet.has(node.dot);
    if (isAll) {
      node.priority = visibleNodes.length <= 6 ? 0 : (allModeRepSet.has(node) ? 0 : 2);
    } else if (node.isFrontier) {
      node.priority = 0;
    } else if (topYSet.has(node) || node === fastestNode) {
      node.priority = 1;
    } else {
      node.priority = 2;
    }
  }

  const labelOrder = [...visibleNodes].sort((a, b) =>
    a.priority - b.priority
    || b.dot.pct - a.dot.pct
    || b.nnDist - a.nnDist
    || a.dot.time - b.dot.time
  );

  // Build obstacle list for non-overlapping label placement
  const obstacles = visibleNodes.map(n => ({x1: n.dx - 10, y1: n.dy - 10, x2: n.dx + 10, y2: n.dy + 10}));
  obstacles.push({x1: box.left + 6, y1: box.top + 2, x2: box.left + (compact ? 155 : 210), y2: box.top + 25});
  if (state.zoom) {
    obstacles.push({x1: box.right - 205, y1: box.top + 2, x2: box.right - 4, y2: box.top + 25});
  }
  for (let i = 0; i < frontier.length - 1; i++) {
    const x0 = x(frontier[i].time), y0 = y(frontier[i].pct);
    const x1 = x(frontier[i + 1].time), y1 = y(frontier[i + 1].pct);
    for (let s = 1; s <= 7; s++) {
      const ratio = s / 8;
      const sx = x0 + (x1 - x0) * ratio;
      const sy = y0 + (y1 - y0) * ratio;
      if (sx >= box.left && sx <= box.right && sy >= box.top && sy <= box.bottom) {
        obstacles.push({x1: sx - 4.5, y1: sy - 4.5, x2: sx + 4.5, y2: sy + 4.5});
      }
    }
  }

  const overlaps = (a, b, pad = 0) =>
    !(a.x2 + pad < b.x1 || a.x1 - pad > b.x2 || a.y2 + pad < b.y1 || a.y1 - pad > b.y2);

  const labelPlans = new Map();
  const maxSmartLabels = compact ? 6 : (isAll ? 9 : 11);
  let placedLabels = 0;

  for (const node of labelOrder) {
    const {dot, dx: cx, dy: cy} = node;
    const forceAll = !isSmart || visibleNodes.length <= 6;
    const isMustLabel = forceAll || (!isAll && node.isFrontier);
    if (!isMustLabel) {
      if (isAll && !allModeRepSet.has(node)) continue;
      if (placedLabels >= maxSmartLabels) continue;
    }

    const rawName = dot.entry.meta.method_name;
    const shortName = isDense ? compactMethodName(rawName, compact ? 15 : 22) : rawName;
    const modeTag = dot.obs === "partial-pc" ? "Partial-PC" : dot.obs === "full-pc" ? "Full-PC" : "Exact-Mesh";
    const name = (isAll && (!isSmart || visibleNodes.length <= 6)) ? `${shortName} [${modeTag}]` : shortName;
    const sub = `${percent(dot.pct)} · ${formatLatency(dot.time)}`;
    const charW = isDense ? 7.2 : 7.6;
    const estW = Math.max(name.length * charW, sub.length * (isDense ? 6.8 : 7.0)) + 16;
    const estH = isDense ? 30 : 32;
    const fIdx = frontier.indexOf(dot);
    const hasOutgoingFrontier = fIdx >= 0 && fIdx < frontier.length - 1;
    const candidates = buildLabelCandidates(hasOutgoingFrontier, isMustLabel);
    const pad = 6;

    let chosen = null;
    let chosenBox = null;
    for (const c of candidates) {
      const lx = cx + c.dx;
      const ly = cy + c.dy;
      const x1 = c.anchor === "start" ? lx : c.anchor === "end" ? lx - estW : lx - estW / 2;
      const rect = {x1, y1: ly - 12, x2: x1 + estW, y2: ly + estH - 12};
      const inBounds = rect.x1 >= box.left + 4 && rect.x2 <= box.right - 2
        && rect.y1 >= box.top + 4 && rect.y2 <= box.bottom - 4;
      if (inBounds && !obstacles.some(p => overlaps(rect, p, pad))) {
        chosen = c;
        chosenBox = rect;
        break;
      }
    }

    if (!chosenBox && isMustLabel) {
      // Minimize overlap area across all in-bounds candidates instead of dumping at one spot
      let bestCost = Infinity;
      for (const c of candidates) {
        const lx = Math.max(box.left + 6, Math.min(box.right - 6, cx + c.dx));
        const ly = Math.max(box.top + 18, Math.min(box.bottom - 18, cy + c.dy));
        let x1 = c.anchor === "start" ? lx : c.anchor === "end" ? lx - estW : lx - estW / 2;
        x1 = Math.max(box.left + 4, Math.min(box.right - estW - 2, x1));
        const adjAnchor = "start";
        const rect = {x1, y1: ly - 12, x2: x1 + estW, y2: ly + estH - 12};
        const area = obstacles.reduce((acc, p) => acc + overlapArea(rect, p), 0);
        const dist = Math.hypot(x1 - cx, ly - cy);
        const cost = area * 4 + dist * 0.4;
        if (cost < bestCost) {
          bestCost = cost;
          chosen = {dx: x1 - cx, dy: ly - cy, anchor: adjAnchor};
          chosenBox = rect;
        }
      }
    }

    if (chosen && chosenBox) {
      obstacles.push(chosenBox);
      labelPlans.set(node, {lx: cx + chosen.dx, ly: cy + chosen.dy, anchor: chosen.anchor, name, sub});
      placedLabels++;
    }
  }

  // Draw layers: labels (pointer-events: none) and dots (dominated first, frontier on top)
  const labelLayer = svgNode("g");
  const dotLayer = svgNode("g");
  const dotGroupByIdx = new Map();
  const labelItemByIdx = new Map();

  const setSpotlight = (dot) => {
    const match = (d) => isAll ? d.methodKey === dot.methodKey : d.idx === dot.idx;
    for (const [idx, g] of dotGroupByIdx.entries()) {
      const hit = match(dots[idx]);
      g.classList.toggle("dimmed", !hit);
      g.classList.toggle("spotlit", hit);
    }
    for (const [idx, lg] of labelItemByIdx.entries()) {
      const hit = match(dots[idx]);
      lg.classList.toggle("dimmed", !hit);
      lg.classList.toggle("spotlit", hit);
    }
    for (const gl of gapLines) {
      const hit = gl.getAttribute("data-method-key") === dot.methodKey;
      gl.classList.toggle("dimmed", !hit);
      gl.classList.toggle("spotlit", hit);
    }
  };

  const clearSpotlight = () => {
    for (const g of dotGroupByIdx.values()) g.classList.remove("dimmed", "spotlit");
    for (const lg of labelItemByIdx.values()) lg.classList.remove("dimmed", "spotlit");
    for (const gl of gapLines) gl.classList.remove("dimmed", "spotlit");
    hideTooltip();
  };

  const drawOrder = [...visibleNodes].sort((a, b) => Number(a.isFrontier) - Number(b.isFrontier));

  for (const node of drawOrder) {
    const {dot, dx: cx, dy: cy, isFrontier} = node;
    const plan = labelPlans.get(node);
    if (plan) {
      const {lx, ly, anchor, name, sub} = plan;
      const lg = svgNode("g", {
        class: `label-item${isDense ? " is-compact" : ""}`,
        "data-dot-idx": String(dot.idx),
      });
      if (Math.hypot(lx - cx, ly - cy) > 20) {
        lg.append(svgNode("line", {x1: cx, y1: cy, x2: lx, y2: ly - 2, class: "leader-line"}));
      }
      lg.append(svgNode("text", {x: lx, y: ly, "text-anchor": anchor, class: "dot-label"}, name));
      lg.append(svgNode("text", {x: lx, y: ly + (isDense ? 12 : 13.5), "text-anchor": anchor, class: "dot-sublabel"}, sub));
      labelLayer.append(lg);
      labelItemByIdx.set(dot.idx, lg);
    }

    const highlight = isFrontier || (isAll && dot.obs === curMode);
    const denseSingle = !isAll && dots.length > 6;
    const isDominated = denseSingle && !isFrontier;
    const isCpu = computeOf(dot.entry.meta) === "cpu";
    const frontierAccent = (hasMixedCompute && !isCpu) ? GPU_FRONTIER_COLOR : FRONTIER_COLOR;
    const dotRadius = isDominated ? 5.2 : (denseSingle ? 7.2 : 7.0);
    const visualColor = denseSingle ? (isFrontier ? frontierAccent : "#94a3b8") : dot.color;
    const tooltipColor = denseSingle && isFrontier ? frontierAccent : dot.color;
    const useSquare = hasMixedCompute && isCpu;

    const group = svgNode("g", {
      class: `dot-group${isDominated ? " is-dominated" : ""}`,
      tabindex: "0", role: "button",
      "data-dot-idx": String(dot.idx),
      "aria-label": `${dot.entry.meta.method_name} (${isCpu ? "CPU" : "GPU"}) · ${percent(dot.pct)} · ${formatSec(dot.time)} s`,
    });
    if (highlight) {
      if (useSquare) {
        const hs = (dotRadius + 4.4) * 1.85;
        group.append(svgNode("rect", {
          x: cx - hs / 2, y: cy - hs / 2, width: hs, height: hs, rx: 4,
          fill: visualColor, "fill-opacity": "0.14", stroke: "none",
        }));
      } else {
        group.append(svgNode("circle", {
          cx, cy, r: dotRadius + 4.8, fill: visualColor, "fill-opacity": "0.14", stroke: "none",
        }));
      }
    }
    let shapeEl;
    if (useSquare) {
      const side = dotRadius * 1.82;
      shapeEl = svgNode("rect", {
        x: cx - side / 2, y: cy - side / 2, width: side, height: side, rx: 2.2,
        fill: visualColor, stroke: "#ffffff", "stroke-width": isDominated ? 1.6 : 2.2,
        filter: isDominated ? "" : "url(#aa-dot-shadow)", class: "dot-node",
      });
    } else {
      shapeEl = svgNode("circle", {
        cx, cy, r: dotRadius, fill: visualColor, stroke: "#ffffff", "stroke-width": isDominated ? 1.6 : 2.2,
        filter: isDominated ? "" : "url(#aa-dot-shadow)", class: "dot-node",
      });
    }
    if (isDominated) shapeEl.style.setProperty("--dot-accent", dot.color);
    group.append(shapeEl);

    const open = () => {
      setSpotlight(dot);
      showTooltip(dot, cx, cy, width, height, tooltipColor);
    };
    const inspect = () => {
      if (isAll && dot.obs !== activeMode()) {
        state.modes[state.track] = dot.obs;
        syncTabButtons();
        syncUrl();
        fillGpu();
      }
      toggleDrawer(dot.entry.meta.submission_id);
      document.getElementById(`details-${dot.entry.meta.submission_id}`)?.scrollIntoView({behavior: "smooth", block: "nearest"});
    };
    group.addEventListener("pointerenter", open);
    group.addEventListener("pointerleave", clearSpotlight);
    group.addEventListener("focus", open);
    group.addEventListener("blur", clearSpotlight);
    group.addEventListener("click", inspect);
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        inspect();
      }
    });
    dotLayer.append(group);
    dotGroupByIdx.set(dot.idx, group);
  }

  svg.append(dotLayer);
  svg.append(labelLayer);

  // Drag-to-zoom selection rectangle
  const zoomBox = svgNode("rect", {class: "zoom-box", hidden: ""});
  svg.append(zoomBox);

  const svgPoint = (event) => {
    const rect = svg.getBoundingClientRect();
    const sx = Math.max(box.left, Math.min(box.right, ((event.clientX - rect.left) / rect.width) * width));
    const sy = Math.max(box.top, Math.min(box.bottom, ((event.clientY - rect.top) / rect.height) * height));
    return {sx, sy};
  };
  let dragStart = null;
  zoomCapture.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    dragStart = svgPoint(event);
    try { zoomCapture.setPointerCapture(event.pointerId); } catch {}
  });
  zoomCapture.addEventListener("pointermove", (event) => {
    if (!dragStart) return;
    const cur = svgPoint(event);
    if (Math.hypot(cur.sx - dragStart.sx, cur.sy - dragStart.sy) < 6) return;
    hideTooltip();
    zoomBox.removeAttribute("hidden");
    zoomBox.setAttribute("x", Math.min(dragStart.sx, cur.sx).toFixed(1));
    zoomBox.setAttribute("y", Math.min(dragStart.sy, cur.sy).toFixed(1));
    zoomBox.setAttribute("width", Math.abs(cur.sx - dragStart.sx).toFixed(1));
    zoomBox.setAttribute("height", Math.abs(cur.sy - dragStart.sy).toFixed(1));
  });
  const finishDrag = (event, commit) => {
    if (!dragStart) return;
    const cur = svgPoint(event);
    const start = dragStart;
    dragStart = null;
    zoomBox.setAttribute("hidden", "");
    if (!commit) return;
    const dx = Math.abs(cur.sx - start.sx);
    const dy = Math.abs(cur.sy - start.sy);
    if (dx < 18 || dy < 14) return;
    const x1 = Math.min(start.sx, cur.sx), x2 = Math.max(start.sx, cur.sx);
    const y1 = Math.min(start.sy, cur.sy), y2 = Math.max(start.sy, cur.sy);
    const newLogLo = logLo + ((x1 - box.left) / (box.right - box.left)) * (logHi - logLo);
    const newLogHi = logLo + ((x2 - box.left) / (box.right - box.left)) * (logHi - logLo);
    const newYMax = yMin + ((box.bottom - y1) / (box.bottom - box.top)) * (yMax - yMin);
    const newYMin = yMin + ((box.bottom - y2) / (box.bottom - box.top)) * (yMax - yMin);
    if (newLogHi - newLogLo < 0.02 || newYMax - newYMin < 1) return;
    state.zoom = {
      logLo: newLogLo, logHi: newLogHi,
      yMin: Math.max(0, newYMin), yMax: Math.min(100, newYMax),
    };
    drawPlot(entries);
  };
  zoomCapture.addEventListener("pointerup", (e) => finishDrag(e, true));
  zoomCapture.addEventListener("pointercancel", (e) => finishDrag(e, false));
  zoomCapture.addEventListener("dblclick", () => {
    if (!state.zoom) return;
    state.zoom = null;
    drawPlot(entries);
  });

  // Build adaptive legend (interactive per-method pills for <=6; compact summary key for >6)
  if (isAll) {
    for (const mKey of ["exact-mesh", "full-pc", "partial-pc"]) {
      const item = add(legend, "span");
      add(item, "i", "legend-swatch").style.backgroundColor = MODE_COLORS[mKey];
      item.append(document.createTextNode(dict.mode_names[mKey]));
    }
    const gKey = add(legend, "span", "legend-muted");
    add(gKey, "i", "line-key muted");
    gKey.append(document.createTextNode(dict.gap_arrow_legend));
  } else if (dots.length <= 6) {
    for (const dot of dots) {
      const btn = add(legend, "button", "legend-interactive");
      btn.type = "button";
      const swCls = hasMixedCompute && computeOf(dot.entry.meta) === "cpu" ? "legend-swatch square" : "legend-swatch";
      add(btn, "i", swCls).style.backgroundColor = dot.color;
      btn.append(document.createTextNode(dot.entry.meta.method_name));
      const matchNode = visibleNodes.find(n => n.dot === dot);
      btn.addEventListener("pointerenter", () => {
        setSpotlight(dot);
        if (matchNode) showTooltip(dot, matchNode.dx, matchNode.dy, width, height, dot.color);
      });
      btn.addEventListener("pointerleave", clearSpotlight);
      btn.addEventListener("focus", () => {
        setSpotlight(dot);
        if (matchNode) showTooltip(dot, matchNode.dx, matchNode.dy, width, height, dot.color);
      });
      btn.addEventListener("blur", clearSpotlight);
      btn.addEventListener("click", () => toggleDrawer(dot.entry.meta.submission_id));
    }
    if (frontier.length > 1) {
      const fKey = add(legend, "span", "legend-muted");
      add(fKey, "i", "line-key");
      fKey.append(document.createTextNode(dict.pareto_frontier));
    }
  } else if (hasMixedCompute) {
    const cfItem = add(legend, "span");
    if (cpuFrontier.length > 1) add(cfItem, "i", "line-key");
    else add(cfItem, "i", "legend-swatch square").style.backgroundColor = FRONTIER_COLOR;
    cfItem.append(document.createTextNode(dict.legend_cpu_frontier(cpuFrontier.length)));
    const gfItem = add(legend, "span");
    if (gpuFrontier.length > 1) add(gfItem, "i", "line-key gpu");
    else add(gfItem, "i", "legend-swatch").style.backgroundColor = GPU_FRONTIER_COLOR;
    gfItem.append(document.createTextNode(dict.legend_gpu_frontier(gpuFrontier.length)));
    const domCount = dots.length - frontier.length;
    if (domCount > 0) {
      const dItem = add(legend, "span", "legend-muted");
      add(dItem, "i", "legend-swatch dominated").style.backgroundColor = "#94a3b8";
      dItem.append(document.createTextNode(dict.legend_dominated(domCount)));
    }
  } else {
    const fItem = add(legend, "span");
    if (frontier.length > 1) add(fItem, "i", "line-key");
    else add(fItem, "i", "legend-swatch").style.backgroundColor = FRONTIER_COLOR;
    fItem.append(document.createTextNode(dict.legend_frontier(frontier.length)));
    const domCount = dots.length - frontier.length;
    if (domCount > 0) {
      const dItem = add(legend, "span", "legend-muted");
      add(dItem, "i", "legend-swatch dominated").style.backgroundColor = "#94a3b8";
      dItem.append(document.createTextNode(dict.legend_dominated(domCount)));
    }
  }
  if (hasMixedCompute) {
    const cpuKey = add(legend, "span", "legend-muted");
    add(cpuKey, "i", "legend-swatch square shape-key");
    cpuKey.append(document.createTextNode(dict.legend_cpu_shape(cpuDotsCount)));
    const gpuKey = add(legend, "span", "legend-muted");
    add(gpuKey, "i", "legend-swatch shape-key");
    gpuKey.append(document.createTextNode(dict.legend_gpu_shape(gpuDotsCount)));
  }
  const hintText = placedLabels < visibleNodes.length
    ? dict.legend_hidden_labels(placedLabels, visibleNodes.length)
    : dict.legend_drag_hint;
  add(legend, "span", "legend-hint", hintText);

  host.append(svg);
}

function showcaseLegendItems(track, mode) {
  const dict = t();
  const items = [];
  if (mode === "closed-loop-rgb") {
    items.push(["#7B6D86", dict.leg_rgb_streams, ""]);
    items.push(["#dc2626", dict.leg_gt_target, ""]);
    return items;
  }
  if (mode === "closed-loop-rgbd") {
    items.push(["#46736C", dict.leg_rua_tools, ""]);
    items.push(["#dc2626", dict.leg_gt_target, ""]);
    return items;
  }
  if (mode === "gui-basic" || mode === "gui-vamp") {
    items.push(["#276C48", dict.leg_cua_clicks, ""]);
    if (mode === "gui-vamp") items.push(["#46736C", dict.leg_cua_vamp, ""]);
    items.push(["#dc2626", dict.leg_gt_target, ""]);
    return items;
  }
  if (mode === "partial-pc") {
    items.push(["#0ea5e9", dict.leg_partial_scene, ""]);
    items.push(["#f43f5e", dict.leg_target_pc, ""]);
    if (track !== "grasp_planning") items.push(["#eab308", dict.leg_cams, ""]);
    items.push(["transparent", dict.leg_ghost, "ghost"]);
  } else if (mode === "full-pc") {
    items.push(["#4f46e5", dict.leg_full_scene, ""]);
    items.push(["#f43f5e", dict.leg_target_pc, ""]);
    items.push(["transparent", dict.leg_ghost, "ghost"]);
  } else {
    items.push(["#64748b", dict.leg_gt_scene, ""]);
    items.push(["#dc2626", dict.leg_gt_target, ""]);
  }
  if (track === "joint_grasp_motion") {
    items.push(["#9333ea", dict.leg_joint_grasp, "line"]);
  } else if (track === "motion_planning") {
    items.push(["#10b981", dict.leg_ga_grasps, ""]);
    items.push(["#0d9488", dict.leg_motion_trail, "line"]);
  } else {
    items.push(["#84cc16", dict.leg_grasp_top, ""]);
    items.push(["#f59e0b", dict.leg_grasp_rej, ""]);
  }
  return items;
}

function populateLegend(container, items) {
  container.replaceChildren();
  for (const [color, label, kind] of items) {
    const span = add(container, "span", "leg-item");
    const dot = add(span, "i", `leg-dot${kind ? ` ${kind}` : ""}`);
    if (kind !== "ghost") dot.style.backgroundColor = color;
    span.append(document.createTextNode(label));
  }
}

function trackDisplayLabel(track) {
  const dict = t();
  if (track === "joint_grasp_motion") return dict.track_c;
  if (track === "motion_planning") return dict.track_a;
  if (track === "grasp_planning") return dict.track_b;
  if (track === "closed_loop_vla") return dict.track_vla;
  if (track === "agentic_rua") return dict.track_rua;
  if (track === "computer_use") return dict.track_cua;
  return track;
}

function openShowcaseModal(cardInfo, track, mode, badgeText, badgeCls) {
  const dlg = $("showcase-modal");
  if (!dlg) return;
  const dict = t();
  const trLabel = trackDisplayLabel(track);
  const modeLabel = dict.mode_names[mode] || mode;
  $("modal-title").textContent = `${dict[cardInfo.labelKey]} · ${trLabel}`;
  $("modal-meta").textContent = `${modeLabel} · ${cardInfo.task}`;
  const vid = $("modal-video");
  vid.poster = `assets/showcase/${track}/${mode}/${cardInfo.cat}.jpg`;
  vid.src = `assets/showcase/${track}/${mode}/${cardInfo.cat}.mp4`;
  vid.load();
  vid.play().catch(() => {});
  populateLegend($("modal-legend"), showcaseLegendItems(track, mode));
  const mb = $("modal-badge");
  mb.className = `sc-badge ${badgeCls}`;
  mb.textContent = badgeText;
  if (typeof dlg.showModal === "function") dlg.showModal();
  else dlg.setAttribute("open", "");
}

function closeShowcaseModal() {
  const dlg = $("showcase-modal");
  if (!dlg) return;
  const vid = $("modal-video");
  vid.pause();
  vid.removeAttribute("src");
  vid.load();
  if (dlg.open && typeof dlg.close === "function") dlg.close();
  else dlg.removeAttribute("open");
}

function renderShowcase(entries) {
  const dict = t();
  const track = state.track;
  document.querySelector(".showcase-section").hidden = false;
  const mode = activeMode();
  const key = `${state.lang}|${track}|${mode}|${entries.length}|${entries[0]?.meta.submission_id || ""}`;
  if (state.showcaseKey === key) return;
  state.showcaseKey = key;

  const trLabel = trackDisplayLabel(track);
  const modeLabel = dict.mode_names[mode] || mode;
  $("showcase-title").textContent = dict.sc_title(trLabel, modeLabel);

  // Pick actual #1 in current (track, mode) from all unfiltered entries of that slice
  const sliceEntries = state.data.entries
    .filter(({meta: m}) => m.track === track && observation(m.mode) === mode)
    .sort(compareScores);
  const topEntry = sliceEntries[0] || null;
  const topInfo = topEntry ? {
    name: topEntry.meta.method_name,
    count: topEntry.summary.metrics.strict_cf_success.count,
    n: topEntry.summary.n || 52,
    pct: number.format(topEntry.summary.metrics.strict_cf_success.pct),
  } : null;

  $("showcase-sub").textContent = track === "joint_grasp_motion"
    ? dict.sc_sub_joint(modeLabel, topInfo)
    : track === "motion_planning"
      ? dict.sc_sub_motion(modeLabel, topInfo)
      : track === "grasp_planning"
        ? dict.sc_sub_grasp(modeLabel, topInfo)
        : track === "closed_loop_vla"
          ? dict.sc_sub_vla(modeLabel, topInfo)
          : track === "agentic_rua"
            ? dict.sc_sub_rua(modeLabel, topInfo)
            : dict.sc_sub_cua(modeLabel, topInfo);

  const pill = $("showcase-pill");
  pill.className = `pill ${track === "grasp_planning" && !topInfo ? "preview" : mode === "partial-pc" ? "pill-pc" : mode === "full-pc" ? "pill-fullpc" : ""}`;
  pill.textContent = (track === "grasp_planning" && !topInfo) ? dict.sc_pill_trackb : (dict.sc_pill_mode[mode] || modeLabel);

  populateLegend($("showcase-legend"), showcaseLegendItems(track, mode));

  const grid = $("showcase-grid");
  grid.replaceChildren();
  const cards = SHOWCASE_CARDS[mode] || SHOWCASE_CARDS["partial-pc"];
  const modeShort = mode === "partial-pc" ? "Partial-PC" : mode === "full-pc" ? "Full-PC" : mode === "exact-mesh" ? "Exact-Mesh" : mode === "closed-loop-rgb" ? "Dual RGB" : mode === "closed-loop-rgbd" ? "RGB-D + Code" : mode === "gui-vamp" ? "E2 · GUI+VAMP" : "E1 · Basic GUI";

  for (const c of cards) {
    const fig = add(grid, "figure", "showcase-card");
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");

    const media = add(fig, "div", `showcase-media${mode === "exact-mesh" ? " mesh-bg" : ""}`);
    const vid = document.createElement("video");
    vid.autoplay = true;
    vid.loop = true;
    vid.muted = true;
    vid.playsInline = true;
    vid.preload = "metadata";
    vid.poster = `assets/showcase/${track}/${mode}/${c.cat}.jpg`;
    const src = document.createElement("source");
    src.src = `assets/showcase/${track}/${mode}/${c.cat}.mp4`;
    src.type = "video/mp4";
    vid.append(src);
    media.append(vid);
    add(media, "span", "media-tag", modeShort);
    add(media, "span", "media-expand", dict.sc_expand);

    let badgeText = dict.sc_badge_pass;
    let badgeCls = "sc-pass";
    if (track === "joint_grasp_motion" && c.jointVerdict === "ret_col") {
      badgeText = dict.sc_badge_retcol;
      badgeCls = "sc-warn";
    } else if (track === "motion_planning") {
      badgeText = dict.sc_badge_ga_ref;
      badgeCls = "sc-info";
    } else if (track === "grasp_planning") {
      badgeText = dict.sc_badge_grasp_prev;
      badgeCls = "sc-info";
    } else if (track === "closed_loop_vla") {
      badgeText = dict.sc_badge_fail;
      badgeCls = "sc-fail";
    } else if (track === "agentic_rua") {
      badgeText = c.jointVerdict === "pass" ? dict.sc_badge_pass : dict.sc_badge_rua;
      badgeCls = c.jointVerdict === "pass" ? "sc-pass" : "sc-info";
    } else if (track === "computer_use") {
      if (c.jointVerdict === "pass") {
        badgeText = dict.sc_badge_pass;
        badgeCls = "sc-pass";
      } else if (c.jointVerdict === "app_col") {
        badgeText = dict.sc_badge_cua_col;
        badgeCls = "sc-warn";
      } else {
        badgeText = dict.sc_badge_cua_fail;
        badgeCls = "sc-fail";
      }
    }

    const cap = add(fig, "figcaption");
    add(cap, "strong", "", dict[c.labelKey]);
    add(cap, "span", `sc-badge ${badgeCls}`, badgeText);

    fig.setAttribute("aria-label", `${dict[c.labelKey]} · ${badgeText} · ${dict.sc_expand}`);
    const open = () => openShowcaseModal(c, track, mode, badgeText, badgeCls);
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
    // Ensure autoplay kicks off reliably after dynamic DOM replacement
    vid.play().catch(() => {});
  }

  $("showcase-note").textContent = (track === "joint_grasp_motion" && mode === "partial-pc")
    ? dict.sc_note_partial_joint
    : track === "motion_planning"
      ? dict.sc_note_motion
      : track === "grasp_planning"
        ? dict.sc_note_grasp
        : track === "closed_loop_vla"
          ? dict.sc_note_vla
          : track === "agentic_rua"
            ? dict.sc_note_rua
            : track === "computer_use"
              ? dict.sc_note_cua
              : dict.sc_note_default;
}

function render() {
  if (!state.data) return;
  const dict = t();
  syncTabButtons();
  renderSliceSpec();
  const entries = currentEntries();
  const cpuHw = new Set(entries.filter(e => computeOf(e.meta) === "cpu").map(e => effectiveHardwareKey(e.meta)));
  const gpuHw = new Set(entries.filter(e => computeOf(e.meta) === "gpu").map(e => effectiveHardwareKey(e.meta)));
  const noticeEl = $("hardware-notice");
  if (cpuHw.size > 1 || gpuHw.size > 1) {
    noticeEl.textContent = dict.hw_warning;
    noticeEl.classList.remove("info");
    noticeEl.hidden = false;
  } else if (cpuHw.size > 0 && gpuHw.size > 0) {
    noticeEl.textContent = dict.hw_mixed_compute;
    noticeEl.classList.add("info");
    noticeEl.hidden = false;
  } else {
    noticeEl.hidden = true;
  }
  $("copy-latex-btn").hidden = entries.length === 0;
  $("result-count").textContent = dict.result_count(entries.length, dict.mode_names[activeMode()] || activeMode());
  document.querySelectorAll("th[data-sort]").forEach(th => {
    const arrow = th.querySelector(".sort-arrow");
    if (arrow) arrow.textContent = th.dataset.sort === state.sort ? (state.direction === 1 ? "↑" : "↓") : "";
    if (th.dataset.sort === state.sort) th.setAttribute("aria-sort", state.direction === 1 ? "ascending" : "descending");
    else th.removeAttribute("aria-sort");
  });
  const rows = $("rows");
  rows.replaceChildren();
  const winners = crownWinners(state.data.entries);
  entries.forEach((entry, idx) => {
    const row = renderRow(entry, winners, idx + 1);
    row.querySelector(".method").dataset.id = entry.meta.submission_id;
    rows.append(row);
    if (entry.meta.submission_id === state.expanded) rows.append(renderDetails(entry));
  });
  if (!entries.length) {
    const tr = add(rows, "tr");
    const cell = add(tr, "td", "empty");
    cell.colSpan = 11;
    const anyInTrack = state.data.entries.some(({meta}) => meta.track === state.track);
    if (state.track === "grasp_planning" && !anyInTrack) {
      const box = add(cell, "div", "empty-track-box");
      add(box, "strong", "", dict.empty_trackb_title);
      add(box, "p", "", dict.empty_trackb_body);
      const cta = add(box, "a", "", dict.empty_trackb_cta);
      cta.href = $("submit-link").href;
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
    } else {
      cell.textContent = dict.empty_table;
    }
  }
  drawPlot(entries);
  renderShowcase(entries);
}

function chooseTrack(tab) {
  state.track = tab.dataset.track;
  state.expanded = null;
  state.zoom = null;
  state.showcaseKey = "";
  syncUrl();
  fillGpu();
  render();
}

function chooseMode(modeKey) {
  if (!allowedMode(state.track, modeKey)) return;
  state.modes[state.track] = modeKey;
  state.expanded = null;
  state.zoom = null;
  state.showcaseKey = "";
  syncUrl();
  fillGpu();
  render();
}

function texEscape(text) {
  return String(text).replaceAll("\\", "\\textbackslash{}").replaceAll("_", "\\_")
    .replaceAll("&", "\\&").replaceAll("%", "\\%").replaceAll("#", "\\#").replaceAll("π", "$\\pi$");
}

function buildCurrentLatex(entries) {
  const mode = activeMode();
  const modeTitle = I18N.en.mode_names[mode] || mode;
  const trackTitles = {
    joint_grasp_motion: "Joint Grasp-Motion (Track C1)",
    motion_planning: "Motion Planning (Track A)",
    grasp_planning: "Grasp Planning (Track B)",
    closed_loop_vla: "Closed-Loop VLA (Track C2)",
    agentic_rua: "Agentic Robots / RUA (Track D)",
    computer_use: "Computer-Use Agents (Track E)",
  };
  const trackTitle = trackTitles[state.track] || state.track;
  const cols = [
    ["official_success", true], ["official_zxe", true], ["strict_cf_success", true],
    ["pure_approach_ok", true], ["pure_retrieval_ok", true],
    ["app_gt_mesh_col", false], ["ret_gt_mesh_col", false], ["wall", false],
  ];
  const ranks = new Map();
  for (const [k, higher] of cols) {
    const vals = [...new Set(entries.map(e => rowValue(e, k)).filter(v => v !== null).map(v => Number(v.toFixed(4))))]
      .sort((a, b) => higher ? b - a : a - b);
    ranks.set(k, [entries.length > 1 ? vals[0] : null, entries.length > 2 ? vals[1] : null]);
  }
  const fmt = (entry, k) => {
    const v = rowValue(entry, k);
    if (v === null) return "--";
    const s = k === "wall" ? formatSec(v) : number.format(v);
    const rv = Number(v.toFixed(4));
    const [b1, b2] = ranks.get(k);
    if (b1 !== null && rv === b1) return `\\textbf{${s}}`;
    if (b2 !== null && rv === b2) return `\\underline{${s}}`;
    return s;
  };
  const hasMixedCompute = new Set(entries.map(e => computeOf(e.meta))).size > 1;
  const lines = [
    "% FetchBench++ v2.0 booktabs table (requires \\usepackage{booktabs})",
    "\\begin{table*}[t]",
    "\\centering",
    `\\caption{FetchBench++ v2.0 results on \\textbf{${texEscape(trackTitle)}} under \\textbf{${texEscape(modeTitle)}} (52 fixed tasks, MuJoCo 35\\,N, C++17 exact triangle-mesh audit).}`,
    `\\label{tab:fetchbench_${state.track}_${mode.replaceAll("-", "_")}}`,
    "\\resizebox{\\linewidth}{!}{%",
    hasMixedCompute ? "\\begin{tabular}{lc ccccccc c}" : "\\begin{tabular}{lccccccc c}",
    "\\toprule",
    hasMixedCompute
      ? " & & \\multicolumn{3}{c}{Task Success (\\% $\\uparrow$)} & \\multicolumn{2}{c}{Pure Plan (\\% $\\uparrow$)} & \\multicolumn{2}{c}{GT Col. (\\% $\\downarrow$)} & \\\\"
      : " & \\multicolumn{3}{c}{Task Success (\\% $\\uparrow$)} & \\multicolumn{2}{c}{Pure Plan (\\% $\\uparrow$)} & \\multicolumn{2}{c}{GT Col. (\\% $\\downarrow$)} & \\\\",
    hasMixedCompute
      ? "\\cmidrule(lr){3-5}\\cmidrule(lr){6-7}\\cmidrule(lr){8-9}"
      : "\\cmidrule(lr){2-4}\\cmidrule(lr){5-6}\\cmidrule(lr){7-8}",
    hasMixedCompute
      ? "Method & Dev. & Fetch ($z\\&x$) & Orig. Proto ($z\\&x\\&e$) & StrictCF & App & Ret & App & Ret & Wall (s $\\downarrow$) \\\\"
      : "Method & Fetch ($z\\&x$) & Orig. Proto ($z\\&x\\&e$) & StrictCF & App & Ret & App & Ret & Wall (s $\\downarrow$) \\\\",
    "\\midrule",
  ];
  for (const e of entries) {
    const devCell = hasMixedCompute ? ` & ${computeOf(e.meta).toUpperCase()}` : "";
    lines.push(`${texEscape(e.meta.method_name)}${devCell} & ${cols.map(([k]) => fmt(e, k)).join(" & ")} \\\\`);
  }
  lines.push("\\bottomrule", "\\end{tabular}%", "}", "\\end{table*}");
  return lines.join("\n") + "\n";
}

function exportPlotSvg() {
  const src = $("plot")?.querySelector("svg");
  if (!src) return;
  const clone = src.cloneNode(true);
  clone.querySelectorAll(".zoom-capture, .zoom-box").forEach(n => n.remove());
  clone.querySelectorAll(".dimmed, .spotlit").forEach(n => n.classList.remove("dimmed", "spotlit"));
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const styleEl = document.createElementNS("http://www.w3.org/2000/svg", "style");
  styleEl.textContent = [
    "text{font-family:Inter,'Segoe UI',system-ui,sans-serif;}",
    ".grid-h{stroke:#edf2ee;stroke-width:1;}",
    ".grid-v{stroke:#f3f6f4;stroke-width:1;}",
    ".axis-line{stroke:#c7d3cb;stroke-width:1.2;}",
    ".pareto-line{fill:none;stroke:#2f5e57;stroke-width:2.05;stroke-opacity:.86;stroke-linecap:round;stroke-linejoin:round;}",
    ".pareto-line.gpu{stroke:#9b6450;}",
    ".gap-line{fill:none;stroke:#cbd5e1;stroke-width:1.45;opacity:.82;}",
    ".gap-line.dense{opacity:.40;stroke-width:1.05;}",
    ".leader-line{stroke:#cbd5e1;stroke-width:.95;opacity:.92;}",
    ".dot-group.is-dominated .dot-node{fill:#a5b2bd;opacity:.72;}",
    ".dot-label{font-size:11.8px;font-weight:660;fill:#152d27;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round;}",
    ".dot-sublabel{font-size:10.2px;font-weight:560;fill:#536660;font-family:ui-monospace,Menlo,monospace;paint-order:stroke;stroke:#fff;stroke-width:2.6px;stroke-linejoin:round;}",
    ".label-item.is-compact .dot-label{font-size:10.8px;stroke-width:2.8px;}",
    ".label-item.is-compact .dot-sublabel{font-size:9.6px;stroke-width:2.4px;}",
    ".better-badge{font-size:10.8px;font-weight:680;fill:#1d5b53;opacity:.88;}",
    ".zoom-badge{font-size:10.4px;font-weight:680;fill:#4e7fa8;}",
    ".axis-title{font-size:11.2px;font-weight:680;fill:#334e47;}",
    ".tick-label{font-size:10.8px;fill:#64748b;font-family:ui-monospace,Menlo,monospace;}",
  ].join("");
  clone.insertBefore(styleEl, clone.firstChild);
  const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  bg.setAttribute("width", "100%");
  bg.setAttribute("height", "100%");
  bg.setAttribute("fill", "#ffffff");
  clone.insertBefore(bg, styleEl.nextSibling);
  const blob = new Blob([new XMLSerializer().serializeToString(clone)], {type: "image/svg+xml;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `fetchbench_${state.track}_${activeMode()}_${state.axis}.svg`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function connectControls() {
  document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => {
    const next = btn.dataset.lang;
    if (next === state.lang) return;
    state.lang = next;
    try { localStorage.setItem("fetchbench_lang", next); } catch {}
    syncUrl();
    applyLanguage();
  }));
  const tabs = [...document.querySelectorAll("[data-track]")];
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener("click", () => chooseTrack(tab));
    tab.addEventListener("keydown", (event) => {
      const navigation = {ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1};
      const next = navigation[event.key];
      if (next === undefined) return;
      event.preventDefault();
      chooseTrack(tabs[next]);
      tabs[next].focus();
    });
  }
  document.querySelectorAll("[data-mode]").forEach(btn => btn.addEventListener("click", () => {
    chooseMode(btn.dataset.mode);
  }));
  $("compute").addEventListener("change", () => {
    state.compute = $("compute").value;
    state.zoom = null;
    syncUrl();
    fillGpu();
    render();
  });
  for (const id of ["budget", "tier", "gpu"]) $(id).addEventListener("change", () => { state.zoom = null; render(); });
  $("search").addEventListener("input", () => { state.zoom = null; render(); });
  document.querySelectorAll("th[data-sort]").forEach(th => th.querySelector("button").addEventListener("click", () => {
    const field = th.dataset.sort;
    state.direction = state.sort === field ? -state.direction : (field === "wall" || field.endsWith("_col") ? 1 : -1);
    state.sort = field;
    render();
  }));
  const scopeToggles = [...document.querySelectorAll("[data-scope]")];
  for (const button of scopeToggles) button.addEventListener("click", () => {
    state.scope = button.dataset.scope;
    state.zoom = null;
    for (const toggle of scopeToggles) toggle.setAttribute("aria-pressed", String(toggle === button));
    drawPlot(currentEntries());
  });
  $("compare-hint-btn").addEventListener("click", () => {
    state.scope = state.scope === "all" ? "current" : "all";
    state.zoom = null;
    syncTabButtons();
    drawPlot(currentEntries());
  });
  $("reset-zoom-btn")?.addEventListener("click", () => {
    state.zoom = null;
    drawPlot(currentEntries());
  });
  const labelToggles = [...document.querySelectorAll("[data-labels]")];
  for (const button of labelToggles) button.addEventListener("click", () => {
    state.labels = button.dataset.labels;
    for (const toggle of labelToggles) toggle.setAttribute("aria-pressed", String(toggle === button));
    drawPlot(currentEntries());
  });
  $("copy-latex-btn").addEventListener("click", async () => {
    const entries = currentEntries();
    if (!entries.length) return;
    const tex = buildCurrentLatex(entries);
    try {
      await navigator.clipboard.writeText(tex);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = tex;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const btn = $("copy-latex-btn");
    btn.textContent = t().btn_copied_latex;
    setTimeout(() => { btn.textContent = t().btn_copy_latex; }, 1800);
  });
  $("export-svg-btn").addEventListener("click", exportPlotSvg);
  const toggles = [...document.querySelectorAll("[data-axis]")];
  for (const button of toggles) button.addEventListener("click", () => {
    state.axis = button.dataset.axis;
    state.zoom = null;
    for (const toggle of toggles) toggle.setAttribute("aria-pressed", String(toggle === button));
    drawPlot(currentEntries());
  });
  const scaleToggles = [...document.querySelectorAll("[data-scale]")];
  for (const button of scaleToggles) button.addEventListener("click", () => {
    state.scale = button.dataset.scale;
    state.zoom = null;
    for (const toggle of scaleToggles) toggle.setAttribute("aria-pressed", String(toggle === button));
    drawPlot(currentEntries());
  });
  $("modal-close").addEventListener("click", closeShowcaseModal);
  $("showcase-modal").addEventListener("click", (e) => {
    if (e.target === $("showcase-modal")) closeShowcaseModal();
  });
  $("showcase-modal").addEventListener("cancel", (e) => {
    e.preventDefault();
    closeShowcaseModal();
  });
  window.matchMedia("(max-width: 620px)").addEventListener("change", () => drawPlot(currentEntries()));
}

async function loadData() {
  if (location.protocol === "file:") {
    await new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "data/leaderboard.js";
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
    return window.FETCHBENCH_LOCAL_DATA;
  }
  const response = await fetch("data/leaderboard.json");
  if (!response.ok) throw new Error(`Data request failed (${response.status})`);
  return response.json();
}

async function start() {
  try {
    syncTabButtons();
    state.data = await loadData();
    $("release-state").classList.toggle("preview", !state.data.production_ready);
    $("release-state").hidden = false;
    if (location.hostname.endsWith(".github.io")) {
      const owner = location.hostname.split(".")[0];
      const project = location.pathname.split("/")[1];
      if (project && project !== "index.html") {
        const source = `https://github.com/${owner}/${encodeURIComponent(project)}/blob/main`;
        $("protocol-link").href = `${source}/protocols/evaluation_protocol.md`;
        $("submit-link").href = `${source}/README.md#submit-a-result`;
      }
    }
    connectControls();
    applyLanguage();
  } catch (error) {
    $("result-count").textContent = t().data_error;
    console.error(error);
  }
}

start();
