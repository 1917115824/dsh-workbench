// 窄档的新建/编辑：整屏面板（panel-host 的 kind:"full"），字段单列、步骤条常驻，
// 保存条用面板自带的 footer 槽（不套 sticky-bar，整屏面板自己已经是定高盒子）。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var text = kit.text;
var Steps = require("../../../../lib/stepper.cjs").Steps;
var formSteps = require("../panels/form-steps.cjs");
var createFormModel = formSteps.createFormModel;
var useWatch = formSteps.useWatch;

// 正文：步骤条 + 当前步字段。模型变了就重绘（底栏订阅的是同一份模型）。
function FormBody(p) {
  var m = useWatch(p.m);
  var step = m.steps[m.idx];
  return h("div", { className: "wbs-form-panel" },
    m.steps.length > 1 ? h("div", { className: "wbs-form-steps" }, h(Steps, {
      h: h,
      label: text(m.lang, "step1"),
      steps: m.steps.map(function (s) { return { key: s.key, label: s.label }; }),
      current: m.idx,
      maxVisited: Math.max(m.maxVisited, m.idx),
      onJump: function (i) { m.goTo(i); },
    })) : null,
    h("div", {
      className: "wbs-form-body",
      // 单行输入上按回车等于「下一步 / 保存」；多行文本框保持换行。
      onKeyDown: function (e) {
        if (e.key !== "Enter") return;
        var tag = e.target && e.target.tagName;
        if (tag !== "INPUT") return;
        e.preventDefault();
        if (m.idx < m.steps.length - 1) m.next();
        else m.save();
      },
    }, step ? step.render(h) : null),
  );
}

// 底栏：上一步 / 取消 + 首错文案（role=alert）+ 下一步 / 保存。
function FormFoot(p) {
  var m = useWatch(p.m);
  var last = m.idx >= m.steps.length - 1;
  return h("div", { className: "wbs-form-foot" },
    h("button", {
      className: "wbs-btn",
      type: "button",
      disabled: m.saving,
      onClick: function () { if (m.idx > 0) m.goTo(m.idx - 1); else p.onCancel(); },
    }, m.idx > 0 ? text(m.lang, "back") : text(m.lang, "cancel")),
    h("div", { className: "wbs-form-err", role: "alert" }, m.error || ""),
    h("button", {
      className: "wbs-btn primary",
      type: "button",
      disabled: m.saving,
      "aria-busy": m.saving ? "true" : undefined,
      onClick: function () { if (last) m.save(); else m.next(); },
    }, last ? (m.saving ? text(m.lang, "saving") : text(m.lang, "save")) : text(m.lang, "nextStep")),
  );
}

// 首错定位：本步已切好，等一帧让字段真正挂上再滚过去并聚焦。
function locateField(bad) {
  if (typeof document === "undefined") return;
  setTimeout(function () {
    var node = document.querySelector('.wbs-form-body [data-field="' + bad.field + '"]');
    if (!node) return;
    if (node.scrollIntoView) node.scrollIntoView({ block: "center" });
    var focusable = node.tagName === "INPUT" || node.tagName === "TEXTAREA" ? node : node.querySelector && node.querySelector("input");
    if (focusable && focusable.focus) focusable.focus({ preventScroll: true });
  }, 0);
}

function openSiteForm(p) {
  var lang = p.lang || "zh";
  var model;
  var closed = false;

  function close() {
    if (closed) return;
    closed = true;
    model.destroy();
    p.store.pop("sites-form");
  }

  model = createFormModel({
    api: p.api,
    lang: lang,
    mode: p.mode,
    site: p.site,
    current: p.current,
    tagOn: p.tagOn,
    onLocate: locateField,
    onSaved: function () { close(); if (p.onSaved) p.onSaved(); },
  });

  // 有未保存改动时先问一句：栈里再推一层 dialog 面板，不用 window.confirm。
  function requestClose() {
    if (model.saving) return;
    if (!model.dirty()) { close(); return; }
    p.store.push({
      id: "sites-form-confirm",
      kind: "dialog",
      title: text(lang, "unsavedTitle"),
      render: function (rr) {
        return h("div", { className: "wbs-sheet" },
          h("div", { className: "wbs-note", style: { padding: "2px 10px 10px" } }, text(lang, "unsavedText")),
          h("div", { className: "wbs-form-foot" },
            h("button", { className: "wbs-btn", type: "button", onClick: function () { rr.close(); } }, text(lang, "keepEditing")),
            h("div", { className: "wbs-grow" }),
            h("button", {
              className: "wbs-btn danger",
              type: "button",
              onClick: function () { rr.close(); close(); },
            }, text(lang, "discard")),
          ),
        );
      },
    });
  }

  p.store.push({
    id: "sites-form",
    kind: "full",
    title: model.title,
    dismissible: false,
    headExtra: h("button", {
      className: "wbs-mini",
      type: "button",
      title: text(lang, "cancel"),
      "aria-label": text(lang, "cancel"),
      onClick: requestClose,
    }, h(kit.Icon, { name: "x", size: 16 })),
    render: function () { return h(FormBody, { m: model }); },
    footer: function () { return h(FormFoot, { m: model, onCancel: requestClose }); },
  });

  return model;
}

module.exports = { openSiteForm: openSiteForm, FormBody: FormBody, FormFoot: FormFoot };
