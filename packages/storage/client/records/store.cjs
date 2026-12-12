// 记录页的状态层：数据、查询、选中、面板栈、数量草稿都住在这里。
// 壳（宽档 / 紧凑表 / 双列卡 / 单列卡）只读这里的字段并把结构摆出来，
// 所以换尺寸段只换壳组件，不重发请求、不丢输入与正在编辑的数量草稿。
var React = require("react");
var configClient = require("../../../lib/config-client.cjs");
var bodyMode = require("../../../lib/body-mode.cjs");
var panelsMod = require("../../../lib/panel-host.cjs");
var COPY = require("./copy.cjs");

var CFG_FALLBACK = {
  "list.pageSize": 16,
  "list.sortColumn": "update_time",
  "list.sortOrder": "desc",
  "ui.bodyMode": "markdown",
  "ui.confirmDelete": true,
  "ui.lowStockThreshold": 3,
};

/** 状态按 api 实例分桶：同一页里的不同入口不串数据，换壳时仍命中同一个桶。 */
var STORES = new Map();
function bucketKey(api) {
  return api || STORES;
}

function numberOr(value, fallback, min) {
  var n = Math.floor(Number(value));
  return isFinite(n) && n >= min ? n : fallback;
}

function unwrap(reply) {
  if (reply && typeof reply.ok === "boolean") return reply;
  return { ok: true, result: reply };
}

function sameId(a, b) {
  return String(a) === String(b);
}

function textStock(row) {
  return row && row.stock !== null && row.stock !== undefined ? String(row.stock) : "";
}

/** 数量文本的三态：整数（可步进）、空（可步进，从 0 起）、非整数文本（只展示）。 */
function stockState(row) {
  var raw = textStock(row).trim();
  if (!raw) return { kind: "empty", value: 0, raw: raw };
  if (/^\d+$/.test(raw)) return { kind: "number", value: Number(raw), raw: raw };
  return { kind: "text", value: null, raw: raw };
}

