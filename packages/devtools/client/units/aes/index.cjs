"use strict";
/**
 * AES / DES 加解密单元：CryptoJS 口径（OpenSSL 带盐格式），
 * 口令经 EVP_BytesToKey(MD5) 派生 key/iv，密文为 Base64("Salted__" + salt + body)。
 *
 * 计算是异步的（AES 走 WebCrypto），输入变化时做防抖，并丢弃过期请求的结果。
 */
var React = require("react");
var api = require("./openssl.cjs");
var i18n = require("../../ui/i18n.cjs");
var session = require("../../ui/session.cjs");
var C = require("../../ui/common.cjs");
var ui = require("../../ui/icons.cjs");
var copyText = require("../../../../lib/clipboard.cjs").copyText;

var MODES = [
  { id: "encrypt", labelKey: "aesEncrypt" },
  { id: "decrypt", labelKey: "aesDecrypt" },
];

module.exports = function Aes(props) {
  var h = props.h || React.createElement;
  var T = i18n.pick(props.lang === "en" ? "en" : "zh");
  var stacked = !!props.stacked;
  var Icon = ui.Icon;

  var algoState = session.useStored(React, "aes.algoState", "aes-256-cbc");
  var algoId = algoState[0];
  var setAlgo = algoState[1];

  var modeState = session.useStored(React, "aes.modeState", "encrypt");
  var mode = modeState[0];
  var setMode = modeState[1];

  var pwState = session.useStored(React, "aes.pwState", "");
  var password = pwState[0];
  var setPassword = pwState[1];

  var inputState = session.useStored(React, "aes.inputState", "");
  var input = inputState[0];
  var setInput = inputState[1];

  var outState = session.useStored(React, "aes.outState", "");
  var output = outState[0];
  var setOutput = outState[1];

  var busyState = React.useState(false);
  var busy = busyState[0];
  var setBusy = busyState[1];

  var errorState = React.useState("");
  var error = errorState[0];
  var setError = errorState[1];

  var copiedState = React.useState("");
  var copied = copiedState[0];
  var setCopied = copiedState[1];

  React.useEffect(
    function () {
      var cancelled = false;
      if (!input || !password) {
        setOutput("");
        setError("");
        return function () {
          cancelled = true;
        };
      }
      setBusy(true);
      if (typeof props.onStatus === "function") props.onStatus({ state: "running" });
      var timer = setTimeout(function () {
        var pending = mode === "encrypt" ? api.encrypt(algoId, password, input) : api.decrypt(algoId, password, input);
        pending.then(function (result) {
          if (cancelled) return;
          setBusy(false);
          if (result.ok) {
            setOutput(result.text);
            setError("");
            if (typeof props.onStatus === "function") props.onStatus(null);
          } else {
            setOutput("");
            setError(result.error === "empty-cipher" || result.error === "bad-padding" || result.error === "OperationError" ? T.aesBad : T.aesBad);
            if (typeof props.onStatus === "function") props.onStatus({ state: "error", title: T.aesBad, description: T.aesNote });
          }
        });
      }, 250);
      return function () {
        cancelled = true;
        clearTimeout(timer);
        setBusy(false);
      };
    },
    [algoId, mode, password, input],
  );

  function copyOutput() {
    if (!output) return;
    copyText(output).then(function (ok) {
      setCopied(ok ? T.copied : T.copyFail);
      setTimeout(function () {
        setCopied("");
      }, 1600);
    });
  }

  var algoSegs = api.ALGOS.map(function (algo) {
    return h(
      "button",
      {
        key: algo.id,
        type: "button",
        className: "wbdt-seg" + (algoId === algo.id ? " is-on" : ""),
        "aria-pressed": algoId === algo.id,
        onClick: function () {
          setAlgo(algo.id);
        },
      },
      algo.label,
    );
  });

  var modeSegs = MODES.map(function (item) {
    return h(
      "button",
      {
        key: item.id,
        type: "button",
        className: "wbdt-seg" + (mode === item.id ? " is-on" : ""),
        "aria-pressed": mode === item.id,
        onClick: function () {
          setMode(item.id);
        },
      },
      T[item.labelKey],
    );
  });

  return h(
    "div",
    { className: "wbdt-enc wbdt-aes" },
    h(
      "div",
      { className: "wbdt-toolbar" },
      h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.unitAes }, algoSegs),
      h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.aesMode }, modeSegs),
      h("div", { className: "wbdt-toolbar-grow" }),
      copied ? h("span", { className: "wbdt-status-copied" }, copied) : null,
      busy ? h("span", { className: "wbdt-status-hint" }, "…") : null,
      h(
        C.Btn,
        {
          h: h,
          kind: "ghost",
          disabled: !output,
          title: T.copy,
          onClick: copyOutput,
        },
        h(Icon, { name: "copy", size: 13 }),
      ),
      h(
        C.Btn,
        {
          h: h,
          kind: "ghost",
          disabled: !input,
          title: T.clear,
          onClick: function () {
            setInput("");
            setOutput("");
          },
        },
        T.clear,
      ),
    ),
    h(
      "div",
      { className: "wbdt-hash-key" },
      h("label", { htmlFor: "wbdt-aes-password" }, T.aesPassword),
      h("input", {
        id: "wbdt-aes-password",
        type: "password",
        value: password,
        placeholder: T.aesPasswordPlaceholder,
        spellCheck: false,
        autoComplete: "off",
        onChange: function (event) {
          setPassword(event.target.value);
        },
      }),
    ),
    error ? h(C.Notice, { h: h, kind: "error", text: error }) : null,
    h(
      "div",
      { className: "wbdt-enc-grid" + (stacked ? " is-stacked" : "") },
      h(
        "section",
        { className: "wbdt-enc-panel" },
        h("header", { className: "wbdt-enc-head" }, h("span", null, mode === "encrypt" ? T.aesInput : T.aesCipher)),
        h("textarea", {
          className: "wbdt-textarea",
          value: input,
          placeholder: mode === "encrypt" ? T.aesPlaceholder : T.aesCipherPlaceholder,
          spellCheck: false,
          "aria-label": mode === "encrypt" ? T.aesInput : T.aesCipher,
          onChange: function (event) {
            setInput(event.target.value);
          },
        }),
      ),
      h(
        "section",
        { className: "wbdt-enc-panel" },
        h("header", { className: "wbdt-enc-head" }, h("span", null, mode === "encrypt" ? T.aesCipher : T.aesResult)),
        h("textarea", {
          className: "wbdt-textarea",
          value: output,
          placeholder: T.aesEmpty,
          readOnly: true,
          spellCheck: false,
          "aria-label": mode === "encrypt" ? T.aesCipher : T.aesResult,
        }),
      ),
    ),
    h("div", { className: "wbdt-hash-note" }, T.aesNote),
  );
};
