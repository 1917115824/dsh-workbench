"use strict";
// 面板内容：筛选、更多样式、排序与更多、批量导入。
//
// 全部走 `panel-host` 的面板栈：能改草稿或改一个标量条件的进 `bottom`，
// 只有「批量导入」替换整个屏结构（`full` + `hideBase`）。这里不开第二个抽屉。

var SP = require("../../../lib/state-panel.cjs");
var storeMod = require("./store.cjs");
var form = require("./form.cjs");
var copy = require("../ui/copy.cjs");

function footRow(h, children) {
  return h("div", { className: "wbdm-panel-foot" }, children);
}

function choiceRow(h, label, options, value, onPick) {
  return h("div", { className: "wbdm-choice" }, [
    h("span", { key: "l", className: "wbdm-choice-label" }, label),
    h("div", { key: "o", className: "wbdm-choice-opts" }, options.map(function (option) {
      return h("button", {
        key: option.value === "" ? "all" : option.value,
        type: "button",
        className: "wbdm-choice-btn" + (String(value) === String(option.value) ? " on" : ""),
        "aria-pressed": String(value) === String(option.value) ? "true" : "false",
        onClick: function () { onPick(option.value); },
      }, option.label);
    })),
  ]);
}

/** 筛选底面板：关键词 / 模式 / 颜色 / 泳道；底部「重置 + 查看 N 条」。 */
function filterPanel(ctx) {
  var h = ctx.h;
  var React = ctx.React;
  var t = ctx.t || {};
  var store = ctx.store;
  return {
    id: "filter",
    kind: "bottom",
    title: t.filterTitle || "筛选弹幕",
    height: "62%",
    render: function (panel) {
      var state = store.state;
      var f = state.filter;
      var count = store.visibleRows().length;
      var tones = [{ value: "", label: t.modeAll || "全部" }].concat(storeMod.TONES.map(function (tone) {
        return { value: tone, label: (t.tones && t.tones[tone]) || tone };
      }));
      var bands = [{ value: "", label: t.modeAll || "全部" }].concat(storeMod.BANDS.filter(Boolean).map(function (band) {
        return { value: band, label: (t.bands && t.bands[band]) || band };
      }));
      return [
        h("div", { key: "kw", className: "wbdm-panel-sec" }, [
          h("label", { key: "l", className: "wbdm-label", htmlFor: "wbdm-filter-kw" }, t.filterKeyword || "关键词"),
          h("input", {
            key: "i",
            id: "wbdm-filter-kw",
            className: "wbdm-input",
            type: "search",
            value: f.keyword || "",
            placeholder: t.filterKeywordHint || "按内容搜索",
            onChange: function (event) { store.setFilter({ keyword: event.target.value }); },
          }),
        ]),
        h("div", { key: "mode", className: "wbdm-panel-sec" },
          choiceRow(h, t.filterMode || "状态", [
            { value: "all", label: t.modeAll || "全部" },
            { value: "enabled", label: t.modeOn || "启用" },
            { value: "paused", label: t.modeOff || "暂停" },
          ], f.mode || "all", function (next) { store.setFilter({ mode: next }); })),
        h("div", { key: "tone", className: "wbdm-panel-sec" },
          choiceRow(h, t.filterTone || "颜色", tones, f.tone || "", function (next) { store.setFilter({ tone: next }); })),
        h("div", { key: "band", className: "wbdm-panel-sec" },
          choiceRow(h, t.filterBand || "泳道", bands, f.band || "", function (next) { store.setFilter({ band: next }); })),
        h("div", { key: "foot", className: "wbdm-panel-actions" }, [
          h("button", {
            key: "reset",
            type: "button",
            className: "wbdm-btn ghost",
            onClick: function () { store.resetFilter(); },
          }, t.filterReset || "重置"),
          h("button", {
            key: "view",
            type: "button",
            className: "wbdm-btn primary",
            onClick: function () {
              store.setPage(1);
              panel.close();
            },
          }, copy.fmt(t.filterView || "查看 {n} 条", { n: count })),
        ]),
      ];
    },
  };
}

/** 更多样式：低频字段（字重/字体/透明度/速度/泳道/前缀/权重），关掉不丢草稿。 */
function stylePanel(ctx) {
  var h = ctx.h;
  var React = ctx.React;
  var t = ctx.t || {};
  var store = ctx.store;
  return {
    id: "style",
    kind: "bottom",
    title: t.moreStyle || "更多样式",
    subtitle: t.moreTitle || "改完立即在预览区生效",
    height: "87%",
    render: function () {
      return h("div", { className: "wbdm-panel-sec" }, h(form.MoreFields, {
        h: h,
        t: t,
        lang: store.state.lang,
        draft: store.state.draft,
        columns: 2,
        onPatch: function (field, value) { store.patch(field, value); },
      }));
    },
  };
}

