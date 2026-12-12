"use strict";
// 配置项元数据与读取：ITEMS / GROUPS 仍是唯一事实源；「配置项的值」与「配置方案」
// 由宿主统一配置中心维护（表 host_config_scheme），本插件只在内存里缓存当前生效值。
// 插件不再建自己的 <域>_config_scheme 表，也不再读写 meta 里的覆盖项。

export const DOMAIN = "wb-addon-danmaku";
export const SCHEMA_VERSION = 1;

export const GROUPS = [
  { id: "player", zh: "播放", en: "Playback" },
  { id: "look", zh: "外观", en: "Appearance" },
  { id: "desktop", zh: "桌面", en: "Desktop" },
];

export const ITEMS = [
  {
    id: "enabled",
    group: "player",
    type: "bool",
    surface: "ui",
    apply: "runtime",
    default: true,
    zh: "启用弹幕",
    en: "Enabled",
    hintZh: "关掉后界面层和桌面层都不再出现弹幕，库里的内容保留。",
    hintEn: "Turns off both the in-app and desktop layers; the library is kept.",
  },
  {
    id: "surface",
    group: "player",
    type: "enum",
    surface: "ui",
    apply: "runtime",
    default: "dsh",
    zh: "显示位置",
    en: "Surface",
    values: [
      { value: "dsh", zh: "仅 DSH 窗口", en: "DSH window only" },
      { value: "desktop", zh: "仅桌面", en: "Desktop only" },
      { value: "both", zh: "DSH 窗口 + 桌面", en: "Both" },
      { value: "none", zh: "都不显示", en: "Nowhere" },
    ],
    hintZh: "DSH 窗口层始终跟随应用；选「桌面」或「两端」会启动独立透明窗覆盖所有屏幕，首次可能需要下载 Electron 运行时。",
    hintEn: "The DSH layer follows the app window; Desktop or Both starts a transparent always-on-top layer (may download the Electron runtime on first use).",
  },
  {
    id: "intervalMs",
    group: "player",
    type: "int",
    surface: "ui",
    apply: "runtime",
    default: 1400,
    min: 400,
    max: 10000,
    zh: "出现间隔（毫秒）",
    en: "Interval (ms)",
    hintZh: "两条弹幕之间的间隔；库越小越密。",
    hintEn: "Gap between two danmaku; a small library feels denser.",
  },
  {
    id: "order",
    group: "player",
    type: "enum",
    surface: "ui",
    apply: "runtime",
    default: "shuffle",
    zh: "轮播顺序",
    en: "Order",
    values: [
      { value: "shuffle", zh: "随机（每轮不重复）", en: "Shuffle (no repeat per round)" },
      { value: "sequence", zh: "按列表顺序", en: "List order" },
    ],
    hintZh: "随机模式用洗牌袋：一轮内每条只出现一次。",
    hintEn: "Shuffle uses a bag: each line appears once per round.",
  },
  {
    id: "speed",
    group: "look",
    type: "int",
    surface: "ui",
    apply: "runtime",
    default: 150,
    min: 40,
    max: 500,
    zh: "滚动速度（像素/秒）",
    en: "Speed (px/s)",
    hintZh: "速度恒定，长句停留更久，不会被「挤快」。",
    hintEn: "Constant speed, so longer lines take longer to cross.",
  },
  {
    id: "lanes",
    group: "look",
    type: "int",
    surface: "ui",
    apply: "runtime",
    default: 7,
    min: 1,
    max: 12,
    zh: "泳道数",
    en: "Lanes",
    hintZh: "同时最多这么多行；屏幕矮时会自动压缩行高。",
    hintEn: "How many rows can be in flight; lane height shrinks on short screens.",
  },
  {
    id: "band",
    group: "look",
    type: "enum",
    surface: "ui",
    apply: "runtime",
    default: "full",
    zh: "分布区域",
    en: "Band",
    values: [
      { value: "full", zh: "整屏", en: "Whole screen" },
      { value: "upper", zh: "上半屏", en: "Upper half" },
      { value: "lower", zh: "下半屏", en: "Lower half" },
    ],
    hintZh: "只想当氛围时用整屏；不想压住内容时用上半屏或下半屏。",
    hintEn: "Whole screen is ambient; a half band keeps content readable.",
  },
  {
    id: "fontSize",
    group: "look",
    type: "int",
    surface: "ui",
    apply: "runtime",
    default: 15,
    min: 11,
    max: 28,
    zh: "字号（像素）",
    en: "Font size (px)",
    hintZh: "配合透明度使用，桌面层会一起跟随。",
    hintEn: "Works with opacity; the desktop layer follows too.",
  },
  {
    id: "opacity",
    group: "look",
    type: "number",
    surface: "ui",
    apply: "runtime",
    default: 0.92,
    min: 0.2,
    max: 1,
    zh: "不透明度",
    en: "Opacity",
    hintZh: "0.2 很淡，1 完全不透明。",
    hintEn: "0.2 is faint, 1 is fully opaque.",
  },
  {
    id: "motion",
    group: "look",
    type: "enum",
    surface: "ui",
    apply: "runtime",
    default: "auto",
    zh: "动效",
    en: "Motion",
    values: [
      { value: "auto", zh: "跟随系统（减少动态时静止淡出）", en: "Follow system (fade when reduced motion)" },
      { value: "off", zh: "直接淡出", en: "Always fade" },
    ],
    hintZh: "系统开启「减少动态效果」时，弹幕改为原地淡入淡出。",
    hintEn: "With reduced motion, lines fade in place instead of flying.",
  },
  {
    id: "pauseOnInput",
    group: "look",
    type: "bool",
    surface: "ui",
    apply: "runtime",
    default: true,
    zh: "打字时暂停",
    en: "Pause while typing",
    hintZh: "在输入框里打字时暂停，停手 3 秒或移开焦点后自动继续；只是点一下输入框不会暂停。",
    hintEn: "Pauses while you type, resumes 3s after you stop or when focus leaves. Clicking an input alone does not pause.",
  },
  {
    id: "desktopDisplays",
    group: "desktop",
    type: "enum",
    surface: "ui",
    apply: "desktop",
    default: "all",
    zh: "覆盖屏幕",
    en: "Displays",
    values: [
      { value: "all", zh: "全部屏幕", en: "All displays" },
      { value: "primary", zh: "仅主屏", en: "Primary only" },
    ],
    hintZh: "每块屏幕开一个透明窗，均置顶、鼠标穿透。修改后自动重启桌面层。",
    hintEn: "One transparent window per display; restart applies changes.",
  },
];

