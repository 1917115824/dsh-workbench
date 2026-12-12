"use strict";
/**
 * 剪贴板：复制后 30 秒自动清空。
 *
 * 为什么单独一份：列表行内的「复制密码」不开弹层（键盘还要留着），
 * 但「用完即清」的安全口径必须与明文弹层完全一致——同名动作两条路径两套清理逻辑，
 * 迟早有一条忘记清。计时器挂在模块上而不是某个壳里：换档、关屏、收起列表都不影响
 * 「30 秒后清空」这个承诺。
 */
var CLEAR_AFTER_MS = 30000;
var timer = null;

/** 拿剪贴板句柄；没有权限或没有 API 时返回 null，调用方给手动复制的回退。 */
function clipboard() {
  if (typeof navigator === "undefined" || !navigator.clipboard) return null;
  var clip = navigator.clipboard;
  return typeof clip.writeText === "function" ? clip : null;
}

function clearLater(text) {
  var clip = clipboard();
  if (!clip) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(function () {
    timer = null;
    // 尽力而为：清空失败不打扰用户（多数浏览器允许写空串，少数会拒绝）。
    Promise.resolve(clip.writeText("")).catch(function () {});
  }, CLEAR_AFTER_MS);
  if (typeof text !== "string") return;
}

/**
 * 写入剪贴板并预约清空。
 * @returns {Promise<{ok: boolean, reason: string}>} 失败时 reason 是给用户看的中文说明
 */
function copy(text) {
  var clip = clipboard();
  if (!clip) return Promise.resolve({ ok: false, reason: "当前环境没有剪贴板权限，请手动选中复制。" });
  var value = String(text === null || text === undefined ? "" : text);
  if (!value) return Promise.resolve({ ok: false, reason: "这一项是空的，没有可复制的内容。" });
  return Promise.resolve(clip.writeText(value)).then(function () {
    clearLater(value);
    return { ok: true, reason: "" };
  }, function () {
    return { ok: false, reason: "复制失败，请手动选中复制。" };
  });
}

/** 立刻清空（用户点「隐藏」或主动收屏时调用）。 */
function clearNow() {
  if (timer) { clearTimeout(timer); timer = null; }
  var clip = clipboard();
  if (!clip) return Promise.resolve(false);
  return Promise.resolve(clip.writeText("")).then(function () { return true; }, function () { return false; });
}

module.exports = { copy: copy, clearNow: clearNow, CLEAR_AFTER_MS: CLEAR_AFTER_MS };
