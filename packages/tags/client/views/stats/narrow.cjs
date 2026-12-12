// 标签统计 · 窄档壳（≤519）。独立结构：KPI 两列 + 使用排行单列 + 口径面板，
// 不复用桌面版「KPI→图表→表格」的长列表流，也不让时间范围常驻成第二行。
// 结构只在这里分化；更细的像素差异留给宽度阶梯选择器（见 NARROW_CSS 末尾）。
"use strict";

var React = require("react");
var h = React.createElement;
var charts = require("../../stats/charts.cjs");
var statsStore = require("../../stats/store.cjs");
var panelHost = require("../../../../lib/panel-host.cjs");
var injectStyles = require("../../../../lib/inject-styles.cjs");

var PANEL_STYLE_ID = "wb-addon-tags-panel-css";
var NARROW_STYLE_ID = "wb-addon-tags-stats-narrow-css";

// 窄档专属样式：颜色全部来自主题 token，只写这一份；结构差异在壳里，像素细节在末尾。
var NARROW_CSS = [
  ".wbg-stats-narrow{display:flex;flex-direction:column;flex:1;min-height:0;color:inherit;font-size:13px}",
  ".wbg-narrow-stats{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;padding:10px 10px 16px}",
  ".wbg-narrow-head{display:flex;align-items:center;gap:8px;flex:none}",
  ".wbg-narrow-head h2{margin:0;font-size:17px;font-weight:640}",
  ".wbg-narrow-scope{color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-size:12px}",
  ".wbg-narrow-top,.wbg-narrow-empty{display:flex;flex-direction:column;gap:8px;border:1px solid var(--wb-line);border-radius:12px;background:var(--wb-card,transparent);padding:12px}",
  ".wbg-narrow-top-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}",
  ".wbg-narrow-top-head h3{margin:0;font-size:14px;font-weight:640}",
  ".wbg-narrow-rank{position:relative;display:grid;grid-template-columns:20px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:40px;padding:0 8px;border:0;border-radius:8px;background:transparent;color:inherit;font-size:13px;text-align:left;cursor:pointer;overflow:hidden}",
  ".wbg-narrow-rank:hover,.wbg-narrow-rank:focus-visible{background:color-mix(in oklab,var(--wb-accent) 8%,transparent)}",
  ".wbg-narrow-rank:focus-visible{outline:2px solid var(--wb-accent);outline-offset:-2px}",
  ".wbg-narrow-pos{color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-variant-numeric:tabular-nums}",
  ".wbg-narrow-name{position:relative;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  ".wbg-narrow-fill{position:absolute;left:0;top:50%;height:18px;transform:translateY(-50%);border-radius:999px;background:color-mix(in oklab,var(--wb-accent) 16%,transparent);z-index:0}",
  ".wbg-narrow-name>span{position:relative;z-index:1}",
  ".wbg-narrow-count{z-index:1;color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-variant-numeric:tabular-nums}",
  ".wbg-narrow-empty{display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center;color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent))}",
  ".wbg-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;flex:none;border:1px solid var(--wb-line);border-radius:10px;background:var(--wb-surface,transparent);color:inherit;cursor:pointer;padding:0}",
  ".wbg-iconbtn:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbg-btn{border:1px solid var(--wb-line);background:var(--wb-surface,transparent);color:inherit;border-radius:8px;padding:9px 12px;font-size:12.5px;min-height:40px;cursor:pointer}",
  ".wbg-btn:disabled{opacity:.5;cursor:not-allowed}",
  ".wbg-btn.ghost{background:transparent}",
  ".wbg-input{border:1px solid var(--wb-line);border-radius:8px;background:var(--wb-surface,transparent);color:inherit;font-size:16px;padding:8px 10px;min-height:40px;box-sizing:border-box}",
  ".wbg-input:focus-visible{outline:2px solid var(--wb-accent);outline-offset:1px}",
  ".wbg-choice{min-height:40px;padding:8px 12px;border:1px solid var(--wb-line);border-radius:999px;background:var(--wb-surface,transparent);color:inherit;font-size:12.5px;cursor:pointer}",
  ".wbg-choice[aria-pressed=true],.wbg-choice.on{border-color:var(--wb-accent);color:var(--wb-accent);background:color-mix(in oklab,var(--wb-accent) 10%,transparent)}",
  ".wbg-choice-row{display:flex;flex-wrap:wrap;gap:8px}",
  ".wbg-panel-caliber{display:flex;flex-direction:column;gap:12px;padding:4px 14px 16px;min-height:0}",
  ".wbg-panel-h{margin:0;font-size:13px;font-weight:640}",
  ".wbg-custom-row{display:flex;gap:8px}",
  ".wbg-custom-row .wbg-input{flex:1;min-width:0}",
  ".wbg-custom-ops{display:flex;gap:8px;align-items:center}",
  ".wbg-notes{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-size:12px}",
  ".wbg-hint{color:var(--wb-muted,color-mix(in oklab,currentColor 55%,transparent));font-size:12px}",
  ".wbg-grow{flex:1}",
  ".wbg-error{display:flex;align-items:center;gap:8px;border:1px solid color-mix(in oklab,var(--wb-danger) 45%,transparent);border-radius:10px;padding:8px 10px;font-size:12.5px}",
  ".wbg-empty{display:flex;flex-direction:column;align-items:center;gap:8px;border:1px dashed var(--wb-line);border-radius:12px;padding:20px 12px;text-align:center}",
  ".wbg-skel{display:flex;flex-direction:column;gap:8px;border:1px solid var(--wb-line);border-radius:12px;padding:12px}",
  ".wbg-skel i{display:block;height:12px;border-radius:999px;background:color-mix(in oklab,currentColor 10%,transparent)}",
  "@media (prefers-reduced-motion:reduce){.wbg-narrow-rank{transition:none}}",
].join("");


