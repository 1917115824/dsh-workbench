"use strict";
/**
 * 工资统计页 · 手机竖屏壳（≤519）。
 *
 * 结构：一行顶栏（年份与口径进底部抽屉）+ 两列 KPI + 九段图表；
 * 首次进入只留实发/应发两条线，用户手动开关后不再自动改。
 */
var controller = require("./controller.cjs");
var sections = require("./sections.cjs");
var toolbar = require("./toolbar.cjs");
var frame = require("./frame.cjs");
var panels = require("./panels.cjs");
var P = require("../stats-parts.cjs");

module.exports = function StatsNarrow(props) {
  var h = props.h;
  var React = props.React;
  var C = require("../../ui/common.cjs");
  var F = require("../../ui/fields.cjs");
  var ctrl = controller.useStats(React, props, { narrow: true });
  var drawers = panels.createPanels(h, C, ctrl);

  return frame.render(h, React, C, ctrl, {
    toolbar: toolbar.topbar(h, C, ctrl, drawers),
    body: sections.build(h, C, F, P, props, ctrl, {
      left: 40,
      kpiClass: "wbsal-kpis-2",
      // 窄档先看钱：KPI 提到两张趋势图前面。
      leadKpi: true,
      // 窄档：六线开关横滑、构成改成单列可展开排行；九段顺序不变。
      seriesStrip: true,
      ranking: true,
    }),
    shellClass: "wbsal-shell-narrow",
  });
};
