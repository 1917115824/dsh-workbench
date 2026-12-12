"use strict";
/**
 * DES / Triple DES（EDE）与 CBC + PKCS#7。
 *
 * 用 BigInt 直接操作 64 位分组，代码比位数组短、易核对；只在「AES/DES 加解密」
 * 单元里使用，输入通常是几百字节到几 KB，性能足够。
 * 3DES 与 OpenSSL 的 des-ede3-cbc 一致：密钥 24 字节，E(K1) D(K2) E(K3)。
 */

var IP = [58, 50, 42, 34, 26, 18, 10, 2, 60, 52, 44, 36, 28, 20, 12, 4,
  62, 54, 46, 38, 30, 22, 14, 6, 64, 56, 48, 40, 32, 24, 16, 8,
  57, 49, 41, 33, 25, 17, 9, 1, 59, 51, 43, 35, 27, 19, 11, 3,
  61, 53, 45, 37, 29, 21, 13, 5, 63, 55, 47, 39, 31, 23, 15, 7];
var FP = [40, 8, 48, 16, 56, 24, 64, 32, 39, 7, 47, 15, 55, 23, 63, 31,
  38, 6, 46, 14, 54, 22, 62, 30, 37, 5, 45, 13, 53, 21, 61, 29,
  36, 4, 44, 12, 52, 20, 60, 28, 35, 3, 43, 11, 51, 19, 59, 27,
  34, 2, 42, 10, 50, 18, 58, 26, 33, 1, 41, 9, 49, 17, 57, 25];
var E = [32, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 8, 9, 10, 11, 12, 13,
  12, 13, 14, 15, 16, 17, 16, 17, 18, 19, 20, 21, 20, 21, 22, 23,
  24, 25, 24, 25, 26, 27, 28, 29, 28, 29, 30, 31, 32, 1];
var P = [16, 7, 20, 21, 29, 12, 28, 17, 1, 15, 23, 26, 5, 18, 31, 10,
  2, 8, 24, 14, 32, 27, 3, 9, 19, 13, 30, 6, 22, 11, 4, 25];
var PC1 = [57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18, 10, 2,
  59, 51, 43, 35, 27, 19, 11, 3, 60, 52, 44, 36, 63, 55, 47, 39, 31, 23, 15, 7,
  62, 54, 46, 38, 30, 22, 14, 6, 61, 53, 45, 37, 29, 21, 13, 5, 28, 20, 12, 4];
var PC2 = [14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4,
  26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47, 55, 30, 40,
  51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32];
var SHIFTS = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1];

var SBOX = [
  [14, 4, 13, 1, 2, 15, 11, 8, 3, 10, 6, 12, 5, 9, 0, 7,
    0, 15, 7, 4, 14, 2, 13, 1, 10, 6, 12, 11, 9, 5, 3, 8,
    4, 1, 14, 8, 13, 6, 2, 11, 15, 12, 9, 7, 3, 10, 5, 0,
    15, 12, 8, 2, 4, 9, 1, 7, 5, 11, 3, 14, 10, 0, 6, 13],
  [15, 1, 8, 14, 6, 11, 3, 4, 9, 7, 2, 13, 12, 0, 5, 10,
    3, 13, 4, 7, 15, 2, 8, 14, 12, 0, 1, 10, 6, 9, 11, 5,
    0, 14, 7, 11, 10, 4, 13, 1, 5, 8, 12, 6, 9, 3, 2, 15,
    13, 8, 10, 1, 3, 15, 4, 2, 11, 6, 7, 12, 0, 5, 14, 9],
  [10, 0, 9, 14, 6, 3, 15, 5, 1, 13, 12, 7, 11, 4, 2, 8,
    13, 7, 0, 9, 3, 4, 6, 10, 2, 8, 5, 14, 12, 11, 15, 1,
    13, 6, 4, 9, 8, 15, 3, 0, 11, 1, 2, 12, 5, 10, 14, 7,
    1, 10, 13, 0, 6, 9, 8, 7, 4, 15, 14, 3, 11, 5, 2, 12],
  [7, 13, 14, 3, 0, 6, 9, 10, 1, 2, 8, 5, 11, 12, 4, 15,
    13, 8, 11, 5, 6, 15, 0, 3, 4, 7, 2, 12, 1, 10, 14, 9,
    10, 6, 9, 0, 12, 11, 7, 13, 15, 1, 3, 14, 5, 2, 8, 4,
    3, 15, 0, 6, 10, 1, 13, 8, 9, 4, 5, 11, 12, 7, 2, 14],
  [2, 12, 4, 1, 7, 10, 11, 6, 8, 5, 3, 15, 13, 0, 14, 9,
    14, 11, 2, 12, 4, 7, 13, 1, 5, 0, 15, 10, 3, 9, 8, 6,
    4, 2, 1, 11, 10, 13, 7, 8, 15, 9, 12, 5, 6, 3, 0, 14,
    11, 8, 12, 7, 1, 14, 2, 13, 6, 15, 0, 9, 10, 4, 5, 3],
  [12, 1, 10, 15, 9, 2, 6, 8, 0, 13, 3, 4, 14, 7, 5, 11,
    10, 15, 4, 2, 7, 12, 9, 5, 6, 1, 13, 14, 0, 11, 3, 8,
    9, 14, 15, 5, 2, 8, 12, 3, 7, 0, 4, 10, 1, 13, 11, 6,
    4, 3, 2, 12, 9, 5, 15, 10, 11, 14, 1, 7, 6, 0, 8, 13],
  [4, 11, 2, 14, 15, 0, 8, 13, 3, 12, 9, 7, 5, 10, 6, 1,
    13, 0, 11, 7, 4, 9, 1, 10, 14, 3, 5, 12, 2, 15, 8, 6,
    1, 4, 11, 13, 12, 3, 7, 14, 10, 15, 6, 8, 0, 5, 9, 2,
    6, 11, 13, 8, 1, 4, 10, 7, 9, 5, 0, 15, 14, 2, 3, 12],
  [13, 2, 8, 4, 6, 15, 11, 1, 10, 9, 3, 14, 5, 0, 12, 7,
    1, 15, 13, 8, 10, 3, 7, 4, 12, 5, 6, 11, 0, 14, 9, 2,
    7, 11, 4, 1, 9, 12, 14, 2, 0, 6, 10, 13, 15, 3, 5, 8,
    2, 1, 14, 7, 4, 10, 8, 13, 15, 12, 9, 0, 3, 5, 6, 11],
];

