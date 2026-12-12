"use strict";

/**
 * 收件箱状态：三档窄屏壳与宽档共用唯一一份，按 api 实例弱引用。
 *
 * 为什么放在壳之上：宿主按视口裁决 views[].display，跨档时命中的是另一个组件，
 * React 会卸载整棵子树。展开集合、选择集合、滚动位、筛选词与面板栈只要有一项留在壳里，
 * 从 519 拖到 760 就会丢一次（展开的正文收回去、重新发一轮 list 请求）。
 *
 * 壳只读这份 store、只调 actions，自己不留状态；面板内容由壳传入 render 函数，
 * 因为面板渲染需要 h/Icon，而 store 不应该依赖 React 组件树。
 */

var PS = require("../../../../lib/panel-host.cjs");

var PAGE_SIZE = 20;
var byApi = new WeakMap();
var detached = null;

/** 宿主 api.call 可能返回信封（{ok,result}）也可能直接返回结果，这里统一拆一层。 */
function unwrap(r) {
  return r && typeof r === "object" && Object.prototype.hasOwnProperty.call(r, "result") ? r.result : r;
}

function call(api, name, args) {
  if (!api || typeof api.call !== "function") return Promise.reject(new Error("宿主接口不可用"));
  return Promise.resolve(api.call(name, args)).then(function (r) {
    if (r && r.ok === false) throw new Error((r && r.error) || "调用失败");
    return unwrap(r);
  });
}

function emptyData() {
  return { records: [], total: 0, unread: 0, pageNumber: 1, pageSize: PAGE_SIZE };
}

