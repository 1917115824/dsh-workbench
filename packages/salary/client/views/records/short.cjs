"use strict";
/**
 * 工资记录页 · 矮屏壳（高 ≤560px 且宽 ≥760px）。
 *
 * 与中档同一套表格，但头区压成一行（月份条与三数汇总并排）、行高收紧、顶栏不再重复标题。
 * 只压缩尺寸，不改结构；结构差异由变体声明承担。
 */
var controller = require("./controller.cjs");
var parts = require("./parts.cjs");
var frame = require("./frame.cjs");
var drawers = require("./drawers.cjs");
var icons = require("../../ui/icons.cjs");

module.exports = function RecordsShort(props) {
  var h = props.h;
  var React = props.React;
  var C = require("../../ui/common.cjs");
  var F = require("../../ui/fields.cjs");
  var ctrl = controller.useRecords(React, props);
  var state = ctrl.state;
  var actions = ctrl.actions;

  var drawer = drawers.createDrawers(h, C, F, ctrl.panels, {
    state: state,
    actions: actions,
    yearOptions: ctrl.yearOptions,
    detailKind: "bottom",
    lang: props.lang,
  });

  var toolbar = h("div", { className: "wbsal-v2-head wbsal-v2-head-short" },
    parts.v2Topbar(h, C, {
      title: "工资记录",
      yearLabel: state.filter.year ? state.filter.year + " 年" : "全部年份",
      onYear: drawer.openYearPanel,
      onFilter: actions.openFilters,
      filterOpen: state.filterOpen,
      filterCount: ctrl.activeFilters.length,
      onCreate: actions.openCreate,
    }),
    h("div", { className: "wbsal-v2-brief" },
      parts.monthStrip(h, React, C, F, {
        months: ctrl.months,
        month: ctrl.month,
        onPick: actions.selectMonth,
        onStep: actions.stepMonth,
      }),
      parts.summaryBar(h, C, F, { summary: ctrl.summary, monthLabel: F.monthLabel(ctrl.month) })));

  var body;
  if (state.list.loading) body = parts.skeleton(h);
  else if (state.list.error) body = parts.errorBlock(h, C, state.list.error, actions.loadList);
  else if (!ctrl.items.length) {
    body = parts.emptyBlock(h, C, icons, {
      hasFilter: ctrl.hasFilter,
      onClear: function () { actions.setFilter({ year: "", cycle: "", employmentType: "", from: "", to: "" }); },
      onCreate: actions.openCreate,
    });
  } else if (!ctrl.monthItems.length) {
    body = h("div", { className: "wbsal-v2-empty" },
      h("b", null, F.monthLabel(ctrl.month) + "还没有记录"),
      h("p", null, "用月份条换一个月，或点右上角记一笔。"));
  } else {
    body = parts.v2Table(h, C, F, {
      items: ctrl.monthItems,
      lang: props.lang,
      openId: state.openId,
      savingId: ctrl.savingId,
      confirmId: state.confirmId,
      onToggle: actions.toggleOpen,
      onEdit: actions.openEdit,
      onRemove: actions.remove,
      onConfirm: actions.setConfirm,
      onCancelConfirm: function () { actions.setConfirm(""); },
      onAmount: function (id, raw) { actions.inlineAmount(id, raw, props.lang); },
    });
  }

  return frame.frame(h, React, C, F, {
    ctrl: ctrl,
    props: props,
    toolbar: toolbar,
    body: body,
    shellClass: "wbsal-shell-short",
    sheetForm: true,
    lang: props.lang,
  });
};