var MASK28 = 0xfffffffn;
var MASK32 = 0xffffffffn;

/** 按 1 起始的表取位（table[0] 表示最高位）。 */
function permute(input, table, inBits) {
  var out = 0n;
  for (var i = 0; i < table.length; i += 1) {
    var bit = (input >> BigInt(inBits - table[i])) & 1n;
    out = (out << 1n) | bit;
  }
  return out;
}

function rotate28(value, by) {
  var v = BigInt(by);
  return ((value << v) | (value >> (28n - v))) & MASK28;
}

/** 16 组 48 位子密钥。 */
function subkeys(keyBytes) {
  var key = 0n;
  for (var i = 0; i < 8; i += 1) key = (key << 8n) | BigInt(keyBytes[i]);
  var pc1 = permute(key, PC1, 64);
  var c = (pc1 >> 28n) & MASK28;
  var d = pc1 & MASK28;
  var out = [];
  for (var round = 0; round < 16; round += 1) {
    c = rotate28(c, SHIFTS[round]);
    d = rotate28(d, SHIFTS[round]);
    out.push(permute((c << 28n) | d, PC2, 56));
  }
  return out;
}

/** Feistel 函数 f(R, K)。 */
function feistel(r, k) {
  var x = permute(r, E, 32) ^ k;
  var out = 0n;
  for (var i = 0; i < 8; i += 1) {
    var six = Number((x >> BigInt((7 - i) * 6)) & 0x3fn);
    var row = ((six >> 5) & 1) * 2 + (six & 1);
    var col = (six >> 1) & 0xf;
    out = (out << 4n) | BigInt(SBOX[i][row * 16 + col]);
  }
  return permute(out, P, 32);
}

/** 单块 DES，encrypt=false 时走逆序子密钥。 */
function desBlock(block, keys, encrypt) {
  var x = permute(block, IP, 64);
  var l = (x >> 32n) & MASK32;
  var r = x & MASK32;
  for (var i = 0; i < 16; i += 1) {
    var k = keys[encrypt ? i : 15 - i];
    var next = l ^ feistel(r, k);
    l = r;
    r = next;
  }
  return permute((r << 32n) | l, FP, 64);
}

function bytesToBlock(bytes, off) {
  var b = 0n;
  for (var i = 0; i < 8; i += 1) b = (b << 8n) | BigInt(bytes[off + i]);
  return b;
}

function blockToBytes(block, out, off) {
  for (var i = 7; i >= 0; i -= 1) {
    out[off + i] = Number(block & 0xffn);
    block >>= 8n;
  }
}

/**
 * 3DES-CBC 加解密（PKCS#7 补齐）。
 * @param {Uint8Array} data
 * @param {Uint8Array} key 24 字节
 * @param {Uint8Array} iv 8 字节
 * @param {boolean} encrypt
 * @returns {Uint8Array}
 */
function des3Cbc(data, key, iv, encrypt) {
  var k1 = subkeys(key.subarray(0, 8));
  var k2 = subkeys(key.subarray(8, 16));
  var k3 = subkeys(key.subarray(16, 24));

  if (encrypt) {
    var pad = 8 - (data.length % 8);
    var buf = new Uint8Array(data.length + pad);
    buf.set(data, 0);
    for (var p = 0; p < pad; p += 1) buf[data.length + p] = pad;
    var out = new Uint8Array(buf.length);
    var prev = bytesToBlock(iv, 0);
    for (var off = 0; off < buf.length; off += 8) {
      var block = bytesToBlock(buf, off) ^ prev;
      block = desBlock(block, k1, true);
      block = desBlock(block, k2, false);
      block = desBlock(block, k3, true);
      blockToBytes(block, out, off);
      prev = block;
    }
    return out;
  }

  if (data.length === 0 || data.length % 8 !== 0) throw new Error("cipher-length");
  var plain = new Uint8Array(data.length);
  var prevC = bytesToBlock(iv, 0);
  for (var o = 0; o < data.length; o += 8) {
    var c = bytesToBlock(data, o);
    var m = desBlock(c, k3, false);
    m = desBlock(m, k2, true);
    m = desBlock(m, k1, false);
    blockToBytes(m ^ prevC, plain, o);
    prevC = c;
  }
  var padding = plain[plain.length - 1];
  if (padding < 1 || padding > 8) throw new Error("bad-padding");
  for (var q = plain.length - padding; q < plain.length; q += 1) {
    if (plain[q] !== padding) throw new Error("bad-padding");
  }
  return plain.subarray(0, plain.length - padding);
}

module.exports = { des3Cbc: des3Cbc };
