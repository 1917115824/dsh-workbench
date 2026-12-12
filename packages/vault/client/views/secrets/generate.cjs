"use strict";
/**
 * 密码生成器 + 底部生成面板。
 *
 * 随机源：优先 `crypto.getRandomValues`，并用拒绝采样把区间外的值丢掉，
 * 避免 `% n` 带来的偏差（字符集大小不是 256 的约数，取模会让前几个字符更容易出现）。
 * 没有 crypto 的环境（node 单测沙箱）退回到 Math.random——只为跑通用例，
 * 真机上 `crypto` 一定存在，所以这里不引入新的依赖也不自己写伪随机。
 *
 * 参数（长度 / 大写 / 数字 / 符号 / 去易混）存在模块级：面板是壳之上的一次性弹层，
 * 换档或重开面板都沿用上次的选择，不会每次回到默认值。
 */
var SETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?",
};
var AMBIGUOUS = "Il1O0o5S8B";
var MIN_LENGTH = 8;
var MAX_LENGTH = 40;

var prefs = { length: 20, upper: true, digits: true, symbols: true, avoidAmbiguous: true };

function randomInt(max) {
  var bound = Number(max) || 0;
  if (bound <= 0) return 0;
  var cryptoObj = typeof globalThis !== "undefined" ? globalThis.crypto : undefined;
  if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
    // 一次性丢掉范围外的尾巴，最多丢 32 次（概率上几乎不会超过 1 次）。
    var buf = new Uint32Array(1);
    var limit = Math.floor(0xffffffff / bound) * bound;
    for (var i = 0; i < 32; i += 1) {
      cryptoObj.getRandomValues(buf);
      if (buf[0] < limit) return buf[0] % bound;
    }
    return buf[0] % bound;
  }
  return Math.floor(Math.random() * bound);
}

function poolOf(set, opts) {
  var chars = String(SETS[set] || "");
  if (!opts || !opts.avoidAmbiguous) return chars;
  return chars.split("").filter(function (c) { return AMBIGUOUS.indexOf(c) < 0; }).join("");
}

function clampLength(value) {
  var n = Math.round(Number(value) || prefs.length);
  return Math.max(MIN_LENGTH, Math.min(MAX_LENGTH, n));
}

function setsOf(input) {
  var o = input || prefs;
  var out = ["lower"];
  if (o.upper !== false) out.push("upper");
  if (o.digits !== false) out.push("digits");
  if (o.symbols) out.push("symbols");
  return out;
}

/** 生成一个口令：每个选中的字符集至少出现一次，再整体洗牌。 */
function generate(input) {
  var o = input || prefs;
  var length = clampLength(o.length);
  var sets = setsOf(o);
  var pools = sets.map(function (key) { return poolOf(key, o); }).filter(function (p) { return p.length > 0; });
  if (!pools.length) return "";
  var all = pools.join("");
  var chars = [];
  // 先给每个字符集垫一个，保证「含数字」「含符号」的勾选不是摆设。
  pools.forEach(function (pool) { chars.push(pool.charAt(randomInt(pool.length))); });
  while (chars.length < length) chars.push(all.charAt(randomInt(all.length)));
  // Fisher–Yates：垫底的那几个字符不会被固定在前几位。
  for (var i = chars.length - 1; i > 0; i -= 1) {
    var j = randomInt(i + 1);
    var tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }
  return chars.slice(0, length).join("");
}

/** 强度：长度与字符集数量的粗略档位，只用来提示「够不够」。 */
function strength(text) {
  var value = String(text || "");
  var kinds = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(function (re) { return re.test(value); }).length;
  var score = value.length + kinds * 4;
  if (!value) return { level: "empty", label: "还没有生成", hint: "" };
  if (score < 24) return { level: "weak", label: "偏弱", hint: "加长到 16 位以上，或打开数字/符号" };
  if (score < 32) return { level: "ok", label: "够用", hint: "重要账号建议 20 位以上" };
  return { level: "strong", label: "较强", hint: "长度与字符集都够" };
}

