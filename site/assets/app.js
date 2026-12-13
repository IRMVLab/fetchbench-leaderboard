"use strict";

const $ = (id) => document.getElementById(id);
const MODES = ["exact-mesh", "full-pc", "partial-pc"];
const observation = mode => {
  if (MODES.includes(mode)) return mode;
  return mode.endsWith("-Mesh") ? "exact-mesh" : mode.endsWith("-Full-PC") ? "full-pc" : "partial-pc";
};
const backendOf = meta => meta.sim_backend || "isaacgym";
const BACKEND_LABELS = { mujoco: "MuJoCo", isaacgym: "Isaac Gym" };
const TRACK_MODE = { motion_planning: "exact-mesh", grasp_planning: "exact-mesh", joint_grasp_motion: "exact-mesh" };
const TIER1 = "tier1_docker_reproduced";
const TIER4 = "tier4_paper_reported";

const I18N = {
  en: {
    page_title: "FetchBench++ · Public Leaderboard",
    nav_sdk: "Protocol SDK ↗",
    nav_protocol: "Protocol ↗",
    nav_submit: "Submit ↗",
    hero_eyebrow: "FETCHBENCH++ / PROTOCOL V2.0 · 52 TASKS · ~99s FULL RUN",
    hero_h1_top: "FetchBench++",
    hero_h1_bot: "Leaderboard",
    hero_desc: "Standardized 52-task evaluation in ~99 s (8-worker MuJoCo) with <1 s C++17 exact triangle-mesh collision auditing. Track A fixes ground-truth grasps; Track B fixes open-source OMPL RRT-Connect; Track C evaluates joint grasp-motion pipelines & policies.",
    stat_tasks: "Fixed tasks",
    stat_speed: "52-task eval",
    stat_inputs: "Scene inputs",
    stat_tracks: "Planning tracks",
    rankings: "Rankings",
    release_ready: v => `Protocol v${v} · 52 tasks`,
    release_preview: "Preview · production locks pending",
    track_a: "Motion Planning",
    track_b: "Grasp Planning",
    track_c: "Joint Grasp-Motion",
    filter_mode: "Scene input",
    filter_backend: "Backend",
    filter_budget: "Budget",
    filter_tier: "Verification",
    filter_gpu: "GPU",
    filter_search: "Search",
    search_placeholder: "Method or author",
    all_backends: "All backends",
    all_budgets: "All budgets",
    all_tiers: "All tiers",
    all_gpus: "All GPUs",
    backend_mujoco: "MuJoCo (v2.0)",
    backend_isaacgym: "Isaac Gym",
    budget_official_60s: "Official 60s",
    budget_fast_5s: "Fast ≤5s",
    budget_custom: "Custom",
    tier_opts: {
      tier1_docker_reproduced: "Tier 1 · Docker reproduced",
      tier2_traj_audited: "Tier 2 · Trajectory audited",
      tier3_log_verified: "Tier 3 · Log verified",
      tier4_paper_reported: "Tier 4 · Paper reported",
    },
    tier_pills: {
      tier1_docker_reproduced: ["tier1", "🥇", "Tier 1", "Docker reproduced"],
      tier2_traj_audited: ["tier2", "🥈", "Tier 2", "Trajectory audited"],
      tier3_log_verified: ["tier3", "🥉", "Tier 3", "Log verified"],
      tier4_paper_reported: ["tier4", "⚪", "Tier 4", "Paper reported"],
    },
    hw_warning: "⚠ Cross-hardware or cross-backend comparison · filter by backend and GPU to compare timings cleanly.",
    result_count: n => `${n} ${n === 1 ? "result" : "results"} · 52 tasks per result`,
    col_method: "Method / evidence",
    col_fetch: "Fetch",
    col_official: "Official",
    col_strict: "StrictCF",
    col_strict_sub: "(zero-col)",
    col_pure: "Pure planning",
    col_mesh_col: "GT mesh col.",
    col_wall: "Wall med.",
    col_hw: "Budget / GPU",
    col_app: "App",
    col_ret: "Ret",
    badge_in_process: "In-process",
    badge_in_process_tip: "Maintainer reference run executed in-process (not container-isolated)",
    badge_synthetic: "Synthetic",
    badge_sota_tip: "Top signed StrictCF result for this mode, backend, budget and hardware",
    link_code: "Code ↗",
    link_upstream: "Upstream ↗",
    link_paper: "Paper ↗",
    empty_table: "No results match these filters yet.",
    table_caption: "All primary rates use the full 52-task denominator (0/52 settling drops on MuJoCo via fetchbench-protocol v2.0.0; ~99 s full 52-task run with 8 workers). Fetch (z&x) measures target lift and pull; Official (z&x&e) adds non-target disturbance < 0.10 m; StrictCF additionally enforces zero exact triangle-mesh collision on both planned phases. Expand any row for 7-bucket failure attribution, category breakdown, timing shares, and provenance.",
    pareto_title: "Speed vs. Success Trade-off",
    pareto_sub: "Pareto frontier of median planning latency against 52-task success rate (higher & further left is better).",
    axis_strict: "StrictCF",
    axis_official: "Official (z&x&e)",
    axis_fetch: "Fetch (z&x)",
    scale_zoom: "Auto-zoom",
    pareto_frontier: "Pareto frontier",
    plot_note: "Click any point to expand full 52-task diagnostics in the table above.",
    plot_missing: n => ` ${n} result(s) lack plottable diagnostics or positive wall time.`,
    plot_empty: "No results with timing and success diagnostics for this selection yet.",
    plot_better: "↖ Higher success · Faster",
    plot_x_axis: "Median Planning Wall Time (log scale · lower is faster)",
    plot_y_names: {
      strict_cf_success: "StrictCF Success",
      official_zxe: "Official Success (z&x&e)",
      official_success: "Fetch Success (z&x)",
    },
    tt_wall: "Wall median",
    tt_breakdown: "Build / IK / Plan",
    tt_col: "GT Col (App / Ret)",
    tt_click: "Click to inspect",
    notes_title: "Dataset & Backend Physics Notes",
    showcase_title: "Top StrictCF Rollout Showcase",
    showcase_sub: "Zero-collision MuJoCo 35 N rollouts from the current #1 overall baseline (GraspGen + curobo_v2_fast (1451-sph), 22/52 = 42.3% StrictCF) across all four geometry categories.",
    showcase_pill: "0.0 mm GT mesh col.",
    sc_table: "On Table · Desk_0 t1",
    sc_drawer: "In Drawer · DrawerShelf t0",
    sc_shelf: "On Shelf · LargeShelf t1",
    sc_basket: "In Basket · ShelfDesk t0",
    notes_p1: "Under Protocol v2.0 (MuJoCo 35 N aligned gripper, 8-worker parallel CPU execution), all 52 public tasks settle with 0/52 drops (max target Δz = 0.31 mm) and evaluate end-to-end in ~99 s (92.5–107.4 s for curobo_v2_fast / GraspGen; 101.5–126.1 s for VAMP; 198.5 s for OMPL RRT-Connect Mesh) with <1 s C++17 exact-mesh collision auditing. All primary leaderboard metrics use the full 52-task denominator.",
    footer_title: "FetchBench++ Public Leaderboard · MIT License",
    categories: {on_table: "On table", in_drawer: "In drawer", on_shelf: "On shelf", in_basket: "In basket"},
    failure: {
      success: ["Success", "#427854"],
      physical_grasp_slip: ["Physical slip", "#be783f"],
      retrieval_plan_fail: ["Retrieval plan fail", "#6977a0"],
      retrieval_collision: ["Retrieval collision", "#b84449"],
      approach_plan_fail: ["Approach plan fail", "#8376a1"],
      approach_collision: ["Approach collision", "#d97d7f"],
      start_invalid: ["Invalid start", "#77857c"],
    },
    timing: {build: ["Build", "#4f8e72"], ik: ["Online IK", "#8e9c53"], plan: ["Plan", "#385f96"]},
    drawer_failure: "Failure attribution",
    drawer_geom: "Geometry breakdown",
    drawer_cat: "Category",
    drawer_wall: "Wall time breakdown",
    drawer_wall_cap: "Phase medians and shares of accumulated time over 52 tasks.",
    drawer_median: "ms median",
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
    drawer_hw: "Hardware",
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
    audit_text: {
      paper: "Published paper",
      log: "52-task log + C++17 exact-mesh diagnostics",
      log_in_process: "52-task log + C++17 exact-mesh diagnostics (in-process baseline)",
      trajectory_cpu: "Evaluator command digest, endpoints and CPU kinematics",
      exact_gt_mesh: "Exact GT mesh replay",
    },
    data_error: "Leaderboard data unavailable. Rebuild the site data and reload.",
  },
  zh: {
    page_title: "FetchBench++ · 公开排行榜",
    nav_sdk: "协议 SDK ↗",
    nav_protocol: "评测协议 ↗",
    nav_submit: "提交成绩 ↗",
    hero_eyebrow: "FETCHBENCH++ / 协议 V2.0 · 全量 52 题 · 约 99 秒跑完",
    hero_h1_top: "FetchBench++",
    hero_h1_bot: "公开排行榜",
    hero_desc: "8 路并行 MuJoCo 引擎仅需约 99 秒跑完全量 52 题，并附带 <1 秒 C++17 精确三角网格碰撞审计。赛道 A 固定真值抓取；赛道 B 固定开源 OMPL RRT-Connect；赛道 C 评测联合抓取-运动流水线与端到端策略。",
    stat_tasks: "固定任务",
    stat_speed: "52 题全量耗时",
    stat_inputs: "观测模态",
    stat_tracks: "评测赛道",
    rankings: "榜单排名",
    release_ready: v => `协议 v${v} · 全量 52 题`,
    release_preview: "预览状态 · 生产锁待定",
    track_a: "运动规划",
    track_b: "抓取规划",
    track_c: "联合抓取-运动",
    filter_mode: "观测模态",
    filter_backend: "仿真后端",
    filter_budget: "时间预算",
    filter_tier: "验证等级",
    filter_gpu: "GPU 硬件",
    filter_search: "搜索",
    search_placeholder: "方法名或作者",
    all_backends: "全部后端",
    all_budgets: "全部预算",
    all_tiers: "全部等级",
    all_gpus: "全部 GPU",
    backend_mujoco: "MuJoCo (v2.0)",
    backend_isaacgym: "Isaac Gym",
    budget_official_60s: "官方 60s",
    budget_fast_5s: "快速 ≤5s",
    budget_custom: "自定义",
    tier_opts: {
      tier1_docker_reproduced: "Tier 1 · 官方 Docker 复现",
      tier2_traj_audited: "Tier 2 · 轨迹签名审计",
      tier3_log_verified: "Tier 3 · 全量日志校验",
      tier4_paper_reported: "Tier 4 · 论文报告值",
    },
    tier_pills: {
      tier1_docker_reproduced: ["tier1", "🥇", "Tier 1", "官方 Docker 复现"],
      tier2_traj_audited: ["tier2", "🥈", "Tier 2", "轨迹签名审计"],
      tier3_log_verified: ["tier3", "🥉", "Tier 3", "全量日志校验"],
      tier4_paper_reported: ["tier4", "⚪", "Tier 4", "论文报告值"],
    },
    hw_warning: "⚠ 当前混合了不同硬件或仿真后端 · 请筛选后端与 GPU 后再横向比较耗时。",
    result_count: n => `共 ${n} 条记录 · 每条包含完整 52 题`,
    col_method: "方法 / 验证凭证",
    col_fetch: "取出率",
    col_official: "官方成功",
    col_strict: "严格零碰",
    col_strict_sub: "(StrictCF)",
    col_pure: "纯规划成功率",
    col_mesh_col: "精确网格碰撞",
    col_wall: "中位耗时",
    col_hw: "预算 / GPU",
    col_app: "接近",
    col_ret: "回撤",
    badge_in_process: "进程内基线",
    badge_in_process_tip: "维护者在同进程中运行的参考基线（非容器隔离）",
    badge_synthetic: "合成示例",
    badge_sota_tip: "同模态、后端、预算与硬件组内签名复现 StrictCF 第一名",
    link_code: "代码 ↗",
    link_upstream: "上游 ↗",
    link_paper: "论文 ↗",
    empty_table: "当前筛选条件下暂无已验证记录。",
    table_caption: "所有主榜指标均以完整 52 题为分母（fetchbench-protocol v2.0.0 MuJoCo 后端 0/52 开局掉落，8 路并行全量评测约 99 秒）。取出率 (z&x) 考核目标抬升与取出；官方成功 (z&x&e) 增加非目标物位移 < 0.10 m；StrictCF 进一步要求接近与回撤两阶段零精确三角网格碰撞。点击任意行可展开查看 7 桶失败归因、场景几何分布、阶段耗时与溯源信息。",
    pareto_title: "速度–成功率权衡曲线",
    pareto_sub: "中位规划耗时与 52 题成功率的帕累托前沿（越靠左上角代表成功率越高且速度越快）。",
    axis_strict: "严格零碰 (StrictCF)",
    axis_official: "官方成功 (z&x&e)",
    axis_fetch: "取出率 (z&x)",
    scale_zoom: "自适应缩放",
    pareto_frontier: "帕累托前沿",
    plot_note: "点击任意节点即可自动展开上方表格中对应的 52 题完整诊断详情。",
    plot_missing: n => ` 另有 ${n} 条记录缺少可绘制耗时或诊断字段。`,
    plot_empty: "当前筛选条件下暂无可绘制的耗时与成功率数据。",
    plot_better: "↖ 成功率更高 · 速度更快",
    plot_x_axis: "单任务中位规划耗时（对数坐标 · 越靠左越快）",
    plot_y_names: {
      strict_cf_success: "StrictCF 零碰撞成功率",
      official_zxe: "官方成功率 (z&x&e)",
      official_success: "目标取出率 (z&x)",
    },
    tt_wall: "中位总耗时",
    tt_breakdown: "构图 / IK / 规划",
    tt_col: "精确碰撞 (近/回)",
    tt_click: "点击展开行详情",
    notes_title: "数据集与物理后端说明",
    showcase_title: "精选 StrictCF 零碰撞成功回放",
    showcase_sub: "当前 StrictCF 总榜第一基线（GraspGen + curobo_v2_fast (1451-sph)，22/52 = 42.3%）在 MuJoCo 35 N 后端下覆盖四类场景几何的真实零穿模回放。",
    showcase_pill: "0.0 mm 精确网格零碰撞",
    sc_table: "桌面 · Desk_0 t1",
    sc_drawer: "抽屉 · DrawerShelf t0",
    sc_shelf: "多层书架 · LargeShelf t1",
    sc_basket: "篮筐 · ShelfDesk t0",
    notes_p1: "在 Protocol v2.0（MuJoCo 35 N 对齐夹爪，CPU 8 路并行）下，全部 52 题开局静置实现 0/52 掉落（最大目标 Δz = 0.31 mm），单卡 RTX 4090 跑完完整 52 题仅需约 99 秒（curobo_v2_fast / GraspGen 92.5–107.4 s，VAMP 101.5–126.1 s，OMPL RRT-Connect Mesh 198.5 s），全量 52 题 C++17 精确网格碰撞审计耗时 <1 秒。主榜全部指标均以完整 52/52 题为分母。",
    footer_title: "FetchBench++ 公开排行榜 · MIT 开源协议",
    categories: {on_table: "桌面 (On table)", in_drawer: "抽屉 (In drawer)", on_shelf: "书架 (On shelf)", in_basket: "篮筐 (In basket)"},
    failure: {
      success: ["成功", "#427854"],
      physical_grasp_slip: ["物理滑脱", "#be783f"],
      retrieval_plan_fail: ["回撤规划失败", "#6977a0"],
      retrieval_collision: ["回撤碰撞", "#b84449"],
      approach_plan_fail: ["接近规划失败", "#8376a1"],
      approach_collision: ["接近碰撞", "#d97d7f"],
      start_invalid: ["起点无效", "#77857c"],
    },
    timing: {build: ["构图", "#4f8e72"], ik: ["在线 IK", "#8e9c53"], plan: ["规划", "#385f96"]},
    drawer_failure: "失败归因（7 桶）",
    drawer_geom: "场景几何分布",
    drawer_cat: "场景类别",
    drawer_wall: "耗时分解",
    drawer_wall_cap: "52 题各阶段中位数及累计总耗时占比。",
    drawer_median: "ms 中位",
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
    drawer_hw: "硬件配置",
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
    audit_text: {
      paper: "已发表论文",
      log: "52 题完整日志 + C++17 精确网格诊断",
      log_in_process: "52 题完整日志 + C++17 精确网格诊断（进程内基线）",
      trajectory_cpu: "评测器指令摘要、端点与 CPU 运动学核验",
      exact_gt_mesh: "精确 GT 三角网格重放核验",
    },
    data_error: "排行榜数据加载失败，请重建站点数据后刷新页面。",
  },
};