/** 排序与更多：排序就地三选一，下面挂低频入口（选择模式 / 批量导入 / 刷新）。 */
function morePanel(ctx) {
  var h = ctx.h;
  var React = ctx.React;
  var t = ctx.t || {};
  var store = ctx.store;
  return {
    id: "more",
    kind: "bottom",
    title: t.more || "更多",
    height: "half",
    render: function (panel) {
      var state = store.state;
      var sorts = [
        { value: "order", label: t.sortOrder || "库顺序" },
        { value: "recent", label: t.sortRecent || "最近创建" },
        { value: "text", label: t.sortText || "按文本" },
      ];
      return [
        h("div", { key: "sort", className: "wbdm-panel-sec" },
          choiceRow(h, t.sortTitle || "排序", sorts, state.sort || "order", function (next) { store.setSort(next); })),
        h("div", { key: "rows", className: "wbdm-panel-list" }, [
          h("button", {
            key: "sel",
            type: "button",
            className: "wbdm-panel-row",
            onClick: function () {
              panel.close();
              store.enterSelect();
            },
          }, t.selectMode || "选择模式"),
          h("button", {
            key: "imp",
            type: "button",
            className: "wbdm-panel-row",
            onClick: function () {
              panel.close();
              ctx.onImport();
            },
          }, t.importTitle || "批量导入"),
          h("button", {
            key: "ref",
            type: "button",
            className: "wbdm-panel-row",
            onClick: function () {
              panel.close();
              store.refresh();
            },
          }, t.refresh || "刷新列表"),
        ]),
        h("p", { key: "hint", className: "wbdm-hint-line" }, t.desktopStatus || ""),
      ];
    },
  };
}

/** 批量导入：整页 push（full + hideBase），一屏只有「粘贴 → 校验 → 导入」。 */
function importPanel(ctx) {
  var h = ctx.h;
  var React = ctx.React;
  var t = ctx.t || {};
  var store = ctx.store;
  return {
    id: "import",
    kind: "full",
    hideBase: true,
    title: t.importTitle || "批量导入",
    subtitle: t.importHint || "一行一条，导入前会先校验",
    render: function (panel) {
      var draft = React.useState("");
      var text = draft[0];
      var setText = draft[1];
      var busy = React.useState(false);
      var parsed = store.parseImport(text);
      return [
        h("div", { key: "body", className: "wbdm-import" }, [
          h("textarea", {
            key: "ta",
            className: "wbdm-textarea wbdm-import-area",
            value: text,
            rows: 8,
            placeholder: t.importPlaceholder || "一行一条弹幕",
            "aria-label": t.importTitle || "批量导入",
            onChange: function (event) { setText(event.target.value); },
          }),
          h("div", { key: "sum", className: "wbdm-import-sum" },
            copy.fmt(t.importPreview || "可导入 {n} 条", { n: parsed.records.length })),
          parsed.errors.length
            ? h("ul", { key: "err", className: "wbdm-import-errs", role: "alert" }, parsed.errors.slice(0, 12).map(function (item) {
              return h("li", { key: item.line + item.text }, item.text);
            }))
            : null,
          !parsed.records.length && !parsed.errors.length
            ? h(SP.StatePanel, {
              key: "empty",
              h: h,
              React: React,
              kind: "empty",
              lang: store.state.lang,
              title: t.importEmpty || "还没有内容",
              description: t.importHint || "一行一条，导入前会先校验",
            })
            : null,
        ]),
        h("div", { key: "foot", className: "wbdm-panel-actions" }, [
          h("button", {
            key: "back",
            type: "button",
            className: "wbdm-btn ghost",
            onClick: function () { panel.close(); },
          }, t.back || "返回"),
          h("button", {
            key: "go",
            type: "button",
            className: "wbdm-btn primary",
            disabled: !parsed.records.length || busy[0] ? true : undefined,
            onClick: function () {
              busy[1](true);
              store.commitImport(parsed.records).then(function (ok) {
                busy[1](false);
                if (ok) panel.close();
              });
            },
          }, busy[0] ? (t.saving || "导入中…") : copy.fmt(t.importConfirm || "导入 {n} 条", { n: parsed.records.length })),
        ]),
      ];
    },
  };
}

module.exports = {
  filterPanel: filterPanel,
  stylePanel: stylePanel,
  morePanel: morePanel,
  importPanel: importPanel,
  footRow: footRow,
  choiceRow: choiceRow,
};
