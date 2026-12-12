"use strict";
/**
 * 密码生成：字符集开关、长度、熵估算。
 *
 * 随机数用 crypto.getRandomValues，并按拒绝采样取模，避免 % 取模的分布偏差；
 * 生成后再用 Fisher–Yates 打乱，保证「每类至少一个」不会固定在开头。
 */

var SETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?/|~",
};

function randomInt(max) {
  var limit = Math.floor(4294967296 / max) * max;
  var buf = new Uint32Array(1);
  var cryptoObj = globalThis.crypto;
  if (!cryptoObj || !cryptoObj.getRandomValues) throw new Error("no-random");
  for (;;) {
    cryptoObj.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % max;
  }
}

function pick(pool) {
  return pool[randomInt(pool.length)];
}

/**
 * @param {number} length 1..512
 * @param {{lower:boolean,upper:boolean,digits:boolean,symbols:boolean}} opts
 */
function generate(length, opts) {
  var active = ["lower", "upper", "digits", "symbols"].filter(function (key) {
    return opts && opts[key];
  });
  if (active.length === 0) return { ok: false, error: "no-charset" };
  var pool = active
    .map(function (key) {
      return SETS[key];
    })
    .join("");
  // 长度小于字符集数量时，随机挑几个字符集各取一个，其余从并集补齐。
  var order = active.slice();
  for (var k = order.length - 1; k > 0; k -= 1) {
    var r = randomInt(k + 1);
    var tmp = order[k];
    order[k] = order[r];
    order[r] = tmp;
  }
  var chars = order.slice(0, Math.min(length, order.length)).map(function (key) {
    return pick(SETS[key]);
  });
  while (chars.length < length) chars.push(pick(pool));
  // Fisher–Yates：从后往前换，保证均匀。
  for (var i = chars.length - 1; i > 0; i -= 1) {
    var j = randomInt(i + 1);
    var t = chars[i];
    chars[i] = chars[j];
    chars[j] = t;
  }
  var entropy = Math.round(length * Math.log2(pool.length) * 10) / 10;
  return { ok: true, text: chars.join(""), entropy: entropy, alphabet: pool.length };
}

function strength(entropy) {
  if (entropy < 50) return "weak";
  if (entropy < 80) return "medium";
  return "strong";
}

module.exports = { SETS: SETS, generate: generate, strength: strength };
