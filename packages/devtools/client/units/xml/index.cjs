"use strict";
var DS = require("../../../../lib/dropdown-select.cjs");
/**
 * XML 格式化单元：左边原文、右边结果。
 * 「格式化」按缩进重排并保留 XML 声明与注释，「压缩」去掉标签之间的空白，便于塞进配置或日志。
 */
var React = require("react");
var xml = require("./xml.cjs");
var C = require("../../ui/common.cjs");
var i18n = require("../../ui/i18n.cjs");
var session = require("../../ui/session.cjs");
var ui = require("../../ui/icons.cjs");
var copyText = require("../../../../lib/clipboard.cjs").copyText;

var INDENTS = ["2", "4", "tab"];

module.exports = function XmlUnit(props) {
  var h = props.h || React.createElement;
  var lang = props.lang === "en" ? "en" : "zh";
  var T = i18n.pick(lang);
  var stacked = !!props.stacked;
  var Icon = ui.Icon;

  var [text, setText] = session.useStored(React, "xml.text", "");
  var [mode, setMode] = session.useStored(React, "xml.mode", "format");
  var [indent, setIndent] = session.useStored(React, "xml.indent", "2");
  var [copied, setCopied] = React.useState("");

  var result = React.useMemo(
    function () {
      if (!text.trim()) return { ok: true, text: "" };
      return xml.format(text, {
        indent: indent === "tab" ? "\t" : Number(indent),
        minify: mode === "minify",
      });
    },
    [text, mode, indent],
  );

  var output = result.ok ? result.text : "";
  var errorText = result.ok
    ? ""
    : result.error.message +
      (result.error.line
        ? "（" + T.errAt.replace("%s", result.error.line).replace("%s", result.error.column) + "）"
        : "");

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
    { className: "wbdt-xml" },
    h(
      "div",
      { className: "wbdt-toolbar" },
      h(
        "div",
        { className: "wbdt-seg-group", role: "group", "aria-label": T.xmlMode },
        [
          { id: "format", label: T.xmlFormat },
          { id: "minify", label: T.xmlMinify },
        ].map(function (item) {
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
            item.label,
          );
        }),
      ),
      h(
        "label",
        { className: "wbdt-inline-field", title: T.indent },
        h("span", null, T.indent),
        h(
          DS.Select,
          {
            className: "wbdt-select",
            value: indent,
            "aria-label": T.indent,
            onChange: function (event) {
              setIndent(event.target.value);
            },
          },
          INDENTS.map(function (value) {
            return h(
              "option",
              { key: value, value: value },
              value === "tab" ? T.indentTab : value + T.indentSpaces,
            );
          }),
        ),
      ),
      h("div", { className: "wbdt-toolbar-grow" }),
      h(
        C.Btn,
        {
          h: h,
          kind: "ghost",
          onClick: function () {
            setText("");
          },
          disabled: !text,
          title: T.clear,
        },
        h(Icon, { name: "eraser", size: 13 }),
        T.clear,
      ),
      copied ? h("span", { className: "wbdt-status-copied" }, copied) : null,
    ),
    result.ok ? null : h(C.Notice, { h: h, kind: "error", text: T.xmlBad + errorText }),
    h(
      "div",
      { className: "wbdt-enc-grid" + (stacked ? " is-stacked" : "") },
      h(
        "section",
        { className: "wbdt-enc-panel" },
        h("header", { className: "wbdt-enc-head" }, h("span", null, T.xmlInput)),
        h("textarea", {
          className: "wbdt-textarea",
          value: text,
          placeholder: T.xmlPlaceholder,
          spellCheck: false,
          "aria-label": T.xmlInput,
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
          h("span", null, T.xmlOutput),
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
          placeholder: T.xmlEmpty,
          spellCheck: false,
          "aria-label": T.xmlOutput,
        }),
      ),
    ),
  );
};
