// 标签统计视图正文：一次拉取 tags.statsReport，区块化渲染。
// 取数/筛选状态在../stats/store.cjs（壳之上），本文件只管画；四档壳见 ./stats/{wide,mid,compact,narrow}.cjs。
var React = require("react");
var h = React.createElement;
var charts = require("../stats/charts.cjs");
var statsStore = require("../stats/store.cjs");
var SPEC = require("../stats/spec.cjs").SPEC;
var TopTags = require("../stats/top-tags.cjs").TopTags;

var COPY = {
  zh: {
    range7: "近 7 天", range30: "近 30 天", range90: "近 90 天", range365: "近 1 年", rangeAll: "全部",
    refresh: "刷新", asOf: "截至", retry: "重试", loadFail: "统计服务未就绪，请升级插件后重试",
    rangeFrom: "起始日期", rangeTo: "终止日期", rangeClear: "清除自定义范围",
    rangeCustom: "自定义日期范围", rangeIncomplete: "请选择完整的起始与终止日期",
    rangeInvalid: "起始日期不能晚于终止日期",
    tags: "标签总数", used: "已使用", mappings: "关联总数", items: "覆盖对象",
    avgPerItem: "平均每对象", newTags: "范围内新增标签", newMappings: "范围内新增关联",
    times: "条", current: "当前", inRange: "范围内", ofTotal: "占总量",
    usage: "使用次数分布", usageNote: "按标签的关联条数分桶",
    bin0: "0 次", bin1: "1–2 次", bin2: "3–5 次", bin3: "6–10 次", bin4: ">10 次",
    types: "关联对象类型", typesNote: "条数=关联条数，对象=去重对象；物品即储物模块中的物件",
    trend: "新增标签 / 关联趋势", trendNote: "包含后来解除的关联（历史新增）",
    newTagSeries: "新增标签", newMapSeries: "新增关联",
    stale: "沉睡标签", staleNote: "从未使用或 90 天未使用",
    recent: "最近使用", recentNote: "按最近使用时间降序",
    colName: "标签", colCount: "使用次数", colLast: "最近使用", colShare: "占比",
    colIdle: "闲置", idleUnit: "天",
    never: "从未使用", noStale: "没有沉睡标签", noRecent: "还没有使用记录",
    noData: "还没有标签。在「标签」页创建后，这里会自动汇总",
    typeSite: "站点", typeTask: "任务", typeStorage: "物品", typeOther: "其他",
  },
  en: {
    range7: "7 days", range30: "30 days", range90: "90 days", range365: "1 year", rangeAll: "All",
    refresh: "Refresh", asOf: "As of", retry: "Retry", loadFail: "Stats service not ready. Upgrade the plugin and retry.",
    rangeFrom: "Start date", rangeTo: "End date", rangeClear: "Clear custom range",
    rangeCustom: "Custom date range", rangeIncomplete: "Pick both start and end dates",
    rangeInvalid: "Start date must not be after end date",
    tags: "Tags", used: "Used", mappings: "Mappings", items: "Objects",
    avgPerItem: "Avg per object", newTags: "New tags", newMappings: "New mappings",
    times: "", current: "Current", inRange: "In range", ofTotal: "of total",
    usage: "Usage distribution", usageNote: "Tags bucketed by mapping count",
    bin0: "0", bin1: "1–2", bin2: "3–5", bin3: "6–10", bin4: ">10",
    types: "Object types", typesNote: "Links vs distinct objects; Items are storage-module records",
    trend: "New tags / mappings", trendNote: "Includes mappings later removed",
    newTagSeries: "Tags", newMapSeries: "Mappings",
    stale: "Stale tags", staleNote: "Never used or unused for 90 days",
    recent: "Recently used", recentNote: "Most recent first",
    colName: "Tag", colCount: "Uses", colLast: "Last used", colShare: "Share",
    colIdle: "Idle", idleUnit: "d",
    never: "Never", noStale: "No stale tags", noRecent: "No usage yet",
    noData: "No tags yet. Create one on the Tags page and the summary appears here.",
    typeSite: "Sites", typeTask: "Tasks", typeStorage: "Items", typeOther: "Other",
  },
};

var DAY = 86400000;

