"use strict";
/**
 * XML 解析与格式化引擎（devtools「XML 格式化」单元使用）。
 *
 * 只做开发者日常够用的一件事：把 XML 文本解析成带 offset 的节点树，再按缩进重排；
 * 不实现命名空间校验、DTD 校验与 XSLT。支持：
 *   - XML 声明（原样保留）、DOCTYPE、注释、CDATA、处理指令；
 *   - 属性（单/双引号）、自闭合标签、实体解码（含数字实体）；
 *   - 错误定位到 offset/行/列（标签不匹配、属性重复、未闭合等）。
 * 纯函数、零依赖、不碰 DOM，可被 node:test 直接 require。
 */

var NAME_RE = /^[A-Za-z_:][-A-Za-z0-9_:.]*/;
var NAME_FULL_RE = /^[A-Za-z_:][-A-Za-z0-9_:.]*$/;

var NAMED_ENTITIES = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'" };

function lineColumn(text, offset) {
  var before = text.slice(0, offset);
  var last = before.lastIndexOf("\n");
  return { line: before.split("\n").length, column: offset - last };
}

function XmlError(message, offset) {
  this.name = "XmlError";
  this.message = message;
  this.offset = offset;
}
XmlError.prototype = Object.create(Error.prototype);

function decodeEntities(raw) {
  if (raw.indexOf("&") < 0) return raw;
  return raw.replace(/&(#x?[0-9a-fA-F]+|[A-Za-z][A-Za-z0-9]*);/g, function (whole, body) {
    if (NAMED_ENTITIES[body]) return NAMED_ENTITIES[body];
    if (body[0] === "#") {
      var code = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      if (isFinite(code) && code >= 0 && code <= 0x10ffff) return String.fromCodePoint(code);
    }
    return whole;
  });
}

