// 任务视图的状态与派生模型：每个尺寸段一个壳，各壳都调这一份 hook。
//
// 换壳只是换渲染，数据与交互状态都不动：宿主换 display 时会卸载旧壳再挂新壳，
// 壳里的 useState 会清零，所以状态放在模块级缓存里（见 storeFor / useStored），
// 由 api 实例与视图参数定键。壳自己只决定「怎么摆」，不决定「有什么」。
// 本文件只做状态、请求与派生（含树/筛选面板这些各壳都要用的元素），不含布局判断。

// 按展开层级算出默认展开的节点集合：改造前它定义在视图工厂里，拆状态层时漏带过来，
// 导致 refreshTree 抛 `expandedByDepth is not defined`（目录树一直报「操作失败」）。
function expandedByDepth(nodes, depth) {
  var out = new Set();
  (function walk(list, d) {
    (list || []).forEach(function (n) {
      if (d >= depth || !n.children || !n.children.length) return;
      out.add(String(n.id));
      walk(n.children, d + 1);
    });
  })(nodes, 0);
  return out;
}

// 模块级续态表：api 实例 -> 视图参数键 -> { values }。
// 用 WeakMap 挂 api 是为了跟着连接走：连接重建（api 实例换了）就是新的一份，不串会话。
var STORES = new WeakMap();

/** 视图参数的稳定键：键序无关，同一次导航在换壳前后算出来必须是同一个键。 */
function stableKey(value) {
  if (value === null || value === undefined) return "";
  if (typeof value !== "object") return String(value);
  var out = {};
  Object.keys(value).sort().forEach(function (k) { out[k] = value[k]; });
  return JSON.stringify(out);
}

function storeFor(api, viewParams) {
  var byApi = STORES.get(api);
  if (!byApi) { byApi = new Map(); STORES.set(api, byApi); }
  var key = stableKey(viewParams);
  var store = byApi.get(key);
  if (!store) { store = { values: new Map() }; byApi.set(key, store); }
  return store;
}

