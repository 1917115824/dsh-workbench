// 宽档壳（容器宽度 ≥900）：可拖宽的左右分栏 + 六列表格 + 行内展开详情。
// 这一档把目录常驻在左侧，行内能直接看到链接、目录、标签，所以「详情」不必进面板；
// 顶栏并排摆搜索、标签筛选、删除所选与新建。结构写死在这一份代码里，不做任何宽度判断。
"use strict";

var React = require("react");
var h = React.createElement;
var SP = require("../../../../lib/split-panel.cjs");
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var TB = require("../parts/topbar.cjs");
var TagFilter = require("../../ui/tagfilter.cjs");
var TreePane = require("../parts/tree-pane.cjs").TreePane;
var TableView = require("../parts/list-view.cjs").TableView;
var Pager = require("../parts/list-view.cjs").Pager;
var MP = require("../parts/main-parts.cjs");
var SParts = require("./shell-parts.cjs");
var useSitesState = require("./sites-state.cjs").useSitesState;

function SitesWide(props) {
  var lang = props.lang || "zh";
  var cfg = props.cfg || {};
  var m = useSitesState({ api: props.api, lang: lang, cfg: cfg, paging: "pages", form: "dialog" });
  var scroll = SParts.useListScroll(m);
  var crumbsRef = React.useRef(null);
  var scrollRef = scroll.ref;

  // 面包屑走到很深的目录时自动滚到末尾，路径再长也不会把「新建站点」挤出去。
  React.useEffect(function () {
    var box = crumbsRef.current;
    if (box) box.scrollLeft = box.scrollWidth;
  }, [m.current.id, (m.current.path || []).length]);

  var topbar = m.selectOn ? SParts.SelectTopbar({ m: m }) : h("div", { className: "wbs-topbar" },
    SParts.Crumbs({ m: m, crumbsRef: crumbsRef }),
    h("div", { className: "wbs-topactions" },
      m.treeCollapsed
        ? h("button", { type: "button", className: "wbs-btn sm", title: text(lang, "showTree"), onClick: m.showTree },
          h(Icon, { name: "chevron-right", size: 13 }), text(lang, "showTree"))
        : null,
      TB.SearchBox({
        lang: lang, value: m.searchInput,
        onInput: m.setSearchInput, onSubmit: m.submitSearch, onClear: m.clearSearch,
      }),
      h(TagFilter, {
        api: m.api, text: function (k) { return text(lang, k); }, Icon: Icon,
        visible: m.tagsVisible, ids: m.tagFilter, reloadKey: m.tagReload,
        onChange: m.setTagFilter,
      }),
      h("div", { className: "wbs-grow" }),
      m.selectedIds.length
        ? h("button", { type: "button", className: "wbs-btn danger", onClick: m.deleteSelected },
          h(Icon, { name: "trash", size: 13 }), text(lang, "deleteSelected") + " (" + m.selectedIds.length + ")")
        : null,
      SParts.NewSiteButton({ m: m }),
    ),
  );

  var main = h("section", { className: "wbs-main" },
    topbar,
    SParts.ErrorStrip({ m: m }),
    h("div", { className: "wbs-scroll", ref: scrollRef, onScroll: scroll.onScroll },
      h(TableView, {
        lang: lang, sites: m.sites, loading: m.loading, filtered: m.filtered,
        columns: "wide", expandable: true, tagsVisible: m.tagsVisible,
        sortCol: m.sortCol, sortIcon: m.sortIcon, onSort: m.sortBy,
        allSelected: m.allSelected, onToggleAll: m.toggleAll,
        selected: m.selected, onToggleSelect: m.toggleSelected,
        expandedId: m.expandedRow ? String(m.expandedRow.id) : "",
        renderActions: renderActions,
        renderDetail: renderDetail,
        onClearFilter: m.clearFilter,
      }),
    ),
    h(Pager, {
      lang: lang, total: m.total, page: m.page, pages: m.pages,
      onPage: m.setPage, pageSize: m.pageSize, onPageSize: m.setPageSize,
      showPageSize: true,
    }),
  );

  function renderActions(site) {
    return MP.Actions({
      lang: lang, site: site, expandedRow: m.expandedRow,
      onToggle: m.setExpandedRow,
      onEdit: m.openEdit,
      onDelete: m.openDeleteSite,
    });
  }

  function renderDetail(site) {
    return MP.Detail({
      lang: lang, compact: false, site: site, expandedRow: m.expandedRow,
      store: m.panels, showToast: m.showToast,
    });
  }

  // 目录收起后主区独占整行：收起的目录还在，只是不占宽度。
  var body = m.treeCollapsed
    ? main
    : h("div", { className: "wbs-body" },
      h(SP.SplitPanel, {
        h: h,
        width: m.treeWidth,
        minWidth: 200,
        maxWidth: 520,
        collapsed: false,
        onWidth: m.setTreeWidth,
        label: text(lang, "splitTip"),
        left: h(TreePane, { m: m, showCollapse: true }),
        right: main,
      }),
    );

  return SParts.Root({ m: m, layout: "wide", children: body });
}

module.exports = { SitesWide: SitesWide };
