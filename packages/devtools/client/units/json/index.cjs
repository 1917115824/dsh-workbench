"use strict";
var DS = require("../../../../lib/dropdown-select.cjs");
/**
 * JSON 格式化单元：左输入、右输出，输入即格式化（换算在 120ms 防抖后执行）。
 *
 * 交互约定（与 json.site 对齐、但不做历史与分享）：
 *   - 工具栏的「格式化 / 压缩 / 转义 / 反转义 / 递归解析」都作用在左栏文本上，且可撤销；
 *   - 模式（严格 / JSONC / 宽容）与缩进只影响解析与输出，不改写原文；
 *   - 出错时在错误条上给出「第几行第几列」，可一键把光标送回出错字符。
 */
var React = require("react");
var engine = require("./engine.cjs");
var io = require("./io.cjs");
var Editor = require("./editor.cjs");
var C = require("../../ui/common.cjs");
var i18n = require("../../ui/i18n.cjs");
var session = require("../../ui/session.cjs");
var ui = require("../../ui/icons.cjs");
var copyText = require("../../../../lib/clipboard.cjs").copyText;

function offsetToLine(text, offset) {
  var before = text.slice(0, Math.max(0, offset || 0));
  var line = before.split("\n").length;
  var column = before.length - before.lastIndexOf("\n");
  return { line: line, column: column };
}

function toolButton(h, C, Icon, name, label, onClick, options) {
  var opts = options || {};
  return h(
    C.Btn,
    {
      key: opts.key || name,
      h: h,
      kind: opts.kind || "",
      title: opts.title || label,
      "aria-label": opts.title || label,
      onClick: onClick,
      disabled: opts.disabled,
    },
    [
      h(Icon, { key: "icon", name: name, size: 14 }),
      h("span", { key: "text", className: "wbdt-btn-text" }, label),
    ],
  );
}

