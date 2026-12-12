// 统计页的取数、文案与卡片工厂。
// 结构（指标区几列、每张卡占几列、表里放哪几列、哪些区块跳过）由各档的壳自己写成一份 spec，
// 这里只提供与档位无关的零件，宽/中两档复用同一份实现，不抄 JSX。
"use strict";

var React = require("react");
var h = React.createElement;
var charts = require("../stats/charts.cjs");
var ScrollStrip = require("../../../lib/scroll-strip.cjs").ScrollStrip;
var PanelHost = require("../../../lib/panel-host.cjs").PanelHost;
var Icon = require("../ui/icons.cjs").Icon;
// 折叠面板只建一次：每次渲染都 createDisclosure 会换掉元素类型，<details> 会被重挂。
var disclosureCache = null;
function Disclosure() {
  if (!disclosureCache) disclosureCache = require("../../../lib/disclosure.cjs").createDisclosure(React);
  return disclosureCache.Disclosure;
}

var COPY = {
  zh: {
    range7: "近 7 天", range30: "近 30 天", range90: "近 90 天", range365: "近 1 年", rangeAll: "全部",
    range7Short: "7 天", range30Short: "30 天", range90Short: "90 天", range365Short: "1 年", rangeAllShort: "全部",
    refresh: "刷新", asOf: "截至", retry: "重试", loadFail: "统计服务未就绪，请升级插件后重试",
    rangeFrom: "起始日期", rangeTo: "终止日期", rangeClear: "清除自定义范围",
    rangeCustom: "自定义日期范围", rangeIncomplete: "请选择完整的起始与终止日期",
    rangeInvalid: "起始日期不能晚于终止日期",
    sites: "站点总数", bindable: "可绑定", tagged: "有标签", coverage: "标签覆盖率",
    nodes: "目录数", noLink: "无链接", multiLink: "多链接", newSites: "范围内新增站点",
    current: "当前", inRange: "范围内", ofTotal: "占总量",
    links: "链接健康", linksNote: "按站点链接数分桶",
    freshness: "更新新鲜度", freshnessNote: "距最近一次更新",
    nodeDist: "目录分布", nodeNote: "含子树站点数",
    topTags: "标签 Top", topTagsNote: "按关联站点数排序",
    trend: "新增站点 / 目录趋势", trendNote: "按自然日 / 周 / 月分桶",
    siteSeries: "新增站点", nodeSeries: "新增目录",
    stale: "最久未更新", staleNote: "按未更新天数降序",
    duplicates: "重复 URL", duplicatesNote: "归一化后计数 > 1",
    orphans: "无目录站点", orphansNote: "缺少目录映射",
    emptyNodes: "空目录", emptyNodesNote: "含子树 0 个站点",
    colName: "名称", colSubtree: "子树站点", colShare: "占比", colDirect: "直接", colDepth: "层级",
    colUpdated: "最近更新", colAge: "未更新天数", colUrl: "URL", colSites: "站点",
    noStale: "没有陈旧站点", noDup: "没有重复 URL", noOrphan: "所有站点都已归档", noEmpty: "没有空目录",
    noData: "还没有站点。在「站点」页收藏后，这里会自动汇总",
    noTagDomain: "标签插件未启用，标签相关区块已隐藏",
  },
  en: {
    range7: "7 days", range30: "30 days", range90: "90 days", range365: "1 year", rangeAll: "All",
    range7Short: "7d", range30Short: "30d", range90Short: "90d", range365Short: "1y", rangeAllShort: "All",
    refresh: "Refresh", asOf: "As of", retry: "Retry", loadFail: "Stats service not ready. Upgrade the plugin and retry.",
    rangeFrom: "Start date", rangeTo: "End date", rangeClear: "Clear custom range",
    rangeCustom: "Custom date range", rangeIncomplete: "Pick both start and end dates",
    rangeInvalid: "Start date must not be after end date",
    sites: "Sites", bindable: "Bindable", tagged: "Tagged", coverage: "Tag coverage",
    nodes: "Folders", noLink: "No link", multiLink: "Multi-link", newSites: "New sites",
    current: "Current", inRange: "In range", ofTotal: "of total",
    links: "Link health", linksNote: "Sites by link count",
    freshness: "Freshness", freshnessNote: "Since last update",
    nodeDist: "Folder distribution", nodeNote: "Sites in subtree",
    topTags: "Top tags", topTagsNote: "By linked sites",
    trend: "New sites / folders", trendNote: "Bucketed by day / week / month",
    siteSeries: "Sites", nodeSeries: "Folders",
    stale: "Stalest sites", staleNote: "Oldest update first",
    duplicates: "Duplicate URLs", duplicatesNote: "Normalized count > 1",
    orphans: "Sites without folder", orphansNote: "Missing folder mapping",
    emptyNodes: "Empty folders", emptyNodesNote: "0 sites in subtree",
    colName: "Name", colSubtree: "Sites", colShare: "Share", colDirect: "Direct", colDepth: "Depth",
    colUpdated: "Updated", colAge: "Days idle", colUrl: "URL", colSites: "Sites",
    noStale: "No stale sites", noDup: "No duplicate URLs", noOrphan: "All sites are filed", noEmpty: "No empty folders",
    noData: "No sites yet. Save one on the Sites page and the summary appears here.",
    noTagDomain: "Tag plugin is not enabled; tag blocks are hidden.",
  },
};

