"use strict";
/**
 * RSA 密钥对生成（WebCrypto），输出 PEM。
 *
 * WebCrypto 只能导出 SPKI（公钥）与 PKCS#8（私钥），而 node-forge / openssl 习惯的是
 * PKCS#1 的 "RSA PRIVATE KEY"；这里用最小 DER 解析把 PKCS#8 里的内层私钥取出来，
 * 再按 PKCS#1 重新封装，保证复制出去的私钥能直接给 openssl / ssh 系工具使用。
 */

function derTlv(bytes, offset) {
  if (offset + 2 > bytes.length) throw new Error("der-truncated");
  var tag = bytes[offset];
  var first = bytes[offset + 1];
  var len;
  var header;
  if (first & 0x80) {
    var count = first & 0x7f;
    len = 0;
    for (var i = 0; i < count; i += 1) len = len * 256 + bytes[offset + 2 + i];
    header = offset + 2 + count;
  } else {
    len = first;
    header = offset + 2;
  }
  if (header + len > bytes.length) throw new Error("der-truncated");
  return { tag: tag, start: header, end: header + len };
}

/** PKCS#8 → PKCS#1（RSAPrivateKey）。 */
function extractPkcs1(pkcs8) {
  var outer = derTlv(pkcs8, 0);
  if (outer.tag !== 0x30) throw new Error("der-not-sequence");
  var p = outer.start;
  var version = derTlv(pkcs8, p);
  p = version.end;
  var algorithm = derTlv(pkcs8, p);
  p = algorithm.end;
  var inner = derTlv(pkcs8, p);
  if (inner.tag !== 0x04) throw new Error("der-not-octet-string");
  return pkcs8.subarray(inner.start, inner.end);
}

function base64Lines(bytes) {
  var raw = "";
  for (var i = 0; i < bytes.length; i += 1) raw += String.fromCharCode(bytes[i]);
  var b64 = btoa(raw);
  var lines = [];
  for (var p = 0; p < b64.length; p += 64) lines.push(b64.slice(p, p + 64));
  return lines.join("\n");
}

function toPem(der, label) {
  return "-----BEGIN " + label + "-----\n" + base64Lines(der) + "\n-----END " + label + "-----";
}

function subtle() {
  var cryptoObj = globalThis.crypto;
  if (!cryptoObj || !cryptoObj.subtle) throw new Error("no-subtle");
  return cryptoObj.subtle;
}

/**
 * 生成 RSA 密钥对。
 * @param {number} bits 常见 1024 / 2048 / 3072 / 4096
 * @returns {Promise<{publicKey:string, privateKey:string, bits:number, ms:number}>}
 */
async function generate(bits) {
  var api = subtle();
  var started = Date.now();
  var pair = await api.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: bits,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["encrypt", "decrypt"],
  );
  var spki = new Uint8Array(await api.exportKey("spki", pair.publicKey));
  var pkcs8 = new Uint8Array(await api.exportKey("pkcs8", pair.privateKey));
  return {
    publicKey: toPem(spki, "PUBLIC KEY"),
    privateKey: toPem(extractPkcs1(pkcs8), "RSA PRIVATE KEY"),
    bits: bits,
    ms: Date.now() - started,
  };
}

module.exports = { generate: generate, toPem: toPem, extractPkcs1: extractPkcs1, derTlv: derTlv };
