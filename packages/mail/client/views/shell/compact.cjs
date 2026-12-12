"use strict";

/**
 * 邮件紧凑档（520–759px）：列表 + 详情两列常驻。
 *
 * 进来先看到列表，右侧是「选一封」的空态；点行后详情就地填充，返回键回到空态，
 * 不再整屏替换列表。列表列保留计数与分页，详情列不重复列表头。
 */

var P = require("./parts.cjs");
var Session = require("./session.cjs");

module.exports = function MessagesCompact(props) {
  var m = Session.useMessages(props);
  var h = m.h;
  return P.screenShell(m, h(
    "div",
    { className: "wbml-shell wbml-shell-compact", "data-wb-layout": "compact" },
    h(
      "div",
      { className: "wbmlc-screen wbmlc-split", "data-wb-layout": "compact" },
      P.notices(m),
      h(
        "div",
        { className: "wbmlc-split-body" },
        h(
          "section",
          { className: "wbmlc-listcol", "aria-label": "邮件列表" },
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
            P.listSection(m, { head: "none", rowLayout: "conv-compact" }),
            P.paging(m),
          ),
        ),
        h(
          "section",
          { className: "wbmlc-detailcol", "aria-label": "邮件详情" },
          m.current
            ? P.detailScreen(m, { layout: "compact", back: false })
            : h("div", { className: "wbmlc-detail-empty" }, [
                h("strong", { key: "t" }, "选一封邮件"),
                h("span", { key: "s" }, "左侧列表点选后在这里阅读"),
              ]),
        ),
      ),
    ),
  ));
};