function previewBox(h, text, level) {
  return h("div", { className: "wbv-gen-preview", "data-level": level },
    h("code", { className: "wbv-gen-code" }, text || "（先把下面的长度调到 8 以上）"));
}

/** 面板正文：自己的 useState 只放「当前这一个口令」，参数在模块级。 */
function GeneratorSheet(props) {
  var h = props.h;
  var React = props.React;
  var C = props.C;
  var lenS = React.useState(prefs.length);
  var textS = React.useState(props.initial || generate(prefs));
  var flagsS = React.useState({ upper: prefs.upper, digits: prefs.digits, symbols: prefs.symbols, avoidAmbiguous: prefs.avoidAmbiguous });

  function apply(nextLen, flags) {
    prefs.length = clampLength(nextLen);
    prefs.upper = !!flags.upper;
    prefs.digits = !!flags.digits;
    prefs.symbols = !!flags.symbols;
    prefs.avoidAmbiguous = !!flags.avoidAmbiguous;
    lenS[1](prefs.length);
    flagsS[1]({ upper: prefs.upper, digits: prefs.digits, symbols: prefs.symbols, avoidAmbiguous: prefs.avoidAmbiguous });
    textS[1](generate(prefs));
  }

  var info = strength(textS[0]);
  return h("div", { className: "wbv-gen" },
    previewBox(h, textS[0], info.level),
    h("div", { className: "wbv-gen-row" },
      h("span", { className: "wbv-label" }, "长度"),
      h("div", { className: "wbv-gen-len" },
        h(C.Btn, {
          h: h, "aria-label": "减少长度", disabled: lenS[0] <= MIN_LENGTH,
          onClick: function () { apply(lenS[0] - 2, flagsS[0]); },
        }, "−"),
        h("span", { className: "wbv-gen-value", "data-testid": "wbv-gen-length" }, String(lenS[0])),
        h(C.Btn, {
          h: h, "aria-label": "增加长度", disabled: lenS[0] >= MAX_LENGTH,
          onClick: function () { apply(lenS[0] + 2, flagsS[0]); },
        }, "+"))),
    h("div", { className: "wbv-gen-flags" },
      ["upper", "digits", "symbols", "avoidAmbiguous"].map(function (key) {
        var labels = { upper: "大写字母", digits: "数字", symbols: "符号", avoidAmbiguous: "去掉易混字符" };
        return h("label", { className: "wbv-check-label", key: key },
          h("input", {
            type: "checkbox", className: "wbv-check", checked: !!flagsS[0][key],
            onChange: function (e) {
              var flags = Object.assign({}, flagsS[0]);
              flags[key] = e.target.checked;
              apply(lenS[0], flags);
            },
          }),
          h("span", { className: "wbv-check-text" }, labels[key]));
      })),
    h("p", { className: "wbv-hint" }, info.label + (info.hint ? " · " + info.hint : "") + "；生成的口令不会上传，也不会自动保存。"),
    h("div", { className: "wbv-gen-foot" },
      h(C.Btn, { h: h, onClick: function () { textS[1](generate(prefs)); } }, "换一个"),
      h(C.Btn, { h: h, kind: "primary", onClick: function () { if (props.onUse) props.onUse(textS[0]); } }, "使用这个密码")));
}

/** 从表单里打开生成面板：bottom 半屏，可拖到 92%，关闭落回表单屏。 */
function openSheet(M, onUse) {
  var h = M.h; // 面板的 render 闭包在 push 那一刻定型，必须在这里就抓住 loader
  M.stage.open({
    id: "vault-password-generator",
    kind: "bottom",
    title: "生成密码",
    dismissible: true,
    maskLabel: "返回表单",
    render: function () {
      return h(GeneratorSheet, {
        h: h, React: M.React, C: M.C,
        onUse: function (text) { onUse(text); M.stage.close("vault-password-generator"); },
      });
    },
  });
}

module.exports = {
  SETS: SETS,
  MIN_LENGTH: MIN_LENGTH,
  MAX_LENGTH: MAX_LENGTH,
  generate: generate,
  strength: strength,
  openSheet: openSheet,
  GeneratorSheet: GeneratorSheet,
};