var COPY = {
  zh: {
    title: "标签统计",
    range: { "7d": "近 7 天", "30d": "近 30 天", "90d": "近 90 天", "365d": "近一年", all: "全部" },
    caliber: "口径",
    panelTitle: "范围与口径",
    rangeTitle: "时间范围",
    customTitle: "自定义区间",
    customFrom: "开始日期",
    customTo: "结束日期",
    apply: "应用",
    clear: "清除",
    noteTitle: "口径说明",
    noteTags: "只统计未删除的标签。",
    noteMappings: "关联总数 = 标签与对象的映射条数。",
    noteItems: "覆盖对象 = 去重后的对象数量。",
    updated: "更新时间",
    refresh: "刷新",
    retry: "重试",
    loadFail: "加载失败：",
    tags: "标签总数",
    used: "已使用",
    mappings: "关联总数",
    items: "覆盖对象",
    top: "使用排行",
    topNote: "按引用次数排序，点一条看该标签的记录",
    noTop: "还没有引用数据",
    noData: "暂无统计数据",
    loading: "加载中",
    empty: "近 30 天内没有新增",
    rank: "第",
    times: "次",
  },
  en: {
    title: "Tag stats",
    range: { "7d": "7d", "30d": "30d", "90d": "90d", "365d": "1y", all: "All" },
    caliber: "Scope",
    panelTitle: "Range and scope",
    rangeTitle: "Time range",
    customTitle: "Custom range",
    customFrom: "From",
    customTo: "To",
    apply: "Apply",
    clear: "Clear",
    noteTitle: "How counts work",
    noteTags: "Only non-deleted tags are counted.",
    noteMappings: "Links = tag-to-object mapping rows.",
    noteItems: "Items = distinct objects covered.",
    updated: "Updated",
    refresh: "Refresh",
    retry: "Retry",
    loadFail: "Load failed: ",
    tags: "Tags",
    used: "In use",
    mappings: "Links",
    items: "Items",
    top: "Most used",
    topNote: "Sorted by references; tap one to open its records",
    noTop: "No references yet",
    noData: "No stats yet",
    loading: "Loading",
    empty: "Nothing new in 30 days",
    rank: "No.",
    times: "x",
  },
};

function rangeLabel(t, range, custom) {
  if (custom && custom.from && custom.to) return custom.from + " → " + custom.to;
  return (t.range && t.range[range]) || range;
}

