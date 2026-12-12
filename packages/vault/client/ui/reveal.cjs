"use strict";
/**
 * 明文查看：凭据页、凭据集详情页、凭据集组详情页共用这一份逻辑与弹层。
 *
 * 安全边界（这里是整个插件里明文唯一可能出现的地方）：
 * 1. 明文只活在弹层打开期间的 state 里，关闭即清空；不写日志、不进 URL、不提到模块级变量。
 * 2. 停留上限 30 秒：到点自动收回明文，并在列表页留一句「明文已自动隐藏」；
 *    倒计时可见，点「继续显示」可重新计满 30 秒（不是无限续期）。
 * 3. 切到后台（visibilitychange 变 hidden）立即收回，不等倒计时。
 * 4. 复制后提示用「清空剪贴板」，点击才写空串；不在后台偷偷改剪贴板内容。
 * 5. 只看不承诺防截屏：截屏/共享屏幕由用户自己避免，弹层里只做文字提醒。
 *
 * 弹层形态：窄档走共享面板栈的 bottom（92%），宽档走 dialog；没有面板栈时退化成原来的 overlay。
 *
 * 用法：var reveal = Reveal({ api, C, React, h, stage, narrow, onError, onNotice, onLocked });
 *  - reveal.show(row)：row 至少带 { id, name }
 *  - reveal.busy：正在取明文
 *  - reveal.view：渲染解锁弹层（放在视图根部即可；面板模式下通常为 null）
 */
var Dialog = require("./dialog.cjs").Dialog;
var AskPassphrase = require("./ask-passphrase.cjs");
var N = require("./notice.cjs");

/** 明文停留上限（秒）与倒计时步长。 */
var AUTO_HIDE_SECONDS = 30;
var TICK_MS = 1000;
/** 面板层的固定 id：同一时刻只允许一层明文面板，解锁后也能精确地关掉它。 */
var REVEAL_ID = "vault-reveal";

/** 服务端拒绝（锁定）时的原文，用来决定要不要顺手弹解锁框。 */
function isLockedText(text) {
  return /保险箱已锁定|请先解锁/.test(String(text || ""));
}

