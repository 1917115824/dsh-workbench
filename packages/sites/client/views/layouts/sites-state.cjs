// 站点记录页的数据与交互模型：四个形态壳共用同一份状态与动作，换档只换渲染树。
// 宿主跨阈值会卸载旧壳、挂载新壳（packages/shell/client/view-outlet.cjs），所以状态不活在壳里：
// 请求/位置/筛选/分页/选中/展开态/抽屉栈都挂模块级缓存（按 api 分桶），重挂从缓存取快照，
// 同一查询签名复用同一份在途请求——换档不重发请求、不丢选择。壳只经 d 传两个行为开关（不看宽度）：
// d.paging = "pages"|"append"；d.form = "dialog"|"panel"。
"use strict";

var React = require("react");
var useState = React.useState;
var useEffect = React.useEffect;
var useRef = React.useRef;
var useCallback = React.useCallback;
var PS = require("../../../../lib/panel-host.cjs");
var kit = require("../../shared/kit.cjs");
var text = kit.text;
var hostHasAddon = kit.hostHasAddon;
var errText = kit.errText;
var callApi = kit.callApi;
var useTree = require("../parts/tree-data.cjs").useTree;
var morePanel = require("../panels/more-panel.cjs");
var filterPanel = require("../panels/filter-panel.cjs");
var formPanel = require("../panels/form-panel.cjs");
var openDirScreen = require("../parts/dir-browser.cjs").openDirScreen;
var openSearchScreen = require("../parts/search-screen.cjs").openSearchScreen;
var Overlays = require("../panels/modals.cjs").Overlays;
var MP = require("../parts/main-parts.cjs");

// 每个 api 实例一份缓存：请求在途表、界面状态快照、抽屉栈。
var CACHE = typeof WeakMap === "function" ? new WeakMap() : null;
var FALLBACK = { request: {}, ui: {} };

function bucket(api) {
  if (!CACHE || !api || typeof api !== "object") return FALLBACK;
  var st = CACHE.get(api);
  if (!st) {
    st = { request: {}, ui: {} };
    CACHE.set(api, st);
  }
  return st;
}

// 同一个查询签名只发一次请求：换壳重挂时命中缓存，刷新（tick）或 arg 变化才重发。
function cachedList(api, st, args, tick) {
  var key = "sites.list " + JSON.stringify(args) + " #" + tick;
  var hit = st.request[key];
  if (hit) return hit;
  var promise = callApi(api, "sites.list", args);
  st.request[key] = promise;
  promise.catch(function () {
    if (st.request[key] === promise) delete st.request[key];
  });
  return promise;
}

// 缓存的 useState：初值取缓存快照，每次写回缓存，重挂后接着用。
function useCached(api, key, makeInit) {
  var st = bucket(api);
  var pair = useState(function () {
    if (Object.prototype.hasOwnProperty.call(st.ui, key)) return st.ui[key];
    return makeInit();
  });
  var set = useCallback(function (next) {
    pair[1](function (prev) {
      var value = typeof next === "function" ? next(prev) : next;
      st.ui[key] = value;
      return value;
    });
  }, [api, key]);
  return [pair[0], set];
}