var RANGES = ["7d", "30d", "90d", "365d", "all"];
var CFG_FALLBACK = { "stats.range": "30d", "stats.top": 10, "stats.showKpi": true };

// 取数钩子：一次 statsReport、一份订阅、一份自定义范围草稿。宽/中两档共用同一份实现。
function useStats(props) {
  // 面板栈放在取数层：窄档把时间范围收进底部面板，换壳重挂时栈随之重建，不残留上一档的面板。
  var stackRef = React.useRef(null);
  if (!stackRef.current) stackRef.current = require("../../../lib/panel-host.cjs").createStore();
  var lang = props.lang === "en" ? "en" : "zh";
  var t = COPY[lang];
  var api = props.api;
  var cfg = props.cfg || {};
  var cfgRange = RANGES.indexOf(cfg["stats.range"]) >= 0 ? cfg["stats.range"] : "30d";
  var cfgTop = Math.floor(Number(cfg["stats.top"]));
  if (!(cfgTop >= 5)) cfgTop = 10;
  if (cfgTop > 20) cfgTop = 20;
  var cfgSections = Array.isArray(cfg["stats.sections"]) ? cfg["stats.sections"] : null;
  var sectionOn = function (key) { return !cfgSections || cfgSections.indexOf(key) >= 0; };
  var ch = React.useMemo(function () { return charts.makeCharts("wbs"); }, []);
  var rangePair = React.useState(cfgRange);
  var range = rangePair[0], setRange = rangePair[1];
  var dataPair = React.useState(null);
  var data = dataPair[0], setData = dataPair[1];
  var errPair = React.useState("");
  var err = errPair[0], setErr = errPair[1];
  var loadPair = React.useState(true);
  var loading = loadPair[0], setLoading = loadPair[1];
  var req = React.useRef(0);
  var customPair = React.useState(null);
  var custom = customPair[0], setCustom = customPair[1];
  var todayDay = React.useMemo(function () {
    var d = new Date();
    function p(n) { return String(n).padStart(2, "0"); }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }, []);
  var customFrom = custom && custom.from ? custom.from : "";
  var customTo = custom && custom.to ? custom.to : "";
  var customOk = !!(customFrom && customTo && customFrom <= customTo);
  var customHint = "";
  if (!customOk && (customFrom || customTo)) {
    customHint = customFrom && customTo ? t.rangeInvalid : t.rangeIncomplete;
  }

  var load = React.useCallback(function (silent) {
    // 起止日期只填了一半或顺序颠倒时先不发请求，保留上一份结果，避免闪回预设范围。
    if ((customFrom || customTo) && !customOk) return Promise.resolve();
    var id = ++req.current;
    if (!silent) setLoading(true);
    var args = { top: cfgTop };
    if (customOk) { args.from = customFrom; args.to = customTo; } else { args.range = range; }
    return Promise.resolve(api.call("sites.statsReport", args))
      .then(function (r) { return r && r.result !== undefined ? r.result : r; })
      .then(function (d) { if (id === req.current) { setData(d); setErr(""); } })
      .catch(function (e) { if (id === req.current) setErr(String((e && e.message) || e || "load failed")); })
      .then(function () { if (id === req.current) setLoading(false); });
  }, [api, range, customOk, customFrom, customTo]);

  React.useEffect(function () { load(false); }, [load]);

  React.useEffect(function () {
    if (!api || typeof api.subscribe !== "function") return undefined;
    var timer = null;
    var pending = false;
    var off = api.subscribe(function (payload) {
      var ev = payload && payload.event;
      if (ev !== "sites-changed" && ev !== "site-nodes-changed" && ev !== "tags-changed") return;
      if (typeof document !== "undefined" && document.visibilityState && document.visibilityState !== "visible") {
        pending = true;
        return;
      }
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { load(true); }, 800);
    });
    function onVisible() {
      if (typeof document !== "undefined" && document.visibilityState === "visible" && pending) {
        pending = false;
        load(true);
      }
    }
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisible);
    return function () {
      if (timer) clearTimeout(timer);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisible);
      if (typeof off === "function") off();
    };
  }, [api, load]);

  var options = RANGES.map(function (key) {
    return { key: key, label: t["range" + (key === "all" ? "All" : key.replace("d", ""))] };
  });
  // 窄档/短屏档的区间切换条要能和日历按钮挤进一行：短标签只改文案，不改结构。
  var optionsShort = RANGES.map(function (key) {
    return { key: key, label: t["range" + (key === "all" ? "All" : key.replace("d", "")) + "Short"] };
  });

  return {
    lang: lang, t: t, ch: ch, cfg: cfg, sectionOn: sectionOn,
    data: data, err: err, loading: loading, range: range, setRange: setRange,
    customFrom: customFrom, customTo: customTo, setCustom: setCustom,
    customOk: customOk, customHint: customHint, todayDay: todayDay, options: options, optionsShort: optionsShort,
    stack: stackRef.current, reload: load,
  };
}

