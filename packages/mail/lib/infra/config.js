/**
 * 邮件插件的配置项：声明（唯一事实源）与读取。
 *
 * 配置所有权已交给宿主的统一配置中心：
 * - `configDecl()` 把下面的 GROUPS/ITEMS 映射成宿主声明，在 registerDomain 里登记；
 * - `bindHostConfig(api)` 在 setup 里接住宿主的 `api.config`（values/scheme/onChange）与
 *   `api.call`，之后读取一律走模块内缓存，宿主 onChange 时失效；
 * - 旧的 `mail_config_scheme` 表、meta 覆盖项与方案增删改查已经删除，升级时由宿主按域 id
 *   把旧表幂等搬进 `host_config_scheme`（方案指针沿用 `configScheme.<domain>.active`）。
 * 账户与密码类信息一律不进配置——凭据仍由保险箱托管。
 *
 * ITEMS 上的 `type` 是插件内部口径（bool/int/multi），只给界面渲染与兼容读回用：
 * 映射到宿主声明时 bool→switch/boolean、int→slider/number、multi→select/string。
 * 本插件的 multi 是「单选枚举、值存单个字符串」，不能映射成 multiselect 的 string[]。
 *
 * `apply` 声明生效时机：`mount` 要等视图重新挂载才生效；`background` 写完就由后台重新排期
 * （自动同步用），界面不必刷新。
 */

export const DOMAIN = "wb-addon-mail";
export const SCHEMA_VERSION = 1;

const GROUPS = [
  { id: "images", zh: "图片", en: "Images" },
  { id: "display", zh: "显示", en: "Display" },
  { id: "read", zh: "阅读", en: "Reading" },
  { id: "list", zh: "列表", en: "List" },
  { id: "autosync", zh: "自动同步", en: "Auto-sync" },
  { id: "debug", zh: "诊断", en: "Diagnostics" },
];

