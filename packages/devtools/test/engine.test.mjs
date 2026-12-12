import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const engine = require("../client/units/json/engine.cjs");

const SAMPLE = '{"a":1,"b":{"c":2},"d":[3,4]}';

test("严格模式格式化：2 空格缩进、键序不变、无多余空行", () => {
  const out = engine.formatText(SAMPLE, { mode: "strict", indent: 2 });
  assert.equal(out.ok, true);
  assert.equal(
    out.text,
    ['{', '  "a": 1,', '  "b": {', '    "c": 2', '  },', '  "d": [', "    3,", "    4", "  ]", "}"].join("\n"),
  );
  assert.deepEqual(out.value, { a: 1, b: { c: 2 }, d: [3, 4] });
  assert.deepEqual(out.repairs, []);
});

test("缩进：4 空格与 Tab", () => {
  const four = engine.formatText('{"a":[1]}', { mode: "strict", indent: 4 });
  assert.equal(four.text, '{\n    "a": [\n        1\n    ]\n}');
  const tab = engine.formatText('{"a":[1]}', { mode: "strict", indent: "tab" });
  assert.equal(tab.text, '{\n\t"a": [\n\t\t1\n\t]\n}');
});

test("严格模式：尾逗号与注释都报错，并给出行列", () => {
  const trailing = engine.formatText('{"a":1,}', { mode: "strict" });
  assert.equal(trailing.ok, false);
  assert.equal(trailing.error.line, 1);
  assert.ok(trailing.error.column > 0);
  assert.ok(trailing.error.message.length > 0);

  const comment = engine.formatText('{"a":1} // x', { mode: "strict" });
  assert.equal(comment.ok, false);
});

test("JSONC 模式：注释与尾逗号合法且不计修复", () => {
  const out = engine.formatText('{\n  // 注释\n  "a": 1,\n}', { mode: "jsonc", indent: 2 });
  assert.equal(out.ok, true);
  assert.deepEqual(out.repairs, []);
  assert.deepEqual(out.value, { a: 1 });
  assert.ok(!out.text.includes("//"), "格式化输出不应保留注释");
});

test("宽容模式：自动修尾逗号 / 单引号 / 无引号键 / 注释，并列出修复", () => {
  const out = engine.formatText("{a:1, b:'x', c:[1,2,],}", { mode: "lenient", indent: 2 });
  assert.equal(out.ok, true);
  assert.deepEqual(out.value, { a: 1, b: "x", c: [1, 2] });
  const kinds = new Set(out.repairs.map((item) => item.kind));
  assert.ok(kinds.has("unquoted-key"));
  assert.ok(kinds.has("single-quote"));
  assert.ok(kinds.has("trailing-comma"));
  out.repairs.forEach((item) => {
    assert.equal(typeof item.start, "number");
    assert.equal(typeof item.end, "number");
    assert.ok(item.message.length > 0);
  });
});

test("宽容模式：顶层多值合并为数组", () => {
  const out = engine.formatText("{a:1},b:[1,2]", { mode: "lenient" });
  assert.equal(out.ok, true);
  assert.deepEqual(out.value, [{ a: 1 }, [1, 2]]);
  assert.ok(out.repairs.some((item) => item.kind === "multi-value"));
});

test("纯文本按原样镜像，不当作错误", () => {
  const out = engine.formatText("hello world", { mode: "lenient" });
  assert.equal(out.ok, true);
  assert.equal(out.text, "hello world");
  assert.ok(out.repairs.some((item) => item.kind === "plain-text"));
});

test("空输入返回 empty，不抛错", () => {
  const out = engine.parse("   ");
  assert.equal(out.ok, false);
  assert.equal(out.empty, true);
  assert.equal(out.error, null);
});

test("Minify 去掉所有空白，Stringify/Unescape 可往返", () => {
  const mini = engine.minifyText('{"a": 1, "b": [2, 3]}', { mode: "strict" });
  assert.equal(mini.ok, true);
  assert.equal(mini.text, '{"a":1,"b":[2,3]}');

  const str = engine.stringifyText(SAMPLE, { mode: "strict" });
  assert.equal(str.ok, true);
  const quoted = str.text;
  assert.equal(quoted[0], '"');
  assert.equal(JSON.parse(quoted).length > 0, true);

  const back = engine.unescapeText(quoted);
  assert.equal(back.ok, true);
  assert.deepEqual(JSON.parse(back.text), { a: 1, b: { c: 2 }, d: [3, 4] });
});

test("Unescape 对非字符串字面量给出错误", () => {
  const out = engine.unescapeText('{"a":1}');
  assert.equal(out.ok, false);
  assert.ok(out.error.message.length > 0);
});

test("DeepParse 递归解析内嵌 JSON 字符串", () => {
  const source = JSON.stringify({ payload: JSON.stringify({ x: 1, y: [2, 3] }) });
  const out = engine.deepParseText(source, { indent: 2 });
  assert.equal(out.ok, true);
  assert.deepEqual(out.value.payload, { x: 1, y: [2, 3] });
  assert.equal(out.count, 1);
  assert.equal(out.depth, 1);
});

test("DeepParse 不碰普通字符串", () => {
  const out = engine.deepParseText('{"s":"hello"}');
  assert.equal(out.count, 0);
  assert.deepEqual(out.value, { s: "hello" });
});

test("__proto__ 键不会污染原型", () => {
  const out = engine.formatText('{"__proto__":{"polluted":true},"a":2}', { mode: "strict" });
  assert.equal(out.ok, true);
  assert.equal(Object.getPrototypeOf(out.value), Object.prototype);
  assert.equal(Object.prototype.polluted, undefined);
  assert.equal(Object.prototype.hasOwnProperty.call(out.value, "__proto__"), true);
});

test("数字保留原文写法（不因浮点丢失精度）", () => {
  const out = engine.minifyText('{"a": 1.0, "b": 1e+30, "c": 123456789012345678901234567890}', { mode: "strict" });
  assert.equal(out.ok, true);
  assert.equal(out.text, '{"a":1.0,"b":1e+30,"c":123456789012345678901234567890}');
});

test("深嵌套超限时报错而不是栈溢出", () => {
  let text = "0";
  for (let i = 0; i < engine.LIMITS.depth + 5; i += 1) text = "[" + text + "]";
  const out = engine.parse(text, { mode: "strict" });
  assert.equal(out.ok, false);
  assert.ok(out.error.message.length > 0);
});

test("tokenize 给出行内 token 类型，供高亮使用", () => {
  const tokens = engine.tokenize('{"a": 1, "b": "x"}');
  const types = tokens.map((token) => token.type);
  assert.ok(types.includes("key"));
  assert.ok(types.includes("number"));
  assert.ok(types.includes("string"));
  assert.ok(types.includes("punct"));
});
