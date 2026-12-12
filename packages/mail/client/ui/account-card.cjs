"use strict";
/** 账户卡片：一行摘要 + 编辑/测试/删除，自检结果只活在这张卡片上。 */
var probe = require("../../lib/domain/probe-error.js");

function t(lang, zh, en) {
  return lang === "en" ? en : zh;
}

function resultText(res, lang) {
  if (!res) return "";
  if (res.ok) return t(lang, "连接正常，已列出文件夹", "Connected; folders listed");
  var cls = res.errorClass || "unknown";
  var text = probe.ERROR_TEXT[cls] || probe.ERROR_TEXT.unknown;
  return (lang === "en" ? text.en : text.zh) + (res.message ? "（" + res.message + "）" : "");
}

module.exports = function AccountCard(props) {
  var h = props.h;
  var C = props.C;
  var React = props.React || require("react");
  var lang = props.lang;
  var a = props.account || {};
  var res = props.test || null;
  var busy = !!props.busy;
  var compact = !!props.compact;
  var setName = props.accountSetName || a.accountSetName || "";
  var D = require("../../../lib/disclosure.cjs").createDisclosure(React);
  var last = a.lastMessageAt ? C.fmtTime(a.lastMessageAt, lang) : t(lang, "还没有本地来信", "No local mail yet");
  var params = h("div", { className: "wbml-card-params" },
    h("div", { className: "wbml-card-meta" }, "IMAP " + (a.imapHost || "—") + ":" + a.imapPort + " · TLS " + (a.imapTls ? "开" : "关")),
    h("div", { className: "wbml-card-meta" }, "SMTP " + (a.smtpHost || "—") + ":" + a.smtpPort + " · TLS " + (a.smtpTls ? "开" : "关")),
    h("div", { className: "wbml-card-meta" }, t(lang, "最近来信：", "Last mail: ") + last));
  return h(
    "div",
    { className: "wbml-card" + (compact ? " wbml-card-compact" : "") },
    h(
      "div",
      { className: "wbml-card-main" },
      h("div", { className: "wbml-card-title" }, a.name || a.email,
        props.isDefault ? h("span", { className: "wbml-card-default" }, t(lang, "默认", "Default")) : null),
      compact ? h("div", { className: "wbml-card-meta" }, (a.email || "") + (a.username && a.username !== a.email ? " · " + a.username : "")) : null,
      h("div", { className: "wbml-card-sub" }, a.email, a.username && a.username !== a.email ? " · " + a.username : ""),
      h("div", { className: "wbml-card-meta" },
        setName
          ? t(lang, "账号集合：", "Account set: ") + setName
          : a.accountSetId
            ? t(lang, "账号集合已失效，请重选", "The account set is gone — pick another one")
            : t(lang, "未绑定账号集合", "No account set bound")),
      compact
        ? h(D.Disclosure, { className: "wbml-card-disc", title: t(lang, "连接参数", "Connection"), meta: t(lang, "IMAP / SMTP", "IMAP / SMTP") }, params)
        : h("div", null,
            h("div", { className: "wbml-card-meta" }, (a.imapHost || "—") + ":" + a.imapPort + " · " + (a.smtpHost || "—") + ":" + a.smtpPort),
            h("div", { className: "wbml-card-meta" }, t(lang, "最近来信：", "Last mail: ") + last)),
    ),
    h(
      "div",
      { className: "wbml-card-actions" },
      h(C.Btn, { h: h, onClick: props.onEdit, disabled: busy }, t(lang, "编辑", "Edit")),
      h(C.Btn, { h: h, onClick: props.onTest, disabled: busy }, busy ? t(lang, "测试中…", "Testing…") : t(lang, "测试", "Test")),
      h(C.Btn, { h: h, kind: "danger", onClick: props.onDelete, disabled: busy }, t(lang, "删除", "Delete")),
    ),
    res
      ? h(
          "div",
          { className: "wbml-card-result " + (res.ok ? "ok" : "fail"), role: "status" },
          h(C.Pill, { h: h, kind: res.ok ? "ok" : "error" }, res.ok ? t(lang, "通过", "OK") : t(lang, "失败", "Failed")),
          h("span", null, resultText(res, lang)),
        )
      : null,
  );
};