const ITEM_BY_ID = new Map(ITEMS.map((item) => [item.id, item]));

// ── 宿主统一配置中心 ───────────────────────────────────────────────────────

/** 模块级宿主句柄：setup 里由 bindHostConfig 注入。 */
let hostConfig = null;
let unsubscribe = null;
/** 生效值缓存：null 表示需要重新读一次（首次读取或宿主通知变更后）。 */
let cache = null;

/**
 * 旧 ITEMS.type → 宿主 DomainConfigDecl 的 uiType / valueType。
 * 注意：小数项不能声明成 slider——宿主对 slider 一律取整（0.92 会被抹成 1），
 * 所以 number 走 input 控件 + step 0.01，由宿主按 valueType=number 校验范围。
 */
function declTypes(item) {
  if (item.type === "bool") return { uiType: "switch", valueType: "boolean" };
  if (item.type === "int") return { uiType: "slider", valueType: "number" };
  if (item.type === "number") return { uiType: "input", valueType: "number" };
  if (item.type === "enum") return { uiType: "select", valueType: "string" };
  if (item.type === "multi") return { uiType: "multiselect", valueType: "string[]" };
  if (item.type === "textarea") return { uiType: "textarea", valueType: "string" };
  return { uiType: "input", valueType: "string" };
}

/**
 * 声明给宿主统一配置中心：registerDomain({ config: configDecl() })。
 * 完全由 ITEMS / GROUPS 映射，不另立一套事实源；宿主据此渲染配置页并校验写入。
 */
export function configDecl() {
  const groups = GROUPS.map((group, index) => ({ key: group.id, title: group.zh, order: index + 1 }));
  const items = ITEMS.map((item, index) => {
    const types = declTypes(item);
    const decl = {
      key: item.id,
      name: item.zh,
      description: item.hintZh || "",
      group: item.group,
      uiType: types.uiType,
      valueType: types.valueType,
      order: index + 1,
      default: item.default,
    };
    if (typeof item.min === "number") decl.min = item.min;
    if (typeof item.max === "number") decl.max = item.max;
    if (types.valueType === "number") decl.step = types.uiType === "slider" ? 1 : 0.01;
    if (Array.isArray(item.values) && item.values.length) {
      decl.options = item.values.map((option) => ({ value: option.value, label: option.zh }));
    }
    return decl;
  });
  return { groups, items };
}

/**
 * 绑定宿主配置句柄：保存 api.config（读生效值）与 api.call（兼容 action 转调用），
 * 订阅本域变更并在通知时清缓存。onChange 可选，在缓存失效之后调用（此时读到的是新值）。
 * 返回退订函数，setup 的 dispose 里调用。
 */
