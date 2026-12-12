"use strict";
/**
 * 中宽档（760–899）联系人壳：列表与详情并存。
 *
 * 左栏找人，右栏首屏就是动作区（拨号/复制/邮件），不再为看一个人整页跳走。
 */
var React = require("react");
var h = React.createElement;
var stickyBar = require("../../../../lib/sticky-bar.cjs");
var state = require("./state.cjs");
var shell = require("./shell-common.cjs");
var parts = require("./parts.cjs");
var panels = require("./panels.cjs");

module.exports = function ContactsMid(props) {
  var store = state.useContactsStore(React, props);
  var lang = props.lang === "en" ? "en" : "zh";
  var st = store.state;
  // 从窄档换到这一档时，详情不再以面板形式存在：先收干净旧面板栈。
  React.useEffect(function () { store.panels.closeAll(); }, []);
  return h(shell.Overlays, { store: store, lang: lang },
    h("div", { className: "wbct-shell wbct-mid-shell", "data-variant": "mid", "data-bar": st.selecting ? "true" : "false" },
      st.selecting
        ? h(shell.SelectHead, { store: store, lang: lang })
        : h(shell.TopBar, { lang: lang, title: parts.L(lang, "contactsTitle"), actions: shell.topActions(store, lang) }),
      h("div", { className: "wbct-mid" },
        h("div", { className: "wbct-pane" },
          h(shell.ListBody, {
            store: store,
            lang: lang,
            density: "D3",
            maxGroups: 1,
            onOpen: function (row) { store.openContact(row); },
          })),
        h("div", { className: "wbct-pane" },
          h(shell.DetailPane, { store: store, lang: lang }))),
      st.selecting
        ? h(stickyBar.StickyBar, {
          h: h,
          React: React,
          label: parts.L(lang, "selected", { n: store.pickedCount() }),
          actions: [
            { key: "group", label: parts.L(lang, "addToGroup"), onClick: function () { panels.openBatch(store, lang); } },
            { key: "delete", label: parts.L(lang, "deletePicked"), tone: "danger", onClick: function () { panels.openBatch(store, lang, "delete"); } },
          ],
        })
        : null));
};
