"use strict";
// 弹幕库的状态层：停在壳之上，换壳（尺寸段变化）不丢草稿、不重发列表请求。
//
// 只有一个数据来源：`danmaku.list`。写操作成功后靠 `api.subscribe` 的域事件回刷，
// 壳与面板都不各自维护一份列表，避免「面板里删了、列表还在」。
//
// 草稿与预览是同一份数据（`state.draft`）的两个投影：改样式只改内存草稿，
// 预览区当场重画，不写库、不发请求；只有「发送 / 保存」才落到 action。

var panelHost = require("../../../lib/panel-host.cjs");

var TONES = ["normal", "accent", "success", "warn", "danger"];
var BANDS = ["", "full", "upper", "lower"];
var WEIGHTS = [400, 500, 600, 700];
var FAMILIES = ["", "rounded", "serif", "mono"];
var MAX_BODY = 100;
/** 数值字段的取值范围与后端一致；越界就地红字，不发请求。 */
var LIMITS = {
  fontSize: { min: 10, max: 48 },
  speed: { min: 30, max: 800 },
  opacity: { min: 0.15, max: 1 },
  chance: { min: 1, max: 5 },
};
var STYLE_FIELDS = ["tone", "card", "fontSize", "speed", "opacity", "fontWeight", "fontFamily", "band", "prefix", "chance"];

var STORES = new Map();
var SEQ = 0;

/** 按 api 实例分桶：同一次页面生命周期里四个壳共用一份状态。 */
function bucketKey(api) {
  if (!api) return "anonymous";
  if (!api.__wbdmBucket) {
    SEQ += 1;
    try {
      api.__wbdmBucket = "b" + SEQ;
    } catch (error) {
      return "frozen-" + String(SEQ);
    }
  }
  return String(api.__wbdmBucket);
}

function payloadOf(reply) {
  if (!reply) return {};
  if (reply.ok === false) throw new Error(reply.error || "请求失败");
  return reply.result === undefined ? reply : reply.result;
}

function errText(error) {
  if (!error) return "请求失败";
  return String(error.message || error);
}

/** 空串 / undefined 表示「跟随全局」，交给后端存 null。 */
function numberOrNull(value) {
  if (value === "" || value === undefined || value === null) return null;
  var n = Number(value);
  return isFinite(n) ? n : null;
}

/** 一条库记录的样式投影：复制样式、预览、草稿回填都用同一份。 */
function styleOf(row) {
  var src = row || {};
  return {
    tone: TONES.indexOf(src.tone) >= 0 ? src.tone : "normal",
    card: src.card !== false,
    fontSize: src.fontSize === null || src.fontSize === undefined ? "" : String(src.fontSize),
    speed: src.speed === null || src.speed === undefined ? "" : String(src.speed),
    opacity: src.opacity === null || src.opacity === undefined ? "" : String(src.opacity),
    fontWeight: src.fontWeight === null || src.fontWeight === undefined ? "" : String(src.fontWeight),
    fontFamily: src.fontFamily || "",
    band: src.band || "",
    prefix: src.prefix || "",
    chance: src.chance === null || src.chance === undefined ? "" : String(src.chance),
  };
}

/** 新建草稿：样式沿用「复制样式」的剪贴板，没有就用默认值。 */
function blankDraft(clip) {
  var draft = {
    id: "",
    body: "",
    enabled: true,
    tone: "normal",
    card: true,
    fontSize: "",
    speed: "",
    opacity: "",
    fontWeight: "",
    fontFamily: "",
    band: "",
    prefix: "",
    chance: "",
  };
  if (clip) STYLE_FIELDS.forEach(function (key) { draft[key] = clip[key]; });
  return draft;
}

function sameBody(a, b) {
  return String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
}

