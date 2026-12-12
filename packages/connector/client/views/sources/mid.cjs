"use strict";
// 来源中档（760–899）：左边紧凑来源行、右边选中来源详情，列表与详情并存的桌面形态。
// 不再用抽屉看配置：错误全文、调度、凭据状态都在右列直接可见，重跑在行内。
var C = require("../../ui/common.cjs");
var S = require("../../shared/session.cjs");
var P = require("../../shared/parts.cjs");
var SP = require("../../shared/source-panels.cjs");
var PS = require("../../../../lib/panel-host.cjs");

module.exports = function SourcesMid(props) {
  var h = props.h, React = props.React, api = props.api, lang = props.lang || "zh";
  var s = S.useSession(React, api);
  var pair = S.useViewState(React, api, "sources", { status: "all", q: "", selected: "", scroll: 0 });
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
  var confirmS = React.useState(null);
  var delBusyS = React.useState(false);
  var listRef = React.useRef(null);
  React.useEffect(function () {
    if (listRef.current) listRef.current.scrollTop = vs.scroll || 0;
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
  // 未选不自动选中：右栏空态提示「选中左侧来源」，避免误导（默认选中像既定结论）。
  var selected = visible.filter(function (x) {
    return x.id === vs.selected;
  })[0] || null;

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
        patch({ selected: "" });
        S.setNotice(api, { tone: "ok", text: "已删除「" + src.name + "」，本机条目保留" });
      },
      function (e) {
        delBusyS[1](false);
        S.setNotice(api, { tone: "error", text: C.errText(e) });
      },
    );
  }

  var list;
  if (q.error && !q.hasData) {
    list = h(P.ErrorState, { h: h, React: React, lang: lang, error: q.error, onRetry: q.refresh });
  } else if (q.loading && !q.hasData) {
    list = h(P.LoadingState, { h: h, React: React, lang: lang });
  } else if (!visible.length) {
    list = h(P.EmptyState, {
      h: h,
      React: React,
      lang: lang,
      title: rows.length ? "没有符合筛选的来源" : "还没有来源",
      description: rows.length ? "换一个状态，或清除筛选看全部来源。" : "新建一个 RSS 或 Webhook 来源，运行一次后这里会显示健康状态。",
      actionLabel: rows.length ? "清除筛选" : "新建来源",
      onAction: rows.length ? function () { patch({ status: "all" }); } : function () { PANELS.openEdit(null); },
    });
  } else {
    list = h("div", { className: "wbc-src-rows", ref: listRef, onScroll: function (e) { vs.scroll = e.currentTarget.scrollTop; } }, visible.map(function (src) {
      var st = P.statusOf(src);
      var state = src.state || {};
      var running = !!s.running[src.id];
      var on = selected && selected.id === src.id;
      return h("div", {
        key: src.id,
        className: "wbc-src-row",
        "data-status": st.key,
        "data-active": on ? "1" : "0",
        role: "button",
        tabIndex: 0,
        onClick: function () { patch({ selected: src.id }); },
        onKeyDown: function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); patch({ selected: src.id }); } },
      }, [
        h("span", { key: "d", className: "wbc-src-dot", "data-tone": st.tone, "aria-hidden": "true" }),
        h("span", { key: "n", className: "wbc-src-row-name" }, src.name),
        h("span", { key: "s", className: "wbc-src-row-state" }, st.label),
        h("span", { key: "t", className: "wbc-src-row-time" }, P.shortTime(state.lastRunAt, lang)),
        Number(state.failCount) > 0 ? h("span", { key: "f", className: "wbc-src-row-fail" }, state.failCount + " 次") : null,
        h(C.Btn, {
          key: "r",
          h: h,
          className: "wbc-row-run",
          disabled: running,
          onClick: function (e) { e.stopPropagation(); runOne(src); },
        }, running ? "…" : "重跑"),
      ]);
    }));
  }

  var detail;
  if (!selected) {
    detail = h("div", { className: "wbc-src-detail-empty" }, h(C.Empty, { h: h, text: "选中左侧来源查看详情" }));
  } else {
    var dstate = selected.state || {};
    var dst = P.statusOf(selected);
    var lastRun = P.lastRunOf(latestRuns, selected.id);
    detail = h("div", { className: "wbc-src-detail" }, [
      h("div", { key: "h", className: "wbc-src-detail-head" }, [
        h("span", { key: "d", className: "wbc-src-dot", "data-tone": dst.tone, "aria-hidden": "true" }),
        h("strong", { key: "n", className: "wbc-src-detail-name" }, selected.name),
        h("span", { key: "s", className: "wbc-src-detail-state" }, dst.label),
      ]),
      dstate.lastError ? h("pre", { key: "e", className: "wbc-src-detail-error" }, dstate.lastError) : null,
      h("dl", { key: "m", className: "wbc-detail-list" }, [
        h("div", { key: "drv", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "类型"), h("dd", { key: "v" }, selected.driver || "—")]),
        h("div", { key: "sch", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "调度"), h("dd", { key: "v" }, selected.scheduleSec ? "每 " + selected.scheduleSec + " 秒" : "仅手动/推送")]),
        h("div", { key: "sink", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "投递"), h("dd", { key: "v" }, selected.sink === "message" ? "投递到消息" : "只入库")]),
        h("div", { key: "sec", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "凭据"), h("dd", { key: "v" }, dstate.secretId ? "已绑定" : "未绑定")]),
        h("div", { key: "last", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "上次运行"), h("dd", { key: "v" }, P.shortTime(dstate.lastRunAt, lang) + (lastRun ? " · 新增 " + (lastRun.inserted || 0) + " 条" : ""))]),
        h("div", { key: "next", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "下次运行"), h("dd", { key: "v" }, dstate.nextRunAt ? P.shortTime(dstate.nextRunAt, lang) : "—")]),
        h("div", { key: "fail", className: "wbc-detail-row" }, [h("dt", { key: "k" }, "连续失败"), h("dd", { key: "v" }, (dstate.failCount || 0) + " 次")]),
      ]),
      h("div", { key: "a", className: "wbc-src-detail-acts" }, [
        h(C.Btn, { key: "run", h: h, kind: "primary", disabled: !!s.running[selected.id], onClick: function () { runOne(selected); } }, s.running[selected.id] ? "运行中…" : "重跑"),
        h(C.Btn, { key: "edit", h: h, onClick: function () { PANELS.openEdit(selected); } }, "编辑"),
        h(C.Btn, { key: "runs", h: h, onClick: function () { PANELS.openActions(selected); } }, "运行记录"),
        h(C.Btn, { key: "del", h: h, kind: "danger", onClick: function () { confirmS[1](selected); } }, "删除"),
      ]),
      h(C.Json, { key: "cfg", h: h, value: selected.config }),
    ]);
  }

  var page = h("div", { className: "wbc-wrap wbc-narrow-page" }, [
    h(P.TopBar, {
      key: "bar",
      h: h,
      title: "来源",
      sub: sum.failed ? sum.failed + " 个失败" : "全部正常",
      actions: [
        h(C.Btn, { key: "s", h: h, "aria-label": "搜索来源", onClick: PANELS.openSearch }, "搜索"),
        h(C.Btn, { key: "f", h: h, className: vs.status !== "all" ? "is-on" : undefined, onClick: PANELS.openFilter }, vs.status !== "all" ? "筛选 · 已筛选" : "筛选"),
        h(C.Btn, { key: "n", h: h, kind: "primary", onClick: function () { PANELS.openEdit(null); } }, "新建来源"),
        h(C.Btn, { key: "r", h: h, "aria-label": "刷新来源", onClick: q.refresh }, "刷新"),
      ],
    }),
    h(P.NoticeBar, { key: "notice", h: h, C: C, notice: s.notice, onDismiss: function () { S.setNotice(api, null); } }),
    q.error && q.hasData ? h(C.Notice, { key: "err", h: h, kind: "error", text: q.error }) : null,
    h("div", { key: "split", className: "wbc-src-split" }, [list, detail]),
  ]);

  return h("div", { className: "wbc-shell wbc-sources-mid" }, [
    h(PS.PanelHost, { key: "panels", h: h, React: React, store: ps }, page),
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