const ITEMS = [
  {
    id: "images.remote", condition: { dependent_config_key: "display.html", condition_value: true }, group: "images", type: "bool", surface: "ui", apply: "mount", default: true,
    zh: "默认加载远程图片", en: "Show remote images",
    hintZh: "打开即按原信显示图片；关闭后图片换成占位，每封可临时点「显示图片」。注意加载远程图片会让发件方知道你何时、从哪个 IP 读了这封信。",
    hintEn: "Images load as the sender wrote them. When off, images are blocked and you can reveal them per mail. Loading remote images tells the sender when and from which IP you read it.",
  },
  {
    id: "display.html", group: "display", type: "bool", surface: "ui", apply: "mount", default: true,
    zh: "优先原信排版", en: "Prefer HTML layout",
    hintZh: "用原文的 HTML 排版显示（沙箱内渲染，样式不外泄）；关闭后统一按纯文本显示。",
    hintEn: "Render the original HTML inside a sandbox; turn off to always show plain text.",
  },
  {
    id: "display.mailTheme", group: "display", type: "multi", surface: "ui", apply: "mount", default: "original",
    values: ["original", "app"],
    zh: "正文配色", en: "Mail colour scheme",
    hintZh: "original 表示按发件方原设计配色（浅色邮件用浅纸面、深色邮件用深色纸面）；app 表示正文跟随界面主题。单封邮件也可以在阅读区页头临时切换。",
    hintEn: "original keeps the sender's own colour scheme; app follows the app theme. Each mail can also be toggled in the reader header.",
  },
  {
    id: "read.autoSeen", group: "read", type: "bool", surface: "ui", apply: "mount", default: true,
    zh: "打开即标为已读", en: "Mark as read on open",
    hintZh: "打开一封信即回写已读；关闭后需要手动点「标为已读」。",
    hintEn: "Opening a mail marks it read; when off you mark it read manually.",
  },
  {
    id: "list.pageSize", group: "list", type: "int", surface: "ui", apply: "mount", default: 20, min: 10, max: 50,
    zh: "每次加载封数", en: "Messages per page",
    hintZh: "列表一次加载多少封，也作为每次抓取新信的封数（10–50）。",
    hintEn: "How many mails load at a time and how many are fetched per sync (10–50).",
  },
  {
    id: "autosync.enabled", group: "autosync", type: "bool", surface: "ui", apply: "background", default: true,
    zh: "自动收取新邮件", en: "Fetch new mail automatically",
    hintZh: "默认开启：邮件插件在后台按下面的方式检查收件箱，发现新信就抓取信头并提醒。保险箱锁着时不会执行——后台同步不需要、也不会保存你的密码明文。",
    hintEn: "On by default: the mail add-on checks the inbox in the background and fetches new messages. Nothing runs while the credential vault is locked; the background never caches your password.",
  },
  {
    id: "autosync.onUnlock", condition: { dependent_config_key: "autosync.enabled", condition_value: true }, group: "autosync", type: "bool", surface: "ui", apply: "background", default: true,
    zh: "解锁保险箱后立即同步", en: "Sync right after the vault unlocks",
    hintZh: "默认开启：保险箱解锁的那一刻立即同步一轮，不必等定时器。关掉后解锁不再触发同步，仍按「同步方式」收信。",
    hintEn: "On by default: one sync round starts as soon as the vault unlocks. Turn it off to rely only on the sync method above.",
  },
  {
    id: "autosync.mode", condition: { dependent_config_key: "autosync.enabled", condition_value: true }, group: "autosync", type: "multi", surface: "ui", apply: "background", default: "interval",
    values: ["interval", "idle"],
    valueLabels: {
      interval: { zh: "定时循环", en: "Interval" },
      idle: { zh: "IMAP 推送", en: "IMAP push (IDLE)" },
    },
    zh: "同步方式", en: "Sync method",
    hintZh: "定时循环：每隔一段时间连一次服务器，兼容所有邮箱；IMAP 推送：保持一条长连接让服务器主动通知，收信更快，但少数服务商不支持或会掐断连接。",
    hintEn: "Interval reconnects every few minutes and works everywhere; IMAP push keeps one long-lived connection so the server tells us immediately (a few providers do not support it).",
  },
  {
    id: "autosync.intervalSec", condition: { dependent_config_key: "autosync.enabled", condition_value: true }, group: "autosync", type: "int", surface: "ui", apply: "background", default: 300, min: 60, max: 1800,
    zh: "定时间隔（秒）", en: "Interval (seconds)",
    hintZh: "定时循环的间隔，60–1800 秒。太短会被服务商限流；IMAP 推送模式下它仍是兜底检查周期。",
    hintEn: "Seconds between checks, 60–1800. Very short intervals may be throttled; in IMAP push mode this stays as a safety net.",
  },
  {
    id: "autosync.notify", condition: { dependent_config_key: "autosync.enabled", condition_value: true }, group: "autosync", type: "bool", surface: "ui", apply: "background", default: true,
    zh: "新邮件通知（推事件给订阅方）", en: "Publish new mail events for subscribers",
    hintZh: "自动抓到的新邮件会推一条事件进宿主事件队列，订阅了该事件的消息插件会留一条提醒（同一批新信只提醒一次）。",
    hintEn: "Each batch of new mail is pushed onto the host event queue; any subscriber (e.g. the messages add-on) turns it into one notice.",
  },
  {
    id: "debug.fetch", group: "debug", type: "bool", surface: "ui", apply: "mount", default: false,
    zh: "记录正文取数细节", en: "Log body fetch details",
    hintZh: "打开后，读取正文分段时会把 section、服务器声明尺寸、实际字节数与响应 key 打到宿主日志，用于排查「正文下载失败」。默认关闭。",
    hintEn: "When on, every body segment logs its section, declared size, actual bytes and response key. Off by default.",
  },
];

/** 枚举项的中文/英文标签：界面与回执都从这里取，避免两处各写一份。 */
export function valueLabels(item, id) {
  const labels = (item && item.valueLabels) || {};
  return labels[id] || { zh: id, en: id };
}

// ── 宿主配置中心的声明映射 ────────────────────────────────────────────────

function declItem(item, order) {
  const decl = {
    key: item.id,
    name: item.zh,
    group: item.group,
    order: order,
    default: item.default,
  };
  if (item.hintZh) decl.description = item.hintZh;
  if (item.type === "bool") {
    decl.uiType = "switch";
    decl.valueType = "boolean";
  } else if (item.type === "int") {
    decl.uiType = "slider";
    decl.valueType = "number";
    decl.step = 1;
    decl.min = item.min;
    decl.max = item.max;
  } else if (item.type === "multi") {
    // 本插件的 multi 是单选枚举（值存单个字符串），映射成 select + string。
    decl.uiType = "select";
    decl.valueType = "string";
    decl.options = (item.values || []).map(function (value) {
      return { value: value, label: valueLabels(item, value).zh };
    });
  } else {
    throw new Error("配置项 " + item.id + " 的类型无法映射到宿主配置中心：" + item.type);
  }
  // 条件展示由宿主统一执行：声明里写依赖，页面不再逐处手写判断。
  if (item.condition) decl.condition = item.condition;

  return decl;
}

/**
 * 映射成宿主配置中心要求的 DomainConfigDecl（registerDomain 的 `config` 字段）。
 * GROUPS/ITEMS 是唯一事实源，这里只做形状转换，不另存一份默认值或范围。
 */
