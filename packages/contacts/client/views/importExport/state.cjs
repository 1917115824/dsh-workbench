"use strict";
/** 导入导出共用的状态仓：步骤、文本、结果、错误；两种壳只换版式。 */
var C = require("../../ui/common.cjs");

var CACHE = typeof WeakMap === "function" ? new WeakMap() : null;

function createStore(api) {
  var state = { step: "pick", text: "", out: "", msg: "", error: "", busy: false };
  var listeners = [];
  function emit() { listeners.slice().forEach(function (fn) { fn(); }); }
  function set(patch) { Object.assign(state, patch); emit(); }
  function go(step) { set({ step: step, msg: "", error: "" }); }
  function importText() {
    set({ busy: true, error: "", msg: "" });
    return C.call(api, "contacts.importVcf", { text: state.text }).then(function (r) {
      set({ busy: false, step: "done", msg: "导入 " + r.imported + " 条，跳过 " + r.skipped + " 条" });
    }).catch(function (e) {
      set({ busy: false, error: C.errText(e) });
    });
  }
  function exportAll() {
    set({ busy: true, error: "", msg: "" });
    return C.call(api, "contacts.exportVcf", {}).then(function (r) {
      set({ busy: false, out: r.vcf || "", msg: "导出 " + r.count + " 条" });
    }).catch(function (e) {
      set({ busy: false, error: C.errText(e) });
    });
  }
  function setText(v) { set({ text: v }); }
  function useStore(React) {
    var tick = React.useState(0);
    React.useEffect(function () {
      var fn = function () { tick[1](tick[0] + 1); };
      listeners.push(fn);
      return function () { var i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); };
    }, []);
    return store;
  }
  var store = { state: state, go: go, importText: importText, exportAll: exportAll, setText: setText, useStore: useStore };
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
