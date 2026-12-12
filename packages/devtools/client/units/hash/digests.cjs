"use strict";
/**
 * 摘要算法表：id / 显示名 / 分组大小（HMAC 用）/ 压缩函数。
 *
 * 顺序即界面输出顺序，与原型站 t.bt.cn/tools 保持一致。
 */

var md5 = require("./md5.cjs");
var sha1 = require("./sha1.cjs");
var sha256 = require("./sha256.cjs");
var sha512 = require("./sha512.cjs");
var ripemd160 = require("./ripemd160.cjs");
var keccak512 = require("./keccak.cjs");
var hmac = require("./hmac.cjs");
var enc = require("./encode.cjs");

var ALGOS = [
  { id: "md5", label: "MD5", blockSize: 64, hash: md5 },
  { id: "sha1", label: "SHA1", blockSize: 64, hash: sha1 },
  { id: "sha224", label: "SHA224", blockSize: 64, hash: sha256.sha224 },
  { id: "sha256", label: "SHA256", blockSize: 64, hash: sha256.sha256 },
  { id: "sha384", label: "SHA384", blockSize: 128, hash: sha512.sha384 },
  { id: "sha512", label: "SHA512", blockSize: 128, hash: sha512.sha512 },
  { id: "sha3", label: "SHA3-512", blockSize: 72, hash: keccak512 },
  { id: "ripemd160", label: "RIPEMD160", blockSize: 64, hash: ripemd160 },
];

function bytesOf(text) {
  return new TextEncoder().encode(text);
}

/** 一次算出全部摘要，返回 [{id,label,bytes}]。 */
function digestAll(text, encoding) {
  var bytes = bytesOf(text);
  return ALGOS.map(function (algo) {
    var out = algo.hash(bytes);
    return { id: algo.id, label: algo.label, bytes: out, text: enc.encode(out, encoding) };
  });
}

/** 一次算出全部 HMAC，返回同结构。 */
function hmacAll(text, keyText, encoding) {
  var msg = bytesOf(text);
  var key = bytesOf(keyText);
  return ALGOS.map(function (algo) {
    var out = hmac(algo, key, msg);
    return { id: algo.id, label: algo.label, bytes: out, text: enc.encode(out, encoding) };
  });
}

module.exports = {
  ALGOS: ALGOS,
  ENCODINGS: [
    { id: "hex", label: "Hex" },
    { id: "base64", label: "Base64" },
    { id: "base64url", label: "Base64url" },
    { id: "binary", label: "Binary" },
  ],
  digestAll: digestAll,
  hmacAll: hmacAll,
};
