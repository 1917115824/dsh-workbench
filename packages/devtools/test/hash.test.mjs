import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const digests = require("../client/units/hash/digests.cjs");
const enc = require("../client/units/hash/encode.cjs");

const NODE_ALGO = {
  md5: "md5",
  sha1: "sha1",
  sha224: "sha224",
  sha256: "sha256",
  sha384: "sha384",
  sha512: "sha512",
  ripemd160: "ripemd160",
};

function hexSum(id, text) {
  return digests.digestAll(text, "hex").find((row) => row.id === id).text;
}

const SAMPLES = ["", "abc", "中文 UTF-8 测试", "a".repeat(1000)];

test("八种摘要在多种输入（含中文与长文本）下与 node:crypto 一致", () => {
  for (const [id, algo] of Object.entries(NODE_ALGO)) {
    for (const text of SAMPLES) {
      const want = crypto.createHash(algo).update(text, "utf8").digest("hex");
      assert.equal(hexSum(id, text), want, `${id} / ${text.slice(0, 8)}`);
    }
  }
});

test("SHA3 使用 Keccak-512 填充（原站口径）", () => {
  assert.equal(
    hexSum("sha3", ""),
    "0eab42de4c3ceb9235fc91acffe746b29c29a8c366b7c60e4e67c466f36a4304c00fa9caf9d87976ba469bcbe06713b435f091ef2769fb160cdab33d3670680e",
  );
  assert.equal(
    hexSum("sha3", "abc"),
    "18587dc2ea106b9a1563e32b3312421ca164c7f1f07bc922a9c83d77cea3a1e5d0c69910739025372dc14ac9642629379540c17e2a65b19d77aa511a9d00bb96",
  );
});

test("HMAC 与 node:crypto 一致，中文密钥按 UTF-8 处理", () => {
  const msg = "The quick brown fox jumps over the lazy dog";
  for (const [id, algo] of Object.entries(NODE_ALGO)) {
    const want = crypto.createHmac(algo, "密钥 key").update(msg, "utf8").digest("hex");
    const row = digests.hmacAll(msg, "密钥 key", "hex").find((item) => item.id === id);
    assert.equal(row.text, want, id);
  }
});

test("输出编码：Base64 / Base64url / Binary 与字节一致", () => {
  const rows = digests.digestAll("abc", "hex");
  for (const row of rows) {
    const buf = Buffer.from(row.bytes);
    assert.equal(enc.base64(row.bytes), buf.toString("base64"), row.id);
    assert.equal(enc.base64url(row.bytes), buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), row.id);
    assert.equal(enc.binary(row.bytes).replace(/ /g, ""), buf.toString("binary").split("").map((ch) => ch.charCodeAt(0).toString(2).padStart(8, "0")).join(""), row.id);
  }
  assert.ok(enc.base64url(rows[0].bytes).indexOf("=") === -1);
});

test("输出长度：MD5 32 位、SHA512 128 位、Keccak 128 位十六进制字符", () => {
  const rows = digests.digestAll("abc", "hex");
  assert.equal(rows.find((row) => row.id === "md5").text.length, 32);
  assert.equal(rows.find((row) => row.id === "sha512").text.length, 128);
  assert.equal(rows.find((row) => row.id === "sha3").text.length, 128);
  assert.equal(rows.find((row) => row.id === "ripemd160").text.length, 40);
});

test("HMAC 密钥超过分组长度时先摘要再补位", () => {
  const longKey = "k".repeat(200);
  const want = crypto.createHmac("sha256", longKey).update("msg").digest("hex");
  const row = digests.hmacAll("msg", longKey, "hex").find((item) => item.id === "sha256");
  assert.equal(row.text, want);
});
