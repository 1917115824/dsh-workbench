"use strict";
/**
 * 最窄档壳（≤519）：清单是主平面，点一项换成整屏工具页。
 * 工具页顶栏只留「返回 / 工具名 / 更多」一行，工具名下面不铺一句用途（高度就是内容）；
 * 执行按钮贴在底条上——手机上拇指够得到的地方。
 */
var React = require("react");
var h = React.createElement;
var P = require("./parts.cjs");
var tools = require("./index.cjs");

function ToolsNarrow(props) {
  var m = tools.useModel(props);
  function backTo() {
    tools.session.back();
  }
  if (m.onList) {
    return h(
      P.Root,
      { tier: "narrow", layout: "list" },
      h(P.ListScreen, { m: m, cols: 1, density: "D2" }),
    );
  }
  return h(
    P.Root,
    { tier: "narrow", layout: "tool" },
    h(P.ToolScreen, {
      m: m,
      showSub: false,
      stacked: true,
      bar: true,
      onBack: backTo,
    }),
  );
}

module.exports = { ToolsNarrow: ToolsNarrow };
