"use strict";
/**
 * 凭据列表的就地动作：复制密码、显示 / 隐藏。
 *
 * 这里没有「复制用户名」：备注自 0.3.3 起合并为单个 meta.note，凭据不再有独立的用户名字段，
 * 留一个永远读不到数据的复制入口只会弹「没有填用户名」。
 *
 * 为什么明文复制不刷新列表：复制是一次性动作，拉一次 `vault.secretReveal` 即可，
 * 明文既不进 store、也不进 DOM；写入剪贴板后由 `ui/clip.cjs` 统一在 30 秒后清空。
 * 撞上锁定态与详情页「显示明文」同一条路：给锁层 hint 并停下，绝不在前端缓存明文。
 */
var C = require("../../ui/common.cjs");
var clip = require("../../ui/clip.cjs");

var LOCKED_TEXT = /保险箱已锁定|请先解锁/;

function note(M, text) {
  if (M && M.msgS) M.msgS[1](text);
}

/** 复制密码：必须过一次 secretReveal；锁定态提示先解锁，不自动重试。 */
function copySecret(M, row) {
  return C.call(M.api, "vault.secretReveal", { id: row.id }).then(function (r) {
    var secret = (r && r.secret) || "";
    if (!secret) { note(M, "这一条没有可复制的明文。"); return false; }
    return clip.copy(secret).then(function (res) {
      note(M, res.ok ? "已复制密码（剪贴板 30 秒后自动清空）。" : res.reason);
      return res.ok;
    });
  }, function (e) {
    var text = C.errText(e);
    if (LOCKED_TEXT.test(text)) {
      note(M, "保险箱已锁定，请先解锁再复制密码。");
      if (typeof M.askUnlock === "function") M.askUnlock("保险箱已锁定，输入主口令后即可复制密码。");
      return false;
    }
    note(M, text);
    return false;
  });
}

/** 长按快捷菜单：显示 / 隐藏 / 复制密码 / 编辑。 */
function menuItems(M, row, opts) {
  var o = opts || {};
  var revealed = typeof M.reveal.isOpen === "function" && M.reveal.isOpen();
  return [
    revealed
      ? { key: "hide", label: "隐藏明文", icon: "eye", onSelect: function () { M.reveal.close(); if (o.onClose) o.onClose(); } }
      : { key: "show", label: "显示明文", icon: "eye", onSelect: function () { M.reveal.show(row); if (o.onClose) o.onClose(); } },
    { key: "copy-secret", label: "复制密码", icon: "key-round", onSelect: function () { copySecret(M, row); if (o.onClose) o.onClose(); } },
    { key: "edit", label: "编辑", icon: "pencil", onSelect: function () { if (o.onEdit) o.onEdit(row); if (o.onClose) o.onClose(); } },
  ];
}

module.exports = {
  copySecret: copySecret,
  menuItems: menuItems,
};