// 时间范围条：各档完全一致，所以只有这一份实现。
function StatsStrip(m, spec) {
  var t = m.t;
  var ch = m.ch;
  var picked = spec && spec.rangesShort && m.optionsShort ? m.optionsShort : m.options;
  // 窄档/短屏档：区间切换条与日历挤不进一行，按 UI/08「顶栏不做横滑条」收进底部面板；
  // 主平面只留「当前区间 + 刷新」两个入口，面板里仍是同一个 RangeSwitch（不另写一套控件）。
  if (spec && spec.toolbarMode === "panel") {
    var current = m.customFrom || m.customTo
      ? t.rangeCustom
      : ((picked.filter(function (o) { return o.key === m.range; })[0] || {}).label || t.range30);
    function openRange() {
      m.stack.push({
        id: "stats-range",
        kind: "bottom",
        title: t.rangeLabel || t.rangeCustom,
        render: function () {
          return h("div", { className: "wbs-statspick" }, h(ch.RangeSwitch, {
            options: picked, value: m.customFrom || m.customTo ? null : m.range,
            onChange: function (key) { m.setCustom(null); m.setRange(key); },
            custom: { from: m.customFrom, to: m.customTo },
            onCustomChange: function (next) { m.setCustom({ from: next.from || "", to: next.to || "" }); },
            onCustomClear: function () { m.setCustom(null); },
            customHint: m.customHint, today: m.todayDay,
            fromLabel: t.rangeFrom, toLabel: t.rangeTo, clearLabel: t.rangeClear, customAria: t.rangeCustom,
            onRefresh: function () { m.reload(false); },
            loading: m.loading, generatedAt: m.data && m.data.generatedAt, refreshLabel: t.refresh, timeLabel: t.asOf,
          }));
        },
      });
    }
    return h("div", { className: "wbs-strip wbs-strip-compact" },
      h("button", { type: "button", className: "wbs-btn sm", onClick: openRange, "aria-label": t.rangeLabel || t.rangeCustom },
        h(Icon, { name: "filter", size: 14 }), h("span", null, current)),
      h("button", {
        type: "button", className: "wbs-btn icononly wbs-iconbtn", title: t.refresh, "aria-label": t.refresh,
        onClick: function () { m.reload(false); },
      }, h(Icon, { name: "refresh", size: 15 })),
      m.data && m.data.generatedAt ? h("span", { className: "wbs-muted" }, t.asOf + " " + m.ch.timeText(m.data.generatedAt)) : null,
      m.customHint ? h("span", { className: "wbs-muted" }, m.customHint) : null);
  }
  return h("div", { className: "wbs-strip" }, h(ScrollStrip, { h: h, React: React, label: t.rangeCustom }, h(ch.RangeSwitch, {
    options: picked, value: m.customFrom || m.customTo ? null : m.range,
    onChange: function (key) { m.setCustom(null); m.setRange(key); },
    custom: { from: m.customFrom, to: m.customTo },
    onCustomChange: function (next) { m.setCustom({ from: next.from || "", to: next.to || "" }); },
    onCustomClear: function () { m.setCustom(null); },
    customHint: m.customHint, today: m.todayDay,
    fromLabel: t.rangeFrom, toLabel: t.rangeTo, clearLabel: t.rangeClear, customAria: t.rangeCustom,
    onRefresh: function () { m.reload(false); },
    loading: m.loading, generatedAt: m.data && m.data.generatedAt, refreshLabel: t.refresh, timeLabel: t.asOf,
  })));
}

