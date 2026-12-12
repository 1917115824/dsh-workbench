"use strict";
// 来源窄档（≤519）：一屏一块单列健康度看板。失败来源永远排第一，卡上直接重跑，
// 配置/凭据/JSON 全部移出主平面（编辑走整屏），不在窄屏里压一张管理表单。
var C = require("../../ui/common.cjs");
var S = require("../../shared/session.cjs");
var P = require("../../shared/parts.cjs");
var SP = require("../../shared/source-panels.cjs");
var PS = require("../../../../lib/panel-host.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");

module.exports = function SourcesNarrow(props) {
  var h = props.h, React = props.React, api = props.api, lang = props.lang || "zh";
  var s = S.useSession(React, api);
  var pair = S.useViewState(React, api, "sources", { status: "all", q: "", expanded: "", scroll: 0 });
  var vs = pair[0], patch = pair[1];
  var q = S.useQuery(React, api, "connector.sourceList", { q: vs.q });
  var runQ = S.useQuery(React, api, "connector.runList", { limit: 50 });
  // 预热驱动与凭据：编辑面板打开时直接命中缓存，不再等一次请求。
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
  var confirmS = React.useState(null);
  var delBusyS = React.useState(false);
  var pageRef = React.useRef(null);
  React.useEffect(function () {
    if (pageRef.current) pageRef.current.scrollTop = vs.scroll || 0;
  }, []);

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

  function doDelete() {
    var src = confirmS[0];
    if (!src) return;
    delBusyS[1](true);
    S.deleteSource(api, src).then(
      function () {
        delBusyS[1](false);
        confirmS[1](null);
        S.setNotice(api, { tone: "ok", text: "已删除「" + src.name + "」，本机条目保留" });
      },
      function (e) {
        delBusyS[1](false);
        S.setNotice(api, { tone: "error", text: C.errText(e) });
      },
    );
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
    body = h("div", { className: "wbc-src-list" }, visible.map(function (src) {
      return h(P.SourceCard, {
        key: src.id,
        h: h,
        C: C,
        src: src,
        status: P.statusOf(src),
        lang: lang,
        lastRun: P.lastRunOf(latestRuns, src.id),
        running: !!s.running[src.id],
        expanded: vs.expanded === src.id,
        onRun: runOne,
        onMore: PANELS.openActions,
        onToggle: function (id) { patch({ expanded: vs.expanded === id ? "" : id }); },
        density: "D2",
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

  return h("div", { className: "wbc-shell wbc-sources-narrow" }, [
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
    confirmS[0] ? h(P.ConfirmDialog, {
      key: "confirm",
      h: h,
      C: C,
      React: React,
      title: "删除来源",
      busy: delBusyS[0],
      confirmLabel: "删除来源",
      onCancel: function () { confirmS[1](null); },
      onConfirm: doDelete,
    }, [
      h("p", { key: "p" }, "删除「" + confirmS[0].name + "」后不再抓取与调度；已抓到的内容与运行记录仍保留在本机。"),
      h("p", { key: "q", className: "wbc-muted" }, "这个动作不能撤销，需要时可以重新新建来源。"),
    ]) : null,
  ]);
};