function detectInitialLang() {
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "zh" || q === "en") return q;
    const saved = localStorage.getItem("fetchbench_lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch {}
  return "en";
}

const state = {
  data: null, lang: detectInitialLang(), track: "motion_planning", sort: "strict_cf_success", direction: -1,
  axis: "strict_cf_success", scale: "zoom", expanded: null, modes: {...TRACK_MODE},
};
const t = () => I18N[state.lang] || I18N.en;

const PALETTE = ["#4f46e5", "#0d9488", "#2563eb", "#d97706", "#7c3aed", "#0891b2", "#db2777", "#65a30d", "#ea580c"];

function methodColor(name) {
  const n = name.toLowerCase();
  if (n.includes("ompl")) return "#4f46e5";
  if (n.includes("graspgen")) return "#7c3aed";
  if (n.includes("1451")) return "#0d9488";
  if (n.includes("61-sph") || n.includes("61 sph")) return "#d97706";
  if (n.includes("curobo")) return "#059669";
  if (n.includes("vamp")) return "#2563eb";
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTE[hash % PALETTE.length];
}

function formatLatency(ms) {
  if (ms >= 10000) return `${number.format(ms / 1000)}s`;
  if (ms >= 1000) return `${(ms / 1000).toFixed(ms >= 2000 && ms % 1000 === 0 ? 0 : 2).replace(/\.00$/, "")}s`;
  return `${Math.round(ms)}ms`;
}