module.exports = function useReveal(ctx) {
  var React = ctx.React;
  var h = ctx.h;
  var api = ctx.api;
  var C = ctx.C;
  var onError = ctx.onError || function () {};
  var onNotice = ctx.onNotice || function () {};
  var onLocked = ctx.onLocked || null;
  var stage = ctx.stage || null;

  var revealS = React.useState(null); // { id, name, secret, copied }
  var unlockS = React.useState(null); // { value, busy, error, show }
  var pendingS = React.useState(null); // { id, name, retried } 解锁后要重试的那一条
  var noteS = React.useState(""); // 复制结果 / 无剪贴板时的回退提示
  var busyS = React.useState(false);
  var leftS = React.useState(0); // 倒计时剩余秒数

  // 面板的 render 闭包在 push 那一刻定型，之后不会随视图重渲染更新；
  // 所以明文、剩余秒数、提示都镜像到 ref，面板只读 ref。
  var openRef = React.useRef(null);
  var leftRef = React.useRef(0);
  var noteRef = React.useRef("");
  var timers = React.useRef({ auto: null, tick: null });
  var triggerRef = React.useRef(null);

  leftRef.current = leftS[0];
  noteRef.current = noteS[0];

  /** 剪贴板 API：拿不到就返回 null，调用方给手动复制的回退文案。 */
  function clipApi() {
    if (typeof navigator === "undefined" || !navigator.clipboard) return null;
    var clip = navigator.clipboard;
    return typeof clip.writeText === "function" ? clip : null;
  }

  function setNote(text) {
    noteRef.current = text;
    noteS[1](text);
  }

  function clearTimers() {
    if (timers.current.auto) {
      clearTimeout(timers.current.auto);
      timers.current.auto = null;
    }
    if (timers.current.tick) {
      clearInterval(timers.current.tick);
      timers.current.tick = null;
    }
  }

  /** 重新计满 30 秒：打开明文与点「继续显示」走同一段。 */
  function arm() {
    clearTimers();
    leftRef.current = AUTO_HIDE_SECONDS;
    leftS[1](AUTO_HIDE_SECONDS);
    timers.current.tick = setInterval(function () {
      leftRef.current = Math.max(0, leftRef.current - 1);
      leftS[1](leftRef.current);
    }, TICK_MS);
    timers.current.auto = setTimeout(function () {
      hide("auto");
    }, AUTO_HIDE_SECONDS * TICK_MS);
  }

  /** 复制后关闭弹层时顺手清空剪贴板（尽力而为，失败不打扰用户）。 */
  function clearClipboardQuiet() {
    var clip = clipApi();
    if (!clip) return;
    try {
      Promise.resolve(clip.writeText("")).catch(function () {});
    } catch (e) {
      // 剪贴板拒绝时不影响关闭流程。
    }
  }

  /**
   * 收回明文。reason：user（点关闭）/ auto（30 秒到点）/ background（切后台）/ lock（保险箱锁定）。
   * 计时器、明文、复制标记全部在这里清，其他入口一律调用它。
   */
  function hide(reason) {
    var cur = openRef.current;
    clearTimers();
    openRef.current = null;
    revealS[1](null);
    leftS[1](0);
    noteS[1]("");
    noteRef.current = "";
    if (stage) stage.close(REVEAL_ID);
    if (cur && cur.copied) clearClipboardQuiet();
    if (reason === "auto") onNotice("明文已自动隐藏。");
    else if (reason === "background") onNotice("切换到后台，明文已收回。");
    // 关闭后把焦点还给点开它的那个按钮（没有 document 时跳过）。
    var trigger = triggerRef.current;
    triggerRef.current = null;
    if (reason !== "lock" && trigger && typeof trigger.focus === "function") {
      try {
        trigger.focus();
      } catch (e) {
        // 触发元素已经卸载，忽略。
      }
    }
  }

  function closeReveal() {
    hide("user");
  }

  function extend() {
    if (!openRef.current) return;
    setNote("");
    arm();
  }

  function copy() {
    var cur = openRef.current;
    if (!cur) return;
    var clip = clipApi();
    if (!clip) {
      setNote("当前环境没有剪贴板权限，请手动选中复制。");
      return;
    }
    Promise.resolve(clip.writeText(cur.secret)).then(function () {
      if (!openRef.current) return; // 复制途中弹层已关闭，不再更新
      openRef.current = Object.assign({}, openRef.current, { copied: true });
      revealS[1](openRef.current);
      setNote("已复制，用完请点「清空剪贴板」。");
    }, function () {
      setNote("复制失败，请手动选中复制。");
    });
  }

  function clearClipboard() {
    var clip = clipApi();
    if (!clip) {
      setNote("当前环境没有剪贴板权限，无法清空。");
      return;
    }
    Promise.resolve(clip.writeText("")).then(function () {
      if (openRef.current) {
        openRef.current = Object.assign({}, openRef.current, { copied: false });
        revealS[1](openRef.current);
      }
      setNote("剪贴板已清空。");
    }, function () {
      setNote("清空失败，请复制一段无关文本覆盖。");
    });
  }

  function renderBar() {
    return h("div", { className: "wbv-reveal-bar" },
      h("span", { className: "wbv-reveal-count", role: "status", "aria-live": "polite" },
        "明文将在 " + leftRef.current + " 秒后自动隐藏"),
      h(C.Btn, { h: h, kind: "ghost", onClick: extend }, "继续显示"));
  }

  function renderBody() {
    var cur = openRef.current;
    if (!cur) return null;
    return h("div", { className: "wbv-reveal" },
      renderBar(),
      h("div", { className: "wbv-secret", tabIndex: 0, "aria-label": "凭据明文" }, cur.secret),
      h(N.Notice, {
        h: h,
        kind: "warn",
        text: "明文显示在屏幕上时，避免截屏或共享屏幕；关闭弹层即清空。",
      }),
      h("p", { className: "wbv-reveal-note", role: "status" }, noteRef.current || "明文不会写入日志，也不会进 URL。"));
  }

  function renderFoot() {
    if (!openRef.current) return null;
    return h("div", { className: "wbv-modal-foot" },
      h(C.Btn, { h: h, onClick: copy }, "复制"),
      h(C.Btn, { h: h, onClick: clearClipboard }, "清空剪贴板"),
      h("span", { className: "wbv-grow" }),
      h(C.Btn, { h: h, kind: "primary", onClick: closeReveal }, "关闭"));
  }

  /** 把明文压进共享面板栈（窄档 bottom 92%，宽档 dialog）。 */
  function openPanel() {
    stage.open({
      id: REVEAL_ID,
      kind: ctx.narrow ? "bottom" : "dialog",
      title: "凭据明文 · " + (openRef.current ? openRef.current.name : ""),
      dismissible: true,
      maskLabel: "关闭明文",
      render: renderBody,
      footer: renderFoot,
    });
  }

  function show(row, retried) {
    if (!row) return;
    busyS[1](true);
    noteS[1]("");
    noteRef.current = "";
    triggerRef.current = typeof document !== "undefined" ? document.activeElement : null;
    C.call(api, "vault.secretReveal", { id: row.id }).then(function (r) {
      busyS[1](false);
      openRef.current = { id: row.id, name: row.name, secret: (r && r.secret) || "", copied: false };
      revealS[1](openRef.current);
      arm();
      if (stage) openPanel();
    }).catch(function (e) {
      busyS[1](false);
      var text = C.errText(e);
      // 会话超时被锁：有面板栈时交给锁层（它固定在栈顶，弹层压不过去）；
      // 没有面板栈的旧路径仍给一次解锁重试，避免直接失败。
      if (isLockedText(text)) {
        if (onLocked) {
          onLocked(text);
          onNotice("保险箱已锁定，请先解锁。");
          return;
        }
        if (!retried) {
          pendingS[1]({ id: row.id, name: row.name, retried: true });
          unlockS[1]({ value: "", busy: false, error: "保险箱已锁定，输入主口令后会自动继续查看。", show: false });
          return;
        }
      }
      onError(text);
    });
  }

  function cancelUnlock() {
    if (unlockS[0] && unlockS[0].busy) return;
    unlockS[1](null);
    pendingS[1](null);
  }

  function confirmUnlock() {
    var u = unlockS[0];
    if (!u || !u.value) return;
    unlockS[1](Object.assign({}, u, { busy: true, error: "" }));
    C.call(api, "vault.unlock", { passphrase: u.value }).then(function () {
      var p = pendingS[0];
      unlockS[1](null);
      pendingS[1](null);
      if (p) show(p, true);
    }).catch(function (e) {
      unlockS[1](Object.assign({}, u, { busy: false, error: C.errText(e) }));
    });
  }

  // 切到后台立刻收回明文：微信/系统切走时用户看不到屏幕，明文不该继续留在 DOM 里。
  React.useEffect(function () {
    if (typeof document === "undefined" || !document.addEventListener) return undefined;
    function onVisibility() {
      if (document.hidden && openRef.current) hide("background");
    }
    document.addEventListener("visibilitychange", onVisibility);
    return function () {
      document.removeEventListener("visibilitychange", onVisibility);
      clearTimers();
    };
  }, []);

  // 没有面板栈（单测/旧调用方）时的兜底弹层；面板模式下明文只在面板里。
  var overlay = null;
  if (!stage && revealS[0]) {
    overlay = h(Dialog, {
      h: h,
      React: React,
      title: "凭据明文 · " + revealS[0].name,
      titleId: "wbv-reveal-title",
      onClose: closeReveal,
    }, h("div", { className: "wbv-modal-body" }, renderBody()), renderFoot());
  }

  var view = h("div", { className: "wbv-reveal-host" },
    unlockS[0] ? h(AskPassphrase, {
      h: h,
      React: React,
      C: C,
      title: "解锁保险箱",
      hint: "解锁状态只保存在当前进程内存，空闲超时会自动锁定。",
      label: "主口令",
      value: unlockS[0].value,
      busy: unlockS[0].busy,
      error: unlockS[0].error,
      show: unlockS[0].show,
      onChange: function (v) { unlockS[1](Object.assign({}, unlockS[0], { value: v })); },
      onToggle: function () { unlockS[1](Object.assign({}, unlockS[0], { show: !unlockS[0].show })); },
      onCancel: cancelUnlock,
      onConfirm: confirmUnlock,
    }) : null,
    overlay);

  return {
    show: show,
    close: closeReveal,
    busy: busyS[0],
    view: view,
    /** 明文是否正在屏幕上（视图切屏/锁定时用来判断要不要先收回）。 */
    isOpen: function () { return !!openRef.current; },
    secondsLeft: function () { return leftRef.current; },
  };
};

module.exports.AUTO_HIDE_SECONDS = AUTO_HIDE_SECONDS;
module.exports.REVEAL_ID = REVEAL_ID;
