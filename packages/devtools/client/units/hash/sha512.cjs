"use strict";
/**
 * SHA-384 / SHA-512（FIPS 180-4）。
 *
 * 64 位字用 BigInt 运算，代码比 hi/lo 双字清晰；摘要工具的输入量不大，
 * 性能足够（20 万字符以内约几十毫秒）。
 */

var MASK64 = 0xffffffffffffffffn;

var K = [
  0x428a2f98d728ae22n, 0x7137449123ef65cdn, 0xb5c0fbcfec4d3b2fn, 0xe9b5dba58189dbbcn,
  0x3956c25bf348b538n, 0x59f111f1b605d019n, 0x923f82a4af194f9bn, 0xab1c5ed5da6d8118n,
  0xd807aa98a3030242n, 0x12835b0145706fben, 0x243185be4ee4b28cn, 0x550c7dc3d5ffb4e2n,
  0x72be5d74f27b896fn, 0x80deb1fe3b1696b1n, 0x9bdc06a725c71235n, 0xc19bf174cf692694n,
  0xe49b69c19ef14ad2n, 0xefbe4786384f25e3n, 0x0fc19dc68b8cd5b5n, 0x240ca1cc77ac9c65n,
  0x2de92c6f592b0275n, 0x4a7484aa6ea6e483n, 0x5cb0a9dcbd41fbd4n, 0x76f988da831153b5n,
  0x983e5152ee66dfabn, 0xa831c66d2db43210n, 0xb00327c898fb213fn, 0xbf597fc7beef0ee4n,
  0xc6e00bf33da88fc2n, 0xd5a79147930aa725n, 0x06ca6351e003826fn, 0x142929670a0e6e70n,
  0x27b70a8546d22ffcn, 0x2e1b21385c26c926n, 0x4d2c6dfc5ac42aedn, 0x53380d139d95b3dfn,
  0x650a73548baf63den, 0x766a0abb3c77b2a8n, 0x81c2c92e47edaee6n, 0x92722c851482353bn,
  0xa2bfe8a14cf10364n, 0xa81a664bbc423001n, 0xc24b8b70d0f89791n, 0xc76c51a30654be30n,
  0xd192e819d6ef5218n, 0xd69906245565a910n, 0xf40e35855771202an, 0x106aa07032bbd1b8n,
  0x19a4c116b8d2d0c8n, 0x1e376c085141ab53n, 0x2748774cdf8eeb99n, 0x34b0bcb5e19b48a8n,
  0x391c0cb3c5c95a63n, 0x4ed8aa4ae3418acbn, 0x5b9cca4f7763e373n, 0x682e6ff3d6b2b8a3n,
  0x748f82ee5defb2fcn, 0x78a5636f43172f60n, 0x84c87814a1f0ab72n, 0x8cc702081a6439ecn,
  0x90befffa23631e28n, 0xa4506cebde82bde9n, 0xbef9a3f7b2c67915n, 0xc67178f2e372532bn,
  0xca273eceea26619cn, 0xd186b8c721c0c207n, 0xeada7dd6cde0eb1en, 0xf57d4f7fee6ed178n,
  0x06f067aa72176fban, 0x0a637dc5a2c898a6n, 0x113f9804bef90daen, 0x1b710b35131c471bn,
  0x28db77f523047d84n, 0x32caab7b40c72493n, 0x3c9ebe0a15c9bebcn, 0x431d67c49c100d4cn,
  0x4cc5d4becb3e42b6n, 0x597f299cfc657e2an, 0x5fcb6fab3ad6faecn, 0x6c44198c4a475817n,
];

var IV512 = [
  0x6a09e667f3bcc908n, 0xbb67ae8584caa73bn, 0x3c6ef372fe94f82bn, 0xa54ff53a5f1d36f1n,
  0x510e527fade682d1n, 0x9b05688c2b3e6c1fn, 0x1f83d9abfb41bd6bn, 0x5be0cd19137e2179n,
];
var IV384 = [
  0xcbbb9d5dc1059ed8n, 0x629a292a367cd507n, 0x9159015a3070dd17n, 0x152fecd8f70e5939n,
  0x67332667ffc00b31n, 0x8eb44a8768581511n, 0xdb0c2e0d64f98fa7n, 0x47b5481dbefa4fa4n,
];

function rotr64(x, n) {
  var k = BigInt(n);
  return ((x >> k) | (x << (64n - k))) & MASK64;
}

function core(bytes, iv, outBytes) {
  var len = bytes.length;
  var total = Math.ceil((len + 9) / 128) * 128;
  var buf = new Uint8Array(total);
  buf.set(bytes, 0);
  buf[len] = 0x80;
  var bits = BigInt(len) * 8n;
  for (var b = 0; b < 16; b += 1) {
    buf[total - 1 - b] = Number((bits >> BigInt(b * 8)) & 0xffn);
  }

  var h = iv.slice();
  var W = new Array(80);
  for (var off = 0; off < total; off += 128) {
    for (var i = 0; i < 16; i += 1) {
      var p = off + i * 8;
      var w = 0n;
      for (var q = 0; q < 8; q += 1) w = (w << 8n) | BigInt(buf[p + q]);
      W[i] = w;
    }
    for (var j = 16; j < 80; j += 1) {
      var w15 = W[j - 15];
      var w2 = W[j - 2];
      var s0 = rotr64(w15, 1) ^ rotr64(w15, 8) ^ (w15 >> 7n);
      var s1 = rotr64(w2, 19) ^ rotr64(w2, 61) ^ (w2 >> 6n);
      W[j] = (W[j - 16] + s0 + W[j - 7] + s1) & MASK64;
    }
    var a = h[0];
    var bb = h[1];
    var c = h[2];
    var d = h[3];
    var e = h[4];
    var f = h[5];
    var g = h[6];
    var hh = h[7];
    for (var k = 0; k < 80; k += 1) {
      var S1 = rotr64(e, 14) ^ rotr64(e, 18) ^ rotr64(e, 41);
      var ch = (e & f) ^ (~e & MASK64 & g);
      var t1 = (hh + S1 + ch + K[k] + W[k]) & MASK64;
      var S0 = rotr64(a, 28) ^ rotr64(a, 34) ^ rotr64(a, 39);
      var maj = (a & bb) ^ (a & c) ^ (bb & c);
      var t2 = (S0 + maj) & MASK64;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) & MASK64;
      d = c;
      c = bb;
      bb = a;
      a = (t1 + t2) & MASK64;
    }
    h[0] = (h[0] + a) & MASK64;
    h[1] = (h[1] + bb) & MASK64;
    h[2] = (h[2] + c) & MASK64;
    h[3] = (h[3] + d) & MASK64;
    h[4] = (h[4] + e) & MASK64;
    h[5] = (h[5] + f) & MASK64;
    h[6] = (h[6] + g) & MASK64;
    h[7] = (h[7] + hh) & MASK64;
  }

  var out = new Uint8Array(outBytes);
  for (var n = 0; n < outBytes; n += 1) {
    out[n] = Number((h[n >> 3] >> BigInt(56 - (n % 8) * 8)) & 0xffn);
  }
  return out;
}

module.exports = {
  sha384: function (bytes) {
    return core(bytes, IV384, 48);
  },
  sha512: function (bytes) {
    return core(bytes, IV512, 64);
  },
};
