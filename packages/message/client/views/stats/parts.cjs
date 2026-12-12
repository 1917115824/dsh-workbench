"use strict";

/**
 * 统计页共用件：KPI、趋势、级别/来源分布、口径面板。
 *
 * 三档窄屏与宽档都从这里取块，差别只在每档壳把它们摆成几列：
 * 窄档 KPI 两列 + 趋势单列，紧凑/中档把级别与来源并排，宽档恢复桌面网格。
 */

var charts = require("../../../../lib/stats-charts.cjs");
var createButton = require("../../../../lib/button.cjs");
var icons = require("../../ui/icons.cjs");

var CH = charts.makeCharts("wbmx");
var Btn = createButton({ prefix: "wbm", Icon: icons.Icon });

var RANGES = [
  { days: 7, key: "7d" },
  { days: 14, key: "14d" },
  { days: 30, key: "30d" },
  { days: 90, key: "90d" },
];

function fmt(tpl, vars) {
  var out = String(tpl || "");
  Object.keys(vars || {}).forEach(function (key) {
    out = out.split("{" + key + "}").join(String(vars[key]));
  });
  return out;
}

function kpis(m, opts) {
  var o = opts || {};
  var d = m.data || {};
  var totals = d.totals || { total: 0, unread: 0, read: 0 };
  var oldest = d.oldestUnread && d.oldestUnread.createdAt ? CH.dateText(d.oldestUnread.createdAt) : "—";
  var items = [
    { key: "total", label: m.t.statTotal, value: totals.total, hint: m.t.kpiTotalHint },
    { key: "unread", label: m.t.statUnread, value: totals.unread, tone: totals.unread > 0 ? "warn" : null, hint: m.t.kpiUnreadHint },
    { key: "read", label: m.t.statRead, value: totals.read, hint: m.t.kpiReadHint },
    { key: "oldest", label: m.t.statOldest, value: oldest, hint: m.t.kpiOldestHint },
  ];
  var h = m.h;
  return items.map(function (item) {
    return h(CH.Kpi, {
      key: item.key,
      label: item.label,
      value: item.value,
      tone: item.tone || null,
      hint: o.hint === false ? null : item.hint,
      lang: m.lang,
    });
  });
}

function trend(m, props) {
  var p = props || {};
  var data = (m.data && m.data.trend) || [];
  var h = m.h;
  return h(CH.Card, {
    title: m.t.trend ? fmt(m.t.trend, { days: m.days }) : m.t.statsTitle,
    note: m.t.trendHint,
    span: p.span || 0,
    children: h(CH.Trend, {
      data: data,
      series: [{ key: "count", label: m.t.statTotal, color: "var(--dsw-alias-state-business-primary)" }],
      lang: m.lang,
      height: p.height || 180,
      emptyText: m.t.noData,
    }),
  });
}

function levelCard(m, props) {
  var p = props || {};
  var rows = ((m.data && m.data.byLevel) || []).map(function (row) {
    return {
      key: row.level,
      label: (m.t.level && m.t.level[row.level]) || row.level,
      value: row.total,
      title: row.total + " / " + row.unread,
    };
  });
  var h = m.h;
  return h(CH.Card, {
    title: m.t.byLevel,
    span: p.span || 0,
    children: h(CH.BarList, { data: rows, lang: m.lang }),
  });
}

function sourceCard(m, props) {
  var p = props || {};
  var rows = ((m.data && m.data.bySource) || []).map(function (row) {
    return { key: row.source, label: row.source, value: row.total };
  });
  var h2 = m.h;
  return h2(CH.Card, {
    title: m.t.bySource,
    span: p.span || 0,
    children: rows.length ? h2(CH.BarList, { data: rows, lang: m.lang }) : h2(CH.Empty, { text: m.t.noSource }),
  });
}

/** 空载 / 错误 / 加载三态：三档窄屏共用同一套块，不各写一份。 */
function stateBlock(m, opts) {
  var h = m.h;
  var o = opts || {};
  if (m.loading && !m.data) {
    return h("div", { className: "wbm-stats-state", key: "state" }, [
      h(CH.Skeleton, {}),
      h("div", { className: "wbm-muted", key: "tx" }, m.t.loading),
    ]);
  }
  if (m.error) {
    return h("div", { className: "wbm-stats-state", key: "state" },
      h(CH.ErrorBar, { message: m.t.loadFail + "：" + m.error, retryLabel: m.t.retry, onRetry: function () { m.actions.refresh(); } }));
  }
  if (!m.data || !(m.data.totals && m.data.totals.total)) {
    return h("div", { className: "wbm-stats-state", key: "state" }, [
      h(CH.Empty, { text: m.t.noData, key: "e" }),
      h("div", { className: "wbm-empty-hint", key: "h" }, o.hint || m.t.emptyHint),
    ]);
  }
  return null;
}

/** 口径面板：口径入口只进这里，页面上不再常驻分段控件。 */
function openRange(m) {
  var h = m.h;
  m.panels.push({
    id: "range",
    kind: "bottom",
    title: m.t.statRange,
    subtitle: m.t.rangeHint,
    render: function (ctx) {
      return h("div", { className: "wbm-sheet" }, [
        h("div", { className: "wbm-chip-row", key: "chips" }, RANGES.map(function (range) {
          return h("button", {
            key: range.key,
            type: "button",
            className: "wbm-chip" + (m.days === range.days ? " is-on" : ""),
            "aria-pressed": m.days === range.days ? "true" : "false",
            onClick: function () {
              m.actions.setDays(range.days);
              ctx.close();
            },
          }, fmt(m.t.days, { n: range.days }));
        })),
        h("div", { className: "wbm-sheet-foot", key: "foot" },
          h(Btn, {
            key: "close",
            onClick: function () { ctx.close(); },
          }, m.t.close)),
      ]);
    },
  });
}

module.exports = {
  CH: CH,
  Btn: Btn,
  RANGES: RANGES,
  fmt: fmt,
  kpis: kpis,
  trend: trend,
  levelCard: levelCard,
  sourceCard: sourceCard,
  stateBlock: stateBlock,
  openRange: openRange,
};
