"use strict";
/**
 * JSON 解析器：把文本解析成带 offset 的语法树，并按模式记录「修了什么」。
 *
 * 依赖 ./syntax.cjs 的公共基元；格式化与高亮在 engine.cjs，tokenizer 也在那边。
 */

var syntax = require("./syntax.cjs");
var LIMITS = syntax.LIMITS;
var NUMBER_STRICT = syntax.NUMBER_STRICT;
var NUMBER_STRICT_PREFIX = syntax.NUMBER_STRICT_PREFIX;
var NUMBER_LOOSE = syntax.NUMBER_LOOSE;
var ParseError = syntax.ParseError;
var isSpace = syntax.isSpace;
var lineOf = syntax.lineOf;

function Parser(text, mode) {
  this.t = text;
  this.i = 0;
  this.len = text.length;
  this.mode = mode === "strict" ? "strict" : mode === "jsonc" ? "jsonc" : "lenient";
  this.lenient = this.mode === "lenient";
  this.jsonc = this.mode === "jsonc";
  this.allowComments = this.lenient || this.jsonc;
  this.allowTrailing = this.lenient || this.jsonc;
  this.nodes = 0;
  this.repairs = [];
  this.stats = { bytes: text.length, maxDepth: 0 };
}

Parser.prototype.error = function (message) {
  throw new ParseError(message, this.i);
};

Parser.prototype.repair = function (kind, start, end, message) {
  // jsonc 里注释与尾逗号是规范允许的写法，不算「修复」；其余模式逐条记账。
  if (this.jsonc && (kind === "comment" || kind === "trailing-comma")) return;
  this.repairs.push({ kind: kind, start: start, end: end, message: message });
};

Parser.prototype.skipSpace = function () {
  var t = this.t;
  for (;;) {
    while (this.i < this.len && isSpace(t[this.i])) this.i += 1;
    if (!this.allowComments || t[this.i] !== "/") return;
    if (t[this.i + 1] === "/") {
      var start = this.i;
      while (this.i < this.len && t[this.i] !== "\n") this.i += 1;
      this.repair("comment", start, this.i, "忽略了行注释");
      continue;
    }
    if (t[this.i + 1] === "*") {
      var blockStart = this.i;
      var close = t.indexOf("*/", this.i + 2);
      if (close < 0) this.error("块注释没有闭合");
      this.i = close + 2;
      this.repair("comment", blockStart, this.i, "忽略了块注释");
      continue;
    }
    return;
  }
};

Parser.prototype.count = function (depth) {
  this.nodes += 1;
  if (this.nodes > LIMITS.nodes) this.error("节点数量超过上限（" + LIMITS.nodes + "）");
  if (depth > this.stats.maxDepth) this.stats.maxDepth = depth;
  if (depth > LIMITS.depth) this.error("JSON 嵌套超过 " + LIMITS.depth + " 层");
};

Parser.prototype.parseValue = function (depth) {
  this.skipSpace();
  if (this.i >= this.len) this.error("内容意外结束");
  this.count(depth);
  var ch = this.t[this.i];
  if (ch === "{") return this.parseObject(depth);
  if (ch === "[") return this.parseArray(depth);
  if (ch === '"') return this.parseString('"');
  if (ch === "'") {
    if (!this.lenient) this.error("JSON 字符串必须使用双引号");
    var singleStart = this.i;
    var single = this.parseString("'");
    this.repair("single-quote", singleStart, this.i, "单引号字符串改为双引号");
    return single;
  }
  if (ch === "-" || ch === "+" || (ch >= "0" && ch <= "9") || ch === ".") return this.parseNumber();
  if (ch === "t" || ch === "f" || ch === "n") {
    var word = this.readWord();
    if (word.text === "true") return { type: "bool", value: true, start: word.start, end: word.end };
    if (word.text === "false") return { type: "bool", value: false, start: word.start, end: word.end };
    if (word.text === "null") return { type: "null", value: null, start: word.start, end: word.end };
    if (this.lenient) {
      this.repair("bare-word", word.start, word.end, "未加引号的文本按字符串处理");
      return { type: "string", value: word.text, raw: word.text, start: word.start, end: word.end };
    }
    this.error("无法识别的字面量「" + word.text + "」");
  }
  if (this.lenient) {
    // NaN / Infinity / undefined 在宽容模式下转 null；单独扫标识符，避免整段解析失败。
    var ident = this.readWord();
    if (ident.text === "NaN" || ident.text === "Infinity" || ident.text === "undefined") {
      this.repair("nan", ident.start, ident.end, "「" + ident.text + "」不是合法 JSON，已按 null 处理");
      return { type: "null", value: null, start: ident.start, end: ident.end };
    }
    this.repair("bare-word", ident.start, ident.end, "未加引号的文本按字符串处理");
    return { type: "string", value: ident.text, raw: ident.text, start: ident.start, end: ident.end };
  }
  this.error("意外字符「" + ch + "」");
};

Parser.prototype.readWord = function () {
  var start = this.i;
  while (this.i < this.len && /[A-Za-z0-9_$]/.test(this.t[this.i])) this.i += 1;
  var text = this.t.slice(start, this.i);
  if (!text) this.error("意外字符「" + this.t[start] + "」");
  return { text: text, start: start, end: this.i };
};

