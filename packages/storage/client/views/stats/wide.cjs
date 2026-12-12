// 统计宽档（≥900）：六个计数 KPI 三列，位置分布与最近更新两列并排；口径入口在顶栏。
var React = require("react");
var ui = require("../../ui/ui.cjs");
var parts = require("../../stats/parts.cjs");
var shell = require("../../stats/shell.cjs");

var h = ui.h;

function WideLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store;
  var t = ctx.t;
  return h(
    "div",
    { className: "wbs-wide" },
    h(
      "div",
      { className: "wbs-topbar" },
      h("h2", null, t.title),
      h(parts.ThresholdChip, { store: store }),
      h("span", { className: "wbs-grow" }),
      h(ui.Button, { icon: "code-2", onClick: ctx.onAbout }, t.about),
      h(ui.Button, { icon: "refresh", onClick: ctx.onRefresh }, t.refresh),
    ),
    h(parts.KpiGroup, { store: store, columns: 3 }),
    h(
      "div",
      { className: "wbs-cols" },
      h(parts.LocationsCard, { store: store, noLocationText: t.noLocations }),
      h(parts.RecentCard, { store: store }),
    ),
  );
}

function StatsWide(props) {
  shell.ensureStyles();
  return h(shell.StatsScreen, Object.assign({}, props, { variant: "wide", layout: WideLayout }));
}

module.exports = { StatsWide: StatsWide, WideLayout: WideLayout };
