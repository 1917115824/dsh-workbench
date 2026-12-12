// 窄屏导航状态：屏栈、分区折叠、当前选中项与会话焦点。
//
// 为什么单列一个文件：数据请求、分页、选中、筛选在 tasks-state 里（600 行封顶），
// 而「用户走到了哪一层」属于另一种状态——它不参与取数，也不能跟着壳卸载一起丢。
// 所以这些状态放在模块级缓存里，按 api + viewParams 分组；换档换壳时新壳读同一份
// 快照，屏栈、展开态、焦点都还在，数据请求也不会因此重发一次。
//
// 面板栈不放这里：它用共享件 panel-host 的真实 store（后进先出、遮罩、焦点归还都在
// 共享件里），本模块只持有它的引用，避免同一份栈出现两个真相。
"use strict";

var PS = require("../../../../lib/panel-host.cjs");

var STORES = new WeakMap();

/** viewParams 稳定键：键排序后序列化，同一视图的同一参数永远落到同一份状态。 */
function stableKey(viewParams) {
  if (!viewParams || typeof viewParams !== "object") return "{}";
  var keys = Object.keys(viewParams).sort();
  var out = {};
  for (var i = 0; i < keys.length; i += 1) out[keys[i]] = viewParams[keys[i]];
  return JSON.stringify(out);
}

/**
 * 创建一份导航状态。所有改写都走这里，壳只读快照。
 * 快照按需缓存：同一轮内多次读取拿到同一个引用，useSyncExternalStore 不会空转。
 */
function createNav() {
  var screens = []; // [{ kind: "detail"|"compose", taskId, mode, draft }]
  var sections = {}; // { "detail:desc": false }——只记「用户关掉的」，默认全开
  var scrolls = {}; // 滚动位置不进快照：滚动是高频事件，不该触发重渲染
  var focus = null; // 关面板/退屏后要还焦点的元素 id
  var selected = null; // 三栏档在右栏看的那条任务
  var listeners = [];
  var version = 0;
  var snap = null;
  var host = PS.createStore(); // 面板栈：面板声明是纯数据，正文在渲染时按数据取

  function snapshot() {
    if (!snap) snap = { version: version, screens: screens, sections: sections, focus: focus, selected: selected };
    return snap;
  }

  function emit() {
    snap = null;
    version += 1;
    var list = listeners.slice();
    for (var i = 0; i < list.length; i += 1) {
      try {
        list[i](snapshot());
      } catch (error) {
        if (typeof console !== "undefined") console.error("[tasks-nav] 订阅者抛错", error);
      }
    }
  }

  return {
    panels: host,
    get: snapshot,
    subscribe: function (fn) {
      listeners.push(fn);
      return function () {
        var at = listeners.indexOf(fn);
        if (at >= 0) listeners.splice(at, 1);
      };
    },

    // —— 屏栈：详情与新建/编辑整屏压栈，返回键先退屏 ——
    topScreen: function () {
      return screens.length ? screens[screens.length - 1] : null;
    },
    pushScreen: function (spec) {
      if (!spec) return;
      screens = screens.concat([Object.assign({}, spec)]);
      emit();
    },
    replaceTop: function (spec) {
      if (!screens.length) return this.pushScreen(spec);
      screens = screens.slice(0, -1).concat([Object.assign({}, spec)]);
      emit();
    },
    popScreen: function () {
      if (!screens.length) return null;
      var top = screens[screens.length - 1];
      screens = screens.slice(0, -1);
      // 退屏把焦点还给原行：壳按 id 找 [data-task-id] 并 focus。
      focus = top.taskId ? "task-" + top.taskId : null;
      emit();
      return top;
    },
    resetScreens: function () {
      if (!screens.length) return;
      screens = [];
      emit();
    },
    /** 屏栈内草稿：输入中切屏/切档回来仍在（新建分步表单用）。 */
    saveDraft: function (patch) {
      if (!screens.length) return;
      var top = screens[screens.length - 1];
      var draft = Object.assign({}, top.draft || {}, patch || {});
      screens = screens.slice(0, -1).concat([Object.assign({}, top, { draft: draft })]);
      emit();
    },

    // —— 分区折叠：只记关掉的，默认全开 ——
    isOpen: function (id) {
      return sections[id] !== false;
    },
    toggleSection: function (id) {
      sections = Object.assign({}, sections);
      sections[id] = sections[id] === false;
      emit();
    },

    // —— 选中项（三栏档右栏）与焦点、滚动 ——
    getSelected: function () {
      return selected;
    },
    setSelected: function (id) {
      selected = id || null;
      emit();
    },
    setFocus: function (id) {
      focus = id || null;
    },
    takeFocus: function () {
      var id = focus;
      focus = null;
      return id;
    },
    scrollOf: function (key) {
      return Number(scrolls[key] || 0);
    },
    saveScroll: function (key, top) {
      scrolls[key] = Math.max(0, Number(top) || 0);
    },
  };
}

/** 取（或建）某份视图参数对应的导航状态。 */
function navFor(api, viewParams) {
  var table = STORES.get(api);
  if (!table) {
    table = {};
    STORES.set(api, table);
  }
  var key = stableKey(viewParams);
  if (!table[key]) table[key] = createNav();
  return table[key];
}

/** 订阅导航状态；React 18 走 useSyncExternalStore，测试垫片走 useState + effect。 */
function useNav(React, api, viewParams) {
  var store = navFor(api, viewParams);
  if (typeof React.useSyncExternalStore === "function") return React.useSyncExternalStore(store.subscribe, store.get);
  var state = React.useState(store.get());
  var setValue = state[1];
  React.useEffect(function () {
    return store.subscribe(setValue);
  }, [store]);
  return state[0];
}

module.exports = { createNav: createNav, navFor: navFor, useNav: useNav, stableKey: stableKey };
