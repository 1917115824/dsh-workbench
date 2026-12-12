"use strict";

/**
 * 收件箱紧凑档（520–759px）：列表更密，展开仍在行内，但没有常驻底条。
 *
 * 与窄档的差别：顶栏多一个常驻「来源」按钮（直接打开来源筛选，不做 chip 横滑条）、
 * 同来源分组显示 4 条、展开正文放到 8 行；批量动作只在选择模式出现，
 * 平时把底部整条还给内容（平板横屏高度本来就紧）。
 */

var React = require("react");
var h = React.createElement;
var PS = require("../../../../lib/panel-host.cjs");
var Store = require("./store.cjs");
var P = require("./parts.cjs");

module.exports = function InboxCompact(props) {
  var m = Store.useInbox(props);
  return h(
    "div",
    { className: "wbm-root wbm-shell wbm-shell-compact", "data-wb-layout": "compact", "data-wb-view": "inbox" },
    h(PS.PanelHost, { h: h, React: React, store: m.panels },
      h("div", { className: "wbm-screen", key: "screen" }, [
        P.topBar(m, { sourceButton: true }),
        P.listFlow(m, { group: true, cap: 4, clamp: 8, selectable: true, reserveBar: m.selecting }),
        m.selecting ? P.selectionBar(m) : null,
      ])),
  );
};
