// 宽档（≥900）：一屏能放多张物品卡，顶栏常驻搜索与新增；数量仍在卡内直接改。
// 结构只由本档决定，像素细节在 records/styles.cjs 的 `.wbi-records-wide` 里。
var React = require("react");
var ui = require("../../ui/ui.cjs");
var parts = require("../../records/parts.cjs");
var shell = require("../../records/shell.cjs");

var h = ui.h;

function countText(store) {
  var state = store.state;
  return state.total + " " + state.t.count;
}

function WideLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store;
  var state = store.state;
  var t = ctx.t;
  var selMode = !!state.selMode;
  return h(
    "div",
    { className: "wbi-wide" },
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
      h(parts.IconAction, { icon: "sort", label: t.filter, on: !!(state.query || state.location || state.tagIds.length), onClick: ctx.onFilter }),
      // 手动刷新入口：数据页不自动轮询，给一个显式的重拉按钮。
      h(parts.IconAction, { icon: "refresh", label: t.refresh, onClick: ctx.onRefresh }),
      h(parts.IconAction, {
        icon: "check",
        label: t.select,
        on: selMode,
        onClick: function () {
          if (selMode) store.exitSelect();
          else store.enterSelect();
        },
      }),
      h(parts.IconAction, { icon: "settings", label: t.settings, onClick: ctx.onAbout }),
      h(
        ui.Button,
        {
          icon: "plus",
          className: "wbi-primary",
          onClick: ctx.onCreate,
        },
        t.create,
      ),
    ),
    selMode
      ? h(parts.SelBar, { store: store })
      : h(parts.FilterSummary, { store: store }),
    h(
      "div",
      { className: "wbi-cards is-grid" },
      state.rows.map(function (row) {
        return h(parts.ItemRow, {
          key: String(row.id),
          store: store,
          row: row,
          onOpen: ctx.onDetail,
          selMode: selMode,
          selected: state.selIds.indexOf(String(row.id)) >= 0,
          onSelect: function (id) {
            store.toggleSelect(id);
          },
          onLongPress: function (id) {
            if (!selMode) store.enterSelect();
            store.toggleSelect(id);
          },
        });
      }),
    ),
    h(parts.Pager, { store: store }),
  );
}

function RecordsWide(props) {
  return h(shell.RecordsScreen, Object.assign({}, props, { variant: "wide", layout: WideLayout }));
}

module.exports = { RecordsWide: RecordsWide, WideLayout: WideLayout };
