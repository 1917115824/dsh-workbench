"use strict";
/**
 * JSON 引擎的公共语法基元：限制常量、数字正则、解析错误与行列换算。
 *
 * 拆出本文件是为了把 tokenizer/parser 与格式化器分开，单文件保持在 600 行以内；
 * 三个模块都是纯函数，不碰 DOM，可以被 node:test 直接 require。
 */

var LIMITS = {
  depth: 128, // 语法树最大嵌套层数
  nodes: 200000, // 最多接受多少个节点，防卡死
  highlight: 200000, // 高亮扫描上限（字符）
  deepBytes: 200000, // 单个内嵌字符串做递归解析的长度上限
  deepDepth: 12, // 递归解析最多深入多少层
};

var NUMBER_STRICT = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
// 从文本流里截取一个数字时不能要求「一直到结尾」，所以另有一份前缀版本。
var NUMBER_STRICT_PREFIX = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/;
var NUMBER_LOOSE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;

function ParseError(message, offset) {
  this.name = "ParseError";
  this.message = message;
  this.offset = offset;
}
ParseError.prototype = Object.create(Error.prototype);

function isSpace(ch) {
  return ch === " " || ch === "\n" || ch === "\t" || ch === "\r" || ch === "\u000b" || ch === "\f" || ch === "\u00a0" || ch === "\ufeff";
}

function lineOf(text, offset) {
  var before = text.slice(0, offset);
  var line = before.split("\n").length;
  var lastBreak = before.lastIndexOf("\n");
  var column = offset - lastBreak;
  return { line: line, column: column };
}

module.exports = {
  LIMITS: LIMITS,
  NUMBER_STRICT: NUMBER_STRICT,
  NUMBER_STRICT_PREFIX: NUMBER_STRICT_PREFIX,
  NUMBER_LOOSE: NUMBER_LOOSE,
  ParseError: ParseError,
  isSpace: isSpace,
  lineOf: lineOf,
};