// 折叠清单版明细：窄档/短屏档不渲染排行表，四份清单各成一个可展开区块，行内只留主值与次值。
function NarrowLists(m, spec) {
  var t = m.t;
  var lists = (m.data && m.data.lists) || {};
  var Disc = Disclosure();
  var defs = [
    { key: "stale", title: t.stale, rows: (lists.stale || []).map(function (r) { return { key: String(r.id), main: r.name, meta: r.ageDays + " " + t.colAge }; }), empty: t.noStale },
    { key: "dup", title: t.duplicates, rows: (lists.duplicates || []).map(function (r) { return { key: String(r.url), main: r.url, meta: String((r.sites || []).length || "") }; }), empty: t.noDup },
    { key: "orphan", title: t.orphans, rows: (lists.orphanSites || []).map(function (r) { return { key: String(r.id), main: r.name, meta: "" }; }), empty: t.noOrphan },
    { key: "emptyNodes", title: t.emptyNodes, rows: (lists.emptyNodes || []).map(function (r) { return { key: String(r.id), main: r.name, meta: r.depth !== undefined ? t.colDepth + " " + r.depth : "" }; }), empty: t.noEmpty },
  ];
  return defs.filter(function (d) { return spec[d.key] !== false; }).map(function (d) {
    return h("div", { className: "wbs-nsec", key: d.key },
      h(Disc, { title: d.title, meta: d.rows.length ? String(d.rows.length) : "" },
        d.rows.length
          ? h("div", { className: "wbs-nlist" }, d.rows.map(function (r) {
            return h("div", { className: "wbs-nrow", key: r.key },
              h("span", { className: "wbs-nrow-main", title: r.main }, r.main),
              r.meta ? h("span", { className: "wbs-nrow-meta" }, r.meta) : null);
          }))
          : h("div", { className: "wbs-nempty" }, d.empty)),
    );
  });
}

function colsOf(all, keep) {
  if (!keep) return all;
  return all.filter(function (c) { return keep.indexOf(c.key) >= 0; });
}

