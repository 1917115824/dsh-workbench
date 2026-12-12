"use strict";
/**
 * 记一笔 / 编辑的弹层：分三步（基础信息 → 金额明细 → 汇总确认）。
 *
 * 表单本身与尺寸无关，四个形态壳共用这一份；只有「铺整屏的 sheet 模式」由壳按结构决定
 * （紧凑与窄档铺整屏，宽/中/矮档居中弹窗）。所有字段状态都在 records/store.cjs，关掉弹层
 * 或换壳都不会丢。
 */
var staged = require("../../../../lib/staged-dialog.cjs");
var DS = require("../../../../lib/dropdown-select.cjs");
var DP = require("../../../../lib/date-picker.cjs");
var NF = require("../../../../lib/number-field.cjs");

var FormDialog = staged.createStagedDialog({
  maskClass: "wbsal-mask",
  dialogClass: "wbsal-modal",
  displayName: "SalaryFormDialog",
  ariaLabelOf: function (props) { return props["aria-label"] || props.title; },
  header: function (props) {
    var h = props.h;
    var C = props.C;
    return h(
      "div",
      { className: "wbsal-form-head" },
      h(
        "div",
        null,
        h("div", { className: "wbsal-eyebrow" }, props.eyebrow || ""),
        h("h3", null, props.title),
      ),
      h(
        C.Btn,
        { h: h, kind: "ghost", onClick: props.onClose, disabled: !!props.submitting },
        "关闭",
      ),
    );
  },
  closeOnEscape: function (props) { return !props.submitting; },
  closeOnMask: function (props) { return !props.submitting; },
});

