"use strict";
/**
 * 摘要输出编码：Hex / Base64 / Base64url / Binary。
 * 只处理字节数组，不碰文本编码。
 */

var TABLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function hex(bytes) {
  var out = "";
  for (var i = 0; i < bytes.length; i += 1) {
    out += (bytes[i] < 16 ? "0" : "") + bytes[i].toString(16);
  }
  return out;
}

function base64(bytes) {
  var out = "";
  for (var i = 0; i < bytes.length; i += 3) {
    var b0 = bytes[i];
    var b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    var b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += TABLE[b0 >> 2];
    out += TABLE[((b0 & 3) << 4) | (b1 >> 4)];
    out += i + 1 < bytes.length ? TABLE[((b1 & 15) << 2) | (b2 >> 6)] : "=";
    out += i + 2 < bytes.length ? TABLE[b2 & 63] : "=";
  }
  return out;
}

/** Base64url：替换 -/_ 并去掉补齐的 =。 */
function base64url(bytes) {
  return base64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Binary：按 8 位一组，用空格分隔的 0/1。 */
function binary(bytes) {
  var parts = [];
  for (var i = 0; i < bytes.length; i += 1) {
    parts.push(bytes[i].toString(2).padStart(8, "0"));
  }
  return parts.join(" ");
}

var ENCODERS = { hex: hex, base64: base64, base64url: base64url, binary: binary };

function encode(bytes, kind) {
  var fn = ENCODERS[kind] || hex;
  return fn(bytes);
}

module.exports = { encode: encode, hex: hex, base64: base64, base64url: base64url, binary: binary, ENCODERS: ENCODERS };
