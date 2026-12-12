import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const keys = require("../client/units/rsa/keys.cjs");

test("生成的公钥为 SPKI、私钥为 PKCS#1，且能被 node:crypto 导入", async () => {
  const pair = await keys.generate(1024);
  assert.match(pair.publicKey, /^-----BEGIN PUBLIC KEY-----/);
  assert.match(pair.privateKey, /^-----BEGIN RSA PRIVATE KEY-----/);
  const pub = crypto.createPublicKey(pair.publicKey);
  const priv = crypto.createPrivateKey(pair.privateKey);
  assert.equal(pub.asymmetricKeyType, "rsa");
  assert.equal(priv.asymmetricKeyDetails.modulusLength, 1024);
  assert.equal(pair.bits, 1024);
});

test("公私钥互相对应（公钥加密、私钥解密）", async () => {
  const pair = await keys.generate(1024);
  const pub = crypto.createPublicKey(pair.publicKey);
  const priv = crypto.createPrivateKey(pair.privateKey);
  const cipher = crypto.publicEncrypt({ key: pub, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING }, Buffer.from("rsa roundtrip", "utf8"));
  const plain = crypto.privateDecrypt({ key: priv, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING }, cipher);
  assert.equal(plain.toString("utf8"), "rsa roundtrip");
});

test("PEM 每行不超过 64 字符、无多余空行", async () => {
  const pair = await keys.generate(1024);
  for (const pem of [pair.publicKey, pair.privateKey]) {
    const lines = pem.split("\n");
    assert.ok(lines.length > 3);
    for (const line of lines.slice(1, -1)) {
      assert.ok(line.length <= 64 && line.length > 0, line);
      assert.match(line, /^[A-Za-z0-9+/=]+$/);
    }
  }
});

test("extractPkcs1 拒绝非 PKCS#8 输入", () => {
  assert.throws(() => keys.extractPkcs1(new Uint8Array([0x02, 0x01, 0x00])));
});
