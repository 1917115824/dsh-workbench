// 统计窄档（≤519）：KPI 两列只留四个最关心的数，分布与最近各占一行；口径与刷新在底条。
var React = require("react");
var ui = require("../../ui/ui.cjs");
var parts = require("../../stats/parts.cjs");
var shell = require("../../stats/shell.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");

var h = ui.h;

function NarrowLayout(props) {
  var ctx = props.ctx;
  var store = ctx.store;
  var t = ctx.t;
  return h(
    "div",
    { className: "wbs-narrow", style: SB.spacerStyle(12) },
    h(
      "div",
      { className: "wbs-topbar" },
      h("h2", null, t.title),
      h(parts.ThresholdChip, { store: store }),
    ),
    h(parts.KpiGroup, { store: store, columns: 2, compact: true }),
    h("div", { className: "wbs-cols is-one" }, h(parts.LocationsCard, { store: store, noLocationText: t.noLocations })),
    h("div", { className: "wbs-cols is-one" }, h(parts.RecentCard, { store: store })),
    h(SB.StickyBar, {
      h: h,
      React: React,
      maxVisible: 2,
      actions: [
        { key: "about", label: t.about, primary: true, onClick: ctx.onAbout },
        { key: "refresh", label: t.refresh, onClick: ctx.onRefresh },
      ],
    }),
  );
}

function StatsNarrow(props) {
  shell.ensureStyles();
  return h(shell.StatsScreen, Object.assign({}, props, { variant: "narrow", layout: NarrowLayout }));
}

module.exports = { StatsNarrow: StatsNarrow, NarrowLayout: NarrowLayout };
