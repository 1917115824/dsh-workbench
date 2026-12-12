"use strict";
/**
 * 紧凑/窄档的二级面板：年度、更多操作、单笔明细。
 *
 * 抽屉栈由 records/store.cjs 持有，换壳不丢；本文件只把「当前壳要哪一种抽屉形态」接进来：
 * 窄档明细铺整屏（full），紧凑档明细贴底（bottom）。宽/中/矮档不用抽屉，直接内联展开。
 */
var parts = require("./parts.cjs");

function pickList(h, C, items, current, onPick) {
  return h("div", { className: "wbsal-pick-list" }, items.map(function (item) {
    return h("button", {
      key: item.value || "all",
      type: "button",
      className: "wbsal-pick-item" + (item.value === current ? " on" : ""),
      "aria-pressed": item.value === current,
      onClick: function () { onPick(item.value); },
    }, item.label);
  }));
}

function createDrawers(h, C, F, panels, opts) {
  var state = opts.state;
  var actions = opts.actions;
  var yearOptions = opts.yearOptions;

  function openYearPanel() {
    panels.push({
      id: "year",
      kind: "bottom",
      title: "年份",
      render: function (ctx) {
        return pickList(h, C, yearOptions.map(function (value) {
          return { value: value, label: value ? value + " 年" : "全部年份" };
        }), state.filter.year, function (value) {
          actions.setFilter({ year: value });
          ctx.close();
        });
      },
    });
  }

  function openMorePanel() {
    panels.push({
      id: "more",
      kind: "bottom",
      title: "更多操作",
      render: function (ctx) {
        return h("div", { className: "wbsal-pick-list" },
          h("button", { type: "button", className: "wbsal-pick-item", onClick: function () { ctx.close(); actions.openFilters(); } }, "筛选"),
          h("button", {
            type: "button",
            className: "wbsal-pick-item",
            disabled: !state.filter.cycle && !state.filter.employmentType,
            onClick: function () { actions.setFilter({ cycle: "", employmentType: "" }); ctx.close(); },
          }, "清除筛选"),
          h("button", { type: "button", className: "wbsal-pick-item", onClick: function () { ctx.close(); actions.openCreate(); } }, "记一笔"));
      },
    });
  }

  function drawerInfo(item) {
    return h("div", { className: "wbsal-drawer-info" },
      h("div", null, h("span", { className: "wbsal-muted" }, "到账日"), h("b", null, item.payDate + " · " + F.weekday(item.payDate))),
      h("div", null, h("span", { className: "wbsal-muted" }, "结算方式"), h("b", null, item.cycle === "daily" ? "日结" : "月结")),
      h("div", null, h("span", { className: "wbsal-muted" }, "用工类型"), h("b", null, F.employmentLabel(item.employmentType))),
      h("div", null, h("span", { className: "wbsal-muted" }, "工资所属期"), h("b", null, item.incomePeriod ? F.monthLabel(item.incomePeriod) : "未归属")),
      item.note ? h("div", null, h("span", { className: "wbsal-muted" }, "备注"), h("b", null, item.note)) : null);
  }

  function openDetailPanel(item) {
    panels.push({
      id: "detail-" + item.id,
      kind: opts.detailKind || "full",
      title: F.monthLabel(item.payDate) + " · " + F.money(item.netPay),
      render: function () {
        return h("div", { className: "wbsal-drawer-body" },
          drawerInfo(item),
          parts.detail(h, C, F, item, {
            lang: opts.lang,
            confirmId: state.confirmId,
            detailClass: opts.detailClass,
            onEdit: function (target) {
              panels.pop("detail-" + target.id);
              actions.openEdit(target);
            },
            onRemove: actions.remove,
            onConfirm: actions.setConfirm,
            onCancelConfirm: function () { actions.setConfirm(""); },
          }));
      },
      footer: function (ctx) {
        return h(C.Btn, { h: h, kind: "ghost", onClick: ctx.close }, "关闭");
      },
    });
  }

  return { openYearPanel: openYearPanel, openMorePanel: openMorePanel, openDetailPanel: openDetailPanel };
}

module.exports = { createDrawers: createDrawers };
