"use strict";

/**
 * 统计宽档（≥900px）：桌面统计页。
 *
 * 宽档才把口径做成分段控件常驻一行（窄档一律收进底面板）；
 * KPI 四个一行、趋势占 8 列、级别与来源分列，宽度够时一屏看完。
 */

var React = require("react");
var h = React.createElement;
var ps = require("../../../lib/panel-host.cjs");
var Store = require("./stats/store.cjs");
var P = require("./stats/parts.cjs");

module.exports = function StatsWide(props) {
  var m = Store.useStats(props);
  var state = P.stateBlock(m);
  var head = h("div", { className: "wbm-stats-head", key: "head" }, [
    h("div", { className: "wbm-stats-head-text", key: "txt" }, [
      h("span", { className: "wbm-stats-title", key: "t" }, m.t.statsTitle),
      h("span", { className: "wbm-muted", key: "h" }, m.t.statsHint),
    ]),
    h("span", { className: "wbm-grow", key: "g" }),
    h("div", { className: "wbm-seg", key: "seg" }, P.RANGES.map(function (range) {
      return h("button", {
        key: range.key,
        type: "button",
        className: "wbm-seg-btn" + (m.days === range.days ? " is-on" : ""),
        "aria-pressed": m.days === range.days ? "true" : "false",
        onClick: function () { m.actions.setDays(range.days); },
      }, P.fmt(m.t.days, { n: range.days }));
    })),
    h(P.Btn, {
      key: "refresh",
      icon: "refresh",
      disabled: m.busy,
      onClick: function () { m.actions.refresh(); },
    }, m.t.retry),
  ]);

  var body = h("div", { className: "wbm-stats-flow", key: "body" }, [
    h("div", { className: "wbm-kpi-grid wbm-kpi-4", key: "kpis" }, P.kpis(m)),
    h("div", { className: "wbmx-sgrid", key: "grid" }, [
      P.trend(m, { span: 8, height: 220 }),
      P.levelCard(m, { span: 4 }),
      P.sourceCard(m, { span: 12 }),
    ]),
  ]);

  return h(
    "div",
    { className: "wbm-root wbm-shell wbm-shell-wide wbm-stats", "data-wb-layout": "wide", "data-wb-view": "stats" },
    h(ps.PanelHost, { h: h, React: React, store: m.panels },
      h("div", { className: "wbm-screen", key: "screen" }, [
        head,
        state || body,
        state ? null : h("div", { className: "wbm-note", key: "note" }, m.t.statsHint),
      ])),
  );
};
