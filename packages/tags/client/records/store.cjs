// 标签记录页的状态层：数据、翻页、筛选、展开、就地编辑、面板栈都住在这里。
// 壳组件（四种尺寸段）只读这里的字段并把结构摆出来，因此切换尺寸段不会重发请求、
// 不会丢滚动位置与展开项。状态按「api + 视图参数里的关键词」分桶，同一视图的
// 不同实例互不串数据。
var configClient = require("../../../lib/config-client.cjs");
var panelsMod = require("../../../lib/panel-host.cjs");
var COPY = require("./copy.cjs");
var palette = require("./palette.cjs");

var CFG_FALLBACK = {
  "list.pageSize": 18, "form.maxNameLength": 64, "ui.confirmDelete": true, "ui.toastDuration": 2600,
};

var STORES = new Map();

function bucketKey(api) {
  return api || STORES;
}

function numberOr(value, fallback, min) {
  var n = Math.floor(Number(value));
  return n >= min ? n : fallback;
}

function unwrap(r) {
  if (r && typeof r.ok === "boolean") return r;
  return { ok: true, result: r };
}

function createStore(api, opts) {
  var t = COPY.copyFor(opts.lang);
  var cfg = opts.cfg || {};
  var s = {
    api: api || null,
    lang: opts.lang === "en" ? "en" : "zh",
    t: t,
    cfg: cfg,
    pageSize: numberOr(cfg["list.pageSize"], 18, 1),
    maxName: numberOr(cfg["form.maxNameLength"], 64, 8),
    confirmDelete: cfg["ui.confirmDelete"] !== false,
    toastMs: numberOr(cfg["ui.toastDuration"], 2600, 800),
    // 数据
    rows: [], total: 0, pages: 0, page: 1, groups: [],
    loaded: false, loading: true, loadingMore: false, error: "",
    // 查询
    text: String((opts.viewParams && opts.viewParams.text) || ""),
    query: String((opts.viewParams && opts.viewParams.text) || ""),
    group: "", sort: "updated",
    // 展开与引用
    expanded: "", refs: {},
    // 分区折叠（默认全开）
    closedGroups: {},
    // 就地编辑
    editId: "", editName: "", paletteId: "", groupPickId: "",
    // 宽档删除二次确认
    confirmId: "",
    // 反馈
    toast: "",
    // 面板栈（bottom/full/dialog）与长按菜单
    panels: panelsMod.createStore(),
    menu: null,
    started: false,
    listeners: [],
  };

  function notify() {
    var list = s.listeners.slice();
    for (var i = 0; i < list.length; i += 1) {
      try { list[i](); } catch (e) { /* 单个订阅者出错不影响其它壳 */ }
    }
  }

  function subscribe(fn) {
    s.listeners.push(fn);
    return function () {
      var i = s.listeners.indexOf(fn);
      if (i >= 0) s.listeners.splice(i, 1);
    };
  }

  function say(msg) {
    s.toast = String(msg || "");
    if (s.toastTimer) clearTimeout(s.toastTimer);
    if (!s.toast) { notify(); return; }
    s.toastTimer = setTimeout(function () {
      s.toast = "";
      notify();
    }, s.toastMs);
    notify();
  }

  function clearToast() {
    if (s.toastTimer) clearTimeout(s.toastTimer);
    s.toast = "";
    notify();
  }

  function call(name, args) {
    if (!api || typeof api.call !== "function") {
      return Promise.resolve({ ok: false, error: t.offline, offline: true });
    }
    var result;
    try {
      result = api.call(name, args);
    } catch (e) {
      return Promise.resolve({ ok: false, error: String((e && e.message) || e) });
    }
    return Promise.resolve(result).then(unwrap, function (e) {
      return { ok: false, error: String((e && e.message) || e) };
    });
  }

  function applyData(data) {
    s.rows = Array.isArray(data.records) ? data.records : [];
    s.total = Number(data.total || 0);
    s.pages = Number(data.pages || 0);
    s.groups = Array.isArray(data.groups) ? data.groups : [];
    s.loaded = true;
    s.error = "";
  }

  function load(page, append) {
    var target = page || 1;
    if (!api || typeof api.call !== "function") {
      s.loaded = true;
      s.loading = false;
      s.loadingMore = false;
      notify();
      return Promise.resolve();
    }
    if (append) s.loadingMore = true; else s.loading = true;
    notify();
    return call("tags.list", {
      pageNumber: target,
      pageSize: s.pageSize,
      text: s.query,
      group: s.group,
      sort: s.sort,
    }).then(function (r) {
      s.loading = false;
      s.loadingMore = false;
      if (r && r.ok) {
        var data = r.result || {};
        if (append) {
          var seen = {};
          var merged = [];
          (s.rows || []).concat(data.records || []).forEach(function (row) {
            var key = String(row && row.id);
            if (seen[key]) return;
            seen[key] = 1;
            merged.push(row);
          });
          s.rows = merged;
          s.total = Number(data.total || s.total);
          s.pages = Number(data.pages || s.pages);
          s.page = target;
        } else {
          applyData(data);
          s.page = target;
        }
      } else {
        s.error = (r && r.error) || "load failed";
      }
      notify();
    });
  }

  function refresh() {
    return load(1, false);
  }

  /** 跳到指定页（宽档分页条），越界夹到 [1, pages]。 */
  function goto(page) {
    var max = Math.max(1, Number(s.pages) || 1);
    var target = Math.min(Math.max(1, Number(page) || 1), max);
    return load(target, false);
  }

  function ensure() {
    if (s.started) return Promise.resolve();
    s.started = true;
    if (api && typeof api.subscribe === "function") {
      s.off = api.subscribe(function (payload) {
        if (!payload || payload.event !== "tags-changed") return;
        if (s.editing()) return;
        if (s.page > 1) load(s.page, false); else load(1, false);
      });
    }
    return load(1, false);
  }

  function dispose() {
    if (typeof s.off === "function") s.off();
    if (s.toastTimer) clearTimeout(s.toastTimer);
  }

  // —— 查询 ——
  function setText(value) {
    s.text = String(value == null ? "" : value);
    notify();
  }

  function applySearch(text) {
    s.query = String(text == null ? s.text : text).trim();
    s.text = s.query;
    return load(1, false);
  }

  function clearSearch() {
    s.text = "";
    s.query = "";
    return load(1, false);
  }

  function setGroup(name) {
    s.group = String(name || "");
    return load(1, false);
  }

  function setSort(key) {
    s.sort = ["updated", "name", "count"].indexOf(key) >= 0 ? key : "updated";
    return load(1, false);
  }

  function toggleGroup(name) {
    var key = String(name || "");
    if (s.closedGroups[key]) delete s.closedGroups[key]; else s.closedGroups[key] = true;
    notify();
  }

  function sections() {
    var order = [];
    var map = {};
    s.rows.forEach(function (row) {
      var name = String((row && row.group) || "");
      if (!map[name]) {
        map[name] = { name: name, label: name || t.ungrouped, rows: [] };
        order.push(name);
      }
      map[name].rows.push(row);
    });
    return order.map(function (name) { return map[name]; });
  }

  // —— 就地编辑 ——
  function editing() { return !!s.editId; }

  function beginRename(row) {
    if (!row) return;
    s.editId = String(row.id);
    s.editName = String(row.name || "");
    s.paletteId = "";
    s.groupPickId = "";
    notify();
  }

  function setEditName(value) {
    s.editName = String(value == null ? "" : value);
    notify();
  }

  function cancelRename() {
    s.editId = "";
    s.editName = "";
    notify();
  }

  function cancelConfirm() { s.confirmId = ""; notify(); }

  function saveRename() {
    var id = s.editId;
    if (!id) return Promise.resolve(false);
    var value = String(s.editName || "").trim();
    if (!value) { say(t.needName); return Promise.resolve(false); }
    if (value.length > s.maxName) { say(t.tooLong); return Promise.resolve(false); }
    var current = s.rows.filter(function (row) { return String(row.id) === String(id); })[0];
    if (current && value === String(current.name || "")) { cancelRename(); return Promise.resolve(true); }
    if (s.renaming) return Promise.resolve(false);
    s.renaming = true;
    cancelRename();
    return call("tags.update", { id: id, name: value }).then(function (r) {
      s.renaming = false;
      if (r && r.ok) {
        say(t.renamed + "：" + value);
        return load(s.page, false).then(function () { return true; });
      }
      say((r && r.error) || t.saveFailed);
      return false;
    });
  }

  function toggleRefs(row) {
    if (!row) return;
    var id = String(row.id);
    if (s.expanded === id) { s.expanded = ""; notify(); return; }
    s.expanded = id;
    notify();
    if (!s.refs[id]) loadRefs(id, "");
  }

  function loadRefs(id, itemType) {
    var key = String(id);
    var slot = s.refs[key] || (s.refs[key] = { total: 0, counts: [], rows: [], loading: true, error: "", itemType: "" });
    slot.loading = true;
    slot.error = "";
    slot.itemType = String(itemType || "");
    notify();
    return call("tags.references", {
      id: key, pageNumber: 1, pageSize: 3, itemType: slot.itemType,
    }).then(function (r) {
      slot.loading = false;
      if (r && r.ok) {
        var data = r.result || {};
        slot.total = Number(data.total || 0);
        slot.counts = Array.isArray(data.counts) ? data.counts : [];
        slot.rows = Array.isArray(data.records) ? data.records : [];
      } else {
        slot.error = (r && r.error) || "load failed";
      }
      notify();
      return slot;
    });
  }

  /** 完整引用列表（push 到 full 面板）用：按页取，不回写内联缓存。 */
  function fetchRefs(id, opts) {
    var args = opts || {};
    return call("tags.references", {
      id: String(id),
      pageNumber: args.pageNumber || 1,
      pageSize: args.pageSize || 20,
      itemType: args.itemType || "",
    }).then(function (r) {
      if (r && r.ok) return r.result || {};
      return { records: [], total: 0, pages: 0, counts: [], error: (r && r.error) || "load failed" };
    });
  }

  function openPalette(row) {
    var id = row ? String(row.id) : "";
    s.paletteId = s.paletteId === id ? "" : id;
    s.groupPickId = "";
    notify();
  }

  function openGroupPick(row) {
    var id = row ? String(row.id) : "";
    s.groupPickId = s.groupPickId === id ? "" : id;
    s.paletteId = "";
    notify();
  }

  function closeInline() {
    s.paletteId = "";
    s.groupPickId = "";
    notify();
  }

  function setColor(row, index) {
    if (!row) return Promise.resolve(false);
    var value = index === "" || index === null || index === undefined ? "" : String(index);
    var id = String(row.id);
    s.paletteId = "";
    notify();
    return call("tags.setStyle", { id: id, color: value }).then(function (r) {
      if (r && r.ok) { say(t.saved); return load(s.page, false).then(function () { return true; }); }
      say((r && r.error) || t.saveFailed);
      return false;
    });
  }

  function setGroupOf(row, name) {
    if (!row) return Promise.resolve(false);
    var id = String(row.id);
    var value = String(name || "").trim();
    s.groupPickId = "";
    notify();
    return call("tags.setStyle", { id: id, group: value }).then(function (r) {
      if (r && r.ok) { say(t.saved); return load(s.page, false).then(function () { return true; }); }
      say((r && r.error) || t.saveFailed);
      return false;
    });
  }

  function moveToGroup(row, name) {
    return setGroupOf(row, name);
  }

  // —— 增删合并 ——
  function create(payload) {
    var value = String((payload && payload.name) || "").trim();
    if (!value) return Promise.resolve({ ok: false, error: t.needName });
    if (value.length > s.maxName) return Promise.resolve({ ok: false, error: t.tooLong });
    s.saving = true;
    notify();
    return call("tags.create", { name: value }).then(function (r) {
      s.saving = false;
      if (!r.ok) { notify(); return r; }
      var created = (r.result && r.result.tag) || {};
      var extra = [];
      if (payload && payload.color !== undefined && payload.color !== "") {
        extra.push(call("tags.setStyle", { id: String(created.id || (r.result && r.result.id) || ""), color: String(payload.color) }));
      }
      if (payload && payload.group) {
        extra.push(call("tags.setStyle", { id: String(created.id || (r.result && r.result.id) || ""), group: String(payload.group) }));
      }
      return Promise.all(extra).then(function () {
        var existed = r.result && r.result.existing;
        say((existed ? t.dupExisting : t.created) + "：" + value);
        s.text = "";
        s.query = "";
        return load(1, false).then(function () { return r; });
      });
    });
  }

  /** 宽档：第一次点删除进入确认态，第二次才真删；配置要求免确认时直接删。 */
  function requestDelete(row) {
    if (!row) return Promise.resolve(false);
    if (!s.confirmDelete || String(s.confirmId) === String(row.id)) {
      s.confirmId = "";
      return remove(row);
    }
    s.confirmId = String(row.id);
    notify();
    return Promise.resolve(false);
  }

  function remove(row) {
    if (!row) return Promise.resolve(false);
    return call("tags.delete", { id: String(row.id) }).then(function (r) {
      if (r && r.ok) {
        say(t.deleted);
        if (s.rows.length === 1 && s.page > 1) return load(s.page - 1, false).then(function () { return true; });
        return load(s.page, false).then(function () { return true; });
      }
      say((r && r.error) || t.saveFailed);
      return false;
    });
  }

  function merge(source, targetId) {
    if (!source) return Promise.resolve(false);
    var target = String(targetId || "");
    if (!target) { say(t.noTarget); return Promise.resolve(false); }
    if (target === String(source.id)) { say(t.noTarget); return Promise.resolve(false); }
    return call("tags.merge", { sourceId: String(source.id), targetId: target }).then(function (r) {
      if (r && r.ok) {
        say(t.merged);
        return load(1, false).then(function () { return true; });
      }
      say((r && r.error) || t.saveFailed);
      return false;
    });
  }

  function batchRemove(ids) {
    var list = Array.isArray(ids) ? ids.slice() : [];
    if (!list.length) return Promise.resolve(0);
    return list.reduce(function (chain, id) {
      return chain.then(function (n) {
        return call("tags.delete", { id: String(id) }).then(function (r) {
          return n + (r && r.ok ? 1 : 0);
        });
      });
    }, Promise.resolve(0)).then(function (done) {
      say(t.deleted + (done ? "（" + done + "）" : ""));
      return load(1, false).then(function () { return done; });
    });
  }

  function openMenu(row, rect) {
    s.menu = { row: row, rect: rect || null };
    notify();
  }

  function closeMenu() {
    s.menu = null;
    notify();
  }

  function openPanel(spec) {
    s.panels.push(spec);
    notify();
  }

  function closePanel() {
    s.panels.pop();
    notify();
  }

  function loadMore() {
    if (s.loadingMore || s.page >= s.pages) return Promise.resolve();
    return load(s.page + 1, true);
  }

  var methods = {
    ensure: ensure, refresh: refresh, goto: goto, dispose: dispose,
    subscribe: subscribe, say: say, clearToast: clearToast,
    setText: setText, applySearch: applySearch, clearSearch: clearSearch, setGroup: setGroup, setSort: setSort,
    toggleGroup: toggleGroup, sections: sections,
    beginRename: beginRename, setEditName: setEditName, cancelRename: cancelRename, saveRename: saveRename, cancelConfirm: cancelConfirm,
    toggleRefs: toggleRefs, loadRefs: loadRefs, fetchRefs: fetchRefs,
    openPalette: openPalette, openGroupPick: openGroupPick, closeInline: closeInline,
    setColor: setColor, setGroupOf: setGroupOf, moveToGroup: moveToGroup,
    create: create, remove: remove, requestDelete: requestDelete, merge: merge, batchRemove: batchRemove,
    openMenu: openMenu, closeMenu: closeMenu,
    openPanel: openPanel, closePanel: closePanel, loadMore: loadMore,
    editing: editing,
  };

  Object.keys(methods).forEach(function (key) { s[key] = methods[key]; });
  s.swatches = palette.swatches();
  s.toneOf = palette.toneOf;
  return s;
}