function useSitesState(d) {
  var api = d.api;
  var lang = d.lang || "zh";
  var cfg = d.cfg || {};
  var paging = d.paging === "append" ? "append" : "pages";
  var formMode = d.form === "panel" ? "panel" : "dialog";
  var st = bucket(api);

  var cfgSize = Math.floor(Number(cfg["list.pageSize"]));
  if (!(cfgSize > 0)) cfgSize = 16;
  var cfgSortCol = ["update_time", "create_time", "site_name"].indexOf(cfg["list.sortColumn"]) >= 0 ? cfg["list.sortColumn"] : "update_time";
  var cfgSortOrder = cfg["list.sortOrder"] === "asc" ? "asc" : "desc";
  var cfgConfirm = cfg["ui.confirmDelete"] !== false;
  var cfgToast = Math.floor(Number(cfg["ui.toastDuration"]));
  if (!(cfgToast >= 800)) cfgToast = 2600;

  var [toast, setToast] = useState(null);
  var [editing, setEditingCached] = useCached(api, "editing", function () { return null; });
  var [dirDlg, setDirDlg] = useCached(api, "dirDlg", function () { return null; });
  var [deleting, setDeleting] = useCached(api, "deleting", function () { return null; });
  var [current, setCurrentCached] = useCached(api, "current", function () { return { id: "0", path: [] }; });
  var [sites, setSites] = useCached(api, "sites", function () { return null; });
  var [total, setTotal] = useState(0);
  var [page, setPage] = useCached(api, "page", function () { return 1; });
  var [pageSize, setPageSize] = useCached(api, "pageSize", function () { return cfgSize; });
  var [textQuery, setTextQuery] = useCached(api, "textQuery", function () { return ""; });
  var [searchInput, setSearchInput] = useCached(api, "searchInput", function () { return ""; });
  var [tagFilter, setTagFilter] = useCached(api, "tagFilter", function () { return []; });
  var [tagReload, setTagReload] = useState(0);
  var [tagOn, setTagOn] = useState(false);
  var [sortCol, setSortCol] = useCached(api, "sortCol", function () { return cfgSortCol; });
  var [sortOrder, setSortOrder] = useCached(api, "sortOrder", function () { return cfgSortOrder; });
  var [loading, setLoading] = useState(false);
  var [error, setError] = useState("");
  var [tick, setTick] = useState(0);
  var [expandedRow, setExpandedRow] = useState(null);
  var [selected, setSelected] = useCached(api, "selected", function () { return {}; });
  var [selectOn, setSelectOn] = useCached(api, "selectOn", function () { return false; });
  var [moveMode, setMoveMode] = useState(false);
  var [rootOver, setRootOver] = useState(false);
  var [treeWidth, setTreeWidth] = useCached(api, "treeWidth", function () { return 236; });
  var [treeCollapsed, setTreeCollapsed] = useCached(api, "treeCollapsed", function () { return false; });
  var dragRef = useRef("");
  var rowsRef = useRef(sites || []);
  var panelsRef = useRef(null);
  if (!panelsRef.current) panelsRef.current = PS.createStore();
  var panels = panelsRef.current;

  var tree = useTree({
    api: api,
    lang: lang,
    showToast: showToast,
    initial: { kids: st.ui.treeKids || {}, expanded: st.ui.treeExpanded || {} },
    onChange: function (kind, value) { st.ui[kind === "kids" ? "treeKids" : "treeExpanded"] = value; },
  });

  var rows = sites || [];
  rowsRef.current = rows;

  function showToast(msg, kind) {
    setToast({ msg: msg, kind: kind || "" });
  }

  function bump() {
    setTick(function (x) { return x + 1; });
  }

  useEffect(function () {
    if (!toast) return undefined;
    var timer = setTimeout(function () { setToast(null); }, cfgToast);
    return function () { clearTimeout(timer); };
  }, [toast, cfgToast]);

  useEffect(function () {
    tree.refreshTree();
    callApi(api, "sites.capabilities").then(function (r) {
      var on = !!(r && r.tags) && hostHasAddon("wb-addon-tags");
      setTagOn(on);
      if (!on) setTagFilter([]);
    }).catch(function () { setTagOn(false); });
  }, []);

  useEffect(function () {
    var off = api.subscribe(function (msg) {
      if (!msg) return;
      if (msg.event === "sites-changed") bump();
      if (msg.event === "tags-changed") setTagReload(function (x) { return x + 1; });
      if (msg.event === "site-nodes-changed") {
        bump();
        tree.refreshTree();
      }
    });
    return function () { if (typeof off === "function") off(); };
  }, []);

  useEffect(function () {
    var alive = true;
    setLoading(true);
    setError("");
    var args = {
      nodeId: current.id,
      text: textQuery,
      tagIds: tagFilter,
      pageNumber: page,
      pageSize: pageSize,
      sortColumn: sortCol,
      sortOrder: sortOrder,
    };
    cachedList(api, st, args, tick).then(function (r) {
      if (!alive) return;
      var records = r.records || [];
      if (paging === "append" && page > 1) {
        var seen = {};
        var merged = [];
        (rowsRef.current || []).concat(records).forEach(function (s) {
          if (!seen[s.id]) { seen[s.id] = 1; merged.push(s); }
        });
        setSites(merged);
      } else {
        setSites(records);
      }
      setTotal(Number(r.total || 0));
    }).catch(function (e) {
      if (!alive) return;
      if (page === 1) setSites([]);
      setTotal(0);
      setError(text(lang, "loadFail", { msg: errText(e) }));
    }).then(function () {
      if (alive) setLoading(false);
    });
    return function () { alive = false; };
  }, [current.id, textQuery, tagFilter.join(","), page, pageSize, sortCol, sortOrder, tick]);

  useEffect(function () {
    if (current.id === "0") return undefined;
    var alive = true;
    callApi(api, "siteNodes.path", { id: current.id }).then(function (rows2) {
      if (!alive) return;
      if (!rows2 || !rows2.length) {
        setCurrentCached({ id: "0", path: [] });
        return;
      }
      if ((current.path || []).length !== rows2.length) setCurrentCached({ id: current.id, path: rows2 });
    }).catch(function () {});
    return function () { alive = false; };
  }, [current.id, tick]);

  // 抽屉栈重挂后按记录复原：只复原「自己能重建」的几层，详情层要具体站点，不硬撑。
  useEffect(function () {
    var off = panels.subscribe(function () {
      st.ui.openPanels = panels.list.map(function (item) { return item && item.id; });
    });
    var wanted = st.ui.openPanels || [];
    if (wanted.length && panels.depth() === 0) {
      wanted.forEach(function (id) {
        if (id === "sites-menu") openMenu();
        else if (id === "sites-filter") openFilter();
        else if (id === "sites-search") openSearch();
        else if (id === "sites-dirs") openDirs();
      });
    }
    return function () { if (typeof off === "function") off(); };
  }, []);

  function selectDir(id) {
    if (id === "0") {
      setCurrentCached({ id: "0", path: [] });
      setPage(1);
      return;
    }
    callApi(api, "siteNodes.path", { id: id }).then(function (rows2) {
      if (!rows2 || !rows2.length) return;
      setCurrentCached({ id: id, path: rows2 });
      setPage(1);
    }).catch(function (e) {
      showToast(text(lang, "opFail", { msg: errText(e) }), "err");
    });
  }

  function selectCrumb(node, index) {
    setCurrentCached({ id: String(node.id), path: (current.path || []).slice(0, index + 1) });
    setPage(1);
  }

  function applyMove(sourceId, targetId, moveType) {
    callApi(api, "siteNodes.move", { sourceId: sourceId, targetId: targetId, moveType: moveType }).then(function () {
      showToast(text(lang, "moved"));
      tree.refreshTree();
      bump();
    }).catch(function (e) {
      showToast(text(lang, "opFail", { msg: errText(e) }), "err");
    });
  }

  function nodeProps(node) {
    var moveModeOn = moveMode;
    return {
      draggable: moveModeOn,
      onDragStart: function (e) { if (!moveModeOn) return; dragRef.current = String(node.id); if (e.dataTransfer) e.dataTransfer.effectAllowed = "move"; },
      onDragOver: function (e) { e.preventDefault(); },
      onDrop: function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (!moveModeOn) return;
        var sourceId = dragRef.current;
        dragRef.current = "";
        if (!sourceId || sourceId === String(node.id)) return;
        // 拖到折叠目录上成为其子目录；拖到展开目录上排到它后面（moveType 2）。
        applyMove(sourceId, node.id, tree.expanded[node.id] ? 2 : 0);
      },
    };
  }

  function onDropRoot(e) {
    e.preventDefault();
    e.stopPropagation();
    setRootOver(false);
    if (!moveMode) return;
    var sourceId = dragRef.current;
    dragRef.current = "";
    if (!sourceId) return;
    // 移回根级不改后端语义：以最后一个根级目录为参照，moveType=2 落在它的同级。
    var roots = (tree.kids["0"] || []).filter(function (n) { return String(n.id) !== String(sourceId); });
    var last = roots[roots.length - 1];
    if (!last) {
      showToast(text(lang, "rootDropEmpty"), "err");
      return;
    }
    applyMove(sourceId, last.id, 2);
  }

  var selectedIds = Object.keys(selected).filter(function (id) { return selected[id]; });
  var allSelected = rows.length > 0 && rows.every(function (s) { return selected[s.id]; });
  var filtered = !!textQuery || tagFilter.length > 0;
  var pages = Math.max(1, Math.ceil(total / pageSize));
  var hasMore = rows.length < total;
  var tagsVisible = tagOn && hostHasAddon("wb-addon-tags");

  function openCreate() {
    if (formMode === "panel") {
      formPanel.openSiteForm({
        store: panels, api: api, lang: lang, mode: "create", site: null,
        current: current, tagOn: tagsVisible, onSaved: onSaved,
      });
      return;
    }
    setEditingCached({ mode: "create", site: null });
  }

  function openEdit(site) {
    if (formMode === "panel") {
      formPanel.openSiteForm({
        store: panels, api: api, lang: lang, mode: "edit", site: site,
        current: current, tagOn: tagsVisible, onSaved: onSaved,
      });
      return;
    }
    setEditingCached({ mode: "edit", site: site });
  }

  function onSaved() {
    setEditingCached(null);
    showToast(text(lang, "saved"));
    bump();
  }

  function onDirDone() {
    var dlg = dirDlg;
    setDirDlg(null);
    bump();
    tree.refreshTree();
    if (dlg && dlg.mode === "create") {
      var parentId = String(dlg.parentId || "0");
      tree.expandNode(parentId);
      tree.loadChildren(parentId).catch(function () {});
    }
    if (dlg && dlg.mode === "delete" && (current.path || []).some(function (p) { return String(p.id) === String(dlg.id); })) {
      setCurrentCached({ id: "0", path: [] });
    }
  }

  function onSiteDeleted() {
    setDeleting(null);
    showToast(text(lang, "deleted"));
    bump();
    tree.refreshTree();
  }

  function removeSite(site) {
    callApi(api, "sites.delete", { id: site.id }).then(function () {
      onSiteDeleted();
    }).catch(function (e) {
      showToast(text(lang, "opFail", { msg: errText(e) }), "err");
    });
  }

  function onDeleteSite(site) {
    if (cfgConfirm) setDeleting(site);
    else removeSite(site);
  }

  function deleteSelected() {
    if (!selectedIds.length) return;
    if (cfgConfirm && !window.confirm(text(lang, "bulkConfirm", { n: selectedIds.length }))) return;
    var chain = Promise.resolve();
    selectedIds.forEach(function (id) {
      chain = chain.then(function () { return callApi(api, "sites.delete", { id: id }); });
    });
    chain.then(function () {
      setSelected({});
      setSelectOn(false);
      bump();
      tree.refreshTree();
      showToast(text(lang, "deleted"));
    }).catch(function (e) {
      showToast(text(lang, "opFail", { msg: errText(e) }), "err");
    });
  }

  function sortBy(col) {
    if (sortCol === col) setSortOrder(function (o) { return o === "asc" ? "desc" : "asc"; });
    else { setSortCol(col); setSortOrder("desc"); }
    setPage(1);
  }

  function sortIcon(col) {
    var on = sortCol === col;
    var name = !on ? "arrow-up-down" : sortOrder === "asc" ? "arrow-up" : "arrow-down";
    return kit.h(kit.Icon, { name: name, size: 12, className: "wbs-sort-ico" });
  }

  function toggleSelected(site) {
    setSelected(function (prev) {
      var next = Object.assign({}, prev);
      if (next[site.id]) delete next[site.id];
      else next[site.id] = true;
      return next;
    });
  }

  function toggleAll() {
    if (allSelected) {
      setSelected({});
      return;
    }
    var next = {};
    rows.forEach(function (s) { next[s.id] = true; });
    setSelected(next);
  }

  function startSelect(site) {
    setSelectOn(true);
    setSelected(function (prev) {
      var next = Object.assign({}, prev);
      next[site.id] = true;
      return next;
    });
  }

  function exitSelect() {
    setSelectOn(false);
    setSelected({});
  }

  function submitSearch() {
    setTextQuery(searchInput.trim());
    setPage(1);
  }
  function clearSearch() {
    setSearchInput("");
    setTextQuery("");
    setPage(1);
  }

  function clearFilter() {
    setSearchInput("");
    setTextQuery("");
    setTagFilter([]);
    setPage(1);
  }

  function openPanel(panel) {
    return panels.push(panel);
  }

  function closePanel(id) {
    return panels.pop(id);
  }

  // 目录与搜索都是「屏间 push」：整屏、隐藏底屏、进返回栈（与底部抽屉区分开）。
  function openDirs() {
    openDirScreen({ store: panels, mRef: modelRef });
  }

  function openSearch() {
    openSearchScreen({ store: panels, mRef: modelRef });
  }

  function searchNow(keyword) {
    setSearchInput(keyword || "");
    setTextQuery(String(keyword || "").trim());
    setPage(1);
  }

  function applyFilter(next) {
    setSearchInput(next.text || "");
    setTextQuery((next.text || "").trim());
    setTagFilter(next.tags);
    setSortCol(next.sortCol);
    setSortOrder(next.sortOrder);
    setPageSize(next.pageSize);
    setPage(1);
  }

  function openFilter() {
    filterPanel.openFilterPanel({
      store: panels,
      api: api,
      lang: lang,
      value: { text: textQuery, tags: tagFilter, sortCol: sortCol, sortOrder: sortOrder, pageSize: pageSize },
      onApply: applyFilter,
      onReset: function () { applyFilter({ text: "", tags: [], sortCol: cfgSortCol, sortOrder: cfgSortOrder, pageSize: cfgSize }); },
    });
  }

  function openDetail(site) {
    morePanel.openSiteDetail({
      store: panels,
      lang: lang,
      site: site,
      dense: formMode === "panel",
      showToast: showToast,
      onEdit: function (s) { openEdit(s); },
      onDelete: function (s) { onDeleteSite(s); },
      onSelect: function (s) { startSelect(s); },
    });
  }

  function openMenu() {
    morePanel.openMenu({
      store: panels,
      lang: lang,
      currentLabel: (current.path || []).length ? current.path[current.path.length - 1].name : text(lang, "all"),
      filterLabel: [textQuery ? text(lang, "search") : "", tagFilter.length ? String(tagFilter.length) : ""].filter(Boolean).join(" · "),
      selectedCount: selectedIds.length,
      onCreate: openCreate,
      onTree: openDirs,
      onSearch: openSearch,
      onFilter: openFilter,
      onSelect: function () { setSelectOn(true); },
      onDeleteSelected: deleteSelected,
    });
  }

  function batchMove() {
    MP.openMoveTo({
      api: api, lang: lang, store: panels, current: current, sites: rows,
      showToast: showToast,
      onDone: function () { exitSelect(); bump(); tree.refreshTree(); },
    }, selectedIds);
  }

  function collapseTree(next) {
    setTreeCollapsed(next);
  }

  function overlays() {
    return kit.h(Overlays, {
      api: api, lang: lang, current: current, tagOn: tagsVisible,
      editing: editing, dirDlg: dirDlg, deleting: deleting, toast: toast,
      onCloseForm: function () { setEditingCached(null); },
      onSaved: onSaved,
      onCloseDir: function () { setDirDlg(null); },
      onDirDone: onDirDone,
      onCloseDelete: function () { setDeleting(null); },
      onSiteDeleted: onSiteDeleted,
    });
  }

  // 列表滚动位置不进 React 状态：换档重挂时只需读回一个数字，不触发额外渲染。
  var scrollPair = useCached(api, "listScroll", function () { return { top: 0 }; });
  var scrollBox = scrollPair[0];

  var model = {
    api: api, lang: lang, cfg: cfg,
    listScroll: scrollBox.top,
    setListScroll: function (v) { scrollBox.top = v; },
    cfgSize: cfgSize, cfgSortCol: cfgSortCol, cfgSortOrder: cfgSortOrder, cfgConfirm: cfgConfirm, cfgToast: cfgToast,
    tree: tree,
    move: { moveMode: moveMode, setMoveMode: setMoveMode, rootOver: rootOver, setRootOver: setRootOver, nodeProps: nodeProps, onDropRoot: onDropRoot },
    current: current, selectDir: selectDir, selectCrumb: selectCrumb,
    sites: rows, total: total, page: page, setPage: setPage, pageSize: pageSize,
    setPageSize: function (n) { setPageSize(n); setPage(1); },
    pages: pages, hasMore: hasMore, loadMore: function () { setPage(page + 1); },
    loading: loading, error: error,
    textQuery: textQuery, searchInput: searchInput, setSearchInput: setSearchInput,
    submitSearch: submitSearch, clearSearch: clearSearch, filtered: filtered,
    tagFilter: tagFilter,
    setTagFilter: function (next) { setTagFilter(next); setPage(1); },
    tagReload: tagReload, tagOn: tagOn, tagsVisible: tagsVisible,
    sortCol: sortCol, sortOrder: sortOrder, sortBy: sortBy, sortIcon: sortIcon,
    selected: selected, selectOn: selectOn, selectedIds: selectedIds, allSelected: allSelected,
    toggleSelected: toggleSelected, toggleAll: toggleAll, startSelect: startSelect,
    exitSelect: exitSelect, deleteSelected: deleteSelected, batchMove: batchMove,
    expandedRow: expandedRow, setExpandedRow: setExpandedRow,
    panels: panels, openPanel: openPanel, closePanel: closePanel,
    openCreate: openCreate, openEdit: openEdit,
    openDetail: openDetail, openMenu: openMenu, openDirs: openDirs, openSearch: openSearch,
    searchNow: searchNow,
    openFilter: openFilter, applyFilter: applyFilter, clearFilter: clearFilter,
    openDeleteSite: onDeleteSite, openDirDlg: setDirDlg,
    toast: toast, showToast: showToast,
    editing: editing, dirDlg: dirDlg, deleting: deleting,
    closeEditing: function () { setEditingCached(null); },
    closeDirDlg: function () { setDirDlg(null); },
    closeDeleting: function () { setDeleting(null); },
    onSaved: onSaved, onDirDone: onDirDone, onSiteDeleted: onSiteDeleted,
    treeWidth: treeWidth, setTreeWidth: setTreeWidth,
    treeCollapsed: treeCollapsed, collapseTree: collapseTree,
    showTree: function () { setTreeCollapsed(false); },
    overlays: overlays,
  };
  var modelRef = useRef(model);
  modelRef.current = model;
  return model;
}

module.exports = { useSitesState: useSitesState };