export function bindHostConfig(api, onChange) {
  if (typeof unsubscribe === "function") {
    try {
      unsubscribe();
    } catch (error) {
      /* 旧订阅已失效，继续重绑 */
    }
  }
  unsubscribe = null;
  hostConfig = api && api.config && typeof api.config.values === "function" ? api.config : null;
  cache = null;
  if (hostConfig && typeof hostConfig.onChange === "function") {
    unsubscribe = hostConfig.onChange((change) => {
      cache = null;
      if (typeof onChange !== "function") return;
      try {
        onChange(change || {});
      } catch (error) {
        /* 监听方异常不能影响配置中心自己的通知循环 */
      }
    });
  }
  // 退订句柄只认本次订阅：重绑过之后旧句柄不会误杀新订阅。
  const own = unsubscribe;
  let released = false;
  return function unbind() {
    if (released) return;
    released = true;
    if (typeof own === "function") {
      try {
        own();
      } catch (error) {
        /* 已退订 */
      }
    }
    if (unsubscribe === own) unsubscribe = null;
    cache = null;
  };
}

function coerce(item, raw) {
  if (raw === undefined || raw === null) return { value: item.default, warning: "" };
  if (item.type === "bool") {
    if (typeof raw === "boolean") return { value: raw };
    const text = String(raw).toLowerCase();
    if (text === "true" || text === "1" || text === "on") return { value: true };
    if (text === "false" || text === "0" || text === "off") return { value: false };
    return { value: item.default, warning: `${item.id}: 需要布尔值` };
  }
  if (item.type === "int" || item.type === "number") {
    const num = Number(raw);
    if (!Number.isFinite(num)) return { value: item.default, warning: `${item.id}: 需要数字` };
    const min = item.min === undefined ? num : item.min;
    const max = item.max === undefined ? num : item.max;
    const bounded = Math.min(max, Math.max(min, num));
    return { value: item.type === "int" ? Math.round(bounded) : bounded };
  }
  if (item.type === "enum") {
    const allowed = (item.values || []).map((option) => option.value);
    return allowed.includes(raw) ? { value: raw } : { value: item.default, warning: `${item.id}: 取值不在选项内` };
  }
  return { value: String(raw) };
}

export function publicItem(item) {
  return {
    id: item.id,
    group: item.group,
    type: item.type,
    surface: item.surface,
    default: item.default,
    min: item.min,
    max: item.max,
    values: item.values,
    zh: item.zh,
    en: item.en,
    hintZh: item.hintZh,
    hintEn: item.hintEn,
  };
}

/** 从宿主的生效值重建缓存；坏值/未知项都退化为 warning，不抛错。 */
function readState() {
  const values = Object.create(null);
  const overrides = Object.create(null);
  const warnings = [];
  for (const item of ITEMS) values[item.id] = item.default;
  if (hostConfig) {
    let raw = null;
    try {
      raw = hostConfig.values();
    } catch (error) {
      warnings.push({ code: "config_read_failed", message: "读取宿主配置失败：" + String((error && error.message) || error) });
    }
    if (raw && typeof raw === "object") {
      for (const id of Object.keys(raw)) {
        const item = ITEM_BY_ID.get(id);
        if (!item) {
          warnings.push({ code: "config_unknown_key", id: id, message: "未知配置项已忽略：" + id });
          continue;
        }
        const got = coerce(item, raw[id]);
        if (got.warning) warnings.push({ code: "config_invalid", id: id, message: got.warning + "，已回退默认" });
        values[id] = got.value;
      }
    }
  }
  // 覆盖项按「生效值 ≠ 声明默认值」推断：宿主句柄不暴露覆盖项明细，这里只求兼容旧读法。
  for (const item of ITEMS) {
    if (JSON.stringify(values[item.id]) !== JSON.stringify(item.default)) overrides[item.id] = values[item.id];
  }
  let scheme = null;
  if (hostConfig && typeof hostConfig.scheme === "function") {
    try {
      scheme = hostConfig.scheme() || null;
    } catch (error) {
      scheme = null;
    }
  }
  return { values: values, overrides: overrides, warnings: warnings, scheme: scheme };
}

/**
 * 读取当前生效配置：声明默认值 ← 宿主当前方案的覆盖项，再附 warnings。
 * 返回结构沿用旧版 { values, overrides, warnings, scheme }，调用点不用改。
 */
export function loadConfig() {
  if (!cache) cache = readState();
  return cache;
}

export function configValues() {
  return loadConfig().values;
}

/** 配置页/诊断用的快照（兼容旧读法；宿主配置页读的是 wb.configCenterGet）。 */
export function configState() {
  const loaded = loadConfig();
  return {
    domain: DOMAIN,
    schemaVersion: SCHEMA_VERSION,
    host: Boolean(hostConfig),
    groups: GROUPS,
    items: ITEMS.map(publicItem),
    values: loaded.values,
    overrides: loaded.overrides,
    warnings: loaded.warnings,
    scheme: loaded.scheme,
  };
}
