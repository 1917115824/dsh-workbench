"use strict";
var DS = require("../../../../lib/dropdown-select.cjs");
/**
 * 格式互转单元：左侧选源格式、右侧列出所有可转换到的格式，点选即出结果。
 * 六种格式共用一套模型层（见 model.cjs），不再为每对格式单独做菜单。
 */
var React = require("react");
var model = require("./model.cjs");
var C = require("../../ui/common.cjs");
var i18n = require("../../ui/i18n.cjs");
var session = require("../../ui/session.cjs");
var ui = require("../../ui/icons.cjs");
var copyText = require("../../../../lib/clipboard.cjs").copyText;

var PRESETS = [
  { id: ",", labelKey: "txtComma" },
  { id: "\t", labelKey: "txtTab" },
  { id: "|", labelKey: "txtPipe" },
  { id: ";", labelKey: "txtSemicolon" },
  { id: "custom", labelKey: "txtCustom" },
];

/** 预设直接返回分隔符，自定义取输入框（最多 3 个字符，空则回退逗号）。 */
function delimiterOf(preset, custom) {
  if (preset !== "custom") return preset;
  return String(custom || "").slice(0, 3) || ",";
}

function reasonOf(code, T) {
  if (code === "need-array" || code === "need-objects") return T.csvNeedObjects;
  if (code === "empty-array") return T.csvEmpty;
  if (code === "no-delimiter") return T.csvNoDelimiter;
  return T.convBad + code;
}

function errorText(error, T) {
  if (!error) return "";
  var known = { "need-array": 1, "need-objects": 1, "empty-array": 1, "no-delimiter": 1 };
  if (known[error.message]) return reasonOf(error.message, T);
  var text = T.convBad + error.message;
  if (error.line) text += "（" + T.errAt.replace("%s", error.line).replace("%s", error.column || 1) + "）";
  return text;
}

