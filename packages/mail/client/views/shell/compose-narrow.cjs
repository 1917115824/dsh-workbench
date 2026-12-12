"use strict";

/**
 * 写信窄档（≤519px）：整屏一件事，发送固定在屏底。
 *
 * 正文占满剩余高度（textarea 撑开而不是固定 8 行），底栏吃 safe-area；
 * 编辑器自己的按钮行不渲染，避免同一屏两套发送键。
 */

var CP = require("./compose-parts.cjs");

module.exports = function ComposeNarrow(props) {
  var c = CP.useCompose(props);
  var h = c.h;
  var R = c.React;
  var storeRef = R.useRef(null);
  if (!storeRef.current) storeRef.current = CP.createFooterStore();
  var store = storeRef.current;
  return h(
    "div",
    { className: "wbml-shell wbml-shell-compose wbml-shell-compose-narrow", "data-wb-layout": "narrow" },
    h("div", { className: "wbmlc-screen wbmlc-compose", "data-wb-layout": "narrow" },
      h("div", { className: "wbmlc-bar", key: "bar" },
        h("strong", { className: "wbmlc-title" }, "写信")),
      h("div", { className: "wbmlc-body wbmlc-compose-body", key: "body" },
        CP.errorNotice(c),
        CP.statusNotice(c),
        CP.draftPicker(c),
        CP.editorNode(c, { footerStore: store, hideActions: true })),
      h("div", { className: "wbmlc-foot wbmlc-sendbar", key: "foot" },
        CP.composeFooter(c, store))),
  );
};
