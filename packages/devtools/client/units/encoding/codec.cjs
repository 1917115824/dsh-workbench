"use strict";
/**
 * 编码/解码纯函数集：URL、Base64、Base64URL、Hex、HTML 实体。
 * 全部本地计算；解码失败抛错，由视图转成提示文案。
 */

function toBytes(text) {
  return new TextEncoder().encode(String(text));
}

function fromBytes(bytes) {
  // fatal:true 让非法 UTF-8 直接报错，而不是悄悄替换成 �
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

function bytesToBinary(bytes) {
  var out = "";
  var chunk = 0x8000;
  for (var i = 0; i < bytes.length; i += chunk) {
    out += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return out;
}

function binaryToBytes(binary) {
  var out = new Uint8Array(binary.length);
  for (var i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i) & 0xff;
  return out;
}

function base64Encode(text, urlSafe) {
  var encoded = btoa(bytesToBinary(toBytes(text)));
  if (!urlSafe) return encoded;
  return encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64Decode(text, urlSafe) {
  var value = String(text).replace(/\s+/g, "");
  if (urlSafe) value = value.replace(/-/g, "+").replace(/_/g, "/");
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(value)) throw new Error("bad-base64");
  var padded = value;
  while (padded.length % 4 !== 0) padded += "=";
  return fromBytes(binaryToBytes(atob(padded)));
}

function hexEncode(text) {
  var bytes = toBytes(text);
  var out = "";
  for (var i = 0; i < bytes.length; i += 1) out += (bytes[i] < 16 ? "0" : "") + bytes[i].toString(16);
  return out;
}

function hexDecode(text) {
  var value = String(text).replace(/[\s:]/g, "").replace(/^0x/i, "");
  if (value.length % 2 !== 0) throw new Error("bad-hex-length");
  if (!/^[0-9a-fA-F]*$/.test(value)) throw new Error("bad-hex");
  var bytes = new Uint8Array(value.length / 2);
  for (var i = 0; i < bytes.length; i += 1) bytes[i] = parseInt(value.slice(i * 2, i * 2 + 2), 16);
  return fromBytes(bytes);
}

function urlEncode(text) {
  return encodeURIComponent(String(text));
}

function urlDecode(text) {
  return decodeURIComponent(String(text));
}

var HTML_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
var HTML_NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };

function htmlEncode(text) {
  return String(text).replace(/[&<>"']/g, function (ch) {
    return HTML_MAP[ch];
  });
}

function htmlDecode(text) {
  return String(text).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, function (all, body) {
    if (body.charAt(0) === "#") {
      var isHex = body.charAt(1) === "x" || body.charAt(1) === "X";
      var code = parseInt(isHex ? body.slice(2) : body.slice(1), isHex ? 16 : 10);
      if (!isFinite(code) || code < 0 || code > 0x10ffff) return all;
      return String.fromCodePoint(code);
    }
    var named = HTML_NAMED[body];
    return named === undefined ? all : named;
  });
}

/**
 * 统一入口：codec ∈ url | base64 | base64url | hex | html；direction ∈ encode | decode。
 * 返回 {ok, text} 或 {ok:false, error}；解码异常不抛出到界面之外。
 */
function convert(codec, direction, text) {
  var input = String(text == null ? "" : text);
  var decode = direction === "decode";
  try {
    if (codec === "url") return { ok: true, text: decode ? urlDecode(input) : urlEncode(input) };
    if (codec === "base64") return { ok: true, text: decode ? base64Decode(input, false) : base64Encode(input, false) };
    if (codec === "base64url") return { ok: true, text: decode ? base64Decode(input, true) : base64Encode(input, true) };
    if (codec === "hex") return { ok: true, text: decode ? hexDecode(input) : hexEncode(input) };
    if (codec === "html") return { ok: true, text: decode ? htmlDecode(input) : htmlEncode(input) };
    return { ok: false, error: "unknown-codec" };
  } catch (error) {
    return { ok: false, error: (error && error.message) || "decode-failed" };
  }
}

module.exports = {
  toBytes: toBytes,
  fromBytes: fromBytes,
  base64Encode: base64Encode,
  base64Decode: base64Decode,
  hexEncode: hexEncode,
  hexDecode: hexDecode,
  urlEncode: urlEncode,
  urlDecode: urlDecode,
  htmlEncode: htmlEncode,
  htmlDecode: htmlDecode,
  convert: convert,
};