function formatTickMs(ms) {
  if (ms >= 1000) {
    const s = ms / 1000;
    return `${Number.isInteger(s) ? s : s.toFixed(1)} s`;
  }
  return `${ms} ms`;
}

const number = new Intl.NumberFormat("en", {maximumFractionDigits: 1});
const milliseconds = new Intl.NumberFormat("en", {maximumFractionDigits: 2});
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

function applyLanguage() {
  const dict = t();
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = dict.page_title;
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
  $("pareto-sub").textContent = dict.pareto_sub;
  $("showcase-title").textContent = dict.showcase_title;
  $("showcase-sub").textContent = dict.showcase_sub;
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

  // Refresh select option labels preserving selected values
  const bSel = $("backend").value;
  $("backend").replaceChildren(
    new Option(dict.all_backends, ""),
    new Option(dict.backend_mujoco, "mujoco"),
    new Option(dict.backend_isaacgym, "isaacgym"),
  );
  $("backend").value = bSel;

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
  const winners = new Map();
  for (const entry of entries.filter(item => item.meta.verification_tier === TIER1
    && item.attestation && !item.meta.demo).sort(compareScores)) {
    const m = entry.meta;
    const group = JSON.stringify([m.track, observation(m.mode), backendOf(m), m.budget_tier, m.timeout_s,
      m.hardware.gpu, m.hardware.cpu, m.hardware.num_threads, m.hardware.ram_gb]);
    if (!winners.has(group)) winners.set(group, `${m.track}/${m.submission_id}`);
  }
  return new Set(winners.values());
}