// 八张指标卡。列数由壳给 .wbs-kpis 的类名，这里不掺档位判断。
function Kpis(m, extraCls) {
  var t = m.t;
  var ch = m.ch;
  var totals = m.data.totals;
  var rates = m.data.rates || {};
  var tagMissing = rates.tagCoverage === null || rates.tagCoverage === undefined;
  return h("div", { key: "kpi", className: "wbs-kpis" + (extraCls ? " " + extraCls : "") },
    h(ch.Kpi, { label: t.sites, icon: "globe", value: totals.sites, hint: t.current, lang: m.lang }),
    h(ch.Kpi, { label: t.bindable, icon: "link", value: totals.bindable, hint: ch.pct(rates.bindableRatio) + " " + t.ofTotal, lang: m.lang }),
    h(ch.Kpi, { label: t.tagged, icon: "tag", value: tagMissing ? "—" : totals.tagged, hint: tagMissing ? t.noTagDomain : ch.pct(rates.tagCoverage) + " " + t.ofTotal, lang: m.lang }),
    h(ch.Kpi, { label: t.coverage, icon: "pie", value: tagMissing ? "—" : ch.pct(rates.tagCoverage), hint: t.current, tone: tagMissing ? "" : "ok", lang: m.lang }),
    h(ch.Kpi, { label: t.nodes, icon: "folder", value: totals.nodes, hint: t.current, lang: m.lang }),
    h(ch.Kpi, { label: t.noLink, icon: "unlink", value: totals.noLink, hint: ch.pct(rates.linkCoverage) + " " + t.ofTotal, tone: totals.noLink > 0 ? "warn" : "", lang: m.lang }),
    h(ch.Kpi, { label: t.multiLink, icon: "layers", value: totals.multiLink, hint: t.current, lang: m.lang }),
    h(ch.Kpi, { label: t.newSites, icon: "plus", value: totals.newSites, hint: t.inRange, lang: m.lang }),
  );
}

// 图表与表格卡：span 与列的取舍全部来自 spec，各档壳各自传自己的 spec。
function ChartCards(m, spec) {
  var t = m.t;
  var ch = m.ch;
  var data = m.data;
  var b = data.breakdowns || {};
  var rates = data.rates || {};
  var tagMissing = rates.tagCoverage === null || rates.tagCoverage === undefined;
  var out = [];
  if (spec.links !== false) out.push(h(ch.Card, { key: "links", span: spec.links, title: t.links, note: t.linksNote },
    h(ch.Donut, {
      data: (b.links || []).map(function (x, i) { return { key: x.key, label: x.label, count: x.count, color: ch.colors[i] }; }),
      total: data.totals.sites, lang: m.lang, centerLabel: t.sites,
      aria: (b.links || []).map(function (x) { return x.label + " " + x.count; }).join("，"),
    })));
  if (spec.fresh !== false) out.push(h(ch.Card, { key: "fresh", span: spec.fresh, title: t.freshness, note: t.freshnessNote },
    h(ch.Histogram, { data: b.freshness || [], lang: m.lang, color: ch.colors[2] })));
  if (spec.nodes !== false) out.push(h(ch.Card, { key: "nodes", span: spec.nodes, title: t.nodeDist, note: t.nodeNote },
    h(ch.BarList, {
      data: ((data.rankings && data.rankings.topNodes) || []).map(function (x) {
        return { key: x.id, label: x.name, value: x.subtree, title: x.name };
      }),
      lang: m.lang, color: ch.colors[0],
    })));
  if (spec.trend !== false) out.push(h(ch.Card, { key: "trend", span: spec.trend, title: t.trend, note: t.trendNote },
    h(ch.Trend, {
      data: data.trend || [], lang: m.lang,
      series: [
        { key: "sites", label: t.siteSeries, color: ch.colors[0] },
        { key: "nodes", label: t.nodeSeries, color: ch.colors[1] },
      ],
    })));
  if (spec.topTags !== false) out.push(h(ch.Card, { key: "topTags", span: spec.topTags, title: t.topTags, note: t.topTagsNote },
    tagMissing ? h(ch.Empty, { text: t.noTagDomain }) : h(ch.BarList, {
      data: ((data.rankings && data.rankings.topTags) || []).map(function (x) {
        return { key: x.id, label: x.name, value: x.count, title: x.name };
      }),
      lang: m.lang, color: ch.colors[4],
    })));
  return out;
}

