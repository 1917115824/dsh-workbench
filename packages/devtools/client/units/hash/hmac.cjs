"use strict";
/**
 * HMAC（RFC 2104）：HMAC(K, m) = H((K' ^ opad) || H((K' ^ ipad) || m))。
 *
 * 各算法只管压缩函数与分组大小，这里拼装通用的两次哈希流程；
 * 密钥按 UTF-8 字节处理，超长密钥先做一次摘要再补 0。
 */

/** 把密钥规整到分组长度。 */
function normalizeKey(keyBytes, hash, blockSize) {
  var key = keyBytes;
  if (key.length > blockSize) key = hash(key);
  var out = new Uint8Array(blockSize);
  out.set(key, 0);
  return out;
}

/**
 * @param {{hash:Function, blockSize:number}} algo
 * @param {Uint8Array} keyBytes
 * @param {Uint8Array} msgBytes
 * @returns {Uint8Array}
 */
module.exports = function hmac(algo, keyBytes, msgBytes) {
  var block = algo.blockSize;
  var key = normalizeKey(keyBytes, algo.hash, block);
  var inner = new Uint8Array(block + msgBytes.length);
  var outer = new Uint8Array(block + algo.hash(new Uint8Array(0)).length);
  for (var i = 0; i < block; i += 1) {
    inner[i] = key[i] ^ 0x36;
  }
  inner.set(msgBytes, block);
  var innerHash = algo.hash(inner);
  for (var j = 0; j < block; j += 1) {
    outer[j] = key[j] ^ 0x5c;
  }
  outer.set(innerHash, block);
  return algo.hash(outer);
};
