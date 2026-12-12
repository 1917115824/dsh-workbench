"use strict";
/** 设置页状态仓：只读统计，按 api 缓存避免换壳重发。 */
var C = require("../../ui/common.cjs");
var CACHE = typeof WeakMap === "function" ? new WeakMap() : null;

function createStore(api) {
  var state = { data: null, loading: true, error: "" };
  var listeners = [];
  function emit() { listeners.slice().forEach(function (fn) { fn(); }); }
  function load() {
    return C.call(api, "contacts.status", {}).then(function (data) {
      state.data = data || {}; state.loading = false; state.error = ""; emit();
    }).catch(function (e) {
      state.loading = false; state.error = C.errText(e); emit();
    });
  }
  function useStore(React) {
    var tick = React.useState(0);
    React.useEffect(function () {
      var fn = function () { tick[1](tick[0] + 1); };
      listeners.push(fn);
      load();
      return function () { var i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); };
    }, []);
    return store;
  }
  var store = { state: state, load: load, useStore: useStore };
  return store;
}

module.exports = {
  createStore: createStore,
  storeFor: function (api) {
    if (!CACHE) return createStore(api);
    var s = CACHE.get(api);
    if (!s) { s = createStore(api); CACHE.set(api, s); }
    return s;
  },
};
