"use strict";

/**
 * 写信宽档（≥900px）：编辑器在主列，投递记录在右侧一列。
 *
 * 默认壳，不在视图变体里声明。编辑器本体在 shell/compose-parts.cjs，四条壳共用同一份；
 * 壳只决定编辑器与投递记录怎么摆、主操作在正文下方还是屏底动作条。
 */

var CP = require("./shell/compose-parts.cjs");

module.exports = function ComposeWide(props) {
  var c = CP.useCompose(props);
  var h = c.h;
  return h(
    "div",
    { className: "wbml-shell wbml-shell-compose wbml-shell-compose-wide wbml-page", "data-wb-layout": "wide" },
    h("h2", null, "写信"),
    CP.statusNotice(c),
    CP.errorNotice(c),
    h(
      "div",
      { className: "wbml-compose-layout" },
      h("div", { className: "wbml-compose-main" }, CP.draftPicker(c), CP.editorNode(c)),
      h("div", { className: "wbml-compose-side" }, CP.logNode(c)),
    ),
  );
};

module.exports.Editor = CP.Editor;
