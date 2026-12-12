"use strict";
/**
 * 编辑/新增面板的主体：一屏一表单，底部 sticky 保存。
 *
 * 不弹系统 confirm、不关面板就算保存；保存失败把错误留在面板里，用户可以改完再试。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var icons = require("../../ui/icons.cjs");
var stickyBar = require("../../../../lib/sticky-bar.cjs");
// 多值字段的类型选择走共享下拉：原生 select 的弹出层不跟主题，深色下会闪白板。
var DS = require("../../../../lib/dropdown-select.cjs");
var parts = require("./parts.cjs");

var Icon = icons.Icon;

function blank(contact) {
  var c = contact || {};
  return {
    id: c.id || "",
    name: c.name || "",
    org: c.org || "",
    title: c.title || "",
    birthday: c.birthday || "",
    note: c.note || "",
    fields: (c.fields || []).map(function (f) { return { kind: f.kind || "email", label: f.label || "", value: f.value || "", primary: Boolean(f.primary) }; }),
    groups: (c.groups || []).map(function (g) { return g.id; }),
  };
}

function EditorBody(props) {
  var store = props.store;
  var lang = props.lang;
  var row = props.row || null;
  var form = React.useState(blank(row));
  var saving = React.useState(false);
  var err = React.useState("");
  var f = form[0];
  var groups = store.state.groups || [];

  function set(key, value) {
    form[1](Object.assign({}, f, (function () { var n = {}; n[key] = value; return n; })()));
  }
  function setField(index, key, value) {
    var fields = f.fields.slice();
    fields[index] = Object.assign({}, fields[index], (function () { var n = {}; n[key] = value; return n; })());
    form[1](Object.assign({}, f, { fields: fields }));
  }
  function addField() {
    form[1](Object.assign({}, f, { fields: f.fields.concat([{ kind: "phone", label: "", value: "", primary: false }]) }));
  }
  function removeField(index) {
    var fields = f.fields.slice();
    fields.splice(index, 1);
    form[1](Object.assign({}, f, { fields: fields }));
  }
  function toggleGroup(id) {
    var list = f.groups.slice();
    var at = list.indexOf(id);
    if (at >= 0) list.splice(at, 1);
    else list.push(id);
    set("groups", list);
  }
  function save() {
    if (!String(f.name || "").trim()) {
      err[1](parts.L(lang, "required"));
      return;
    }
    saving[1](true);
    err[1]("");
    var fields = f.fields
      .filter(function (x) { return String(x.value || "").trim(); })
      .map(function (x) { return { kind: x.kind, label: x.label || undefined, value: String(x.value).trim(), primary: Boolean(x.primary) }; });
    var payload = {
      id: f.id || undefined,
      name: String(f.name).trim(),
      org: f.org,
      title: f.title,
      birthday: f.birthday,
      note: f.note,
      fields: fields,
      groups: f.groups,
    };
    store.saveContact(payload).then(function () {
      saving[1](false);
      if (props.close) props.close();
    }).catch(function (e) {
      saving[1](false);
      err[1](C.errText(e));
    });
  }

  return h("div", { className: "wbct-editor" },
    h("div", { className: "wbct-editor-scroll" },
      h(C.Field, { h: h, label: parts.L(lang, "name") },
        h("input", { className: "wbct-input", value: f.name, onChange: function (e) { set("name", e.target.value); }, "aria-label": parts.L(lang, "name") })),
      h(C.Field, { h: h, label: parts.L(lang, "organization") },
        h("input", { className: "wbct-input", value: f.org, onChange: function (e) { set("org", e.target.value); } })),
      h(C.Field, { h: h, label: parts.L(lang, "jobTitle") },
        h("input", { className: "wbct-input", value: f.title, onChange: function (e) { set("title", e.target.value); } })),
      h("div", { className: "wbct-section" },
        h("h3", null, parts.L(lang, "fields")),
        h("div", { className: "wbct-editfields" }, f.fields.map(function (field, index) {
          return h("div", { className: "wbct-editrow", key: "f" + index },
            h(DS.Select, {
              value: field.kind,
              "aria-label": "kind " + (index + 1),
              onChange: function (e) { setField(index, "kind", e.target.value); },
            }, ["phone", "email", "im", "url", "other"].map(function (k) {
              return h("option", { key: k, value: k }, k === "phone" ? parts.L(lang, "phone") : (k === "email" ? parts.L(lang, "email") : (k === "other" ? parts.L(lang, "other") : k.toUpperCase())));
            })),
            h("input", {
              value: field.value,
              "aria-label": "value " + (index + 1),
              placeholder: field.kind === "phone" ? "138…" : (field.kind === "email" ? "name@example.com" : ""),
              onChange: function (e) { setField(index, "value", e.target.value); },
            }),
            h("button", {
              type: "button",
              className: "wbct-ico",
              "aria-label": parts.L(lang, "remove") + " " + (index + 1),
              onClick: function () { removeField(index); },
            }, h(Icon, { name: "trash-2", size: 15 })));
        })),
        h("div", { className: "wbct-section" }, h(C.Btn, { h: h, onClick: addField }, parts.L(lang, "add")))),
      h("div", { className: "wbct-section" },
        h("h3", null, parts.L(lang, "groupsLabel")),
        h("div", { className: "wbct-checkrow" }, groups.map(function (g) {
          var on = f.groups.indexOf(g.id) >= 0;
          return h("button", {
            key: g.id,
            type: "button",
            className: "wbct-check",
            "data-on": on ? "true" : "false",
            "aria-pressed": on ? "true" : "false",
            onClick: function () { toggleGroup(g.id); },
          }, on ? h(Icon, { name: "check", size: 13 }) : null, g.name || parts.L(lang, "unnamedGroup"));
        })),
        groups.length ? null : h("p", { className: "wbct-note" }, parts.L(lang, "noGroups"))),
      h(C.Field, { h: h, label: parts.L(lang, "birthday") },
        h("input", { className: "wbct-input", type: "date", value: f.birthday, onChange: function (e) { set("birthday", e.target.value); } })),
      h(C.Field, { h: h, label: parts.L(lang, "note") },
        h("textarea", { className: "wbct-input", rows: 3, value: f.note, onChange: function (e) { set("note", e.target.value); } })),
      err[0] ? h("p", { className: "wbct-err", role: "alert" }, err[0]) : null),
    h(stickyBar.StickyBar, {
      h: h,
      React: React,
      flow: "inline",
      actions: [
        { key: "save", label: saving[0] ? parts.L(lang, "saving") : parts.L(lang, "save"), primary: true, disabled: saving[0], onClick: save },
        { key: "cancel", label: parts.L(lang, "cancel"), disabled: saving[0], onClick: function () { if (props.close) props.close(); } },
      ],
    }));
}

module.exports = { EditorBody: EditorBody, blank: blank };
