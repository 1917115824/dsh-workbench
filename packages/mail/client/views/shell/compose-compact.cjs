"use strict";

/**
 * 写信紧凑档（520–759px）：单列；顶栏不再重复「写信」，发送固定在屏底。
 * 投递记录折叠在编辑器下方，正文优先占高度。
 */

var CP = require("./compose-parts.cjs");

module.exports = function ComposeCompact(props) {
  var c = CP.useCompose(props);
  var h = c.h;
  var R = c.React;
  var storeRef = R.useRef(null);
  if (!storeRef.current) storeRef.current = CP.createFooterStore();
  var store = storeRef.current;
  return h(
    "div",
    { className: "wbml-shell wbml-shell-compose wbml-shell-compose-compact", "data-wb-layout": "compact" },
    h("div", { className: "wbmlc-screen wbmlc-compose", "data-wb-layout": "compact" },
      h("div", { className: "wbmlc-body wbmlc-compose-body", key: "body" },
        CP.statusNotice(c),
        CP.errorNotice(c),
        h("div", { className: "wbml-compose-stack" },
          CP.draftPicker(c),
          CP.editorNode(c, { footerStore: store, hideActions: true }),
          CP.logNode(c))),
      h("div", { className: "wbmlc-foot wbmlc-sendbar", key: "foot" },
        CP.composeFooter(c, store))),
  );
};
