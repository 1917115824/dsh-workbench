// 中档（520–759）：两列物品卡，搜索常驻顶栏，新增与设置收成图标；数量仍在卡内。
var React = require("react");
var ui = require("../../ui/ui.cjs");
var parts = require("../../records/parts.cjs");
var shell = require("../../records/shell.cjs");

var h = ui.h;

function countText(store) {
  var state = store.state;
  return state.total + " " + state.t.count;
}

function MidLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store;
  var state = store.state;
  var t = ctx.t;
  return h(
    "div",
    { className: "wbi-mid" },
    h(
      "div",
      { className: "wbi-topbar" },
      h(
        "div",
        { className: "wbi-topbar-title" },
        h("h2", null, t.title),
        h("span", { className: "wbi-count", "data-wbi-count": "1" }, countText(store)),
      ),
      h(parts.SearchInput, { store: store }),
      h(parts.IconAction, { icon: "sort", label: t.filter, onClick: ctx.onFilter }),
      h(parts.IconAction, { icon: "plus", label: t.create, onClick: ctx.onCreate }),
    ),
    h(parts.FilterSummary, { store: store }),
    h(
      "div",
      { className: "wbi-cards is-two" },
      state.rows.map(function (row) {
        return h(parts.ItemRow, {
          key: String(row.id),
          store: store,
          row: row,
          onOpen: ctx.onDetail,
        });
      }),
    ),
    h(parts.Pager, { store: store }),
  );
}

function RecordsMid(props) {
  return h(shell.RecordsScreen, Object.assign({}, props, { variant: "mid", layout: MidLayout }));
}

module.exports = { RecordsMid: RecordsMid, MidLayout: MidLayout };
