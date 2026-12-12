// 站点客户端共享底座：React 句柄、共用文案/请求助手、对话框外壳。
// 拆出来是为了让 client.src.cjs、views/modals.cjs、views/sites-body.cjs 共用同一份实现，
// 不各自再包一层 overlay / staged-dialog。
var React = require("react");
var h = React.createElement;
var icons = require("../ui/icons.cjs");
var createOverlay = require("../../../lib/overlay.cjs");
var staged = require("../../../lib/staged-dialog.cjs");
var COPY = require("../ui/copy.cjs");

var Icon = icons.Icon;
var tabIcon = icons.tabIcon;

function text(lang, key, vars) {
  var dict = COPY[lang] || COPY.zh;
  var value = dict[key] !== undefined ? dict[key] : COPY.zh[key] || key;
  if (vars) {
    Object.keys(vars).forEach(function (k) {
      value = value.split("{" + k + "}").join(String(vars[k]));
    });
  }
  return value;
}

// 站点依赖标签子插件：以宿主已安装/启用列表为准；旧宿主没有列表时返回 true，交给后端 capabilities 判断。
function hostHasAddon(id) {
  var host = typeof window !== "undefined" ? window.__WB_HOST__ : null;
  var list = host && host.addons;
  if (!Array.isArray(list)) return true;
  return list.some(function (a) { return a && a.id === id && a.enabled !== false; });
}

// 宿主桥延迟读取：模块加载时 window.__WB_HOST__ 可能还没挂上（预览页、测试桩同理）。
function hostNow() {
  return typeof window !== "undefined" ? window.__WB_HOST__ || null : null;
}

// 插槽落点：宿主没提供 Slot 时渲染空，而不是让整页在 rows.map 里抛 ReferenceError。
function Slot(props) {
  var host = hostNow();
  if (!host || typeof host.Slot !== "function") return null;
  return h(host.Slot, props);
}

function errText(e) {
  if (!e) return "未知错误";
  return String(e.message || e);
}

function callApi(api, name, args) {
  return api.call(name, args || {}).then(function (r) {
    if (!r || r.ok !== true) throw new Error((r && r.error) || "请求失败");
    return r.result;
  });
}

function pathLabel(path) {
  return (path || []).map(function (p) { return p.name; }).join(" / ");
}

function flattenTree(nodes, depth, out) {
  out = out || [];
  (nodes || []).forEach(function (node) {
    out.push({ node: node, depth: depth || 0 });
    if (node.children && node.children.length) flattenTree(node.children, (depth || 0) + 1, out);
  });
  return out;
}

// ---------------------------------------------------------------------------
// 窄屏用到的三个纯函数：表单首错定位、卡片链接收敛、移动目标判定。
// 都无副作用、只吃普通对象，放在这里是因为 sites-body.cjs 与表单外壳都要用同一份，
// 另开一个 shared/rules.cjs 得同步登记结构映射，为三个小函数不值。
// ---------------------------------------------------------------------------

/**
 * 首次校验不通过的位置：返回 { index, key, message, field }，全通过返回 null。
 * 每一步提供 `validate()`（返回错误文案，空串即通过），并给出出错的字段名——整屏面板
 * 据此把焦点送到那一格，居中弹窗忽略它。字段名允许写死字符串，也允许写成函数。
 */
function pickFirstError(steps) {
  var list = steps || [];
  for (var i = 0; i < list.length; i += 1) {
    var step = list[i];
    if (!step || typeof step.validate !== "function") continue;
    var message = String(step.validate() || "");
    if (!message) continue;
    var raw = typeof step.field === "function" ? step.field() : step.field;
    return {
      index: i,
      key: step.key || "",
      message: message,
      field: raw ? String(raw) : "",
    };
  }
  return null;
}

// 卡片里内联展示的链接：最多 5 条，多的走「查看全部」；5 是设计稿 §4.7 定的阈值
// （8 条 ≈ 360px，一张卡片就吃掉半屏）。
var CARD_LINK_LIMIT = 5;

