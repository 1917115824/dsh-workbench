"use strict";
/**
 * RIPEMD-160：输出 20 字节摘要。
 * 左右两条线共用 80 轮，右线轮函数与常数顺序与左线相反；最后把两线状态交错合并。
 */

var R1 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
  7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8,
  3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12,
  1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2,
  4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13];
var R2 = [5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12,
  6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2,
  15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13,
  8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14,
  12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11];
var S1 = [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8,
  7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12,
  11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5,
  11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12,
  9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6];
var S2 = [8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6,
  9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11,
  9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5,
  15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8,
  8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11];
var KL = [0x00000000, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e];
var KR = [0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0x00000000];

function rotl32(x, n) {
  return ((x << n) | (x >>> (32 - n))) >>> 0;
}

/** 左线轮函数 f1..f5。 */
function fLeft(round, x, y, z) {
  if (round === 0) return (x ^ y ^ z) >>> 0;
  if (round === 1) return ((x & y) | (~x & z)) >>> 0;
  if (round === 2) return ((x | ~y) ^ z) >>> 0;
  if (round === 3) return ((x & z) | (y & ~z)) >>> 0;
  return (x ^ (y | ~z)) >>> 0;
}

/** 右线轮函数按 f5..f1 反序使用。 */
function fRight(round, x, y, z) {
  if (round === 0) return (x ^ (y | ~z)) >>> 0;
  if (round === 1) return ((x & z) | (y & ~z)) >>> 0;
  if (round === 2) return ((x | ~y) ^ z) >>> 0;
  if (round === 3) return ((x & y) | (~x & z)) >>> 0;
  return (x ^ y ^ z) >>> 0;
}

module.exports = function ripemd160(bytes) {
  var len = bytes.length;
  var total = (((len + 8) >> 6) + 1) * 64;
  var buf = new Uint8Array(total);
  buf.set(bytes, 0);
  buf[len] = 0x80;
  var bits = len * 8;
  var high = Math.floor(bits / 4294967296) >>> 0;
  buf[total - 8] = bits & 255;
  buf[total - 7] = (bits >>> 8) & 255;
  buf[total - 6] = (bits >>> 16) & 255;
  buf[total - 5] = (bits >>> 24) & 255;
  buf[total - 4] = high & 255;
  buf[total - 3] = (high >>> 8) & 255;
  buf[total - 2] = (high >>> 16) & 255;
  buf[total - 1] = (high >>> 24) & 255;

  var h0 = 0x67452301;
  var h1 = 0xefcdab89;
  var h2 = 0x98badcfe;
  var h3 = 0x10325476;
  var h4 = 0xc3d2e1f0;
  var X = new Uint32Array(16);
  for (var off = 0; off < total; off += 64) {
    for (var i = 0; i < 16; i += 1) {
      var p = off + i * 4;
      X[i] = (buf[p] | (buf[p + 1] << 8) | (buf[p + 2] << 16) | (buf[p + 3] << 24)) >>> 0;
    }
    var al = h0;
    var bl = h1;
    var cl = h2;
    var dl = h3;
    var el = h4;
    var ar = h0;
    var br = h1;
    var cr = h2;
    var dr = h3;
    var er = h4;
    for (var j = 0; j < 80; j += 1) {
      var round = j >> 4;
      var tl = (rotl32((al + fLeft(round, bl, cl, dl) + X[R1[j]] + KL[round]) >>> 0, S1[j]) + el) >>> 0;
      al = el;
      el = dl;
      dl = rotl32(cl, 10);
      cl = bl;
      bl = tl;

      var tr = (rotl32((ar + fRight(round, br, cr, dr) + X[R2[j]] + KR[round]) >>> 0, S2[j]) + er) >>> 0;
      ar = er;
      er = dr;
      dr = rotl32(cr, 10);
      cr = br;
      br = tr;
    }
    var t = (h1 + cl + dr) >>> 0;
    h1 = (h2 + dl + er) >>> 0;
    h2 = (h3 + el + ar) >>> 0;
    h3 = (h4 + al + br) >>> 0;
    h4 = (h0 + bl + cr) >>> 0;
    h0 = t;
  }
  var out = new Uint8Array(20);
  [h0, h1, h2, h3, h4].forEach(function (word, idx) {
    out[idx * 4] = word & 255;
    out[idx * 4 + 1] = (word >>> 8) & 255;
    out[idx * 4 + 2] = (word >>> 16) & 255;
    out[idx * 4 + 3] = (word >>> 24) & 255;
  });
  return out;
};
