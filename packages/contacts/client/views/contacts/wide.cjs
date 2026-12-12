"use strict";
/**
 * 宽档（≥900）联系人壳：分组轨 + 紧凑表 + 详情三栏。
 *
 * 表格只在这一档出现（窄档一律卡片）；行内保留拨号/复制，点行在右栏看动作区。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var icons = require("../../ui/icons.cjs");
var stickyBar = require("../../../../lib/sticky-bar.cjs");
var state = require("./state.cjs");
var shell = require("./shell-common.cjs");
var parts = require("./parts.cjs");
var panels = require("./panels.cjs");

var Icon = icons.Icon;

function Table(props) {
  var store = props.store;
  var lang = props.lang;
  var st = store.state;
  var rows = store.visibleRows();
  if (st.loading && !st.rows.length) {
    return h(shell.ListBody, { store: store, lang: lang, density: "D3", maxGroups: 1, onOpen: function () {} });
  }
  if (!rows.length) {
    return h(shell.ListBody, {
      store: store,
      lang: lang,
      density: "D3",
      maxGroups: 1,
      onOpen: function (row) { store.openContact(row); },
    });
  }
  return h("div", { className: "wbct-tablewrap" },
    h("table", { className: "wbct-table" },
      h("thead", null, h("tr", null,
        st.selecting ? h("th", { scope: "col" }, "") : null,
        h("th", { scope: "col" }, parts.L(lang, "name")),
        h("th", { scope: "col" }, parts.L(lang, "fields")),
        h("th", { scope: "col" }, parts.L(lang, "groupsLabel")),
        h("th", { scope: "col" }, parts.L(lang, "info")),
        h("th", { scope: "col" }, ""))),
      h("tbody", null, rows.map(function (row) {
        var phone = parts.primaryPhone(row);
        var email = parts.primaryEmail(row);
        return h("tr", {
          key: row.id,
          "data-active": st.activeId === row.id ? "true" : "false",
          onClick: function () { if (st.selecting) store.togglePick(row.id); else store.openContact(row); },
        },
          st.selecting ? h("td", null, h("button", {
            type: "button",
            className: "wbct-picked",
            "data-on": st.picked[row.id] ? "true" : "false",
            "aria-label": parts.L(lang, "select") + " " + (row.name || ""),
            onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); store.togglePick(row.id); },
          }, h(Icon, { name: "check", size: 12 }))) : null,
          h("td", null, h("div", { className: "wbct-namecell" }, h("b", null, row.name || parts.L(lang, "noName")))),
          h("td", null, phone ? phone.value : (email ? email.value : "—")),
          h("td", null, parts.groupNames(row).join("、") || "—"),
          h("td", null, [row.org, row.title].filter(Boolean).join(" · ") || "—"),
          h("td", null, h("div", { className: "wbct-grouptools" },
            phone ? h("a", {
              className: "wbct-rowact",
              href: parts.telHref(phone.value),
              "aria-label": parts.L(lang, "call") + " " + row.name,
              title: parts.L(lang, "call"),
              onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); },
            }, h(Icon, { name: "phone", size: 15 })) : null,
            (phone || email) ? h("button", {
              type: "button",
              className: "wbct-rowact",
              "aria-label": parts.L(lang, "copy"),
              title: parts.L(lang, "copy"),
              onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); parts.copyTo(store, (phone || email).value, lang); },
            }, h(Icon, { name: "copy", size: 15 })) : null)));
      }))));
}

function Rail(props) {
  var store = props.store;
  var lang = props.lang;
  var st = store.state;
  var all = st.rows.length;
  return h("nav", { className: "wbct-rail", "aria-label": parts.L(lang, "groups") },
    h("div", { className: "wbct-rail-title" }, parts.L(lang, "groups")),
    h("button", {
      type: "button",
      className: "wbct-railbtn",
      "data-active": st.groupId ? "false" : "true",
      onClick: function () { store.setFilter(""); },
    }, h("span", null, parts.L(lang, "filterAll")), h("span", { className: "wbct-railcount" }, String(all))),
    (st.groups || []).map(function (g) {
      return h("button", {
        key: g.id,
        type: "button",
        className: "wbct-railbtn",
        "data-active": st.groupId === g.id ? "true" : "false",
        onClick: function () { store.setFilter(g.id); },
      }, h("span", null, g.name || parts.L(lang, "unnamedGroup")), h("span", { className: "wbct-railcount" }, String(g.count || 0)));
    }),
    h("button", {
      type: "button",
      className: "wbct-railbtn",
      onClick: function () { panels.openGroups(store, lang); },
    }, h("span", null, parts.L(lang, "newGroup")), h(Icon, { name: "plus", size: 14 })));
}

module.exports = function ContactsWide(props) {
  var store = state.useContactsStore(React, props);
  var lang = props.lang === "en" ? "en" : "zh";
  var st = store.state;
  // 从窄档换到这一档时，详情不再以面板形式存在：先收干净旧面板栈。
  React.useEffect(function () { store.panels.closeAll(); }, []);
  return h(shell.Overlays, { store: store, lang: lang },
    h("div", { className: "wbct-shell wbct-wide-shell", "data-variant": "wide", "data-bar": st.selecting ? "true" : "false" },
      st.selecting
        ? h(shell.SelectHead, { store: store, lang: lang })
        : h(shell.TopBar, { lang: lang, title: parts.L(lang, "contactsTitle"), actions: shell.topActions(store, lang) }),
      h("div", { className: "wbct-wide" },
        h(Rail, { store: store, lang: lang }),
        h("div", { className: "wbct-pane" },
          h("div", { className: "wbct-toolbar" },
            h("b", null, parts.L(lang, "contactsTitle")),
            h("span", { className: "wbct-grow" }),
            h("span", { className: "wbct-railcount" }, String(store.visibleRows().length)),
            h(C.Btn, { h: h, kind: "primary", onClick: function () { panels.openEditor(store, null, lang); } }, parts.L(lang, "add"))),
          h(Table, { store: store, lang: lang })),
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
