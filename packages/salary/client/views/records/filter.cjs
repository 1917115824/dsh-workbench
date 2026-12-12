"use strict";
/**
 * 记录页筛选面板：底部抽屉（lib/sheet.cjs 的 SheetSurface）+ 两组分段单选。
 * 改动只落本地 draft，点底栏按钮才提交——避免每点一次筛选就发一次请求；
 * 关掉面板不改筛选。宽档工具条上的下拉仍直接改筛选，两条路径共用同一个 setFilters。
 */
var sheet = require("../../../../lib/sheet.cjs");
var DP = require("../../../../lib/date-picker.cjs");
var F = require("../../ui/fields.cjs");

var CYCLE_OPTIONS = [
  { value: "", label: "全部" },
  { value: "monthly", label: "月结" },
  { value: "daily", label: "日结" },
];

// 用工类型第一项在表单里是「未设置」，筛选这里换成「全部」，其余直接复用字段定义。
var EMPLOYMENT_OPTIONS = [{ value: "", label: "全部" }].concat(
  F.EMPLOYMENT_TYPES.slice(1).map(function (item) { return { value: item.value, label: item.label }; }),
);

function pad2(n) { return n < 10 ? "0" + n : String(n); }

function monthKeyOf(year, month) { return year + "-" + pad2(month); }

function shiftMonthKey(delta) {
  var now = new Date();
  var month = now.getMonth() + delta;
  var year = now.getFullYear() + Math.floor(month / 12);
  month = ((month % 12) + 12) % 12;
  return monthKeyOf(year, month + 1);
}

/** 日期区间预设：点一下填两个月份，进阶再自己选。 */
var RANGE_PRESETS = [
  { key: "all", label: "全部", from: function () { return ""; }, to: function () { return ""; } },
  { key: "this", label: "本月", from: function () { return shiftMonthKey(0); }, to: function () { return shiftMonthKey(0); } },
  { key: "prev", label: "上月", from: function () { return shiftMonthKey(-1); }, to: function () { return shiftMonthKey(-1); } },
  { key: "quarter", label: "近三月", from: function () { return shiftMonthKey(-2); }, to: function () { return shiftMonthKey(0); } },
];

function optionRow(h, label, options, value, onPick) {
  return h(
    "div",
    { className: "wbsal-sheet-group" },
    h("div", { className: "wbsal-sheet-label" }, label),
    h(
      "div",
      { className: "wbsal-metric wbsal-metric-wrap", role: "group", "aria-label": label },
      options.map(function (option) {
        return h("button", {
          key: option.value || "all",
          type: "button",
          className: value === option.value ? "on" : "",
          "aria-pressed": value === option.value,
          onClick: function () { onPick(option.value); },
        }, option.label);
      }),
    ),
  );
}

/**
 * 渲染筛选抽屉。
 * ctx: { h, React, C, open, draft: {cycle, employmentType}, changed, total,
 *        setDraft, onClose, onApply }
 */
function renderFilterSheet(ctx) {
  if (!ctx.open) return null;
  var h = ctx.h;
  var C = ctx.C;
  var draft = ctx.draft;
  var applyText = ctx.changed ? "应用筛选" : "看 " + ctx.total + " 笔";
  var setDraft = ctx.setDraft;
  function patchDraft(patch) {
    setDraft(function (prev) { return Object.assign({}, prev, patch); });
  }
  function presetOn(preset) { return draft.from === preset.from() && draft.to === preset.to(); }
  return h(
    "div",
    {
      className: "wbsal-sheet-mask",
      // 点遮罩空白处关闭；抽屉内部的按下事件不会冒泡到同一点（target 不同）。
      onMouseDown: function (event) {
        if (event.target === event.currentTarget) ctx.onClose();
      },
    },
    h(
      sheet.SheetSurface,
      {
        h: h,
        React: ctx.React,
        title: "筛选",
        onClose: ctx.onClose,
        footer: h(
          "div",
          { className: "wbsal-sheet-foot" },
          h(C.Btn, {
            h: h,
            onClick: function () { setDraft({ cycle: "", employmentType: "", from: "", to: "" }); },
          }, "清空"),
          h(C.Btn, { h: h, kind: "primary", onClick: ctx.onApply }, applyText),
        ),
      },
      optionRow(h, "结算方式", CYCLE_OPTIONS, draft.cycle, function (value) {
        // 用函数式更新：同一帧内连点两个分组时，闭包里的 draft 是旧值，
        // 直接合并会互相覆盖。
        ctx.setDraft(function (prev) { return Object.assign({}, prev, { cycle: value }); });
      }),
      optionRow(h, "用工类型", EMPLOYMENT_OPTIONS, draft.employmentType, function (value) {
        setDraft(function (prev) { return Object.assign({}, prev, { employmentType: value }); });
      }),
      h("div", { className: "wbsal-sheet-group" },
        h("div", { className: "wbsal-sheet-label" }, "发薪月区间"),
        h("div", { className: "wbsal-metric wbsal-metric-wrap", role: "group", "aria-label": "发薪月区间预设" },
          RANGE_PRESETS.map(function (preset) {
            return h("button", {
              key: preset.key,
              type: "button",
              className: presetOn(preset) ? "on" : "",
              "aria-pressed": presetOn(preset),
              onClick: function () { patchDraft({ from: preset.from(), to: preset.to() }); },
            }, preset.label);
          })),
        h("div", { className: "wbsal-sheet-range" },
          h("span", { className: "wbsal-sheet-range-tip" }, "从"),
          h(DP.MonthPicker, {
            h: h, React: ctx.React, prefix: "wbsal", lang: ctx.lang, value: draft.from, max: draft.to,
            label: "起始月", onChange: function (value) { patchDraft({ from: value }); },
          }),
          h("span", { className: "wbsal-sheet-range-tip" }, "到"),
          h(DP.MonthPicker, {
            h: h, React: ctx.React, prefix: "wbsal", lang: ctx.lang, value: draft.to, label: "结束月",
            onChange: function (value) { patchDraft({ to: value }); },
          }))),
      h("p", { className: "wbsal-sheet-note" }, "年度在顶栏常驻；区间与年度叠加生效，点「应用筛选」才发请求。"),
    ),
  );
}

module.exports = { renderFilterSheet: renderFilterSheet, CYCLE_OPTIONS: CYCLE_OPTIONS, EMPLOYMENT_OPTIONS: EMPLOYMENT_OPTIONS };
