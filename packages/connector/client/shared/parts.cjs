"use strict";
// connector 窄屏的共用零件：状态推导、排序、时间格式与四类业务块
// （来源健康卡 / 运行时间线条目 / 内容卡 / 顶栏与状态位）。
// 只做展示与事件回调，状态一律由 session.cjs 保存，壳换掉也不会丢。
var R = require("react");
var CL = require("../../../lib/card-list.cjs");
var SP = require("../../../lib/state-panel.cjs");
var Overlay = require("../../../lib/overlay.cjs");

var h0 = R.createElement;

// 共享浮层外壳只建一次，避免每次渲染都换组件类型导致对话框重新挂载。
var ConfirmBase = Overlay({ React: R, maskClass: "wbcov-mask", dialogClass: "wbcov-dialog" });

function pad2(n) {
  return n < 10 ? "0" + n : "" + n;
}

function dateOf(ts) {
  return ts ? new Date(ts) : null;
}

/** 短时间：今天只给时:分，跨天补月-日；没有值给破折号。 */
function shortTime(ts, lang) {
  var d = dateOf(ts);
  if (!d || isNaN(d.getTime())) return "—";
  var now = new Date();
  var hm = pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()) return hm;
  return lang === "en" ? d.getMonth() + 1 + "/" + d.getDate() + " " + hm : d.getMonth() + 1 + "月" + d.getDate() + "日 " + hm;
}

function dayKey(ts) {
  var d = dateOf(ts);
  if (!d || isNaN(d.getTime())) return "unknown";
  return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
}

function dayLabel(ts, lang) {
  var d = dateOf(ts);
  if (!d || isNaN(d.getTime())) return "未知时间";
  var now = new Date();
  var start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  var that = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  var diff = Math.round((start - that) / 86400000);
  if (diff === 0) return "今天";
  if (diff === 1) return "昨天";
  return lang === "en" ? d.getMonth() + 1 + "/" + d.getDate() : d.getMonth() + 1 + "月" + d.getDate() + "日";
}

function duration(run) {
  if (!run || !run.startedAt) return "";
  var end = run.finishedAt || 0;
  if (!end) return "";
  var ms = end - run.startedAt;
  if (ms < 0) return "";
  if (ms < 1000) return ms + "ms";
  if (ms < 60000) return (ms / 1000).toFixed(1) + "s";
  return Math.round(ms / 60000) + "min";
}

function triggerLabel(t) {
  if (t === "schedule") return "定时";
  if (t === "manual") return "手动";
  if (t === "webhook") return "推送";
  return t || "—";
}

function runTone(status) {
  if (status === "error") return "danger";
  if (status === "running") return "warn";
  return "ok";
}

function runStatusLabel(status) {
  if (status === "error") return "失败";
  if (status === "running") return "进行中";
  if (status === "ok") return "成功";
  return status || "—";
}

/**
 * 来源健康状态：停用优先（用户主动关掉，不该报红），其次看上次运行结果，
 * 从未运行过是「未运行」。失败状态是首屏排序的唯一依据。
 */
function statusOf(src) {
  var st = (src && src.state) || {};
  if (src && src.enabled === false) return { key: "paused", tone: "muted", label: "已暂停" };
  if (st.lastStatus === "error") return { key: "error", tone: "danger", label: "失败" };
  if (st.lastStatus === "ok" || st.lastRunAt) return { key: "ok", tone: "ok", label: "正常" };
  return { key: "never", tone: "warn", label: "未运行" };
}

var RANK = { error: 0, never: 1, ok: 2, paused: 3 };

/** 失败置顶 → 未运行 → 正常 → 暂停；同组按上次运行时间倒序。 */
function sortSources(list) {
  return (list || []).slice().sort(function (a, b) {
    var ra = RANK[statusOf(a).key];
    var rb = RANK[statusOf(b).key];
    if (ra !== rb) return ra - rb;
    var ta = (a.state && a.state.lastRunAt) || 0;
    var tb = (b.state && b.state.lastRunAt) || 0;
    return tb - ta;
  });
}

