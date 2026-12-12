import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const bcrypt = require("bcryptjs");

test("bcryptjs 可用的 cost 与 $2b$ 前缀", () => {
  const hash = bcrypt.hashSync("secret", 4);
  assert.match(hash, /^\$2[aby]\$04\$/);
  assert.equal(bcrypt.compareSync("secret", hash), true);
  assert.equal(bcrypt.compareSync("wrong", hash), false);
});

test("同一口令两次哈希不同（随机盐），但都能校验通过", () => {
  const a = bcrypt.hashSync("同一口令", 4);
  const b = bcrypt.hashSync("同一口令", 4);
  assert.notEqual(a, b);
  assert.equal(bcrypt.compareSync("同一口令", a), true);
  assert.equal(bcrypt.compareSync("同一口令", b), true);
});

test("超过 72 字节的部分被截断", () => {
  const long = "a".repeat(100);
  const hash = bcrypt.hashSync(long, 4);
  assert.equal(bcrypt.compareSync("a".repeat(80), hash), true);
  assert.equal(bcrypt.compareSync("a".repeat(72), hash), true);
  assert.equal(bcrypt.compareSync("a".repeat(71), hash), false);
});
