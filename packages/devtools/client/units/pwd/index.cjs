"use strict";
/**
 * 密码生成器单元：长度 + 字符集开关，实时给出熵与强度；结果可一键复制。
 */
var React = require("react");
var gen = require("./gen.cjs");
var i18n = require("../../ui/i18n.cjs");
var session = require("../../ui/session.cjs");
var C = require("../../ui/common.cjs");
var ui = require("../../ui/icons.cjs");
var copyText = require("../../../../lib/clipboard.cjs").copyText;

var OPTIONS = [
  { key: "lower", labelKey: "pwdLower" },
  { key: "upper", labelKey: "pwdUpper" },
  { key: "digits", labelKey: "pwdDigits" },
  { key: "symbols", labelKey: "pwdSymbols" },
];

module.exports = function Pwd(props) {
  var h = props.h || React.createElement;
  var T = i18n.pick(props.lang === "en" ? "en" : "zh");
  var Icon = ui.Icon;

  var lengthState = session.useStored(React, "pwd.lengthState", 16);
  var length = lengthState[0];
  var setLength = lengthState[1];

  var optsState = session.useStored(React, "pwd.optsState", { lower: true, upper: true, digits: true, symbols: false });
  var opts = optsState[0];
  var setOpts = optsState[1];

  var resultState = session.useStored(React, "pwd.resultState", null);
  var result = resultState[0];
  var setResult = resultState[1];

  var copiedState = React.useState("");
  var copied = copiedState[0];
  var setCopied = copiedState[1];

  var make = React.useCallback(
    function () {
      setResult(gen.generate(length, opts));
    },
    [length, opts],
  );

  React.useEffect(
    function () {
      setResult(gen.generate(length, opts));
    },
    [length, opts],
  );

  var entropy = result && result.ok ? result.entropy : 0;
  var level = gen.strength(entropy);
  var levelText = level === "weak" ? T.pwdWeak : level === "medium" ? T.pwdMedium : T.pwdStrong;

  function copyResult() {
    if (!result || !result.ok) return;
    copyText(result.text).then(function (ok) {
      setCopied(ok ? T.copied : T.copyFail);
      setTimeout(function () {
        setCopied("");
      }, 1600);
    });
  }

  var switches = OPTIONS.map(function (item) {
    return h(
      C.Switch,
      {
        key: item.key,
        h: h,
        checked: !!opts[item.key],
        label: T[item.labelKey],
        onChange: function (next) {
          var copy = Object.assign({}, opts);
          copy[item.key] = next;
          if (!copy.lower && !copy.upper && !copy.digits && !copy.symbols) return;
          setOpts(copy);
        },
      },
    );
  });

  session.setRunner("pwd", make, T.pwdGenerate);

  return h(
    "div",
    { className: "wbdt-pwd" },
    h(
      "div",
      { className: "wbdt-toolbar" },
      h(
        "span",
        { className: "wbdt-inline-field" },
        T.pwdLength,
        h(C.NumberField, {
          h: h,
          lang: props.lang === "en" ? "en" : "zh",
          value: length,
          min: 1,
          max: 512,
          integer: true,
          ariaLabel: T.pwdLength,
          onCommit: function (next) {
            if (next) setLength(next);
          },
        }),
      ),
      h("div", { className: "wbdt-pwd-switches" }, switches),
      h("div", { className: "wbdt-toolbar-grow" }),
      // 底条模式下由壳的底条出一个「执行」，单元不再画第二个主按钮。
      props.bar
        ? null
        : h(C.Btn, { h: h, kind: "primary", onClick: make, title: T.pwdGenerate }, T.pwdGenerate),
      h(
        C.Btn,
        { h: h, kind: "ghost", disabled: !result || !result.ok, title: T.copy, onClick: copyResult },
        h(Icon, { name: "copy", size: 13 }),
      ),
      copied ? h("span", { className: "wbdt-status-copied" }, copied) : null,
    ),
    h(
      "div",
      { className: "wbdt-pwd-panel" },
      h("div", { className: "wbdt-pwd-value", "aria-live": "polite" }, result && result.ok ? result.text : T.pwdEmpty),
    ),
    h(
      "div",
      { className: "wbdt-pwd-meta" },
      h("span", { className: "wbdt-pill wbdt-pill-" + level }, levelText),
      h("span", null, T.pwdEntropy.replace("%s", entropy)),
      h("span", null, T.pwdAlphabet.replace("%s", result && result.ok ? result.alphabet : 0)),
    ),
    h("div", { className: "wbdt-hash-note" }, T.pwdNote),
  );
};
