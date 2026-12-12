"use strict";
/**
 * 联系人页的状态仓：列表、分组、选中项、搜索词、详情对象、面板栈都在壳之上。
 *
 * 四个尺寸段的壳只读 props.variant 与这份仓的字段，自己不量宽度、不判断设备；
 * 换壳（窗口跨档）时 store 按 api 缓存复用，列表与详情不会重新请求。
 */
var C = require("../../ui/common.cjs");
var panelHost = require("../../../../lib/panel-host.cjs");

var CACHE = typeof WeakMap === "function" ? new WeakMap() : null;
var FALLBACK = { store: null };

function emptyState(api) {
  return {
    api: api,
    rows: [],
    groups: [],
    loaded: false,
    loading: true,
    ensured: false,
    error: "",
    errorKind: "error",
    toast: "",
    q: "",
    groupId: "",
    activeId: "",
    selecting: false,
    picked: {},
    menu: null,
    search: { q: "", rows: [], loading: false, error: "", done: false },
    scrollTop: 0,
  };
}

/** 分组人数：真后端叫 count，预览 fixture 为了兼容旧页面给的是 contactCount。 */
function groupCount(group) {
  var n = group && (group.count !== undefined ? group.count : group.contactCount);
  return Number(n) || 0;
}

/** 列表行的多值字段：把预览 fixture 里缺 id 的字段补齐，避免 key 重复。 */
function normalizeRow(row) {
  var c = Object.assign({}, row || {});
  c.fields = (Array.isArray(c.fields) ? c.fields : []).map(function (f, i) {
    return {
      id: (f && f.id) || "f" + i,
      kind: (f && f.kind) || "other",
      label: (f && f.label) || "",
      value: (f && f.value) || "",
      primary: Boolean(f && f.primary),
    };
  }).filter(function (f) { return f.value; });
  // fixture 的 groups 可能是 ["g1"]，真后端是 [{id,name,color}]；统一成后者，展示层不再分叉。
  c.groups = (Array.isArray(c.groups) ? c.groups : []).map(function (g) {
    return typeof g === "string" ? { id: g, name: g, color: "" } : { id: g.id, name: g.name, color: g.color || "" };
  }).filter(function (g) { return g.id; });
  return c;
}

