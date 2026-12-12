"use strict";
/**
 * 保险箱首页的档位无关部件：读取中 / 读取失败 / 初始化 / 解锁 / 已解锁概况。
 *
 * 四个分支各自是一个函数，壳按自己那一档挑内容深浅（例如指纹说明在窄档折成 disclosure），
 * 不用 CSS 在窄屏把整段文案藏起来。
 */
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var C = require("../../ui/common.cjs");
var N = require("../../ui/notice.cjs");
var P = require("../../ui/page.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");
var SecretField = require("../../../../lib/secret-field.cjs");
var ResetGuide = require("../../ui/reset-guide.cjs");
var createDisclosure = require("../../../../lib/disclosure.cjs").createDisclosure;

var Lock = GLYPHS["lock"];
var Unlock = GLYPHS["lock-open"];
var ShieldPlus = GLYPHS["shield-plus"];
var Refresh = GLYPHS["refresh-cw"];

function renderHead(M, sub, actions) {
  var h = M.h;
  return h(P.PageHead, { h: h, title: null, sub: sub, actions: actions });
}

function renderLoading(M) {
  var h = M.h;
  return h("div", { className: "wbv" },
    renderHead(M, "正在读取保险箱状态…", null),
    h(C.Empty, { h: h, text: "正在读取保险箱状态…" }));
}

function renderError(M) {
  var h = M.h;
  return h("div", { className: "wbv" },
    renderHead(M, "读取状态失败，可以重试；口令与凭据不会因此丢失。", [
      h(C.Btn, { h: h, key: "retry", onClick: M.refresh }, iconLabel(h, Refresh, "重试", { short: true })),
    ]),
    h(N.Notice, { h: h, kind: "error", text: M.error }));
}

function renderSetup(M) {
  var h = M.h;
  var snap = M.snap;
  return h("div", { className: "wbv" },
    renderHead(M, "口令只用于派生密钥，不会落库；忘记口令无法恢复已保存的凭据。", [
      h(C.Pill, { h: h, kind: "warn", key: "state" }, "尚未初始化"),
    ]),
    h(N.Notice, { h: h, kind: "info", text: "主口令是保险箱唯一的钥匙：不落库、不上云，忘记后无法恢复已保存的凭据；创建后请在所有设备上使用同一个主口令。" }),
    h(P.Card, { h: h, title: "创建保险箱", icon: ShieldPlus },
      h("div", { className: "wbv-form-grid", ref: M.setupBox },
        h(C.Field, { h: h, label: "主口令（至少 12 位）", hint: "用于派生密钥，请自行妥善保存" },
          h(SecretField, {
            h: h,
            autoComplete: "new-password",
            ariaLabel: "主口令",
            value: snap.pass,
            show: snap.showMain,
            onChange: M.setPass,
            onToggle: function () { M.setShow("showMain", !snap.showMain); },
            autoFocus: true,
            onKeyDown: function (e) {
              if (!M.enterPressed(e)) return;
              e.preventDefault();
              // 第一步的 Enter 只负责跳到确认框，真正创建仍由第二步的 Enter / 按钮触发。
              var box = M.setupBox.current;
              var next = box && box.querySelector ? box.querySelector('input[aria-label="确认口令"]') : null;
              if (next && next.focus) next.focus();
            },
          })),
        h(C.Field, { h: h, label: "确认口令" },
          h(SecretField, {
            h: h,
            autoComplete: "new-password",
            ariaLabel: "确认口令",
            value: snap.pass2,
            show: snap.showConfirm,
            onChange: M.setPass2,
            onToggle: function () { M.setShow("showConfirm", !snap.showConfirm); },
            onKeyDown: function (e) {
              if (!M.enterPressed(e)) return;
              e.preventDefault();
              M.setupNow();
            },
          }))),
      h(N.Notice, { h: h, kind: "error", text: snap.msg }),
      h("div", { className: "wbv-form-actions" },
        h("span", { className: "wbv-grow" }),
        h(C.Btn, { h: h, kind: "primary", disabled: snap.busy, onClick: M.setupNow },
          iconLabel(h, ShieldPlus, snap.busy ? "初始化中…" : "创建保险箱", { short: true })))));
}