function currentEntries() {
  const query = $("search").value.trim().toLowerCase();
  return state.data.entries.filter(({meta: m}) =>
    m.track === state.track && observation(m.mode) === $("mode").value
    && (!$("backend").value || backendOf(m) === $("backend").value)
    && (!$("budget").value || m.budget_tier === $("budget").value)
    && (!$("tier").value || m.verification_tier === $("tier").value)
    && (!$("gpu").value || m.hardware.gpu === $("gpu").value)
    && `${m.method_name} ${m.authors.join(" ")} ${m.affiliation}`.toLowerCase().includes(query)
  ).sort((a, b) => {
    const x = rowValue(a, state.sort);
    const y = rowValue(b, state.sort);
    return (x === null) - (y === null)
      || (x !== null && y !== null ? state.direction * (x - y) : 0)
      || tierRank(a) - tierRank(b) || compareScores(a, b);
  });
}

function visibleGpus() {
  return [...new Set(state.data.entries.filter(({meta}) =>
    meta.track === state.track && observation(meta.mode) === $("mode").value
    && (!$("backend").value || backendOf(meta) === $("backend").value))
    .map(({meta}) => meta.hardware.gpu))].sort();
}

function fillGpu() {
  const selected = $("gpu").value;
  const gpus = visibleGpus();
  $("gpu").replaceChildren(new Option(t().all_gpus, ""), ...gpus.map(gpu => new Option(gpu, gpu)));
  $("gpu").value = gpus.includes(selected) ? selected : "";
}

function metricCell(row, value, {count = false, denominator = 52, collision = false} = {}) {
  const cell = add(row, "td", "numeric");
  const style = collision && value ? (value.pct === 0 ? "col-zero" : value.pct > 5 ? "col-high" : "") : "";
  add(cell, "b", style, score(value));
  if (count && value) add(cell, "small", "", `${value.count}/${value.denominator ?? denominator}`);
}

function budgetLabel(tier) {
  const dict = t();
  return dict[`budget_${tier}`] || tier;
}

