"use strict";
/**
 * 统计页正文：年度/季度/月度趋势、KPI、社保个税、同比、单笔分布与最近月构成。
 *
 * 与尺寸无关：KPI 列数由壳传 kpiClass，折线左边距由壳传 left；这里不判断宽度。
 * 取数、口径与线开关全部来自 stats/store.cjs。
 */
var chartsLib = require("../../../../lib/stats-charts.cjs");
var disclosureLib = require("../../../../lib/disclosure.cjs");

// Disclosure 是纯渲染件：按 React 实例缓存一次即可。放在模块级而不是渲染函数里，
// 避免「数据先空后有」时 hooks 数量变化（首屏崩溃：Rendered more hooks than previous render）。
var DisclosureCache = null;
function disclosureOf(React) {
  if (!DisclosureCache) DisclosureCache = disclosureLib.createDisclosure(React).Disclosure;
  return DisclosureCache;
}

function build(h, C, F, P, props, ctrl, opts) {
  var st = ctrl.state;
  var actions = ctrl.actions;
  var React = props.React;
  var ch = React.useMemo(function () { return chartsLib.makeCharts("wbsalc"); }, []);
  var data = st.data.payload;
  var year = st.year;
  var basis = st.basis;
  var amount = st.amount;
  var basisLabel = basis === "income" ? "按所属月" : "按到账月";
  var amountLabel = amount === "gross" ? "应发" : "实发";
  var left = opts.left;
  var kpiClass = "wbsal-kpis" + (opts.kpiClass ? " " + opts.kpiClass : "");

  var METRICS = [
    { key: "netPay", label: "实发" },
    { key: "basePay", label: "基本" },
    { key: "performancePay", label: "绩效" },
    { key: "allowance", label: "补贴" },
    { key: "performanceBonus", label: "绩效奖惩" },
    { key: "grossPay", label: "应发" },
  ];
  var metricLabel = "实发";
  METRICS.forEach(function (m) { if (m.key === st.metric) metricLabel = m.label; });

  var monthly = (data && data.monthly) || [];
  var recordedMonths = monthly.filter(function (bucket) { return bucket.records > 0; });

  var LINE_SERIES = [
    { key: "netPay", label: "实发", tone: "s1" },
    { key: "grossPay", label: "应发", tone: "s2" },
    { key: "basePay", label: "基本", tone: "s3" },
    { key: "performancePay", label: "绩效", tone: "s4" },
    { key: "allowance", label: "补贴", tone: "s5" },
    { key: "performanceBonus", label: "绩效奖惩", tone: "s6" },
  ];

  function round2(value) { return Math.round((Number(value) || 0) * 100) / 100; }
  function deductOf(bucket) {
    return round2((Number(bucket.pension) || 0) + (Number(bucket.medical) || 0) + (Number(bucket.unemployment) || 0)
      + (Number(bucket.housingFund) || 0) + (Number(bucket.incomeTax) || 0));
  }
  function seriesValue(m, bucket) {
    if (typeof m.get === "function") return m.get(bucket);
    return Number(bucket[m.key]) || 0;
  }
  var DEDUCT_TOTAL_ALL = round2(((data && data.socialTotal) || 0) + ((data && data.incomeTaxTotal) || 0));
  var DEDUCT_SERIES = F.SOCIAL_KEYS.map(function (key, index) {
    return { key: key, label: F.LABELS[key], tone: "s" + (index + 1) };
  }).concat([
    { key: "incomeTax", label: "个税", tone: "s5" },
    { key: "deductTotal", label: "合计", tone: "sum", get: deductOf },
  ]);

  function monthIndexOf(value) {
    if (typeof value !== "number") return null;
    for (var i = 0; i < recordedMonths.length; i += 1) {
      if (recordedMonths[i].month === value) return i;
    }
    return null;
  }
  function monthOfIndex(index) {
    if (index === null || index === undefined || !recordedMonths[index]) return null;
    return recordedMonths[index].month;
  }

  // 共享 Trend 只认鼠标悬停；触屏要在外层补一次点选。
  function pointerPick(rows, onHover) {
    return function (event) {
      if (event.pointerType === "mouse" || !onHover || !rows.length) return;
      var host = event.currentTarget.getBoundingClientRect();
      var usable = host.width - left - 12;
      if (usable <= 0) return;
      var ratio = (event.clientX - host.left - left) / usable;
      if (ratio < -0.05 || ratio > 1.05) { onHover(null); return; }
      onHover(Math.round(Math.max(0, Math.min(1, ratio)) * (rows.length - 1)));
    };
  }

  var SUM_SERIES = [
    { key: "total", label: "合计", tone: "s1" },
    { key: "max", label: "单笔最高", tone: "s3" },
    { key: "avg", label: "单笔均值", tone: "s2" },
  ];
  var YOY_SERIES = [
    { key: "now", label: year + " 年", tone: "s1" },
    { key: "prior", label: (year - 1) + " 年", tone: "s2" },
  ];

  function flatten(list, suffix) {
    return (list || []).map(function (item) {
      return {
        bucket: item.bucket,
        count: item.count || 0,
        total: Number(item[amount + "Total"] !== undefined ? item[amount + "Total"] : 0) || 0,
        max: Number(item[amount + "Max"] !== undefined ? item[amount + "Max"] : 0) || 0,
        avg: Number(item[amount + "Avg"] !== undefined ? item[amount + "Avg"] : 0) || 0,
        suffix: suffix,
      };
    });
  }
  var yearlyRows = flatten(data && data.yearly, "年");
  var quarterRows = flatten(data && data.quarterly, "");
  var priorByMonth = {};
  ((data && data.priorMonthly) || []).forEach(function (item) { priorByMonth[item.month] = item; });
  var yoyRows = (data && data.monthly || []).map(function (bucket) {
    var prior = priorByMonth[bucket.month] || {};
    return {
      bucket: bucket.period || year + "-" + String(bucket.month).padStart(2, "0"),
      month: bucket.month,
      count: bucket.records || 0,
      now: amount === "gross" ? Number(bucket.grossPay) || 0 : Number(bucket.netPay) || 0,
      prior: amount === "gross" ? Number(prior.grossPay) || 0 : Number(prior.netPay) || 0,
      priorRecords: prior.records || 0,
    };
  }).filter(function (row) { return row.count > 0 || row.prior > 0; });

  function money(v) { return F.money(v); }
  function axisFmt(v) {
    var n = Number(v) || 0;
    if (Math.abs(n) >= 10000) return Number((n / 10000).toFixed(1)) + "万";
    return String(Math.round(n));
  }
  function quarterLabel(bucket) { return String(bucket).replace("-Q", " Q"); }

  var yearNet = Number(data && data.netTotal) || 0;
  var yearGross = Number(data && data.grossTotal) || 0;
  var yearTax = Number(data && data.incomeTaxTotal) || 0;
  var yearSocial = Number(data && data.socialTotal) || 0;
  var yearMax = 0, yearMin = null;
  recordedMonths.forEach(function (bucket) {
    var value = Number(bucket.netPay) || 0;
    if (value > yearMax) yearMax = value;
    if (value > 0 && (yearMin === null || value < yearMin)) yearMin = value;
  });
  var mom = data && data.mom;
  var momText = mom && mom.percent !== null && mom.percent !== undefined
    ? (mom.percent >= 0 ? "+" : "") + mom.percent + "%"
    : "—";

  if (st.data.loading || (data && (data.year !== year || data.basis !== basis))) {
    return h("div", { className: "wbsal-card" }, h(ch.Skeleton, { text: "加载中…" }));
  }
  if (!data) {
    return h("div", { className: "wbsal-card wbsal-empty" },
      h("strong", null, "统计加载失败"),
      h("span", null, st.data.error || "请稍后重试"),
      h("div", { className: "wbsal-empty-actions" }, h(C.Btn, { h: h, onClick: actions.refresh }, "重试")));
  }

  function toggleIn(prop, series) {
    return function (key) { actions.toggle(key, series, prop); };
  }

  var hasYear = data.records > 0;
  var latest = data.latestMonth;
  var latestBreakdown = latest && latest.breakdown ? latest.breakdown : null;
  var deductionTotal = Number(data.deductionTotal) || 0;
  var sections = [];

  // ① 年度趋势：跨全部有记录的年份，不随顶部年份切换而变。
  sections.push(P.trendCard(Object.assign({
    h: h, React: React, CH: ch, lang: props.lang, left: left, strip: !!opts.seriesStrip, title: "年度趋势",
    note: "全部年份 · 三条线均按" + amountLabel,
    series: SUM_SERIES, rows: yearlyRows, visible: st.yearVisible,
    onToggle: toggleIn("yearVisible", SUM_SERIES),
    hover: null, onHover: null,
    fmt: money,
    label: function (row) { return row.bucket + " 年"; },
    tipTitle: function (row) { return row.bucket + " 年 · " + amountLabel; },
    tipRows: function (row) {
      return [
        { key: "total", label: "合计", tone: "s1", value: row.total },
        { key: "max", label: "单笔最高", tone: "s3", value: row.max },
        { key: "avg", label: "单笔均值", tone: "s2", value: row.avg },
      ];
    },
    tipNote: function (row) { return "共 " + row.count + " 笔"; },
    ariaLabel: "年度合计、单笔最高与单笔均值折线图",
    emptyText: "还没有跨年度的工资记录",
    allOffHint: "三条线都关掉了，点上方「合计 / 单笔最高 / 单笔均值」任意一个恢复显示",
    footLeft: "每条线可点上方标签单独开关 · 鼠标移到某一年看合计、最高与均值",
    footRight: "单位：元 · " + basisLabel,
    height: 200,
  }, ctrl.hoverBind("year"))));

  // ② 季度趋势：只画真实有记录的季度，未过完的季度不补 0。
  sections.push(P.trendCard(Object.assign({
    h: h, React: React, CH: ch, lang: props.lang, left: left, strip: !!opts.seriesStrip, title: "季度趋势",
    note: "最近 8 个有记录的季度",
    series: SUM_SERIES, rows: quarterRows, visible: st.quarterVisible,
    onToggle: toggleIn("quarterVisible", SUM_SERIES),
    hover: null, onHover: null,
    fmt: money,
    label: function (row) { return quarterLabel(row.bucket); },
    tipTitle: function (row) { return quarterLabel(row.bucket) + " · " + amountLabel; },
    tipRows: function (row) {
      return [
        { key: "total", label: "合计", tone: "s1", value: row.total },
        { key: "max", label: "单笔最高", tone: "s3", value: row.max },
        { key: "avg", label: "单笔均值", tone: "s2", value: row.avg },
      ];
    },
    tipNote: function (row) { return "共 " + row.count + " 笔"; },
    ariaLabel: "季度合计、单笔最高与单笔均值折线图",
    emptyText: "还没有带日期的工资记录",
    allOffHint: "三条线都关掉了，点上方「合计 / 单笔最高 / 单笔均值」任意一个恢复显示",
    footLeft: "季度按" + (basis === "income" ? "工资所属期" : "到账日期") + "归集 · 未来季度不画 0",
    footRight: "单位：元 · " + amountLabel,
    height: 200,
  }, ctrl.hoverBind("quarter"))));

  if (!hasYear) {
    sections.push(h("div", { key: "empty", className: "wbsal-card wbsal-empty" },
      h("strong", null, year + " 年还没有工资记录"),
      h("span", null, "上面两张跨年度趋势仍按全部历史数据展示；换一个年份或先记一笔工资。")));
    return h("div", { className: "wbsal-stack" }, sections);
  }

  // ③ KPI：金额列在窄档用壳给的类名收敛列数，本文件不判断宽度。
  sections.push(h("div", { key: "kpi", className: kpiClass },
    P.kpi(h, "年度实发合计", money(yearNet), data.records + " 笔 · 覆盖 " + data.months + " 个月"),
    P.kpi(h, "年度应发合计", money(yearGross), "个税 " + money(yearTax) + " · 五险一金 " + money(yearSocial)),
    P.kpi(h, "月均实发", money(data.avgNetPay), "单笔最高 " + money(yearMax)),
    P.kpi(h, "社保与个税", money(DEDUCT_TOTAL_ALL), yearGross ? "占应发 " + Math.round((DEDUCT_TOTAL_ALL / yearGross) * 100) + "%" : "无应发记录"),
    P.kpi(h, "环比上月", momText, data.previousMonth ? F.monthLabel(data.previousMonth.period) + " → " + F.monthLabel((data.latestMonth || {}).period || "") : "暂无上月数据"),
    P.kpi(h, "最高 / 最低单月", money(yearMax) + " / " + money(yearMin === null ? 0 : yearMin), data.peakMonth ? "峰值 " + F.monthLabel(data.peakMonth.period) : "暂无记录")));

  // ④ 月度柱状图：六口径切换。
  sections.push(h("div", { key: "bar", className: "wbsal-card wbsal-section" },
    h("div", { className: "wbsal-section-head" },
      h("h3", null, "月度" + metricLabel + "分布"),
      h("div", { className: "wbsal-section-tools" },
        h("span", { className: "wbsal-section-note" }, "最高 " + (data.peakMonth ? F.monthLabel(data.peakMonth.period) : "—")),
        P.segGroup(h, METRICS.map(function (m) { return [m.key, m.label]; }), st.metric, actions.setMetric, "柱状图口径"))),
    P.barChart({
      h: h, F: F, rows: monthly, value: function (bucket) { return Number(bucket[st.metric]) || 0; },
      metricLabel: metricLabel, basisLabel: basisLabel + " · " + year + " 年",
    })));

  // ⑤ 月度六线：六条线可单独开关。
  sections.push(P.trendCard(Object.assign({
    h: h, React: React, CH: ch, lang: props.lang, left: left, strip: !!opts.seriesStrip, title: "月度趋势对比",
    note: "六条口径线",
    series: LINE_SERIES, rows: recordedMonths, visible: st.visible,
    onToggle: toggleIn("visible", LINE_SERIES),
    fmt: money,
    label: function (row) { return F.monthLabel(row.period || year + "-" + String(row.month).padStart(2, "0")); },
    tipTitle: function (row) { return F.monthLabel(row.period || year + "-" + String(row.month).padStart(2, "0")) + " 收入面"; },
    tipRows: function (row) {
      return LINE_SERIES.map(function (m) { return { key: m.key, label: m.label, tone: m.tone, value: seriesValue(m, row) }; });
    },
    tipNote: function (row) { return "共 " + row.records + " 笔"; },
    ariaLabel: "月度实发/应发/基本/绩效/补贴/绩效奖惩折线图",
    emptyText: year + " 年还没有工资记录",
    allOffHint: "六条线都关掉了，点上方的「实发 / 应发 / 基本 / 绩效 / 补贴 / 绩效奖惩」任意一个恢复显示",
    footLeft: "六条线可单独开关 · 鼠标移到某个月份看该月全部维度",
    footRight: "单位：元 · 仅连接有记录的月份",
    height: 220,
  }, ctrl.hoverBind("month"))));

  // ⑥ 社保与个税：五条分项线 + 合计线。
  sections.push(h("div", { key: "social", className: "wbsal-card wbsal-section" },
    h("div", { className: "wbsal-section-head" },
      h("h3", null, "社保与个税"),
      h("div", { className: "wbsal-section-tools" },
        h("span", { className: "wbsal-section-note" }, "年度合计 " + money(DEDUCT_TOTAL_ALL)),
        P.seriesSwitch(h, DEDUCT_SERIES, st.socialVisible, toggleIn("socialVisible", DEDUCT_SERIES), "社保与个税折线显示开关"))),
    h("div", { className: "wbsal-social" }, F.SOCIAL_KEYS.concat(["incomeTax"]).map(function (key) {
      var value = key === "incomeTax" ? yearTax : Number((data.social || {})[key]) || 0;
      var share = DEDUCT_TOTAL_ALL ? Math.round((value / DEDUCT_TOTAL_ALL) * 100) : 0;
      return h("div", { key: key, className: "wbsal-social-item" },
        h("span", null, F.LABELS[key]),
        h("b", null, money(value)),
        h("em", null, "占社保与个税 " + share + "%"));
    })),
    h("div", { className: "wbsal-linechart", onPointerDown: pointerPick(recordedMonths, function (index) { actions.setHover(monthOfIndex(index), "social"); }) }, h(ch.Trend, {
      data: recordedMonths, series: DEDUCT_SERIES.map(function (m) { return { key: m.key, label: m.label, className: m.tone, color: P.TONE_COLOR[m.tone] }; }),
      lang: props.lang, height: 200, left: left, showLegend: false,
      visible: st.socialVisible, active: monthIndexOf(st.socialHover),
      onHover: function (index) { actions.setHover(monthOfIndex(index), "social"); },
      format: money,
      label: function (row) { return F.monthLabel(row.period || year + "-" + String(row.month).padStart(2, "0")); },
      note: function (row) { return row.records + " 笔"; },
      aria: "月度养老/医疗/失业/公积金/个税折线图",
      emptyText: "还没有社保与个税记录",
    })),
    P.anyShown(DEDUCT_SERIES, st.socialVisible) ? null
      : h("div", { className: "wbsal-chart-hint" }, "所有线都关掉了，点上方「养老 / 医疗 / 失业 / 公积金 / 个税 / 合计」任意一个恢复显示"),
    h("div", { className: "wbsal-chart-foot" },
      h("span", null, "五条分项线 + 合计线可单独开关 · 合计为五项之和"),
      h("span", null, "单位：元 · " + basisLabel))));

  // ⑦ 同比：今年 vs 去年同月。
  sections.push(P.trendCard(Object.assign({
    h: h, React: React, CH: ch, lang: props.lang, left: left, strip: !!opts.seriesStrip, title: "同比对照",
    note: year + " 年 vs " + (year - 1) + " 年",
    series: YOY_SERIES, rows: yoyRows, visible: st.yoyVisible,
    onToggle: toggleIn("yoyVisible", YOY_SERIES),
    fmt: money,
    label: function (row) { return row.month + " 月"; },
    tipTitle: function (row) { return row.month + " 月 · " + amountLabel + "同比"; },
    tipRows: function (row) {
      return [
        { key: "now", label: year + " 年", tone: "s1", value: row.now },
        { key: "prior", label: (year - 1) + " 年", tone: "s2", value: row.prior },
      ];
    },
    tipNote: function (row) { return "今年 " + row.count + " 笔 · 去年 " + row.priorRecords + " 笔"; },
    ariaLabel: "今年与去年同月实发对照折线图",
    emptyText: "这两年都还没有工资记录",
    allOffHint: "两条线都关掉了，点上方年份标签恢复显示",
    footLeft: "去年同月按同口径汇总 · 只画两年里至少有一笔的月份",
    footRight: "单位：元 · " + amountLabel,
    height: 200,
  }, ctrl.hoverBind("yoy"))));

  // ⑧ 单笔分布。
  sections.push(h("div", { key: "dist", className: "wbsal-card wbsal-section" },
    h("div", { className: "wbsal-section-head" },
      h("h3", null, "单笔实发分布"),
      h("span", { className: "wbsal-section-note" }, "共 " + data.records + " 笔")),
    h(ch.Histogram, {
      data: (data.distribution || []).map(function (item) { return { key: item.key, label: item.label, count: item.count || 0 }; }),
      lang: props.lang,
      aria: "单笔实发金额分布直方图",
    }),
    h("div", { className: "wbsal-chart-foot" },
      h("span", null, "按单笔实发金额分五档，档位固定便于跨年对比"),
      h("span", null, "计数单位：笔"))));

  // ⑨ 最近月构成：宽中紧两列占比条；窄档改成单列可展开排行（默认收起，先给标题与合计）。
  if (latest && latestBreakdown) {
    if (opts.ranking) {
      var Disc = disclosureOf(React);
      function rankRows(keys, total) {
        return keys.map(function (key) {
          return { key: key, label: F.LABELS[key], amount: Number(latestBreakdown.fields[key]) || 0 };
        }).filter(function (row) { return row.amount !== 0; })
          .sort(function (a, b) { return Math.abs(b.amount) - Math.abs(a.amount); });
      }
      function rankBody(rows, total, deduction) {
        return h("ul", { className: "wbsal-v2-rank" }, rows.map(function (row) {
          var percent = total ? Math.max(2, Math.min(100, Math.round((Math.abs(row.amount) / total) * 100))) : 0;
          return h("li", { key: row.key, className: "wbsal-v2-rank-row" },
            h("span", { className: "wbsal-v2-rank-name" }, row.label),
            h("span", { className: "wbsal-v2-rank-track" }, h("i", {
              className: "wbsal-v2-rank-fill" + (deduction ? " is-deduction" : ""),
              style: { width: percent + "%" },
            })),
            h("b", { className: "wbsal-v2-rank-value" }, money(row.amount)),
            h("em", { className: "wbsal-v2-rank-pct" }, percent + "%"));
        }));
      }
      sections.push(h("div", { key: "comp", className: "wbsal-card wbsal-section wbsal-v2-rank-card" },
        h("div", { className: "wbsal-section-head" },
          h("h3", null, F.monthLabel(latest.period) + " 构成排行"),
          h("span", { className: "wbsal-section-note" }, "共 " + latest.records + " 笔")),
        h(Disc, { title: "收入项", meta: "合计 " + money(latestBreakdown.income), defaultOpen: true },
          rankBody(rankRows(F.INCOME_KEYS, latestBreakdown.income), latestBreakdown.income, false)),
        h(Disc, { title: "扣款项", meta: "合计 " + money(deductionTotal) },
          rankBody(rankRows(F.PRETAX_KEYS.concat(F.SOCIAL_KEYS, F.TAX_KEYS), deductionTotal), deductionTotal, true))));
    } else {
      sections.push(h("div", { key: "comp", className: "wbsal-card wbsal-section" },
        h("div", { className: "wbsal-section-head" },
          h("h3", null, F.monthLabel(latest.period) + " 收入与扣款构成"),
          h("span", { className: "wbsal-section-note" }, "共 " + latest.records + " 笔")),
        h("div", { className: "wbsal-comp-grid" },
          h("div", null,
            h("div", { className: "wbsal-group-title" }, "收入项 · 合计 " + money(latestBreakdown.income)),
            P.compRows(h, F, latestBreakdown.fields, F.INCOME_KEYS, latestBreakdown.income, false)),
          h("div", null,
            h("div", { className: "wbsal-group-title" }, "扣款项 · 合计 " + money(deductionTotal)),
            P.compRows(h, F, latestBreakdown.fields, F.PRETAX_KEYS.concat(F.SOCIAL_KEYS, F.TAX_KEYS), deductionTotal, true)))));
    }
  }

  // 窄档先看钱：把 KPI 提到两张年度/季度趋势图前面，其余档保持九段顺序不变。
  if (opts.leadKpi) {
    for (var i = 0; i < sections.length; i += 1) {
      // key 会被 React.createElement 从 props 里摘掉，认类名更稳（KPI 块的类名以 wbsal-kpis 开头）。
      if (sections[i] && sections[i].props && /^wbsal-kpis/.test(String(sections[i].props.className || "")) && i > 0) {
        sections.unshift(sections.splice(i, 1)[0]);
        break;
      }
    }
  }

  return h("div", { className: "wbsal-stack" }, sections);
}

module.exports = { build: build };
