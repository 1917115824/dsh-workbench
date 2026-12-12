// 最窄一档壳（≤519）：单列站点卡 + 追加式加载 + 一个「⋯」。
// 搜索进整屏搜索页，目录进整屏目录页，筛选排序进底部面板，多选长按进入；
// 顶栏只有路径与两个图标，主平面不放第二行搜索框，也不放标签 chip 横滑条。
"use strict";

var React = require("react");
var h = React.createElement;
var PS = require("../../../../lib/panel-host.cjs");
var kit = require("../../shared/kit.cjs");
var text = kit.text;
var TB = require("../parts/topbar.cjs");
var CardsGrid = require("../parts/cards-view.cjs").CardsGrid;
var LoadMore = require("../parts/list-view.cjs").LoadMore;
var SParts = require("./shell-parts.cjs");
var useSitesState = require("./sites-state.cjs").useSitesState;

function SitesNarrow(props) {
  var lang = props.lang || "zh";
  var cfg = props.cfg || {};
  // append：只追加不翻页；panel：目录/搜索/筛选/详情全部走面板栈。
  var m = useSitesState({ api: props.api, lang: lang, cfg: cfg, paging: "append", form: "panel" });
  var scroll = SParts.useListScroll(m);
  var crumbsRef = React.useRef(null);
  var menuBtnRef = React.useRef(null);

  React.useEffect(function () {
    var box = crumbsRef.current;
    if (box) box.scrollLeft = box.scrollWidth;
  }, [m.current.id, (m.current.path || []).length]);

  var topbar = m.selectOn ? SParts.SelectTopbar({ m: m }) : h("div", { className: "wbs-topbar wbs-topbar-slim wbs-topbar-narrow" },
    SParts.Crumbs({ m: m, crumbsRef: crumbsRef }),
    h(TB.IconAction, {
      icon: "search", label: text(lang, "searchTitle"), on: !!m.textQuery,
      onClick: m.openSearch,
    }),
    h(TB.IconAction, {
      icon: "more-horizontal", label: text(lang, "more"),
      on: (m.tagFilter.length > 0) || !!m.textQuery,
      badge: m.tagFilter.length + (m.textQuery ? 1 : 0),
      onClick: m.openMenu, btnRef: menuBtnRef,
    }),
  );

  var main = h("section", { className: "wbs-main" },
    topbar,
    SParts.ErrorStrip({ m: m }),
    SParts.FilterNote({ m: m }),
    h("div", { className: "wbs-scroll", ref: scroll.ref, onScroll: scroll.onScroll },
      h(CardsGrid, {
        lang: lang, sites: m.sites, loading: m.loading, filtered: m.filtered, cols: 1,
        selectOn: m.selectOn, selected: m.selected,
        onToggleSelect: m.toggleSelected,
        onLongPress: m.startSelect,
        onOpen: m.openDetail,
        onClearFilter: m.clearFilter,
      }),
    ),
    h(LoadMore, {
      lang: lang, sites: m.sites, total: m.total, hasMore: m.hasMore,
      loading: m.loading, onLoadMore: m.loadMore,
    }),
    SParts.BatchBar({ m: m }),
  );

  var body = h(PS.PanelHost, { h: h, React: React, store: m.panels }, main);
  return SParts.Root({ m: m, layout: "narrow", children: body });
}

module.exports = { SitesNarrow: SitesNarrow };
