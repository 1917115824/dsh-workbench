/**
 * 任务插件的配置项：白名单声明 + 宿主统一配置中心的读缓存。
 *
 * 配置的定义（ITEMS/GROUPS）仍是本文件里的唯一事实源，但「配置方案」的存储、
 * 校验与写入全部交给宿主：registerDomain 时用 configDecl() 声明，宿主登记到
 * host_config_scheme，并按 `configScheme.<业务域>.active` 决定本机当前方案。
 * 因此本文件不再建表、不再读写 meta 覆盖项、也不再做方案 CRUD。
 *
 * 读取路径是 `api.config.values()` 的本地缓存：首次读取时整份取回并按声明校验
 * 一次（越界/坏值回退默认并记 warning，与旧行为一致），宿主 onChange 时失效。
 * 配置读写只走宿主配置中心（wb.configCenter*）；插件不再注册 tasks.config* 兼容 action。
 */

export const DOMAIN = "tasks";
export const SCHEMA_VERSION = 1;
const GROUPS = [
  { id: "ui", zh: "界面", en: "Interface" },
  { id: "list", zh: "列表", en: "List" },
  { id: "form", zh: "新建", en: "Create" },
  { id: "stats", zh: "统计", en: "Statistics" },
  { id: "data", zh: "数据", en: "Data" },
];

const SECTIONS = [
  { value: "eventTrend", zh: "事件趋势", en: "Event trend" },
  { value: "status", zh: "状态构成", en: "Status breakdown" },
  { value: "priority", zh: "优先级分布", en: "Priority distribution" },
  { value: "difficulty", zh: "难度分布", en: "Difficulty distribution" },
  { value: "aging", zh: "逾期账龄", en: "Overdue aging" },
  { value: "overdue", zh: "逾期清单", en: "Overdue list" },
  { value: "tables", zh: "任务表排行", en: "Task tables" },
  { value: "groups", zh: "任务组排行", en: "Task groups" },
  { value: "workspaces", zh: "工作区排行", en: "Workspaces" },
  // 最近发布/完成/关闭/接取合并成一张「最近任务」卡，卡内用按钮切换，区块只保留一项。
  { value: "recent", zh: "最近任务", en: "Recent tasks" },
];