/** 发送前校验：返回 {field, text} 或 null。全部就地红字，不弹 alert。 */
function validate(draft, rows, lang) {
  var text = String(draft.body || "").trim();
  if (!text) return { field: "body", text: lang === "en" ? "Type something first" : "写点什么再发" };
  if (text.length > MAX_BODY) {
    return { field: "body", text: (lang === "en" ? "At most " : "最多 ") + MAX_BODY + (lang === "en" ? " characters" : " 字") };
  }
  var clash = (rows || []).some(function (row) {
    return String(row.id) !== String(draft.id) && sameBody(row.body, text);
  });
  if (clash) return { field: "body", text: lang === "en" ? "This line is already in the library" : "库里已有同内容的弹幕" };
  var keys = Object.keys(LIMITS);
  for (var i = 0; i < keys.length; i += 1) {
    var key = keys[i];
    var raw = draft[key];
    if (raw === "" || raw === undefined || raw === null) continue;
    var n = Number(raw);
    var limit = LIMITS[key];
    if (!isFinite(n) || n < limit.min || n > limit.max) {
      return {
        field: key,
        text: (lang === "en" ? "Out of range: " : "超出范围：") + limit.min + "–" + limit.max,
      };
    }
  }
  return null;
}

function createStore(api, opts) {
  var options = opts || {};
  var listeners = [];
  var state = {
    lang: options.lang === "en" ? "en" : "zh",
    loading: true,
    error: "",
    rows: [],
    total: 0,
    paused: false,
    enabledTotal: 0,
    /** 草稿：id 为空 = 新建（发送），否则是编辑库里那一条。 */
    draft: blankDraft(null),
    /** 就地校验的错误（只在发送条下方显示一行红字）。 */
    err: null,
    /** 预览区展开态（只有 ≤519 会用到折叠）。 */
    previewOpen: false,
    filter: { keyword: "", tone: "", band: "", mode: "all" },
    sort: "order",
    /** 列表页码：放在壳之上，换壳后还停在原来那一页（越界由 ListPager 的 clampPage 收敛）。 */
    page: 1,
    /** 「复制样式」的内存剪贴板，下次新建草稿沿用。 */
    styleClip: null,
    busy: false,
    toast: null,
    scrollTop: 0,
    online: typeof navigator === "undefined" ? true : navigator.onLine !== false,
  };
  var panels = panelHost.createStore();
  var toastTimer = null;
  var ensured = false;

  function emit() {
    var list = listeners.slice();
    for (var i = 0; i < list.length; i += 1) {
      try {
        list[i](state);
      } catch (error) {
        if (typeof console !== "undefined") console.error("[danmaku-store] 订阅者抛错", error);
      }
    }
  }

  function patchState(patch) {
    Object.keys(patch).forEach(function (key) { state[key] = patch[key]; });
    emit();
  }

  function notify(text, tone) {
    state.toast = { text: text, tone: tone || "default" };
    emit();
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      state.toast = null;
      emit();
    }, 2400);
  }

  function refresh() {
    return api.call("danmaku.list", {}).then(function (reply) {
      var data = payloadOf(reply) || {};
      var rows = Array.isArray(data.items) ? data.items : [];
      state.rows = rows;
      state.total = typeof data.total === "number" ? data.total : rows.length;
      state.enabledTotal = rows.filter(function (row) { return row.enabled !== false; }).length;
      state.paused = data.paused === true;
      state.error = "";
      state.loading = false;
      // 选中的那条被别处删掉时，退回新建立场，不留一个指向空气的草稿。
      if (state.draft.id && !rows.some(function (row) { return String(row.id) === String(state.draft.id); })) {
        state.draft = blankDraft(state.styleClip);
      }
      emit();
      return state;
    }).catch(function (error) {
      state.loading = false;
      state.error = errText(error);
      emit();
      return state;
    });
  }

  function ensure() {
    if (ensured) return;
    ensured = true;
    refresh();
    if (api && typeof api.subscribe === "function") {
      api.subscribe(function (msg) {
        if (!msg || msg.domainId !== "wb-addon-danmaku") return;
        refresh();
      });
    }
  }

  /** 过滤 + 排序后的可见行；筛选全部在内存完成，不发请求。 */
  function visibleRows() {
    var f = state.filter;
    var keyword = String(f.keyword || "").trim().toLowerCase();
    var rows = (state.rows || []).filter(function (row) {
      if (f.mode === "enabled" && row.enabled === false) return false;
      if (f.mode === "paused" && row.enabled !== false) return false;
      if (f.tone && row.tone !== f.tone) return false;
      if (f.band && (row.band || "") !== f.band) return false;
      if (keyword && String(row.body || "").toLowerCase().indexOf(keyword) < 0) return false;
      return true;
    });
    if (state.sort === "recent") {
      rows = rows.slice().sort(function (a, b) {
        return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
      });
    } else if (state.sort === "text") {
      rows = rows.slice().sort(function (a, b) { return String(a.body || "").localeCompare(String(b.body || "")); });
    }
    return rows;
  }

  function activeFilters() {
    var f = state.filter;
    var n = 0;
    if (String(f.keyword || "").trim()) n += 1;
    if (f.tone) n += 1;
    if (f.band) n += 1;
    if (f.mode && f.mode !== "all") n += 1;
    return n;
  }

  function select(id) {
    var row = (state.rows || []).filter(function (item) { return String(item.id) === String(id); })[0];
    if (!row) return;
    var draft = blankDraft(null);
    draft.id = String(row.id);
    draft.body = String(row.body || "");
    draft.enabled = row.enabled !== false;
    var style = styleOf(row);
    STYLE_FIELDS.forEach(function (key) { draft[key] = style[key]; });
    state.draft = draft;
    state.err = null;
    emit();
  }

  function newDraft(body) {
    var draft = blankDraft(state.styleClip);
    if (body !== undefined) draft.body = String(body);
    state.draft = draft;
    state.err = null;
    emit();
  }

  /** 改一个字段：只动内存草稿，预览立刻跟着变（编辑即预览）。 */
  function patch(field, value) {
    state.draft = Object.assign({}, state.draft, { [field]: value });
    if (state.err && state.err.field === field) state.err = null;
    emit();
  }

  function setBody(text) {
    patch("body", text);
  }

  function argsFromDraft(draft) {
    var args = { body: String(draft.body || "").trim() };
    args.tone = draft.tone || "normal";
    args.card = draft.card !== false;
    args.enabled = draft.enabled !== false;
    ["fontSize", "speed", "opacity", "fontWeight", "fontFamily", "band", "prefix", "chance"].forEach(function (key) {
      var value = draft[key];
      if (key === "fontFamily" || key === "band" || key === "prefix") {
        if (value) args[key] = value;
        return;
      }
      var n = numberOrNull(value);
      if (n !== null) args[key] = n;
    });
    return args;
  }

  /**
   * 主操作：草稿带 id 时是「保存」（update），否则是「发送」（create）。
   * 校验不过就地红字并返回 false —— 调用方据此断言「没有发请求」。
   */
  function send() {
    if (state.busy) return Promise.resolve(false);
    var problem = validate(state.draft, state.rows, state.lang);
    if (problem) {
      state.err = problem;
      emit();
      return Promise.resolve(false);
    }
    var editing = Boolean(state.draft.id);
    var args = argsFromDraft(state.draft);
    state.busy = true;
    emit();
    var name = editing ? "danmaku.update" : "danmaku.create";
    if (editing) args.id = state.draft.id;
    return api.call(name, args).then(function (reply) {
      payloadOf(reply);
      state.busy = false;
      state.err = null;
      if (!editing) {
        state.draft = blankDraft(state.styleClip);
      }
      notify(editing ? (state.lang === "en" ? "Saved" : "已保存") : (state.lang === "en" ? "Sent" : "已发送"));
      return refresh().then(function () { return true; });
    }).catch(function (error) {
      state.busy = false;
      state.err = { field: "body", text: errText(error) };
      emit();
      return false;
    });
  }

  function toggle(id) {
    var row = (state.rows || []).filter(function (item) { return String(item.id) === String(id); })[0];
    if (!row) return Promise.resolve(false);
    return api.call("danmaku.update", { id: String(id), enabled: row.enabled === false }).then(function (reply) {
      payloadOf(reply);
      return refresh().then(function () { return true; });
    }).catch(function (error) {
      notify(errText(error), "danger");
      return false;
    });
  }

  function remove(id) {
    return api.call("danmaku.remove", { id: String(id) }).then(function (reply) {
      payloadOf(reply);
      if (String(state.draft.id) === String(id)) {
        state.draft = blankDraft(state.styleClip);
        state.err = null;
      }
      notify(state.lang === "en" ? "Deleted" : "已删除");
      return refresh().then(function () { return true; });
    }).catch(function (error) {
      notify(errText(error), "danger");
      return false;
    });
  }

  /** 上移 / 下移：先本地改序让界面立刻响应，再整表写回顺序。 */
  function move(id, delta) {
    var rows = (state.rows || []).slice();
    var from = -1;
    for (var i = 0; i < rows.length; i += 1) if (String(rows[i].id) === String(id)) { from = i; break; }
    var to = from + delta;
    if (from < 0 || to < 0 || to >= rows.length) return Promise.resolve(false);
    var moved = rows.splice(from, 1)[0];
    rows.splice(to, 0, moved);
    state.rows = rows;
    emit();
    return api.call("danmaku.reorder", {
      ids: rows.map(function (row) { return String(row.id); }),
    }).then(function (reply) {
      payloadOf(reply);
      return refresh().then(function () { return true; });
    }).catch(function (error) {
      notify(errText(error), "danger");
      return refresh().then(function () { return false; });
    });
  }

  /** 复制文本：写系统剪贴板；不支持时给一条提示，不静默失败。 */
  function copyText(id) {
    var row = (state.rows || []).filter(function (item) { return String(item.id) === String(id); })[0];
    if (!row) return Promise.resolve(false);
    var text = String(row.body || "");
    var clip = typeof navigator !== "undefined" && navigator.clipboard;
    if (!clip || typeof clip.writeText !== "function") {
      notify(state.lang === "en" ? "Clipboard unavailable" : "当前环境不能写剪贴板", "warn");
      return Promise.resolve(false);
    }
    return clip.writeText(text).then(function () {
      notify(state.lang === "en" ? "Text copied" : "文本已复制");
      return true;
    }).catch(function () {
      notify(state.lang === "en" ? "Clipboard unavailable" : "当前环境不能写剪贴板", "warn");
      return false;
    });
  }

  /** 复制样式：存进内存样式剪贴板，下次「发送」的新草稿沿用（窄屏没有粘贴入口）。 */
  function copyStyle(id) {
    var row = (state.rows || []).filter(function (item) { return String(item.id) === String(id); })[0];
    if (!row) return false;
    state.styleClip = styleOf(row);
    notify(state.lang === "en" ? "Style copied" : "样式已复制，下次发送沿用");
    return true;
  }

  function setFilter(patch) {
    state.filter = Object.assign({}, state.filter, patch);
    // 改了筛选条件就回第一页：否则会停在一个已经被筛空的页码上。
    state.page = 1;
    emit();
  }

  function resetFilter() {
    state.filter = { keyword: "", tone: "", band: "", mode: "all" };
    state.page = 1;
    emit();
  }

  function setSort(key) {
    state.sort = key === "recent" || key === "text" ? key : "order";
    state.page = 1;
    emit();
  }

  function setPage(next) {
    var n = Math.floor(Number(next) || 1);
    state.page = n > 0 ? n : 1;
    emit();
  }

  function togglePreview() {
    state.previewOpen = !state.previewOpen;
    emit();
  }

  /** 批量导入：按行切分，空行丢掉；逐行做与单条相同的校验。 */
  function parseImport(text) {
    var lines = String(text || "").split(/\r?\n/).map(function (line) { return line.trim(); }).filter(Boolean);
    var records = [];
    var errors = [];
    var seen = new Set();
    lines.forEach(function (line) {
      if (line.length > MAX_BODY) {
        errors.push({ line: line, text: (state.lang === "en" ? "Too long: " : "超长：") + line.slice(0, 12) });
        return;
      }
      if (seen.has(line.toLowerCase())) {
        errors.push({ line: line, text: state.lang === "en" ? "Duplicated in batch" : "本批重复" });
        return;
      }
      seen.add(line.toLowerCase());
      records.push({ body: line });
    });
    return { records: records, errors: errors, lines: lines.length };
  }

  function commitImport(records) {
    if (!records || !records.length) return Promise.resolve(false);
    return api.call("danmaku.bulkCreate", { records: records }).then(function (reply) {
      payloadOf(reply);
      notify((state.lang === "en" ? "Imported " : "已导入 ") + records.length);
      return refresh().then(function () { return true; });
    }).catch(function (error) {
      notify(errText(error), "danger");
      return false;
    });
  }

  function enterSelect() {
    state.selecting = true;
    state.selection = [];
    emit();
  }

  function exitSelect() {
    state.selecting = false;
    state.selection = [];
    emit();
  }

  function toggleSelect(id) {
    var key = String(id);
    var next = (state.selection || []).slice();
    var at = next.indexOf(key);
    if (at >= 0) next.splice(at, 1);
    else next.push(key);
    state.selection = next;
    emit();
  }

  function selectAllVisible() {
    state.selection = visibleRows().map(function (row) { return String(row.id); });
    emit();
  }

  /** 批量删除：整批一次 `danmaku.bulkRemove`，成功后退出选择模式并回刷。 */
  function removeSelected() {
    var ids = (state.selection || []).slice();
    if (!ids.length || state.busy) return Promise.resolve(false);
    state.busy = true;
    emit();
    return api.call("danmaku.bulkRemove", { ids: ids }).then(function (reply) {
      payloadOf(reply);
      state.busy = false;
      if (ids.some(function (id) { return String(state.draft.id) === id; })) {
        state.draft = blankDraft(state.styleClip);
        state.err = null;
      }
      state.selecting = false;
      state.selection = [];
      notify((state.lang === "en" ? "Deleted " : "已删除 ") + ids.length);
      return refresh().then(function () { return true; });
    }).catch(function (error) {
      state.busy = false;
      notify(errText(error), "danger");
      return false;
    });
  }

  return {
    state: state,
    panels: panels,
    // 常量直接透传：壳与字段组不用再引 storeMod 第二次。
    TONES: TONES, BANDS: BANDS, WEIGHTS: WEIGHTS, FAMILIES: FAMILIES, MAX_BODY: MAX_BODY, LIMITS: LIMITS,
    ensure: ensure,
    refresh: refresh,
    subscribe: function (fn) {
      listeners.push(fn);
      return function () {
        var index = listeners.indexOf(fn);
        if (index >= 0) listeners.splice(index, 1);
      };
    },
    // 壳只调这些方法；全部改的是壳之上的同一份 state，换壳不丢。
    visibleRows: visibleRows, activeFilters: activeFilters,
    select: select, newDraft: newDraft, patch: patch, setBody: setBody,
    send: send, toggle: toggle, remove: remove, move: move,
    copyText: copyText, copyStyle: copyStyle,
    setFilter: setFilter, resetFilter: resetFilter, setSort: setSort, setPage: setPage,
    enterSelect: enterSelect, exitSelect: exitSelect,
    toggleSelect: toggleSelect, selectAllVisible: selectAllVisible, removeSelected: removeSelected,
    togglePreview: togglePreview, notify: notify, parseImport: parseImport, commitImport: commitImport,
    setScroll: function (top) { state.scrollTop = Number(top) || 0; },
    previewOf: function () {
      return { body: state.draft.body, style: styleOf(state.draft) };
    },
  };
}

function storeFor(api, opts) {
  var bucket = bucketKey(api);
  if (!STORES.has(bucket)) STORES.set(bucket, createStore(api, opts));
  return STORES.get(bucket);
}

/** 壳统一入口：建/取单例，并订阅重渲染。返回值就是壳里的 ctx。 */
function useLibrary(React, props) {
  var store = storeFor(props.api, { lang: props.lang });
  var tick = React.useState(0);
  React.useEffect(function () {
    store.ensure();
  }, [store]);
  React.useEffect(function () {
    return store.subscribe(function () { tick[1](function (v) { return v + 1; }); });
  }, [store]);
  return store;
}

module.exports = {
  createStore: createStore,
  storeFor: storeFor,
  useLibrary: useLibrary,
  styleOf: styleOf,
  validate: validate,
  numberOrNull: numberOrNull,
  TONES: TONES, BANDS: BANDS, WEIGHTS: WEIGHTS, FAMILIES: FAMILIES,
  LIMITS: LIMITS, MAX_BODY: MAX_BODY,
};
