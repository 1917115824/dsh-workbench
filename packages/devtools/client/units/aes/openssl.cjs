"use strict";
/**
 * OpenSSL / CryptoJS 兼容的带盐加解密。
 *
 * 格式：Base64( "Salted__" + 8 字节 salt + 密文 )，密钥与 IV 用 EVP_BytesToKey
 * （MD5 迭代、无计数）从口令派生；AES 走 WebCrypto，3DES 走同目录的纯 JS 实现。
 * 这样与 CryptoJS.AES.encrypt(text, passphrase).toString() 以及
 * `openssl enc -aes-256-cbc -a -salt` 的结果可以互相解开。
 */
var des3 = require("./des.cjs");
var base64 = require("../hash/encode.cjs").base64;

var ALGOS = [
  { id: "aes-256-cbc", label: "AES-256-CBC", kind: "aes", keyLen: 32, ivLen: 16 },
  { id: "aes-192-cbc", label: "AES-192-CBC", kind: "aes", keyLen: 24, ivLen: 16 },
  { id: "aes-128-cbc", label: "AES-128-CBC", kind: "aes", keyLen: 16, ivLen: 16 },
  { id: "des-ede3-cbc", label: "3DES-CBC", kind: "des", keyLen: 24, ivLen: 8 },
];

var SALT_HEADER = [0x53, 0x61, 0x6c, 0x74, 0x65, 0x64, 0x5f, 0x5f]; // "Salted__"

function findAlgo(id) {
  for (var i = 0; i < ALGOS.length; i += 1) if (ALGOS[i].id === id) return ALGOS[i];
  return null;
}

function utf8Bytes(text) {
  return new TextEncoder().encode(text);
}

/** 手写 Base64 解码，避免依赖 atob 的宽松行为。 */
function base64Bytes(text) {
  var clean = String(text).replace(/\s+/g, "");
  if (!clean || clean.length % 4 !== 0) {
    // 允许缺少补齐的输入，与 CryptoJS 的宽松口径一致。
    if (clean.length % 4 === 2) clean += "==";
    else if (clean.length % 4 === 3) clean += "=";
    else if (clean.length % 4 !== 0) throw new Error("bad-base64");
  }
  var TABLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var lookup = {};
  for (var i = 0; i < TABLE.length; i += 1) lookup[TABLE[i]] = i;
  var out = [];
  for (var p = 0; p < clean.length; p += 4) {
    var c0 = lookup[clean[p]];
    var c1 = lookup[clean[p + 1]];
    var c2 = clean[p + 2] === "=" ? 0 : lookup[clean[p + 2]];
    var c3 = clean[p + 3] === "=" ? 0 : lookup[clean[p + 3]];
    if (c0 === undefined || c1 === undefined || c2 === undefined || c3 === undefined) {
      throw new Error("bad-base64");
    }
    out.push(((c0 << 2) | (c1 >> 4)) & 255);
    if (clean[p + 2] !== "=") out.push(((c1 << 4) | (c2 >> 2)) & 255);
    if (clean[p + 3] !== "=") out.push(((c2 << 6) | c3) & 255);
  }
  return new Uint8Array(out);
}

/** EVP_BytesToKey：D_i = MD5(D_{i-1} || password || salt)，拼到 keyLen+ivLen。 */
function evpBytesToKey(passwordBytes, saltBytes, keyLen, ivLen) {
  var md5 = require("../hash/md5.cjs");
  var need = keyLen + ivLen;
  var chunks = [];
  var prev = new Uint8Array(0);
  var total = 0;
  while (total < need) {
    var input = new Uint8Array(prev.length + passwordBytes.length + saltBytes.length);
    input.set(prev, 0);
    input.set(passwordBytes, prev.length);
    input.set(saltBytes, prev.length + passwordBytes.length);
    prev = md5(input);
    chunks.push(prev);
    total += prev.length;
  }
  var all = new Uint8Array(need);
  var at = 0;
  for (var i = 0; i < chunks.length; i += 1) {
    var take = Math.min(chunks[i].length, need - at);
    all.set(chunks[i].subarray(0, take), at);
    at += take;
    if (at >= need) break;
  }
  return { key: all.subarray(0, keyLen), iv: all.subarray(keyLen, keyLen + ivLen) };
}

function randomSalt() {
  var salt = new Uint8Array(8);
  var source = globalThis.crypto;
  if (!source || !source.getRandomValues) throw new Error("no-random");
  source.getRandomValues(salt);
  return salt;
}

function subtle() {
  var cryptoObj = globalThis.crypto;
  if (!cryptoObj || !cryptoObj.subtle) throw new Error("no-subtle");
  return cryptoObj.subtle;
}

async function aesCbc(data, key, iv, encrypt) {
  var api = subtle();
  var cryptoKey = await api.importKey("raw", key, { name: "AES-CBC" }, false, [encrypt ? "encrypt" : "decrypt"]);
  var result = await api[encrypt ? "encrypt" : "decrypt"]({ name: "AES-CBC", iv: iv }, cryptoKey, data);
  return new Uint8Array(result);
}

/**
 * 加密：返回 OpenSSL 格式的 Base64 文本。
 * @returns {Promise<{ok:true,text:string}|{ok:false,error:string}>}
 */
async function encrypt(algoId, password, plainText) {
  var algo = findAlgo(algoId);
  if (!algo) return { ok: false, error: "unknown-algo" };
  if (!password) return { ok: false, error: "no-password" };
  try {
    var salt = randomSalt();
    var derived = evpBytesToKey(utf8Bytes(password), salt, algo.keyLen, algo.ivLen);
    var data = utf8Bytes(plainText);
    var body =
      algo.kind === "aes"
        ? await aesCbc(data, derived.key, derived.iv, true)
        : des3.des3Cbc(data, derived.key, derived.iv, true);
    var out = new Uint8Array(16 + body.length);
    out.set(SALT_HEADER, 0);
    out.set(salt, 8);
    out.set(body, 16);
    return { ok: true, text: base64(out) };
  } catch (err) {
    return { ok: false, error: String(err && err.message ? err.message : err) };
  }
}

/**
 * 解密：输入 OpenSSL 格式的 Base64（也接受 CryptoJS 的字符串输出）。
 * @returns {Promise<{ok:true,text:string}|{ok:false,error:string}>}
 */
async function decrypt(algoId, password, cipherText) {
  var algo = findAlgo(algoId);
  if (!algo) return { ok: false, error: "unknown-algo" };
  if (!password) return { ok: false, error: "no-password" };
  try {
    var raw = base64Bytes(cipherText);
    var salt = new Uint8Array(0);
    var body = raw;
    if (raw.length >= 16 && SALT_HEADER.every(function (b, i) { return raw[i] === b; })) {
      salt = raw.subarray(8, 16);
      body = raw.subarray(16);
    }
    if (body.length === 0) return { ok: false, error: "empty-cipher" };
    var derived = evpBytesToKey(utf8Bytes(password), salt, algo.keyLen, algo.ivLen);
    var plain =
      algo.kind === "aes"
        ? await aesCbc(body, derived.key, derived.iv, false)
        : des3.des3Cbc(body, derived.key, derived.iv, false);
    var text = new TextDecoder("utf-8", { fatal: false }).decode(plain);
    return { ok: true, text: text };
  } catch (err) {
    return { ok: false, error: String(err && err.message ? err.message : err) };
  }
}

module.exports = {
  ALGOS: ALGOS,
  evpBytesToKey: evpBytesToKey,
  encrypt: encrypt,
  decrypt: decrypt,
  base64Bytes: base64Bytes,
};
