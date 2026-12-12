"use strict";
// ≤519：单列。预览折成一行折叠条（默认收起，展开 96px），样式条只留色点 + 字号 + 背景 + 更多。
//
// 这一档高度最紧：列表要留出至少两条可点的卡片，所以预览默认收起、低频字段全部进面板。
// 「编辑即预览」仍成立：展开时改样式，预览当场重画。

var React = require("react");
var h = React.createElement;
var shell = require("../shell.cjs");

function NarrowLayout(ctx) {
  var t = ctx.t;
  return h("div", { className: "wbdm-screen wbdm-narrow" }, [
    h("div", { key: "head", className: "wbdm-head" }, [
      ctx.top(t.titleShort),
      ctx.offline(),
    ]),
    h("div", { key: "pv", className: "wbdm-pv-wrap" }, ctx.preview({ height: 96, foldable: true })),
    h("div", { key: "strip", className: "wbdm-strip-wrap" }, ctx.strip()),
    h("div", { key: "body", className: "wbdm-body" }, ctx.list("D2", true)),
    h("div", { key: "bar", className: "wbdm-bar" },
      ctx.state.selecting ? ctx.selectionBar() : ctx.send("fixed")),
  ]);
}

function DanmakuLibraryNarrow(props) {
  return h(shell.LibraryScreen, Object.assign({}, props, { variant: "narrow", layout: NarrowLayout }));
}

module.exports = DanmakuLibraryNarrow;
