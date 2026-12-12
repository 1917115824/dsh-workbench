"use strict";
/**
 * 编码转换单元：左边原文、右边结果，切换规则或方向即时重算。
 * 双向可逆是这里的设计前提——编码结果可以直接贴回左侧做解码验证。
 */
var React = require("react");
var codec = require("./codec.cjs");
var C = require("../../ui/common.cjs");
var i18n = require("../../ui/i18n.cjs");
var session = require("../../ui/session.cjs");
var ui = require("../../ui/icons.cjs");
var copyText = require("../../../../lib/clipboard.cjs").copyText;

var CODECS = ["url", "base64", "base64url", "hex", "html"];

module.exports = function EncodingUnit(props) {
  var h = props.h || React.createElement;
  var lang = props.lang === "en" ? "en" : "zh";
  var T = i18n.pick(lang);
  var stacked = !!props.stacked;
  var Icon = ui.Icon;

  var [codecId, setCodecId] = session.useStored(React, "encoding.codecId", "url");
  var [direction, setDirection] = session.useStored(React, "encoding.direction", "encode");
  var [text, setText] = session.useStored(React, "encoding.text", "");
  var [copied, setCopied] = React.useState("");

  var labelOf = {
    url: T.encUrl,
    base64: T.encBase64,
    base64url: T.encBase64Url,
    hex: T.encHex,
    html: T.encHtml,
  };

  var result = React.useMemo(
    function () {
      if (!text) return { ok: true, text: "" };
      return codec.convert(codecId, direction, text);
    },
    [codecId, direction, text],
  );

  var output = result.ok ? result.text : "";

  function copyResult() {
    if (!output) return;
    copyText(output).then(function (ok) {
      setCopied(ok ? T.copied : T.copyFail);
      setTimeout(function () {
        setCopied("");
      }, 1600);
    });
  }

  return h(
    "div",
    { className: "wbdt-enc" },
    h(
      "div",
      { className: "wbdt-toolbar" },
      h(
        "div",
        { className: "wbdt-seg-group", role: "group", "aria-label": T.unitEnc },
        CODECS.map(function (id) {
          return h(
            "button",
            {
              key: id,
              type: "button",
              className: "wbdt-seg" + (codecId === id ? " is-on" : ""),
              "aria-pressed": codecId === id,
              onClick: function () {
                setCodecId(id);
              },
            },
            labelOf[id],
          );
        }),
      ),
      h(
        "div",
        { className: "wbdt-seg-group", role: "group", "aria-label": T.encEncode },
        [
          { id: "encode", label: T.encEncode },
          { id: "decode", label: T.encDecode },
        ].map(function (item) {
          return h(
            "button",
            {
              key: item.id,
              type: "button",
              className: "wbdt-seg" + (direction === item.id ? " is-on" : ""),
              "aria-pressed": direction === item.id,
              onClick: function () {
                setDirection(item.id);
              },
            },
            item.label,
          );
        }),
      ),
      h("div", { className: "wbdt-toolbar-grow" }),
      h(C.Btn, { h: h, kind: "ghost", onClick: function () { setText(""); }, disabled: !text, title: T.clear }, T.clear),
      copied ? h("span", { className: "wbdt-status-copied" }, copied) : null,
    ),
    result.ok
      ? null
      : h(C.Notice, { h: h, kind: "error", text: T.encBad + (result.error ? "（" + result.error + "）" : "") }),
    h(
      "div",
      { className: "wbdt-enc-grid" + (stacked ? " is-stacked" : "") },
      h(
        "section",
        { className: "wbdt-enc-panel" },
        h("header", { className: "wbdt-enc-head" }, h("span", null, T.encInput)),
        h("textarea", {
          className: "wbdt-textarea",
          value: text,
          placeholder: T.encPlaceholder,
          spellCheck: false,
          "aria-label": T.encInput,
          onChange: function (event) {
            setText(event.target.value);
          },
        }),
      ),
      h(
        "section",
        { className: "wbdt-enc-panel" },
        h(
          "header",
          { className: "wbdt-enc-head" },
          h("span", null, T.encOutput),
          h(
            C.Btn,
            { h: h, kind: "ghost", onClick: copyResult, disabled: !output, title: T.copy },
            h(Icon, { name: "copy", size: 13 }),
            T.copy,
          ),
        ),
        h("textarea", {
          className: "wbdt-textarea",
          value: output,
          readOnly: true,
          placeholder: T.encEmpty,
          spellCheck: false,
          "aria-label": T.encOutput,
        }),
      ),
    ),
  );
};