/** 口径面板（bottom）：时间范围、自定义区间、统计口径说明与刷新。 */
function CaliberPanel(props) {
  var ch = props.ch, snap = props.snap, t = props.t, close = props.close;
  var local = React.useState({ from: (snap.custom && snap.custom.from) || "", to: (snap.custom && snap.custom.to) || "" });
  var draft = local[0];
  function setDraft(patch) { local[1](Object.assign({}, draft, patch)); }
  var options = statsStore.RANGES.map(function (key) {
    return h("button", {
      key: key, type: "button", className: "wbg-choice",
      "aria-pressed": snap.range === key && !(snap.custom && snap.custom.from),
      onClick: function () { statsStore.setRange(key); },
    }, (t.range && t.range[key]) || key);
  });
  var generatedAt = snap.data && snap.data.generatedAt;
  return h("div", { className: "wbg-panel-caliber" },
    h("h3", { className: "wbg-panel-h" }, t.rangeTitle),
    h("div", { className: "wbg-choice-row" }, options),
    h("h3", { className: "wbg-panel-h" }, t.customTitle),
    h("div", { className: "wbg-custom-row" },
      h("label", null, t.customFrom,
        h("input", {
          className: "wbg-input", type: "date", value: draft.from,
          onChange: function (event) { setDraft({ from: event.target.value }); },
        })),
      h("label", null, t.customTo,
        h("input", {
          className: "wbg-input", type: "date", value: draft.to,
          onChange: function (event) { setDraft({ to: event.target.value }); },
        }))
    ),
    h("div", { className: "wbg-custom-ops" },
      h("button", {
        className: "wbg-btn", type: "button",
        onClick: function () { statsStore.setCustom({ from: draft.from, to: draft.to }); },
      }, t.apply),
      h("button", {
        className: "wbg-btn ghost", type: "button",
        onClick: function () { local[1]({ from: "", to: "" }); statsStore.clearCustom(); },
      }, t.clear),
      h("span", { className: "wbg-grow" }),
      h("button", {
        className: "wbg-btn ghost", type: "button",
        onClick: function () { statsStore.refresh(); close(); },
      }, t.refresh)
    ),
    h("h3", { className: "wbg-panel-h" }, t.noteTitle),
    h("ul", { className: "wbg-notes" },
      h("li", null, t.noteTags),
      h("li", null, t.noteMappings),
      h("li", null, t.noteItems)
    ),
    generatedAt ? h("div", { className: "wbg-hint" }, t.updated + " " + String(generatedAt)) : null
  );
}

// 面板栈按 api 分桶：不占 hook 槽位（换壳挂载时 hook 表会被复用），
// 同时保证同一宿主换档后栈语义仍归一份。
var STACKS = typeof WeakMap === "function" ? new WeakMap() : null;
var FALLBACK_STACK = null;

function stackFor(api) {
  if (!STACKS || !api || typeof api !== "object") {
    if (!FALLBACK_STACK) FALLBACK_STACK = panelHost.createStore();
    return FALLBACK_STACK;
  }
  if (!STACKS.has(api)) STACKS.set(api, panelHost.createStore());
  return STACKS.get(api);
}

