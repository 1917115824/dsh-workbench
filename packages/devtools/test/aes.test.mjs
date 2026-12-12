import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const openssl = require("../client/units/aes/openssl.cjs");
const des3 = require("../client/units/aes/des.cjs");

/** 用 node:crypto 复刻 EVP_BytesToKey（MD5、1 次迭代）。 */
function derive(password, salt, keyLen, ivLen) {
  const chunks = [];
  let prev = Buffer.alloc(0);
  let total = 0;
  while (total < keyLen + ivLen) {
    prev = crypto.createHash("md5").update(Buffer.concat([prev, Buffer.from(password, "utf8"), salt])).digest();
    chunks.push(prev);
    total += prev.length;
  }
  const all = Buffer.concat(chunks);
  return { key: all.subarray(0, keyLen), iv: all.subarray(keyLen, keyLen + ivLen) };
}

test("AES-256-CBC 与 OpenSSL 带盐格式互通（我方加密 → node 解密）", async () => {
  const result = await openssl.encrypt("aes-256-cbc", "secret", "hello 中文 AES");
  assert.equal(result.ok, true);
  const raw = Buffer.from(result.text, "base64");
  assert.equal(raw.subarray(0, 8).toString("latin1"), "Salted__");
  const salt = raw.subarray(8, 16);
  const body = raw.subarray(16);
  const { key, iv } = derive("secret", salt, 32, 16);
  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
  const plain = Buffer.concat([decipher.update(body), decipher.final()]).toString("utf8");
  assert.equal(plain, "hello 中文 AES");
});

test("node 加密的 OpenSSL 密文能被本单元解开", async () => {
  const salt = crypto.randomBytes(8);
  const { key, iv } = derive("密码 pass", salt, 32, 16);
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  const body = Buffer.concat([cipher.update("来自 node 的密文", "utf8"), cipher.final()]);
  const payload = Buffer.concat([Buffer.from("Salted__", "latin1"), salt, body]).toString("base64");
  const result = await openssl.decrypt("aes-256-cbc", "密码 pass", payload);
  assert.equal(result.ok, true);
  assert.equal(result.text, "来自 node 的密文");
});

test("随机 salt：同一明文两次加密密文不同、都能解开", async () => {
  const a = await openssl.encrypt("aes-256-cbc", "pw", "same");
  const b = await openssl.encrypt("aes-256-cbc", "pw", "same");
  assert.notEqual(a.text, b.text);
  assert.equal((await openssl.decrypt("aes-256-cbc", "pw", a.text)).text, "same");
  assert.equal((await openssl.decrypt("aes-256-cbc", "pw", b.text)).text, "same");
});

test("错误口令解密失败而不是返回乱码", async () => {
  const result = await openssl.encrypt("aes-256-cbc", "right", "secret message");
  const bad = await openssl.decrypt("aes-256-cbc", "wrong", result.text);
  assert.equal(bad.ok, false);
});

test("空口令不启动加解密", async () => {
  assert.equal((await openssl.encrypt("aes-256-cbc", "", "x")).ok, false);
  assert.equal((await openssl.decrypt("aes-256-cbc", "", "U2FsdGVkX18=")).ok, false);
});

test("3DES-CBC 与 node:crypto 的 des-ede3-cbc 一致", async () => {
  const key = Buffer.from("0123456789abcdefghijklmn", "utf8");
  const iv = Buffer.from("12345678", "utf8");
  const data = Buffer.from("3des 中文", "utf8");
  const cipher = crypto.createCipheriv("des-ede3-cbc", key, iv);
  const want = Buffer.concat([cipher.update(data), cipher.final()]);
  const got = Buffer.from(des3.des3Cbc(new Uint8Array(data), new Uint8Array(key), new Uint8Array(iv), true));
  assert.equal(got.toString("hex"), want.toString("hex"));
  const back = Buffer.from(des3.des3Cbc(new Uint8Array(want), new Uint8Array(key), new Uint8Array(iv), false));
  assert.equal(back.toString("utf8"), "3des 中文");
});
