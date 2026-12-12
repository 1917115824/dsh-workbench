"use strict";
/**
 * JSON 格式化引擎（devtools「JSON 格式化」单元使用）：parse / 序列化 / 格式化 / 内嵌 JSON 递归解析。
 *
 * 为什么不用 JSON.parse：
 *   1) 错误要能定位到行/列，还要能把光标送回出错字符；
 *   2) 宽容模式要修尾逗号、无引号键、单引号、注释、NaN/Infinity，并逐条报告修了什么；
 *   3) 数字要保留原文（1e3 / 1.230 不被改写成 1000 / 1.23），JSON.parse 做不到；
 *   4) 递归解析内嵌 JSON 字符串需要遍历语法树。
 *
 * 语法基元在 ./syntax.cjs，解析器在 ./parser.cjs；本文件只保留序列化、格式化与高亮。
 * 纯函数、零依赖、不碰 DOM：可以被 node:test 直接 require 做单测。
 */

var syntax = require("./syntax.cjs");
var LIMITS = syntax.LIMITS;
var NUMBER_STRICT = syntax.NUMBER_STRICT;
var ParseError = syntax.ParseError;
var lineOf = syntax.lineOf;
var Parser = require("./parser.cjs").Parser;

/** 语法树 → JS 值（数字用 Number；NaN/Infinity 这类非法 JSON 数值保留特殊值，输出时转 null）。 */
function toValue(node) {
  switch (node.type) {
    case "object": {
      var obj = {};
      for (var i = 0; i < node.entries.length; i += 1) {
        var entry = node.entries[i];
        // 用 defineProperty 避免 __proto__ 这类键污染原型。
        Object.defineProperty(obj, entry.key, {
          value: toValue(entry.value),
          writable: true,
          enumerable: true,
          configurable: true,
        });
      }
      return obj;
    }
    case "array":
      return node.items.map(toValue);
    case "number":
      return node.value;
    default:
      return node.value;
  }
}

function quoteString(node) {
  // 拦截「整段纯文本」镜像：raw 为 null 表示它不是 JSON 字符串，原样输出。
  if (node.raw === null) return String(node.value);
  if (node.raw && node.raw[0] === '"') {
    try {
      if (JSON.parse(node.raw) === node.value) return node.raw;
    } catch (error) {
      // 落到下面重新编码
    }
  }
  return JSON.stringify(node.value);
}

function numberText(node) {
  if (typeof node.value === "number" && isFinite(node.value)) {
    return NUMBER_STRICT.test(node.raw) ? node.raw : String(node.value);
  }
  return "null"; // NaN / Infinity 不是合法 JSON
}

/** 序列化：indent 为空串表示压缩（minify）。 */
function serialize(node, indent, level) {
  var pad = "";
  var childPad = "";
  if (indent) {
    pad = new Array(level + 1).join(indent);
    childPad = new Array(level + 2).join(indent);
  }
  if (node.type === "object") {
    if (!node.entries.length) return "{}";
    var parts = node.entries.map(function (entry) {
      var keyRaw = entry.keyRaw && entry.keyRaw[0] === '"' ? entry.keyRaw : JSON.stringify(entry.key);
      var key = keyRaw;
      try {
        if (keyRaw[0] !== '"' || JSON.parse(keyRaw) !== entry.key) key = JSON.stringify(entry.key);
      } catch (error) {
        key = JSON.stringify(entry.key);
      }
      return key + ":" + (indent ? " " : "") + serialize(entry.value, indent, level + 1);
    });
    if (!indent) return "{" + parts.join(",") + "}";
    return "{\n" + childPad + parts.join(",\n" + childPad) + "\n" + pad + "}";
  }
  if (node.type === "array") {
    if (!node.items.length) return "[]";
    var items = node.items.map(function (item) {
      return serialize(item, indent, level + 1);
    });
    if (!indent) return "[" + items.join(",") + "]";
    return "[\n" + childPad + items.join(",\n" + childPad) + "\n" + pad + "]";
  }
  if (node.type === "string") return quoteString(node);
  if (node.type === "number") return numberText(node);
  if (node.type === "bool") return node.value ? "true" : "false";
  return "null";
}

function indentText(indent) {
  if (indent === "\t" || indent === "tab") return "\t";
  var n = Number(indent);
  if (!isFinite(n) || n < 0) n = 2;
  n = Math.max(0, Math.min(8, Math.round(n)));
  return new Array(n + 1).join(" ");
}

