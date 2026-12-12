"use strict";
/**
 * SHA-1（FIPS 180-4）：输入字节，输出 20 字节摘要。
 * 仅作摘要展示与 HMAC 用；SHA-1 已不适用于签名等安全场景。
 */

function padded(bytes) {
  var len = bytes.length;
  var total = (((len + 8) >> 6) + 1) * 64;
  var buf = new Uint8Array(total);
  buf.set(bytes, 0);
  buf[len] = 0x80;
  var bits = len * 8;
  var high = Math.floor(bits / 4294967296) >>> 0;
  buf[total - 8] = (high >>> 24) & 255;
  buf[total - 7] = (high >>> 16) & 255;
  buf[total - 6] = (high >>> 8) & 255;
  buf[total - 5] = high & 255;
  buf[total - 4] = (bits >>> 24) & 255;
  buf[total - 3] = (bits >>> 16) & 255;
  buf[total - 2] = (bits >>> 8) & 255;
  buf[total - 1] = bits & 255;
  return buf;
}

module.exports = function sha1(bytes) {
  var buf = padded(bytes);
  var h0 = 0x67452301;
  var h1 = 0xefcdab89;
  var h2 = 0x98badcfe;
  var h3 = 0x10325476;
  var h4 = 0xc3d2e1f0;
  var W = new Uint32Array(80);
  for (var off = 0; off < buf.length; off += 64) {
    for (var i = 0; i < 16; i += 1) {
      var p = off + i * 4;
      W[i] = ((buf[p] << 24) | (buf[p + 1] << 16) | (buf[p + 2] << 8) | buf[p + 3]) >>> 0;
    }
    for (var j = 16; j < 80; j += 1) {
      var x = W[j - 3] ^ W[j - 8] ^ W[j - 14] ^ W[j - 16];
      W[j] = ((x << 1) | (x >>> 31)) >>> 0;
    }
    var a = h0;
    var b = h1;
    var c = h2;
    var d = h3;
    var e = h4;
    for (var k = 0; k < 80; k += 1) {
      var f;
      var kk;
      if (k < 20) {
        f = (b & c) | (~b & d);
        kk = 0x5a827999;
      } else if (k < 40) {
        f = b ^ c ^ d;
        kk = 0x6ed9eba1;
      } else if (k < 60) {
        f = (b & c) | (b & d) | (c & d);
        kk = 0x8f1bbcdc;
      } else {
        f = b ^ c ^ d;
        kk = 0xca62c1d6;
      }
      var temp = ((((a << 5) | (a >>> 27)) + f + e + kk + W[k]) >>> 0);
      e = d;
      d = c;
      c = ((b << 30) | (b >>> 2)) >>> 0;
      b = a;
      a = temp;
    }
    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
  }
  var out = new Uint8Array(20);
  [h0, h1, h2, h3, h4].forEach(function (word, idx) {
    out[idx * 4] = (word >>> 24) & 255;
    out[idx * 4 + 1] = (word >>> 16) & 255;
    out[idx * 4 + 2] = (word >>> 8) & 255;
    out[idx * 4 + 3] = word & 255;
  });
  return out;
};
