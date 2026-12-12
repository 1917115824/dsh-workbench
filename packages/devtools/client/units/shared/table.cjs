"use strict";
/**
 * 表格互转内核：JSON（对象数组）↔ 分隔符文本（CSV / TXT 共用）。
 *
 * - 解析按 RFC 4180 处理双引号：字段用 `"` 包裹、内部 `""` 转义、可含分隔符与换行。
 * - 生成时只在必要时加引号（含分隔符 / 引号 / 换行 / 首尾空白），减少无谓的引号。
 * - 单元格回填时做轻量类型还原：数字、true/false、null、以及 `{...}`/`[...]` 的 JSON。
 */

/**
 * 把单元格文本还原成 JSON 值。
 * @param {string} word
 */
function coerce(word) {
  if (word === "") return null;
  if (word === "null") return null;
  if (word === "true") return true;
  if (word === "false") return false;
  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(word)) return Number(word);
  var first = word.charAt(0);
  if (first === "{" || first === "[") {
    try {
      return JSON.parse(word);
    } catch (err) {
      return word;
    }
  }
  return word;
}

/**
 * 把 JSON 值写成单元格文本。
 * @param {any} value
 */
function cell(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  try {
    return JSON.stringify(value);
  } catch (err) {
    return String(value);
  }
}

/**
 * 解析分隔符文本。首行默认作为字段名。
 * @param {string} text
 * @param {{delimiter?: string, quote?: string, header?: boolean}} opts
 * @returns {{ok: true, keys: string[], rows: string[][]} | {ok: false, error: {message: string, line: number}}}
 */
function parseDelimited(text, opts) {
  var options = opts || {};
  var delimiter = options.delimiter === undefined ? "," : options.delimiter;
  var quote = options.quote === undefined ? '"' : options.quote;
  var header = options.header !== false;
  var body = String(text === undefined || text === null ? "" : text);
  if (!body.trim()) return { ok: false, error: { message: "empty", line: 0 } };
  if (!delimiter) return { ok: false, error: { message: "no-delimiter", line: 0 } };

  var records = [];
  var record = [];
  var field = "";
  var line = 1;
  var i = 0;
  while (i < body.length) {
    var ch = body.charAt(i);
    if (ch === quote) {
      // 引号包裹的字段：读到成对的引号为止。
      i += 1;
      while (i < body.length) {
        var c = body.charAt(i);
        if (c === quote) {
          if (body.charAt(i + 1) === quote) {
            field += quote;
            i += 2;
            continue;
          }
          i += 1;
          break;
        }
        if (c === "\n") line += 1;
        field += c;
        i += 1;
      }
      continue;
    }
    if (body.startsWith(delimiter, i)) {
      record.push(field);
      field = "";
      i += delimiter.length;
      continue;
    }
    if (ch === "\r" && body.charAt(i + 1) === "\n") {
      record.push(field);
      records.push(record);
      record = [];
      field = "";
      line += 1;
      i += 2;
      continue;
    }
    if (ch === "\n") {
      record.push(field);
      records.push(record);
      record = [];
      field = "";
      line += 1;
      i += 1;
      continue;
    }
    field += ch;
    i += 1;
  }
  if (field !== "" || record.length > 0) {
    record.push(field);
    records.push(record);
  }

  // 去掉纯空行（字段全空的行不算数据）。
  records = records.filter(function (row) {
    return row.some(function (word) {
      return word !== "";
    });
  });
  if (records.length === 0) return { ok: false, error: { message: "empty", line: 0 } };

  var keys;
  var rows;
  if (header) {
    keys = records[0];
    rows = records.slice(1);
  } else {
    keys = records[0].map(function (_, index) {
      return "col" + (index + 1);
    });
    rows = records;
  }
  return { ok: true, keys: keys, rows: rows };
}

/**
 * 把记录写成文本；quote 为空字符串时不做引号转义。
 * @param {string[]} keys
 * @param {Array<Array<any>>} rows
 * @param {{delimiter?: string, quote?: string, header?: boolean}} opts
 */
function formatDelimited(keys, rows, opts) {
  var options = opts || {};
  var delimiter = options.delimiter === undefined ? "," : options.delimiter;
  var quote = options.quote === undefined ? '"' : options.quote;
  var header = options.header !== false;
  var lines = [];
  var needToQuote = function (text) {
    if (!quote) return false;
    if (text.indexOf(delimiter) >= 0) return true;
    if (text.indexOf(quote) >= 0) return true;
    if (text.indexOf("\n") >= 0 || text.indexOf("\r") >= 0) return true;
    return text !== text.trim();
  };
  var encode = function (value) {
    var text = cell(value);
    if (!needToQuote(text)) return text;
    return quote + text.split(quote).join(quote + quote) + quote;
  };
  if (header) {
    lines.push(
      keys
        .map(encode)
        .join(delimiter),
    );
  }
  (rows || []).forEach(function (row) {
    lines.push(
      (row || [])
        .map(encode)
        .join(delimiter),
    );
  });
  return lines.join("\n") + "\n";
}

/**
 * JSON（对象数组 / 单个对象 / 对象数组里再嵌套）→ 行记录。
 * 键取所有对象的并集（按首次出现顺序）。
 */
function rowsFromJson(value) {
  var list;
  if (Array.isArray(value)) list = value;
  else if (value && typeof value === "object") list = [value];
  else return { ok: false, error: { message: "need-array" } };
  if (list.length === 0) return { ok: false, error: { message: "empty-array" } };
  if (
    !list.every(function (item) {
      return item && typeof item === "object" && !Array.isArray(item);
    })
  ) {
    return { ok: false, error: { message: "need-objects" } };
  }
  var keys = [];
  var seen = Object.create(null);
  list.forEach(function (item) {
    Object.keys(item).forEach(function (key) {
      if (!seen[key]) {
        seen[key] = true;
        keys.push(key);
      }
    });
  });
  var rows = list.map(function (item) {
    return keys.map(function (key) {
      return cell(item[key]);
    });
  });
  return { ok: true, keys: keys, rows: rows };
}

/**
 * 行记录 → JSON 对象数组（单元格做类型还原）。
 * @param {string[]} keys
 * @param {string[][]} rows
 */
function jsonFromRows(keys, rows) {
  return (rows || []).map(function (row) {
    var out = {};
    keys.forEach(function (key, index) {
      var word = row[index] === undefined ? "" : row[index];
      if (word === "" && index >= row.length) return;
      Object.defineProperty(out, key, {
        value: coerce(word),
        enumerable: true,
        writable: true,
        configurable: true,
      });
    });
    return out;
  });
}

module.exports = {
  coerce: coerce,
  cell: cell,
  parseDelimited: parseDelimited,
  formatDelimited: formatDelimited,
  rowsFromJson: rowsFromJson,
  jsonFromRows: jsonFromRows,
};