function renderRow(entry, winners) {
  const dict = t();
  const {meta: m, summary, audit} = entry;
  const isOpen = state.expanded === m.submission_id;
  const row = el("tr", `entry${isOpen ? " open" : ""}${m.verification_tier === TIER4 ? " historical" : ""}`);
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
  if (audit === "log_in_process") {
    const iso = add(badges, "span", "pill preview", dict.badge_in_process);
    iso.title = dict.badge_in_process_tip;
  }
  if (m.demo) add(badges, "span", "pill preview", dict.badge_synthetic);
  if (winners.has(`${m.track}/${m.submission_id}`)) {
    const crown = add(badges, "span", "pill crown", "♛ SOTA");
    crown.title = dict.badge_sota_tip;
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
  add(timing, "b", "", wall === null ? "—" : milliseconds.format(wall));
  if (wall !== null) add(timing, "small", "", Object.keys(dict.timing).map(key =>
    milliseconds.format(summary.timing_breakdown_ms[`${key}_med_ms`])).join(" / "));
  const hardware = add(row, "td", "hardware");
  add(hardware, "span", "", budgetLabel(m.budget_tier));
  add(hardware, "small", "", m.hardware.gpu);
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
  cell.colSpan = 10;
  const raw = summary.metrics;
  const fraction = (v, d = 52) => v ? `${v.count}/${v.denominator ?? d} (${percent(v.pct)})` : "—";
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
      `${milliseconds.format(summary.timing_breakdown_ms[`${phase}_med_ms`])} ${dict.drawer_median} · ${percent(total ? 100 * ms / total : 0)}`,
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
      detailTerm(info, key.replaceAll("_", " "), value === true ? dict.drawer_declared : value === false ? dict.drawer_na : value);
    }
  }
  detailTerm(info, dict.drawer_evidence, dict.audit_text[audit] || audit);
  detailTerm(info, dict.drawer_commit, m.commit_sha ?? dict.drawer_unavailable, Boolean(m.commit_sha));
  detailTerm(info, dict.drawer_hw, `${m.hardware.gpu} · ${m.hardware.cpu} · ${m.hardware.num_threads} threads · ${m.hardware.ram_gb} GB`);
  if (m.notes) detailTerm(info, dict.drawer_notes, m.notes);
  if (attestation) {
    const link = external("Maintainer reproduction ↗", attestation.reproduction_url);
    detailTerm(info, dict.drawer_signed, `${attestation.signed_on} · ${attestation.key_id}`);
    detailTerm(info, dict.drawer_hidden, attestation.hidden_tier2 ? dict.drawer_included : dict.drawer_public_only);
    if (link) compliance.append(link);
  }
  const image = external("Open contact sheet ↗", m.media_urls?.contact_sheet_url);
  const video = external("Watch failure video ↗", m.media_urls?.failure_video_url);
  if (image || video) {
    const media = add(grid, "div", "details-card");
    add(media, "h3", "", "Failure cases");
    if (image) {
      const disclosure = add(media, "details");
      add(disclosure, "summary", "", "Contact sheet preview");
      disclosure.append(image);
      disclosure.addEventListener("toggle", () => {
        if (!disclosure.open || disclosure.querySelector("img")) return;
        const preview = add(disclosure, "img", "media-image");
        preview.alt = `Failure case contact sheet for ${m.method_name}`;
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
  tt.replaceChildren();
  const head = add(tt, "div", "tt-head");
  add(head, "span", "tt-dot").style.backgroundColor = color;
  head.append(document.createTextNode(m.method_name));
  const grid = add(tt, "div", "tt-grid");
  const pair = (k, v) => { add(grid, "span", "tt-k", k); add(grid, "span", "tt-v", v); };
  pair("StrictCF", `${percent(metrics.strict_cf_success.pct)} (${metrics.strict_cf_success.count}/52)`);
  if (metrics.official_zxe) pair(`${dict.col_official} (z&x&e)`, `${percent(metrics.official_zxe.pct)} (${metrics.official_zxe.count}/52)`);
  pair(`${dict.col_fetch} (z&x)`, `${percent(metrics.official_success.pct)} (${metrics.official_success.count}/52)`);
  pair(dict.tt_wall, `${milliseconds.format(tm.total_wall_med_ms)} ms`);
  pair(dict.tt_breakdown, `${Math.round(tm.build_med_ms)} / ${Math.round(tm.ik_med_ms)} / ${Math.round(tm.plan_med_ms)} ms`);
  pair(dict.tt_col, `${percent(metrics.app_gt_mesh_col.pct)} / ${percent(metrics.ret_gt_mesh_col.pct)}`);
  add(tt, "div", "tt-foot", `${BACKEND_LABELS[backendOf(m)] || backendOf(m)} · ${m.hardware.gpu} · ${dict.tt_click}`);
  tt.hidden = false;
  const stage = tt.parentElement;
  const px = (cx / svgW) * stage.clientWidth;
  const py = (cy / svgH) * stage.clientHeight;
  const tw = tt.offsetWidth || 240;
  const th = tt.offsetHeight || 160;
  let left = px + 16;
  if (left + tw > stage.clientWidth - 8) left = px - tw - 16;
  left = Math.max(8, left);
  let top = py - th / 2;
  top = Math.max(6, Math.min(stage.clientHeight - th - 6, top));
  tt.style.left = `${left}px`;
  tt.style.top = `${top}px`;
}

function drawPlot(entries) {
  const dict = t();
  const host = $("plot");
  const legend = $("chart-legend");
  host.replaceChildren();
  legend.replaceChildren();
  hideTooltip();

  const dots = entries.filter(entry => entry.meta.verification_tier !== TIER4 && rowValue(entry, "wall") > 0 &&
      rowValue(entry, state.axis) !== null)
    .map(entry => ({
      entry,
      time: rowValue(entry, "wall"),
      pct: rowValue(entry, state.axis),
      collision: meshRate(entry) ?? 0,
      color: methodColor(entry.meta.method_name),
    }))
    .sort((a, b) => a.time - b.time || b.pct - a.pct);

  const missing = entries.filter(entry => entry.meta.verification_tier !== TIER4).length - dots.length;
  $("plot-note").textContent = dict.plot_note + (missing ? dict.plot_missing(missing) : "");

  if (!dots.length) {
    add(host, "p", "empty", dict.plot_empty);
    return;
  }

  for (const dot of dots) {
    const item = add(legend, "span");
    add(item, "i", "legend-swatch").style.backgroundColor = dot.color;
    item.append(document.createTextNode(dot.entry.meta.method_name));
  }
  const fKey = add(legend, "span", "legend-muted");
  add(fKey, "i", "line-key");
  fKey.append(document.createTextNode(dict.pareto_frontier));

  const compact = window.matchMedia("(max-width: 570px)").matches;
  const width = compact ? 360 : 1040;
  const height = compact ? 280 : 390;
  const box = {left: compact ? 44 : 68, right: width - (compact ? 22 : 34), top: 30, bottom: height - 54};

  const minT = dots[0].time;
  const maxT = dots.at(-1).time;
  let logLo, logHi;
  if (Math.abs(Math.log10(maxT) - Math.log10(minT)) < 0.05) {
    logLo = Math.log10(minT) - 0.38;
    logHi = Math.log10(maxT) + 0.42;
  } else {
    const span = Math.log10(maxT) - Math.log10(minT);
    logLo = Math.log10(minT) - Math.max(0.14, span * 0.22);
    logHi = Math.log10(maxT) + Math.max(0.22, span * 0.30);
  }
  const ALL_TICKS = [10, 20, 30, 50, 100, 150, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000, 7500, 10000, 20000, 30000, 60000];
  let xTicks = ALL_TICKS.filter(tick => Math.log10(tick) >= logLo - 0.01 && Math.log10(tick) <= logHi + 0.01);
  if (xTicks.length > (compact ? 5 : 8)) {
    const major = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 60000];
    const filtered = major.filter(tick => Math.log10(tick) >= logLo - 0.01 && Math.log10(tick) <= logHi + 0.01);
    if (filtered.length >= 2) xTicks = filtered;
  }

  let yMin = 0, yMax = 100, yStep = 25;
  if (state.scale === "zoom") {
    const minY = Math.min(...dots.map(d => d.pct));
    const maxY = Math.max(...dots.map(d => d.pct));
    const rawSpan = maxY - minY;
    yStep = rawSpan <= 20 ? 5 : rawSpan <= 55 ? 10 : 20;
    yMin = Math.max(0, Math.floor((minY - yStep * 1.4) / yStep) * yStep);
    yMax = Math.min(100, Math.ceil((maxY + yStep * 1.6) / yStep) * yStep);
    if (yMax - yMin < yStep * 4) {
      yMax = Math.min(100, yMin + yStep * 4);
      if (yMax - yMin < yStep * 4) yMin = Math.max(0, yMax - yStep * 4);
    }
  }
  const yTicks = [];
  for (let v = yMin; v <= yMax + 0.01; v += yStep) yTicks.push(Math.round(v));

  const yAxis = dict.plot_y_names[state.axis] || state.axis;
  const x = (value) => box.left + (Math.log10(value) - logLo) / (logHi - logLo) * (box.right - box.left);
  const y = (value) => box.bottom - (value - yMin) / (yMax - yMin) * (box.bottom - box.top);

  const svg = svgNode("svg", {
    viewBox: `0 0 ${width} ${height}`, role: "group",
    "aria-label": `${yAxis} vs latency`,
  });

  const defs = svgNode("defs");
  const pGrad = svgNode("linearGradient", {id: "pareto-area-grad", x1: "0", y1: "0", x2: "0", y2: "1"});
  pGrad.append(svgNode("stop", {offset: "0%", "stop-color": "#0f766e", "stop-opacity": "0.10"}));
  pGrad.append(svgNode("stop", {offset: "100%", "stop-color": "#0f766e", "stop-opacity": "0.0"}));
  defs.append(pGrad);

  const cornerGrad = svgNode("radialGradient", {id: "optimal-corner-grad", cx: "0%", cy: "0%", r: "55%"});
  cornerGrad.append(svgNode("stop", {offset: "0%", "stop-color": "#10b981", "stop-opacity": "0.09"}));
  cornerGrad.append(svgNode("stop", {offset: "100%", "stop-color": "#10b981", "stop-opacity": "0.0"}));
  defs.append(cornerGrad);

  const shadow = svgNode("filter", {id: "aa-dot-shadow", x: "-40%", y: "-40%", width: "180%", height: "180%"});
  shadow.append(svgNode("feDropShadow", {dx: "0", dy: "2", stdDeviation: "2.2", "flood-color": "#0f172a", "flood-opacity": "0.18"}));
  defs.append(shadow);
  svg.append(defs);

  svg.append(svgNode("rect", {
    x: box.left, y: box.top, width: box.right - box.left, height: box.bottom - box.top,
    fill: "url(#optimal-corner-grad)", rx: "6",
  }));

  for (const pct of yTicks) {
    const py = y(pct);
    svg.append(svgNode("line", {x1: box.left, x2: box.right, y1: py, y2: py, class: pct === yMin ? "axis-line" : "grid-h"}));
    svg.append(svgNode("text", {x: box.left - 10, y: py + 4, "text-anchor": "end", class: "tick-label"}, `${pct}%`));
  }

  for (const tick of xTicks) {
    const px = x(tick);
    if (px < box.left - 2 || px > box.right + 2) continue;
    svg.append(svgNode("line", {x1: px, x2: px, y1: box.top, y2: box.bottom, class: "grid-v"}));
    svg.append(svgNode("text", {x: px, y: box.bottom + 20, "text-anchor": "middle", class: "tick-label"}, formatTickMs(tick)));
  }

  svg.append(svgNode("line", {x1: box.left, x2: box.right, y1: box.bottom, y2: box.bottom, class: "axis-line"}));
  svg.append(svgNode("text", {x: box.left, y: 15, class: "axis-title"}, `${yAxis} (%)`));
  svg.append(svgNode("text", {
    x: (box.left + box.right) / 2, y: height - 10, "text-anchor": "middle", class: "axis-title",
  }, dict.plot_x_axis));

  svg.append(svgNode("text", {
    x: box.left + 12, y: box.top + 18, class: "better-badge",
  }, dict.plot_better));

  let best = -1;
  const frontier = dots.filter(dot => {
    if (dot.pct <= best) return false;
    best = dot.pct;
    return true;
  });
  if (frontier.length > 1) {
    const pts = frontier.map(d => `${x(d.time).toFixed(1)},${y(d.pct).toFixed(1)}`);
    const polyPts = [
      `${x(frontier[0].time).toFixed(1)},${box.bottom.toFixed(1)}`,
      ...pts,
      `${x(frontier.at(-1).time).toFixed(1)},${box.bottom.toFixed(1)}`,
    ].join(" ");
    svg.append(svgNode("polygon", {points: polyPts, fill: "url(#pareto-area-grad)"}));
    svg.append(svgNode("polyline", {points: pts.join(" "), class: "pareto-line"}));
  }

  const placed = dots.map(d => ({x1: x(d.time) - 12, y1: y(d.pct) - 12, x2: x(d.time) + 12, y2: y(d.pct) + 12}));
  for (let i = 0; i < frontier.length - 1; i++) {
    const x0 = x(frontier[i].time), y0 = y(frontier[i].pct);
    const x1 = x(frontier[i + 1].time), y1 = y(frontier[i + 1].pct);
    for (let s = 1; s <= 7; s++) {
      const ratio = s / 8;
      const sx = x0 + (x1 - x0) * ratio;
      const sy = y0 + (y1 - y0) * ratio;
      placed.push({x1: sx - 5, y1: sy - 5, x2: sx + 5, y2: sy + 5});
    }
  }
  const overlaps = (a, b) => !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
  const labelPlans = [];

  for (const dot of dots) {
    const cx = x(dot.time);
    const cy = y(dot.pct);
    const name = dot.entry.meta.method_name;
    const sub = `${percent(dot.pct)} · ${formatLatency(dot.time)}`;
    const estW = Math.max(name.length * 7.2, sub.length * 6.5) + 8;
    const estH = 30;
    const fIdx = frontier.indexOf(dot);
    const hasOutgoingFrontier = fIdx >= 0 && fIdx < frontier.length - 1;
    const candidates = hasOutgoingFrontier
      ? [
          {dx: 0, dy: -26, anchor: "middle"},
          {dx: -14, dy: -10, anchor: "end"},
          {dx: 13, dy: -24, anchor: "start"},
          {dx: 13, dy: 24, anchor: "start"},
          {dx: 0, dy: 30, anchor: "middle"},
          {dx: 13, dy: -4, anchor: "start"},
        ]
      : [
          {dx: 13, dy: -4, anchor: "start"},
          {dx: 13, dy: -22, anchor: "start"},
          {dx: 13, dy: 22, anchor: "start"},
          {dx: 0, dy: -26, anchor: "middle"},
          {dx: 0, dy: 28, anchor: "middle"},
          {dx: -13, dy: -4, anchor: "end"},
          {dx: -13, dy: -22, anchor: "end"},
          {dx: -13, dy: 22, anchor: "end"},
        ];
    let chosen = candidates[0];
    let chosenBox = null;
    for (const c of candidates) {
      const lx = cx + c.dx;
      const ly = cy + c.dy;
      const x1 = c.anchor === "start" ? lx : c.anchor === "end" ? lx - estW : lx - estW / 2;
      const rect = {x1, y1: ly - 13, x2: x1 + estW, y2: ly + estH - 13};
      const inBounds = rect.x1 >= box.left + 4 && rect.x2 <= box.right - 2 && rect.y1 >= box.top + 22 && rect.y2 <= box.bottom - 4;
      if (inBounds && !placed.some(p => overlaps(rect, p))) {
        chosen = c;
        chosenBox = rect;
        break;
      }
    }
    if (!chosenBox) {
      const lx = Math.min(box.right - estW - 4, Math.max(box.left + 6, cx + 13));
      const ly = Math.min(box.bottom - 20, Math.max(box.top + 36, cy - 4));
      chosen = {dx: lx - cx, dy: ly - cy, anchor: "start"};
      chosenBox = {x1: lx, y1: ly - 13, x2: lx + estW, y2: ly + estH - 13};
    }
    placed.push(chosenBox);
    labelPlans.push({dot, cx, cy, lx: cx + chosen.dx, ly: cy + chosen.dy, anchor: chosen.anchor, name, sub});
  }

  const labelLayer = svgNode("g");
  const dotLayer = svgNode("g");
  for (const plan of labelPlans) {
    const {dot, cx, cy, lx, ly, anchor, name, sub} = plan;
    if (Math.hypot(lx - cx, ly - cy) > 20) {
      labelLayer.append(svgNode("line", {x1: cx, y1: cy, x2: lx, y2: ly - 2, class: "leader-line"}));
    }
    labelLayer.append(svgNode("text", {x: lx, y: ly, "text-anchor": anchor, class: "dot-label"}, name));
    labelLayer.append(svgNode("text", {x: lx, y: ly + 13.5, "text-anchor": anchor, class: "dot-sublabel"}, sub));

    const group = svgNode("g", {
      class: "dot-group", tabindex: "0", role: "button",
      "aria-label": `${name} · ${percent(dot.pct)} · ${milliseconds.format(dot.time)} ms`,
    });
    const isFrontier = frontier.includes(dot);
    if (isFrontier) {
      group.append(svgNode("circle", {
        cx, cy, r: 12.5, fill: dot.color, "fill-opacity": "0.14", stroke: "none",
      }));
    }
    group.append(svgNode("circle", {
      cx, cy, r: 7.5, fill: dot.color, stroke: "#ffffff", "stroke-width": 2.4,
      filter: "url(#aa-dot-shadow)", class: "dot-node",
    }));
    const open = () => showTooltip(dot, cx, cy, width, height, dot.color);
    const inspect = () => {
      toggleDrawer(dot.entry.meta.submission_id);
      document.getElementById(`details-${dot.entry.meta.submission_id}`)?.scrollIntoView({behavior: "smooth", block: "nearest"});
    };
    group.addEventListener("pointerenter", open);
    group.addEventListener("pointerleave", hideTooltip);
    group.addEventListener("focus", open);
    group.addEventListener("blur", hideTooltip);
    group.addEventListener("click", inspect);
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        inspect();
      }
    });
    dotLayer.append(group);
  }

  svg.append(labelLayer);
  svg.append(dotLayer);
  host.append(svg);
}

