"use strict";

/**
 * 邮件窄档（≤519px）：单列单页 push。
 *
 * 列表与详情各占一屏，点开一行才 push 详情；多选时顶栏换成 全选 / 归档 / 删除，
 * 不再常驻一行 chips。所有结构差异都在壳里，部件与状态与宽档共用。
 */

var P = require("./parts.cjs");
var Session = require("./session.cjs");

module.exports = function MessagesNarrow(props) {
  var m = Session.useMessages(props);
  var h = m.h;
  if (m.current) return P.screenShell(m, P.detailScreen(m, { layout: "narrow" }));
  return P.screenShell(m, h(
    "div",
    { className: "wbml-shell wbml-shell-narrow", "data-wb-layout": "narrow" },
    h(
      "div",
      { className: "wbmlc-screen", "data-wb-layout": "narrow" },
      P.notices(m),
      P.narrowBar(m),
      h(
        "div",
        {
          className: "wbmlc-body",
          key: "body",
          ref: function (node) {
            m.st.listBody = node;
            m.st.pane = node;
          },
          onScroll: m.actions.rememberScroll,
        },
        m.bulk.selecting ? m.bulk.toolbar : null,
        P.listSection(m, { head: "none", rowLayout: "conv" }),
        P.paging(m),
      ),
    ),
  ));
};