function TagsStatsBody(props) {
  var lang = props.lang === "en" ? "en" : "zh";
  var t = COPY[lang];
  var api = props.api;
  // 壳只传形态口径；没有壳（直接挂正文）时按宽档画。
  var opts = props.shellOpts || SPEC.wide;
  var ch = React.useMemo(function () { return charts.makeCharts("wbg"); }, []);
  var snap = statsStore.useSnapshot(React);
  React.useEffect(function () { statsStore.ensure(api); }, [api]);

  var cfg = snap.cfg || {};
  var cfgSections = Array.isArray(cfg["stats.sections"]) ? cfg["stats.sections"] : null;
  function sectionOn(key) { return !cfgSections || cfgSections.indexOf(key) >= 0; }
  var data = snap.data;
  var err = snap.error;
  var loading = snap.loading;
  var custom = snap.custom || {};
  var customFrom = custom.from || "";
  var customTo = custom.to || "";
  var customOk = !!(customFrom && customTo && customFrom <= customTo);
  var customHint = "";
  if (!customOk && (customFrom || customTo)) {
    customHint = customFrom && customTo ? t.rangeInvalid : t.rangeIncomplete;
  }
  var todayDay = React.useMemo(function () {
    var d = new Date();
    function p(n) { return String(n).padStart(2, "0"); }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }, []);

  var options = statsStore.RANGES.map(function (key) {
    return { key: key, label: t["range" + (key === "all" ? "All" : key.replace("d", ""))] };
  });

  // 排行表的列白名单：壳决定保留哪几列（视图层裁列，不用 CSS 藏列）。
  function listColumn(key) {
    if (key === "count") return { key: "count", label: t.colCount, num: true };
    if (key === "lastUsedAt") {
      return {
        key: "lastUsedAt", label: t.colLast,
        render: function (row) { return row.lastUsedAt ? ch.dateText(row.lastUsedAt) : t.never; },
      };
    }
    if (key === "idleDays") {
      return {
        key: "idleDays", label: t.colIdle, num: true,
        render: function (row) {
          if (!row.lastUsedAt) return t.never;
          var days = Math.floor((Date.now() - Number(row.lastUsedAt)) / DAY);
          return (days > 0 ? days : 0) + " " + t.idleUnit;
        },
      };
    }
    return { key: "name", label: t.colName, className: "wbg-c-name" };
  }
  function columnsOf(keys) {
    return (keys || ["name"]).map(listColumn);
  }

  // 先把所有候选区块备好，再按配置与壳的形态挑选——避免在渲染中途改 hooks。
  var nodes = {};
  if (!data && loading) nodes.sk = h(ch.Skeleton, { key: "sk" });
  if (!data && !loading && err) nodes.err = h(ch.Card, { key: "err", span: 12 }, h(ch.Empty, { text: t.loadFail }));
  if (data && data.totals) {
    var totals = data.totals;
    var rates = data.rates || {};
    var b = data.breakdowns || {};
    var usageLabel = { "0": t.bin0, "1-2": t.bin1, "3-5": t.bin2, "6-10": t.bin3, "10+": t.bin4 };
    var usageData = (b.usage || []).map(function (row) { return Object.assign({}, row, { label: usageLabel[row.key] || row.label }); });
    var typeName = { site: t.typeSite, task: t.typeTask, storage: t.typeStorage, other: t.typeOther };
    var types = b.itemTypes || [];
    var donutData = types.map(function (x, i) {
      var items = Number(x.items) || 0;
      return {
        key: x.key, label: typeName[x.key] || x.label, count: x.mappings,
        note: lang === "en" ? items + " objects" : items + " 对象", color: ch.colors[i],
      };
    });
    var donutAria = types.map(function (x) {
      var items = Number(x.items) || 0;
      return lang === "en"
        ? (typeName[x.key] || x.label) + " " + x.mappings + " links, " + items + " objects"
        : (typeName[x.key] || x.label) + " " + x.mappings + " 条关联，" + items + " 个对象";
    }).join(lang === "en" ? "; " : "；");
    nodes.kpi = h("div", { key: "kpi", className: opts.kpiClass || "wbg-kpis" },
      h(ch.Kpi, { label: t.tags, value: totals.tags, hint: t.current, lang: lang }),
      h(ch.Kpi, { label: t.used, value: totals.used, hint: ch.pct(rates.usedRatio) + " " + t.ofTotal, tone: "ok", lang: lang }),
      h(ch.Kpi, { label: t.mappings, value: totals.mappings, hint: t.current, lang: lang }),
      h(ch.Kpi, { label: t.items, value: totals.items, hint: t.current, lang: lang }),
      h(ch.Kpi, { label: t.avgPerItem, value: totals.avgPerItem, unit: t.times, hint: t.current, lang: lang }),
      h(ch.Kpi, { label: t.newTags, value: totals.newTags, hint: t.inRange, lang: lang }),
      h(ch.Kpi, { label: t.newMappings, value: totals.newMappings, hint: t.inRange, lang: lang }),
      h(ch.Kpi, { label: t.stale, value: (data.lists && data.lists.stale ? data.lists.stale.length : 0), hint: t.current, lang: lang }),
    );

    if (totals.tags === 0) {
      nodes.empty = h(ch.Card, { key: "empty", span: 12 }, h(ch.Empty, { text: t.noData }));
    } else {
      nodes.usage = h(ch.Card, { key: "usage", span: 6, title: t.usage, note: t.usageNote },
        h(ch.Histogram, { data: usageData, lang: lang, color: ch.colors[0], height: opts.histHeight || undefined }));
      nodes.top = h(TopTags, {
        key: "top", rows: ((data.rankings && data.rankings.topTags) || []).slice(0, 100), total: totals.tags, lang: lang,
        onSelect: function (row) { if (props.onNavigate) props.onNavigate("tags", { text: row.name }); },
      });
      nodes.types = h(ch.Card, { key: "types", span: 4, title: t.types, note: t.typesNote },
        h(ch.Donut, {
          data: donutData,
          total: totals.mappings, lang: lang, centerLabel: t.mappings,
          aria: donutAria, legendBottom: !!opts.donutLegendBottom,
        }));
      nodes.trend = h(ch.Card, { key: "trend", span: 8, title: t.trend, note: t.trendNote },
        h(ch.Trend, {
          data: data.trend || [], lang: lang, height: opts.trendHeight || undefined,
          series: [
            { key: "tags", label: t.newTagSeries, color: ch.colors[0] },
            { key: "mappings", label: t.newMapSeries, color: ch.colors[1] },
          ],
        }));
      nodes.stale = h(ch.Card, { key: "stale", span: 6, title: t.stale, note: t.staleNote },
        h(ch.DataTable, {
          rows: (data.lists && data.lists.stale) || [], lang: lang, empty: t.noStale,
          columns: columnsOf(opts.staleCols),
        }));
      nodes.recent = h(ch.Card, { key: "recent", span: 6, title: t.recent, note: t.recentNote },
        h(ch.DataTable, {
          rows: (data.lists && data.lists.recent) || [], lang: lang, empty: t.noRecent,
          columns: columnsOf(opts.recentCols),
        }));
    }
    nodes.warn = h(ch.Warnings, { key: "warn", items: data.warnings || [] });
  }

  function visible(key) {
    var node = nodes[key];
    if (!node) return null;
    if (key === "kpi") return cfg["stats.showKpi"] !== false ? node : null;
    if (key === "sk" || key === "err" || key === "empty" || key === "warn") return node;
    return sectionOn(key) ? node : null;
  }

  var rootClass = "wbg-stats" + (opts.shellClass ? " " + opts.shellClass : "");
  var head = h(ch.RangeSwitch, {
    options: options, value: customFrom || customTo ? null : snap.range,
    onChange: function (key) { statsStore.setRange(key); },
    custom: { from: customFrom, to: customTo },
    onCustomChange: function (next) { statsStore.setCustom(next); },
    onCustomClear: function () { statsStore.clearCustom(); },
    customHint: customHint, today: todayDay,
    fromLabel: t.rangeFrom, toLabel: t.rangeTo, clearLabel: t.rangeClear, customAria: t.rangeCustom,
    onRefresh: function () { statsStore.refresh(); },
    loading: loading, generatedAt: data && data.generatedAt, refreshLabel: t.refresh, timeLabel: t.asOf,
  });
  var errBar = err && data ? h(ch.ErrorBar, { message: err, onRetry: function () { statsStore.refresh(); }, retryLabel: t.retry }) : null;

  if (opts.layout === "two") {
    var main = ["sk", "err", "empty", "usage", "types", "trend", "stale", "recent", "warn"].map(visible).filter(Boolean);
    return h("div", { className: rootClass, "data-wb-layout": opts.key },
      head,
      errBar,
      h("div", { className: "wbg-sgrid" }, visible("kpi")),
      h("div", { className: "wbg-stats-columns" },
        visible("top") ? h("div", { className: "wbg-top-column" }, visible("top")) : null,
        h("div", { className: "wbg-sgrid wbg-stats-main" }, main),
      ),
    );
  }

  // 单列流：顺序按 69 §4.3 线框——KPI → Top 榜 → 用量 → 类型 → 趋势 → 沉睡 → 近期新增。
  var flow = ["kpi", "sk", "err", "empty", "top", "usage", "types", "trend", "stale", "recent", "warn"].map(visible).filter(Boolean);
  return h("div", { className: rootClass, "data-wb-layout": opts.key },
    head,
    errBar,
    h("div", { className: "wbg-sgrid wbg-stats-flow" }, flow),
  );
}

// 兼容旧入口：没有壳时等同宽档。
function TagsStatsView(props) {
  return TagsStatsBody(Object.assign({}, props, { shellOpts: SPEC.wide }));
}

module.exports = { TagsStatsView: TagsStatsView, TagsStatsBody: TagsStatsBody };
