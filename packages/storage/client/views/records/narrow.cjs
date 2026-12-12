// 窄档（≤519）：一屏一张物品卡，右侧步进器放大到触控尺寸；搜索进整屏、筛选进底面板，
// 新增与设置放贴底条（拇指区）。这里不出现第二排 chip，也不藏任何字段。
var React = require("react");
var ui = require("../../ui/ui.cjs");
var parts = require("../../records/parts.cjs");
var shell = require("../../records/shell.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");

var h = ui.h;

function countText(store) {
  var state = store.state;
  return state.total + " " + state.t.count;
}

function NarrowLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store;
  var state = store.state;
  var t = ctx.t;
  return h(
    "div",
    { className: "wbi-narrow", style: SB.spacerStyle(12), "data-wbi-narrow": "1" },
    h(
      "div",
      { className: "wbi-topbar" },
      h(
        "div",
        { className: "wbi-topbar-title" },
        h("h2", null, t.title),
        h("span", { className: "wbi-count", "data-wbi-count": "1" }, countText(store)),
      ),
      h(parts.IconAction, { icon: "search", label: t.search, on: !!state.query, onClick: ctx.onSearch }),
      h(parts.IconAction, { icon: "sort", label: t.filter, on: !!(state.location || state.tagIds.length), onClick: ctx.onFilter }),
    ),
    h(parts.FilterSummary, { store: store }),
    h(
      "div",
      { className: "wbi-cards" },
      state.rows.map(function (row) {
        return h(parts.ItemRow, {
          key: String(row.id),
          store: store,
          row: row,
          size: "lg",
          onOpen: ctx.onDetail,
        });
      }),
    ),
    h(parts.Pager, { store: store }),
    h(SB.StickyBar, {
      h: h,
      React: React,
      maxVisible: 2,
      moreLabel: t.more,
      actions: [
        { key: "create", label: t.create, primary: true, onClick: ctx.onCreate },
        { key: "settings", label: t.settings, onClick: ctx.onAbout },
        { key: "search", label: t.search, onClick: ctx.onSearch },
        { key: "filter", label: t.filter, onClick: ctx.onFilter },
      ],
    }),
  );
}

function RecordsNarrow(props) {
  return h(shell.RecordsScreen, Object.assign({}, props, { variant: "narrow", layout: NarrowLayout }));
}

module.exports = { RecordsNarrow: RecordsNarrow, NarrowLayout: NarrowLayout };
