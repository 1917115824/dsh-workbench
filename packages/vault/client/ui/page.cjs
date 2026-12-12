"use strict";
var DS = require("../../../lib/dropdown-select.cjs");
/**
 * 凭据保险箱的页面骨架件：页头、工具条、卡片、指标、表格、空态与表单控件。
 *
 * 只做结构组合，样式全部来自 ui/styles.cjs 的 .wbv-* 类，颜色由主题 token 派生；
 * 命名刻意避开 Button/Skeleton/Modal，避免和共享层控件重名（pnpm test:shared-ui 会拦）。
 * 图标由调用方传入（组件形态），尺寸从 ui/icons.cjs 的档位表取（SIZES.card / inline / empty），
 * 页面里不写死像素，这样图标档位只有一处定义。
 */
var Icons = require("./icons.cjs");

/**
 * 窄档判定：只看宿主解析出的变体 id，不碰宽度。
 *
 * 宽高阈值只写在 `client.src.cjs` 的 `views[].display` 声明里（与样式里的
 * `[data-wb-lt900]` 同档），由宿主 `resolveVariant` 裁决后下发 `props.variant`。
 * 视图读不到 display、或首帧还没量到宽度时宿主给的是默认变体，这里按宽档处理——
 * 缺事实时不能把「不知道」当成手机（那会把桌面两栏压成一栏）。
 */
function isCompactVariant(variant) {
  return variant === "compact";
}

/**
 * 页头：标题可选，因为视图标签（tab）已经写着页面名，页头再重复一遍就是噪音。
 * 该页需要说明「现在是什么状态」时传 sub（一句话），需要计数时传 count，需要状态标记时传 pill。
 * 四样都没有、也没有操作时返回 null，不留一条空白页头。
 */
function PageHead(props) {
  var h = props.h;
  var hasTitleRow = !!(props.title || props.count || props.pill);
  var main =
    hasTitleRow || props.sub
      ? h(
          "div",
          { className: "wbv-head-main" },
          hasTitleRow
            ? h(
                "div",
                { className: "wbv-title-row" },
                props.title ? h("h2", { className: "wbv-title" }, props.title) : null,
                props.count ? h("span", { className: "wbv-count" }, props.count) : null,
                props.pill || null,
              )
            : null,
          props.sub ? h("p", { className: "wbv-sub" }, props.sub) : null,
        )
      : null;
  var actions = props.actions ? h("div", { className: "wbv-head-actions" }, props.actions) : null;
  if (!main && !actions) return null;
  return h("div", { className: "wbv-head" }, main, actions);
}

function Toolbar(props) {
  var h = props.h;
  return h("div", { className: "wbv-toolbar" }, props.children);
}

/** 卡片：icon 是卡片主题的图标组件（如 h3 前的语义图标），跟标题一起成组。 */
function Card(props) {
  var h = props.h;
  var Icon = props.icon;
  return h(
    "section",
    { className: "wbv-card" + (props.className ? " " + props.className : "") },
    props.title || props.actions
      ? h(
          "div",
          { className: "wbv-card-head" },
          props.title
            ? h(
                "h3",
                { className: "wbv-card-title" },
                Icon ? [h(Icon, { size: Icons.SIZES.card, "aria-hidden": true, focusable: false }), props.title] : props.title,
              )
            : h("span", null),
          props.actions ? h("div", { className: "wbv-card-actions" }, props.actions) : null,
        )
      : null,
    props.children,
  );
}

function Stat(props) {
  var h = props.h;
  var Icon = props.icon;
  return h(
    "div",
    { className: "wbv-stat" },
    h(
      "div",
      { className: "wbv-stat-label" },
      Icon ? [h(Icon, { size: Icons.SIZES.inline, "aria-hidden": true, focusable: false }), props.label] : props.label,
    ),
    h("div", { className: "wbv-stat-value" }, props.value),
    props.hint ? h("div", { className: "wbv-stat-hint" }, props.hint) : null,
  );
}

function EmptyState(props) {
  var h = props.h;
  var Icon = props.icon;
  return h(
    "div",
    { className: "wbv-empty-card" },
    Icon ? h("span", { className: "wbv-empty-icon" }, h(Icon, { size: Icons.SIZES.empty, strokeWidth: 1.6, "aria-hidden": true, focusable: false })) : null,
    props.title ? h("div", { className: "wbv-empty-title" }, props.title) : null,
    props.hint ? h("div", { className: "wbv-muted" }, props.hint) : null,
    props.children ? h("div", { className: "wbv-empty-actions" }, props.children) : null,
  );
}

