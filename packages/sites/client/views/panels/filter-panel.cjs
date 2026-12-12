// 窄档「搜索与筛选」抽屉：关键词、标签、排序、每页条数四块。改动先落在草稿上，点「应用」才写回列表
// 并回到第 1 页；「重置」清空标签、排序与每页都回到初始值。标签清单直接用共享的
// filter-checklist（多选、自带搜索与滚动），面板本身整屏不滚，免得底栏被滚走。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var callApi = kit.callApi;
// 共享件默认导出就是组件本体（另挂了 nearBottom），不是具名导出。
var FilterChecklist = require("../../../../lib/filter-checklist.cjs");

var SORTS = [
  { key: "update_time", label: "sortUpdate" },
  { key: "create_time", label: "sortCreate" },
  { key: "site_name", label: "sortName" },
];
var SIZES = [16, 30, 50];

// 面板正文与底栏是两个渲染槽，草稿状态只能放在 React 之外，两边才看到同一份。
function makeDraft(init) {
  var listeners = [];
  var d = {
    text: init.text || "",
    tags: (init.tags || []).slice(),
    sortCol: init.sortCol,
    sortOrder: init.sortOrder,
    pageSize: init.pageSize,
    items: [],
    query: "",
    loading: true,
  };
  d.subscribe = function (fn) {
    listeners.push(fn);
    return function () { listeners = listeners.filter(function (x) { return x !== fn; }); };
  };
  d.emit = function () { listeners.slice().forEach(function (fn) { fn(); }); };
  return d;
}

function useWatch(draft) {
  var st = React.useState(0);
  var bump = st[1];
  React.useEffect(function () {
    return draft.subscribe(function () { bump(function (n) { return n + 1; }); });
  }, []);
  return draft;
}

function FilterBody(p) {
  var draft = useWatch(p.draft);
  var lang = p.lang;
  // 关键词不在这里：搜索是顶栏图标进的整屏独立任务（docs/specs/narrow/sites.md §3），
  // 筛选面板只承担「排序 / 每页 / 标签」三件事，避免同一件事两个入口。
  return h("div", { className: "wbs-filter" },
    h("div", { className: "wbs-filter-sec" },
      h("div", { className: "wbs-filter-title" }, h(Icon, { name: "arrow-up-down", size: 13 }), text(lang, "sortLabel")),
      h("div", { className: "wbs-seg", role: "group", "aria-label": text(lang, "sortLabel") },
        SORTS.map(function (o) {
          var on = draft.sortCol === o.key;
          return h("button", {
            key: o.key, type: "button",
            className: "wbs-segbtn" + (on ? " on" : ""),
            "aria-pressed": on ? "true" : "false",
            onClick: function () { p.setSort(o.key); },
          }, text(lang, o.label), on ? h(Icon, { name: draft.sortOrder === "asc" ? "arrow-up" : "arrow-down", size: 11 }) : null);
        }),
      ),
      h("button", {
        type: "button", className: "wbs-btn sm", style: { marginTop: 8 },
        onClick: function () { p.setOrder(draft.sortOrder === "asc" ? "desc" : "asc"); },
      }, h(Icon, { name: draft.sortOrder === "asc" ? "arrow-up" : "arrow-down", size: 12 }),
      draft.sortOrder === "asc" ? text(lang, "sortAsc") : text(lang, "sortDesc")),
    ),
    h("div", { className: "wbs-filter-sec" },
      h("div", { className: "wbs-filter-title" }, h(Icon, { name: "arrow-up-down", size: 13 }), text(lang, "perPage")),
      h("div", { className: "wbs-seg", role: "group", "aria-label": text(lang, "perPage") },
        SIZES.map(function (n) {
          var on = Number(draft.pageSize) === n;
          return h("button", {
            key: n, type: "button",
            className: "wbs-segbtn" + (on ? " on" : ""),
            "aria-pressed": on ? "true" : "false",
            onClick: function () { p.setPageSize(n); },
          }, String(n));
        }),
      ),
    ),
    h("div", { className: "wbs-filter-sec" },
      h("div", { className: "wbs-filter-title" }, h(Icon, { name: "tag", size: 13 }), text(lang, "tagFilter")),
      h(FilterChecklist, {
        items: draft.items,
        selected: draft.tags,
        loading: draft.loading,
        query: draft.query,
        onQuery: p.onQuery,
        onToggle: p.onToggleTag,
        onClear: p.onClearTags,
        searchPlaceholder: text(lang, "tagSearchPlaceholder"),
        emptyText: text(lang, "noTags"),
        noMatchText: text(lang, "tagNoMatch"),
        title: text(lang, "allTags"),
        selectedText: text(lang, "tagSelected"),
        clearText: text(lang, "clear"),
        loadingText: text(lang, "loading"),
      }),
    ),
  );
}

function FilterFoot(p) {
  var draft = useWatch(p.draft);
  return h("div", { className: "wbs-form-foot" },
    h("button", { type: "button", className: "wbs-btn", onClick: p.onReset }, text(p.lang, "reset")),
    h("div", { className: "wbs-grow" }),
    h("button", { type: "button", className: "wbs-btn primary", onClick: p.onApply }, text(p.lang, "applyN", { n: draft.tags.length })),
  );
}

function openFilterPanel(p) {
  var lang = p.lang || "zh";
  var draft = makeDraft(p.value || {});
  var queryTimer = null;

  function loadTags(query) {
    draft.loading = true;
    draft.emit();
    callApi(p.api, "siteTags.search", { text: query || "", pageSize: 200 }).then(function (r) {
      draft.items = ((r && r.records) || []).map(function (t) { return { id: String(t.id), name: t.name, meta: t.refCount }; });
      draft.loading = false;
      draft.emit();
    }).catch(function () {
      draft.items = [];
      draft.loading = false;
      draft.emit();
    });
  }

  loadTags("");

  p.store.push({
    id: "sites-filter",
    kind: "bottom",
    title: text(lang, "filterTitle"),
    render: function () {
      return h(FilterBody, {
        draft: draft,
        lang: lang,
        setText: function (t) { draft.text = t; draft.emit(); },
        onQuery: function (q) {
          draft.query = q;
          draft.emit();
          if (queryTimer) clearTimeout(queryTimer);
          queryTimer = setTimeout(function () { loadTags(q); }, 220);
        },
        onToggleTag: function (id) {
          var key = String(id);
          if (draft.tags.indexOf(key) >= 0) draft.tags = draft.tags.filter(function (x) { return x !== key; });
          else draft.tags = draft.tags.concat([key]);
          draft.emit();
        },
        onClearTags: function () { draft.tags = []; draft.emit(); },
        setSort: function (col) { draft.sortCol = col; draft.emit(); },
        setOrder: function (o) { draft.sortOrder = o; draft.emit(); },
        setPageSize: function (n) { draft.pageSize = n; draft.emit(); },
      });
    },
    footer: function (rr) {
      return h(FilterFoot, {
        draft: draft,
        lang: lang,
        onReset: function () {
          p.store.pop("sites-filter");
          if (p.onReset) p.onReset();
        },
        onApply: function () {
          p.store.pop("sites-filter");
          if (p.onApply) p.onApply({
            text: draft.text,
            tags: draft.tags.slice(),
            sortCol: draft.sortCol,
            sortOrder: draft.sortOrder,
            pageSize: draft.pageSize,
          });
        },
      });
    },
  });
}

module.exports = { openFilterPanel: openFilterPanel };
