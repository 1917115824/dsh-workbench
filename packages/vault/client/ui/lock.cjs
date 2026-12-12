"use strict";
/**
 * 凭据保险箱锁定守卫：实现在 packages/addons/lib/vault-lock.cjs，
 * 这里只绑定保险箱自己的前缀、图标与默认文案，凭据 / 凭据集 / 凭据集组三页共用。
 *
 * 另外补一个 Gate（解锁表单）：锁层要固定在面板栈顶且不可关闭，宿主共享的锁卡只有文案、
 * 没有输入框；解锁入口必须就在锁层里，否则用户被锁住时无处可去。
 */
var L = require("../../../lib/vault-lock.cjs").create({
  prefix: "wbv",
  Icon: require("./icons.cjs").ICONS.lock,
  title: { zh: "保险箱已锁定", en: "Vault is locked" },
  hint: {
    zh: "请先在「保险箱」页解锁；解锁后本页会自动恢复列表与详情。",
    en: "Unlock it on the Vault page first; this page recovers automatically once unlocked.",
  },
});
var C = require("./common.cjs");
var N = require("./notice.cjs");
var SecretField = require("../../../lib/secret-field.cjs");

/**
 * 解锁表单：主口令输入 + 解锁按钮，成功后由调用方刷新守卫。
 * @param props.api      action 客户端
 * @param props.onUnlocked 解锁成功后的回调（刷新 guard）
 * @param props.error    首帧就要显示的错误（比如守卫读取失败）
 */
function Gate(props) {
  var h = props.h;
  var React = props.React;
  var api = props.api;
  var label = props.title || "保险箱已锁定";
  var hint = props.hint || "输入主口令解锁。解锁状态只保存在当前进程内存，空闲超时会自动锁定。";
  var valueS = React.useState("");
  var showS = React.useState(false);
  var busyS = React.useState(false);
  var errS = React.useState(props.error || "");

  function submit(e) {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    if (busyS[0] || !valueS[0]) return;
    busyS[1](true);
    errS[1]("");
    C.call(api, "vault.unlock", { passphrase: valueS[0] }).then(function () {
      busyS[1](false);
      // 明文只活在这张表单里：解锁成功立刻清空输入值。
      valueS[1]("");
      if (props.onUnlocked) props.onUnlocked();
    }).catch(function (err) {
      busyS[1](false);
      errS[1](C.errText(err));
    });
  }

  return h("div", { className: "wbv-gate" },
    h("div", { className: "wbv-gate-title" }, label),
    h("p", { className: "wbv-gate-hint" }, hint),
    h(N.Notice, { h: h, kind: "error", text: errS[0] }),
    h("form", {
      className: "wbv-gate-form",
      onSubmit: submit,
    },
      h(C.Field, { h: h, label: "主口令" },
        h(SecretField, {
          h: h,
          show: showS[0],
          value: valueS[0],
          autoFocus: true,
          autoComplete: "current-password",
          placeholder: "输入主口令",
          onChange: function (v) { valueS[1](v); },
          onToggle: function () { showS[1](!showS[0]); },
        })),
      h("div", { className: "wbv-gate-foot" },
        h(C.Btn, { h: h, kind: "primary", type: "submit" }, busyS[0] ? "解锁中…" : "解锁"))));
}

// POLL_MS 是这把锁的轮询间隔，测试会在加载后把它压到几十毫秒来验证「锁定会传播」。
// 注意不能只导出数字快照：调用方改的是 module.exports.POLL_MS，use() 必须现读这一份，
// 否则改的是副本、真实间隔永远停在默认值（曾导致 test:vault-lock 里锁定后页面不刷新）。
var API = {
  POLL_MS: L.POLL_MS,
  prefix: L.prefix,
  use: function (opts) { return L.use(Object.assign({ pollMs: API.POLL_MS }, opts)); },
  Panel: L.Panel,
  Gate: Gate,
  styles: L.styles,
};

module.exports = API;