function summarize(sources) {
  var list = sources || [];
  var failed = list.filter(function (x) {
    return statusOf(x).key === "error";
  }).length;
  var paused = list.filter(function (x) {
    return statusOf(x).key === "paused";
  }).length;
  return { total: list.length, failed: failed, paused: paused, ok: list.length - failed - paused };
}

function sourceNameOf(sources, id) {
  var hit = (sources || []).filter(function (x) {
    return x.id === id;
  })[0];
  return hit ? hit.name : String(id || "").slice(0, 8);
}

function filterSources(sources, filter) {
  var list = sources || [];
  if (filter && filter.status && filter.status !== "all") {
    list = list.filter(function (x) {
      return statusOf(x).key === filter.status;
    });
  }
  return list;
}

function runsSorted(runs) {
  return (runs || []).slice().sort(function (a, b) {
    return (b.startedAt || 0) - (a.startedAt || 0);
  });
}

function lastRunOf(runs, sourceId) {
  var list = runsSorted(runs);
  for (var i = 0; i < list.length; i++) if (list[i].sourceId === sourceId) return list[i];
  return null;
}

/** 时间线按天分组；输入已按时间倒序，保持原顺序。 */
function groupRunsByDay(runs, lang) {
  var groups = [];
  var byKey = {};
  runsSorted(runs).forEach(function (r) {
    var key = dayKey(r.startedAt);
    if (!byKey[key]) {
      byKey[key] = { key: key, label: dayLabel(r.startedAt, lang), items: [] };
      groups.push(byKey[key]);
    }
    byKey[key].items.push(r);
  });
  return groups;
}

function sourceLastAdd(src, run) {
  if (!run) return "";
  var n = Number(run.inserted) || 0;
  if (run.status === "error") return "上次运行失败";
  return "上次新增 " + n + " 条";
}

function itemTone(item) {
  return item && item.url ? "accent" : "neutral";
}

function itemBadge(item) {
  return { text: item && item.url ? "可打开" : "仅摘要", tone: itemTone(item) };
}

function withinDays(ts, days) {
  if (!days || days === "all") return true;
  if (!ts) return false;
  return Date.now() - ts <= days * 86400000;
}

/** 顶栏：标题 + 右侧动作（搜索/筛选/刷新）。窄屏只用一层。 */
function TopBar(props) {
  var h = props.h;
  return h("div", { className: "wbc-narrow-bar" }, [
    h("div", { key: "t", className: "wbc-narrow-heading" }, [
      h("strong", { key: "s", className: "wbc-narrow-title" }, props.title),
      props.sub ? h("span", { key: "u", className: "wbc-narrow-sub" }, props.sub) : null,
    ]),
    h("div", { key: "a", className: "wbc-narrow-actions" }, props.actions || []),
  ]);
}

function NoticeBar(props) {
  var h = props.h, C = props.C;
  var n = props.notice;
  if (!n || !n.text) return null;
  return h("div", { className: "wbc-narrow-notice wbc-notice " + (n.tone === "ok" ? "ok" : "error") }, [
    h("span", { key: "t", className: "wbc-narrow-notice-text" }, n.text),
    h(C.Btn, { key: "x", h: h, className: "wbc-narrow-notice-x", "aria-label": "关闭提示", onClick: props.onDismiss }, "关闭"),
  ]);
}

/**
 * 来源健康卡：失败卡左侧有一条 danger 竖线、状态点用 danger，且排序保证它排第一。
 * 卡片本体复用共享 Card（状态点/徽标/meta/动作区），这里只加失败原因的就地展开。
 */
