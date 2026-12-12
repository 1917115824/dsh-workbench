"use strict";

/**
 * 写信中档（760–899px）：编辑器 + 投递记录双列，屏底发送条。
 * 与紧凑档的差别不只是宽度：投递记录从折叠区提升为常驻侧栏，
 * 桌面宽屏才有空间同时看「写」和「发信结果」。
 */

var CP = require("./compose-parts.cjs");

module.exports = function ComposeMid(props) {
  var c = CP.useCompose(props);
  var h = c.h;
  var R = c.React;
  var storeRef = R.useRef(null);
  if (!storeRef.current) storeRef.current = CP.createFooterStore();
  var store = storeRef.current;
  return h(
    "div",
    { className: "wbml-shell wbml-shell-compose wbml-shell-compose-mid", "data-wb-layout": "mid" },
    h("div", { className: "wbmlc-screen wbmlc-compose", "data-wb-layout": "mid" },
      h("div", { className: "wbmlc-bar", key: "bar" },
        h("strong", { className: "wbmlc-title" }, "写信")),
      h("div", { className: "wbmlc-body wbmlc-compose-body", key: "body" },
        CP.statusNotice(c),
        CP.errorNotice(c),
        h("div", { className: "wbml-compose-midgrid" },
          h("div", { className: "wbml-compose-midmain" },
            CP.draftPicker(c),
            CP.editorNode(c, { footerStore: store, hideActions: true })),
          h("aside", { className: "wbml-compose-midlog", "aria-label": "投递记录" }, CP.logNode(c, undefined, { open: true })))),
      h("div", { className: "wbmlc-foot wbmlc-sendbar", key: "foot" },
        CP.composeFooter(c, store))),
  );
};
