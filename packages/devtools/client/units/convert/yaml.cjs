"use strict";
/**
 * YAML ⇄ JSON 引擎（devtools「格式互转」单元使用）。
 *
 * 实现的是开发者日常会遇到的那一层 YAML：块映射、块序列、流式数组/对象、单双引号、
 * 块标量（| 与 >）、注释、布尔/空值/数字，以及 `---` / `...` 文档标记（只取第一个文档）。
 * 明确不做：锚点与别名（& / *）、自定义标签（!!）、多文档合并、复杂键（? 语法）、
 * 标签指令——遇到这些会返回「不支持」的错误，而不是悄悄丢掉数据。
 *
 * 纯函数、零依赖、不碰 DOM，可被 node:test 直接 require。
 */

var NULL_WORDS = ["null", "Null", "NULL", "~"];
var TRUE_WORDS = ["true", "True", "TRUE"];
var FALSE_WORDS = ["false", "False", "FALSE"];
var NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
var UNSAFE_KEY_RE = /^[\d\-?:,[\]{}#&*!|>'"%@`\s]/;
var PLAIN_SAFE_RE = /^[A-Za-z_][\w\-./ ]*$/;

function YamlError(message, lineNo, column) {
  this.name = "YamlError";
  this.message = message;
  this.line = lineNo;
  this.column = column || 1;
}
YamlError.prototype = Object.create(Error.prototype);

function fail(message, lineNo, column) {
  throw new YamlError(message, lineNo, column);
}

/** 去掉引号外的行内注释。 */
function stripComment(text) {
  var quote = null;
  for (var i = 0; i < text.length; i += 1) {
    var ch = text[i];
    if (quote) {
      if (quote === '"' && ch === "\\") i += 1;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === "#" && (i === 0 || text[i - 1] === " " || text[i - 1] === "\t")) {
      return text.slice(0, i).replace(/\s+$/, "");
    }
  }
  return text.replace(/\s+$/, "");
}

/** 找到「键: 值」里的冒号：跳过引号、方括号与花括号内部。 */
function findColon(text) {
  var quote = null;
  var depth = 0;
  for (var i = 0; i < text.length; i += 1) {
    var ch = text[i];
    if (quote) {
      if (quote === '"' && ch === "\\") i += 1;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "[" || ch === "{") depth += 1;
    else if (ch === "]" || ch === "}") depth -= 1;
    else if (ch === ":" && depth === 0 && (i === text.length - 1 || text[i + 1] === " ")) return i;
  }
  return -1;
}

function unquoteDouble(raw) {
  var inner = raw.slice(1, -1);
  if (inner.indexOf("\\") < 0) return inner;
  try {
    return JSON.parse('"' + inner + '"');
  } catch (error) {
    return inner.replace(/\\(["\\/])/g, "$1").replace(/\\n/g, "\n").replace(/\\t/g, "\t");
  }
}

function unquoteSingle(raw) {
  return raw.slice(1, -1).replace(/''/g, "'");
}

/** 标量：引号按引号解，普通词按 YAML 类型推断。 */
function parseScalar(raw) {
  var text = raw.trim();
  if (text === "") return null;
  if (text[0] === '"' && text[text.length - 1] === '"' && text.length >= 2) return unquoteDouble(text);
  if (text[0] === "'" && text[text.length - 1] === "'" && text.length >= 2) return unquoteSingle(text);
  if (NULL_WORDS.indexOf(text) >= 0) return null;
  if (TRUE_WORDS.indexOf(text) >= 0) return true;
  if (FALSE_WORDS.indexOf(text) >= 0) return false;
  if (NUMBER_RE.test(text)) return Number(text);
  if (text[0] === "&" || text[0] === "*") fail("不支持锚点与别名（" + text[0] + "）", 0, 1);
  if (text[0] === "!") fail("不支持自定义标签（!）", 0, 1);
  return text;
}

/** 流式写法：[a, b] / {a: 1}，只支持单行。 */
function parseFlow(text, lineNo) {
  var pos = 0;

  function skip() {
    while (pos < text.length && (text[pos] === " " || text[pos] === "\t")) pos += 1;
  }

  function readValue() {
    skip();
    var ch = text[pos];
    if (ch === "[" || ch === "{") return readCollection();
    if (ch === '"' || ch === "'") {
      var quote = ch;
      var start = pos;
      pos += 1;
      while (pos < text.length) {
        if (text[pos] === "\\" && quote === '"') pos += 2;
        else if (text[pos] === quote) {
          if (quote === "'" && text[pos + 1] === "'") pos += 2;
          else break;
        } else pos += 1;
      }
      if (pos >= text.length) fail("引号没有闭合", lineNo, start + 1);
      pos += 1;
      return parseScalar(text.slice(start, pos));
    }
    var from = pos;
    while (pos < text.length && text[pos] !== "," && text[pos] !== "]" && text[pos] !== "}") pos += 1;
    return parseScalar(text.slice(from, pos));
  }

  function readCollection() {
    var isSeq = text[pos] === "[";
    var close = isSeq ? "]" : "}";
    pos += 1;
    var result = isSeq ? [] : {};
    skip();
    if (text[pos] === close) {
      pos += 1;
      return result;
    }
    while (pos < text.length) {
      skip();
      if (isSeq) {
        result.push(readValue());
      } else {
        var keyStart = pos;
        if (text[pos] === '"' || text[pos] === "'") {
          readValue();
          var keyRaw = text.slice(keyStart, pos);
          var key = String(parseScalar(keyRaw));
          skip();
          if (text[pos] === ":") pos += 1;
          result[key] = readValue();
        } else {
          while (pos < text.length && text[pos] !== ":" && text[pos] !== "}" && text[pos] !== ",") pos += 1;
          var plainKey = String(parseScalar(text.slice(keyStart, pos)));
          if (text[pos] === ":") pos += 1;
          result[plainKey] = readValue();
        }
      }
      skip();
      if (text[pos] === ",") {
        pos += 1;
        continue;
      }
      if (text[pos] === close) {
        pos += 1;
        return result;
      }
      fail("流式写法缺少 , 或 " + close, lineNo, pos + 1);
    }
    fail("流式写法没有闭合", lineNo, pos + 1);
  }

  var value = readValue();
  skip();
  if (pos < text.length) fail("流式写法后面还有多余内容", lineNo, pos + 1);
  return value;
}

function parse(text) {
  var source = String(text == null ? "" : text).replace(/\r\n?/g, "\n").replace(/^\uFEFF/, "");
  var lines = [];
  source.split("\n").forEach(function (raw, index) {
    var no = index + 1;
    var stripped = stripComment(raw);
    if (!stripped.trim()) {
      // 空行要保留：块标量（| 与 >）里的空行决定换行段落，删了就还原不回去。
      lines.push({ no: no, blank: true, indent: 0, text: "" });
      return;
    }
    var body = stripped.replace(/^\t+/, function (tabs) {
      return " ".repeat(tabs.length);
    });
    var indent = body.match(/^ */)[0].length;
    lines.push({ no: no, indent: indent, text: body.slice(indent) });
  });

  // 文档标记：只保留第一个文档。
  while (lines.length && (lines[0].blank || lines[0].text === "---")) lines.shift();
  var end = lines.findIndex(function (line) {
    return line.text === "...";
  });
  if (end >= 0) lines = lines.slice(0, end);
  while (lines.length && lines[lines.length - 1].blank) lines.pop();
  if (!lines.length) return { ok: true, value: null };

  function blockScalar(startIndex, header, parentIndent, lineNo) {
    var chomp = header.indexOf("-") >= 0 ? "strip" : header.indexOf("+") >= 0 ? "keep" : "";
    var folded = header[0] === ">";
    var collected = [];
    var j = startIndex;
    while (j < lines.length && (lines[j].blank || lines[j].indent > parentIndent)) {
      collected.push(lines[j]);
      j += 1;
    }
    var indents = collected
      .filter(function (line) {
        return !line.blank;
      })
      .map(function (line) {
        return line.indent;
      });
    var base = indents.length ? Math.min.apply(null, indents) : parentIndent + 2;
    var body = collected.map(function (line) {
      return line.blank ? "" : line.text.slice(Math.max(0, line.indent - base));
    });
    var value;
    if (folded) {
      // 折叠标量：同一段落内的换行变空格，空行分段（一个空行 = 一个换行）。
      var paragraphs = [];
      var current = [];
      body.forEach(function (lineText) {
        if (lineText === "") {
          if (current.length) {
            paragraphs.push(current.join(" "));
            current = [];
          }
        } else {
          current.push(lineText);
        }
      });
      if (current.length) paragraphs.push(current.join(" "));
      value = paragraphs.join("\n");
    } else {
      value = body.join("\n");
    }
    if (chomp === "keep") value += "\n";
    else if (chomp === "") value = value.replace(/\n+$/, "") + (value ? "\n" : "");
    return { value: value, index: j, lineNo: lineNo };
  }

  function parseNode(index, indent) {
    while (index < lines.length && lines[index].blank) index += 1;
    var line = lines[index];
    if (!line) return { value: null, index: index };
    var text = line.text;
    if (text === "-" || text.startsWith("- ")) return parseSequence(index, indent);
    if (findColon(text) >= 0) return parseMapping(index, indent);
    if (text[0] === "[" || text[0] === "{") return { value: parseFlow(text, line.no), index: index + 1 };
    if (text[0] === "|" || text[0] === ">") {
      var block = blockScalar(index + 1, text, indent, line.no);
      return { value: block.value, index: block.index };
    }
    return { value: parseScalar(text), index: index + 1 };
  }

  function parseMapping(index, indent) {
    var obj = {};
    var i = index;
    while (i < lines.length) {
      var line = lines[i];
      if (line.blank) {
        i += 1;
        continue;
      }
      if (line.indent < indent) break;
      if (line.indent > indent) fail("缩进不一致（多出 " + (line.indent - indent) + " 个空格）", line.no, line.indent + 1);
      if (line.text === "-" || line.text.startsWith("- ")) break;
      var colon = findColon(line.text);
      if (colon < 0) fail("这里需要「键: 值」", line.no, 1);
      var rawKey = line.text.slice(0, colon).trim();
      if (!rawKey) fail("键不能为空", line.no, 1);
      var key = unquoteKey(rawKey);
      var rest = line.text.slice(colon + 1).trim();
      if (rest === "") {
        var next = i + 1;
        while (next < lines.length && lines[next].blank) next += 1;
        if (next < lines.length && lines[next].indent > indent) {
          var child = parseNode(next, lines[next].indent);
          obj[key] = child.value;
          i = child.index;
        } else {
          obj[key] = null;
          i = next;
        }
        continue;
      }
      if (rest[0] === "|" || rest[0] === ">") {
        var block = blockScalar(i + 1, rest, line.indent, line.no);
        obj[key] = block.value;
        i = block.index;
        continue;
      }
      if (rest[0] === "[" || rest[0] === "{") {
        obj[key] = parseFlow(rest, line.no);
        i += 1;
        continue;
      }
      obj[key] = parseScalar(rest);
      i += 1;
    }
    return { value: obj, index: i };
  }

  function parseSequence(index, indent) {
    var list = [];
    var i = index;
    while (i < lines.length) {
      var line = lines[i];
      if (line.blank) {
        i += 1;
        continue;
      }
      if (line.indent < indent) break;
      if (line.indent > indent) fail("缩进不一致（多出 " + (line.indent - indent) + " 个空格）", line.no, line.indent + 1);
      if (line.text !== "-" && !line.text.startsWith("- ")) break;
      var rest = line.text === "-" ? "" : line.text.slice(2).trim();
      if (rest === "") {
        var next = i + 1;
        while (next < lines.length && lines[next].blank) next += 1;
        if (next < lines.length && lines[next].indent > indent) {
          var child = parseNode(next, lines[next].indent);
          list.push(child.value);
          i = child.index;
        } else {
          list.push(null);
          i = next;
        }
        continue;
      }
      var virtualIndent = indent + 2;
      lines[i] = { no: line.no, indent: virtualIndent, text: rest };
      if (rest[0] === "|" || rest[0] === ">") {
        var block = blockScalar(i + 1, rest, line.indent, line.no);
        list.push(block.value);
        i = block.index;
        continue;
      }
      if (rest[0] === "[" || rest[0] === "{") {
        list.push(parseFlow(rest, line.no));
        i += 1;
        continue;
      }
      if (findColon(rest) >= 0 || rest === "-" || rest.startsWith("- ")) {
        var item = parseNode(i, virtualIndent);
        list.push(item.value);
        i = item.index;
        continue;
      }
      list.push(parseScalar(rest));
      i += 1;
    }
    return { value: list, index: i };
  }

  function unquoteKey(raw) {
    if (raw[0] === '"' && raw[raw.length - 1] === '"' && raw.length >= 2) return unquoteDouble(raw);
    if (raw[0] === "'" && raw[raw.length - 1] === "'" && raw.length >= 2) return unquoteSingle(raw);
    return raw;
  }

  try {
    var result = parseNode(0, 0);
    var restIndex = result.index;
    while (restIndex < lines.length && lines[restIndex].blank) restIndex += 1;
    if (restIndex < lines.length) {
      fail("第 " + lines[restIndex].no + " 行的缩进或内容无法解析", lines[restIndex].no, 1);
    }
    return { ok: true, value: result.value };
  } catch (error) {
    if (!(error instanceof YamlError)) throw error;
    return { ok: false, error: { message: error.message, line: error.line, column: error.column } };
  }
}

function scalarToYaml(value) {
  if (value === null || value === undefined) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "null";
  var text = String(value);
  if (!text) return '""';
  var needsQuote =
    UNSAFE_KEY_RE.test(text) ||
    /[:#\n\t"',[\]{}&*!|>%@`]/.test(text) ||
    /\s$/.test(text) ||
    NULL_WORDS.indexOf(text) >= 0 ||
    TRUE_WORDS.indexOf(text) >= 0 ||
    FALSE_WORDS.indexOf(text) >= 0 ||
    NUMBER_RE.test(text) ||
    /^(?:-|\?|:)$/.test(text);
  return needsQuote ? JSON.stringify(text) : text;
}

function keyToYaml(key) {
  var text = String(key);
  if (!text) return '""';
  var needsQuote = !PLAIN_SAFE_RE.test(text) || /^(?:true|false|null|~)$/i.test(text) || NUMBER_RE.test(text) || UNSAFE_KEY_RE.test(text);
  return needsQuote ? JSON.stringify(text) : text;
}

/** 值 → YAML 文本（块式，缩进 2 空格）。 */
function stringify(value) {
  var out = [];

  function emit(val, indent) {
    var pad = " ".repeat(indent);
    if (Array.isArray(val)) {
      if (!val.length) {
        out.push(pad + "[]");
        return;
      }
      val.forEach(function (item) {
        if (item !== null && typeof item === "object") {
          var nested = [];
          var saved = out;
          out = nested;
          emit(item, indent + 2);
          out = saved;
          var first = nested[0] !== undefined ? nested[0].slice(indent + 2) : "";
          out.push(pad + "- " + first);
          nested.slice(1).forEach(function (line) {
            out.push(line);
          });
        } else {
          out.push(pad + "- " + scalarToYaml(item));
        }
      });
      return;
    }
    if (val !== null && typeof val === "object") {
      var keys = Object.keys(val);
      if (!keys.length) {
        out.push(pad + "{}");
        return;
      }
      keys.forEach(function (key) {
        var child = val[key];
        if (child !== null && typeof child === "object") {
          out.push(pad + keyToYaml(key) + ":");
          emit(child, indent + 2);
        } else {
          out.push(pad + keyToYaml(key) + ": " + scalarToYaml(child));
        }
      });
      return;
    }
    out.push(pad + scalarToYaml(val));
  }

  emit(value, 0);
  return out.join("\n") + "\n";
}

module.exports = {
  parse: parse,
  stringify: stringify,
  parseScalar: parseScalar,
  stripComment: stripComment,
  findColon: findColon,
};
