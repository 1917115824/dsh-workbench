import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const table = require("../client/units/shared/table.cjs");

test("CSV 解析：引号、逗号与换行都在单元格内", () => {
  const text = 'name,note\n"张三, 李四","他说 ""你好""\n第二行"\n';
  const sheet = table.parseDelimited(text, { delimiter: "," });
  assert.equal(sheet.ok, true);
  assert.deepEqual(sheet.keys, ["name", "note"]);
  assert.equal(sheet.rows.length, 1);
  assert.equal(sheet.rows[0][0], "张三, 李四");
  assert.equal(sheet.rows[0][1], '他说 "你好"\n第二行');
});

test("CSV 生成：必要时加引号，往返一致", () => {
  const keys = ["a", "b", "c"];
  const rows = [["x,y", 'he said "hi"', "换行\n值"], ["普通", " 有空白 ", ""]];
  const text = table.formatDelimited(keys, rows, { delimiter: "," });
  assert.match(text, /^a,b,c\n/);
  assert.equal(text.includes('"x,y"'), true);
  assert.equal(text.includes('"he said ""hi"""'), true);
  const back = table.parseDelimited(text, { delimiter: "," });
  assert.deepEqual(back.rows, rows);
});

test("TSV：制表符分隔与 CSV 互转不改单元格内容", () => {
  const tsv = "name\tage\n张三\t18\n";
  const sheet = table.parseDelimited(tsv, { delimiter: "\t" });
  assert.deepEqual(sheet.rows, [["张三", "18"]]);
  const csv = table.formatDelimited(sheet.keys, sheet.rows, { delimiter: "," });
  assert.equal(csv, "name,age\n张三,18\n");
  const back = table.parseDelimited(csv, { delimiter: "," });
  const tsvAgain = table.formatDelimited(back.keys, back.rows, { delimiter: "\t" });
  assert.equal(tsvAgain, tsv);
});

test("JSON → 行：键取并集，缺失值补空串", () => {
  const rows = table.rowsFromJson([{ a: 1 }, { b: "x", a: 2 }]);
  assert.equal(rows.ok, true);
  assert.deepEqual(rows.keys, ["a", "b"]);
  assert.deepEqual(rows.rows, [
    ["1", ""],
    ["2", "x"],
  ]);
});

test("行 → JSON：数字/布尔/null/嵌套 JSON 还原", () => {
  const list = table.jsonFromRows(["n", "b", "z", "o"], [["18", "true", "null", '{"k":1}']]);
  assert.deepEqual(list, [{ n: 18, b: true, z: null, o: { k: 1 } }]);
});

test("异常：空文本、非对象数组、无表头时自动 col1", () => {
  assert.equal(table.parseDelimited("   ").ok, false);
  assert.equal(table.rowsFromJson([1, 2]).ok, false);
  assert.equal(table.rowsFromJson([]).ok, false);
  const sheet = table.parseDelimited("a,b\n1,2", { header: false });
  assert.deepEqual(sheet.keys, ["col1", "col2"]);
  assert.deepEqual(sheet.rows, [
    ["a", "b"],
    ["1", "2"],
  ]);
});

test("自定义分隔符与三字符上限由视图约束，这里校验多字符分隔符可用", () => {
  const text = "a||b\n1||2\n";
  const sheet = table.parseDelimited(text, { delimiter: "||" });
  assert.deepEqual(sheet.keys, ["a", "b"]);
  assert.deepEqual(sheet.rows, [["1", "2"]]);
});