function TagsStatsNarrow(props) {
  var lang = props.lang === "en" ? "en" : "zh";
  var t = COPY[lang];
  var ch = React.useMemo(function () { return charts.makeCharts("wbg"); }, []);
  var snap = statsStore.useSnapshot(React);
  var stack = stackFor(props.api);

  React.useEffect(function () {
    statsStore.ensure(props.api);
  }, [props.api]);

  React.useEffect(function () {
    injectStyles({ id: PANEL_STYLE_ID, css: panelHost.styles, addon: "wb-addon-tags" });
    injectStyles({ id: NARROW_STYLE_ID, css: NARROW_CSS, addon: "wb-addon-tags" });
  }, []);

  var data = snap.data;
  var totals = (data && data.totals) || {};
  var topTags = (data && data.rankings && data.rankings.topTags) || [];
  var generatedAt = data && data.generatedAt;
  var stale = !!(snap.error && data);

  function openCaliber() {
    stack.push({
      id: "caliber", kind: "bottom", title: t.panelTitle,
      render: function (bag) {
        return h(CaliberPanel, { ch: ch, snap: snap, t: t, close: bag.close });
      },
    });
  }

  var kpi = h("div", { className: "wbg-kpis wbg-kpis-2" },
    h(ch.Kpi, { key: "tags", label: t.tags, value: Number(totals.tags || 0), lang: lang }),
    h(ch.Kpi, { key: "used", label: t.used, value: Number(totals.used || 0), lang: lang }),
    h(ch.Kpi, { key: "mappings", label: t.mappings, value: Number(totals.mappings || 0), lang: lang }),
    h(ch.Kpi, { key: "items", label: t.items, value: Number(totals.items || 0), lang: lang })
  );

  var rankMax = topTags.reduce(function (max, row) { return Math.max(max, Number(row.count || 0)); }, 0) || 1;
  var topCard = h("section", { className: "wbg-narrow-top" },
    h("div", { className: "wbg-narrow-top-head" },
      h("h3", null, t.top),
      h("span", { className: "wbg-hint" }, t.topNote)
    ),
    topTags.length
      ? topTags.map(function (row, index) {
          var count = Number(row.count || 0);
          var pct = Math.max(4, Math.round((count / rankMax) * 100));
          return h("button", {
            key: String(row.id || index), type: "button", className: "wbg-narrow-rank",
            "aria-label": t.rank + (index + 1) + " " + row.name + " " + count + t.times,
            onClick: function () {
              if (typeof props.onNavigate === "function") props.onNavigate("tags", { text: row.name });
            },
          },
            h("span", { className: "wbg-narrow-pos" }, String(index + 1)),
            h("span", { className: "wbg-narrow-name" },
              h("i", { className: "wbg-narrow-fill", style: { width: pct + "%" }, "aria-hidden": "true" }),
              h("span", null, String(row.name || ""))
            ),
            h("span", { className: "wbg-narrow-count" }, String(count))
          );
        })
      : h("div", { className: "wbg-narrow-empty" }, t.noTop)
  );

  var body = h("div", { className: "wbg-narrow-stats" },
    h("div", { className: "wbg-narrow-head" },
      h("h2", null, t.title),
      h("span", { className: "wbg-narrow-scope" }, rangeLabel(t, snap.range, snap.custom)),
      h("button", {
        className: "wbg-iconbtn", type: "button", "aria-label": t.caliber,
        onClick: openCaliber,
      }, t.caliber),
      h("button", {
        className: "wbg-iconbtn", type: "button", "aria-label": t.refresh,
        disabled: !!snap.loading,
        onClick: function () { statsStore.refresh(); },
      }, t.refresh)
    ),
    snap.error && !data
      ? h("div", { className: "wbg-error", role: "alert" },
          h("span", null, t.loadFail + String(snap.error)),
          h("button", { className: "wbg-btn", type: "button", onClick: function () { statsStore.refresh(); } }, t.retry))
      : null,
    stale
      ? h("div", { className: "wbg-error", role: "alert" },
          h("span", null, t.loadFail + String(snap.error)),
          h("button", { className: "wbg-btn", type: "button", onClick: function () { statsStore.refresh(); } }, t.retry))
      : null,
    snap.loading && !data
      ? h("div", { className: "wbg-kpis wbg-kpis-2" },
          [0, 1, 2, 3].map(function (i) {
            return h("div", { className: "wbg-skel", key: i }, h("i", { style: { width: "40%" } }), h("i", { style: { width: "64%" } }));
          }))
      : null,
    !data && !snap.loading && !snap.error ? h("div", { className: "wbg-empty" }, h("strong", null, t.noData)) : null,
    data ? kpi : null,
    data ? topCard : null,
    generatedAt ? h("div", { className: "wbg-hint" }, t.updated + " " + String(generatedAt)) : null
  );

  return h("div", { className: "wbg-stats wbg-stats-narrow", "data-wb-layout": "narrow" },
    h(panelHost.PanelHost, { h: h, React: React, store: stack }, body)
  );
}

module.exports = TagsStatsNarrow;
