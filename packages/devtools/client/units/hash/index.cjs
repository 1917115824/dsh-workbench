"use strict";
/**
 * 哈希 / HMAC 单元：输入文本，一次算出八种摘要；HMAC 模式下再加一个文本密钥。
 *
 * 计算全部在本地完成（纯 JS 实现见同目录算法文件），输入不做任何上传；
 * 结果行可单独复制，输出编码在 Hex / Base64 / Base64url / Binary 之间切换。
 */
var React = require("react");
var digests = require("./digests.cjs");
var i18n = require("../../ui/i18n.cjs");
var session = require("../../ui/session.cjs");
var C = require("../../ui/common.cjs");
var ui = require("../../ui/icons.cjs");
var copyText = require("../../../../lib/clipboard.cjs").copyText;

var MODES = [
  { id: "hash", labelKey: "hashModeHash" },
  { id: "hmac", labelKey: "hashModeHmac" },
];

module.exports = function Hash(props) {
  var h = props.h || React.createElement;
  var T = i18n.pick(props.lang === "en" ? "en" : "zh");
  var Icon = ui.Icon;

  var modeState = session.useStored(React, "hash.modeState", "hash");
  var mode = modeState[0];
  var setMode = modeState[1];

  var textState = session.useStored(React, "hash.textState", "");
  var text = textState[0];
  var setText = textState[1];

  var keyState = session.useStored(React, "hash.keyState", "");
  var key = keyState[0];
  var setKey = keyState[1];

  var encState = session.useStored(React, "hash.encState", "hex");
  var encoding = encState[0];
  var setEncoding = encState[1];

  var rowsState = session.useStored(React, "hash.rowsState", []);
  var rows = rowsState[0];
  var setRows = rowsState[1];

  var copiedState = React.useState("");
  var copied = copiedState[0];
  var setCopied = copiedState[1];

  // 输入防抖：大段文本时不让每个键都重算八种摘要。
  React.useEffect(
    function () {
      if (!text) {
        setRows([]);
        return undefined;
      }
      var timer = setTimeout(function () {
        try {
          setRows(mode === "hmac" ? digests.hmacAll(text, key, encoding) : digests.digestAll(text, encoding));
        } catch (err) {
          setRows([]);
        }
      }, 120);
      return function () {
        clearTimeout(timer);
      };
    },
    [mode, text, key, encoding],
  );

  function copyRow(row) {
    copyText(row.text).then(function (ok) {
      setCopied(row.id + ":" + (ok ? T.copied : T.copyFail));
      setTimeout(function () {
        setCopied("");
      }, 1600);
    });
  }

  var encSegs = digests.ENCODINGS.map(function (item) {
    return h(
      "button",
      {
        key: item.id,
        type: "button",
        className: "wbdt-seg" + (encoding === item.id ? " is-on" : ""),
        "aria-pressed": encoding === item.id,
        onClick: function () {
          setEncoding(item.id);
        },
      },
      item.label,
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
    { className: "wbdt-hash" },
    h(
      "div",
      { className: "wbdt-toolbar" },
      h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.unitHash }, modeSegs),
      h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.hashEncoding }, encSegs),
      h("div", { className: "wbdt-toolbar-grow" }),
      copied ? h("span", { className: "wbdt-status-copied" }, copied.slice(copied.indexOf(":") + 1)) : null,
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
        T.clear,
      ),
    ),
    h("textarea", {
      className: "wbdt-textarea wbdt-hash-input",
      value: text,
      placeholder: T.hashInputPlaceholder,
      spellCheck: false,
      "aria-label": T.hashInput,
      onChange: function (event) {
        setText(event.target.value);
      },
    }),
    mode === "hmac"
      ? h(
          "div",
          { className: "wbdt-hash-key" },
          h("label", { htmlFor: "wbdt-hmac-key" }, T.hashKey),
          h("input", {
            id: "wbdt-hmac-key",
            type: "text",
            value: key,
            placeholder: T.hashKeyPlaceholder,
            spellCheck: false,
            autoComplete: "off",
            onChange: function (event) {
              setKey(event.target.value);
            },
          }),
        )
      : null,
    text
      ? h(
          "div",
          { className: "wbdt-hash-list", role: "list" },
          rows.map(function (row) {
            return h(
              "div",
              { className: "wbdt-hash-row", key: row.id, role: "listitem" },
              h("span", { className: "wbdt-hash-name" }, row.label),
              h("code", { className: "wbdt-hash-value", title: row.text }, row.text),
              h(
                "button",
                {
                  type: "button",
                  className: "wbdt-hash-copy",
                  title: T.copy + " " + row.label,
                  "aria-label": T.copy + " " + row.label,
                  onClick: function () {
                    copyRow(row);
                  },
                },
                h(Icon, { name: "copy", size: 13 }),
              ),
            );
          }),
        )
      : h("div", { className: "wbdt-empty" }, T.hashEmpty),
    h("div", { className: "wbdt-hash-note" }, T.hashNote),
  );
};
