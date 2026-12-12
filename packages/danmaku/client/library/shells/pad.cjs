"use strict";
// 760–899：仍是两栏，但左列收窄到 280、右栏预览 120，所有样式字段单列排布。
//
// 与 wide 的真差异是三处：列表密度 D2（不显示创建日期）、字段单列、预览更矮。
// 发送条仍 inline 在右栏底部——这个档位的高度够，不需要贴屏底。

var React = require("react");
var h = React.createElement;
var shell = require("../shell.cjs");

function PadLayout(ctx) {
  return h("div", { className: "wbdm-screen wbdm-pad" }, [
    h("div", { key: "head", className: "wbdm-head" }, ctx.top()),
    h("div", { key: "two", className: "wbdm-two" }, [
      h("div", { key: "left", className: "wbdm-col wbdm-col-list" }, ctx.list("D2", true)),
      h("div", { key: "right", className: "wbdm-col wbdm-col-edit" }, [
        h("div", { key: "pv", className: "wbdm-edit-pv" }, ctx.preview({ height: 120, foldable: false })),
        h("div", { key: "form", className: "wbdm-edit" }, [ctx.content(2), ctx.strip({ more: false })]),
        h("div", { key: "fields", className: "wbdm-edit-fields" }, ctx.fields(1)),
        h("div", { key: "bar", className: "wbdm-edit-bar" },
          ctx.state.selecting ? ctx.selectionBar() : ctx.send("inline")),
      ]),
    ]),
  ]);
}

function DanmakuLibraryPad(props) {
  return h(shell.LibraryScreen, Object.assign({}, props, { variant: "pad", layout: PadLayout }));
}

module.exports = DanmakuLibraryPad;
