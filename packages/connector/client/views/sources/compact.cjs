"use strict";
// 来源紧凑档（520–759）：两列健康卡。比窄档多给「下次运行 / 连续失败」，卡片改用 D3，
// 主平面仍是健康度而不是配置；编辑与运行记录仍然走面板。
var C = require("../../ui/common.cjs");
var S = require("../../shared/session.cjs");
var P = require("../../shared/parts.cjs");
var SP = require("../../shared/source-panels.cjs");
var PS = require("../../../../lib/panel-host.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");

module.exports = function SourcesCompact(props) {
  var h = props.h, React = props.React, api = props.api, lang = props.lang || "zh";
  var s = S.useSession(React, api);
  var pair = S.useViewState(React, api, "sources", { status: "all", q: "", expanded: "", scroll: 0 });
  var vs = pair[0], patch = pair[1];
  var q = S.useQuery(React, api, "connector.sourceList", { q: vs.q });
  var runQ = S.useQuery(React, api, "connector.runList", { limit: 50 });
  S.useQuery(React, api, "connector.driverList", {});
  S.useQuery(React, api, "vault.secretList", {});
  var ps = S.panelsOf(api, "sources");
  var tick = React.useState(0);
  React.useEffect(function () {
    return ps.subscribe(function () {
      tick[1](function (n) {
        return n + 1;
      });
    });
  }, [ps]);
  var pageRef = React.useRef(null);
  React.useEffect(function () {
    if (pageRef.current) pageRef.current.scrollTop = vs.scroll || 0;
  }, []);
  var confirmS = React.useState(null);

  var PANELS = SP.createSourcePanels({
    h: h,
    React: React,
    api: api,
    ps: ps,
    vs: vs,
    patch: patch,
    lang: lang,
    confirmS: confirmS,
  });

  var all = (q.data && q.data.sources) || [];
  var rows = P.sortSources(all);
  var visible = P.filterSources(rows, { status: vs.status });
  var sum = P.summarize(rows);
  var latestRuns = (runQ.data && runQ.data.runs) || [];

  function runOne(src) {
    S.runSource(api, src).catch(function () {});
  }

  var body;
  if (q.error && !q.hasData) {
    body = h(P.ErrorState, { h: h, React: React, lang: lang, error: q.error, onRetry: q.refresh });
  } else if (q.loading && !q.hasData) {
    body = h(P.LoadingState, { h: h, React: React, lang: lang });
  } else if (!rows.length) {
    body = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: "还没有来源",
      description: "新建一个 RSS 或 Webhook 来源，运行一次后这里会显示健康状态。",
      actionLabel: "新建来源",
      onAction: function () { PANELS.openEdit(null); },
    });
  } else if (!visible.length) {
    body = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: "没有符合筛选的来源",
      description: "换一个状态，或清除筛选看全部来源。",
      actionLabel: "清除筛选",
      onAction: function () { patch({ status: "all" }); },
    });
  } else {
    body = h("div", { className: "wbc-src-grid wbc-src-grid-2" }, visible.map(function (src) {
      var st = P.statusOf(src);
      var state = src.state || {};
      return h(P.SourceCard, {
        key: src.id,
        h: h,
        C: C,
        src: src,
        status: st,
        lang: lang,
        lastRun: P.lastRunOf(latestRuns, src.id),
        running: !!s.running[src.id],
        expanded: vs.expanded === src.id,
        extraMeta: [
          state.nextRunAt ? "下次 " + P.shortTime(state.nextRunAt, lang) : "仅手动/推送",
          "连续失败 " + (state.failCount || 0) + " 次",
        ],
        onRun: runOne,
        onMore: PANELS.openActions,
        onToggle: function (id) { patch({ expanded: vs.expanded === id ? "" : id }); },
        density: "D3",
      });
    }));
  }

  var summary = h("div", { className: "wbc-src-summary", "data-tone": sum.failed ? "danger" : "ok" }, [
    h("strong", { key: "t" }, sum.failed ? sum.failed + " 个来源失败" : "全部正常"),
    h("span", { key: "s" }, sum.total + " 个来源 · " + sum.ok + " 正常" + (sum.paused ? " · " + sum.paused + " 暂停" : "")),
  ]);

  var page = h("div", {
    className: "wbc-wrap wbc-narrow-page",
    ref: pageRef,
    onScroll: function (e) { vs.scroll = e.currentTarget.scrollTop; },
  }, [
    h(P.TopBar, {
      key: "bar",
      h: h,
      title: "来源",
      sub: sum.ok + "/" + sum.total + " 正常",
      actions: [
        h(C.Btn, { key: "s", h: h, "aria-label": "搜索来源", onClick: PANELS.openSearch }, "搜索"),
        h(C.Btn, { key: "f", h: h, className: vs.status !== "all" ? "is-on" : undefined, onClick: PANELS.openFilter }, vs.status !== "all" ? "筛选 · 已筛选" : "筛选"),
        h(C.Btn, { key: "r", h: h, "aria-label": "刷新来源", onClick: q.refresh }, "刷新"),
      ],
    }),
    h(P.NoticeBar, { key: "notice", h: h, C: C, notice: s.notice, onDismiss: function () { S.setNotice(api, null); } }),
    q.error && q.hasData ? h(C.Notice, { key: "err", h: h, kind: "error", text: q.error }) : null,
    summary,
    body,
    h("div", { key: "gap", className: "wbc-narrow-gap" }),
  ]);

  return h("div", { className: "wbc-shell wbc-sources-compact" }, [
    h(PS.PanelHost, { key: "panels", h: h, React: React, store: ps }, page),
    h(SB.StickyBar, {
      key: "bottom",
      h: h,
      React: React,
      flow: "fixed",
      actions: [
        { key: "create", label: "新建来源", onClick: function () { PANELS.openEdit(null); } },
        { key: "runall", label: s.runningAll ? "运行中…" : "运行全部", primary: true, onClick: function () { S.runAll(api, rows).catch(function () {}); } },
      ],
    }),
  ]);
};
