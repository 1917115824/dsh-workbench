"use strict";
/**
 * 轻量代码编辑器：textarea 负责输入/光标/选区，底层 pre 负责语法高亮。
 * 两层用同一份字体度量、同一份内边距，滚动时把 pre 内容整体平移，
 * 既没有滚动错位，也不需要引入 Monaco（方案不新增 npm 依赖）。
 *
 * 关键取舍：
 *   - textarea 保持「非受控」：输入法组词期间不改写 value，否则中文输入会被打断；
 *     父组件主动改写（Format/Minify 等）时通过 props.value 下发，再同步进 DOM。
 *   - 组词中把 textarea 文字改为可见、隐藏高亮层，否则透明文字会让候选框区域看不见输入。
 *   - Tab / Shift+Tab 自己处理，缩进单位由 props.indentUnit 决定。
 */
var React = require("react");
var h = React.createElement;
var engine = require("./engine.cjs");

var LINE_HEIGHT = 20;

function countLines(text) {
  if (!text) return 1;
  var n = 1;
  for (var i = 0; i < text.length; i += 1) if (text.charCodeAt(i) === 10) n += 1;
  return n;
}

function caretLineColumn(text, offset) {
  var before = text.slice(0, Math.max(0, Math.min(offset, text.length)));
  var line = before.split("\n").length;
  var column = before.length - before.lastIndexOf("\n");
  return { line: line, column: column };
}

/** 把文本切成 [{text, type}]，供渲染高亮 span。 */
function segments(text, tokens) {
  var out = [];
  var at = 0;
  for (var i = 0; i < tokens.length; i += 1) {
    var token = tokens[i];
    if (token.start > at) out.push({ text: text.slice(at, token.start), type: "" });
    out.push({ text: text.slice(token.start, token.end), type: token.type });
    at = token.end;
  }
  if (at < text.length) out.push({ text: text.slice(at), type: "" });
  return out;
}

