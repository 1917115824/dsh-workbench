"use strict";

/** 收件箱的面板：筛选/搜索/阅读/删除确认，以及打开它们的函数。 */
var createButton = require("../../../../lib/button.cjs");
var SW = require("../../../../lib/switch.cjs");
var icons = require("../../ui/icons.cjs");
var format = require("./format.cjs");

var Btn = createButton({ prefix: "wbm", Icon: icons.Icon });
var fmt = format.fmt;
var timeText = format.timeText;
var levelLabel = format.levelLabel;
var sourceLabel = format.sourceLabel;
var attachmentsOf = format.attachmentsOf;

/* ---------- 面板 ---------- */

function FilterSheet(props) {
  var React = props.React;
  var m = props.m;
  var t = m.t;
  var h = m.h;
  var draftState = React.useState(Object.assign({}, m.st.filters));
  var draft = draftState[0];
  var setDraft = draftState[1];

  function chip(value, label, active, onPick) {
    return h("button", {
      key: value || "all",
      type: "button",
      className: "wbm-chip",
      "data-on": active ? "1" : "0",
      onClick: onPick,
    }, label);
  }

  var levels = [["", t.levelAll]];
  (Object.keys(t.level || {})).forEach(function (name) { levels.push([name, t.level[name]]); });
  var sources = [];
  m.records.forEach(function (rec) {
    if (rec.source && sources.indexOf(rec.source) < 0) sources.push(rec.source);
  });

  return h("div", { className: "wbm-sheet" }, [
    h(SW.Switch, {
      key: "unread",
      h: h,
      checked: !!draft.unreadOnly,
      label: t.filterUnread,
      onChange: function (next) { setDraft(Object.assign({}, draft, { unreadOnly: next })); },
    }),
    h("div", { className: "wbm-sheet-label", key: "lv" }, t.filterLevel),
    h("div", { className: "wbm-chips", key: "levels" }, levels.map(function (pair) {
      return chip(pair[0], pair[1], (draft.level || "") === pair[0], function () {
        setDraft(Object.assign({}, draft, { level: pair[0] }));
      });
    })),
    sources.length ? h("div", { className: "wbm-sheet-label", key: "sr" }, t.filterSource) : null,
    sources.length ? h("div", { className: "wbm-chips", key: "sources" },
      [chip("", t.sourceAll, !draft.source, function () { setDraft(Object.assign({}, draft, { source: "" })); })].concat(
        sources.map(function (name) {
          return chip(name, name, draft.source === name, function () {
            setDraft(Object.assign({}, draft, { source: name }));
          });
        }),
      )) : null,
    h("div", { className: "wbm-sheet-actions", key: "act" }, [
      h(Btn, {
        key: "reset",
        className: "wbm-btn-quiet",
        onClick: function () {
          setDraft({ unreadOnly: false, level: "", source: "" });
          m.actions.setFilter({ unreadOnly: false, level: "", source: "" });
        },
      }, t.reset),
      h(Btn, {
        key: "apply",
        kind: "primary",
        onClick: function () {
          m.actions.setFilter(draft);
          props.close();
        },
      }, t.apply),
    ]),
  ]);
}

function SearchPane(props) {
  var React = props.React;
  var m = props.m;
  var t = m.t;
  var h = m.h;
  var textState = React.useState("");
  var text = textState[0];
  var setText = textState[1];
  var resultState = React.useState({ loading: false, error: "", records: [] });
  var result = resultState[0];
  var setResult = resultState[1];
  var timer = React.useRef ? React.useRef(null) : { current: null };

  function run(value) {
    var query = String(value || "").trim();
    if (!query) {
      setResult({ loading: false, error: "", records: [] });
      return;
    }
    setResult({ loading: true, error: "", records: result.records });
    Promise.resolve(m.api.call("message.list", { text: query, pageNumber: 1, pageSize: 30 }))
      .then(function (r) {
        var body = r && r.result !== undefined ? r.result : r;
        setResult({ loading: false, error: "", records: (body && body.records) || [] });
      })
      .catch(function (e) {
        setResult({ loading: false, error: String((e && e.message) || e) || t.loadFail, records: [] });
      });
  }

  function onInput(event) {
    var value = event.target.value;
    setText(value);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(function () { run(value); }, 260);
  }

  var rows = result.records.map(function (rec) {
    var expanded = !!m.st.expanded[rec.id];
    return h("div", { className: "wbm-hit", key: rec.id }, [
      h("div", { className: "wbm-hit-top", key: "top" }, [
        h("span", { className: "wbm-group-dot", "aria-hidden": "true" }),
        h("span", { className: "wbm-hit-title" }, rec.title),
        h("span", { className: "wbm-hit-time" }, timeText(rec.createdAt, m.lang)),
      ]),
      h("div", { className: "wbm-hit-body", key: "b" }, [
        h("div", {
          className: "wbm-msg-text",
          key: "text",
          "data-expanded": expanded ? "1" : "0",
          "data-clamp": expanded ? "8" : "2",
        }, rec.body || t.bodyEmpty),
        h(Btn, {
          key: "toggle",
          className: "wbm-btn-quiet",
          onClick: function () { m.actions.toggleExpand(rec); },
        }, expanded ? t.collapse : t.expand),
      ]),
    ]);
  });

  return h("div", { className: "wbm-search" }, [
    h("input", {
      key: "input",
      className: "wbm-input",
      type: "search",
      value: text,
      placeholder: t.searchHint,
      "aria-label": t.searchTitle,
      autoFocus: true,
      onChange: onInput,
      onKeyDown: function (event) {
        if (event.key !== "Enter") return;
        event.preventDefault();
        if (timer.current) clearTimeout(timer.current);
        run(text);
      },
    }),
    h("div", { className: "wbm-search-meta", key: "meta" },
      result.loading ? t.loading : (text.trim() ? fmt(t.total, { n: result.records.length }) : t.searchHint)),
    result.error ? h("div", { className: "wbm-notice", key: "err", "data-kind": "error", role: "alert" }, result.error) : null,
    rows.length ? h("div", { className: "wbm-hits", key: "hits" }, rows) : null,
    text.trim() && !result.loading && !result.error && !rows.length
      ? h("div", { className: "wbm-empty-hint", key: "none" }, t.noMatch)
      : null,
  ]);
}