export function configDecl() {
  return {
    groups: GROUPS.map(function (group, index) {
      return { key: group.id, title: group.zh, order: index };
    }),
    items: ITEMS.map(declItem),
  };
}

// ── 宿主配置句柄与读取缓存 ────────────────────────────────────────────────

// setup 时由 bindHostConfig 注入；之后所有读取都走这里，不再直接碰数据库。
let hostConfig = null;
// 缓存的是「默认值 + 宿主覆盖值」合并后的完整值；宿主 onChange 时整份作废。
let cachedValues = null;
let unsubscribe = null;

function itemDefaults() {
  const out = {};
  for (const item of ITEMS) out[item.id] = item.default;
  return out;
}

function hostValues() {
  if (cachedValues) return cachedValues;
  const values = itemDefaults();
  let raw = null;
  try {
    raw = hostConfig ? hostConfig.values() : null;
  } catch {
    // 宿主拿不到值（例如迁移还没跑完）时按默认值继续，不让界面起不来。
    raw = null;
  }
  if (raw && typeof raw === "object") {
    for (const item of ITEMS) {
      if (Object.prototype.hasOwnProperty.call(raw, item.id)) values[item.id] = raw[item.id];
    }
  }
  cachedValues = values;
  return cachedValues;
}

function currentScheme() {
  if (!hostConfig || typeof hostConfig.scheme !== "function") return null;
  try {
    const scheme = hostConfig.scheme();
    return scheme && scheme.id ? { id: String(scheme.id), name: String(scheme.name || "") } : null;
  } catch {
    return null;
  }
}

// 配置写入后要让后台重新排期（例如把间隔从 5 分钟改成 15 分钟），
// 由装配层注册回调，配置模块本身不反向依赖自动同步。
const changeListeners = [];

export function onConfigChange(fn) {
  if (typeof fn !== "function") throw new Error("onConfigChange 需要函数");
  changeListeners.push(fn);
  return function () {
    const index = changeListeners.indexOf(fn);
    if (index >= 0) changeListeners.splice(index, 1);
  };
}

function notifyChange(changed) {
  for (const fn of changeListeners.slice()) {
    try {
      fn(changed);
    } catch {
      // 回调失败不影响配置已落盘的事实，丢弃异常即可。
    }
  }
}

/** 退订宿主变更通知并丢掉缓存；重复调用安全。 */
export function unbindHostConfig() {
  if (typeof unsubscribe === "function") {
    try {
      unsubscribe();
    } catch {
      // 退订失败不影响重新绑定。
    }
  }
  unsubscribe = null;
  hostConfig = null;
  cachedValues = null;
}

/**
 * 接住宿主统一配置中心（setup 里调用一次）。
 * 保存 `api.config` 与 `api.call`，订阅变更通知：宿主改值/重置/换方案后立刻作废缓存，
 * 再把变更广播给后台排期（auto-sync）。
 */
export function bindHostConfig(api) {
  if (!api || typeof api !== "object") throw new Error("bindHostConfig 需要 setup 注入的 api");
  unbindHostConfig();
  const handle = api.config || null;
  hostConfig = handle && typeof handle.values === "function" ? handle : null;
  if (hostConfig && typeof hostConfig.onChange === "function") {
    unsubscribe = hostConfig.onChange(function (change) {
      cachedValues = null;
      notifyChange((change && change.itemKeys) || []);
    });
  }
  return unbindHostConfig;
}

/**
 * 生效中的配置值（含默认值）。
 * 读取走宿主配置中心缓存，返回拷贝，调用方改它不会污染缓存。
 */
export function loadConfig() {
  const values = Object.assign({}, hostValues());
  const overrides = {};
  for (const item of ITEMS) {
    if (JSON.stringify(values[item.id]) !== JSON.stringify(item.default)) overrides[item.id] = values[item.id];
  }
  return {
    values: values,
    overrides: overrides,
    warnings: [],
    scheme: currentScheme(),
  };
}

export function configValues() {
  return loadConfig().values;
}

/**
 * 兼容旧的读取形状（配置视图隐藏后只剩测试与内部排查用）。
 * 旧字段 `table`/`schemes` 随 `mail_config_scheme` 一起退场，方案列表由宿主配置页负责。
 */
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
    scheme: loaded.scheme,
  };
}

function publicItem(item) {
  return {
    id: item.id,
    group: item.group,
    type: item.type,
    surface: item.surface,
    apply: item.apply,
    default: item.default,
    zh: item.zh,
    en: item.en,
    hintZh: item.hintZh,
    hintEn: item.hintEn,
    min: item.min,
    max: item.max,
    values: item.values,
    valueLabels: item.valueLabels,
  };
}