function escapeText(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(value) {
  return escapeText(value).replace(/"/g, "&quot;");
}

function parse(text) {
  var src = String(text == null ? "" : text).replace(/^\uFEFF/, "");
  var len = src.length;
  var i = 0;

  function place(offset) {
    return lineColumn(src, offset);
  }

  function fail(message, offset) {
    throw new XmlError(message, offset);
  }

  function skipSpace() {
    while (i < len && (src[i] === " " || src[i] === "\n" || src[i] === "\t" || src[i] === "\r")) i += 1;
  }

  /** 读一段文本节点（到下一个 `<` 为止），已解码实体。 */
  function readText() {
    var start = i;
    while (i < len && src[i] !== "<") i += 1;
    return { type: "text", value: decodeEntities(src.slice(start, i)), start: start, end: i };
  }

  function readComment() {
    var start = i;
    var end = src.indexOf("-->", i + 4);
    if (end < 0) fail("注释没有闭合（缺少 -->）", start);
    var node = { type: "comment", value: src.slice(i + 4, end), start: start, end: end + 3 };
    i = end + 3;
    return node;
  }

  function readCdata() {
    var start = i;
    var end = src.indexOf("]]>", i + 9);
    if (end < 0) fail("CDATA 没有闭合（缺少 ]]>）", start);
    var node = { type: "cdata", value: src.slice(i + 9, end), start: start, end: end + 3 };
    i = end + 3;
    return node;
  }

  function readProcessing() {
    var start = i;
    var end = src.indexOf("?>", i + 2);
    if (end < 0) fail("处理指令没有闭合（缺少 ?>）", start);
    var body = src.slice(i + 2, end);
    var node = { type: "pi", value: body, start: start, end: end + 2 };
    i = end + 2;
    return node;
  }

  function readDoctype() {
    var start = i;
    var depth = 0;
    while (i < len) {
      if (src[i] === "[") depth += 1;
      else if (src[i] === "]") depth -= 1;
      else if (src[i] === ">" && depth <= 0) {
        i += 1;
        return { type: "doctype", value: src.slice(start + 9, i - 1).trim(), start: start, end: i };
      }
      i += 1;
    }
    fail("DOCTYPE 没有闭合", start);
  }

  function readName() {
    var match = NAME_RE.exec(src.slice(i));
    if (!match) fail("这里需要标签名", i);
    i += match[0].length;
    return match[0];
  }

  function readAttrValue() {
    var quote = src[i];
    if (quote !== '"' && quote !== "'") fail("属性值必须用引号包起来", i);
    var start = i + 1;
    var end = src.indexOf(quote, start);
    if (end < 0) fail("属性值没有闭合", i);
    var raw = src.slice(start, end);
    i = end + 1;
    return decodeEntities(raw);
  }

  function readElement() {
    var start = i;
    i += 1; // 跳过 <
    var name = readName();
    var attrs = [];
    var seen = {};
    while (i < len) {
      skipSpace();
      if (src[i] === "/" && src[i + 1] === ">") {
        i += 2;
        return { type: "element", name: name, attrs: attrs, children: [], selfClosed: true, start: start, end: i };
      }
      if (src[i] === ">") {
        i += 1;
        break;
      }
      var attrName = readName();
      if (Object.prototype.hasOwnProperty.call(seen, attrName)) fail("属性重复：" + attrName, i);
      seen[attrName] = true;
      skipSpace();
      if (src[i] !== "=") fail("属性 " + attrName + " 缺少 =", i);
      i += 1;
      skipSpace();
      attrs.push({ name: attrName, value: readAttrValue() });
    }
    var children = [];
    while (i < len) {
      if (src[i] !== "<") {
        children.push(readText());
        continue;
      }
      if (src.startsWith("</", i)) {
        var closeStart = i;
        i += 2;
        var closeName = readName();
        skipSpace();
        if (src[i] !== ">") fail("结束标签没有闭合", i);
        i += 1;
        if (closeName !== name) fail("结束标签 </" + closeName + "> 与开始标签 <" + name + "> 不匹配", closeStart);
        return { type: "element", name: name, attrs: attrs, children: children, selfClosed: false, start: start, end: i };
      }
      if (src.startsWith("<!--", i)) {
        children.push(readComment());
        continue;
      }
      if (src.startsWith("<![CDATA[", i)) {
        children.push(readCdata());
        continue;
      }
      if (src.startsWith("<?", i)) {
        children.push(readProcessing());
        continue;
      }
      if (src.startsWith("<!", i)) {
        children.push(readDoctype());
        continue;
      }
      children.push(readElement());
    }
    fail("元素 <" + name + "> 没有闭合", start);
  }

  var doc = { prolog: "", nodes: [] };
  try {
    if (src.startsWith("<?xml", 0)) doc.prolog = readProcessing().value;
    while (i < len) {
      if (src[i] !== "<") {
        var text = readText();
        if (text.value.trim()) fail("根元素之外不能有文本", text.start);
        continue;
      }
      if (src.startsWith("<!--", i)) {
        doc.nodes.push(readComment());
        continue;
      }
      if (src.startsWith("<?", i)) {
        doc.nodes.push(readProcessing());
        continue;
      }
      if (src.startsWith("<!DOCTYPE", i)) {
        doc.nodes.push(readDoctype());
        continue;
      }
      if (src.startsWith("</", i)) fail("多余的结束标签", i);
      doc.nodes.push(readElement());
    }
    var roots = doc.nodes.filter(function (node) {
      return node.type === "element";
    });
    if (!roots.length) fail("没有找到根元素", 0);
    return { ok: true, doc: doc, root: roots[0] };
  } catch (error) {
    if (!(error instanceof XmlError)) throw error;
    var at = typeof error.offset === "number" ? error.offset : 0;
    var pos = place(at);
    return { ok: false, error: { message: error.message, offset: at, line: pos.line, column: pos.column } };
  }
}

function isTextOnly(node) {
  if (!node.children.length) return false;
  return node.children.every(function (child) {
    return child.type === "text";
  });
}

function textOf(node) {
  return node.children
    .map(function (child) {
      return child.type === "text" ? child.value : "";
    })
    .join("");
}

function openTag(node, indentText) {
  var tag = "<" + node.name;
  node.attrs.forEach(function (attr) {
    tag += " " + attr.name + '="' + escapeAttr(attr.value) + '"';
  });
  return tag;
}

/** 把节点树渲染成文本；minify 为真时完全去掉缩进与换行。 */
function render(nodes, indentUnit, level, minify, out) {
  nodes.forEach(function (node) {
    if (node.type === "comment") {
      if (!minify) out.push(indentUnit.repeat(level) + "<!--" + node.value + "-->");
      else out.push("<!--" + node.value + "-->");
      return;
    }
    if (node.type === "cdata") {
      if (!minify) out.push(indentUnit.repeat(level) + "<![CDATA[" + node.value + "]]>");
      else out.push("<![CDATA[" + node.value + "]]>");
      return;
    }
    if (node.type === "pi") {
      if (!minify) out.push(indentUnit.repeat(level) + "<?" + node.value + "?>");
      else out.push("<?" + node.value + "?>");
      return;
    }
    if (node.type === "doctype") {
      if (!minify) out.push(indentUnit.repeat(level) + "<!DOCTYPE " + node.value + ">");
      else out.push("<!DOCTYPE " + node.value + ">");
      return;
    }
    if (node.type === "text") {
      var text = node.value;
      if (minify) {
        if (text.trim()) out.push(text);
      } else if (text.trim()) out.push(indentUnit.repeat(level) + text.trim());
      return;
    }
    var open = openTag(node);
    if (node.selfClosed || !node.children.length) {
      out.push((minify ? "" : indentUnit.repeat(level)) + open + (node.selfClosed ? "/>" : "></" + node.name + ">"));
      return;
    }
    if (isTextOnly(node)) {
      out.push((minify ? "" : indentUnit.repeat(level)) + open + ">" + escapeText(textOf(node)) + "</" + node.name + ">");
      return;
    }
    out.push((minify ? "" : indentUnit.repeat(level)) + open + ">");
    if (!minify) {
      render(node.children, indentUnit, level + 1, minify, out);
      out.push(indentUnit.repeat(level) + "</" + node.name + ">");
    } else {
      render(node.children, indentUnit, level + 1, minify, out);
      out.push("</" + node.name + ">");
    }
  });
}

/** 格式化：返回 {ok, text} 或 {ok:false, error:{message,line,column}}。 */
function format(text, options) {
  var parsed = parse(text);
  if (!parsed.ok) return parsed;
  var opts = options || {};
  var indentUnit = opts.indent === "\t" ? "\t" : " ".repeat(Math.max(1, Math.min(8, Number(opts.indent) || 2)));
  var minify = Boolean(opts.minify);
  var out = [];
  if (parsed.doc.prolog) out.push("<?" + parsed.doc.prolog + "?>");
  parsed.doc.nodes.forEach(function (node) {
    if (node.type === "element") render([node], indentUnit, 0, minify, out);
    else if (node.type === "comment" || node.type === "doctype") render([node], indentUnit, 0, minify, out);
  });
  return { ok: true, text: out.join(minify ? "" : "\n") };
}

/** 元素 → JS 值：属性写成 @name，纯文本写成 #text，重复子标签合并成数组。 */
function elementToValue(node) {
  var attrs = node.attrs || [];
  var children = (node.children || []).filter(function (child) {
    return child.type === "element" || (child.type === "text" && child.value.trim());
  });
  if (!attrs.length && !children.length) return null;
  if (!attrs.length && children.length === 1 && children[0].type === "text") return children[0].value.trim();
  var obj = {};
  attrs.forEach(function (attr) {
    if (Object.prototype.hasOwnProperty.call(obj, "@" + attr.name)) return;
    obj["@" + attr.name] = attr.value;
  });
  var text = node.children
    .filter(function (child) {
      return child.type === "text";
    })
    .map(function (child) {
      return child.value;
    })
    .join("")
    .trim();
  if (text && !children.some(function (child) { return child.type === "element"; })) obj["#text"] = text;
  children.forEach(function (child) {
    if (child.type !== "element") return;
    var value = elementToValue(child);
    if (Object.prototype.hasOwnProperty.call(obj, child.name)) {
      if (!Array.isArray(obj[child.name])) obj[child.name] = [obj[child.name]];
      obj[child.name].push(value);
    } else {
      obj[child.name] = value;
    }
  });
  if (text && children.some(function (child) { return child.type === "element"; })) obj["#text"] = text;
  return obj;
}

/** XML → JSON 文本。 */
function xmlToJson(text, options) {
  var parsed = parse(text);
  if (!parsed.ok) return parsed;
  var roots = parsed.doc.nodes.filter(function (node) {
    return node.type === "element";
  });
  if (roots.length !== 1) {
    return { ok: false, error: { message: "需要且只能有一个根元素，当前有 " + roots.length + " 个", offset: 0, line: 1, column: 1 } };
  }
  var value = {};
  value[roots[0].name] = elementToValue(roots[0]);
  var indent = Math.max(1, Math.min(8, Number(options && options.indent) || 2));
  return { ok: true, value: JSON.stringify(value, null, indent) };
}

function scalarText(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "object") return "";
  return String(value);
}

function buildElement(name, value, indentUnit, level, out) {
  var pad = indentUnit.repeat(level);
  if (Array.isArray(value)) {
    value.forEach(function (item) {
      buildElement(name, item, indentUnit, level, out);
    });
    return;
  }
  if (value === null || value === undefined) {
    out.push(pad + "<" + name + "/>");
    return;
  }
  if (typeof value !== "object") {
    out.push(pad + "<" + name + ">" + escapeText(scalarText(value)) + "</" + name + ">");
    return;
  }
  var attrs = "";
  var inner = [];
  Object.keys(value).forEach(function (key) {
    if (key === "#text") {
      inner.push({ text: scalarText(value[key]) });
    } else if (key[0] === "@") {
      attrs += " " + key.slice(1) + '="' + escapeAttr(scalarText(value[key])) + '"';
    } else if (!NAME_FULL_RE.test(key)) {
      throw new Error("子标签名不合法：" + key);
    } else {
      inner.push({ name: key, value: value[key] });
    }
  });
  if (!inner.length) {
    out.push(pad + "<" + name + attrs + "/>");
    return;
  }
  var onlyText = inner.length === 1 && inner[0].text !== undefined;
  if (onlyText) {
    out.push(pad + "<" + name + attrs + ">" + escapeText(inner[0].text) + "</" + name + ">");
    return;
  }
  out.push(pad + "<" + name + attrs + ">");
  inner.forEach(function (item) {
    if (item.text !== undefined) {
      if (item.text) out.push(pad + indentUnit + escapeText(item.text));
    } else {
      buildElement(item.name, item.value, indentUnit, level + 1, out);
    }
  });
  out.push(pad + "</" + name + ">");
}

/** JSON → XML 文本。顶层必须是单键对象（键即根元素名）。 */
function jsonToXml(value, options) {
  var indentUnit = (options && options.indent) === "\t" ? "\t" : " ".repeat(Math.max(1, Math.min(8, Number(options && options.indent) || 2)));
  var keys = value && typeof value === "object" && !Array.isArray(value) ? Object.keys(value) : [];
  if (keys.length !== 1 || keys[0][0] === "@" || keys[0] === "#text") {
    return { ok: false, error: { message: "JSON 顶层需要一个根元素名，例如 {\"root\": {...}}", offset: 0, line: 1, column: 1 } };
  }
  try {
    var out = [];
    buildElement(keys[0], value[keys[0]], indentUnit, 0, out);
    return { ok: true, value: out.join("\n") };
  } catch (error) {
    return { ok: false, error: { message: error.message, offset: 0, line: 1, column: 1 } };
  }
}

module.exports = {
  parse: parse,
  format: format,
  xmlToJson: xmlToJson,
  jsonToXml: jsonToXml,
  elementToValue: elementToValue,
  decodeEntities: decodeEntities,
  escapeText: escapeText,
  escapeAttr: escapeAttr,
  lineColumn: lineColumn,
};