function renderModal(h, React, C, F, props, state, actions, opts) {
  var form = state.form;
  if (!form) return null;
  var lang = props.lang;
  var computed = F.totals(form.values);
  var lockedGross = form.lockGross;
  var items = opts.items || [];
  var sameDayCount = items.filter(function (item) { return item.payDate === form.payDate && item.id !== form.id; }).length;

  function amountRules(key) {
    return actions.amountRules(key, lang);
  }

  function amountInput(key, disabled) {
    return h(NF.NumberField, {
      h: h, lang: lang, wide: true, className: "wbsal-amount",
      value: form.values[key], disabled: disabled, hint: false,
      min: amountRules(key).min, step: 0.01, allowEmpty: true, ariaLabel: F.LABELS[key],
      onDraft: function (raw) { actions.setValue(key, raw); actions.markAmount(key, NF.validateNumber(raw, amountRules(key)).ok); },
      onCommit: function (next) { actions.setValue(key, next === null ? "" : String(next)); actions.markAmount(key, true); },
    });
  }

  function groupsBlock(hh, groups) {
    return hh("div", { className: "wbsal-steps-groups" }, groups.map(function (group) {
      return hh("div", { key: group.id, className: "wbsal-form-group" },
        hh("div", { className: "wbsal-group-head" },
          hh("div", { className: "wbsal-group-title" }, group.title),
          hh("span", null, group.hint)),
        hh("div", { className: "wbsal-form-grid" }, group.keys.map(function (key) {
          return hh(C.Field, { key: key, h: hh, label: F.LABELS[key] }, amountInput(key, false));
        })));
    }));
  }

  function firstBadAmount() {
    var keys = F.KEYS;
    for (var i = 0; i < keys.length; i += 1) {
      var check = NF.validateNumber(form.values[keys[i]], amountRules(keys[i]));
      if (!check.ok) return { key: keys[i], error: check.error };
    }
    return null;
  }

  return h(FormDialog, {
    h: h,
    React: React,
    C: C,
    title: form.mode === "edit" ? "编辑工资" : "记一笔工资",
    eyebrow: form.mode === "edit" ? "EDIT RECORD" : "NEW RECORD",
    initialStep: props.initialStep,
    submitting: state.saving,
    error: state.msg && state.msg.kind === "error" ? state.msg.text : "",
    // 紧凑/窄档铺整屏：遮罩变背景、头固定、body 唯一滚动、底栏常驻。
    sheet: !!opts.sheet,
    footerExtra: state.closeAsk
      ? h("div", { className: "wbsal-close-confirm" },
        h("span", { className: "wbsal-confirm-text" }, "还有未保存的改动"),
        h(C.Btn, { h: h, onClick: function () { actions.setCloseAsk(false); } }, "继续编辑"),
        h(C.Btn, { h: h, kind: "danger", onClick: function () { actions.closeForm(true); } }, "放弃改动"))
      : null,
    onClose: state.saving ? null : actions.closeForm,
    onSubmit: function () { actions.submit(lang); },
    submitText: form.mode === "edit" ? "保存修改" : "保存",
    cancelText: "取消",
    nextText: "下一步",
    backText: "上一步",
    steps: [
      {
        key: "basic",
        label: "基础信息",
        hint: "日期与归属",
        render: function (hh) {
          return hh("div", { className: "wbsal-form-meta" },
            hh(C.Field, { h: hh, label: "到账日" },
              hh(DP.DatePicker, { React: React, h: hh, prefix: "wbsal", lang: lang, label: "到账日", value: form.payDate, onChange: function (next) { actions.setField("payDate", next); } })),
            hh(C.Field, { h: hh, label: "结算方式" },
              hh(DS.Select, { className: "wbsal-input", value: form.cycle, onChange: function (e) { actions.setField("cycle", e.target.value); } },
                hh("option", { value: "monthly" }, "月结"), hh("option", { value: "daily" }, "日结"))),
            hh(C.Field, { h: hh, label: "用工类型" },
              hh(DS.Select, { className: "wbsal-input", value: form.employmentType, onChange: function (e) { actions.setField("employmentType", e.target.value); } },
                F.EMPLOYMENT_TYPES.map(function (t) { return hh("option", { key: t.value || "none", value: t.value }, t.label); }))),
            hh(C.Field, { h: hh, label: "工资所属期" },
              hh((form.incomePeriod ? form.incomePeriod.length === 10 : form.cycle === "daily") ? DP.DatePicker : DP.MonthPicker, {
                React: React, h: hh, prefix: "wbsal", lang: lang, label: "工资所属期",
                placeholder: "未归属", value: form.incomePeriod || "",
                onChange: function (next) { actions.setField("incomePeriod", next); },
              })),
            hh(C.Field, { h: hh, label: "备注" },
              hh("input", { className: "wbsal-input", value: form.note, onChange: function (e) { actions.setField("note", e.target.value); } })));
        },
      },
      {
        key: "amount",
        label: "金额明细",
        hint: "按分组填收入与扣款",
        render: function (hh) { return groupsBlock(hh, F.GROUPS); },
        validate: function () {
          var bad = firstBadAmount();
          return bad ? F.LABELS[bad.key] + "：" + bad.error : "";
        },
      },
      {
        key: "summary",
        label: "汇总确认",
        hint: "默认按明细实时计算",
        render: function (hh) {
          return hh("div", { className: "wbsal-steps-groups" },
            hh("div", { className: "wbsal-form-group" },
              hh("div", { className: "wbsal-group-head" },
                hh("div", { className: "wbsal-group-title" }, "汇总"),
                hh("span", null, "默认按明细实时计算，也可以直接改")),
              hh("div", { className: "wbsal-form-grid" },
                hh(C.Field, { h: hh, label: "应发税前工资" }, amountInput("grossPay", lockedGross)),
                hh(C.Field, { h: hh, label: "实发工资" }, amountInput("netPay", false)))),
            sameDayCount > 0 ? hh(C.Notice, { h: hh, text: "该日已有 " + sameDayCount + " 笔记录；保存会新增一条，不会覆盖。" }) : null,
            hh("div", { className: "wbsal-summary" },
              hh("div", null, hh("span", null, "收入合计"), hh("b", null, F.money(computed.income))),
              hh("div", null, hh("span", null, "税前扣款"), hh("b", null, F.money(computed.preTax))),
              hh("div", null, hh("span", null, "社保公积金"), hh("b", null, F.money(computed.social))),
              hh("div", null, hh("span", null, "个税+税后"), hh("b", null, F.money(computed.tax))),
              hh("div", null, hh("span", null, "应发"), hh("b", null, F.money(F.num(form.values.grossPay)))),
              hh("div", null, hh("span", null, "实发"), hh("b", null, F.money(F.num(form.values.netPay)))),
              lockedGross ? hh("div", { className: "wbsal-lock" },
                hh("span", { className: "wbsal-muted" }, "这条历史记录只有汇总值，应发已锁定，避免被明细重算清零。"),
                hh(C.Btn, { h: hh, onClick: actions.recalcFromDetail }, "按明细重算")) : null));
        },
      },
    ],
  });
}

module.exports = { renderModal: renderModal };