function SourceCard(props) {
  var h = props.h, C = props.C, src = props.src;
  var st = props.status || statusOf(src);
  var state = src.state || {};
  var running = !!props.running;
  var open = !!props.expanded;
  var meta = ["上次 " + shortTime(state.lastRunAt, props.lang), props.lastRun ? sourceLastAdd(src, props.lastRun) : "还没有运行记录", state.failCount ? "连续失败 " + state.failCount + " 次" : ""].concat(props.extraMeta || []);
  var actions = [
    h(C.Btn, {
      key: "run",
      h: h,
      className: "wbc-src-run" + (st.key === "error" ? " danger" : ""),
      disabled: running,
      onClick: function (e) {
        e.stopPropagation();
        props.onRun(src);
      },
    }, running ? "运行中…" : "重跑"),
    h(C.Btn, {
      key: "more",
      h: h,
      className: "wbc-src-more",
      "aria-label": "更多操作",
      onClick: function (e) {
        e.stopPropagation();
        props.onMore(src);
      },
    }, "⋯"),
  ];
  var body = null;
  if (st.key === "error" && state.lastError) {
    body = h("div", {
      className: "wbc-src-error" + (open ? " is-open" : ""),
      onClick: function (e) {
        e.stopPropagation();
        props.onToggle(src.id);
      },
    }, [
      h("span", { key: "t", className: "wbc-src-error-text" }, state.lastError),
      h("span", { key: "h", className: "wbc-src-error-hint" }, open ? "收起" : "展开"),
    ]);
  }
  return h("div", { className: "wbc-src-card", "data-status": st.key }, h(CL.Card, {
    h: h,
    title: src.name,
    dot: st.tone,
    badges: [{ text: st.label, tone: st.tone }, { text: src.driver || "—", tone: "neutral" }],
    meta: meta,
    body: body,
    actions: actions,
    density: props.density || "D2",
    className: "wbc-src-card-inner",
  }));
}

/** 运行时间线的一条：时间 + 状态点 + 摘要 + 耗时/条数；点开就地展开，长文才 push。 */
function RunItem(props) {
  var h = props.h, C = props.C, run = props.run, open = !!props.open;
  var tone = runTone(run.status);
  var dur = duration(run);
  var meta = [
    triggerLabel(run.trigger),
    "抓取 " + (Number(run.fetched) || 0),
    "新增 " + (Number(run.inserted) || 0),
    "更新 " + (Number(run.updated) || 0),
    "跳过 " + (Number(run.skipped) || 0),
    dur ? "耗时 " + dur : "",
  ];
  var detail = null;
  if (open) {
    detail = h("div", { className: "wbc-run-detail" }, [
      h("div", { key: "m", className: "wbc-run-detail-meta" }, meta.join(" · ")),
      run.error ? h("div", { key: "e", className: "wbc-run-error" }, run.error) : null,
      h("div", { key: "a", className: "wbc-run-detail-actions" },
        run.error && run.error.length > 120 && props.onOpenDetail
          ? h(C.Btn, { h: h, className: "wbc-run-full", onClick: function (e) { e.stopPropagation(); props.onOpenDetail(run); } }, "全文")
          : null,
        run.status === "error" && props.onRerun ? h(C.Btn, { h: h, kind: "danger", onClick: function (e) { e.stopPropagation(); props.onRerun(run); } }, "重跑这条来源") : null),
    ]);
  }
  return h("div", { className: "wbc-run", "data-status": run.status || "ok" }, [
    h("button", {
      key: "line",
      type: "button",
      className: "wbc-run-line",
      "aria-expanded": open ? "true" : "false",
      onClick: function () { props.onToggle(run.id); },
    }, [
      h("span", { key: "t", className: "wbc-run-time" }, shortTime(run.startedAt, props.lang)),
      h("span", { key: "d", className: "wbc-run-dot", "data-tone": tone, "aria-hidden": "true" }),
      h("span", { key: "m", className: "wbc-run-main" }, [
        h("span", { key: "s", className: "wbc-run-title" }, (props.sourceName ? props.sourceName + " · " : "") + runStatusLabel(run.status)),
        h("span", { key: "x", className: "wbc-run-meta" }, [
          "新增 " + (Number(run.inserted) || 0),
          "抓取 " + (Number(run.fetched) || 0),
          dur ? "耗时 " + dur : "",
        ].filter(Boolean).join(" · ")),
      ]),
      h("span", { key: "c", className: "wbc-run-chevron", "aria-hidden": "true" }, open ? "⌃" : "⌄"),
    ]),
    detail,
  ]);
}

