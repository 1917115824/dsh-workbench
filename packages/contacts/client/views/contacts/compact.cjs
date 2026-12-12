"use strict";
/**
 * 紧凑档（520–759）联系人壳：列表更密（D3）且两列并排，详情仍是全屏页，
 * 字段排成两列，减少纵向滚动；分组筛选与窄档一致，收进顶栏图标触发的底面板。
 */
var React = require("react");
var h = React.createElement;
var stickyBar = require("../../../../lib/sticky-bar.cjs");
var state = require("./state.cjs");
var shell = require("./shell-common.cjs");
var parts = require("./parts.cjs");
var panels = require("./panels.cjs");

module.exports = function ContactsCompact(props) {
  var store = state.useContactsStore(React, props);
  var lang = props.lang === "en" ? "en" : "zh";
  var st = store.state;
  return h(shell.Overlays, { store: store, lang: lang },
    h("div", { className: "wbct-shell wbct-compact", "data-variant": "compact", "data-bar": st.selecting ? "true" : "false" },
      st.selecting
        ? h(shell.SelectHead, { store: store, lang: lang })
        : h(shell.TopBar, { lang: lang, title: shell.barTitle(store, lang), actions: shell.topActions(store, lang) }),
      h(shell.ListBody, {
        store: store,
        lang: lang,
        density: "D3",
        maxGroups: 2,
        className: "wbct-grid-two",
        onOpen: function (row) { panels.openDetail(store, row, lang, { twoCol: true }); },
      }),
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
