"use strict";
// 统计窄档（≤759）：KPI 两列（概览数字不再铺成一长列），趋势单列复用 lib/stats-charts；
// 统计口径与「最近一次运行」放进底面板，主平面只回答「现在什么状态」。
var C = require("../../ui/common.cjs");
var S = require("../../shared/session.cjs");
var P = require("../../shared/parts.cjs");
var PS = require("../../../../lib/panel-host.cjs");
var charts = require("../../stats/charts.cjs");

module.exports = function StatsNarrow(props) {
  var h = props.h, React = props.React, api = props.api, lang = props.lang || "zh";
  var st = S.useQuery(React, api, "connector.stats", {});
  var runQ = S.useQuery(React, api, "connector.runList", { limit: 100 });
  var srcQ = S.useQuery(React, api, "connector.sourceList", {});
  var srcList = (srcQ.data && srcQ.data.sources) || [];
  var ps = S.panelsOf(api, "stats");
  var tick = React.useState(0);
  React.useEffect(function () {
    return ps.subscribe(function () {
      tick[1](function (n) {
        return n + 1;
      });
    });
  }, [ps]);
  var ch = React.useMemo(function () {
    return charts.makeCharts("wbc");
  }, []);

  var d = st.data || {};
  var runs = P.runsSorted((runQ.data && runQ.data.runs) || []).slice().reverse(); // 时间正序，喂趋势
  var now = Date.now();
  var trend = [];
  for (var i = 6; i >= 0; i--) {
    var t = now - i * 86400000;
    var dt = new Date(t);
    var key = dt.getFullYear() + "-" + (dt.getMonth() + 1) + "-" + dt.getDate();
    var sum = 0;
    runs.forEach(function (r) {
      var rt = new Date(r.startedAt);
      if (rt.getFullYear() + "-" + (rt.getMonth() + 1) + "-" + rt.getDate() === key) sum += Number(r.inserted) || 0;
    });
    trend.push({ key: key, label: (dt.getMonth() + 1) + "/" + dt.getDate(), inserted: sum });
  }
  var trendTotal = trend.reduce(function (n, x) { return n + x.inserted; }, 0);

  function openMeta() {
    ps.push({
      id: "stats-meta",
      kind: "bottom",
      title: "统计口径",
      height: "62%",
      render: function () {
        return h("div", { className: "wbc-sheet" }, [
          h("p", { key: "a" }, "来源数只算未删除的来源；启用中只算开启的来源。"),
          h("p", { key: "b" }, "已抓取内容只算本机保留的条目，来源删除后条目仍会保留。"),
          h("p", { key: "c" }, "错误来源按每个来源最近一次运行是否失败计数，暂停的来源不计入错误。"),
          h("p", { key: "d" }, "趋势按每次运行实际新增条数累加，最多看最近 7 天。"),
        ]);
      },
    });
  }

  var kpis = h("div", { className: "wbc-kpi-grid" }, [
    h(ch.Kpi, { key: "s", label: "来源", value: Number(d.sources) || 0, icon: "list", lang: lang }),
    h(ch.Kpi, { key: "e", label: "错误来源", value: Number(d.errorSources) || 0, tone: Number(d.errorSources) ? "danger" : "", icon: "database", lang: lang, hint: Number(d.errorSources) ? "需要处理" : "全部正常" }),
    h(ch.Kpi, { key: "i", label: "已抓取内容", value: Number(d.items) || 0, icon: "inbox", lang: lang }),
    h(ch.Kpi, { key: "a", label: "启用中", value: Number(d.enabled) || 0, icon: "activity", lang: lang }),
  ]);

  var body;
  if (st.error && !st.hasData) {
    body = h(P.ErrorState, { h: h, React: React, lang: lang, error: st.error, onRetry: st.refresh });
  } else if (st.loading && !st.hasData) {
    body = h(P.LoadingState, { h: h, React: React, lang: lang });
  } else {
    body = h("div", null, [
      kpis,
      h(ch.Card, {
        key: "trend",
        title: "最近 7 天新增",
        note: trendTotal ? "共 " + trendTotal + " 条" : "还没有新增",
      }, h(ch.Trend, {
          h: h,
          React: React,
          data: trend,
          series: [{ key: "inserted", label: "新增内容" }],
          lang: lang,
          height: 168,
          emptyText: "最近 7 天还没有运行",
        })),
      d.lastRun
        ? h("div", { key: "last", className: "wbc-card wbc-last-run" }, [
            h("strong", { key: "t" }, "最近一次运行"),
            h("p", { key: "m", className: "wbc-sub" }, [
              P.shortTime(d.lastRun.startedAt, lang),
              " · ",
              d.lastRun.status === "error" ? "失败" : d.lastRun.status === "skipped" ? "跳过" : "成功",
              " · ",
              P.sourceNameOf(srcList, d.lastRun.sourceId) || "来源 " + (d.lastRun.sourceId || ""),
            ]),
          ])
        : null,
    ]);
  }

  var page = h("div", { className: "wbc-wrap wbc-narrow-page" }, [
    h(P.TopBar, {
      key: "bar",
      h: h,
      title: "统计",
      sub: d.sources ? d.sources + " 个来源" : "",
      actions: [
        h(C.Btn, { key: "m", h: h, onClick: openMeta }, "口径"),
        h(C.Btn, { key: "r", h: h, "aria-label": "刷新统计", onClick: st.refresh }, "刷新"),
      ],
    }),
    h(P.NoticeBar, { key: "notice", h: h, C: C, notice: S.sessionOf(api).notice, onDismiss: function () { S.setNotice(api, null); } }),
    st.error && st.hasData ? h(C.Notice, { key: "err", h: h, kind: "error", text: st.error }) : null,
    body,
    h("div", { key: "gap", className: "wbc-narrow-gap" }),
  ]);

  return h("div", { className: "wbc-shell wbc-stats-narrow" }, h(PS.PanelHost, { h: h, React: React, store: ps }, page));
};
