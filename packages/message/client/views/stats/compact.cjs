"use strict";

/**
 * 统计紧凑档（520–759px）：KPI 四列一行，趋势整宽，级别与来源并排两列。
 *
 * 与窄档的差别是「一屏多看一层」：两列分布各自可读，KPI 不再占两行高度；
 * 口径入口同样在顶栏，但直接显示天数，点开仍是底面板。
 */

var PS = require("../../../../lib/panel-host.cjs");
var Store = require("./store.cjs");
var P = require("./parts.cjs");

module.exports = function StatsCompact(props) {
  var m = Store.useStats(props);
  var h = m.h;
  var state = P.stateBlock(m);
  var body = h("div", { className: "wbm-stats-flow", key: "body" }, [
    h("div", { className: "wbm-kpi-grid wbm-kpi-4", key: "kpis" }, P.kpis(m, { hint: false })),
    h("div", { className: "wbmx-sgrid", key: "grid" }, [
      P.trend(m, { span: 12, height: 160 }),
      P.levelCard(m, { span: 6 }),
      P.sourceCard(m, { span: 6 }),
    ]),
  ]);
  return h(
    "div",
    { className: "wbm-root wbm-shell wbm-shell-compact wbm-stats", "data-wb-layout": "compact", "data-wb-view": "stats" },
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
      ])),
  );
};