const ITEMS = [
  {
    id: "ui.bodyMode", group: "ui", type: "enum", surface: "ui", apply: "mount", default: "markdown",
    zh: "正文显示模式", en: "Body display mode",
    hintZh: "任务正文初始模式；每块可独立临时切换，默认 Markdown；储物描述仍跟随此配置", hintEn: "Initial task body mode (Markdown by default); each block can toggle independently. Storage descriptions follow this setting",
    values: [{ value: "markdown", zh: "Markdown", en: "Markdown" }, { value: "text", zh: "纯文本", en: "Plain text" }],
  },
  {
    id: "ui.defaultPreset", group: "ui", type: "enum", surface: "ui", apply: "mount", default: "",
    zh: "默认快捷筛选", en: "Default quick filter",
    hintZh: "打开记录页时自动套用的快捷查询预设；「全部」表示不套用（有会话筛选记忆时以记忆为准）",
    hintEn: "Quick filter applied when Records opens; All means none (session memory wins when present)",
    values: [
      { value: "", zh: "全部", en: "All" },
      { value: "urgent", zh: "紧急任务 P8–10", en: "Urgent (P8–10)" },
      { value: "hard", zh: "高难度 D4–5", en: "Hard (D4–5)" },
      { value: "overdue", zh: "已逾期", en: "Overdue" },
      { value: "dueToday", zh: "今日到期", en: "Due today" },
      { value: "recentDone", zh: "近 7 天完成", en: "Done in 7 days" },
      { value: "claimed", zh: "已接取", en: "Claimed" },
    ],
  },
  {
    id: "ui.expandDepth", group: "ui", type: "int", surface: "ui", apply: "mount", default: 2, min: 0, max: 9,
    zh: "默认展开层级", en: "Default tree depth",
    hintZh: "左侧任务树初始展开到第几层（0 只展开根）", hintEn: "Initial tree depth (0 = root only)",
  },
  {
    id: "list.pageSize", group: "list", type: "enum", surface: "ui", apply: "mount", default: 12,
    zh: "每页条数", en: "Page size",
    hintZh: "记录页每页显示多少条", hintEn: "Rows per page in Records",
    values: [
      { value: 6, zh: "6 条", en: "6" },
      { value: 12, zh: "12 条", en: "12" },
      { value: 24, zh: "24 条", en: "24" },
      { value: 48, zh: "48 条", en: "48" },
    ],
  },
  {
    id: "list.sort", group: "list", type: "enum", surface: "ui", apply: "mount", default: "auto",
    zh: "默认排序", en: "Default sort",
    hintZh: "auto 表示沿用记录页的默认排序", hintEn: "auto keeps the default Records order",
    values: [
      { value: "auto", zh: "自动（默认）", en: "Auto (default)" },
      { value: "priority", zh: "优先级升序", en: "Priority asc" },
      { value: "-priority", zh: "优先级降序", en: "Priority desc" },
      { value: "target", zh: "目标日期升序", en: "Target asc" },
      { value: "-target", zh: "目标日期降序", en: "Target desc" },
      { value: "publish", zh: "发布日期升序", en: "Published asc" },
      { value: "-publish", zh: "发布日期降序", en: "Published desc" },
      { value: "updated", zh: "更新时间升序", en: "Updated asc" },
      { value: "-updated", zh: "更新时间降序", en: "Updated desc" },
      { value: "created", zh: "创建时间升序", en: "Created asc" },
      { value: "-created", zh: "创建时间降序", en: "Created desc" },
    ],
  },
  {
    id: "form.defaultPriority", group: "form", type: "int", surface: "ui", apply: "mount", default: 1, min: 0, max: 10,
    zh: "默认优先级", en: "Default priority",
    hintZh: "新建任务表单里的初始优先级", hintEn: "Initial priority in the create form",
  },
  {
    id: "form.defaultDifficulty", group: "form", type: "int", surface: "ui", apply: "mount", default: 0, min: 0, max: 5,
    zh: "默认难度", en: "Default difficulty",
    hintZh: "兼容旧配置；新建任务默认未设置（0），请按实际改动填写", hintEn: "Legacy setting; new tasks start unset (0), assess the actual change",
  },
  {
    id: "form.defaultTargetOffset", group: "form", type: "int", surface: "ui", apply: "mount", default: 0, min: -365, max: 365,
    zh: "目标日期偏移", en: "Target date offset",
    hintZh: "新建表单的目标日期相对今天的天数，0 表示当天", hintEn: "Target date offset in days from today (0 = today)",
  },
  {
    id: "form.autoCreateTags", group: "form", type: "bool", surface: "api", apply: "api", default: true,
    zh: "自动创建未知标签", en: "Auto-create unknown tags",
    hintZh: "关闭后，写入任务时遇到不存在的标签名会直接报错", hintEn: "When off, unknown tag names cause an error instead of being created",
  },
  {
    id: "stats.range", group: "stats", type: "enum", surface: "ui", apply: "mount", default: "30d",
    zh: "默认时间范围", en: "Default range",
    hintZh: "打开统计页时默认选择的时间范围", hintEn: "Range selected when opening Stats",
    values: [
      { value: "7d", zh: "近 7 天", en: "7 days" },
      { value: "30d", zh: "近 30 天", en: "30 days" },
      { value: "90d", zh: "近 90 天", en: "90 days" },
      { value: "365d", zh: "近 1 年", en: "1 year" },
      { value: "all", zh: "全部", en: "All" },
    ],
  },
  {
    id: "stats.top", group: "stats", type: "int", surface: "ui", apply: "mount", default: 10, min: 5, max: 20,
    zh: "榜单条数", en: "Ranking size",
    hintZh: "排行/清单最多显示多少条（5–20）", hintEn: "Rows shown in rankings and lists (5–20)",
  },
  {
    id: "stats.weekStartsOn", group: "stats", type: "enum", surface: "api", apply: "api", default: 1,
    zh: "每周起始日", en: "Week starts on",
    hintZh: "按周分桶时，一周从哪天开始", hintEn: "First day of week when bucketing by week",
    values: [
      { value: 1, zh: "周一", en: "Monday" },
      { value: 0, zh: "周日", en: "Sunday" },
    ],
  },
  {
    id: "stats.sections", group: "stats", type: "multi", surface: "ui", apply: "mount",
    default: SECTIONS.map((s) => s.value),
    zh: "显示的区块", en: "Visible sections",
    hintZh: "统计页展示哪些区块；KPI 由下一项单独控制", hintEn: "Sections rendered on Stats; KPIs are controlled separately",
    values: SECTIONS,
    // 5.2.15 把三张最近清单卡并成一张「最近任务」：旧值里的三个 id 迁移到 recent，避免整项回退默认。
    // 5.2.21 删除与事件趋势重复的旧「新增/完成/到期趋势」卡：旧值 trend 迁到 eventTrend，
    // 否则整项会被判成非法取值并回退默认，用户失去其它区块的开关。
    aliases: { recentPublish: "recent", recentDone: "recent", recentShutdown: "recent", trend: "eventTrend" },
  },
  {
    id: "stats.recentPublishLimit", condition: { dependent_config_key: "stats.sections", condition_value: "recent" }, group: "stats", type: "int", surface: "ui", apply: "mount", default: 10, min: 1, max: 50,
    zh: "最近发布条数", en: "Recently published rows",
    hintZh: "「最近发布」区块显示多少条（1–50）", hintEn: "Rows in Recently published (1–50)",
  },
  {
    id: "stats.recentDoneLimit", condition: { dependent_config_key: "stats.sections", condition_value: "recent" }, group: "stats", type: "int", surface: "ui", apply: "mount", default: 10, min: 1, max: 50,
    zh: "最近完成条数", en: "Recently completed rows",
    hintZh: "「最近完成」区块显示多少条（1–50）", hintEn: "Rows in Recently completed (1–50)",
  },
  {
    id: "stats.recentShutdownLimit", condition: { dependent_config_key: "stats.sections", condition_value: "recent" }, group: "stats", type: "int", surface: "ui", apply: "mount", default: 10, min: 1, max: 50,
    zh: "最近关闭条数", en: "Recently closed rows",
    hintZh: "「最近关闭」区块显示多少条（1–50）", hintEn: "Rows in Recently closed (1–50)",
  },
  {
    id: "stats.recentClaimedLimit", condition: { dependent_config_key: "stats.sections", condition_value: "recent" }, group: "stats", type: "int", surface: "ui", apply: "mount", default: 10, min: 1, max: 50,
    zh: "最近接取条数", en: "Recently claimed rows",
    hintZh: "「最近接取」页签显示多少条（1–50）；只统计有真实接取时间的任务", hintEn: "Rows in Recently claimed (1–50); only tasks with a real claim time",
  },
  {
    id: "ui.confirmDelete", group: "ui", type: "bool", surface: "ui", apply: "mount", default: true,
    zh: "删除前确认", en: "Confirm before delete",
    hintZh: "删除任务或任务单元时弹出确认框", hintEn: "Ask before deleting tasks or task units",
  },
  {
    id: "stats.showKpi", group: "stats", type: "bool", surface: "ui", apply: "mount", default: true,
    zh: "显示 KPI", en: "Show KPIs",
    hintZh: "统计页顶部那排数字卡片", hintEn: "The KPI row at the top of Stats",
  },
  {
    id: "data.pageSize", group: "data", type: "enum", surface: "ui", apply: "mount", default: 50,
    zh: "数据页每页条数", en: "Data rows per page",
    hintZh: "「数据」视图默认每页显示多少行", hintEn: "Default rows per page in the Data view",
    values: [
      { value: 10, zh: "10 行", en: "10" },
      { value: 25, zh: "25 行", en: "25" },
      { value: 50, zh: "50 行", en: "50" },
      { value: 100, zh: "100 行", en: "100" },
      { value: 200, zh: "200 行", en: "200" },
    ],
  },
  {
    id: "data.showSystemColumns", group: "data", type: "bool", surface: "ui", apply: "mount", default: false,
    zh: "显示系统列", en: "Show system columns",
    hintZh: "是否显示 rev / created_at / updated_at / deleted_at", hintEn: "Show rev / created_at / updated_at / deleted_at",
  },
  {
    id: "data.includeDeleted", group: "data", type: "bool", surface: "ui", apply: "mount", default: false,
    zh: "包含已删除行", en: "Include deleted rows",
    hintZh: "默认只显示未软删的行", hintEn: "Deleted rows are hidden by default",
  },
];

