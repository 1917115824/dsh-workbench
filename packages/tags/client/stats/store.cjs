// 标签统计页的取数与筛选状态：提到壳之上（模块级 store + 轻量总线）。
// 切换尺寸段只换壳，状态不重建——重挂不重发请求，也不丢用户选的时间范围与自定义区间。
"use strict";

var busLib = require("./bus.cjs");
// 配置走宿主配置中心共享模块：readConfig 带 30s 缓存，换壳重挂不会把整页打回载入态。
var configClient = require("../../../lib/config-client.cjs");

var RANGES = ["7d", "30d", "90d", "365d", "all"];
var CFG_FALLBACK = { "stats.range": "30d", "stats.top": 10, "stats.showKpi": true };
var EVENTS = ["tags-changed", "tasks-changed", "sites-changed", "storage-changed"];

function seed() {
  return {
    ready: false,
    cfg: CFG_FALLBACK,
    range: "30d",
    rangePinned: false,
    custom: null,
    data: null,
    error: "",
    loading: true,
  };
}

var bus = busLib.create(seed());
var runtime = { api: null, seq: 0, cfgLoading: false, off: null, timer: null, pending: false, visBound: false };

function get() {
  return bus.get();
}

function subscribe(fn) {
  return bus.subscribe(fn);
}

function rangeOf(cfg) {
  var value = cfg && cfg["stats.range"];
  return RANGES.indexOf(value) >= 0 ? value : "30d";
}

// TopTags 条数：配置项缺省 10，夹在 5~100 之间（与旧视图口径一致）。
function topOf(cfg) {
  var n = Math.floor(Number(cfg && cfg["stats.top"]));
  if (!(n >= 5)) n = 10;
  if (n > 100) n = 100;
  return n;
}

function loadConfig() {
  var api = runtime.api;
  if (!api || runtime.cfgLoading) return;
  runtime.cfgLoading = true;
  // ttl 传 0：首次挂载/换 api 时直接问宿主，不吃别的视图留下的缓存；
  // 同一 api 内切壳不会重进这里（ready 后 ensure 只补数据）。
  configClient.readConfig(api, "tags", CFG_FALLBACK, 0).then(function (values) {
    runtime.cfgLoading = false;
    var cfg = values || CFG_FALLBACK;
    var patch = { ready: true, cfg: cfg };
    // 用户手动选过区间后，配置里的默认区间不再覆盖（换壳重挂同理）。
    if (!get().rangePinned) patch.range = rangeOf(cfg);
    bus.set(patch);
    load(false);
  }, function () {
    runtime.cfgLoading = false;
    bus.set({ ready: true, cfg: CFG_FALLBACK });
    load(false);
  });
}

function load(silent) {
  var api = runtime.api;
  if (!api || typeof api.call !== "function") return Promise.resolve();
  var state = get();
  var custom = state.custom || {};
  var from = custom.from || "";
  var to = custom.to || "";
  var complete = !!(from && to && from <= to);
  // 起止日期只填一半或顺序颠倒时先不发请求，保留上一份结果，避免闪回预设范围。
  if ((from || to) && !complete) return Promise.resolve();
  var id = ++runtime.seq;
  if (!silent) bus.set({ loading: true });
  var args = { top: topOf(state.cfg), topTagsLimit: 100 };
  if (complete) {
    args.from = from;
    args.to = to;
  } else {
    args.range = state.range;
  }
  return Promise.resolve(api.call("tags.statsReport", args))
    .then(function (r) {
      return r && r.result !== undefined ? r.result : r;
    })
    .then(function (data) {
      if (id === runtime.seq) bus.set({ data: data, error: "", loading: false });
    })
    .catch(function (e) {
      if (id === runtime.seq) bus.set({ error: String((e && e.message) || e || "load failed"), loading: false });
    });
}

function schedule() {
  if (runtime.timer) clearTimeout(runtime.timer);
  runtime.timer = setTimeout(function () {
    runtime.timer = null;
    load(true);
  }, 800);
}

function bind(api) {
  if (typeof api.subscribe === "function") {
    runtime.off = api.subscribe(function (payload) {
      var event = payload && payload.event;
      if (EVENTS.indexOf(event) < 0) return;
      if (typeof document !== "undefined" && document.visibilityState && document.visibilityState !== "visible") {
        runtime.pending = true;
        return;
      }
      schedule();
    });
  }
  // 页面不可见期间的变更只记一笔，回到前台再补刷（监听器模块级只装一次）。
  if (typeof document !== "undefined" && !runtime.visBound) {
    runtime.visBound = true;
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && runtime.pending) {
        runtime.pending = false;
        schedule();
      }
    });
  }
}

function unbind() {
  if (typeof runtime.off === "function") runtime.off();
  runtime.off = null;
  if (runtime.timer) clearTimeout(runtime.timer);
  runtime.timer = null;
}

/** 首次挂载/宿主换 api 时接上取数；已取回数据时只订阅事件，不再发请求。 */
function ensure(api) {
  if (!api || typeof api.call !== "function") return;
  if (runtime.api !== api) {
    runtime.api = api;
    unbind();
    // 旧 api 的报表作废，但时间范围与自定义区间保留。
    bus.set({ data: null, error: "", loading: true });
    bind(api);
    // 新 api 可能对应另一套宿主配置（重登/测试替身），配置也重新读一次。
    loadConfig();
    return;
  }
  if (!get().ready) {
    loadConfig();
    return;
  }
  if (!get().data && !get().loading && !get().error) load(false);
}

function refresh() {
  return load(false);
}

function setRange(key) {
  bus.set({ range: RANGES.indexOf(key) >= 0 ? key : "30d", rangePinned: true, custom: null });
  return load(false);
}

function setCustom(next) {
  var from = (next && next.from) || "";
  var to = (next && next.to) || "";
  bus.set({ custom: { from: from, to: to } });
  // 只填一半时保留上一份结果；填全且顺序正确才请求。
  if ((!from && !to) || (from && to && from <= to)) return load(false);
  return Promise.resolve();
}

function clearCustom() {
  bus.set({ custom: null });
  return load(false);
}

/** 仅测试/预览用：清空模块状态，避免用例之间互相污染。 */
function reset() {
  unbind();
  runtime.api = null;
  runtime.seq = 0;
  runtime.cfgLoading = false;
  runtime.pending = false;
  bus.set(seed());
}

function useSnapshot(React) {
  return busLib.useSnapshot(React, bus);
}

module.exports = {
  RANGES: RANGES,
  CFG_FALLBACK: CFG_FALLBACK,
  bus: bus,
  get: get,
  subscribe: subscribe,
  ensure: ensure,
  load: load,
  refresh: refresh,
  setRange: setRange,
  setCustom: setCustom,
  clearCustom: clearCustom,
  reset: reset,
  topOf: topOf,
  rangeOf: rangeOf,
  useSnapshot: useSnapshot,
};
