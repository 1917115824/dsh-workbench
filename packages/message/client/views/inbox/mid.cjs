"use strict";

/**
 * 收件箱中档（760–899px）：列表列 + 阅读列并存的桌面形态。
 *
 * 与 70 §9.7「两列卡、展开跨两列」的差别是有意的：本档宽度已经能放下两栏，
 * 点一条就在右列读（阅读位置稳定、展开不会把列表挤走），列表保持两行摘要；
 * 窄档那套「行内展开」在这里退成辅助手段（长按进入选择、行内仍可展开）。
 * 这一档不再 push 全屏阅读页，只有附件预览与组详情例外。
 */

var React = require("react");
var h = React.createElement;
var PS = require("../../../../lib/panel-host.cjs");
var Store = require("./store.cjs");
var P = require("./parts.cjs");

module.exports = function InboxMid(props) {
  var m = Store.useInbox(props);
  var current = null;
  for (var i = 0; i < m.records.length; i += 1) {
    if (m.records[i].id === m.midSel) current = m.records[i];
  }
  // 选中的那条被删除或翻页后不在当前页时，右列回到空态，不去改 store（渲染期不写状态）。

  var reader = current
    ? h("div", { className: "wbm-mid-read", key: "read" }, [
      h("div", { className: "wbm-mid-read-head", key: "head" }, [
        h("span", { className: "wbm-msg-title", key: "t" }, current.title),
        h(P.Btn, {
          key: "unread",
          className: "wbm-btn-quiet",
          onClick: function () { m.actions.markUnread([current.id]); },
        }, m.t.readerUnread),
        h(P.Btn, {
          key: "del",
          className: "wbm-btn-quiet wbm-btn-danger",
          onClick: function () { P.openDelete(m, [current.id]); },
        }, m.t.delete),
      ]),
      h("div", { className: "wbm-mid-read-body", key: "body" },
        h(P.ReaderPane, { m: m, rec: current })),
    ])
    : h("div", { className: "wbm-mid-empty", key: "read" }, [
      h("div", { className: "wbm-mid-empty-title", key: "t" }, m.t.readerTitle),
      h("div", { className: "wbm-empty-hint", key: "h" }, m.t.expandHint),
    ]);

  return h(
    "div",
    { className: "wbm-root wbm-shell wbm-shell-mid", "data-wb-layout": "mid", "data-wb-view": "inbox" },
    h(PS.PanelHost, { h: h, React: React, store: m.panels },
      h("div", { className: "wbm-screen", key: "screen" }, [
        P.topBar(m, { sourceButton: true }),
        h("div", { className: "wbm-mid-grid", key: "grid" }, [
          h("div", { className: "wbm-mid-col", key: "list" }, [
            P.listFlow(m, {
              group: false,
              clamp: 2,
              selectable: true,
              onRowClick: function (rec) { m.actions.selectInline(rec); },
            }),
            m.selecting ? P.selectionBar(m, { flow: "inline" }) : null,
          ]),
          reader,
        ]),
      ])),
  );
};
