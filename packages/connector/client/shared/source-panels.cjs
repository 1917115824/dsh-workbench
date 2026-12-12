"use strict";
// 来源页四个面板的统一构造：筛选（bottom）、搜索（full）、动作（bottom）、
// 单来源运行记录（bottom→replace）、编辑（full）、删除确认（overlay）。
// 各档壳只决定主平面怎么排，抽屉的层级与关闭落回保持一致。
var C = require("../ui/common.cjs");
var S = require("./session.cjs");
var P = require("./parts.cjs");
var PN = require("./panels.cjs");
var SE = require("./source-editor.cjs");

var STATUS_OPTIONS = [
  { key: "all", label: "全部来源" },
  { key: "error", label: "失败" },
  { key: "never", label: "未运行" },
  { key: "ok", label: "正常" },
  { key: "paused", label: "已暂停" },
];

/** 单来源运行记录面板正文：时间线，不是表格。 */
function SourceRunsPanel(props) {
  var h = props.h, React = props.React, api = props.api;
  var q = S.useQuery(React, api, "connector.runList", { limit: 50 });
  if (q.loading && !q.hasData) return h(P.LoadingState, { h: h, React: React, lang: props.lang });
  if (q.error && !q.hasData) return h(P.ErrorState, { h: h, React: React, error: q.error, onRetry: q.refresh });
  var runs = P.runsSorted((q.data && q.data.runs) || []).filter(function (r) {
    return r.sourceId === props.sourceId;
  });
  if (!runs.length) {
    return h(P.EmptyState, {
      h: h,
      React: React,
      lang: props.lang,
      title: "这个来源还没有运行记录",
      description: "点「重跑」运行一次后，记录会出现在这里。",
    });
  }
  return h("div", { className: "wbc-timeline" }, runs.map(function (r) {
    return h(P.RunItem, { key: r.id, h: h, C: C, run: r, lang: props.lang, open: false, onToggle: function () {} });
  }));
}

/**
 * ctx: { h, React, api, ps, vs, patch, lang, confirmS, onEditSaved }
 * 面板里读的 vs 是同一个对象，筛选变化后重新打开看到的是最新值。
 */
function createSourcePanels(ctx) {
  var h = ctx.h, React = ctx.React, api = ctx.api, ps = ctx.ps, vs = ctx.vs, patch = ctx.patch;

  function openFilter() {
    ps.push({
      id: "filter",
      kind: "bottom",
      title: "筛选来源",
      subtitle: "按健康状态收窄",
      height: "half",
      render: function (c) {
        return h("div", { className: "wbc-sheet-wrap" }, [
          h(PN.OptionSheet, {
            key: "o",
            h: h,
            C: C,
            React: React,
            value: { status: vs.status },
            groups: [{ key: "status", title: "按状态", options: STATUS_OPTIONS }],
            onPick: function (g, key) {
              patch({ status: key });
              c.close();
            },
          }),
          h("div", { key: "f", className: "wbc-sheet-foot" },
            h(C.Btn, { h: h, onClick: function () { patch({ status: "all" }); c.close(); } }, "清除筛选")),
        ]);
      },
    });
  }

  function openSearch() {
    ps.push({
      id: "search",
      kind: "full",
      title: "搜索来源",
      hideBase: true,
      height: "large",
      render: function (c) {
        return h(PN.SearchSheet, {
          h: h,
          C: C,
          React: React,
          value: vs.q,
          label: "来源名称",
          placeholder: "输入来源名称",
          onSubmit: function (v) { patch({ q: v }); c.close(); },
          onClear: function () { patch({ q: "" }); },
        });
      },
    });
  }

  function openEdit(src) {
    ps.push({
      id: "edit:" + (src && src.id ? src.id : "new"),
      kind: "full",
      title: src && src.id ? "编辑来源" : "新建来源",
      hideBase: true,
      height: "large",
      render: function (c) {
        return h(SE, {
          h: h,
          React: React,
          api: api,
          source: src && src.id ? src : null,
          onSaved: function () {
            c.close();
            if (ctx.onEditSaved) ctx.onEditSaved();
          },
          onCancel: function () { c.close(); },
        });
      },
    });
  }

  function openActions(src) {
    ps.push({
      id: "actions:" + src.id,
      kind: "bottom",
      title: src.name,
      subtitle: P.statusOf(src).label,
      height: "half",
      render: function (c) {
        return h(PN.SourceActions, {
          h: h,
          C: C,
          React: React,
          src: src,
          lastRunText: P.shortTime((src.state || {}).lastRunAt, ctx.lang),
          onEdit: function () {
            ps.closeAll();
            openEdit(src);
          },
          onRuns: function () {
            ps.replace({
              id: "runs:" + src.id,
              kind: "bottom",
              title: "运行记录 · " + src.name,
              height: "72%",
              render: function () {
                return h(SourceRunsPanel, { h: h, React: React, api: api, lang: ctx.lang, sourceId: src.id });
              },
            });
          },
          onPause: function () {
            var next = src.enabled === false;
            S.updateSource(api, src.id, { enabled: next }).then(
              function () {
                c.close();
                S.setNotice(api, { tone: "ok", text: (next ? "已启用「" : "已暂停「") + src.name + "」" });
              },
              function (e) { S.setNotice(api, { tone: "error", text: C.errText(e) }); },
            );
          },
          onDelete: function () {
            ps.closeAll();
            if (ctx.confirmS) ctx.confirmS[1](src);
          },
        });
      },
    });
  }

  return { openFilter: openFilter, openSearch: openSearch, openEdit: openEdit, openActions: openActions };
}

module.exports = { createSourcePanels: createSourcePanels, SourceRunsPanel: SourceRunsPanel, STATUS_OPTIONS: STATUS_OPTIONS };