function createStore(api) {
  var state = emptyState(api);
  var listeners = [];
  // 面板栈严格模式：本模块不允许「抽屉里再开抽屉」，违反时让测试直接失败。
  var panels = panelHost.createStore([], { strict: true });
  var unsubPanels = null;

  function emit() {
    listeners.slice().forEach(function (fn) { fn(); });
  }
  function set(patch) {
    Object.assign(state, patch);
    emit();
  }
  function call(action, args) {
    return C.call(api, action, args || {});
  }
  function toast(text) {
    set({ toast: text || "" });
  }
  function errorKind(message) {
    return /锁定|权限|403|forbidden/i.test(String(message || "")) ? "locked" : "error";
  }

  function load() {
    state.loading = true;
    state.error = "";
    emit();
    return Promise.all([
      call("contacts.list", { limit: 200 }),
      call("contacts.groupList", {}),
    ]).then(function (out) {
      var list = out[0] || {};
      var grouped = out[1] || {};
      var groups = (Array.isArray(grouped.items) ? grouped.items : []).map(function (g) {
        return Object.assign({}, g, { count: groupCount(g) });
      });
      var rows = (Array.isArray(list.items) ? list.items : []).map(normalizeRow);
      // 行内的 groups 若只有 id，用分组表补名字；预览 fixture 的 "g1" 因此也能显示「同学」。
      var byId = {};
      groups.forEach(function (g) { byId[g.id] = g; });
      rows.forEach(function (row) {
        row.groups = row.groups.map(function (g) {
          return Object.assign({}, byId[g.id] || {}, g, { name: (byId[g.id] || g).name || g.name || g.id });
        });
      });
      set({ rows: rows, groups: groups, loading: false, loaded: true, ensured: true, error: "" });
      // 详情是列表数据的引用：列表刷新后详情跟着更新，关闭中的详情自动落回列表。
      if (state.activeId) {
        var still = rows.filter(function (r) { return r.id === state.activeId; })[0];
        if (!still) {
          state.activeId = "";
          emit();
        }
      }
      return state;
    }).catch(function (e) {
      var text = C.errText(e);
      set({ loading: false, loaded: true, ensured: true, error: text, errorKind: errorKind(text) });
      return state;
    });
  }

  function ensure() {
    if (state.ensured) return Promise.resolve(state);
    state.ensured = true;
    return load();
  }

  function rowById(id) {
    for (var i = 0; i < state.rows.length; i += 1) {
      if (state.rows[i].id === id) return state.rows[i];
    }
    return null;
  }

  function rowsFor(rows, groupId) {
    if (!groupId) return rows;
    return rows.filter(function (row) {
      return row.groups.some(function (g) { return g.id === groupId; });
    });
  }

  /** 当前分组过滤后的行；选中/全选都基于这份结果，避免选到屏幕外的记录。 */
  function visibleRows() {
    return rowsFor(state.rows, state.groupId);
  }

  function pickedIds() {
    return Object.keys(state.picked).filter(function (id) { return state.picked[id]; });
  }

  function beginSelect(row) {
    var picked = {};
    if (row && row.id) picked[row.id] = true;
    set({ selecting: true, picked: picked, menu: null });
  }
  function togglePick(id) {
    var picked = Object.assign({}, state.picked);
    if (picked[id]) delete picked[id];
    else picked[id] = true;
    if (!Object.keys(picked).length) set({ selecting: false, picked: picked });
    else set({ picked: picked });
  }
  function selectAll() {
    var rows = visibleRows();
    var picked = {};
    rows.forEach(function (row) { picked[row.id] = true; });
    set({ selecting: rows.length > 0, picked: picked });
  }
  function cancelSelect() {
    set({ selecting: false, picked: {} });
  }

  function setFilter(groupId) {
    set({ groupId: groupId || "" });
  }
  function setQuery(q) {
    set({ q: String(q || "") });
  }
  function openContact(row) {
    set({ activeId: row && row.id ? row.id : "", menu: null });
  }
  function closeDetail() {
    set({ activeId: "" });
  }
  function setMenu(menu) {
    set({ menu: menu || null });
  }
  function closeMenu() {
    set({ menu: null });
  }

  /** 搜索页：每次提交都重新请求 contacts.search，空词落回空结果。 */
  function search(text) {
    var q = String(text || "").trim();
    var box = { q: q, rows: [], loading: Boolean(q), error: "", done: false };
    set({ search: box });
    if (!q) return Promise.resolve([]);
    return call("contacts.search", { q: q, limit: 30 }).then(function (out) {
      var rows = (Array.isArray(out) ? out : (out && out.items) || []).map(function (hit) {
        return { id: hit.id, name: hit.title || hit.name || "", snippet: hit.snippet || "" };
      });
      set({ search: { q: q, rows: rows, loading: false, error: "", done: true } });
      return rows;
    }).catch(function (e) {
      var text = C.errText(e);
      set({ search: { q: q, rows: [], loading: false, error: text, done: true } });
      return [];
    });
  }

  function saveContact(payload) {
    var action = payload && payload.id ? "contacts.update" : "contacts.create";
    return call(action, payload).then(function (saved) {
      return load().then(function () {
        toast("已保存");
        return saved;
      });
    });
  }

  function removeContact(id) {
    return call("contacts.delete", { id: id }).then(function () {
      if (state.activeId === id) state.activeId = "";
      return load().then(function () {
        toast("已删除");
      });
    });
  }

  function removePicked() {
    var ids = pickedIds();
    if (!ids.length) return Promise.resolve();
    return Promise.all(ids.map(function (id) { return call("contacts.delete", { id: id }); })).then(function () {
      state.picked = {};
      state.selecting = false;
      state.activeId = "";
      return load().then(function () { toast("已删除 " + ids.length + " 位联系人"); });
    });
  }

  /** 批量加分组：按行上已有的分组取并集，不去掉原本属于的分组。 */
  function addGroupToPicked(groupId) {
    var ids = pickedIds();
    if (!ids.length || !groupId) return Promise.resolve();
    var jobs = ids.map(function (id) {
      var row = rowById(id);
      var groups = (row ? row.groups : []).map(function (g) { return g.id; });
      if (groups.indexOf(groupId) < 0) groups.push(groupId);
      return call("contacts.update", { id: id, groups: groups });
    });
    return Promise.all(jobs).then(function () {
      state.picked = {};
      state.selecting = false;
      return load().then(function () {
        var g = state.groups.filter(function (x) { return x.id === groupId; })[0];
        toast("已加入「" + ((g && g.name) || "分组") + "」");
      });
    });
  }

  var store = {
    get state() { return state; },
    get panels() { return panels; },
    subscribe: function (fn) {
      listeners.push(fn);
      if (!unsubPanels) unsubPanels = panels.subscribe(function () { emit(); });
      return function () {
        var i = listeners.indexOf(fn);
        if (i >= 0) listeners.splice(i, 1);
      };
    },
    ensure: ensure,
    refresh: load,
    rowById: rowById,
    visibleRows: visibleRows,
    pickedIds: pickedIds,
    pickedCount: function () { return pickedIds().length; },
    beginSelect: beginSelect,
    togglePick: togglePick,
    selectAll: selectAll,
    cancelSelect: cancelSelect,
    setFilter: setFilter,
    setQuery: setQuery,
    openContact: openContact,
    closeDetail: closeDetail,
    setMenu: setMenu,
    closeMenu: closeMenu,
    search: search,
    saveContact: saveContact,
    removeContact: removeContact,
    removePicked: removePicked,
    addGroupToPicked: addGroupToPicked,
    toast: toast,
    clearToast: function () { state.toast = ""; emit(); },
    setScrollTop: function (top) { state.scrollTop = Number(top) || 0; },
  };
  return store;
}

function storeFor(api) {
  if (CACHE && api && (typeof api === "object" || typeof api === "function")) {
    if (!CACHE.has(api)) CACHE.set(api, createStore(api));
    return CACHE.get(api);
  }
  if (!FALLBACK.store) FALLBACK.store = createStore(api);
  return FALLBACK.store;
}

/** 壳统一入口：建仓、拉首屏、订阅变更；四个壳只拿 store，不各自取数。 */
function useContactsStore(React, props) {
  var ref = React.useRef(null);
  var tick = React.useState(0);
  if (!ref.current) ref.current = storeFor(props.api);
  var store = ref.current;
  React.useEffect(function () { store.ensure(); }, [store]);
  React.useEffect(function () {
    return store.subscribe(function () { tick[1](function (n) { return n + 1; }); });
  }, [store]);
  return store;
}

module.exports = {
  createStore: createStore,
  storeFor: storeFor,
  useContactsStore: useContactsStore,
  normalizeRow: normalizeRow,
};