module.exports = function ConvertUnit(props) {
  var h = props.h || React.createElement;
  var lang = props.lang === "en" ? "en" : "zh";
  var T = i18n.pick(lang);
  var stacked = !!props.stacked;
  var Icon = ui.Icon;

  var [source, setSource] = session.useStored(React, "convert.source", "json");
  var [target, setTarget] = session.useStored(React, "convert.target", "yaml");
  var [text, setText] = session.useStored(React, "convert.text", "");
  var [deferred, setDeferred] = session.useStored(React, "convert.deferred", "");
  var [header, setHeader] = session.useStored(React, "convert.header", true);
  var [preset, setPreset] = session.useStored(React, "convert.preset", ",");
  var [custom, setCustom] = session.useStored(React, "convert.custom", "");
  var [copied, setCopied] = React.useState("");

  React.useEffect(
    function () {
      var timer = setTimeout(function () {
        setDeferred(text);
      }, 180);
      return function () {
        clearTimeout(timer);
      };
    },
    [text],
  );

  var delimiter = delimiterOf(preset, custom);
  var result = React.useMemo(
    function () {
      if (!deferred.trim()) return { ok: true, text: "" };
      return model.convert(source, target, deferred, { delimiter: delimiter, header: header });
    },
    [source, target, deferred, delimiter, header],
  );

  var sourceFormat = model.byId(source);
  var targetFormat = model.byId(target);
  var output = result.ok ? result.text : "";
  var needsTable = sourceFormat.kind === "table" || targetFormat.kind === "table";
  var needsDelimiter = source === "txt" || target === "txt";
  var errorTextValue = result.ok ? "" : errorText(result.error, T);

  function changeSource(next) {
    setSource(next);
    if (next === target) {
      var first = model.targetsOf(next)[0];
      if (first) setTarget(first.id);
    }
  }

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
    { className: "wbdt-conv" },
    h(
      "div",
      { className: "wbdt-toolbar" },
      h(
        "label",
        { className: "wbdt-inline-field" },
        T.convSource,
        h(
          DS.Select,
          {
            className: "wbdt-select",
            value: source,
            "aria-label": T.convSource,
            onChange: function (event) {
              changeSource(event.target.value);
            },
          },
          model.FORMATS.map(function (format) {
            return h("option", { key: format.id, value: format.id }, format.label);
          }),
        ),
      ),
      needsDelimiter
        ? h(
            "label",
            { className: "wbdt-inline-field" },
            T.txtDelimiter,
            h(
              DS.Select,
              {
                className: "wbdt-select",
                value: preset,
                onChange: function (event) {
                  setPreset(event.target.value);
                },
              },
              PRESETS.map(function (item) {
                return h("option", { key: item.id, value: item.id }, T[item.labelKey]);
              }),
            ),
          )
        : null,
      needsDelimiter && preset === "custom"
        ? h("input", {
            className: "wbdt-delim-input",
            type: "text",
            value: custom,
            maxLength: 3,
            placeholder: T.txtCustomPlaceholder,
            "aria-label": T.txtCustom,
            onChange: function (event) {
              setCustom(event.target.value);
            },
          })
        : null,
      needsTable
        ? h(C.Switch, {
            h: h,
            checked: header,
            label: T.csvHeader,
            onChange: function (next) {
              setHeader(next);
            },
          })
        : null,
      h("div", { className: "wbdt-toolbar-grow" }),
      h(
        C.Btn,
        {
          h: h,
          kind: "ghost",
          disabled: !output,
          title: T.convSwap,
          onClick: function () {
            setText(output);
            setSource(target);
            setTarget(source);
          },
        },
        h(Icon, { name: "arrow-right-left", size: 13 }),
        T.convSwap,
      ),
      h(
        C.Btn,
        {
          h: h,
          kind: "ghost",
          disabled: !text,
          title: T.clear,
          onClick: function () {
            setText("");
          },
        },
        h(Icon, { name: "eraser", size: 13 }),
        T.clear,
      ),
      copied ? h("span", { className: "wbdt-status-copied" }, copied) : null,
    ),
    errorTextValue ? h(C.Notice, { h: h, kind: "error", text: errorTextValue }) : null,
    h(
      "div",
      { className: "wbdt-enc-grid" + (stacked ? " is-stacked" : "") },
      h(
        "section",
        { className: "wbdt-enc-panel" },
        h("header", { className: "wbdt-enc-head" }, h("span", null, T.convSourceText + " · " + sourceFormat.label)),
        h("textarea", {
          className: "wbdt-textarea",
          value: text,
          placeholder: placeholderOf(source, T),
          spellCheck: false,
          "aria-label": T.convSourceText,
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
          h("span", null, T.convTargets + " · " + targetFormat.label),
          h(
            C.Btn,
            { h: h, kind: "ghost", onClick: copyResult, disabled: !output, title: T.copy },
            h(Icon, { name: "copy", size: 13 }),
            T.copy,
          ),
        ),
        h(
          "div",
          { className: "wbdt-targets", role: "group", "aria-label": T.convTargets },
          model.targetsOf(source).map(function (format) {
            var active = format.id === target;
            return h(
              "button",
              {
                key: format.id,
                type: "button",
                className: "wbdt-target" + (active ? " is-on" : ""),
                "aria-pressed": active,
                onClick: function () {
                  setTarget(format.id);
                },
              },
              format.label,
            );
          }),
        ),
        h("textarea", {
          className: "wbdt-textarea",
          value: output,
          readOnly: true,
          placeholder: T.convEmpty,
          spellCheck: false,
          "aria-label": T.convOutput,
        }),
      ),
    ),
    h("div", { className: "wbdt-hash-note" }, T.convNote),
  );
};

/** 各源格式的输入占位提示。 */
function placeholderOf(formatId, T) {
  if (formatId === "yaml") return T.convYamlPlaceholder;
  if (formatId === "xml") return T.convXmlPlaceholder;
  if (formatId === "csv") return "name,age\ndemo,18";
  if (formatId === "tsv") return "name\tage\ndemo\t18";
  if (formatId === "txt") return "demo,18\nother,20";
  return T.convJsonPlaceholder;
}
