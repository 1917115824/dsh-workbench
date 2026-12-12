// 统计中档（520–759）：KPI 两列，位置分布与最近更新各占一行，顶栏只留图标按钮。
var React = require("react");
var ui = require("../../ui/ui.cjs");
var parts = require("../../stats/parts.cjs");
var shell = require("../../stats/shell.cjs");

var h = ui.h;

function MidLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store;
  var t = ctx.t;
  return h(
    "div",
    { className: "wbs-mid" },
    h(
      "div",
      { className: "wbs-topbar" },
      h("h2", null, t.title),
      h(parts.ThresholdChip, { store: store }),
      h("span", { className: "wbs-grow" }),
      h(parts.IconButton, { icon: "code-2", label: t.about, onClick: ctx.onAbout }),
      h(parts.IconButton, { icon: "refresh", label: t.refresh, onClick: ctx.onRefresh }),
    ),
    h(parts.KpiGroup, { store: store, columns: 2 }),
    h("div", { className: "wbs-cols is-one" }, h(parts.LocationsCard, { store: store, noLocationText: t.noLocations })),
    h("div", { className: "wbs-cols is-one" }, h(parts.RecentCard, { store: store })),
  );
}

function StatsMid(props) {
  shell.ensureStyles();
  return h(shell.StatsScreen, Object.assign({}, props, { variant: "mid", layout: MidLayout }));
}

module.exports = { StatsMid: StatsMid, MidLayout: MidLayout };
