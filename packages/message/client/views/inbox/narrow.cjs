"use strict";

/**
 * 收件箱窄档（≤519px）：一层通知流，行内展开即已读。
 *
 * 结构与 520–759 / 760–899 的差别是真实的：这里没有右列、也没有第二行工具条，
 * 顶栏只有「标题 + 未读」与两个图标入口，底条常驻「全部已读」（选择模式下换成批量动作）。
 * 从全文入口或长文/附件进入才 push 全屏阅读页，不存在「列表 → 详情」的主路径。
 */

var React = require("react");
var h = React.createElement;
var PS = require("../../../../lib/panel-host.cjs");
var Store = require("./store.cjs");
var P = require("./parts.cjs");

module.exports = function InboxNarrow(props) {
  var m = Store.useInbox(props);
  return h(
    "div",
    { className: "wbm-root wbm-shell wbm-shell-narrow", "data-wb-layout": "narrow", "data-wb-view": "inbox" },
    h(PS.PanelHost, { h: h, React: React, store: m.panels },
      h("div", { className: "wbm-screen", key: "screen" }, [
        P.topBar(m, { sourceButton: false }),
        P.listFlow(m, { group: true, cap: 3, clamp: 5, selectable: true, reserveBar: true }),
        m.selecting ? P.selectionBar(m) : P.readAllBar(m),
      ])),
  );
};