function cardVisibleLinks(site) {
  var all = (site && site.siteLinks) || [];
  var shown = all.slice(0, CARD_LINK_LIMIT);
  return { links: shown, total: all.length, more: Math.max(0, all.length - shown.length) };
}

/**
 * 移动目标是否可用：自己、自己的祖先链（等于「当前父目录」）、自己的子树都不能当目标。
 * source 传 { id, path: 祖先 id 数组, descendants: 子树 id 数组 }，都按字符串比较。
 */
function canMoveTarget(source, target) {
  if (!source || !target) return false;
  var sid = String(source.id || "");
  var tid = String(target.id || "");
  if (!sid || !tid || sid === tid) return false;
  var ancestors = (source.path || []).map(String);
  if (ancestors.indexOf(tid) >= 0) return false;
  var descendants = (source.descendants || []).map(String);
  if (descendants.indexOf(tid) >= 0) return false;
  return true;
}

// ---------------------------------------------------------------------------
// 形态壳外壳：四个尺寸段各有一个独立壳，但「等配置中心快照 → 载入中占位」这一步
// 每个壳都一样，所以收在这里。传进来的壳自己取数、自己排布，不再由外层父组件转发 cfg。
// ---------------------------------------------------------------------------

/**
 * 给形态壳套一层配置读取。返回的函数每次调用都是新函数，满足「一条变体一个 component」
 * 的裁决要求；壳本身只认 props.cfg，不认宽度。
 */
function withConfig(shell, fallback) {
  var configClient = require("../../../lib/config-client.cjs");
  function ConfigShell(props) {
    var lang = props.lang === "en" ? "en" : "zh";
    var cfg = configClient.useConfig(props.api, "sites", fallback);
    if (!cfg.ready) {
      return h("div", { style: { padding: "48px", textAlign: "center", fontSize: "12.5px", opacity: .6 } }, lang === "en" ? "Loading…" : "载入中…");
    }
    return h(shell, Object.assign({}, props, { cfg: cfg.values }));
  }
  ConfigShell.displayName = "withConfig(" + (shell.displayName || shell.name || "shell") + ")";
  return ConfigShell;
}

// 对话框外壳（遮罩点击关闭、Esc、Tab 焦点循环、关闭后焦点归位）来自 lib/overlay.cjs。
var Modal = createOverlay({
  tag: "div",
  maskClass: "wbs-mask",
  dialogClass: "wbs-modal",
  dialogClassOf: function (props) {
    return props.small ? " small" : "";
  },
});

// 站点表单外壳：宽表单 + 步骤条都走共享实现（lib/staged-dialog.cjs、lib/stepper.cjs），
// 这里只声明三步的字段与校验，不再自己画步骤点。
var SiteFormDialog = staged.createStagedDialog({
  React: React,
  tag: "div",
  displayName: "SiteFormDialog",
  maskClass: "wbs-mask",
  dialogClass: "wbs-modal",
  header: function (p) {
    return h("div", { className: "wbs-modal-title" },
      h(Icon, { name: p.mode === "edit" ? "edit" : "plus", size: 15 }),
      p.title,
      h("button", { type: "button", className: "wbs-mini wbs-modal-x", title: p.cancelLabel, disabled: !!p.submitting, onClick: p.onClose }, h(Icon, { name: "x", size: 15 })),
    );
  },
  closeOnEscape: function (p) { return !p.submitting; },
  closeOnMask: function (p) { return !p.submitting; },
});

module.exports = {
  React: React,
  h: h,
  Icon: Icon,
  tabIcon: tabIcon,
  icons: icons,
  COPY: COPY,
  text: text,
  hostNow: hostNow,
  Slot: Slot,
  hostHasAddon: hostHasAddon,
  errText: errText,
  callApi: callApi,
  pathLabel: pathLabel,
  flattenTree: flattenTree,
  pickFirstError: pickFirstError,
  CARD_LINK_LIMIT: CARD_LINK_LIMIT,
  cardVisibleLinks: cardVisibleLinks,
  canMoveTarget: canMoveTarget,
  withConfig: withConfig,
  Modal: Modal,
  SiteFormDialog: SiteFormDialog,
};