/**
 * 表格：表头固定、行悬停高亮、空数据时在表格内显示提示，避免整页跳动。
 * columns: [{ key, label, align?, width? }]；renderRow(row, index) 返回一个 <tr>。
 */
function DataTable(props) {
  var h = props.h;
  var cols = props.columns || [];
  var rows = props.rows || [];
  return h(
    "div",
    { className: "wbv-table-wrap", role: "region", "aria-label": props.label || "数据表", tabIndex: 0 },
    h(
      "table",
      { className: "wbv-table" },
      h(
        "thead",
        null,
        h(
          "tr",
          null,
          cols.map(function (c) {
            return h(
              "th",
              {
                key: c.key,
                scope: "col",
                className: [c.align === "right" ? "wbv-right" : "", c.className || ""].filter(Boolean).join(" ") || undefined,
                style: c.width ? { width: c.width } : null,
              },
              c.label,
            );
          }),
        ),
      ),
      h(
        "tbody",
        null,
        rows.length
          ? rows.map(function (row, i) {
              return props.renderRow(row, i);
            })
          : h("tr", null, h("td", { className: "wbv-table-empty", colSpan: cols.length || 1 }, props.empty || "暂无数据")),
      ),
    ),
  );
}

// 表单控件：统一挂 .wbv-input/.wbv-select/.wbv-textarea，占位符与焦点环由样式表统一。
function control(tag) {
  return function Control(props) {
    var h = props.h;
    var rest = {};
    for (var k in props) {
      if (k !== "h" && k !== "className") rest[k] = props[k];
    }
    rest.className = ("wbv-" + tag + " " + (props.className || "")).trim();
    return h(tag, rest);
  };
}


/**
 * 窄档卡片行：名称 / badge / 备注 / meta / 动作。列表页（凭据、凭据集、凭据集组）共用一份，
 * 三个页面各自只传数据与动作，不再各写一套卡片 DOM。
 */
function CardRow(props) {
  var h = props.h;
  return h("div", { className: "wbv-card-row" + (props.className ? " " + props.className : ""), "data-row-id": props.rowId },
    h("div", { className: "wbv-card-row-top" },
      h("div", { className: "wbv-card-row-main" },
        h("div", { className: "wbv-card-row-title" }, props.title),
        props.badges ? h("div", { className: "wbv-card-row-badges" }, props.badges) : null),
      props.actions && props.actions.length ? h("div", { className: "wbv-card-row-actions" }, props.actions) : null),
    props.note ? h("div", { className: "wbv-card-row-note" }, props.note) : null,
    props.meta ? h("div", { className: "wbv-card-row-meta" }, props.meta) : null,
    props.children);
}

/**
 * 卡片行里的图标动作：视觉只有图标，可读名称放 aria-label 与视觉隐藏文本（读屏与单测都靠它）。
 * 命中区由 .wbv-icon-btn 在窄档/粗指针下放大到 40px。
 */
function IconAction(props) {
  var h = props.h;
  var Icon = props.Icon;
  var label = props.label;
  return h("button", {
    type: "button",
    className: "wbv-icon-btn" + (props.kind ? " " + props.kind : ""),
    title: label,
    "aria-label": label,
    disabled: props.disabled,
    onClick: props.onClick,
  },
    Icon ? h(Icon, { size: Icons.SIZES.inline, "aria-hidden": "true" }) : null,
    h("span", { className: "wbv-sr-only" }, props.text || label));
}

module.exports = {
  CardRow: CardRow,
  IconAction: IconAction,
  isCompactVariant: isCompactVariant,
  PageHead: PageHead,
  Toolbar: Toolbar,
  Card: Card,
  Stat: Stat,
  EmptyState: EmptyState,
  DataTable: DataTable,
  Input: control("input"),
  // 下拉一律走共享控件；这里保留「h 由调用方传入」的既有签名，只把弹层换成主题内绘制。
  Select: function VaultSelect(props) {
    var h = props.h;
    var rest = {};
    for (var k in props) if (k !== "h" && k !== "className") rest[k] = props[k];
    rest.className = "wbdd-trigger wbv-select" + (props.className ? " " + props.className : "");
    return h(DS.Select, rest);
  },
  Textarea: control("textarea"),
};
