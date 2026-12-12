// 中档壳（760–899）：左侧目录窄栏 + 右两列站点卡，没有表格。
// 与宽档的差别是结构性的——右侧不是六列表格而是卡片流，站点详情走整屏；
// 与紧凑档的差别是多了一条常驻目录侧栏，目录管理不必再进目录屏。
"use strict";

var React = require("react");
var h = React.createElement;
var PS = require("../../../../lib/panel-host.cjs");
var kit = require("../../shared/kit.cjs");
var text = kit.text;
var TB = require("../parts/topbar.cjs");
var TreePane = require("../parts/tree-pane.cjs").TreePane;
var CardsGrid = require("../parts/cards-view.cjs").CardsGrid;
var Pager = require("../parts/list-view.cjs").Pager;
var SParts = require("./shell-parts.cjs");
var useSitesState = require("./sites-state.cjs").useSitesState;

function SitesMid(props) {
  var lang = props.lang || "zh";
  var cfg = props.cfg || {};
  // 760px 仍有 200px 侧栏，表单用居中对话框；详情用整屏 push（见设计稿 §3）。
  var m = useSitesState({ api: props.api, lang: lang, cfg: cfg, paging: "pages", form: "dialog" });
  var scroll = SParts.useListScroll(m);
  var crumbsRef = React.useRef(null);
  var menuBtnRef = React.useRef(null);

  React.useEffect(function () {
    var box = crumbsRef.current;
    if (box) box.scrollLeft = box.scrollWidth;
  }, [m.current.id, (m.current.path || []).length]);

  var topbar = m.selectOn ? SParts.SelectTopbar({ m: m }) : h("div", { className: "wbs-topbar" },
    SParts.Crumbs({ m: m, crumbsRef: crumbsRef }),
    h("div", { className: "wbs-topactions" },
      h(TB.IconAction, { icon: "search", label: text(lang, "searchTitle"), on: !!m.textQuery, onClick: m.openSearch }),
      h(TB.IconAction, {
        icon: "more-horizontal", label: text(lang, "more"),
        on: (m.tagFilter.length > 0) || !!m.textQuery,
        badge: m.tagFilter.length + (m.textQuery ? 1 : 0),
        onClick: m.openMenu, btnRef: menuBtnRef,
      }),
      h("div", { className: "wbs-grow" }),
      SParts.NewSiteButton({ m: m }),
    ),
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

  var split = h("div", { className: "wbs-midsplit" },
    h(TreePane, { m: m }),
    main,
  );

  var body = h(PS.PanelHost, { h: h, React: React, store: m.panels }, split);
  return SParts.Root({ m: m, layout: "mid", children: body });
}

module.exports = { SitesMid: SitesMid };
