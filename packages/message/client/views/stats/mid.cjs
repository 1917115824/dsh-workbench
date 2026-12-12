"use strict";

/**
 * 统计中档（760–899px）：KPI 一行、趋势与级别同排、来源整宽。
 *
 * 与紧凑档的差别在信息密度：KPI 恢复 hint、趋势图更高、级别条与趋势并排后
 * 「最近变化」和「哪一级最多」可以同屏对照；口径仍走顶栏 + 底面板，
 * 不因为宽了一点就退回常驻分段控件。
 */

var PS = require("../../../../lib/panel-host.cjs");
var Store = require("./store.cjs");
var P = require("./parts.cjs");

module.exports = function StatsMid(props) {
  var m = Store.useStats(props);
  var h = m.h;
  var state = P.stateBlock(m);
  var body = h("div", { className: "wbm-stats-flow", key: "body" }, [
    h("div", { className: "wbm-kpi-grid wbm-kpi-4", key: "kpis" }, P.kpis(m)),
    h("div", { className: "wbmx-sgrid", key: "grid" }, [
      P.trend(m, { span: 8, height: 200 }),
      P.levelCard(m, { span: 4 }),
      P.sourceCard(m, { span: 12 }),
    ]),
  ]);
  return h(
    "div",
    { className: "wbm-root wbm-shell wbm-shell-mid wbm-stats", "data-wb-layout": "mid", "data-wb-view": "stats" },
    h(PS.PanelHost, { h: h, React: m.React, store: m.panels },
      h("div", { className: "wbm-screen", key: "screen" }, [
        h("div", { className: "wbm-topbar", key: "top" }, [
          h("span", { className: "wbm-topbar-title", key: "t" }, m.t.statsTitle),
          h("span", { className: "wbm-topbar-sub", key: "s" }, m.t.statsHint),
          h("span", { className: "wbm-grow", key: "g" }),
          h(P.Btn, {
            key: "range",
            icon: "clock",
            className: "wbm-btn-quiet",
            onClick: function () { P.openRange(m); },
          }, P.fmt(m.t.days, { n: m.days })),
          h(P.Btn, {
            key: "refresh",
            icon: "refresh",
            className: "wbm-btn-quiet",
            disabled: m.busy,
            onClick: function () { m.actions.refresh(); },
          }, m.t.retry),
        ]),
        state || body,
      ])),
  );
};