function ReaderPane(props) {
  var m = props.m;
  var rec = props.rec;
  var h = m.h;
  var t = m.t;
  var attachments = attachmentsOf(rec);
  return h("div", { className: "wbm-reader" }, [
    h("div", { className: "wbm-reader-meta", key: "meta" }, [
      h("span", { key: "src" }, sourceLabel(t, rec)),
      h("span", { key: "time" }, timeText(rec.createdAt, m.lang)),
      h("span", { key: "lv" }, levelLabel(t, rec)),
    ]),
    h("div", { className: "wbm-reader-body", key: "body" }, rec.body || t.bodyEmpty),
    attachments.length
      ? h("div", { className: "wbm-reader-attach", key: "att" }, attachments.map(function (item, index) {
        var label = typeof item === "string" ? item : (item && (item.name || item.title || item.url)) || String(index + 1);
        return h("div", { className: "wbm-attach-row", key: index }, [
          h(icons.Icon, { name: "inbox", size: 14, key: "i" }),
          h("span", { key: "n" }, label),
        ]);
      }))
      : null,
  ]);
}

function GroupPane(props) {
  var m = props.m;
  var h = m.h;
  var t = m.t;
  return h("div", { className: "wbm-group-pane" }, props.items.map(function (rec) {
    return msgCard(m, rec, { clamp: 8 });
  }).concat([h("div", { className: "wbm-note", key: "note" }, t.expandHint)]));
}

function ConfirmDelete(props) {
  var m = props.m;
  var h = m.h;
  var t = m.t;
  var ids = props.ids;
  return h("div", { className: "wbm-sheet" }, [
    h("div", { className: "wbm-confirm-text", key: "text" }, fmt(t.deleteConfirm, { n: ids.length })),
    h("div", { className: "wbm-note", key: "note" }, t.deleteNote),
    h("div", { className: "wbm-sheet-actions", key: "act" }, [
      h(Btn, { key: "cancel", className: "wbm-btn-quiet", onClick: props.close }, t.cancel),
      h(Btn, {
        key: "ok",
        className: "wbm-btn-danger",
        kind: "primary",
        onClick: function () {
          props.close();
          m.actions.remove(ids).then(function () {
            m.actions.setSelecting(false);
          });
        },
      }, t.confirmDelete),
    ]),
  ]);
}

function openPanel(m, panel) {
  m.actions.pushPanel(panel);
}

function openFilters(m) {
  openPanel(m, {
    id: "wb-message-filters",
    kind: "bottom",
    title: m.t.filterTitle,
    subtitle: m.t.filterHint,
    dismissible: true,
    render: function (p) {
      return m.h(FilterSheet, { m: m, React: m.React, close: p.close });
    },
  });
}

function openSearch(m) {
  openPanel(m, {
    id: "wb-message-search",
    kind: "full",
    title: m.t.searchTitle,
    back: true,
    dismissible: true,
    render: function () {
      return m.h(SearchPane, { m: m, React: m.React });
    },
  });
}

function openReader(m, rec) {
  if (!rec) return;
  if (!rec.read) m.actions.markRead([rec.id]);
  openPanel(m, {
    id: "wb-message-reader-" + rec.id,
    kind: "full",
    title: rec.title,
    subtitle: sourceLabel(m.t, rec) + " · " + timeText(rec.createdAt, m.lang),
    back: true,
    dismissible: true,
    render: function () {
      return m.h(ReaderPane, { m: m, rec: rec });
    },
    footer: function (p) {
      return m.h("div", { className: "wbm-reader-foot" }, [
        m.h(Btn, {
          key: "unread",
          className: "wbm-btn-quiet",
          onClick: function () {
            m.actions.markUnread([rec.id]);
            p.close();
          },
        }, m.t.readerUnread),
        m.h(Btn, {
          key: "delete",
          className: "wbm-btn-danger",
          onClick: function () {
            openDelete(m, [rec.id]);
          },
        }, m.t.delete),
      ]);
    },
  });
}


function openDelete(m, ids) {
  if (!ids.length) return;
  openPanel(m, {
    id: "wb-message-delete",
    kind: "bottom",
    title: m.t.deleteTitle,
    dismissible: true,
    render: function (p) {
      return m.h(ConfirmDelete, { m: m, ids: ids, close: p.close });
    },
  });
}

module.exports = {
  FilterSheet: FilterSheet,
  SearchPane: SearchPane,
  ReaderPane: ReaderPane,
  ConfirmDelete: ConfirmDelete,
  openPanel: openPanel,
  openFilters: openFilters,
  openSearch: openSearch,
  openReader: openReader,
  openDelete: openDelete,
};
