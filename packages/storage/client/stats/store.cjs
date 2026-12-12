// 统计页状态层：拉一次 storage.stats，挡住壳的来回切换（换档不重发请求）。
// 阈值跟着配置走，和记录页同口径；口径说明进底面板，不占页面。
var React = require("react");
var ui = require("../ui/ui.cjs");
var copy = require("./copy.cjs");
var configClient = require("../../../lib/config-client.cjs");

var DOMAIN = "wb-addon-storage";
var CFG_FALLBACK = { "ui.lowStockThreshold": 3 };
var STORES = new Map();

function bucketKey(api) {
  if (!api) return "none";
  if (!api.__wbiStatsKey) {
    try {
      Object.defineProperty(api, "__wbiStatsKey", { value: "api-" + Math.random().toString(36).slice(2), enumerable: false });
    } catch (error) {
      return "shared";
    }
  }
  return api.__wbiStatsKey;
}

function createStatsStore(api, props) {
  var lang = (props && props.lang) === "en" ? "en" : "zh";
  var t = copy.copyFor(lang);
  var s = { data: null, loading: false, error: "", offline: false, threshold: 3, lang: lang, t: t, loaded: false, listeners: [] };

  function notify() {
    s.listeners.slice().forEach(function (fn) {
      fn();
    });
  }
  function subscribe(fn) {
    s.listeners.push(fn);
    return function () {
      var index = s.listeners.indexOf(fn);
      if (index >= 0) s.listeners.splice(index, 1);
    };
  }
  function say(message) {
    s.toast = message;
    notify();
  }
  async function readThreshold() {
    try {
      var values = await configClient.readConfig(api, DOMAIN, CFG_FALLBACK);
      var value = Number(values && values["ui.lowStockThreshold"]);
      s.threshold = Number.isFinite(value) ? value : 3;
    } catch (error) {
      s.threshold = 3;
    }
  }
  async function load() {
    s.loading = true;
    s.error = "";
    s.offline = false;
    notify();
    try {
      // ui.call 已经把 {ok,result} 解包成 result；失败会抛错，走下面的 catch。
      var data = await ui.call(api, "storage.stats", {});
      s.data = data;
      s.loaded = true;
      s.threshold = Number(data && data.lowStockThreshold);
      if (!Number.isFinite(s.threshold)) await readThreshold();
    } catch (error) {
      s.offline = !!(error && error.offline);
      s.error = String((error && error.message) || t.errorText);
    }
    s.loading = false;
    notify();
  }
  function langMessage(reply, dict) {
    if (reply && reply.error && reply.error.code === "OFFLINE") return dict.offlineText;
    return dict.errorText;
  }

  var store = {
    get state() {
      return s;
    },
    subscribe: subscribe,
    say: say,
    notify: notify,
    ensure: function () {
      if (s.started) return;
      s.started = true;
      load();
    },
    load: function () {
      return load();
    },
  };
  return store;
}

function useStatsStore(React, props) {
  var key = bucketKey(props && props.api);
  var ref = React.useRef(null);
  if (!ref.current) {
    if (!STORES.has(key)) STORES.set(key, createStatsStore(props && props.api, props || {}));
    ref.current = STORES.get(key);
    ref.current.state.lang = (props && props.lang) === "en" ? "en" : "zh";
    ref.current.state.t = copy.copyFor(props && props.lang);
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
  return { store: store, t: store.state.t };
}

module.exports = {
  useStatsStore: useStatsStore,
  createStatsStore: createStatsStore,
  STORES: STORES,
  CFG_FALLBACK: CFG_FALLBACK,
};
