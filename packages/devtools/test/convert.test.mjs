"use strict";
/**
 * 格式互转模型层测试：六种格式两两转换、表格选项与错误分支。
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const model = require("../client/units/convert/model.cjs");

function convert(from, to, text, opts) {
  return model.convert(from, to, text, opts || {});
}

test("六种格式都注册，目标列表排除自身", function () {
  assert.deepEqual(
    model.FORMATS.map(function (format) {
      return format.id;
    }),
    ["json", "yaml", "xml", "csv", "tsv", "txt"],
  );
  model.FORMATS.forEach(function (format) {
    var ids = model.targetsOf(format.id).map(function (item) {
      return item.id;
    });
    assert.equal(ids.length, 5);
    assert.equal(ids.indexOf(format.id), -1);
  });
});

test("JSON → YAML → JSON 往返结构不变", function () {
  var source = { name: "demo", list: [1, 2, 3], nested: { ok: true, nil: null } };
  var yaml = convert("json", "yaml", JSON.stringify(source));
  assert.equal(yaml.ok, true);
  var back = convert("yaml", "json", yaml.text);
  assert.equal(back.ok, true);
  assert.deepEqual(JSON.parse(back.text), source);
});

test("JSON 对象没有根元素名时自动套 <root>", function () {
  var out = convert("json", "xml", JSON.stringify({ name: "demo", count: 2 }));
  assert.equal(out.ok, true);
  assert.match(out.text, /^<root>/);
  assert.match(out.text, /<name>demo<\/name>/);
  var arrayOut = convert("json", "xml", JSON.stringify([{ a: 1 }]));
  assert.equal(arrayOut.ok, true);
  assert.match(arrayOut.text, /<root>\s*<a>1<\/a>\s*<\/root>/);
});

test("XML → JSON 保留属性与文本", function () {
  var out = convert("xml", "json", '<root><item id="7">hello</item></root>');
  assert.equal(out.ok, true);
  var value = JSON.parse(out.text);
  assert.equal(value.root.item["@id"], "7");
  assert.equal(value.root.item["#text"], "hello");
});

test("CSV ⇄ JSON 往返保留引号与逗号", function () {
  var rows = [
    { a: 1, b: "x,y" },
    { a: 2, b: 'say "hi"' },
  ];
  var csv = convert("json", "csv", JSON.stringify(rows));
  assert.equal(csv.ok, true);
  assert.match(csv.text, /"x,y"/);
  var back = convert("csv", "json", csv.text);
  assert.equal(back.ok, true);
  assert.deepEqual(JSON.parse(back.text), rows);
});

test("CSV ⇄ TSV 只换分隔符，内容不变", function () {
  var csv = "a,b\n1,2\n";
  var tsv = convert("csv", "tsv", csv);
  assert.equal(tsv.ok, true);
  assert.equal(tsv.text, "a\tb\n1\t2\n");
  var back = convert("tsv", "csv", tsv.text);
  assert.equal(back.ok, true);
  assert.equal(back.text, csv);
});

test("TXT 用指定分隔符，关闭表头自动 col1…", function () {
  var piped = convert("json", "txt", JSON.stringify([{ a: 1, b: 2 }]), { delimiter: "|" });
  assert.equal(piped.ok, true);
  assert.equal(piped.text, "a|b\n1|2\n");
  var noHeader = convert("txt", "json", "1|2", { delimiter: "|", header: false });
  assert.equal(noHeader.ok, true);
  assert.deepEqual(JSON.parse(noHeader.text), [{ col1: 1, col2: 2 }]);
});

test("错误分支：空输入、非法 JSON、表格目标需要对象数组", function () {
  assert.equal(convert("json", "yaml", "  ").error.message, "empty");
  assert.equal(convert("json", "yaml", "{bad}").ok, false);
  var primitives = convert("json", "csv", "[1,2,3]");
  assert.equal(primitives.ok, false);
  assert.equal(primitives.error.message, "need-objects");
  assert.equal(convert("xml", "json", "<a><b></a>").ok, false);
  assert.equal(convert("nope", "json", "{}").error.message, "unknown-format");
});