module.exports = function JsonUnit(props) {
  var h = props.h || React.createElement;
  var lang = props.lang === "en" ? "en" : "zh";
  var T = i18n.pick(lang);
  var stacked = !!props.stacked;
  var Icon = ui.Icon;

  var textState = session.useStored(React, "json.textState", "");
  var text = textState[0], setText = textState[1];
  var modeState = session.useStored(React, "json.modeState", "lenient");
  var mode = modeState[0], setMode = modeState[1];
  var indentState = session.useStored(React, "json.indentState", 2);
  var indent = indentState[0], setIndent = indentState[1];
  var deferredState = session.useStored(React, "json.deferredState", "");
  var deferred = deferredState[0], setDeferred = deferredState[1];
  var noticeState = React.useState(null);
  var notice = noticeState[0], setNotice = noticeState[1];
  var repairOpenState = React.useState(false);
  var repairOpen = repairOpenState[0], setRepairOpen = repairOpenState[1];
  var copyState = session.useStored(React, "json.copyState", "");
  var copied = copyState[0], setCopied = copyState[1];
  var undoRef = React.useRef([]);
  var redoRef = React.useRef([]);
  var [historyTick, setHistoryTick] = React.useState(0);
  var fileRef = React.useRef(null);
  var editorRef = React.useRef(null);
  var clearArmedRef = React.useRef(false);

  // 防抖：大文本解析慢，输入过程中不要每键重算。
  React.useEffect(
    function () {
      var delay = text.length > 200000 ? 400 : 120;
      var timer = setTimeout(function () {
        setDeferred(text);
      }, delay);
      return function () {
        clearTimeout(timer);
      };
    },
    [text],
  );

  var parsed = React.useMemo(
    function () {
      return engine.formatText(deferred, { mode: mode, indent: indent });
    },
    [deferred, mode, indent],
  );

  var repairs = parsed.repairs || [];
  var outputText = parsed.ok ? parsed.text : "";

  function pushUndo(previous) {
    undoRef.current.push(previous);
    if (undoRef.current.length > 100) undoRef.current.shift();
    redoRef.current = [];
    setHistoryTick(historyTick + 1);
  }

  function applyText(next, message) {
    pushUndo(text);
    setText(next);
    setDeferred(next);
    if (message) setNotice(message);
  }

  function undo() {
    if (!undoRef.current.length) return;
    var previous = undoRef.current.pop();
    redoRef.current.push(text);
    setText(previous);
    setDeferred(previous);
    setNotice({ kind: "info", text: T.undo });
    setHistoryTick(historyTick + 1);
  }

  function redo() {
    if (!redoRef.current.length) return;
    var next = redoRef.current.pop();
    undoRef.current.push(text);
    setText(next);
    setDeferred(next);
    setNotice({ kind: "info", text: T.redo });
    setHistoryTick(historyTick + 1);
  }

  function transform(kind) {
    if (!text.trim()) return;
    var result;
    if (kind === "format") result = engine.formatText(text, { mode: mode, indent: indent });
    else if (kind === "minify") result = engine.minifyText(text, { mode: mode });
    else if (kind === "stringify") result = engine.stringifyText(text, { mode: mode });
    else if (kind === "unescape") result = engine.unescapeText(text);
    else result = engine.deepParseText(text, { mode: mode, indent: indent });

    if (!result.ok) {
      setNotice({ kind: "error", text: (result.error && result.error.message) || T.jsonError });
      return;
    }
    if (kind === "unescape") {
      applyText(result.text, { kind: "ok", text: T.unescapeDone });
      return;
    }
    if (kind === "deep") {
      if (!result.count) {
        setNotice({ kind: "info", text: T.deepNone });
        return;
      }
      applyText(result.text, { kind: "ok", text: T.deepDone + " · " + T.deepCount.replace("%s", String(result.count)) });
      return;
    }
    var labels = { format: T.format, minify: T.minify, stringify: T.stringify };
    applyText(result.text, { kind: "ok", text: labels[kind] || "" });
  }

  function copyOutput() {
    if (!outputText) return;
    copyText(outputText).then(function (ok) {
      setCopied(ok ? T.copied : T.copyFail);
      setTimeout(function () {
        setCopied("");
      }, 1600);
    });
  }

  function pasteFromClipboard() {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      setNotice({ kind: "error", text: T.pasteFail });
      return;
    }
    navigator.clipboard.readText().then(
      function (value) {
        if (value) {
          applyText(value);
        }
      },
      function () {
        setNotice({ kind: "error", text: T.pasteFail });
      },
    );
  }

  function clearInput() {
    if (!text) return;
    if (!clearArmedRef.current) {
      clearArmedRef.current = true;
      setNotice({ kind: "info", text: T.clearConfirm });
      setTimeout(function () {
        clearArmedRef.current = false;
      }, 2400);
      return;
    }
    clearArmedRef.current = false;
    applyText("");
    setNotice(null);
  }

  function onPickFile(event) {
    var file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    io.readTextFile(file, io.MAX_IMPORT_BYTES).then(
      function (content) {
        applyText(content, { kind: "ok", text: T.importDone.replace("%s", file.name) });
      },
      function (error) {
        setNotice({ kind: "error", text: error && error.message === "too-big" ? T.importTooBig : T.importFail });
      },
    );
  }

  function exportOutput() {
    var body = outputText || text;
    if (!body) return;
    var stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15);
    io.downloadText("devtools-" + stamp + ".json", body);
    setNotice({ kind: "ok", text: T.exportDone });
  }

  var modeButtons = [
    { id: "strict", label: T.strict, title: T.modeStrict },
    { id: "jsonc", label: T.jsonc, title: T.modeJsonc },
    { id: "lenient", label: T.lenient, title: T.modeLenient },
  ].map(function (item) {
    return h(
      "button",
      {
        key: item.id,
        type: "button",
        className: "wbdt-seg" + (mode === item.id ? " is-on" : ""),
        title: item.title,
        "aria-pressed": mode === item.id,
        onClick: function () {
          setMode(item.id);
        },
      },
      item.label,
    );
  });

  var statusPill = parsed.empty
    ? null
    : parsed.ok
      ? h(C.Pill, { h: h, kind: "ok" }, T.jsonOk)
      : h(C.Pill, { h: h, kind: "error" }, T.jsonError);

  var repairPill =
    repairs.length > 0
      ? h(
          "button",
          {
            type: "button",
            className: "wbdt-repair-pill",
            onClick: function () {
              setRepairOpen(!repairOpen);
            },
            title: T.jsonRepairList,
          },
          T.jsonRepairs + " " + repairs.length,
        )
      : null;

  var error = parsed.ok ? null : parsed.error;
  var errorBar = error
    ? h(
        "div",
        { className: "wbdt-errorbar", role: "status" },
        h(Icon, { name: "alert", size: 14 }),
        h("span", { className: "wbdt-errorbar-text" }, T.jsonError + "：" + error.message),
        h("span", { className: "wbdt-errorbar-pos" }, "第 " + error.line + " 行 第 " + error.column + " 列"),
        h(
          C.Btn,
          {
            h: h,
            kind: "ghost",
            onClick: function () {
              if (editorRef.current) editorRef.current.selectRange(error.offset, error.offset + 1);
            },
          },
          T.jumpTo,
        ),
      )
    : null;

  var repairPanel =
    repairOpen && repairs.length
      ? h(
          "div",
          { className: "wbdt-repair-panel" },
          h("div", { className: "wbdt-repair-head" }, T.jsonRepairList),
          h(
            "ul",
            null,
            repairs.slice(0, 30).map(function (item, index) {
              var place = offsetToLine(deferred, item.start);
              return h(
                "li",
                { key: index },
                h("span", { className: "wbdt-repair-pos" }, place.line + ":" + place.column),
                h("span", null, item.message),
              );
            }),
          ),
          repairs.length > 30 ? h("div", { className: "wbdt-repair-more" }, "… +" + (repairs.length - 30)) : null,
        )
      : null;

  var sizeHint = T.sizeHint
    .replace("%s", String((deferred || "").length))
    .replace("%s", String((deferred || "").split("\n").length));

  return h(
    "div",
    { className: "wbdt-json-unit" },
    h(
      "div",
      { className: "wbdt-toolbar" },
      h("div", { className: "wbdt-seg-group", role: "group", "aria-label": T.jsonInput }, modeButtons),
      h(
        "label",
        { className: "wbdt-inline-field" },
        h("span", null, T.indent),
        h(
          DS.Select,
          {
            value: String(indent),
            className: "wbdt-select",
            onChange: function (event) {
              var raw = event.target.value;
              setIndent(raw === "tab" ? "\t" : Number(raw));
            },
          },
          [1, 2, 3, 4].map(function (n) {
            return h("option", { key: n, value: String(n) }, String(n) + " 空格");
          }),
          h("option", { key: "tab", value: "tab" }, "Tab"),
        ),
      ),
      h("div", { className: "wbdt-toolbar-sep" }),
      toolButton(h, C, Icon, "rotate-ccw", T.format, function () {
        transform("format");
      }),
      toolButton(h, C, Icon, "minimize-2", T.minify, function () {
        transform("minify");
      }),
      toolButton(h, C, Icon, "text-quote", T.stringify, function () {
        transform("stringify");
      }),
      toolButton(h, C, Icon, "quote", T.unescape, function () {
        transform("unescape");
      }),
      toolButton(h, C, Icon, "layers", T.deepParse, function () {
        transform("deep");
      }),
      h("div", { className: "wbdt-toolbar-sep" }),
      toolButton(
        h,
        C,
        Icon,
        "undo-2",
        T.undo,
        undo,
        { key: "undo", disabled: !undoRef.current.length },
      ),
      toolButton(
        h,
        C,
        Icon,
        "redo-2",
        T.redo,
        redo,
        { key: "redo", disabled: !redoRef.current.length },
      ),
      h("div", { className: "wbdt-toolbar-grow" }),
      toolButton(h, C, Icon, "eraser", T.clear, clearInput, { key: "clear", kind: "ghost", disabled: !text }),
      toolButton(h, C, Icon, "copy", T.paste, pasteFromClipboard, { key: "paste", kind: "ghost", title: T.paste }),
      toolButton(
        h,
        C,
        Icon,
        "upload",
        T.importFile,
        function () {
          if (fileRef.current) fileRef.current.click();
        },
        { key: "import", kind: "ghost" },
      ),
      toolButton(
        h,
        C,
        Icon,
        "download",
        T.exportFile,
        exportOutput,
        { key: "export", kind: "ghost", disabled: !outputText && !text },
      ),
      h("input", {
        key: "file",
        ref: fileRef,
        type: "file",
        accept: io.ACCEPT,
        style: { display: "none" },
        onChange: onPickFile,
      }),
    ),
    errorBar,
    notice
      ? h(C.Notice, {
          h: h,
          kind: notice.kind === "error" ? "error" : notice.kind,
          text: notice.text,
        })
      : null,
    h(
      "div",
      { className: "wbdt-json-status" },
      statusPill,
      repairPill,
      h("span", { className: "wbdt-status-hint" }, sizeHint),
      copied ? h("span", { className: "wbdt-status-copied" }, copied) : null,
    ),
    repairPanel,
    h(
      "div",
      { className: "wbdt-panes" + (stacked ? " is-stacked" : "") },
      h(
        "section",
        { className: "wbdt-pane" },
        h(
          "header",
          { className: "wbdt-pane-head" },
          h("span", { className: "wbdt-pane-title" }, T.jsonInput),
          h("span", { className: "wbdt-pane-tip" }, mode === "jsonc" ? T.jsoncTip : ""),
        ),
        h(Editor, {
          ref: editorRef,
          value: text,
          onChange: setText,
          ariaLabel: T.jsonInput,
          placeholder: T.jsonPlaceholder,
          indentUnit: typeof indent === "number" ? new Array(indent + 1).join(" ") : "\t",
          style: { height: "100%" },
        }),
      ),
      h(
        "section",
        { className: "wbdt-pane" },
        h(
          "header",
          { className: "wbdt-pane-head" },
          h("span", { className: "wbdt-pane-title" }, T.jsonOutput),
          h(
            "span",
            { className: "wbdt-pane-actions" },
            h(
              C.Btn,
              { h: h, kind: "ghost", onClick: copyOutput, disabled: !outputText, title: T.copy },
              T.copy,
            ),
          ),
        ),
        h(Editor, {
          value: outputText,
          readOnly: true,
          ariaLabel: T.jsonOutput,
          placeholder: parsed.empty ? T.jsonEmpty : "",
          showStatus: false,
          style: { height: "100%" },
        }),
      ),
    ),
  );
};
