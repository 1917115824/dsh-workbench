"use strict";

/** 消息卡与同来源组：行内展开、组内前 N 条、选中勾与行内动作都在这里。 */
var CL = require("../../../../lib/card-list.cjs");
var createButton = require("../../../../lib/button.cjs");
var icons = require("../../ui/icons.cjs");
var format = require("./format.cjs");
var panels = require("./panels.cjs");

var Btn = createButton({ prefix: "wbm", Icon: icons.Icon });
var fmt = format.fmt;
var timeText = format.timeText;
var levelOf = format.levelOf;
var levelLabel = format.levelLabel;
var sourceLabel = format.sourceLabel;
var attachmentsOf = format.attachmentsOf;
var isLong = format.isLong;
var openReader = panels.openReader;
var openDelete = panels.openDelete;
var openPanel = panels.openPanel;

/* ---------- 行与分组 ---------- */

function msgCard(m, rec, opts) {
  var h = m.h;
  var t = m.t;
  var st = m.st;
  var options = opts || {};
  var expanded = !!st.expanded[rec.id];
  var selected = !!st.selected[rec.id];
  var unread = !rec.read;
  var actions = [];

  if (!m.selecting && !options.onRowClick) {
    actions.push(h(Btn, {
      key: "expand",
      className: "wbm-btn-quiet",
      onClick: function (event) {
        event.stopPropagation();
        m.actions.toggleExpand(rec);
      },
    }, expanded ? t.collapse : t.expand));
    if (isLong(rec)) {
      actions.push(h(Btn, {
        key: "full",
        icon: "search",
        className: "wbm-btn-quiet",
        onClick: function (event) {
          event.stopPropagation();
          openReader(m, rec);
        },
      }, t.readFull));
    }
    if (!unread) {
      actions.push(h(Btn, {
        key: "unread",
        className: "wbm-btn-quiet",
        onClick: function (event) {
          event.stopPropagation();
          m.actions.markUnread([rec.id]);
        },
      }, t.readerUnread));
    }
    actions.push(h(Btn, {
      key: "delete",
      className: "wbm-btn-quiet wbm-btn-danger",
      onClick: function (event) {
        event.stopPropagation();
        openDelete(m, [rec.id]);
      },
    }, t.delete));
  }

  var badges = [{ text: levelLabel(t, rec), tone: levelOf(rec) === "error" ? "danger" : levelOf(rec) === "warning" ? "warn" : levelOf(rec) === "success" ? "ok" : "neutral" }];
  if (m.selecting) badges.push({ text: selected ? "✓" : "○", tone: selected ? "ok" : "neutral" });

  var bodyText = rec.body || t.bodyEmpty;
  var body = h("div", { className: "wbm-msg-body" }, [
    h("div", {
      key: "text",
      className: "wbm-msg-text",
      "data-expanded": expanded ? "1" : "0",
      "data-clamp": expanded ? String(options.clamp || 5) : "2",
    }, bodyText),
    expanded && isLong(rec)
      ? h("div", { className: "wbm-msg-more", key: "more" }, t.expandHint)
      : null,
  ]);

  return h(CL.Card, {
    key: rec.id,
    h: h,
    className: "wbm-msg lv-" + levelOf(rec) + (unread ? " is-unread" : "") + (expanded ? " is-expanded" : "") + (selected ? " is-selected" : ""),
    dot: unread ? (levelOf(rec) === "error" ? "danger" : levelOf(rec) === "warning" ? "warn" : "accent") : null,
    title: h("span", { className: "wbm-msg-title" }, rec.title),
    meta: [
      sourceLabel(t, rec),
      timeText(rec.createdAt, m.lang),
      attachmentsOf(rec).length ? attachmentsOf(rec).length + " 个附件" : "",
    ].filter(Boolean),
    badges: badges,
    body: body,
    actions: actions.length ? actions : null,
    active: selected,
    onClick: function (event) {
      if (m.selecting) {
        event.preventDefault();
        m.actions.toggleSelect(rec.id);
        return;
      }
      if (options.onRowClick) options.onRowClick(rec);
      else m.actions.toggleExpand(rec);
    },
  });
}

/**
 * 同来源连续 3 条以上折成组。组卡只放标题行，展开正文留给组详情：
 * 组内再嵌套一组可展开的卡会把「一层流」变成三层缩进，窄屏上读起来更慢。
 */
function groupCard(m, group, opts) {
  var h = m.h;
  var t = m.t;
  var cap = (opts && opts.cap) || 3;
  var items = group.items;
  var shown = items.slice(0, cap);
  var unread = items.filter(function (rec) { return !rec.read; }).length;
  return h(CL.Card, {
    key: "group:" + group.key,
    h: h,
    className: "wbm-group-card" + (unread ? " is-unread" : ""),
    dot: unread ? "accent" : null,
    title: h("span", { className: "wbm-msg-title" }, fmt(t.groupTitle, { n: items.length })),
    meta: [group.source || t.noSource, unread ? fmt(t.unreadCount, { n: unread }) : t.allRead],
    body: h("div", { className: "wbm-group" }, shown.map(function (rec) {
      return h("div", { className: "wbm-group-row" + (rec.read ? "" : " is-unread"), key: rec.id }, [
        h("span", { className: "wbm-group-dot", key: "d", "aria-hidden": "true" }),
        h("span", { className: "wbm-group-title", key: "t" }, rec.title),
        h("span", { className: "wbm-group-time", key: "m" }, timeText(rec.createdAt, m.lang)),
      ]);
    }).concat(items.length > shown.length
      ? [h("div", { className: "wbm-group-more", key: "more" }, fmt(t.moreCount, { n: items.length - shown.length }))]
      : [])),
    actions: [h(Btn, {
      key: "all",
      className: "wbm-btn-quiet",
      onClick: function (event) {
        event.stopPropagation();
        openGroup(m, group);
      },
    }, fmt(t.groupAll, { n: items.length }))],
    onClick: function () { openGroup(m, group); },
  });
}

/** 把记录折成「消息 / 组」两类行。搜索态不分组：用户要找的是某一条，组会把命中藏起来。 */
function rowsOf(m, opts) {
  var options = opts || {};
  var list = m.records.slice();
  if (!options.group) {
    return list.map(function (rec) { return { kind: "msg", key: rec.id, rec: rec }; });
  }
  var rows = [];
  var i = 0;
  while (i < list.length) {
    var source = list[i].source || "";
    var j = i + 1;
    while (j < list.length && (list[j].source || "") === source) j += 1;
    var run = list.slice(i, j);
    if (source && run.length >= 3) rows.push({ kind: "group", key: "group:" + source, source: source, items: run });
    else run.forEach(function (rec) { rows.push({ kind: "msg", key: rec.id, rec: rec }); });
    i = j;
  }
  return rows;
}


function GroupPane(props) {
  var m = props.m;
  var h = m.h;
  var t = m.t;
  return h("div", { className: "wbm-group-pane" }, props.items.map(function (rec) {
    return msgCard(m, rec, { clamp: 8 });
  }).concat([h("div", { className: "wbm-note", key: "note" }, t.expandHint)]));
}

function openGroup(m, group) {
  openPanel(m, {
    id: "wb-message-group-" + group.key,
    kind: "full",
    title: m.t.groupDetail,
    subtitle: group.source || m.t.noSource,
    back: true,
    dismissible: true,
    render: function () {
      return m.h(GroupPane, { m: m, items: group.items });
    },
  });
}

module.exports = {
  msgCard: msgCard,
  groupCard: groupCard,
  rowsOf: rowsOf,
  GroupPane: GroupPane,
};
