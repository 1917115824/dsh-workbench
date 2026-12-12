/**
 * 站点插件的配置声明与兼容读取层。
 *
 * GROUPS/ITEMS 仍是配置项的唯一事实源：configDecl() 把它们翻译成宿主统一配置
 * 中心的声明，随 registerDomain 一起登记。读取走 setup 注入的 api.config
 * （首次取值后缓存，宿主推送变更时失效），默认值仍留在本文件。
 *
 * 方案表（建表、覆盖项、CRUD、同步与备份）已全部交给宿主 host_config_scheme：
 * 旧库里的 site_config_scheme 由宿主在登记声明时自动迁移，本插件不再读写它。
 * 插件不再注册 sites.config* 兼容 action：读写只走宿主 wb.configCenter*。
 */

export const DOMAIN = "sites";
export const SCHEMA_VERSION = 1;
const GROUPS = [
  { id: "ui", zh: "界面", en: "Interface" },
  { id: "list", zh: "列表", en: "List" },
  { id: "form", zh: "新建", en: "Create" },
  { id: "stats", zh: "统计", en: "Statistics" },
  { id: "data", zh: "数据", en: "Data" },
  { id: "vault", zh: "账号保险箱", en: "Account vault" },
];

const SECTIONS = [
  { value: "links", zh: "链接数量分布", en: "Link count" },
  { value: "fresh", zh: "新鲜度", en: "Freshness" },
  { value: "nodes", zh: "目录分布", en: "Directory distribution" },
  { value: "trend", zh: "新增趋势", en: "Creation trend" },
  { value: "topTags", zh: "Top 标签", en: "Top tags" },
  { value: "stale", zh: "陈旧站点", en: "Stale sites" },
  { value: "dup", zh: "重复 URL", en: "Duplicate URLs" },
  { value: "orphan", zh: "无目录站点", en: "Sites without directory" },
  { value: "emptyNodes", zh: "空目录", en: "Empty directories" },
];

