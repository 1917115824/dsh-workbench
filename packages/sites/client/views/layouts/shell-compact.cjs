// 紧凑档壳（520–759）：两列站点卡 + 页码翻页。
// 与最窄档只差两处真实结构：列数（2）与翻页模型（页码而不是加载更多）；
// 顶栏、面板栈、搜索页、目录页与最窄档共用同一批零件，不靠宽度规则改结构。
"use strict";

var React = require("react");
var h = React.createElement;
var PS = require("../../../../lib/panel-host.cjs");
var kit = require("../../shared/kit.cjs");
var text = kit.text;
var TB = require("../parts/topbar.cjs");
var CardsGrid = require("../parts/cards-view.cjs").CardsGrid;
var Pager = require("../parts/list-view.cjs").Pager;
var SParts = require("./shell-parts.cjs");
var useSitesState = require("./sites-state.cjs").useSitesState;

function SitesCompact(props) {
  var lang = props.lang || "zh";
  var cfg = props.cfg || {};
  // pages：卡片流按页码翻页；panel：目录/搜索/筛选/详情全部走面板栈。
  var m = useSitesState({ api: props.api, lang: lang, cfg: cfg, paging: "pages", form: "panel" });
  var scroll = SParts.useListScroll(m);
  var crumbsRef = React.useRef(null);
  var menuBtnRef = React.useRef(null);

  React.useEffect(function () {
    var box = crumbsRef.current;
    if (box) box.scrollLeft = box.scrollWidth;
  }, [m.current.id, (m.current.path || []).length]);

  var topbar = m.selectOn ? SParts.SelectTopbar({ m: m }) : h("div", { className: "wbs-topbar wbs-topbar-slim" },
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
        lang: lang, sites: m.sites, loading: m.loading, filtered: m.filtered, cols: 2,
        selectOn: m.selectOn, selected: m.selected,
        onToggleSelect: m.toggleSelected,
        onLongPress: m.startSelect,
        onOpen: m.openDetail,
        onClearFilter: m.clearFilter,
      }),
    ),
    h(Pager, {
      lang: lang, total: m.total, page: m.page, pages: m.pages,
      onPage: m.setPage, pageSize: m.pageSize, onPageSize: m.setPageSize,
      showPageSize: false,
    }),
    SParts.BatchBar({ m: m }),
  );

  var body = h(PS.PanelHost, { h: h, React: React, store: m.panels }, main);
  return SParts.Root({ m: m, layout: "compact", children: body });
}

module.exports = { SitesCompact: SitesCompact };
