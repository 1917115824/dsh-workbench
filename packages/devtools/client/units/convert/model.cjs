"use strict";
/**
 * 格式互转的模型层：任意源格式先解析成统一模型，再序列化成目标格式。
 *
 * 模型只有两种：
 *   - { kind: "value", value }            —— JSON / YAML / XML 这类树状数据
 *   - { kind: "table", keys, rows }       —— CSV / TSV / TXT 这类按行按列的数据
 *
 * 跨类别转换时，表格模型用 jsonFromRows 变成「对象数组」再进 value，
 * value 变成表格时用 rowsFromJson 反推表头与行，因此六种格式两两可达。
 */
var yaml = require("./yaml.cjs");
var xml = require("../xml/xml.cjs");
var table = require("../shared/table.cjs");

var FORMATS = [
  { id: "json", label: "JSON", kind: "value" },
  { id: "yaml", label: "YAML", kind: "value" },
  { id: "xml", label: "XML", kind: "value" },
  { id: "csv", label: "CSV", kind: "table", delimiter: "," },
  { id: "tsv", label: "TSV", kind: "table", delimiter: "\t" },
  { id: "txt", label: "TXT", kind: "table", delimiter: null },
];

function byId(id) {
  for (var i = 0; i < FORMATS.length; i += 1) {
    if (FORMATS[i].id === id) return FORMATS[i];
  }
  return null;
}

/** 目标格式的表格参数；TXT 用用户指定的分隔符（默认英文逗号）。 */
function tableOptions(format, opts) {
  var options = opts || {};
  var delimiter = format.delimiter;
  if (delimiter === null) delimiter = trimmed(options.delimiter) || ",";
  return { delimiter: delimiter, quote: '"', header: options.header !== false };
}

function trimmed(value) {
  return typeof value === "string" ? value.slice(0, 3) : "";
}

/** XML → 统一的单键对象：{ 根元素名: 值 }。 */
function xmlModel(text) {
  var parsed = xml.parse(text);
  if (!parsed.ok) return parsed;
  var roots = parsed.doc.nodes.filter(function (node) {
    return node.type === "element";
  });
  if (roots.length !== 1) {
    return {
      ok: false,
      error: { message: "需要且只能有一个根元素，当前有 " + roots.length + " 个", line: 1, column: 1 },
    };
  }
  var value = {};
  value[roots[0].name] = xml.elementToValue(roots[0]);
  return { ok: true, value: value };
}

/**
 * 解析源文本。
 * @returns {{ok:true, model:object}|{ok:false, error:{message:string, line?:number, column?:number}}}
 */
function parseModel(formatId, text, opts) {
  var format = byId(formatId);
  if (!format) return { ok: false, error: { message: "unknown-format" } };
  var body = String(text === undefined || text === null ? "" : text);
  if (!body.trim()) return { ok: false, error: { message: "empty" } };

  if (format.kind === "table") {
    var sheet = table.parseDelimited(body, tableOptions(format, opts));
    if (!sheet.ok) return sheet;
    return { ok: true, model: { kind: "table", keys: sheet.keys, rows: sheet.rows } };
  }
  if (format.id === "json") {
    var value;
    try {
      value = JSON.parse(body);
    } catch (error) {
      return { ok: false, error: { message: error.message } };
    }
    return { ok: true, model: { kind: "value", value: value } };
  }
  if (format.id === "yaml") {
    var parsedYaml = yaml.parse(body);
    if (!parsedYaml.ok) return parsedYaml;
    return { ok: true, model: { kind: "value", value: parsedYaml.value } };
  }
  var parsedXml = xmlModel(body);
  if (!parsedXml.ok) return parsedXml;
  return { ok: true, model: { kind: "value", value: parsedXml.value } };
}

/**
 * 把模型序列化成目标格式。
 * @returns {{ok:true, text:string}|{ok:false, error:object}}
 */
function serializeModel(formatId, model, opts) {
  var format = byId(formatId);
  if (!format) return { ok: false, error: { message: "unknown-format" } };
  var value = model.kind === "value" ? model.value : table.jsonFromRows(model.keys, model.rows);

  if (format.kind === "table") {
    var sheet = model.kind === "table" ? { ok: true, keys: model.keys, rows: model.rows } : table.rowsFromJson(value);
    if (!sheet.ok) return sheet;
    return {
      ok: true,
      text: table.formatDelimited(sheet.keys, sheet.rows, tableOptions(format, opts)),
    };
  }
  if (format.id === "json") return { ok: true, text: JSON.stringify(value, null, 2) };
  if (format.id === "yaml") return { ok: true, text: yaml.stringify(value) };
  var out = xml.jsonToXml(value, { indent: 2 });
  // JSON 不是「单键对象」时自动套一层 <root>，否则常见对象无法转成 XML。
  if (!out.ok && value && typeof value === "object" && !isWrapped(value)) {
    var wrapped = {};
    wrapped.root = value;
    out = xml.jsonToXml(wrapped, { indent: 2 });
  }
  if (!out.ok) return out;
  return { ok: true, text: out.value };
}

/** 一步完成「源文本 → 目标格式文本」。 */
function convert(fromId, toId, text, opts) {
  var parsed = parseModel(fromId, text, opts);
  if (!parsed.ok) return parsed;
  return serializeModel(toId, parsed.model, opts);
}

/** 除源格式以外的全部可选目标。 */
function targetsOf(formatId) {
  return FORMATS.filter(function (format) {
    return format.id !== formatId;
  });
}


/** 已经是 { 根元素: ... } 单键对象时不再额外套 root。 */
function isWrapped(value) {
  if (Array.isArray(value)) return false;
  var keys = Object.keys(value);
  return keys.length === 1 && keys[0][0] !== "@" && keys[0] !== "#text";
}

module.exports = {
  FORMATS: FORMATS,
  byId: byId,
  targetsOf: targetsOf,
  parseModel: parseModel,
  serializeModel: serializeModel,
  convert: convert,
};