function TableCards(m, spec) {
  var t = m.t;
  var ch = m.ch;
  var data = m.data;
  var lists = data.lists || {};
  var out = [];
  if (spec.stale !== false) out.push(h(ch.Card, { key: "stale", span: spec.stale, title: t.stale, note: t.staleNote },
    h(ch.DataTable, {
      rows: lists.stale || [], lang: m.lang, empty: t.noStale,
      columns: colsOf([
        { key: "name", label: t.colName },
        { key: "ageDays", label: t.colAge, num: true },
        { key: "updatedAt", label: t.colUpdated, render: function (r) { return ch.dateText(r.updatedAt); } },
      ], spec.cols && spec.cols.stale),
    })));
  if (spec.dup !== false) out.push(h(ch.Card, { key: "dup", span: spec.dup, title: t.duplicates, note: t.duplicatesNote },
    h(ch.DataTable, {
      rows: lists.duplicates || [], lang: m.lang, empty: t.noDup,
      columns: colsOf([
        { key: "url", label: t.colUrl, render: function (r) { return h("span", { title: r.url }, String(r.url).slice(0, 46) + (String(r.url).length > 46 ? "…" : "")); } },
        { key: "sites", label: t.colSites, render: function (r) { return (r.sites || []).map(function (s) { return s.name; }).join("、"); } },
      ], spec.cols && spec.cols.dup),
    })));
  if (spec.orphan !== false) out.push(h(ch.Card, { key: "orphan", span: spec.orphan, title: t.orphans, note: t.orphansNote },
    h(ch.DataTable, {
      rows: lists.orphanSites || [], lang: m.lang, empty: t.noOrphan,
      columns: [{ key: "name", label: t.colName }],
    })));
  if (spec.emptyNodes !== false) out.push(h(ch.Card, { key: "emptyNodes", span: spec.emptyNodes, title: t.emptyNodes, note: t.emptyNodesNote },
    h(ch.DataTable, {
      rows: lists.emptyNodes || [], lang: m.lang, empty: t.noEmpty,
      columns: colsOf([
        { key: "name", label: t.colName },
        { key: "depth", label: t.colDepth, num: true },
      ], spec.cols && spec.cols.emptyNodes),
    })));
  return out;
}

// 整页骨架：时间条 + 错误条 + 网格。各档的差别是网格类、卡片集合与明细的呈现方式。
function StatsFrame(m, spec) {
  var ch = m.ch;
  var t = m.t;
  var children = [];
  if (!m.data && m.loading) children.push(h(ch.Skeleton, { key: "sk" }));
  if (!m.data && !m.loading && m.err) children.push(h(ch.Card, { key: "err", span: 12 }, h(ch.Empty, { text: t.loadFail })));
  if (m.data && m.data.totals) {
    if (spec.kpis !== false && m.cfg["stats.showKpi"] !== false) children.push(Kpis(m, spec.kpisCls));
    if (m.data.totals.sites === 0 && m.data.totals.nodes === 0) {
      children.push(h(ch.Card, { key: "empty", span: 12 }, h(ch.Empty, { text: t.noData })));
    } else {
      children = children.concat(ChartCards(m, spec).filter(function (node) {
        return m.sectionOn(node.key);
      }));
      var detail = spec.lists ? NarrowLists(m, spec) : TableCards(m, spec);
      children = children.concat(detail.filter(function (node) {
        return m.sectionOn(node.key);
      }));
    }
    children.push(h(ch.Warnings, { key: "warn", items: m.data.warnings || [] }));
  }
  var frame = h("div", { className: "wbs-stats" + (spec.frameCls ? " " + spec.frameCls : "") },
    StatsStrip(m, spec),
    m.err && m.data ? h(ch.ErrorBar, { message: m.err, onRetry: function () { m.reload(false); }, retryLabel: t.retry }) : null,
    h("div", { className: "wbs-sgrid" + (spec.gridCls ? " " + spec.gridCls : "") }, children),
  );
  // 面板模式：整页包一层 PanelHost，时间范围面板才能盖在统计页上；宽/中档不包。
  return spec.toolbarMode === "panel"
    ? h(PanelHost, { h: h, React: React, store: m.stack }, frame)
    : frame;
}

module.exports = {
  COPY: COPY, RANGES: RANGES, CFG_FALLBACK: CFG_FALLBACK,
  useStats: useStats, StatsFrame: StatsFrame,
};
