"use strict";

/** 顶栏与底条：窄档的「全部已读」常驻、选择模式下的批量动作都在这里。 */
var SB = require("../../../../lib/sticky-bar.cjs");
var createButton = require("../../../../lib/button.cjs");
var icons = require("../../ui/icons.cjs");
var format = require("./format.cjs");
var panels = require("./panels.cjs");

var Btn = createButton({ prefix: "wbm", Icon: icons.Icon });
var fmt = format.fmt;
var openFilters = panels.openFilters;
var openSearch = panels.openSearch;
var openDelete = panels.openDelete;

/* ---------- 顶栏 ---------- */

function iconBtn(m, name, label, onClick, extra) {
  return m.h(Btn, Object.assign({
    icon: name,
    iconOnly: true,
    className: "wbm-icon-btn",
    "aria-label": label,
    title: label,
    onClick: onClick,
  }, extra || {}));
}


function topBar(m, opts) {
  var h = m.h;
  var t = m.t;
  var options = opts || {};
  var unread = h("span", { className: "wbm-topbar-unread", key: "unread" }, fmt(t.unreadCount, { n: m.unread }));
  if (m.selecting) {
    return h("header", { className: "wbm-topbar", key: "top" }, [
      h("div", { className: "wbm-topbar-title", key: "title" },
        h("span", { className: "wbm-topbar-name" }, fmt(t.selectedCount, { n: Object.keys(m.selected).length }))),
      h("div", { className: "wbm-topbar-ops", key: "ops" }, [
        h(Btn, { key: "all", className: "wbm-btn-quiet", onClick: function () { m.actions.selectAll(); } }, t.selectAll),
        h(Btn, { key: "none", className: "wbm-btn-quiet", onClick: function () { m.actions.setSelecting(false); } }, t.selectNone),
      ]),
    ]);
  }
  var ops = [];
  if (options.sourceButton) {
    ops.push(h(Btn, {
      key: "source",
      icon: "inbox",
      className: "wbm-source-btn",
      "data-on": m.filters.source ? "1" : "0",
      onClick: function () { openFilters(m); },
    }, m.filters.source || t.sourceAll));
  }
  // 长按之外再给一个显式的「选择」入口：鼠标、键盘与读屏用户都能进批量模式。
  ops.push(iconBtn(m, "list", t.select, function () { m.actions.setSelecting(true); }, { "data-wb-select-toggle": "1" }));
  ops.push(iconBtn(m, "search", t.search, function () { openSearch(m); }));
  ops.push(iconBtn(m, "bell", t.filters, function () { openFilters(m); }, { "data-on": m.filters.level || m.filters.unreadOnly ? "1" : "0" }));
  return h("header", { className: "wbm-topbar", key: "top" }, [
    h("div", { className: "wbm-topbar-title", key: "title" }, [
      h("span", { className: "wbm-topbar-name", key: "name" }, t.inboxTitle),
      unread,
    ]),
    h("div", { className: "wbm-topbar-ops", key: "ops" }, ops),
  ]);
}


function noticeBar(m) {
  var h = m.h;
  if (!m.notice) return null;
  return h("div", {
    className: "wbm-notice",
    key: "notice",
    "data-kind": m.notice.kind || "ok",
    role: m.notice.kind === "error" ? "alert" : "status",
  }, m.notice.text);
}

/* ---------- 底条 ---------- */

function selectionBar(m, opts) {
  var h = m.h;
  var t = m.t;
  var options = opts || {};
  var ids = Object.keys(m.selected);
  return h(SB.StickyBar, {
    key: "bar",
    h: h,
    React: m.React,
    flow: options.flow || "fixed",
    tone: "accent",
    label: fmt(t.selectedCount, { n: ids.length }),
    note: fmt(t.selectedCount, { n: ids.length }),
    maxVisible: 4,
    actions: [
      {
        key: "read",
        label: t.read,
        disabled: !ids.length,
        onClick: function () {
          m.actions.markRead(ids.slice()).then(function () { m.actions.setSelecting(false); });
        },
      },
      {
        key: "unread",
        label: t.unread,
        disabled: !ids.length,
        onClick: function () {
          m.actions.markUnread(ids.slice()).then(function () { m.actions.setSelecting(false); });
        },
      },
      {
        key: "delete",
        label: t.delete,
        tone: "danger",
        disabled: !ids.length,
        onClick: function () { openDelete(m, ids.slice()); },
      },
      {
        key: "cancel",
        label: t.cancel,
        onClick: function () { m.actions.setSelecting(false); },
      },
    ],
  });
}

function readAllBar(m, opts) {
  var h = m.h;
  var t = m.t;
  var options = opts || {};
  return h(SB.StickyBar, {
    key: "bar",
    h: h,
    React: m.React,
    flow: options.flow || "fixed",
    tone: "accent",
    note: fmt(t.unreadCount, { n: m.unread }),
    actions: [{
      key: "readAll",
      label: t.markAll,
      primary: true,
      disabled: !m.unread,
      onClick: function () { m.actions.markAll(); },
    }],
  });
}


module.exports = {
  Btn: Btn,
  iconBtn: iconBtn,
  topBar: topBar,
  noticeBar: noticeBar,
  selectionBar: selectionBar,
  readAllBar: readAllBar,
};
