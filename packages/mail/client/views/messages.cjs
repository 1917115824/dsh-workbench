"use strict";

/**
 * 宽档（≥900px）：左栏 + 列表 + 详情三栏。
 *
 * 这是默认壳，不在 client.src.cjs 的视图变体里声明——其余三档各自有独立壳，
 * 缺省（没有命中任何一条变体声明）就落到这里。结构上的分支只保留「有没有选中邮件」
 * 与「是否展开阅读」两种，分别由 has-detail / is-expanded 两个类名表达，
 * 对应规则写在 styles.cjs 的 `.wbml-shell-wide` 段里，不再靠 `[data-wb-ltN]` 改列数。
 */

var P = require("./shell/parts.cjs");
var Session = require("./shell/session.cjs");

module.exports = function MessagesWide(props) {
  var m = Session.useMessages(props);
  var h = m.h;
  var layout = "wbml-layout" + (m.current ? " has-detail" : "") + (m.current && m.expanded ? " is-expanded" : "");
  return h(
    "div",
    { className: "wbml-shell wbml-shell-wide wbml-page is-split wb-fill", "data-wb-layout": "wide" },
    // 页内不再重复渲染「邮件」大标题：宿主顶栏已有视图名，这里只保留一个可访问名。
    h("h2", { className: "wbml-sr-only" }, "邮件"),
    P.notices(m),
    h(
      "div",
      { className: layout },
      P.railNode(m),
      P.listSection(m, {
        head: "full",
        toolbar: true,
        paging: true,
        rowLayout: "wide",
        paneRef: function (node) {
          m.st.pane = node;
        },
      }),
      P.detailNode(m),
    ),
  );
};
