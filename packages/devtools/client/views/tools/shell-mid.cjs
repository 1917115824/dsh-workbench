"use strict";
/**
 * 中档壳（760–899）：保留桌面那套「左侧工具 rail + 右侧主区」，但 rail 收窄，
 * 并且工具页里的输入与结果改成上下堆叠（并排在 760–899 会挤成两条窄缝）。
 * 不出现清单页：工具切换直接点 rail。
 */
var React = require("react");
var h = React.createElement;
var P = require("./parts.cjs");
var tools = require("./index.cjs");

function ToolsMid(props) {
  var m = tools.useModel(props);
  return h(
    P.Root,
    { tier: "mid", layout: "rail", className: "is-mid is-rail" },
    h(P.Rail, { m: m }),
    h(P.MainArea, { m: m, stacked: true }),
  );
}

module.exports = { ToolsMid: ToolsMid };