var Editor = React.forwardRef(function Editor(props, ref) {
  var value = typeof props.value === "string" ? props.value : "";
  var readOnly = !!props.readOnly;
  var ariaLabel = props.ariaLabel || "JSON 编辑器";
  var placeholder = props.placeholder || "";
  var indentUnit = props.indentUnit || "  ";
  var large = value.length > 200000;

  var areaRef = React.useRef(null);
  var preRef = React.useRef(null);
  var gutterRef = React.useRef(null);
  var composingRef = React.useRef(false);
  var [composing, setComposing] = React.useState(false);
  var [caret, setCaret] = React.useState({ line: 1, column: 1 });

  var tokens = React.useMemo(function () {
    return large ? [{ start: 0, end: value.length, type: "plain" }] : engine.tokenize(value);
  }, [value, large]);

  var lines = React.useMemo(function () {
    var n = countLines(value);
    var out = new Array(n);
    for (var i = 1; i <= n; i += 1) out[i - 1] = String(i);
    return out.join("\n");
  }, [value]);

  // 父组件改写文本（格式化、压缩、清空）时同步进 DOM；输入过程中两者一致，不打断光标。
  React.useEffect(function () {
    var area = areaRef.current;
    if (!area) return;
    if (area.value !== value) area.value = value;
  }, [value]);

  function syncScroll() {
    var area = areaRef.current;
    if (!area) return;
    var shift = "translate(" + -area.scrollLeft + "px," + -area.scrollTop + "px)";
    if (preRef.current) preRef.current.style.transform = shift;
    if (gutterRef.current) gutterRef.current.style.transform = "translateY(" + -area.scrollTop + "px)";
  }

  React.useEffect(function () {
    syncScroll();
  }, [value]);

  function notifyChange() {
    var area = areaRef.current;
    if (area && typeof props.onChange === "function") props.onChange(area.value);
  }

  function reportCaret() {
    var area = areaRef.current;
    if (!area) return;
    setCaret(caretLineColumn(area.value, area.selectionStart));
  }

  function insertText(text) {
    var area = areaRef.current;
    if (!area || readOnly) return;
    var start = area.selectionStart;
    var end = area.selectionEnd;
    area.setRangeText(text, start, end, "end");
    notifyChange();
    reportCaret();
  }

  function onKeyDown(event) {
    if (readOnly) return;
    if (event.key === "Tab") {
      event.preventDefault();
      var area = areaRef.current;
      if (!area) return;
      if (!event.shiftKey) {
        insertText(indentUnit);
        return;
      }
      // Shift+Tab：删掉光标前最多 indentUnit.length 个空格。
      var start = area.selectionStart;
      var lineStart = area.value.lastIndexOf("\n", start - 1) + 1;
      var before = area.value.slice(lineStart, start);
      var removable = 0;
      while (removable < indentUnit.length && before.charAt(before.length - 1 - removable) === " ") removable += 1;
      if (removable > 0) {
        area.setRangeText("", start - removable, start, "end");
        notifyChange();
        reportCaret();
      }
      return;
    }
    if (event.key === "Escape") {
      areaRef.current && areaRef.current.blur();
    }
  }

  function onCompositionStart() {
    composingRef.current = true;
    setComposing(true);
  }

  function onCompositionEnd() {
    composingRef.current = false;
    setComposing(false);
    notifyChange();
    reportCaret();
  }

  React.useImperativeHandle(ref, function () {
    return {
      focus: function () {
        if (areaRef.current) areaRef.current.focus();
      },
      getValue: function () {
        return areaRef.current ? areaRef.current.value : "";
      },
      setValue: function (next) {
        if (areaRef.current) {
          areaRef.current.value = next;
          notifyChange();
        }
      },
      selectRange: function (start, end) {
        var area = areaRef.current;
        if (!area) return;
        area.focus();
        var safeStart = Math.max(0, Math.min(area.value.length, start || 0));
        var safeEnd = Math.max(safeStart, Math.min(area.value.length, typeof end === "number" ? end : safeStart));
        area.setSelectionRange(safeStart, safeEnd);
        // 让出错位置出现在可视区域：按行高估算滚动位置。
        var place = caretLineColumn(area.value, safeStart);
        var target = (place.line - 3) * LINE_HEIGHT;
        area.scrollTop = Math.max(0, target);
        syncScroll();
        reportCaret();
      },
      revealOffset: function (offset) {
        this.selectRange(offset, offset);
      },
    };
  });

  var body = segments(value, tokens);
  var children = [];
  for (var i = 0; i < body.length; i += 1) {
    var piece = body[i];
    children.push(
      piece.type
        ? h("span", { key: i, className: "wbdt-tk wbdt-tk-" + piece.type }, piece.text)
        : h(React.Fragment, { key: i }, piece.text),
    );
  }

  return h(
    "div",
    {
      className: "wbdt-editor" + (readOnly ? " is-readonly" : "") + (composing ? " is-composing" : ""),
      style: props.style,
    },
    h(
      "div",
      { className: "wbdt-gutter", "aria-hidden": "true" },
      h("pre", { className: "wbdt-gutter-inner", ref: gutterRef }, lines),
    ),
    h(
      "div",
      { className: "wbdt-code" },
      h(
        "pre",
        { className: "wbdt-pre", "aria-hidden": "true" },
        h("div", { className: "wbdt-pre-inner", ref: preRef }, children, "\n"),
      ),
      h("textarea", {
        ref: areaRef,
        className: "wbdt-input",
        defaultValue: value,
        spellCheck: false,
        autoCapitalize: "off",
        autoCorrect: "off",
        autoComplete: "off",
        wrap: "off",
        readOnly: readOnly,
        placeholder: placeholder,
        "aria-label": ariaLabel,
        onInput: function () {
          notifyChange();
          syncScroll();
        },
        onScroll: syncScroll,
        onKeyDown: onKeyDown,
        onKeyUp: reportCaret,
        onClick: reportCaret,
        onCompositionStart: onCompositionStart,
        onCompositionEnd: onCompositionEnd,
      }),
    ),
    props.showStatus === false
      ? null
      : h(
          "div",
          { className: "wbdt-editor-foot" },
          h("span", null, "Ln " + caret.line + " : Col " + caret.column),
          h("span", null, value.length + " 字符 · " + (value ? countLines(value) : 1) + " 行"),
          large ? h("span", { className: "wbdt-editor-warn" }, "已超过 20 万字符，语法高亮关闭") : null,
        ),
  );
});

module.exports = Editor;
module.exports.countLines = countLines;
module.exports.caretLineColumn = caretLineColumn;