const ITEMS = [
  {
    id: "list.pageSize", group: "list", type: "enum", surface: "ui", apply: "mount", default: 16,
    zh: "每页条数", en: "Page size",
    hintZh: "记录页每页显示多少个站点", hintEn: "Sites per page in Records",
    values: [
      { value: 8, zh: "8 个", en: "8" },
      { value: 16, zh: "16 个", en: "16" },
      { value: 24, zh: "24 个", en: "24" },
      { value: 32, zh: "32 个", en: "32" },
      { value: 48, zh: "48 个", en: "48" },
    ],
  },
  {
    id: "list.sortColumn", group: "list", type: "enum", surface: "ui", apply: "mount", default: "update_time",
    zh: "默认排序列", en: "Default sort column",
    hintZh: "记录页默认按哪一列排序", hintEn: "Column used for the default order",
    values: [
      { value: "update_time", zh: "更新时间", en: "Updated" },
      { value: "create_time", zh: "创建时间", en: "Created" },
      { value: "site_name", zh: "站点名称", en: "Name" },
    ],
  },
  {
    id: "list.sortOrder", group: "list", type: "enum", surface: "ui", apply: "mount", default: "desc",
    zh: "默认排序方向", en: "Default sort order",
    hintZh: "配合上一项使用", hintEn: "Used together with the column above",
    values: [
      { value: "desc", zh: "降序", en: "Descending" },
      { value: "asc", zh: "升序", en: "Ascending" },
    ],
  },
  {
    id: "form.defaultBindable", group: "form", type: "bool", surface: "ui", apply: "mount", default: true,
    zh: "新增默认可绑定", en: "Bindable by default",
    hintZh: "新建站点表单里「可绑定」的初始状态", hintEn: "Initial Bindable state in the create form",
  },
  {
    id: "form.maxLinks", group: "form", type: "int", surface: "api", apply: "api", default: 10, min: 1, max: 50,
    zh: "链接数上限", en: "Max links",
    hintZh: "一个站点最多保存多少条链接（1–50）", hintEn: "Links allowed per site (1–50)",
  },
  {
    id: "ui.confirmDelete", group: "ui", type: "bool", surface: "ui", apply: "mount", default: true,
    zh: "删除前确认", en: "Confirm before delete",
    hintZh: "关闭后删除站点不再弹确认框", hintEn: "When off, deleting a site skips the confirm dialog",
  },
  {
    id: "ui.toastDuration", group: "ui", type: "int", surface: "ui", apply: "mount", default: 2600, min: 800, max: 8000,
    zh: "提示停留时长", en: "Toast duration",
    hintZh: "操作提示的停留毫秒数（800–8000）", hintEn: "How long a toast stays, in ms (800–8000)",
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
    id: "stats.staleDays", condition: { dependent_config_key: "stats.sections", condition_value: "stale" }, group: "stats", type: "int", surface: "api", apply: "api", default: 90, min: 7, max: 3650,
    zh: "陈旧阈值（天）", en: "Stale after (days)",
    hintZh: "新鲜度分桶的最后一档阈值（7–3650）", hintEn: "Threshold for the oldest freshness bucket (7–3650)",
  },
  {
    id: "stats.duplicateLimit", condition: { dependent_config_key: "stats.sections", condition_value: "dup" }, group: "stats", type: "int", surface: "api", apply: "api", default: 5, min: 1, max: 20,
    zh: "重复 URL 组数", en: "Duplicate groups",
    hintZh: "重复 URL 清单最多列几组（1–20）", hintEn: "How many duplicate groups to list (1–20)",
  },
  {
    id: "stats.sections", group: "stats", type: "multi", surface: "ui", apply: "mount",
    default: SECTIONS.map(function (s) { return s.value; }),
    zh: "显示的区块", en: "Visible sections",
    hintZh: "统计页展示哪些区块；KPI 由下一项单独控制", hintEn: "Sections rendered on Stats; KPIs are controlled separately",
    values: SECTIONS,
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
  {
    id: "vault.idleMinutes", group: "vault", type: "int", surface: "ui", apply: "mount", default: 15, min: 1, max: 120,
    zh: "自动锁定（分钟）", en: "Auto lock (minutes)",
    hintZh: "账号保险箱解锁后，空闲多少分钟自动锁定并清空内存密钥", hintEn: "Lock the vault and wipe the in-memory key after this many idle minutes",
  },
];

function optionsOf(item) {
  return (item.values || []).map(function (o) {
    return { value: o.value, zh: o.zh, en: o.en };
  });
}

function publicItem(item) {
  const out = {
    id: item.id, group: item.group, surface: item.surface, apply: item.apply,
    type: item.type, default: item.default, zh: item.zh, en: item.en,
    hintZh: item.hintZh || "", hintEn: item.hintEn || "",
  };
  if (item.values) out.options = optionsOf(item);
  if (item.min !== undefined) out.min = item.min;
  if (item.max !== undefined) out.max = item.max;
  return out;
}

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
    const seen = [];
    for (const v of raw) {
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


/** 旧 type 映射：enum 的 valueType 由选项值的实际类型决定（数字枚举保持 number）。 */
function valueTypeOf(item) {
  if (item.type === "bool") return "boolean";
  if (item.type === "int") return "number";
  if (item.type === "multi") return "string[]";
  if (item.type === "enum") {
    const first = (item.values || [])[0];
    return first && typeof first.value === "number" ? "number" : "string";
  }
  return "string";
}

function uiTypeOf(item) {
  if (item.type === "bool") return "switch";
  if (item.type === "int") return "slider";
  if (item.type === "multi") return "multiselect";
  if (item.type === "enum") return "select";
  return item.longText ? "textarea" : "input";
}

function declOptions(item, valueType) {
  return (item.values || []).map(function (option) {
    return { value: valueType === "number" ? Number(option.value) : String(option.value), label: option.zh };
  });
}

/**
 * 把旧 GROUPS/ITEMS 翻译成宿主统一配置中心的声明（DomainConfigDecl）。
 * 这里只做结构映射，合法性由宿主在 registerDomain 时校验；保持纯函数，
 * 测试可以直接断言分组存在、默认值在可选范围内。
 */
export function configDecl() {
  return {
    groups: GROUPS.map(function (group, index) {
      return { key: group.id, title: group.zh, order: index };
    }),
    items: ITEMS.map(function (item, index) {
      const valueType = valueTypeOf(item);
      const decl = {
        key: item.id,
        name: item.zh,
        description: item.hintZh || item.hintEn || "",
        group: item.group,
        uiType: uiTypeOf(item),
        valueType: valueType,
        order: index,
        default: item.default,
      };
      if (valueType === "number") {
        if (item.min !== undefined) decl.min = item.min;
        if (item.max !== undefined) decl.max = item.max;
        decl.step = 1;
      }
      if (valueType === "string") {
        if (item.minLength !== undefined) decl.minLength = item.minLength;
        if (item.maxLength !== undefined) decl.maxLength = item.maxLength;
      }
      if (item.values) decl.options = declOptions(item, valueType);
      // 条件展示由宿主统一执行：声明里写依赖，页面不再逐处手写判断。
      if (item.condition) decl.condition = item.condition;

      return decl;
    }),
  };
}

// ---- 宿主配置句柄与生效值缓存 ----

let hostApi = null;
let hostUnsubscribe = null;
let cachedValues = null;

/**
 * 绑定宿主配置句柄：api.config 提供 values()/scheme()/onChange(cb)。
 * 变更事件只清缓存，下一次读取自然拿到新值；返回退订函数便于测试清理。
 */
export function bindHostConfig(api) {
  // 重复绑定（测试或热重载）时先退掉旧订阅，避免旧句柄继续接收通知。
  if (typeof hostUnsubscribe === "function") {
    try { hostUnsubscribe(); } catch { /* 旧订阅已失效 */ }
  }
  hostUnsubscribe = null;
  hostApi = api && api.config && typeof api.config.values === "function" ? api.config : null;
  cachedValues = null;
  if (!hostApi || typeof hostApi.onChange !== "function") return null;
  hostUnsubscribe = hostApi.onChange(function () { cachedValues = null; });
  return typeof hostUnsubscribe === "function" ? hostUnsubscribe : null;
}

function defaults() {
  const values = Object.create(null);
  for (const item of ITEMS) values[item.id] = item.default;
  return values;
}

/** 生效值：声明默认值 + 当前方案覆盖项，由宿主计算；这里只缓存一次。 */
function currentValues() {
  if (cachedValues) return cachedValues;
  const values = defaults();
  let live = null;
  if (hostApi) {
    try { live = hostApi.values(); } catch { live = null; }
  }
  if (live && typeof live === "object") Object.assign(values, live);
  cachedValues = values;
  return cachedValues;
}

/**
 * 读取配置。保留旧返回结构（values/overrides/warnings/scheme），
 * 但覆盖项与方案元数据现在归宿主，插件不再自己计算 overrides。
 */
export function loadConfig() {
  const scheme = hostApi && typeof hostApi.scheme === "function" ? hostApi.scheme() : null;
  return {
    values: Object.assign(Object.create(null), currentValues()),
    overrides: Object.create(null),
    warnings: [],
    scheme: scheme ? { id: String(scheme.id), name: String(scheme.name) } : null,
  };
}

export function configValues() {
  return loadConfig().values;
}

export function configState() {
  const loaded = loadConfig();
  return {
    domain: DOMAIN,
    schemaVersion: SCHEMA_VERSION,
    groups: GROUPS,
    items: ITEMS.map(publicItem),
    values: loaded.values,
    overrides: loaded.overrides,
    warnings: loaded.warnings,
    // 方案表归宿主，这里只保留旧字段名便于旧调用方与日志辨认。
    table: "host_config_scheme",
    scheme: loaded.scheme,
    schemes: [],
  };
}

export const CONFIG_GROUPS = GROUPS;
export const CONFIG_ITEMS = ITEMS;
