"use strict";
/**
 * 保险箱首页的共享模型：状态查询、口令输入、提交路径。
 *
 * 页面本身没有列表，但有「正在键入的主口令」与错误提示：换档（宿主卸载旧壳、挂载新壳）
 * 时这些必须留着，否则用户刚敲完一半的口令会被清掉。所以口令与提示进模块级槽位，
 * 状态数据走共享查询层的缓存（staleTime 覆盖一次换档，换档不重发请求）。
 */
var C = require("../../ui/common.cjs");
var Query = require("../../../../lib/client/query.cjs");
var store = require("../../ui/store.cjs");

var VIEW_KEY = "status";
// 换档只发生在窗口缩放的那一瞬：给缓存 5 秒的新鲜窗口，期间重新挂载直接用缓存、不再打一次状态。
var STATUS_STALE_MS = 5000;

function init() {
  return {
    busy: false,
    pass: "",
    pass2: "",
    msg: "",
    showMain: false,
    showConfirm: false,
    showUnlock: false,
  };
}

function useModel(props, tier) {
  var h = props.h;
  var api = props.api;
  var lang = props.lang || "zh";
  var React = props.React;

  // 初始化分支两个口令框的容器：第一步的 Enter 只把焦点送到确认框。
  var setupBox = React.useRef(null);

  var slot = store.slot(api, VIEW_KEY, init);
  var snap = store.use(React, slot);
  function set(patch) { store.write(slot, patch); }
  function now() { return slot.value; }

  // 只有宿主裁决过变体（真实页面一定带 variant）才复用缓存：换档那一瞬不重发状态请求。
  // 单测直接挂载时没有 variant，缓存窗口必须为 0——否则同一个 api 桩的上一用例快照会串到下一用例。
  var fresh = typeof props.variant === "string" && props.variant ? STATUS_STALE_MS : 0;
  // 首帧即 loading，重取时保留上一份数据（不会闪回空态），卸载自动 abort。
  var statusQ = Query.useQuery(React, api, { action: "vault.status", args: {}, staleTime: fresh }, {});
  var status = statusQ.data;
  var error = statusQ.error;
  // 动作成功后重取一次状态（服务端没有 vault.* 的 domain 事件，这里显式失效）。
  var refresh = function () { return statusQ.refetch(); };

  function run(fn) {
    set({ busy: true, msg: "" });
    return fn().then(function () {
      set({ pass: "", pass2: "", busy: false });
      refresh();
    }).catch(function (e) {
      set({ msg: C.errText(e), busy: false });
    });
  }

  // Enter 只在输入框本身生效：输入法组合期（isComposing / keyCode 229）与带修饰键的都不算，
  // 避免中文选词回车、Cmd+Enter 一类误提交。
  function enterPressed(e) {
    if (!e || e.key !== "Enter") return false;
    if (e.isComposing || e.keyCode === 229) return false;
    if (e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return false;
    return true;
  }

  // 回车与按钮共用这一条路径：同样的空值校验、busy 护栏与错误提示，不另写提交逻辑。
  function unlockNow() {
    if (now().busy) return;
    if (!now().pass) return set({ msg: "请输入口令" });
    run(function () { return C.call(api, "vault.unlock", { passphrase: now().pass }); });
  }

  function setupNow() {
    if (now().busy) return;
    if (now().pass.length < 12) return set({ msg: "口令至少 12 个字符" });
    if (now().pass !== now().pass2) return set({ msg: "两次输入不一致" });
    run(function () { return C.call(api, "vault.setup", { passphrase: now().pass }); });
  }

  return {
    props: props,
    h: h,
    React: React,
    api: api,
    lang: lang,
    C: C,
    tier: tier,
    snap: snap,
    setupBox: setupBox,
    status: status,
    error: error,
    loading: statusQ.loading,
    refresh: refresh,
    run: run,
    enterPressed: enterPressed,
    unlockNow: unlockNow,
    setupNow: setupNow,
    setBusy: function (v) { set({ busy: v }); },
    setPass: function (v) { set({ pass: v }); },
    setPass2: function (v) { set({ pass2: v }); },
    setMsg: function (v) { set({ msg: v }); },
    setShow: function (key, v) {
      var patch = {};
      patch[key] = v;
      set(patch);
    },
  };
}

module.exports = { useModel: useModel, STATUS_STALE_MS: STATUS_STALE_MS };