function render() {
  if (!state.data) return;
  const dict = t();
  const entries = currentEntries();
  const gpus = new Set(entries.map(entry => entry.meta.hardware.gpu));
  const backends = new Set(entries.map(entry => backendOf(entry.meta)));
  $("hardware-notice").hidden = gpus.size <= 1 && backends.size <= 1;
  $("result-count").textContent = dict.result_count(entries.length);
  document.querySelectorAll("th[data-sort]").forEach(th => {
    const arrow = th.querySelector(".sort-arrow");
    if (arrow) arrow.textContent = th.dataset.sort === state.sort ? (state.direction === 1 ? "↑" : "↓") : "";
    if (th.dataset.sort === state.sort) th.setAttribute("aria-sort", state.direction === 1 ? "ascending" : "descending");
    else th.removeAttribute("aria-sort");
  });
  const rows = $("rows");
  rows.replaceChildren();
  const winners = crownWinners(state.data.entries);
  for (const entry of entries) {
    const row = renderRow(entry, winners);
    row.querySelector(".method").dataset.id = entry.meta.submission_id;
    rows.append(row);
    if (entry.meta.submission_id === state.expanded) rows.append(renderDetails(entry));
  }
  if (!entries.length) {
    const cell = add(add(rows, "tr"), "td", "empty", dict.empty_table);
    cell.colSpan = 10;
  }
  drawPlot(entries);
}

