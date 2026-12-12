"use strict";
/**
 * 窄档（≤519）联系人壳：单列人卡是唯一主平面，点人压全屏详情。
 *
 * 首屏只有「找人」这件事：姓名、首要联系方式、分组徽标，右侧拨号/复制。
 */
var React = require("react");
var h = React.createElement;
var stickyBar = require("../../../../lib/sticky-bar.cjs");
var state = require("./state.cjs");
var shell = require("./shell-common.cjs");
var parts = require("./parts.cjs");
var panels = require("./panels.cjs");

module.exports = function ContactsNarrow(props) {
  var store = state.useContactsStore(React, props);
  var lang = props.lang === "en" ? "en" : "zh";
  var st = store.state;
  var actions = shell.topActions(store, lang);
  return h(shell.Overlays, { store: store, lang: lang },
    h("div", { className: "wbct-shell wbct-narrow", "data-variant": "narrow", "data-bar": st.selecting ? "true" : "false" },
      st.selecting
        ? h(shell.SelectHead, { store: store, lang: lang })
        : h(shell.TopBar, { lang: lang, title: shell.barTitle(store, lang), actions: actions }),
      h(shell.ListBody, {
        store: store,
        lang: lang,
        density: "D2",
        maxGroups: 2,
        onOpen: function (row) { panels.openDetail(store, row, lang); },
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