/* ── 声明：旧 ITEMS/GROUPS → 宿主 DomainConfigDecl ───────────────────── */

function optionsOf(item) {
  return (item.values || []).map(function (o) {
    return { value: o.value, label: o.zh };
  });
}

/** 旧 type 映射：bool→switch、int→slider、enum→select、multi→multiselect、string→input/textarea。 */
function uiOf(item) {
  if (item.type === "bool" || item.type === "boolean") return { uiType: "switch", valueType: "boolean" };
  if (item.type === "int" || item.type === "number") return { uiType: "slider", valueType: "number" };
  if (item.type === "multi") return { uiType: "multiselect", valueType: "string[]" };
  if (item.type === "enum") {
    const values = (item.values || []).map(function (o) { return o.value; });
    const numeric = values.length > 0 && values.every(function (v) { return typeof v === "number"; });
    return { uiType: "select", valueType: numeric ? "number" : "string" };
  }
  // 纯文本一律 input；旧 ITEMS 里暂时没有长文本项，保留 textarea 的映射入口。
  return { uiType: item.multiline ? "textarea" : "input", valueType: "string" };
}

function declItem(item, index) {
  const ui = uiOf(item);
  const out = {
    key: item.id,
    name: item.zh,
    description: item.hintZh || "",
    group: item.group,
    uiType: ui.uiType,
    valueType: ui.valueType,
    order: index,
    default: item.default,
  };
  if (item.min !== undefined) out.min = item.min;
  if (item.max !== undefined) out.max = item.max;
  if (ui.uiType === "slider") out.step = 1;
  if (item.values) out.options = optionsOf(item);
  // 条件展示由宿主统一执行：声明里写依赖，页面不再逐处手写判断。
  if (item.condition) out.condition = item.condition;

  return out;
}