/** 内容清单的一条：标题 + 来源 + 时间 + 状态；详情整屏 push。 */
function ItemCard(props) {
  var h = props.h;
  var item = props.item;
  return h(CL.Card, {
    h: h,
    title: item.title || "（无标题）",
    meta: [item.sourceName || "未知来源", shortTime(item.publishedAt || item.fetchedAt, props.lang)],
    badges: [itemBadge(item)],
    body: item.summary ? h("div", { className: "wbc-item-sum" }, item.summary) : null,
    density: props.density || "D2",
    className: "wbc-item-card",
    onClick: function () { props.onOpen(item); },
  });
}

function EmptyState(props) {
  return props.h(SP.StatePanel, {
    h: props.h,
    React: props.React,
    kind: "empty",
    prefix: "wbc",
    lang: props.lang,
    title: props.title,
    description: props.description,
    actionLabel: props.actionLabel,
    onAction: props.onAction,
    className: props.className,
  });
}

function ErrorState(props) {
  return props.h(SP.StatePanel, {
    h: props.h,
    React: props.React,
    kind: "error",
    prefix: "wbc",
    lang: props.lang,
    title: props.title || "加载失败",
    description: props.description || props.error,
    retryLabel: props.retryLabel || "重试",
    onRetry: props.onRetry,
    className: props.className,
  });
}

function LoadingState(props) {
  return props.h(SP.StatePanel, {
    h: props.h,
    React: props.React,
    kind: "skeleton",
    prefix: "wbc",
    lang: props.lang,
    className: props.className,
  });
}

/** 删除/危险动作确认：共享浮层外壳 + 明确的后果说明，不用 window.confirm。 */
function ConfirmDialog(props) {
  var h = props.h, C = props.C;
  return h(ConfirmBase, {
    React: props.React,
    title: props.title,
    onClose: props.busy ? function () {} : props.onCancel,
    closeOnMask: !props.busy,
    closeOnEscape: !props.busy,
  }, [
    h("div", { key: "head", className: "wbcov-head" }, [
      h("strong", { key: "t" }, props.title),
      h(C.Btn, { key: "x", h: h, "aria-label": "关闭", onClick: props.onCancel }, "关闭"),
    ]),
    h("div", { key: "body", className: "wbcov-body" }, props.children),
    h("div", { key: "foot", className: "wbcov-foot" }, [
      h(C.Btn, { key: "c", h: h, onClick: props.onCancel, disabled: props.busy }, "取消"),
      h(C.Btn, { key: "d", h: h, kind: "danger", onClick: props.onConfirm, disabled: props.busy }, props.busy ? "处理中…" : props.confirmLabel || "确认删除"),
    ]),
  ]);
}

module.exports = {
  shortTime: shortTime,
  dayKey: dayKey,
  dayLabel: dayLabel,
  duration: duration,
  triggerLabel: triggerLabel,
  runTone: runTone,
  runStatusLabel: runStatusLabel,
  statusOf: statusOf,
  sortSources: sortSources,
  summarize: summarize,
  sourceNameOf: sourceNameOf,
  filterSources: filterSources,
  runsSorted: runsSorted,
  lastRunOf: lastRunOf,
  groupRunsByDay: groupRunsByDay,
  withinDays: withinDays,
  itemTone: itemTone,
  itemBadge: itemBadge,
  TopBar: TopBar,
  NoticeBar: NoticeBar,
  SourceCard: SourceCard,
  RunItem: RunItem,
  ItemCard: ItemCard,
  EmptyState: EmptyState,
  ErrorState: ErrorState,
  LoadingState: LoadingState,
  ConfirmDialog: ConfirmDialog,
};
