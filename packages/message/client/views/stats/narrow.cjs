"use strict";

/**
 * 统计窄档（≤519px）：KPI 两列、趋势单列，口径入口收进顶栏图标 -> 底面板。
 *
 * 这里没有常驻工具条：`days` 只在顶栏右侧一个按钮上显示当前口径，
 * 点开底面板换 7/14/30/90。分布图排在趋势下面，一屏一件事。
 */

var PS = require("../../../../lib/panel-host.cjs");
var Store = require("./store.cjs");
var P = require("./parts.cjs");

module.exports = function StatsNarrow(props) {
  var m = Store.useStats(props);
  var h = m.h;
  var state = P.stateBlock(m);
  var body = h("div", { className: "wbm-stats-flow", key: "body" }, [
    h("div", { className: "wbm-kpi-grid wbm-kpi-2", key: "kpis" }, P.kpis(m)),
    P.trend(m),
    P.levelCard(m),
    P.sourceCard(m),
  ]);
  return h(
    "div",
    { className: "wbm-root wbm-shell wbm-shell-narrow wbm-stats", "data-wb-layout": "narrow", "data-wb-view": "stats" },
    h(PS.PanelHost, { h: h, React: m.React, store: m.panels },
      h("div", { className: "wbm-screen", key: "screen" }, [
        h("div", { className: "wbm-topbar", key: "top" }, [
          h("span", { className: "wbm-topbar-title", key: "t" }, m.t.statsTitle),
          h(P.Btn, {
            key: "range",
            icon: "clock",
            className: "wbm-btn-quiet",
            onClick: function () { P.openRange(m); },
          }, P.fmt(m.t.days, { n: m.days })),
        ]),
        state || body,
        state ? null : h("div", { className: "wbm-note", key: "note" }, m.t.statsHint),
      ])),
  );
};