/** 宿主 DomainConfigDecl：registerDomain({ config: configDecl() }) 用。 */
export function configDecl() {
  return {
    groups: GROUPS.map(function (group, index) {
      return { key: group.id, title: group.zh, order: index };
    }),
    items: ITEMS.map(declItem),
  };
}

/* ── 读取：api.config 值缓存 ─────────────────────────────────────────── */

let hostConfig = null;
let unsubscribe = null;
let cachedValues = null;
let cachedWarnings = [];

/** setup 时把宿主配置句柄与 action 调用器接进来；重复绑定会先退订旧监听。 */
export function bindHostConfig(api) {
  if (!api) return;
  hostConfig = api.config && typeof api.config.values === "function" ? api.config : null;
  if (unsubscribe) {
    try { unsubscribe(); } catch (e) { /* 旧监听已失效，忽略 */ }
    unsubscribe = null;
  }
  cachedValues = null;
  cachedWarnings = [];
  if (hostConfig && typeof hostConfig.onChange === "function") {
    unsubscribe = hostConfig.onChange(function () {
      cachedValues = null;
    });
  }
}

/** 未绑定宿主的兜底（单测直接 import）：只给声明默认值，不再读任何库。 */
function defaultValues() {
  const values = Object.create(null);
  for (const item of ITEMS) values[item.id] = Array.isArray(item.default) ? item.default.slice() : item.default;
  return values;
}

function rawValues() {
  if (hostConfig) {
    try {
      const values = hostConfig.values();
      if (values && typeof values === "object") return values;
    }
    catch (e) { /* 宿主读失败就退回声明默认值，不影响任务页 */ }
  }
  return defaultValues();
}

/**
 * 首次读取时整份取回并按声明校验：宿主值越界（例如绕过配置页直接写库）也回退默认，
 * 与旧版「读取永远宽松」的口径保持一致。
 */
function computeValues() {
  const raw = rawValues();
  const values = Object.create(null);
  const warnings = [];
  for (const item of ITEMS) {
    const src = raw[item.id];
    if (src === undefined) {
      values[item.id] = Array.isArray(item.default) ? item.default.slice() : item.default;
      continue;
    }
    try {
      values[item.id] = coerceValue(item, src);
    }
    catch (e) {
      values[item.id] = Array.isArray(item.default) ? item.default.slice() : item.default;
      warnings.push({ code: "config_invalid", id: item.id, message: String((e && e.message) || e) + "，已回退默认" });
    }
  }
  return { values: values, warnings: warnings };
}

