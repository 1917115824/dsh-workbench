"use strict";
/**
 * Keccak-512（原始 Keccak 填充 0x01，输出 64 字节）。
 *
 * 原型站 t.bt.cn 的「SHA3」实际是 Keccak-512，与 NIST SHA3-512（填充 0x06）
 * 结果不同，因此这里按原站口径实现并在界面注明。安全场景请用标准 SHA3-512。
 */

var MASK64 = 0xffffffffffffffffn;
var RATE = 72; // 512 位容量 → 786 位率？不，rate = 1600 - 2*512 = 576 位 = 72 字节

var RC = [
  0x0000000000000001n, 0x0000000000008082n, 0x800000000000808an, 0x8000000080008000n,
  0x000000000000808bn, 0x0000000080000001n, 0x8000000080008081n, 0x8000000000008009n,
  0x000000000000008an, 0x0000000000000088n, 0x0000000080008009n, 0x000000008000000an,
  0x000000008000808bn, 0x800000000000008bn, 0x8000000000008089n, 0x8000000000008003n,
  0x8000000000008002n, 0x8000000000000080n, 0x000000000000800an, 0x800000008000000an,
  0x8000000080008081n, 0x8000000000008080n, 0x0000000080000001n, 0x8000000080008008n,
];

// rho 旋转表，索引 [x][y]（x 为列、y 为行）。
var ROT = [
  [0, 36, 3, 41, 18],
  [1, 44, 10, 45, 2],
  [62, 6, 43, 15, 61],
  [28, 55, 25, 21, 56],
  [27, 20, 39, 8, 14],
];

function rotl(x, n) {
  if (n === 0) return x;
  var k = BigInt(n);
  return ((x << k) | (x >> (64n - k))) & MASK64;
}

/** Keccak-f[1600] 置换，state 为 25 个 lane（A[x + 5y]）。 */
function permute(A) {
  var C = new Array(5);
  var B = new Array(25);
  for (var round = 0; round < 24; round += 1) {
    for (var x = 0; x < 5; x += 1) {
      C[x] = A[x] ^ A[x + 5] ^ A[x + 10] ^ A[x + 15] ^ A[x + 20];
    }
    for (var x2 = 0; x2 < 5; x2 += 1) {
      var d = C[(x2 + 4) % 5] ^ rotl(C[(x2 + 1) % 5], 1);
      for (var y = 0; y < 5; y += 1) A[x2 + 5 * y] ^= d;
    }
    for (var x3 = 0; x3 < 5; x3 += 1) {
      for (var y3 = 0; y3 < 5; y3 += 1) {
        B[y3 + 5 * ((2 * x3 + 3 * y3) % 5)] = rotl(A[x3 + 5 * y3], ROT[x3][y3]);
      }
    }
    for (var x4 = 0; x4 < 5; x4 += 1) {
      for (var y4 = 0; y4 < 5; y4 += 1) {
        A[x4 + 5 * y4] = B[x4 + 5 * y4] ^ (~B[((x4 + 1) % 5) + 5 * y4] & MASK64 & B[((x4 + 2) % 5) + 5 * y4]);
      }
    }
    A[0] ^= RC[round];
  }
}

module.exports = function keccak512(bytes) {
  var A = new Array(25);
  for (var i = 0; i < 25; i += 1) A[i] = 0n;

  var len = bytes.length;
  var total = Math.ceil((len + 1) / RATE) * RATE;
  var buf = new Uint8Array(total);
  buf.set(bytes, 0);
  buf[len] ^= 0x01; // Keccak 域分隔位
  buf[total - 1] ^= 0x80; // 末位填充

  for (var off = 0; off < total; off += RATE) {
    for (var lane = 0; lane < RATE / 8; lane += 1) {
      var w = 0n;
      for (var q = 7; q >= 0; q -= 1) w = (w << 8n) | BigInt(buf[off + lane * 8 + q] || 0);
      A[lane] ^= w;
    }
    permute(A);
  }

  var out = new Uint8Array(64);
  for (var n = 0; n < 64; n += 1) {
    out[n] = Number((A[n >> 3] >> BigInt((n % 8) * 8)) & 0xffn);
  }
  return out;
};
