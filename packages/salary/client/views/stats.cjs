"use strict";
/**
 * 工资统计页 · 宽档壳（无宽度上限）。
 *
 * 结构：完整口径工具条 + 自适应 KPI 网格 + 九段图表；宽档不读宽度，
 * 也不声明容器规则；中/窄/矮档在 stats/ 下的独立壳里。
 */
var controller = require("./stats/controller.cjs");
var sections = require("./stats/sections.cjs");
var toolbar = require("./stats/toolbar.cjs");
var frame = require("./stats/frame.cjs");
var P = require("./stats-parts.cjs");

module.exports = function StatsWide(props) {
  var h = props.h;
  var React = props.React;
  var C = require("../ui/common.cjs");
  var F = require("../ui/fields.cjs");
  var ctrl = controller.useStats(React, props);

  return frame.render(h, React, C, ctrl, {
    toolbar: toolbar.render(h, C, P, ctrl),
    body: sections.build(h, C, F, P, props, ctrl, { left: 60, kpiClass: "" }),
    shellClass: "wbsal-shell-wide",
  });
};