Parser.prototype.parseNumber = function () {
  var start = this.i;
  var rest = this.t.slice(start);
  var strict = NUMBER_STRICT_PREFIX.exec(rest);
  var loose = strict ? strict : NUMBER_LOOSE.exec(rest);
  if (!loose) this.error("数字格式不正确");
  this.i = start + loose[0].length;
  var raw = loose[0];
  if (!strict) this.repair("number-format", start, this.i, "数字「" + raw + "」不是标准 JSON 写法，已规范化");
  var value = Number(raw.replace(/^\+/, ""));
  return { type: "number", value: value, raw: raw, start: start, end: this.i };
};

Parser.prototype.parseString = function (quote) {
  var start = this.i;
  this.i += 1;
  var out = "";
  var t = this.t;
  while (this.i < this.len) {
    var ch = t[this.i];
    if (ch === quote) {
      this.i += 1;
      return { type: "string", value: out, raw: t.slice(start, this.i), start: start, end: this.i };
    }
    if (ch === "\\") {
      var esc = t[this.i + 1];
      if (esc === undefined) this.error("字符串未闭合");
      if (esc === "u") {
        var hex = t.slice(this.i + 2, this.i + 6);
        if (!/^[0-9a-fA-F]{4}$/.test(hex)) this.error("\\u 转义需要 4 位十六进制");
        out += String.fromCharCode(parseInt(hex, 16));
        this.i += 6;
        continue;
      }
      var map = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t", "'": "'" };
      if (Object.prototype.hasOwnProperty.call(map, esc)) {
        out += map[esc];
        this.i += 2;
        continue;
      }
      if (this.lenient) {
        out += esc; // 宽容：未知转义只保留字符本身
        this.repair("escape", this.i, this.i + 2, "未知转义「\\" + esc + "」已按字面处理");
        this.i += 2;
        continue;
      }
      this.error("非法转义「\\" + esc + "」");
    }
    if (ch === "\n") this.error("字符串里出现未转义的换行");
    out += ch;
    this.i += 1;
  }
  this.i = start;
  this.error("字符串未闭合");
};

Parser.prototype.parseObject = function (depth) {
  var start = this.i;
  this.i += 1;
  var entries = [];
  var seen = Object.create(null);
  this.skipSpace();
  if (this.t[this.i] === "}") {
    this.i += 1;
    return { type: "object", entries: entries, start: start, end: this.i };
  }
  for (;;) {
    this.skipSpace();
    if (this.i >= this.len) this.error("对象没有闭合");
    var keyStart = this.i;
    var key;
    var keyRaw;
    var ch = this.t[this.i];
    if (ch === '"') {
      var keyNode = this.parseString('"');
      key = keyNode.value;
      keyRaw = keyNode.raw;
    } else if (ch === "'") {
      if (!this.lenient) this.error("键名必须使用双引号");
      var singleKey = this.parseString("'");
      key = singleKey.value;
      keyRaw = singleKey.raw;
      this.repair("single-quote", keyStart, singleKey.end, "单引号键名改为双引号");
    } else if (this.lenient && /[A-Za-z_$]/.test(ch || "")) {
      var word = this.readWord();
      key = word.text;
      keyRaw = word.text;
      this.repair("unquoted-key", word.start, word.end, "键名「" + key + "」补上了引号");
    } else {
      this.error("对象成员的键名必须是字符串");
    }
    this.skipSpace();
    if (this.t[this.i] !== ":") this.error("对象成员缺少冒号");
    this.i += 1;
    var value = this.parseValue(depth + 1);
    if (seen[key] !== undefined) {
      this.repair("duplicate-key", keyStart, value.end, "重复键「" + key + "」后者生效");
      entries[seen[key]].value = value;
    } else {
      seen[key] = entries.length;
      entries.push({ key: key, keyRaw: keyRaw, value: value, keyStart: keyStart });
    }
    this.skipSpace();
    ch = this.t[this.i];
    if (ch === ",") {
      var commaAt = this.i;
      this.i += 1;
      this.skipSpace();
      if (this.t[this.i] === "}") {
        if (!this.allowTrailing) this.error("对象末尾不允许出现逗号");
        this.repair("trailing-comma", commaAt, this.i, "去掉了对象末尾的逗号");
        this.i += 1;
        return { type: "object", entries: entries, start: start, end: this.i };
      }
      continue;
    }
    if (ch === "}") {
      this.i += 1;
      return { type: "object", entries: entries, start: start, end: this.i };
    }
    this.error("对象成员之间缺少逗号");
  }
};

Parser.prototype.parseArray = function (depth) {
  var start = this.i;
  this.i += 1;
  var items = [];
  this.skipSpace();
  if (this.t[this.i] === "]") {
    this.i += 1;
    return { type: "array", items: items, start: start, end: this.i };
  }
  for (;;) {
    items.push(this.parseValue(depth + 1));
    this.skipSpace();
    var ch = this.t[this.i];
    if (ch === ",") {
      var commaAt = this.i;
      this.i += 1;
      this.skipSpace();
      if (this.t[this.i] === "]") {
        if (!this.allowTrailing) this.error("数组末尾不允许出现逗号");
        this.repair("trailing-comma", commaAt, this.i, "去掉了数组末尾的逗号");
        this.i += 1;
        return { type: "array", items: items, start: start, end: this.i };
      }
      continue;
    }
    if (ch === "]") {
      this.i += 1;
      return { type: "array", items: items, start: start, end: this.i };
    }
    this.error("数组元素之间缺少逗号");
  }
};


module.exports = { Parser: Parser };
