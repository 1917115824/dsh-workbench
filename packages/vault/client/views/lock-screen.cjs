"use strict";
/**
 * 锁定态独立形态：保险箱未解锁时整屏就是这一屏，不继承任何列表壳。
 *
 * 为什么不把它塞进列表页：窄屏一屏只能做一件事。旧版在列表壳里内联锁层，结果是
 * 「读不到的列表骨架 + 口令框 + 解锁按钮」三样挤在同一屏，用户不知道先点哪里。
 * 现在四个视图共用这一份：居中锁形 + 主口令 + 常驻安全说明；解锁成功后由调用方
 * （各视图的壳）决定回到哪一屏——状态（选中项、表单、滚动位置）都在壳之上，
 * 所以解锁后回到上一次的列表位置，不需要额外记忆。
 *
 * 生物验证入口：只有宿主提供 `__WB_HOST__.biometricUnlock` 时才渲染。本机没有
 * 系统钥匙串能力时整行不出现，也不放一个永远失败的禁用按钮——那是假入口。
 */
var SecretField = require("../../../lib/secret-field.cjs");
var C = require("../ui/common.cjs");
var GLYPHS = require("../ui/icons.cjs").ICONS;

/** 宿主是否提供生物解锁：能力探测只读，不缓存（宿主可能后注入）。 */
function biometricAvailable() {
  if (typeof window === "undefined") return false;
  var host = window.__WB_HOST__;
  return !!(host && typeof host.biometricUnlock === "function");
}

module.exports = function LockScreen(props) {
  var h = props.h;
  var React = props.React;
  var api = props.api;
  var title = props.title || "保险箱已锁定";
  var hint = props.hint || "主口令只在本机校验；解锁状态存在当前进程内存，空闲超时会自动锁定。";
  var valueS = React.useState("");
  var showS = React.useState(false);
  var busyS = React.useState(false);
  var errS = React.useState("");
  var bioS = React.useState(false);

  function submit() {
    var value = String(valueS[0] || "");
    if (busyS[0]) return;
    if (!value) { errS[1]("请输入主口令"); return; }
    busyS[1](true);
    errS[1]("");
    C.call(api, "vault.unlock", { passphrase: value }).then(function () {
      busyS[1](false);
      valueS[1]("");
      if (typeof props.onUnlocked === "function") props.onUnlocked();
    }).catch(function (e) {
      busyS[1](false);
      errS[1](C.errText(e));
    });
  }

  function biometric() {
    if (bioS[0]) return;
    bioS[1](true);
    errS[1]("");
    // 宿主能力自己负责取凭据；插件侧只接受「已解锁」这一个结果，失败一律回落到主口令。
    var host = typeof window === "undefined" ? null : window.__WB_HOST__;
    Promise.resolve(host && host.biometricUnlock()).then(function (ok) {
      bioS[1](false);
      if (ok === false) { errS[1]("系统验证未通过，请用主口令解锁"); return; }
      if (typeof props.onUnlocked === "function") props.onUnlocked();
    }).catch(function (e) {
      bioS[1](false);
      errS[1](C.errText(e));
    });
  }

  var bio = biometricAvailable();
  return h("div", { className: "wbv wbv-lock-screen" + (props.className ? " " + props.className : "") },
    h("div", { className: "wbv-lock-shape", "aria-hidden": "true" },
      h(GLYPHS.lock, { size: 28, strokeWidth: 1.4, "aria-hidden": "true", className: "wbv-svg" })),
    h("h2", { className: "wbv-lock-title" }, title),
    h("p", { className: "wbv-lock-hint" }, hint),
    h("form", {
      className: "wbv-gate-form",
      onSubmit: function (e) { e.preventDefault(); submit(); },
    },
    h(C.Field, { h: h, label: "主口令" },
      h(SecretField, {
        h: h,
        value: valueS[0],
        show: showS[0],
        onToggle: function () { showS[1](!showS[0]); },
        onChange: function (v) { valueS[1](v); },
        autoFocus: true,
        autoComplete: "current-password",
        placeholder: "输入主口令",
        disabled: busyS[0],
        onKeyDown: function (e) { if (e.key === "Enter") { e.preventDefault(); submit(); } },
      })),
    errS[0] ? h(C.Notice, { h: h, kind: "error", text: errS[0] }) : null,
    h("div", { className: "wbv-gate-foot" },
      h(C.Btn, { h: h, kind: "primary", type: "submit", disabled: busyS[0] },
        busyS[0] ? "解锁中…" : "解锁")),
    bio ? h("div", { className: "wbv-lock-bio" },
      h(C.Btn, { h: h, kind: "ghost", onClick: biometric, disabled: bioS[0] || busyS[0] },
        bioS[0] ? "等待系统验证…" : "用面容 / 指纹解锁")) : null),
    h("p", { className: "wbv-lock-foot" }, "明文取用永远需要这一次解锁；解锁后 30 秒不操作会自动收回明文。"));
};

module.exports.biometricAvailable = biometricAvailable;