function renderLocked(M) {
  var h = M.h;
  var snap = M.snap;
  // 锁定态是独立形态：居中锁形 + 主口令 + 忘记主口令入口，不铺页头与指标。
  return h("div", { className: "wbv wbv-lock-screen" },
    h("div", { className: "wbv-lock-shape", "aria-hidden": true }, h(Unlock, { size: 28 })),
    h("h2", { className: "wbv-lock-title" }, "保险箱已锁定"),
    h("p", { className: "wbv-lock-hint" },
      "输入主口令解锁。解锁状态只保存在当前进程内存，空闲超时会自动锁定。"),
    h("div", { className: "wbv-form-grid" },
      h(C.Field, { h: h, label: "主口令" },
        h(SecretField, {
          h: h,
          autoComplete: "current-password",
          ariaLabel: "主口令",
          value: snap.pass,
          show: snap.showUnlock,
          onChange: M.setPass,
          onToggle: function () { M.setShow("showUnlock", !snap.showUnlock); },
          autoFocus: true,
          onKeyDown: function (e) {
            if (!M.enterPressed(e)) return;
            e.preventDefault();
            M.unlockNow();
          },
        }))),
    h(N.Notice, { h: h, kind: "error", text: snap.msg }),
    h("div", { className: "wbv-form-actions wbv-lock-foot" },
      h("span", { className: "wbv-grow wbv-muted" }, "连续失败 5 次会锁定 5 分钟；主口令与其它设备不一致时同样报「口令错误」。"),
      h(C.Btn, { h: h, kind: "primary", disabled: snap.busy, onClick: M.unlockNow },
        iconLabel(h, Unlock, snap.busy ? "解锁中…" : "解锁", { short: true }))),
    h(ResetGuide, { h: h, C: C, api: M.api, React: M.React, onDone: M.refresh }));
}

/**
 * 指标：宽档交给 auto-fit（一行铺满），窄档由壳显式要求 half=两列，
 * 「固定 2×2」是结构选择，写在壳里，不再用 `[data-wb-lt600]` 改列数。
 */
function renderStats(M, half) {
  var h = M.h;
  var status = M.status;
  return h("div", { className: "wbv-stats" + (half ? " wbv-stats-half" : "") },
    h(P.Stat, { h: h, icon: GLYPHS["key-round"], label: "凭据数量", value: status.secretCount || 0 }),
    h(P.Stat, { h: h, icon: GLYPHS["folder"], label: "凭据集组数量", value: status.groupCount || 0 }),
    h(P.Stat, { h: h, icon: GLYPHS["hash"], label: "主口令指纹", value: status.passphraseHint || "—", hint: "各设备显示一致即同一个主口令" }),
    h(P.Stat, { h: h, icon: GLYPHS["history"], label: "上次解锁", value: C.fmtTime(status.lastUnlockAt, M.lang) }));
}

var FINGERPRINT_SUB = "由主口令派生，用来核对各设备是否同一个口令；agent 只能看到名称和备注，查看明文必须由你在界面上操作。";

/** 指纹说明：宽档一行 Notice；folded=true 时折成 disclosure，别让说明吃掉半屏。 */
function renderFingerprint(M, folded) {
  var h = M.h;
  var hint = M.status.passphraseHint || "—";
  if (!folded) return h(N.Notice, { h: h, kind: "info", text: "主口令指纹 " + hint + "：" + FINGERPRINT_SUB });
  // 测试桩里的假 React 没有 createElement（只有 useState 等），用视图自己的 h 兜一层。
  var D = createDisclosure(M.React && M.React.createElement ? M.React : { createElement: h });
  return h(D.Disclosure, { title: "主口令指纹说明", meta: hint },
    h("div", { className: "wbv-muted" }, FINGERPRINT_SUB));
}

/** 只有「保留了旧凭据、而且当前钥匙确实解不开」时才提示；能解开就照常显示，不要多嘴。 */
function renderLegacy(M) {
  var h = M.h;
  var legacy = M.status.legacy;
  if (!legacy || legacy.unreadable !== true) return null;
  return h(N.Notice, {
    h: h,
    kind: "warn",
    text:
      "留有 " + (M.status.secretCount || 0) + " 条重建前的凭据（旧口令指纹 " +
      (legacy.passphraseHint || "—") + "），当前主口令解不开它们；它们的明文要等用当时的主口令重建时才读得出来。",
  });
}

function renderMsg(M) {
  var h = M.h;
  return h(N.Notice, { h: h, kind: "error", text: M.snap.msg });
}

module.exports = {
  renderHead: renderHead,
  renderLoading: renderLoading,
  renderError: renderError,
  renderSetup: renderSetup,
  renderLocked: renderLocked,
  renderStats: renderStats,
  renderFingerprint: renderFingerprint,
  renderLegacy: renderLegacy,
  renderMsg: renderMsg,
};