function createStore(api) {
  var st = {
    api: api,
    lang: "zh",
    t: null,
    pageSize: PAGE_SIZE,
    // —— 查询结果 ——
    data: null,
    loading: false,
    loadingMore: false,
    error: "",
    page: 1,
    // —— 筛选 ——
    filters: { unreadOnly: false, level: "", source: "" },
    text: "",
    draft: "",
    // —— 就地展开 / 选择 / 面板 ——
    expanded: {},
    midSel: "",
    selecting: false,
    selected: {},
    notice: null,
    scrollTop: 0,
    panels: PS.createStore(),
    // —— 内部 ——
    seq: 0,
    listeners: [],
    actions: null,
    textTimer: null,
    noticeTimer: null,
    eventTimer: null,
    loadedOnce: false,
    eventOff: null,
    disposed: false,
  };

  function emit() {
    st.listeners.slice().forEach(function (fn) {
      try {
        fn(st);
      } catch (e) {
        // 单个订阅者抛错不能把整个状态机带停，否则一次渲染异常之后列表再也刷不动。
      }
    });
  }

  function fmt(template, vars) {
    return String(template || "").replace(/\{(\w+)\}/g, function (m, key) {
      return vars[key] === undefined ? m : String(vars[key]);
    });
  }

  function notify(kind, text) {
    st.notice = { kind: kind, text: text };
    if (st.noticeTimer) clearTimeout(st.noticeTimer);
    st.noticeTimer = setTimeout(function () {
      st.notice = null;
      emit();
    }, 2600);
    emit();
  }

  function records() {
    return (st.data && st.data.records) || [];
  }

  function patch(ids, next) {
    var map = {};
    ids.forEach(function (id) { map[id] = true; });
    records().forEach(function (rec) {
      if (!map[rec.id]) return;
      Object.keys(next).forEach(function (key) { rec[key] = next[key]; });
    });
  }

  function setUnread(n) {
    if (typeof n !== "number" || !isFinite(n)) return;
    if (st.data) st.data.unread = n;
  }

  function buildArgs(page) {
    var args = { pageNumber: page, pageSize: st.pageSize };
    if (st.filters.unreadOnly) args.unreadOnly = true;
    if (st.filters.level) args.level = st.filters.level;
    if (st.filters.source) args.source = st.filters.source;
    if (st.text) args.text = st.text;
    return args;
  }

  /** 取一页；append=true 用于「加载更多」，否则替换整个列表。seq 守卫晚到的响应。 */
  function load(page, append) {
    var seq = ++st.seq;
    st.loadedOnce = true;
    if (append) st.loadingMore = true;
    else st.loading = true;
    st.error = "";
    emit();
    return call(st.api, "message.list", buildArgs(page)).then(function (body) {
      if (seq !== st.seq || st.disposed) return;
      body = body || {};
      var next = body.records || [];
      var prev = append ? records() : [];
      st.data = {
        records: prev.concat(next),
        total: Number(body.total) || 0,
        unread: Number(body.unread) || 0,
        pageNumber: Number(body.pageNumber) || page,
        pageSize: Number(body.pageSize) || st.pageSize,
      };
      st.page = st.data.pageNumber;
      st.loading = false;
      st.loadingMore = false;
      emit();
    }).catch(function (e) {
      if (seq !== st.seq || st.disposed) return;
      st.loading = false;
      st.loadingMore = false;
      st.error = String((e && e.message) || e) || (st.t ? st.t.loadFail : "加载失败");
      emit();
    });
  }

  function mark(ids, read) {
    var list = (ids || []).filter(Boolean);
    if (!list.length) return Promise.resolve(0);
    var action = read ? "message.markRead" : "message.markUnread";
    var t = st.t || {};
    return call(st.api, action, { ids: list }).then(function (body) {
      body = body || {};
      patch(list, read ? { read: true, readAt: body.at || Date.now() } : { read: false, readAt: 0 });
      setUnread(Number(body.unread));
      if (read) notify("ok", fmt(t.marked, { n: Number(body.updated) || list.length }));
      else notify("ok", fmt(t.unreadMarked, { n: Number(body.updated) || list.length }));
      emit();
      return Number(body.updated) || list.length;
    }).catch(function (e) {
      notify("error", String((e && e.message) || e) || t.loadFail);
      return 0;
    });
  }

  function remove(ids) {
    var list = (ids || []).filter(Boolean);
    if (!list.length) return Promise.resolve(0);
    var t = st.t || {};
    return call(st.api, "message.delete", { ids: list }).then(function (body) {
      body = body || {};
      var map = {};
      list.forEach(function (id) { map[id] = true; });
      if (st.data) {
        st.data.records = records().filter(function (rec) { return !map[rec.id]; });
        st.data.total = Math.max(0, (Number(st.data.total) || 0) - list.length);
      }
      list.forEach(function (id) {
        delete st.expanded[id];
        delete st.selected[id];
      });
      setUnread(Number(body.unread));
      notify("ok", fmt(t.deleted, { n: Number(body.deleted) || list.length }));
      if (!records().length && (st.data ? st.data.total : 0) > 0) load(1, false);
      emit();
      return Number(body.deleted) || list.length;
    }).catch(function (e) {
      notify("error", String((e && e.message) || e) || t.loadFail);
      return 0;
    });
  }

  function markAll() {
    var t = st.t || {};
    return call(st.api, "message.markRead", { all: true }).then(function (body) {
      body = body || {};
      records().forEach(function (rec) {
        rec.read = true;
        rec.readAt = rec.readAt || body.at || Date.now();
      });
      setUnread(Number(body.unread) || 0);
      notify("ok", fmt(t.marked, { n: Number(body.updated) || 0 }));
      emit();
    }).catch(function (e) {
      notify("error", String((e && e.message) || e) || t.loadFail);
    });
  }

  function toggleExpand(rec) {
    if (!rec || !rec.id) return;
    if (st.expanded[rec.id]) {
      delete st.expanded[rec.id];
      emit();
      return;
    }
    st.expanded[rec.id] = true;
    emit();
    // 展开即已读：这是本模块与「列表→详情」模型的差别，读动作与展开同一次交互完成。
    if (!rec.read) mark([rec.id], true);
  }

  /** 760–899 的阅读列：选中一条就在右列读，列表不展开、不跳页。 */
  function selectInline(rec) {
    if (!rec || !rec.id) return;
    st.midSel = rec.id;
    emit();
    if (!rec.read) mark([rec.id], true);
  }

  function setSelecting(on) {
    st.selecting = !!on;
    if (!st.selecting) st.selected = {};
    emit();
  }

  function toggleSelect(id) {
    if (!id) return;
    if (st.selected[id]) delete st.selected[id];
    else st.selected[id] = true;
    if (!Object.keys(st.selected).length) st.selecting = false;
    emit();
  }

  function selectedIds() {
    return Object.keys(st.selected);
  }

  function selectAll() {
    records().forEach(function (rec) { st.selected[rec.id] = true; });
    if (Object.keys(st.selected).length) st.selecting = true;
    emit();
  }

  function selectRead(unread) {
    var unreadOf = function (rec) { return !rec.read; };
    records().forEach(function (rec) {
      if (unread ? unreadOf(rec) : !unreadOf(rec)) st.selected[rec.id] = true;
    });
    if (Object.keys(st.selected).length) st.selecting = true;
    emit();
  }

  function setText(next) {
    st.draft = String(next || "");
    if (st.textTimer) clearTimeout(st.textTimer);
    st.textTimer = setTimeout(function () {
      st.textTimer = null;
      var text = st.draft.trim();
      if (text === st.text) return;
      st.text = text;
      load(1, false);
    }, 260);
    emit();
  }

  function setFilter(patchObj) {
    Object.assign(st.filters, patchObj || {});
    st.page = 1;
    load(1, false);
  }

  function refresh() {
    load(1, false);
  }

  function more() {
    var data = st.data || emptyData();
    if (data.records.length >= data.total) return Promise.resolve();
    return load(st.page + 1, true);
  }

  function pushPanel(panel) {
    if (!panel || !panel.id) return;
    st.panels.push(panel);
    emit();
  }

  function rememberScroll(node) {
    if (node && typeof node.scrollTop === "number") st.scrollTop = node.scrollTop;
  }

  function ensure() {
    if (!st.loadedOnce) load(1, false);
  }

  function bindEvents() {
    var api = st.api;
    if (!api || typeof api.subscribe !== "function" || st.eventOff) return;
    st.eventOff = api.subscribe(function (evt) {
      if (!evt || evt.domainId !== "wb-addon-message") return;
      if (evt.action === "message.markRead" || evt.action === "message.markUnread" || evt.action === "message.delete") return;
      if (st.eventTimer) clearTimeout(st.eventTimer);
      // 域事件可能成批到达（清理、连续发送），合并成一次刷新，避免每来一条打一次 list。
      st.eventTimer = setTimeout(function () {
        st.eventTimer = null;
        load(1, false);
      }, 400);
    });
  }

  function dispose() {
    st.disposed = true;
    if (st.eventOff) st.eventOff();
    if (st.textTimer) clearTimeout(st.textTimer);
    if (st.noticeTimer) clearTimeout(st.noticeTimer);
    if (st.eventTimer) clearTimeout(st.eventTimer);
  }

  st.actions = {
    load: load,
    refresh: refresh,
    more: more,
    markRead: function (ids) { return mark(ids, true); },
    markUnread: function (ids) { return mark(ids, false); },
    markAll: markAll,
    remove: remove,
    toggleExpand: toggleExpand,
    selectInline: selectInline,
    setText: setText,
    setFilter: setFilter,
    refreshFromEvents: refresh,
    setSelecting: setSelecting,
    toggleSelect: toggleSelect,
    selectAll: selectAll,
    selectRead: selectRead,
    selectUnread: function () { selectRead(true); },
    selectedIds: selectedIds,
    pushPanel: pushPanel,
    rememberScroll: rememberScroll,
    notify: notify,
    bindEvents: bindEvents,
    dispose: dispose,
    ensure: ensure,
  };

  return st;
}

