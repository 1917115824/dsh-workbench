import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const yaml = require("../client/units/convert/yaml.cjs");

test("YAML：块映射与块序列", () => {
  const out = yaml.parse("name: demo\nlist:\n  - a\n  - b\nnest:\n  k: 1\n  flag: true\n  nil: ~\n");
  assert.equal(out.ok, true);
  assert.deepEqual(out.value, { name: "demo", list: ["a", "b"], nest: { k: 1, flag: true, nil: null } });
});

test("YAML：流式数组与对象", () => {
  const out = yaml.parse('tags: [a, "b c", 3]\nmeta: {x: 1, y: "z"}\n');
  assert.equal(out.ok, true);
  assert.deepEqual(out.value, { tags: ["a", "b c", 3], meta: { x: 1, y: "z" } });
});

test("YAML：注释、单双引号与转义", () => {
  const out = yaml.parse("a: 'it''s' # 注释\nb: \"line\\nbreak\"\n");
  assert.equal(out.ok, true);
  assert.deepEqual(out.value, { a: "it's", b: "line\nbreak" });
});

test("YAML：块标量 | 与 >", () => {
  const literal = yaml.parse("t: |\n  line1\n  line2\n");
  assert.equal(literal.ok, true);
  assert.equal(literal.value.t, "line1\nline2\n");
  const folded = yaml.parse("t: >\n  a\n  b\n\n  c\n");
  assert.equal(folded.ok, true);
  assert.equal(folded.value.t, "a b\nc\n");
});

test("YAML：标量类型推断", () => {
  const out = yaml.parse("n: 42\nf: 1.5\ne: 1e3\nt: true\nz: null\ns: 007x\n");
  assert.equal(out.ok, true);
  assert.deepEqual(out.value, { n: 42, f: 1.5, e: 1000, t: true, z: null, s: "007x" });
});

test("YAML：缩进不一致报错并带行号", () => {
  const out = yaml.parse("a: 1\n  b: 2\n");
  assert.equal(out.ok, false);
  assert.equal(out.error.line, 2);
  assert.ok(out.error.message.includes("缩进"));
});

test("YAML：锚点与别名明确报不支持", () => {
  const out = yaml.parse("a: &x 1\nb: *x\n");
  assert.equal(out.ok, false);
  assert.ok(out.error.message.includes("锚点"));
});

test("YAML 输出：块式缩进与必要的引号", () => {
  const text = yaml.stringify({ name: "demo", list: ["a", 1], nested: { s: "true", empty: "", multi: "a: b" } });
  assert.equal(
    text,
    'name: demo\nlist:\n  - a\n  - 1\nnested:\n  s: "true"\n  empty: ""\n  multi: "a: b"\n',
  );
});

test("YAML 往返：对象与数组结构不变", () => {
  const value = { root: { list: [{ a: 1 }, { b: [true, null] }], text: "多行\n内容" } };
  const parsed = yaml.parse(yaml.stringify(value));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.value, value);
});
