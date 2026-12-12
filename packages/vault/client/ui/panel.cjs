"use strict";
/**
 * 面板栈适配层：把共享的 panel-host（packages/addons/lib/panel-host.cjs）接到保险箱视图上。
 *
 * 为什么不直接 require 共享件再 h(PanelHost)：视图需要一个「跨渲染不重建」的 store，
 * 以及 open/close 这类命令式入口（看明文、详情屏、锁层都在事件里开关）；
 * 这里只做这一层胶水，面板的焦点陷阱、Esc、右滑返回、滚动锁全部交给共享件，插件不重复实现。
 *
 * 约定：
 * 1. 视图根用 stage.host(内容) 包一层，内容进 .wbpanel-base，面板叠在它上面。
 * 2. 面板 id 必须是字符串常量，便于「同一层只开一次」与解锁后精确 pop 回原屏。
 * 3. 面板的 render 闭包只读 ref（面板 push 之后不会因为视图重渲染而拿到新闭包）。
 */
var PS = require("../../../lib/panel-host.cjs");

/**
 * 造一个面板栈。每个视图调用一次并跨渲染复用（见 useStage）。
 * @param {Function} React React 本体
 * @param {Function} h React.createElement
 */
function createStage(React, h) {
  var store = PS.createStore();
  return {
    store: store,
    /** 视图根：基础内容 + 所有打开的面板。 */
    host: function (content) {
      return h(PS.PanelHost, { h: h, React: React, store: store }, content);
    },
    /**
     * 打开（或更新）一层面板。同一个 id 已在栈里时：它在栈顶就原地替换（避免闪一下），
     * 否则先 pop 再 push，保证新面板落在最上面。
     */
    open: function (spec) {
      if (!spec || !spec.id) return null;
      var existing = store.find(spec.id);
      if (existing) {
        if (store.top() === existing) return store.replace(spec);
        store.pop(spec.id);
      }
      return store.push(spec);
    },
    /** 按 id 关掉一层；不存在时是空操作（解锁/切后台会重复调用）。 */
    close: function (id) {
      if (!store.find(id)) return null;
      return store.pop(id);
    },
    has: function (id) {
      return !!store.find(id);
    },
    depth: function () {
      return store.depth();
    },
    /** 关掉栈顶，返回被关掉的那层（返回键用）。 */
    popTop: function () {
      return store.pop();
    },
    topKind: function () {
      var top = store.top();
      return top ? top.kind || "bottom" : "";
    },
  };
}

/** 在视图里创建一次：useState 的惰性初始化保证不会每次渲染都新建 store。 */
function useStage(React, h) {
  var created = React.useState(function () {
    return createStage(React, h);
  });
  return created[0];
}

module.exports = {
  createStage: createStage,
  useStage: useStage,
  styles: PS.styles,
  PanelHost: PS.PanelHost,
};