module.exports = function useTasksState(ctx) {
  var React = ctx.React;
  var api = ctx.api;
  var cfg = ctx.cfg || {};
  var viewParams = ctx.viewParams;
  var lang = ctx.lang === "en" ? "en" : "zh";
  // 是否窄档：一次性弹窗据此决定铺成整屏 sheet（宽窄共用同一份弹窗接线）。
  var compact = ctx.compact === true;
  var t = ctx.t;
  var allTables = ctx.allTables;
  var treeWalk = ctx.treeWalk;
  var cx = ctx.cx;
  var Icon = ctx.Icon;
  var TreeNode = ctx.TreeNode;
  var TagFilter = ctx.TagFilter;
  var injectCss = ctx.injectCss;
  var h = React.createElement;
  // 换壳续态：宿主按 display 换 component 类型，旧壳卸载、新壳挂载，useState 全部清零。
  // 状态按「api 实例 + 视图参数」缓存在模块级，新壳挂上来原样读回——切档不重发请求，
  // 选中、分页、展开、滚动这些用户刚做的动作都还在。壳仍各自调本 hook，只是共用同一份缓存。
  var store = storeFor(api, viewParams);
  // 导航只在参数真变时重放：参数键记在缓存里，换壳重挂（同参数）不会把用户刚改的筛选冲掉。

  /** 模块级缓存版的 useState：初值取上次留下的那份，每次渲染回写最新值。
   *  不做惰性初始化：垫片里的 useState 只接受值，传函数会被原样存成状态。 */
  function useStored(name, initial) {
    var pair = React.useState(store.values.has(name) ? store.values.get(name) : initial);
    store.values.set(name, pair[0]);
    return pair;
  }
  var filters = require("../task-filter-model.cjs");
  var renderFilters = require("../task-filter-panel.cjs");
  var claimBatch = require("../claim-batch.cjs");
  var SW = require("../../../../lib/switch.cjs");
  var Query = require("../../../../lib/client/query.cjs");

    var activityNavigation = filters.navigation(viewParams);
    var taskNavigation = filters.taskNavigation(viewParams);
    var tableNavigation = !activityNavigation && viewParams && viewParams.tableId;
    var groupNavigation = !activityNavigation && !tableNavigation && viewParams && viewParams.groupId;
    var nodeNavigation = tableNavigation || groupNavigation;
    var cfgSize = Math.floor(Number(cfg["list.pageSize"]));
    if (!(cfgSize > 0)) cfgSize = 12;
    var cfgDepth = Math.floor(Number(cfg["ui.expandDepth"]));
    if (!(cfgDepth >= 0)) cfgDepth = 2;
    var cfgSort = typeof cfg["list.sort"] === "string" ? cfg["list.sort"] : "auto";
    var cfgConfirm = cfg["ui.confirmDelete"] !== false;

    var treeS = useStored("tree", []);
    var tree = treeS[0], setTree = treeS[1];
    var expS = useStored("expanded", new Set());
    var expanded = expS[0], setExpanded = expS[1];
    // 默认展开只做一次：缓存里已经记过就不用再按层级重算，否则换壳会把用户手动折叠的分支又摊开。
    var expInitRef = { current: !!store.values.get("expInit") };
    var targetS = useStored("target", taskNavigation ? { groupId: "1", tableId: null } : tableNavigation ? { tableId: String(tableNavigation), groupId: viewParams.groupId } : { groupId: groupNavigation ? String(groupNavigation) : "1", tableId: null });
    var target = targetS[0], setTarget = targetS[1];
    var pathS = useStored("path", []);
    var currentPath = pathS[0], setCurrentPath = pathS[1];
    // 视图切走会卸载，用会话存储还原上次的筛选；显式导航（排行/热力图跳转）优先并覆盖它。
    var storedFilters = taskNavigation ? null : filters.load(viewParams);
    var initialMissing = taskNavigation ? false : storedFilters ? storedFilters.missing : !activityNavigation && !nodeNavigation && !!(viewParams && viewParams.difficultyMissing === true);
    var missingS = useStored("missing", initialMissing);
    var difficultyMissing = missingS[0], setDifficultyMissing = missingS[1];
    // 默认快捷预设（ui.defaultPreset）只在没有会话筛选记忆、也没有显式导航时套用一次。
    var defaultPreset = filters.presetValue(cfg["ui.defaultPreset"]);
    var filterState = useStored("filter", taskNavigation ? filters.empty() : (storedFilters && storedFilters.value) || activityNavigation || defaultPreset || filters.empty());
    var filterValue = filterState[0], setFilterValue = filterState[1];
    React.useEffect(function () { filters.save(filterValue, difficultyMissing, viewParams); }, [filterValue, difficultyMissing, JSON.stringify(viewParams || {})]);
    var panelState = useStored("panelOpen", false), panelOpen = panelState[0], setPanelOpen = panelState[1];
    var hintState = React.useState(""), filterHint = hintState[0], setFilterHint = hintState[1];
    var panelId = React.useId();
    var searchS = useStored("search", taskNavigation || "");
    var searchDraft = searchS[0], setSearchDraft = searchS[1];
    var tqS = useStored("treeQuery", "");
    var treeQuery = tqS[0], setTreeQuery = tqS[1];
    var titleS = useStored("titleKey", taskNavigation || "");
    var titleKey = titleS[0], setTitleKey = titleS[1];
    var tagReloadS = useStored("tagReload", 0);
    var tagReload = tagReloadS[0], setTagReload = tagReloadS[1];
    // 筛选面板的工作区清单与任务列表分开拉，失败只让该分组降级为空。
    var filterTagIdsS = useStored("filterTagIds", []);
    var filterTagIds = filterTagIdsS[0], setFilterTagIds = filterTagIdsS[1];
    var pageS = useStored("page", 1);
    var pageNumber = pageS[0], setPageNumber = pageS[1];
    var sizeS = useStored("pageSize", cfgSize);
    var pageSize = sizeS[0], setPageSize = sizeS[1];
    // 列表查询：缓存键 = tasks.list + 全部筛选/分页参数。tasks-changed 只失效这一条，
    // 不重取树、标签与路径；重取时保留上一页数据，避免整页闪空。
    // 换壳重挂的第一轮取数走缓存（staleTime 只在挂载首轮给 30s）：查询层默认「新订阅者一律补一条」，
    // 换档时会多打一次 tasks.list。之后立刻回到默认值，筛选/翻页仍按原样重新取数。
    var resumed = store.values.has("booted");
    if (!resumed) store.values.set("booted", true);
    var bootS = React.useState(resumed);
    var booting = bootS[0];
    React.useEffect(function () { if (booting) bootS[1](false); }, []);
    var listQ = Query.useQuery(React, api, {
      action: "tasks.list",
      args: Object.assign({
        titleKey: titleKey,
        tableId: target.tableId, groupId: target.tableId ? null : target.groupId,
        pageNumber: pageNumber, pageSize: pageSize,
        tagIds: filterTagIds, difficultyMissing: difficultyMissing,
        sort: nodeNavigation || cfgSort === "auto" ? undefined : cfgSort,
      }, filters.args(filterValue)),
      invalidateOn: [{ event: "tasks-changed" }, { event: "task-workspaces-changed" }],
    }, { staleTime: booting ? 30000 : 0 });
    var data = listQ.data || { records: [], total: 0, current: 1, size: 0, pageable: false };
    var loading = listQ.loading;
    // 树/路径仍是手写请求，失败沿用同一个 error 位提示；列表错误优先展示查询层的。
    // error 不进模块级缓存：换壳后旧的报错还在屏幕上比丢了更糟。
    var treeErrorS = React.useState("");
    var error = listQ.error || treeErrorS[0];
    var setError = treeErrorS[1];
    var refreshList = function () { return listQ.refetch(); };
    var drawerS = useStored("drawer", false);
    var drawer = drawerS[0], setDrawer = drawerS[1];
    var managerS = useStored("manager", false);
    var manager = managerS[0], setManager = managerS[1];
    var selModeS = useStored("selectionMode", false);
    var selectionMode = selModeS[0], setSelectionMode = selModeS[1];
    var selS = useStored("selectedIds", new Set());
    var selectedIds = selS[0], setSelectedIds = selS[1];
    var selItemsS = useStored("selectedItems", []);
    var selectedItems = selItemsS[0], setSelectedItems = selItemsS[1];
    var selOpenS = useStored("selectedOpen", false);
    var selectedOpen = selOpenS[0], setSelectedOpen = selOpenS[1];
    var batchS = useStored("batchMode", null);
    var batchMode = batchS[0], setBatchMode = batchS[1];
    var createS = useStored("createState", null);
    var createState = createS[0], setCreateState = createS[1];
    var timelineS = useStored("timelineTask", null);
    var timelineTask = timelineS[0], setTimelineTask = timelineS[1];
    var doneS = useStored("doneTask", null);
    var doneTask = doneS[0], setDoneTask = doneS[1];
    var editTaskS = useStored("editTask", null);
    var editTask = editTaskS[0], setEditTask = editTaskS[1];
    // 时间线弹窗里的成员预览：弹窗保持挂载（页码/滚动不丢），预览叠在它上面。
    var timelinePreviewS = useStored("timelinePreview", null);
    var timelinePreview = timelinePreviewS[0], setTimelinePreview = timelinePreviewS[1];
    var timelineTrigger = React.useRef(null);
    var timelineReloadS = useStored("timelineReload", 0);
    var timelineReload = timelineReloadS[0], setTimelineReload = timelineReloadS[1];
    var editS = useStored("edit", null);
    var edit = editS[0], setEdit = editS[1];
    var nodeModalS = useStored("nodeModal", null);
    var nodeModal = nodeModalS[0], setNodeModal = nodeModalS[1];
    var editNameS = useStored("editName", "");
    var editName = editNameS[0], setEditName = editNameS[1];
    // 拖拽与 toast 是瞬时的，不跨壳保留：换壳时还挂着一个高亮或一条提示反而像卡住了。
    var dragS = React.useState(null);
    var dragId = dragS[0], setDragId = dragS[1];
    var dropS = React.useState(null);
    var dropId = dropS[0], setDropId = dropS[1];
    var toastS = React.useState("");
    var toast = toastS[0], setToast = toastS[1];
    var refreshRef = React.useRef({});
    React.useEffect(function () {
      var paramsKey = stableKey(viewParams);
      // 同一份参数：状态已从模块级缓存续上，重放导航只会把用户刚改的筛选冲掉。
      if (store.values.get("paramsKey") === paramsKey) return;
      store.values.set("paramsKey", paramsKey);
      if (taskNavigation) { // 任务 ID 导航优先：预填搜索并清空残留筛选，落到全部任务组。
        setSearchDraft(taskNavigation); setTitleKey(taskNavigation); setFilterValue(filters.empty()); setTarget({ groupId: "1", tableId: null });
        setDifficultyMissing(false); setFilterHint(""); setFilterTagIds([]); setPageNumber(1); setSelectedIds(new Set()); setSelectionMode(false); return;
      }
      if (!activityNavigation && !nodeNavigation) return;
      setFilterValue(activityNavigation || defaultPreset || filters.empty());
      setTarget(tableNavigation ? { tableId: String(tableNavigation), groupId: viewParams.groupId } : { groupId: groupNavigation ? String(groupNavigation) : "1", tableId: null });
      setDifficultyMissing(false); setFilterHint("");
      setSearchDraft(""); setTitleKey(""); setFilterTagIds([]); setPageNumber(1);
      setSelectedIds(new Set()); setSelectionMode(false);
    }, [JSON.stringify(viewParams || {})]);

    function say(msg) { setToast(String(msg || "")); }
    React.useEffect(function () {
      if (!toast) return;
      var id = setTimeout(function () { setToast(""); }, 3200);
      return function () { clearTimeout(id); };
    }, [toast]);

    var treeSearchRef = React.useRef(null);
    React.useEffect(function () {
      if (!drawer) return;
      var id = setTimeout(function () { if (treeSearchRef.current) treeSearchRef.current.focus(); }, 40);
      function onKey(e) { if (e.key === "Escape") setDrawer(false); }
      window.addEventListener("keydown", onKey);
      return function () { clearTimeout(id); window.removeEventListener("keydown", onKey); };
    }, [drawer]);

    var refreshTree = React.useCallback(function () {
      return api.call("taskNodes.tree").then(function (r) {
        if (r && r.ok) {
          var nodes = Array.isArray(r.result) ? r.result : [];
          setTree(nodes);
          if (!expInitRef.current) {
            expInitRef.current = true;
            store.values.set("expInit", true);
            var open = expandedByDepth(nodes, cfgDepth);
            function reveal(list, parents) { (list || []).forEach(function (n) {
              if (String(n.id) === String(nodeNavigation)) parents.forEach(function (id) { open.add(id); });
              reveal(n.children, parents.concat(String(n.id)));
            }); }
            if (nodeNavigation) reveal(nodes, []);
            setExpanded(open);
          }
        } else setError((r && r.error) || "tree load failed");
      }).catch(function (e) { setError(String(e && e.message || e)); });
    }, [api]);

    var refreshTagNav = React.useCallback(function () { setTagReload(function (n) { return n + 1; }); }, []);
    var refreshPath = React.useCallback(function (id) {
      if (!id) { setCurrentPath([]); return Promise.resolve(); }
      return api.call("taskNodes.path", { id: id }).then(function (r) {
        if (r && r.ok) setCurrentPath(Array.isArray(r.result) ? r.result : []);
      }).catch(function () {});
    }, [api]);

    refreshRef.current = { tree: refreshTree, list: refreshList, path: refreshPath, tags: refreshTagNav };

    React.useEffect(function () {
      injectCss();
      // 换档重挂（store 里已有数据）不重取：树、路径、筛选标签都在模块级缓存里，
      // 重新拉一遍只会让用户看到同一份数据的第二次请求。
      if (resumed) return;
      refreshTree();
      refreshTagNav();
      refreshPath("1");
    }, [refreshTree, refreshTagNav, refreshPath]);

    React.useEffect(function () {
      // 任务列表由查询层的 invalidateOn 接管（tasks-changed / task-workspaces-changed）；
      // 这里只保留树、路径与标签这些还没迁移到查询层的部分。
      var off = api.subscribe(function (p) {
        if (!p) return;
        if (p.event === "tasks-changed") refreshRef.current.tags();
        if (p.event === "task-nodes-changed") {
          refreshRef.current.tree();
          refreshRef.current.path(target.tableId || target.groupId);
        }
      });
      return off;
    }, [api, target.tableId, target.groupId]);

    var skipFirstPath = React.useRef(resumed);
    React.useEffect(function () {
      // 目标也来自缓存：重挂后的第一次不算「切换目录」，直接跳过。
      if (skipFirstPath.current) { skipFirstPath.current = false; return; }
      refreshPath(target.tableId || target.groupId);
    }, [target.tableId, target.groupId, refreshPath]);

    function update(task, patch) {
      var args = Object.assign({ id: task.id }, patch);
      api.call("tasks.update", args).then(function (r) {
        if (r && r.ok) refreshList();
        else say((r && r.error) || "update failed");
      });
    }

    function pickNode(node) {
      if (String(node.type) === "1") setTarget({ groupId: String(node.parent || node.parentId || ""), tableId: String(node.id) });
      else setTarget({ groupId: String(node.id), tableId: null });
      setPageNumber(1);
      setDrawer(false);
    }

    function pickPath(p, i, path) {
      if (String(p.type) === "1") {
        var parent = i > 0 ? path[i - 1] : null;
        setTarget({ groupId: parent ? String(parent.id) : "", tableId: String(p.id) });
      } else {
        setTarget({ groupId: String(p.id), tableId: null });
      }
      setPageNumber(1);
    }

    function toggleExpanded(id) {
      var next = new Set(expanded);
      if (next.has(String(id))) next.delete(String(id)); else next.add(String(id));
      setExpanded(next);
    }

    /** 一次把一串目录展开（窄屏目录面板打开时，要把当前目录的祖先链摊开）。 */
    function expandIds(ids) {
      if (!ids || !ids.length) return;
      var next = new Set(expanded);
      var changed = false;
      ids.forEach(function (id) {
        var key = String(id);
        if (next.has(key)) return;
        next.add(key);
        changed = true;
      });
      if (changed) setExpanded(next);
    }

    function addNode(parentId, type) {
      setNodeModal({ parentId: parentId, type: type, node: null });
    }

    function nodeSaved(op) {
      var cur = nodeModal;
      setNodeModal(null);
      if (cur && cur.parentId) {
        var next = new Set(expanded); next.add(String(cur.parentId)); setExpanded(next);
      }
      refreshTree();
      say(op === "create" ? t.created : t.saved);
    }

    function renameNode(id, name) {
      if (!edit || String(edit.id) !== String(id)) return;
      var v = String(name || "").trim();
      if (!v || v === String(edit.name || "")) { setEdit(null); return; }
      api.call("taskNodes.rename", { id: id, name: v }).then(function (r) {
        setEdit(null);
        if (r && r.ok) { refreshTree(); say(t.saved); }
        else say((r && r.error) || "rename failed");
      });
    }

    function deleteTask(task) {
      if (cfgConfirm && !window.confirm(t.deleteTaskConfirm)) return;
      api.call("tasks.delete", { id: task.id }).then(function (r) {
        if (r && r.ok) {
          refreshList();
          refreshTagNav();
          say(t.deleted);
        } else say((r && r.error) || "delete failed");
      });
    }

    // 时间线弹窗成员点击：先拉完整任务再开预览，失败退回成员行数据，保证预览一定能开。
    function openTimelinePreview(member, event) {
      timelineTrigger.current = (event && event.currentTarget) || timelineTrigger.current;
      api.call("tasks.get", { id: member.id }).then(function (r) {
        if (r && r.ok && r.result && r.result.task) return r.result.task;
        return member;
      }).catch(function () { return member; }).then(function (task) {
        if (task) setTimelinePreview(task);
      });
    }
    function closeTimelinePreview() {
      setTimelinePreview(null);
      var trigger = timelineTrigger.current;
      timelineTrigger.current = null;
      if (trigger && trigger.isConnected) trigger.focus({ preventScroll: true });
    }
    function bumpTimeline() { setTimelineReload(function (n) { return n + 1; }); }
    function deletePreviewTask(task) {
      if (cfgConfirm && !window.confirm(t.deleteTaskConfirm)) return;
      api.call("tasks.delete", { id: task.id }).then(function (r) {
        if (r && r.ok) {
          closeTimelinePreview();
          refreshList();
          refreshTagNav();
          bumpTimeline();
          say(t.deleted);
        } else say((r && r.error) || "delete failed");
      });
    }

    function batchDelete() {
      var ids = Array.from(selectedIds);
      if (!ids.length) return;
      if (cfgConfirm && !window.confirm(t.batchDeleteConfirm.replace("{n}", String(ids.length)))) return;
      var ok = 0, fail = 0;
      Promise.all(ids.map(function (id) {
        return api.call("tasks.delete", { id: id }).then(function (r) {
          if (r && r.ok) ok++; else fail++;
          return r;
        }).catch(function () { fail++; return null; });
      })).then(function () {
        clearSelection();
        refreshList();
        refreshTagNav();
        say(fail ? (t.deleted + " " + ok + " · " + t.deletePartial + " " + fail) : (t.deleted + " " + ok));
      });
    }

    var claimSelected = claimBatch.makeClaimSelected({
      api: api, t: t, ids: function () { return Array.from(selectedIds); }, setIds: setSelectedIds,
      clear: clearSelection, say: say, refreshList: refreshList, refreshTagNav: refreshTagNav,
    });

    function deleteNode(node) {
      if (cfgConfirm && !window.confirm(t.deleteConfirm)) return;
      api.call("taskNodes.delete", { id: node.id }).then(function (r) {
        if (r && r.ok) {
          refreshTree();
          setTarget({ groupId: "1", tableId: null });
          setPageNumber(1);
          say(t.deleted);
        } else say((r && r.error) || "delete failed");
      });
    }

    function moveNode(sourceId, targetId, moveType) {
      setDropId(null); setDragId(null);
      api.call("taskNodes.move", { sourceId: sourceId, targetId: targetId, moveType: moveType }).then(function (r) {
        if (r && r.ok) {
          if (String(moveType) === "0") {
            var next = new Set(expanded); next.add(String(targetId)); setExpanded(next);
          }
          refreshTree(); say(t.updated);
        }
        else say((r && r.error) || "move failed");
      });
    }

    /** 标签筛选：与站点模块一致，按标签 id 多选，命中任一。 */
    function toggleTagId(id) {
      var next = filterTagIds.slice();
      var idx = next.indexOf(String(id));
      if (idx >= 0) next.splice(idx, 1); else next.push(String(id));
      setFilterTagIds(next);
      setPageNumber(1);
    }

    function toggleSelect(id) {
      var next = new Set(selectedIds);
      if (next.has(String(id))) next.delete(String(id)); else next.add(String(id));
      setSelectedIds(next);
    }

    function openSelected() {
      var ids = Array.from(selectedIds);
      if (!ids.length) { say("请先勾选任务"); return; }
      api.call("tasks.selected", { ids: ids }).then(function (r) {
        if (r && r.ok) { setSelectedItems(Array.isArray(r.result) ? r.result : []); setSelectedOpen(true); }
        else say((r && r.error) || "load failed");
      });
    }

    function clearSelection() {
      setSelectedIds(new Set()); setSelectedItems([]); setSelectedOpen(false); setBatchMode(null);
    }

    function batchDone() {
      setBatchMode(null); setSelectedOpen(false); clearSelection(); refreshList(); say(t.updated);
    }

    var tables = allTables(tree);
    var pageable = true;
    var totalPages = pageable && data.total ? Math.ceil(data.total / pageSize) : 1;

    var treeProps = {
      t: t, expanded: expanded, selectedTable: target.tableId, selectedGroup: target.groupId,
      manager: manager, dragId: dragId, dropId: dropId, edit: edit, editName: editName,
      onToggle: toggleExpanded, onSelect: pickNode, onAdd: addNode,
      onEdit: function (node) { setNodeModal({ parentId: node.parent || node.parentId, type: node.type, node: node }); },
      onEditName: setEditName, onCancelEdit: function () { setEdit(null); },
      onRename: renameNode, onDelete: deleteNode,
      onDragStart: function (id) { setDragId(String(id)); },
      onDragOver: function (id) { setDropId(String(id)); },
      onMove: moveNode,
    };

    function flatTreeRow(item) {
      var node = item.node;
      var isTable = String(node.type) === "1";
      var selected = String(target.tableId || "") === String(node.id) || (!target.tableId && String(target.groupId || "") === String(node.id));
      return h("div", {
        key: node.id, className: cx("wbt-tree-row", selected && "sel"),
        style: { paddingLeft: (3 + item.depth * 15) + "px" },
      },
        h("span", { className: "wbt-tw void" }),
        h("span", { className: "wbt-ti" }, h(Icon, { name: isTable ? "table" : "folder", size: 13 })),
        h("div", { className: "wbt-tn", onClick: function () { pickNode(node); }, title: node.description ? node.name + "\n" + node.description : node.name },
          h("span", { className: "nm" }, node.name),
          node.description ? h("span", { className: "wbt-tdesc" }, String(node.description).replace(/\s+/g, " ")) : null,
          !isTable && node.children && node.children.length ? h("span", { className: "wbt-tcnt" }, node.children.length) : null
        )
      );
    }

    var flatNodes = treeWalk(tree);
    var rootId = tree.length ? String(tree[0].id) : "";
    var nodeById = {};
    flatNodes.forEach(function (x) { nodeById[String(x.node.id)] = x.node; });
    var curNode = nodeById[String(target.tableId || target.groupId || "")] || null;
    var footGroupId = curNode
      ? (String(curNode.type) === "1" ? String(curNode.parent || curNode.parentId || rootId) : String(curNode.id))
      : rootId;
    var groupCount = 0;
    var tableCount = 0;
    flatNodes.forEach(function (x) { if (String(x.node.type) === "1") tableCount++; else groupCount++; });
    var tq = treeQuery.trim().toLowerCase();
    var treeHits = tq ? flatNodes.filter(function (x) { return String(x.node.name || "").toLowerCase().indexOf(tq) >= 0; }) : [];
    var treeBody = !tree.length
      ? h("div", { className: "wbt-empty" }, t.emptyTree)
      : tq
        ? (treeHits.length ? treeHits.map(flatTreeRow) : h("div", { className: "wbt-empty" }, t.treeNoMatch))
        : tree.map(function (n) {
            return h(TreeNode, Object.assign({}, treeProps, { key: n.id, node: n, depth: 0 }));
          });

    var curDesc = curNode ? String(curNode.description || "") : "";
    var filterPanel = renderFilters(React, {
      lang: lang, value: filterValue, open: panelOpen, id: panelId, hint: filterHint, onHint: setFilterHint,
      onToggle: function () { setPanelOpen(!panelOpen); },
      onChange: function (next) { setFilterValue(next); setPageNumber(1); },
      difficultyMissing: difficultyMissing,
      onMissingChange: function (next) { setDifficultyMissing(next); setPageNumber(1); },
      search: h("form", { className: "wbt-filter-search", onSubmit: function (e) { e.preventDefault(); setTitleKey(searchDraft); setPageNumber(1); } },
        h("input", { className: "wbt-input", placeholder: t.search, "aria-label": t.search, value: searchDraft, onChange: function (e) { setSearchDraft(e.target.value); } }),
        h("button", { type: "submit", className: "wbt-btn ghost", "aria-label": t.search }, h(Icon, { name: "search", size: 14 }))),
      tags: h(TagFilter, { api: api, t: t, Icon: Icon, ids: filterTagIds, reloadKey: tagReload,
        onChange: function (next) { setFilterTagIds(next); setPageNumber(1); } }),
      // 与难度区间互斥：两者同时生效必然是空集，勾选「仅未填难度」时清掉难度区间。
      api: api, t: t, Icon: Icon,
      missing: h(SW.Switch, { h: h, checked: !!difficultyMissing, label: t.difficultyMissing,
        onChange: function (next) { setDifficultyMissing(next); if (next) setFilterValue(filters.clearDifficulty(filterValue)); setPageNumber(1); } }),
    });
  return {
    t: t, api: api, lang: lang, cfg: cfg, cfgConfirm: cfgConfirm, compact: compact, store: store,
    // 滚动位置也随壳走：换档重挂时列表能停在离开时那一屏，而不是弹回顶部。
    scrollTop: store.values.get("scrollTop") || 0,
    setScrollTop: function (top) { store.values.set("scrollTop", Number(top) || 0); },
    tree: tree, expanded: expanded, target: target, currentPath: currentPath,
    difficultyMissing: difficultyMissing, filterValue: filterValue, panelOpen: panelOpen,
    filterHint: filterHint, panelId: panelId, searchDraft: searchDraft, treeQuery: treeQuery,
    titleKey: titleKey, tagReload: tagReload, filterTagIds: filterTagIds,
    pageNumber: pageNumber, pageSize: pageSize, data: data, loading: loading, error: error,
    drawer: drawer, manager: manager, selectionMode: selectionMode, selectedIds: selectedIds,
    selectedItems: selectedItems, selectedOpen: selectedOpen, batchMode: batchMode,
    createState: createState, timelineTask: timelineTask, doneTask: doneTask, editTask: editTask,
    timelinePreview: timelinePreview, timelineReload: timelineReload, edit: edit, nodeModal: nodeModal,
    editName: editName, dragId: dragId, dropId: dropId, toast: toast,
    treeSearchRef: treeSearchRef, refreshRef: refreshRef,
    refreshTree: refreshTree, refreshTagNav: refreshTagNav, refreshPath: refreshPath,
    update: update, pickNode: pickNode, pickPath: pickPath, toggleExpanded: toggleExpanded,
    expandIds: expandIds,
    addNode: addNode, nodeSaved: nodeSaved, renameNode: renameNode, deleteTask: deleteTask,
    openTimelinePreview: openTimelinePreview, closeTimelinePreview: closeTimelinePreview,
    bumpTimeline: bumpTimeline, deletePreviewTask: deletePreviewTask, batchDelete: batchDelete,
    claimSelected: claimSelected, deleteNode: deleteNode, moveNode: moveNode,
    toggleTagId: toggleTagId, toggleSelect: toggleSelect, openSelected: openSelected,
    clearSelection: clearSelection, batchDone: batchDone, say: say, refreshList: refreshList,
    setTarget: setTarget, setTree: setTree, setExpanded: setExpanded, setCurrentPath: setCurrentPath,
    setDifficultyMissing: setDifficultyMissing, setFilterValue: setFilterValue,
    setPanelOpen: setPanelOpen, setFilterHint: setFilterHint, setFilterTagIds: setFilterTagIds,
    setPageNumber: setPageNumber, setPageSize: setPageSize, setSearchDraft: setSearchDraft,
    setTreeQuery: setTreeQuery, setTitleKey: setTitleKey, setTagReload: setTagReload,
    setError: setError, setDrawer: setDrawer, setManager: setManager,
    setSelectionMode: setSelectionMode, setSelectedIds: setSelectedIds,
    setSelectedItems: setSelectedItems, setSelectedOpen: setSelectedOpen,
    setBatchMode: setBatchMode, setCreateState: setCreateState, setTimelineTask: setTimelineTask,
    setDoneTask: setDoneTask, setEditTask: setEditTask, setTimelinePreview: setTimelinePreview,
    setTimelineReload: setTimelineReload, setEdit: setEdit, setNodeModal: setNodeModal,
    setEditName: setEditName, setDragId: setDragId, setDropId: setDropId, setToast: setToast,
    tables: tables, pageable: pageable, totalPages: totalPages,
    treeProps: treeProps, treeBody: treeBody, curDesc: curDesc,
    groupCount: groupCount, tableCount: tableCount, footGroupId: footGroupId,
    filterPanel: filterPanel, flatTreeRow: flatTreeRow, treeHits: treeHits,
  };
};
