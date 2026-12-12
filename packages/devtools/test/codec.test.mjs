import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const codec = require("../client/units/encoding/codec.cjs");

test("Base64：ASCII 往返", () => {
  const encoded = codec.base64Encode("hello world");
  assert.equal(encoded, "aGVsbG8gd29ybGQ=");
  assert.equal(codec.base64Decode(encoded), "hello world");
});

test("Base64：UTF-8 中文往返", () => {
  const text = "开发者工具 ✓";
  const encoded = codec.base64Encode(text);
  assert.equal(codec.base64Decode(encoded), text);
});

test("Base64URL：无填充且 URL 安全", () => {
  const encoded = codec.base64Encode("subject?=ok", true);
  assert.ok(!/[+/=]/.test(encoded));
  assert.equal(codec.base64Decode(encoded, true), "subject?=ok");
});

test("Base64：非法输入抛错，由 convert 转成错误", () => {
  assert.throws(() => codec.base64Decode("!!!not-base64!!!"));
  const out = codec.convert("base64", "decode", "!!!");
  assert.equal(out.ok, false);
  assert.ok(out.error.length > 0);
});

test("Hex：往返，非法输入抛错", () => {
  const encoded = codec.hexEncode("abc");
  assert.equal(encoded, "616263");
  assert.equal(codec.hexDecode(encoded), "abc");
  assert.throws(() => codec.hexDecode("zz"));
  assert.throws(() => codec.hexDecode("abc"), /长度|length/);
});

test("URL 编码：往返一致，坏转义抛错", () => {
  const text = "https://例子.com/a b?x=1&y=2";
  assert.equal(codec.urlDecode(codec.urlEncode(text)), text);
  assert.throws(() => codec.urlDecode("%E0%A4%A"));
  const out = codec.convert("url", "decode", "%E0%A4%A");
  assert.equal(out.ok, false);
});

test("HTML 实体：编码与解码，含数字实体", () => {
  const encoded = codec.htmlEncode('<a href="x">"&\'</a>');
  assert.equal(encoded, "&lt;a href=&quot;x&quot;&gt;&quot;&amp;&#39;&lt;/a&gt;");
  assert.equal(codec.htmlDecode(encoded), '<a href="x">"&\'</a>');
  assert.equal(codec.htmlDecode("&#65;&#x42;&nbsp;"), "AB\u00a0");
});

test("convert：编解码方向与错误透传", () => {
  assert.deepEqual(codec.convert("base64", "encode", "hi"), { ok: true, text: "aGk=" });
  assert.deepEqual(codec.convert("base64url", "encode", "hi"), { ok: true, text: "aGk" });
  assert.deepEqual(codec.convert("base64", "decode", "aGk="), { ok: true, text: "hi" });
  const bad = codec.convert("hex", "decode", "zz");
  assert.equal(bad.ok, false);
  assert.ok(bad.error.length > 0);
});