/** 统一入口：解析文本；返回结构见 docs/specs/60-开发者工具插件设计.md §6.2。 */
function parse(text, options) {
  var source = typeof text === "string" ? text : String(text == null ? "" : text);
  var mode = (options && options.mode) || "lenient";
  if (!source.trim()) {
    return { ok: false, empty: true, value: undefined, root: null, repairs: [], error: null, stats: { bytes: 0 } };
  }
  var parser = new Parser(source, mode);
  try {
    var root = parser.parseValue(1);
    parser.skipSpace();
    if (parser.i < parser.len) {
      var trailingFrom = parser.i;
      if (!parser.lenient) parser.error("根节点之后还有多余内容");
      // 宽容模式：顶层多个值 → 数组（json.site 的 {a:1},b:[1,2] 行为）；
      // 值之间可能用逗号分隔，先跳过逗号再判断后面是不是又一个值。
      parser.skipSpace();
      if (parser.t[parser.i] === ",") {
        parser.i += 1;
        parser.skipSpace();
      }
      var rest = parser.t.slice(parser.i);
      var looksLikeMore =
        /^[{\["']/.test(rest) || /^-?\d/.test(rest) || /^(?:true|false|null)\b/.test(rest) || /^[A-Za-z_$][\w$]*\s*:/.test(rest);
      if (!looksLikeMore) {
        // 不是结构化片段（例如 `true story`、`hello world`），整段按字符串镜像。
        return StringResult(source, parser.repairs, parser.stats);
      }
      var items = [root];
      while (parser.i < parser.len) {
        parser.skipSpace();
        if (parser.t[parser.i] === ",") {
          parser.i += 1;
          parser.skipSpace();
        }
        if (parser.i >= parser.len) break;
        // `b:[1,2]` 这种「裸键:值」片段：跳过键名与冒号，只把值并入数组。
        var keyPrefix = /^[A-Za-z_$][\w$]*\s*:/.exec(parser.t.slice(parser.i));
        if (keyPrefix) {
          parser.i += keyPrefix[0].length;
          parser.skipSpace();
        }
        items.push(parser.parseValue(1));
        parser.skipSpace();
      }
      parser.repair("multi-value", 0, source.length, "顶层有多个值，已合并为数组");
      root = { type: "array", items: items, start: 0, end: source.length, implicit: true };
    }
    return {
      ok: true,
      value: toValue(root),
      root: root,
      repairs: parser.repairs,
      error: null,
      stats: parser.stats,
    };
  } catch (error) {
    if (!(error instanceof ParseError)) throw error;
    var at = typeof error.offset === "number" ? error.offset : 0;
    var place = lineOf(source, at);
    return {
      ok: false,
      value: undefined,
      root: null,
      repairs: parser.repairs,
      error: { message: error.message, offset: at, line: place.line, column: place.column },
      stats: parser.stats,
    };
  }
}

function StringResult(source, repairs, stats) {
  return {
    ok: true,
    value: source,
    root: { type: "string", value: source, raw: null, start: 0, end: source.length },
    repairs: repairs.concat([{ kind: "plain-text", start: 0, end: source.length, message: "内容不是 JSON，已按纯文本处理" }]),
    error: null,
    stats: stats,
  };
}

function formatText(text, options) {
  var parsed = parse(text, options);
  if (!parsed.ok) return parsed;
  var indent = indentText(options && options.indent);
  return {
    ok: true,
    value: parsed.value,
    text: serialize(parsed.root, indent, 0),
    repairs: parsed.repairs,
    error: null,
    stats: parsed.stats,
  };
}

function minifyText(text, options) {
  var parsed = parse(text, options);
  if (!parsed.ok) return parsed;
  return {
    ok: true,
    value: parsed.value,
    text: serialize(parsed.root, "", 0),
    repairs: parsed.repairs,
    error: null,
    stats: parsed.stats,
  };
}

function stringifyText(text, options) {
  var parsed = parse(text, options);
  if (!parsed.ok) return parsed;
  return {
    ok: true,
    text: JSON.stringify(serialize(parsed.root, "", 0)),
    repairs: parsed.repairs,
    error: null,
    stats: parsed.stats,
  };
}

function unescapeText(text) {
  var source = String(text == null ? "" : text).trim();
  if (!source) return { ok: false, error: { message: "内容为空" } };
  if (source[0] !== '"' || source[source.length - 1] !== '"') {
    return { ok: false, error: { message: "当前内容不是字符串字面量（需要以双引号包裹）" } };
  }
  try {
    var value = JSON.parse(source);
    if (typeof value !== "string") return { ok: false, error: { message: "解出来的不是字符串" } };
    return { ok: true, text: value };
  } catch (error) {
    return { ok: false, error: { message: "转义写法不合法：" + (error && error.message ? error.message : "无法解析") } };
  }
}

/** 递归解析：把「长得像 JSON 的字符串」解析成子树；返回新的值，不修改入参。 */
function deepParseValue(value, maxDepth) {
  var state = { count: 0, depth: 0 };
  var limit = typeof maxDepth === "number" && maxDepth > 0 ? maxDepth : LIMITS.deepDepth;

  function walk(node, depth) {
    if (depth > limit) return node;
    if (typeof node === "string") {
      var trimmed = node.trim();
      if (trimmed.length > 1 && (trimmed[0] === "{" || trimmed[0] === "[") && trimmed.length <= LIMITS.deepBytes) {
        var inner = parse(trimmed, { mode: "lenient" });
        if (inner.ok && inner.root && (inner.root.type === "object" || inner.root.type === "array")) {
          state.count += 1;
          if (depth + 1 > state.depth) state.depth = depth + 1;
          return walk(inner.value, depth + 1);
        }
      }
      return node;
    }
    if (Array.isArray(node)) {
      return node.map(function (item) {
        return walk(item, depth);
      });
    }
    if (node && typeof node === "object") {
      var out = {};
      Object.keys(node).forEach(function (key) {
        Object.defineProperty(out, key, { value: walk(node[key], depth), writable: true, enumerable: true, configurable: true });
      });
      return out;
    }
    return node;
  }

  var result = walk(value, 0);
  return { value: result, count: state.count, depth: state.depth };
}

function deepParseText(text, options) {
  var parsed = parse(text, options);
  if (!parsed.ok) return parsed;
  var deep = deepParseValue(parsed.value, LIMITS.deepDepth);
  var root = toAst(deep.value, 0);
  var indent = indentText(options && options.indent);
  return {
    ok: true,
    value: deep.value,
    text: serialize(root, indent, 0),
    count: deep.count,
    depth: deep.depth,
    repairs: parsed.repairs,
    error: null,
    stats: parsed.stats,
  };
}

/** JS 值 → 最小语法树（只为复用同一个序列化器，数字原文已丢失，按 String(value) 输出）。 */
function toAst(value, depth) {
  if (depth > LIMITS.depth) throw new Error("递归解析结果过深");
  if (Array.isArray(value)) {
    return { type: "array", items: value.map(function (item) { return toAst(item, depth + 1); }) };
  }
  if (value && typeof value === "object") {
    return {
      type: "object",
      entries: Object.keys(value).map(function (key) {
        return { key: key, keyRaw: JSON.stringify(key), value: toAst(value[key], depth + 1) };
      }),
    };
  }
  if (typeof value === "string") return { type: "string", value: value, raw: JSON.stringify(value) };
  if (typeof value === "number") return { type: "number", value: value, raw: String(value) };
  if (typeof value === "boolean") return { type: "bool", value: value };
  return { type: "null", value: null };
}

/**
 * 高亮分词：宽松扫描，永不抛错；编辑器用它给文本上色。
 * 返回 [{start, end, type}]，type ∈ string | key | number | literal | comment | punct | plain
 */
function tokenize(text) {
  var t = typeof text === "string" ? text : String(text == null ? "" : text);
  if (t.length > LIMITS.highlight) return [{ start: 0, end: t.length, type: "plain" }];
  var out = [];
  var i = 0;
  var n = t.length;

  function push(start, end, type) {
    if (end > start) out.push({ start: start, end: end, type: type });
  }

  function afterSpaces(pos) {
    var j = pos;
    while (j < n && /\s/.test(t[j])) j += 1;
    return j;
  }

  while (i < n) {
    var ch = t[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (ch === "/" && t[i + 1] === "/") {
      var lineStart = i;
      while (i < n && t[i] !== "\n") i += 1;
      push(lineStart, i, "comment");
      continue;
    }
    if (ch === "/" && t[i + 1] === "*") {
      var close = t.indexOf("*/", i + 2);
      var end = close < 0 ? n : close + 2;
      push(i, end, "comment");
      i = end;
      continue;
    }
    if (ch === '"' || ch === "'") {
      var start = i;
      i += 1;
      while (i < n) {
        if (t[i] === "\\") {
          i += 2;
          continue;
        }
        if (t[i] === ch) {
          i += 1;
          break;
        }
        if (t[i] === "\n") break;
        i += 1;
      }
      var isKey = t[afterSpaces(i)] === ":";
      push(start, i, isKey ? "key" : "string");
      continue;
    }
    if ((ch >= "0" && ch <= "9") || ch === "-" || ch === "+") {
      var numStart = i;
      i += 1;
      while (i < n && /[0-9eE+\-.]/.test(t[i])) i += 1;
      push(numStart, i, "number");
      continue;
    }
    if (/[A-Za-z_$]/.test(ch)) {
      var wordStart = i;
      while (i < n && /[A-Za-z0-9_$]/.test(t[i])) i += 1;
      var word = t.slice(wordStart, i);
      var nextIsColon = t[afterSpaces(i)] === ":";
      if (nextIsColon) push(wordStart, i, "key");
      else if (/^(true|false|null|NaN|Infinity|undefined)$/.test(word)) push(wordStart, i, "literal");
      else push(wordStart, i, "key");
      continue;
    }
    push(i, i + 1, "punct");
    i += 1;
  }
  return out;
}

module.exports = {
  LIMITS: LIMITS,
  tokenize: tokenize,
  parse: parse,
  toValue: toValue,
  serialize: serialize,
  formatText: formatText,
  minifyText: minifyText,
  stringifyText: stringifyText,
  unescapeText: unescapeText,
  deepParseValue: deepParseValue,
  deepParseText: deepParseText,
  toAst: toAst,
  indentText: indentText,
};

