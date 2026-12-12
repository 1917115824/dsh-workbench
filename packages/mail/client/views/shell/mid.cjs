"use strict";

/**
 * 邮件中档（760–899px）：侧栏 + 列表 + 详情三列。
 *
 * 三列都常驻，详情不再顶掉列表；左栏保留账户/文件夹/未读，列表列只留计数，
 * 详情列自己带返回与回复底栏。
 */

var P = require("./parts.cjs");
var Session = require("./session.cjs");

module.exports = function MessagesMid(props) {
  var m = Session.useMessages(props);
  var h = m.h;
  return P.screenShell(m, h(
    "div",
    {
      className: "wbml-shell wbml-shell-mid wbml-page is-split wb-fill",
      "data-wb-layout": "mid",
    },
    h("h2", { className: "sr-only" }, "邮件"),
    P.notices(m),
    h(
      "div",
      { className: "wbml-layout wbml-layout-mid" + (m.current ? " has-detail" : "") },
      P.railNode(m),
      h(
        "div",
        { className: "wbml-mid-list" },
        P.listSection(m, {
          head: "full",
          toolbar: true,
          paging: true,
          rowLayout: "conv-compact",
          paneRef: function (node) { m.st.pane = node; },
        }),
      ),
      h(
        "div",
        { className: "wbml-mid-detail" },
        m.current
          ? P.detailScreen(m, { layout: "mid", back: false })
          : h("div", { className: "wbmlc-detail-empty" }, [
              h("strong", { key: "t" }, "选一封邮件"),
              h("span", { key: "s" }, "阅读与本封操作都在这里"),
            ]),
      ),
    ),
  ));
};