function currentValues() {
  if (!cachedValues) {
    const computed = computeValues();
    cachedValues = computed.values;
    cachedWarnings = computed.warnings;
  }
  return cachedValues;
}

function copyValues() {
  const src = currentValues();
  const out = {};
  for (const key of Object.keys(src)) out[key] = Array.isArray(src[key]) ? src[key].slice() : src[key];
  return out;
}

function currentScheme() {
  if (!hostConfig || typeof hostConfig.scheme !== "function") return null;
  const scheme = hostConfig.scheme();
  return scheme ? { id: String(scheme.id), name: String(scheme.name), updatedAt: null } : null;
}

/* ── 校验：兼容层与读缓存共用 ───────────────────────────────────────── */

/** 校验并规整一个值；失败时抛错（消息里带 id 与原因）。 */
export function coerceValue(item, raw) {
  if (!item) throw new Error("未知配置项：" + String(raw));
  const label = item.id;
  if (raw === undefined) throw new Error("配置项缺少值：" + label);
  if (item.type === "bool") {
    if (typeof raw !== "boolean") throw new Error(label + " 需要布尔值");
    return raw;
  }
  if (item.type === "int") {
    const n = Number(raw);
    if (!Number.isInteger(n)) throw new Error(label + " 需要整数");
    if (item.min !== undefined && n < item.min) throw new Error(label + " 不能小于 " + item.min);
    if (item.max !== undefined && n > item.max) throw new Error(label + " 不能大于 " + item.max);
    return n;
  }
  if (item.type === "enum") {
    const allowed = (item.values || []).map(function (o) { return o.value; });
    if (allowed.indexOf(raw) < 0) throw new Error(label + " 取值非法：" + JSON.stringify(raw));
    return raw;
  }
  if (item.type === "multi") {
    if (!Array.isArray(raw)) throw new Error(label + " 需要数组");
    const allowed = (item.values || []).map(function (o) { return o.value; });
    // aliases 把已合并/改名的旧取值迁到新值（例如 recentPublish → recent），迁移后仍按 allowed 校验。
    const src = item.aliases ? raw.map(function (v) { return String(v) in item.aliases ? item.aliases[String(v)] : v; }) : raw;
    const seen = [];
    for (const v of src) {
      if (allowed.indexOf(v) < 0) throw new Error(label + " 含非法取值：" + JSON.stringify(v));
      if (seen.indexOf(v) < 0) seen.push(v);
    }
    if (!seen.length) throw new Error(label + " 至少保留一项");
    return seen;
  }
  if (item.type === "string") {
    if (typeof raw !== "string") throw new Error(label + " 需要字符串");
    const max = item.maxLength || 200;
    if (raw.length > max) throw new Error(label + " 不能超过 " + max + " 个字符");
    return raw;
  }
  throw new Error(label + " 的类型不受支持：" + item.type);
}

/** 旧调用点的签名带 db，忽略即可：数据源已经换成宿主配置中心。 */
export function loadConfig(_db) {
  const values = copyValues();
  const overrides = Object.create(null);
  for (const item of ITEMS) {
    if (JSON.stringify(values[item.id]) !== JSON.stringify(item.default)) overrides[item.id] = values[item.id];
  }
  return { values: values, overrides: overrides, warnings: cachedWarnings.slice(), scheme: currentScheme() };
}

/** 服务端只关心值。 */
export function configValues(_db) {
  return copyValues();
}

/** 旧配置页用的状态快照；新界面走宿主配置页，这里只为旧调用点保留。 */
export function configState(_db) {
  const loaded = loadConfig();
  return {
    domain: DOMAIN,
    schemaVersion: SCHEMA_VERSION,
    groups: GROUPS,
    items: ITEMS.map(function (item) {
      return { id: item.id, group: item.group, type: item.type, default: item.default, zh: item.zh, en: item.en };
    }),
    values: loaded.values,
    overrides: loaded.overrides,
    warnings: loaded.warnings,
    scheme: loaded.scheme,
    schemes: [],
  };
}

export const CONFIG_GROUPS = GROUPS;
export const CONFIG_ITEMS = ITEMS;
