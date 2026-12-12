"use strict";
/**
 * 会话列表、会话详情、写信入口与手势菜单——窄/紧凑/中三档共用同一份行为。
 * 壳的差异只在列数、行高与把哪些操作放进顶栏/底栏，这里不读宽度。
 */
var C = require("../../ui/common.cjs");
var I = require("../../ui/icons.cjs");
var G = require("../../../../lib/gestures.cjs");
var QM = require("../../../../lib/quick-menu.cjs");
var CM = require("../../ui/compose-model.cjs");
var RT = require("../../ui/reply-tools.cjs");
var Session = require("./session.cjs");

function letter(name, from) {
  var text = String(name || from || "?").replace(/^[\s"']+/, "").trim();
  return text ? text.slice(0, 1).toUpperCase() : "?";
}

function unreadOf(m) {
  return !/\\Seen/i.test(String(m.flags || ""));
}

function flaggedOf(m) {
  return /\bFlagged\b/i.test(String(m.flags || ""));
}

function timeOf(h, m, lang) {
  return h("time", { className: "wbml-conv-time" }, C.fmtTime(m.dateAt || m.date, lang));
}

/** 长按菜单：标记已读/星标/归档；没有归档文件夹时不出归档项，不猜目标。 */
function rowMenuItems(m, row, close) {
  var items = [];
  var unread = unreadOf(row);
  items.push({
    key: "read",
    label: unread ? "标为已读" : "标为未读",
    icon: function () { return I.Icon({ name: "mail", size: 16 }); },
    onSelect: function () { close(); m.actions.markRead(row, unread); },
  });
  items.push({
    key: "star",
    label: flaggedOf(row) ? "取消星标" : "星标",
    icon: function () { return I.Icon({ name: "star", size: 16 }); },
    onSelect: function () { close(); m.actions.star(row, !flaggedOf(row)); },
  });
  if (m.archiveBox) {
    items.push({
      key: "archive",
      label: "归档",
      icon: function () { return I.Icon({ name: "folder-input", size: 16 }); },
      onSelect: function () { close(); m.actions.archive(row); },
    });
  }
  items.push({
    key: "select",
    label: "选择邮件",
    icon: function () { return I.Icon({ name: "square-check", size: 16 }); },
    onSelect: function () { close(); m.bulk.toggleSelect(row); },
  });
  return items;
}

/** 单行：头像 + 发件人/时间 + 两行主题 + 未读点 + 星标；长按出菜单。 */
function ConversationRow(props) {
  var m = props.m;
  var row = props.row;
  var h = props.h;
  var React = props.React;
  var hit = G.useLongPress(React, {
    onLongPress: function (point) { props.onMenu(row, point); },
  });
  var unread = unreadOf(row);
  var flagged = flaggedOf(row);
  return h("div", Object.assign({
    className: "wbml-conv" + (unread ? " is-unread" : ""),
    "data-mail-id": row.id,
  }, hit.handlers),
    h("button", {
      type: "button",
      className: "wbml-conv-main",
      "aria-current": props.current === row.id ? "true" : undefined,
      onClick: function () {
        if (hit.consume()) return;
        m.actions.open(row);
      },
    },
      h("span", { className: "wbml-avatar", "aria-hidden": "true" }, letter(row.fromName, row.from)),
      h("span", { className: "wbml-conv-text" },
        h("span", { className: "wbml-conv-top" },
          h("span", { className: "wbml-conv-who" }, Session.sender(row)),
          timeOf(h, row, m.lang)),
        h("span", { className: "wbml-subject" }, row.subject || "(无主题)"),
        props.preview && row.preview
          ? h("span", { className: "wbml-snippet wbml-conv-preview" }, row.preview)
          : null,
        m.showSource && row.accountName
          ? h("span", { className: "wbml-conv-source" }, row.accountName)
          : null),
      unread ? h("span", { className: "wbml-unread-dot", "aria-hidden": "true" }) : null),
    h("button", {
      type: "button",
      className: "wbml-star" + (flagged ? " is-on" : ""),
      "aria-label": flagged ? "取消星标" : "星标",
      "aria-pressed": flagged ? "true" : "false",
      onClick: function (event) {
        event.stopPropagation();
        m.actions.star(row, !flagged);
      },
    }, I.Icon({ name: "star", size: 16 })));
}

/** 会话行集合：按日分组；批量选择时行为由 bulk.wrapRow 包一层复选框。 */
function ConversationList(props) {
  var m = props.m;
  var h = props.h;
  var React = props.React;
  var menuState = React.useState(null);
  var menu = menuState[0], setMenu = menuState[1];
  var groups = [];
  var index = {};
  (m.items || []).forEach(function (row) {
    var d = new Date(row.dateAt || row.date || 0);
    var key = isNaN(d.getTime()) ? "" : d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    if (!index[key]) {
      index[key] = {
        key: key,
        label: isNaN(d.getTime()) ? "" : d.getMonth() + 1 + "月" + d.getDate() + "日",
        rows: [],
      };
      groups.push(index[key]);
    }
    index[key].rows.push(row);
  });
  var body = groups.map(function (g) {
    return h("section", { className: "wbml-conv-group", key: g.key },
      h("h3", { className: "wbml-date-group" }, g.label),
      g.rows.map(function (row) {
        var node = h(ConversationRow, {
          key: row.id,
          h: h,
          React: React,
          m: m,
          row: row,
          current: m.selId,
          preview: props.preview,
          onMenu: function (target, point) { setMenu({ row: target, point: point }); },
        });
        return m.bulk && m.bulk.selecting ? m.bulk.wrapRow(row, node) : node;
      }));
  });
  return h("div", { className: "wbml-conv-list" },
    body,
    menu
      ? h(QM.QuickMenu, {
        h: h,
        React: React,
        x: menu.point.clientX,
        y: menu.point.clientY,
        anchorRect: menu.point.target ? menu.point.target.getBoundingClientRect() : undefined,
        width: 200,
        label: "邮件操作",
        items: rowMenuItems(m, menu.row, function () { setMenu(null); }),
        onClose: function () { setMenu(null); },
      })
      : null);
}

module.exports = {
  ConversationList: ConversationList,
  ConversationRow: ConversationRow,
  rowMenuItems: rowMenuItems,
  letter: letter,
  unreadOf: unreadOf,
  flaggedOf: flaggedOf,
};