function createStore(api, props) {
  var t = COPY.copyFor(props && props.lang);
  var s = {
    api: api || null,
    lang: (props && props.lang) === "en" ? "en" : "zh",
    t: t,
    cfg: {},
    pageSize: 16,
    threshold: 3,
    confirmDelete: true,
    // 数据
    rows: [],
    total: 0,
    pages: 0,
    page: 1,
    loaded: false,
    loading: true,
    error: "",
    capabilities: { tags: false },
    // 查询
    text: "",
    query: "",
    locations: [],
    location: "",
    tagIds: [],
    sort: "update_time",
    order: "desc",
    // 选中（宽 / 紧凑档的批量操作）
    selMode: false,
    selIds: [],
    confirmBulk: null,
    // 数量就地编辑：草稿 / 保存中 / 行内错误 / 最后确认值 / 待提交值与定时器
    drafts: {},
    saving: {},
    rowErrors: {},
    lastConfirmed: {},
    pending: {},
    timers: {},
    again: {},
    recentWrites: {},
    // 反馈
    toast: "",
    // 删除确认与面板栈
    confirmRow: null,
    deleting: false,
    panels: panelsMod.createStore(),
    started: false,
    ready: false,
    readyPromise: null,
    listeners: [],
    off: null,
  };

  function notify() {
    var list = s.listeners.slice();
    for (var i = 0; i < list.length; i += 1) {
      try {
        list[i]();
      } catch (error) {
        /* 单个订阅者出错不影响其它壳 */
      }
    }
  }

  function subscribe(fn) {
    s.listeners.push(fn);
    return function () {
      var index = s.listeners.indexOf(fn);
      if (index >= 0) s.listeners.splice(index, 1);
    };
  }

  function say(message) {
    s.toast = String(message || "");
    if (s.toastTimer) clearTimeout(s.toastTimer);
    if (!s.toast) {
      notify();
      return;
    }
    s.toastTimer = setTimeout(function () {
      s.toast = "";
      notify();
    }, 2400);
    notify();
  }

  function call(name, args) {
    if (!api || typeof api.call !== "function") {
      return Promise.resolve({ ok: false, error: t.offlineText, offline: true });
    }
    var result;
    try {
      result = api.call(name, args);
    } catch (error) {
      return Promise.resolve({ ok: false, error: String((error && error.message) || error) });
    }
    return Promise.resolve(result).then(unwrap, function (error) {
      return { ok: false, error: String((error && error.message) || error) };
    });
  }

  function applyData(data) {
    s.rows = Array.isArray(data.records) ? data.records : [];
    s.total = Number(data.total || 0);
    s.pages = Number(data.pages || 0);
    s.loaded = true;
    s.error = "";
  }

  function load(page, quiet) {
    s.page = Math.max(1, Number(page) || 1);
    if (!s.loaded || !quiet) s.loading = true;
    notify();
    return call("storage.list", {
      pageNumber: s.page,
      pageSize: s.pageSize,
      text: s.query,
      location: s.location || undefined,
      tagIds: s.tagIds,
      sortColumn: s.sort,
      sortOrder: s.order,
    }).then(function (reply) {
      s.loading = false;
      if (reply.ok) applyData(reply.result || {});
      else s.error = String(reply.error || t.errorTitle);
      notify();
      return reply;
    });
  }

  /** 探测可选标签插件：tags 能力决定筛选面板与编辑器里标签区是否出现。 */
  function loadCapabilities() {
    return call("storage.capabilities", {}).then(function (reply) {
      if (!reply.ok) return;
      var data = reply.result || {};
      s.capabilities = { tags: !!data.tags };
      notify();
    });
  }

  function loadLocations() {
    return call("storage.stats", {}).then(function (reply) {
      if (!reply.ok) return;
      var data = reply.result || {};
      var list = Array.isArray(data.locations) ? data.locations : [];
      s.locations = list.map(function (entry) {
        return { name: String(entry.name == null ? "" : entry.name), count: Number(entry.count || 0) };
      });
      notify();
    });
  }

  function refresh() {
    return load(s.page, false).then(function (reply) {
      loadLocations();
      return reply;
    });
  }

  /** 首次进入：先读配置（阈值 / 分页 / 默认排序），再拉列表；只做一次。 */
  function ensure() {
    if (s.started) return s.readyPromise;
    s.started = true;
    s.readyPromise = configClient.readConfig(api, "wb-addon-storage", CFG_FALLBACK).then(function (cfg) {
      s.cfg = cfg || {};
      s.pageSize = numberOr(cfg["list.pageSize"], 16, 1);
      s.threshold = numberOr(cfg["ui.lowStockThreshold"], 3, 0);
      s.confirmDelete = cfg["ui.confirmDelete"] !== false;
      // 配置中心的默认正文模式只做播种：详情面板的逐块切换仍走同源偏好，
      // 用户显式切过一次后配置不再覆盖（body-mode.seedIfUnset 保证）。
      bodyMode.seedIfUnset(cfg["ui.bodyMode"] === "text" ? "text" : "markdown");
      s.sort = typeof cfg["list.sortColumn"] === "string" ? cfg["list.sortColumn"] : "update_time";
      s.order = cfg["list.sortOrder"] === "asc" ? "asc" : "desc";
      s.ready = true;
      notify();
      if (api && typeof api.subscribe === "function") {
        s.off = api.subscribe(function (payload) {
          if (!payload || payload.event !== "storage-changed") return;
          var id = payload.id === undefined ? "" : String(payload.id);
          if (id && s.recentWrites[id] && Date.now() - s.recentWrites[id] < 2000) return;
          if (hasPending()) return;
          refresh();
        });
      }
      return load(1, true).then(function () {
        loadLocations();
        loadCapabilities();
      });
    });
    return s.readyPromise;
  }

  function dispose() {
    if (typeof s.off === "function") s.off();
    if (s.toastTimer) clearTimeout(s.toastTimer);
    Object.keys(s.timers).forEach(function (id) {
      clearTimeout(s.timers[id]);
    });
  }

  // —— 查询 ——
  function setText(value) {
    s.text = String(value == null ? "" : value);
    notify();
  }

  function applySearch(value) {
    s.query = String(value == null ? s.text : value).trim();
    s.text = s.query;
    return load(1, false);
  }

  function clearSearch() {
    s.text = "";
    s.query = "";
    s.location = "";
    s.tagIds = [];
    return load(1, false).then(function (reply) {
      loadLocations();
      return reply;
    });
  }

  function setLocation(name) {
    var next = String(name == null ? "" : name);
    // 空串＝全部；`__empty`＝未填位置这一段。
    s.location = next === "__none" ? "__empty" : next;
    return load(1, false);
  }

  function setTagIds(ids) {
    s.tagIds = Array.isArray(ids) ? ids.slice() : [];
    return load(1, false);
  }

  function setSort(column, order) {
    var allowed = ["name", "brand", "stock", "location", "create_time", "update_time"];
    s.sort = allowed.indexOf(column) >= 0 ? column : "update_time";
    s.order = order === "asc" ? "asc" : "desc";
    return load(1, false);
  }

  function setThreshold(value) {
    var next = numberOr(value, 3, 0);
    if (next === s.threshold) return Promise.resolve(true);
    var previous = s.threshold;
    s.threshold = next;
    notify();
    return configClient.writeConfig(api, "wb-addon-storage", { "ui.lowStockThreshold": next }).then(
      function () {
        say(t.saved);
        return true;
      },
      function (error) {
        s.threshold = previous;
        notify();
        say(String((error && error.message) || t.saveFailed));
        return false;
      },
    );
  }

  /** 当前列表里出现过的位置（加空位置这一项），筛选面板直接列它。 */
  function locationOptions() {
    return s.locations.slice();
  }

  // —— 选中 ——
  function enterSelect() {
    s.selMode = true;
    s.selIds = [];
    notify();
  }

  function exitSelect() {
    s.selMode = false;
    s.selIds = [];
    notify();
  }

  function selectAll() {
    s.selIds = s.rows.map(function (row) {
      return String(row.id);
    });
    notify();
  }

  function toggleSelect(id, shift) {
    var key = String(id);
    var at = s.selIds.indexOf(key);
    var next = s.selIds.slice();
    if (at >= 0) next.splice(at, 1);
    else if (shift && s.lastSelId) {
      var a = s.rows.findIndex(function (row) {
        return sameId(row.id, s.lastSelId);
      });
      var b = s.rows.findIndex(function (row) {
        return sameId(row.id, key);
      });
      if (a >= 0 && b >= 0) {
        var from = Math.min(a, b);
        var to = Math.max(a, b);
        next = s.rows.slice(from, to + 1).map(function (row) {
          return String(row.id);
        });
      } else next.push(key);
    } else next.push(key);
    s.selIds = next;
    s.lastSelId = key;
    notify();
  }

  // —— 数量就地编辑 ——
  function isLow(row) {
    var state = stockState(row);
    return s.threshold > 0 && state.kind === "number" && state.value < s.threshold;
  }

  function displayValue(row) {
    var key = String(row.id);
    if (Object.prototype.hasOwnProperty.call(s.drafts, key)) return s.drafts[key];
    return textStock(row);
  }

  function hasPending() {
    return Object.keys(s.pending).length > 0 || Object.keys(s.timers).length > 0;
  }

  function updateRow(id, patch) {
    s.rows = s.rows.map(function (row) {
      if (!sameId(row.id, id)) return row;
      var next = Object.assign({}, row);
      Object.keys(patch).forEach(function (key) {
        next[key] = patch[key];
      });
      return next;
    });
  }

  function flush(row) {
    var id = String(row.id);
    if (!Object.prototype.hasOwnProperty.call(s.pending, id)) return Promise.resolve();
    if (s.saving[id]) {
      s.again[id] = true;
      return Promise.resolve();
    }
    var value = s.pending[id];
    delete s.pending[id];
    s.saving[id] = true;
    delete s.rowErrors[id];
    notify();
    recentWritesOf(id);
    return call("storage.update", { id: id, stock: value }).then(function (reply) {
      s.saving[id] = false;
      if (reply.ok) {
        var saved = reply.result && reply.result.storage ? textStock(reply.result.storage) : value;
        s.lastConfirmed[id] = saved;
        updateRow(id, { stock: saved });
        if (s.drafts[id] === value) delete s.drafts[id];
        say(t.saved);
      } else {
        s.rowErrors[id] = String(reply.error || t.saveFailed);
        var previous = Object.prototype.hasOwnProperty.call(s.lastConfirmed, id) ? s.lastConfirmed[id] : textStock(row);
        updateRow(id, { stock: previous });
        delete s.drafts[id];
        delete s.pending[id];
        notify();
      }
      if (s.again[id]) {
        delete s.again[id];
        return flush(row);
      }
      return undefined;
    });
  }

  function recentWritesOf(id) {
    s.recentWrites[id] = Date.now();
  }

  function schedule(row, value, delay) {
    var id = String(row.id);
    s.pending[id] = String(value);
    if (s.timers[id]) clearTimeout(s.timers[id]);
    if (delay > 0) {
      s.timers[id] = setTimeout(function () {
        delete s.timers[id];
        flush(row);
      }, delay);
    } else {
      delete s.timers[id];
      return flush(row);
    }
    notify();
    return Promise.resolve();
  }

  /** `-` / `+`：乐观改草稿，250ms 尾部合并后提交。 */
  function bumpStock(row, delta) {
    var state = stockState(row);
    if (state.kind === "text") return Promise.resolve(false);
    var key = String(row.id);
    var base = Object.prototype.hasOwnProperty.call(s.drafts, key) ? Number(s.drafts[key]) : state.value;
    var next = Math.max(0, Math.round(base + Number(delta || 0)));
    s.drafts[key] = String(next);
    delete s.rowErrors[key];
    return schedule(row, String(next), 250);
  }

  /** 直接输入：失焦 / 回车提交一次；清空表示不记数量。 */
  function commitStock(row, value) {
    var key = String(row.id);
    if (value === null || value === undefined || value === "") {
      s.drafts[key] = "";
      return schedule(row, "", 0);
    }
    var n = Math.max(0, Math.round(Number(value)));
    if (!isFinite(n)) return Promise.resolve(false);
    s.drafts[key] = String(n);
    delete s.rowErrors[key];
    return schedule(row, String(n), 0);
  }

  function saveLocation(row, name) {
    var value = String(name == null ? "" : name).trim();
    var previous = row.location || "";
    if (value === String(previous)) return Promise.resolve(true);
    updateRow(row.id, { location: value });
    notify();
    recentWritesOf(String(row.id));
    return call("storage.update", { id: String(row.id), location: value }).then(function (reply) {
      if (reply.ok) {
        say(t.saved);
        return true;
      }
      updateRow(row.id, { location: previous });
      say(String(reply.error || t.saveFailed));
      return false;
    });
  }

  // —— 删除 ——
  function askDelete(row) {
    if (!row) return;
    if (!s.confirmDelete) return remove(row);
    s.confirmRow = row;
    notify();
    return Promise.resolve(true);
  }

  function cancelDelete() {
    s.confirmRow = null;
    s.confirmBulk = null;
    s.deleting = false;
    notify();
  }

  function remove(row) {
    var id = String(row.id);
    s.deleting = true;
    notify();
    return call("storage.delete", { id: id }).then(function (reply) {
      s.deleting = false;
      s.confirmRow = null;
      if (reply.ok) {
        s.rows = s.rows.filter(function (item) {
          return !sameId(item.id, id);
        });
        s.total = Math.max(0, s.total - 1);
        say(t.del + "：" + (row.name || ""));
        notify();
        if (!s.rows.length && s.page > 1) load(s.page - 1, true);
        return true;
      }
      say(String(reply.error || t.saveFailed));
      notify();
      return false;
    });
  }

  /** 批量删除：开确认（与单个删除同一层确认口径）或直删（关掉二次确认时）。 */
  function askDeleteSelected() {
    if (!s.selIds.length) {
      say(t.selEmpty);
      return Promise.resolve(false);
    }
    if (!s.confirmDelete) return removeSelected();
    s.confirmBulk = s.selIds.slice();
    notify();
    return Promise.resolve(true);
  }

  function removeSelected() {
    var ids = s.selIds.slice();
    if (!ids.length) return Promise.resolve(false);
    s.deleting = true;
    notify();
    return call("storage.bulkDelete", { ids: ids }).then(function (reply) {
      s.deleting = false;
      s.confirmBulk = null;
      if (reply.ok) {
        s.selMode = false;
        s.selIds = [];
        say(t.saved);
        refresh();
        return true;
      }
      say(String(reply.error || t.saveFailed));
      notify();
      return false;
    });
  }

  // —— 新增 / 编辑（全屏页保存） ——
  function saveItem(id, values) {
    var payload = Object.assign({}, values);
    var name = "storage.create";
    if (id !== null && id !== undefined) {
      name = "storage.update";
      payload.id = String(id);
    }
    return call(name, payload).then(function (reply) {
      if (!reply.ok) {
        say(String(reply.error || t.saveFailed));
        return { ok: false, error: String(reply.error || t.saveFailed) };
      }
      say(id === null || id === undefined ? t.create : t.saved);
      if (id === null || id === undefined) load(1, false);
      else refresh();
      return { ok: true, result: reply.result };
    });
  }

  // —— 面板 ——
  function panels() {
    return panelsApi;
  }
  // panelsApi 传公共 store（pub）：面板里的屏幕要用 row/bumpStock 这类公共方法；
  // 闭包在 pub 赋值之后才会被调用，引用安全。
  var pub = null;
  var panelsApi = {
    openSearch: function () {
      require("./panels.cjs").openSearch(pub);
    },
    openFilter: function () {
      require("./panels.cjs").openFilter(pub);
    },
    openDetail: function (row) {
      require("./panels.cjs").openDetail(pub, row);
    },
    openCreate: function () {
      require("./panels.cjs").openCreate(pub);
    },
    openEdit: function (row) {
      require("./panels.cjs").openEdit(pub, row);
    },
    openAbout: function () {
      require("./panels.cjs").openAbout(pub);
    },
    close: function () {
      s.panels.pop();
    },
  };

  pub = {
    get state() {
      return s;
    },
    row: function (id) {
      return s.rows.filter(function (item) {
        return sameId(item.id, id);
      })[0] || null;
    },
    subscribe: subscribe,
    ensure: ensure,
    dispose: dispose,
    refresh: refresh,
    load: load,
    setText: setText,
    applySearch: applySearch,
    clearSearch: clearSearch,
    setLocation: setLocation,
    setTagIds: setTagIds,
    setSort: setSort,
    setThreshold: setThreshold,
    locationOptions: locationOptions,
    enterSelect: enterSelect,
    exitSelect: exitSelect,
    selectAll: selectAll,
    toggleSelect: toggleSelect,
    isLow: isLow,
    stockState: stockState,
    displayValue: displayValue,
    bumpStock: bumpStock,
    commitStock: commitStock,
    saveLocation: saveLocation,
    askDelete: askDelete,
    askDeleteSelected: askDeleteSelected,
    cancelDelete: cancelDelete,
    remove: remove,
    removeSelected: removeSelected,
    saveItem: saveItem,
    call: call,
    panels: panelsApi,
    panelStore: s.panels,
    toast: function (message) {
      say(message);
    },
    hasPending: hasPending,
  };
  return pub;
}

/** 组件入口：模块级 store 复用，订阅变化触发重渲染；卸载不销毁数据。 */
function useRecordsStore(React, props) {
  var key = bucketKey(props && props.api);
  var ref = React.useRef(null);
  if (!ref.current) {
    if (!STORES.has(key)) STORES.set(key, createStore(props && props.api, props || {}));
    ref.current = STORES.get(key);
    ref.current.state.lang = (props && props.lang) === "en" ? "en" : "zh";
    ref.current.state.t = COPY.copyFor(props && props.lang);
  }
  var store = ref.current;
  var tick = React.useState(0);
  var setTick = tick[1];
  React.useEffect(function () {
    return store.subscribe(function () {
      setTick(function (n) {
        return n + 1;
      });
    });
  }, []);
  React.useEffect(function () {
    store.ensure();
  }, []);
  return { store: store, ready: store.state.ready, t: store.state.t };
}

module.exports = {
  useRecordsStore: useRecordsStore,
  createStore: createStore,
  stockState: stockState,
  textStock: textStock,
  CFG_FALLBACK: CFG_FALLBACK,
  STORES: STORES,
};