function chooseTrack(tab) {
  state.track = tab.dataset.track;
  state.expanded = null;
  for (const button of document.querySelectorAll("[data-track]")) {
    button.setAttribute("aria-selected", String(button === tab));
    button.tabIndex = button === tab ? 0 : -1;
  }
  $("rank-panel").setAttribute("aria-labelledby", tab.id);
  $("mode").value = state.modes[state.track];
  fillGpu();
  render();
}

function connectControls() {
  document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => {
    const next = btn.dataset.lang;
    if (next === state.lang) return;
    state.lang = next;
    try { localStorage.setItem("fetchbench_lang", next); } catch {}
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
  $("mode").replaceChildren(...MODES.map(mode => new Option(mode, mode)));
  $("mode").value = state.modes[state.track];
  $("mode").addEventListener("change", () => {
    state.modes[state.track] = $("mode").value;
    state.expanded = null;
    fillGpu();
    render();
  });
  $("backend").addEventListener("change", () => {
    state.expanded = null;
    fillGpu();
    render();
  });
  for (const id of ["budget", "tier", "gpu"]) $(id).addEventListener("change", render);
  $("search").addEventListener("input", render);
  document.querySelectorAll("th[data-sort]").forEach(th => th.querySelector("button").addEventListener("click", () => {
    const field = th.dataset.sort;
    state.direction = state.sort === field ? -state.direction : (field === "wall" || field.endsWith("_col") ? 1 : -1);
    state.sort = field;
    render();
  }));
  const toggles = [...document.querySelectorAll("[data-axis]")];
  for (const button of toggles) button.addEventListener("click", () => {
    state.axis = button.dataset.axis;
    for (const toggle of toggles) toggle.setAttribute("aria-pressed", String(toggle === button));
    drawPlot(currentEntries());
  });
  const scaleToggles = [...document.querySelectorAll("[data-scale]")];
  for (const button of scaleToggles) button.addEventListener("click", () => {
    state.scale = button.dataset.scale;
    for (const toggle of scaleToggles) toggle.setAttribute("aria-pressed", String(toggle === button));
    drawPlot(currentEntries());
  });
  window.matchMedia("(max-width: 570px)").addEventListener("change", () => drawPlot(currentEntries()));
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
