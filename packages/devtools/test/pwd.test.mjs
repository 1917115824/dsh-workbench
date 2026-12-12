import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const gen = require("../client/units/pwd/gen.cjs");

function containsAny(text, pool) {
  for (const ch of text) if (pool.includes(ch)) return true;
  return false;
}

test("长度与字符集：每类至少出现一次", () => {
  const all = { lower: true, upper: true, digits: true, symbols: true };
  const out = gen.generate(40, all);
  assert.equal(out.ok, true);
  assert.equal(out.text.length, 40);
  for (const key of Object.keys(gen.SETS)) {
    assert.equal(containsAny(out.text, gen.SETS[key]), true, key + " 缺失");
  }
  const alphabet = Object.values(gen.SETS).join("").length;
  assert.equal(out.alphabet, alphabet);
  assert.equal(out.entropy, Math.round(40 * Math.log2(alphabet) * 10) / 10);
});

test("只选小写时结果只含小写字母", () => {
  const out = gen.generate(24, { lower: true, upper: false, digits: false, symbols: false });
  assert.equal(out.ok, true);
  assert.match(out.text, /^[a-z]{24}$/);
  assert.equal(out.entropy, Math.round(24 * Math.log2(26) * 10) / 10);
});

test("没有选中任何字符集时返回错误", () => {
  const out = gen.generate(12, { lower: false, upper: false, digits: false, symbols: false });
  assert.deepEqual(out, { ok: false, error: "no-charset" });
});

test("长度 1 与 512 均可用", () => {
  const opts = { lower: true, upper: true, digits: true, symbols: true };
  assert.equal(gen.generate(1, opts).text.length, 1);
  assert.equal(gen.generate(512, opts).text.length, 512);
});

test("两次生成结果不同、强度分级正确", () => {
  const opts = { lower: true, upper: true, digits: true, symbols: true };
  assert.notEqual(gen.generate(32, opts).text, gen.generate(32, opts).text);
  assert.equal(gen.strength(20), "weak");
  assert.equal(gen.strength(60), "medium");
  assert.equal(gen.strength(120), "strong");
});
