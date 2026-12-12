"use strict";
/**
 * MD5（RFC 1321）：输入字节，输出 16 字节摘要。
 *
 * WebCrypto 不提供 MD5，这里用纯 JS 实现，仅用于摘要展示，不用于安全场景。
 */

var MD5_S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];

// 常数表按标准写成 floor(abs(sin(i + 1)) * 2^32)，避免抄写 64 个字面量。
var MD5_K = new Uint32Array(64);
for (var k = 0; k < 64; k += 1) MD5_K[k] = Math.floor(Math.abs(Math.sin(k + 1)) * 4294967296) >>> 0;

/** 补位：0x80 + 若干 0 + 64 位小端比特长度。 */
function padded(bytes) {
  var len = bytes.length;
  var total = (((len + 8) >> 6) + 1) * 64;
  var buf = new Uint8Array(total);
  buf.set(bytes, 0);
  buf[len] = 0x80;
  var bits = len * 8;
  var low = bits >>> 0;
  var high = Math.floor(bits / 4294967296) >>> 0;
  buf[total - 8] = low & 255;
  buf[total - 7] = (low >>> 8) & 255;
  buf[total - 6] = (low >>> 16) & 255;
  buf[total - 5] = (low >>> 24) & 255;
  buf[total - 4] = high & 255;
  buf[total - 3] = (high >>> 8) & 255;
  buf[total - 2] = (high >>> 16) & 255;
  buf[total - 1] = (high >>> 24) & 255;
  return buf;
}

module.exports = function md5(bytes) {
  var buf = padded(bytes);
  var a0 = 0x67452301;
  var b0 = 0xefcdab89;
  var c0 = 0x98badcfe;
  var d0 = 0x10325476;
  var M = new Uint32Array(16);
  for (var off = 0; off < buf.length; off += 64) {
    for (var j = 0; j < 16; j += 1) {
      var p = off + j * 4;
      M[j] = (buf[p] | (buf[p + 1] << 8) | (buf[p + 2] << 16) | (buf[p + 3] << 24)) >>> 0;
    }
    var a = a0;
    var b = b0;
    var c = c0;
    var d = d0;
    for (var i = 0; i < 64; i += 1) {
      var f;
      var g;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }
      var sum = (a + f + MD5_K[i] + M[g]) >>> 0;
      var s = MD5_S[i];
      a = d;
      d = c;
      c = b;
      b = (b + (((sum << s) | (sum >>> (32 - s))) >>> 0)) >>> 0;
    }
    a0 = (a0 + a) >>> 0;
    b0 = (b0 + b) >>> 0;
    c0 = (c0 + c) >>> 0;
    d0 = (d0 + d) >>> 0;
  }
  var out = new Uint8Array(16);
  [a0, b0, c0, d0].forEach(function (word, idx) {
    out[idx * 4] = word & 255;
    out[idx * 4 + 1] = (word >>> 8) & 255;
    out[idx * 4 + 2] = (word >>> 16) & 255;
    out[idx * 4 + 3] = (word >>> 24) & 255;
  });
  return out;
};
