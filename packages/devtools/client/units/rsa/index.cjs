"use strict";
var DS = require("../../../../lib/dropdown-select.cjs");
/**
 * RSA 密钥对生成单元：选位数 → 生成 → 复制公钥/私钥 PEM。
 * 生成在浏览器本地完成，密钥不会离开页面；不做加解密（与原站一致）。
 */
var React = require("react");
var keys = require("./keys.cjs");
var i18n = require("../../ui/i18n.cjs");
var session = require("../../ui/session.cjs");
var C = require("../../ui/common.cjs");
var ui = require("../../ui/icons.cjs");
var copyText = require("../../../../lib/clipboard.cjs").copyText;

var SIZES = [1024, 2048, 3072, 4096];

module.exports = function Rsa(props) {
  var h = props.h || React.createElement;
  var T = i18n.pick(props.lang === "en" ? "en" : "zh");
  var stacked = !!props.stacked;
  var Icon = ui.Icon;

  var bitsState = session.useStored(React, "rsa.bitsState", 2048);
  var bits = bitsState[0];
  var setBits = bitsState[1];

  var keyState = session.useStored(React, "rsa.keyState", null);
  var pair = keyState[0];
  var setPair = keyState[1];

  var busyState = React.useState(false);
  var busy = busyState[0];
  var setBusy = busyState[1];

  var errorState = React.useState("");
  var error = errorState[0];
  var setError = errorState[1];

  var copiedState = React.useState("");
  var copied = copiedState[0];
  var setCopied = copiedState[1];

  function report(status) {
    if (typeof props.onStatus === "function") props.onStatus(status);
  }

  function run() {
    setBusy(true);
    setError("");
    report({ state: "running" });
    keys
      .generate(bits)
      .then(function (result) {
        setPair(result);
        setBusy(false);
        report(null);
      })
      .catch(function () {
        setBusy(false);
        setError(T.rsaFail);
        report({ state: "error", title: T.rsaFail, description: T.rsaFail });
      });
  }

  function copy(label, text) {
    copyText(text).then(function (ok) {
      setCopied(label + ":" + (ok ? T.copied : T.copyFail));
      setTimeout(function () {
        setCopied("");
      }, 1600);
    });
  }

  function panel(title, value, name) {
    return h(
      "section",
      { className: "wbdt-enc-panel" },
      h(
        "header",
        { className: "wbdt-enc-head" },
        h("span", null, title),
        h(
          "button",
          {
            type: "button",
            className: "wbdt-hash-copy",
            title: T.copy,
            "aria-label": T.copy + " " + title,
            disabled: !value,
            onClick: function () {
              copy(name, value);
            },
          },
          h(Icon, { name: "copy", size: 13 }),
        ),
      ),
      h("textarea", {
        className: "wbdt-textarea",
        value: value,
        readOnly: true,
        spellCheck: false,
        placeholder: T.rsaEmpty,
        "aria-label": title,
      }),
    );
  }

  session.setRunner("rsa", run, T.rsaGenerate);

  return h(
    "div",
    { className: "wbdt-rsa" },
    h(
      "div",
      { className: "wbdt-toolbar" },
      h(
        "label",
        { className: "wbdt-inline-field" },
        T.rsaBits,
        h(
          DS.Select,
          {
            className: "wbdt-select",
            value: bits,
            onChange: function (event) {
              setBits(Number(event.target.value));
            },
          },
          SIZES.map(function (size) {
            return h("option", { key: size, value: size }, size);
          }),
        ),
      ),
      props.bar
        ? null
        : h(C.Btn, { h: h, kind: "primary", disabled: busy, onClick: run, title: T.rsaGenerate }, busy ? T.rsaBusy : T.rsaGenerate),
      h("div", { className: "wbdt-toolbar-grow" }),
      pair ? h("span", { className: "wbdt-status-hint" }, T.rsaDone.replace("%s", pair.ms)) : null,
      copied ? h("span", { className: "wbdt-status-copied" }, copied.slice(copied.indexOf(":") + 1)) : null,
    ),
    error ? h(C.Notice, { h: h, kind: "error", text: error }) : null,
    h(
      "div",
      { className: "wbdt-rsa-grid" + (stacked ? " is-stacked" : "") },
      panel(T.rsaPublic, pair ? pair.publicKey : "", "public"),
      panel(T.rsaPrivate, pair ? pair.privateKey : "", "private"),
    ),
    h("div", { className: "wbdt-hash-note" }, T.rsaNote),
  );
};