/** 同一 apis 下按关键词分桶；没有 api（测试壳）时退化成单例，保证壳能渲染空态。 */
function storeFor(api, opts) {
  var bucket = bucketKey(api);
  var key = String((opts.viewParams && opts.viewParams.text) || "");
  if (!STORES.has(bucket)) STORES.set(bucket, new Map());
  var map = STORES.get(bucket);
  if (!map.has(key)) map.set(key, createStore(api, opts));
  return map.get(key);
}

/** 壳统一入口：配置就绪后才建 store，返回 {store, ready}。 */
function useRecordsStore(React, props) {
  var lang = props.lang === "en" ? "en" : "zh";
  var cfg = configClient.useConfig(props.api, "tags", CFG_FALLBACK);
  var ref = React.useRef(null);
  var tick = React.useState(0);
  if (cfg.ready && !ref.current) {
    ref.current = storeFor(props.api, { lang: lang, cfg: cfg.values, viewParams: props.viewParams });
  }
  var store = ref.current;
  React.useEffect(function () {
    if (store) store.ensure();
  }, [store]);
  React.useEffect(function () {
    if (!store) return undefined;
    var off = store.subscribe(function () { tick[1](function (v) { return v + 1; }); });
    return off;
  }, [store]);
  return { store: cfg.ready ? store : null, ready: cfg.ready };
}

module.exports = {
  CFG_FALLBACK: CFG_FALLBACK,
  createStore: createStore,
  storeFor: storeFor,
  useRecordsStore: useRecordsStore,
  palette: palette,
};