function storeFor(api) {
  if (!api || (typeof api !== "object" && typeof api !== "function")) {
    if (!detached) detached = createStore(null);
    return detached;
  }
  var st = byApi.get(api);
  if (!st) {
    st = createStore(api);
    byApi.set(api, st);
  }
  return st;
}

function subscribe(st, fn) {
  st.listeners.push(fn);
  return function () {
    var i = st.listeners.indexOf(fn);
    if (i >= 0) st.listeners.splice(i, 1);
  };
}

/**
 * 壳共用 hook：把 store 接到 React 上。首次挂载取一页；之后换壳命中的是别的组件，
 * 但 store 已经在模块级，hasData 时 ensure() 不再发请求。
 */
function useInbox(props) {
  var React = require("react");
  var h = React.createElement;
  var st = storeFor(props.api);
  var lang = props.lang === "en" ? "en" : "zh";
  st.lang = lang;
  st.t = props.t || st.t || {};
  st.pageSize = Number(props.pageSize) || st.pageSize;
  var tick = React.useState(0)[1];
  React.useEffect(function () {
    return subscribe(st, function () {
      tick(function (n) { return n + 1; });
    });
  }, [st]);
  React.useEffect(function () {
    st.actions.bindEvents();
    st.actions.ensure();
  }, [st]);
  var data = st.data || emptyData();
  var list = data.records || [];
  return {
    h: h,
    React: React,
    api: props.api,
    lang: lang,
    t: st.t,
    Icon: props.Icon || null,
    st: st,
    panels: st.panels,
    actions: st.actions,
    records: list,
    total: data.total,
    unread: data.unread,
    loading: st.loading && !list.length,
    busy: st.loading,
    loadingMore: st.loadingMore,
    error: st.error,
    hasMore: list.length < data.total,
    expanded: st.expanded,
    midSel: st.midSel,
    selecting: st.selecting,
    selected: st.selected,
    filters: st.filters,
    draft: st.draft,
    notice: st.notice,
  };
}

module.exports = {
  createStore: createStore,
  storeFor: storeFor,
  subscribe: subscribe,
  useInbox: useInbox,
  unwrap: unwrap,
};
