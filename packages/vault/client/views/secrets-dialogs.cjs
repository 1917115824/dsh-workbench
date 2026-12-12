"use strict";
/**
 * 凭据页的三个弹层：解锁、所属凭据集（只读）、删除确认。
 *
 * 列表与抽屉的代码已经够长，弹层又没有窄宽两套形态，集中在这里只留一份：
 * 视图那边只传状态槽与回调，不传渲染细节。
 */
var C = require("../ui/common.cjs");
var P = require("../ui/page.cjs");
var Dialog = require("../ui/dialog.cjs").Dialog;
var ConfirmDialog = require("../ui/dialog.cjs").ConfirmDialog;
var AskPassphrase = require("../ui/ask-passphrase.cjs");

/** 解锁弹层：编辑时撞上锁定会用它续上回填；取消要连编辑面板一起关掉。 */
function renderUnlock(ctx) {
  var h = ctx.h;
  var unlockS = ctx.unlockS;
  if (!unlockS[0]) return null;
  return h(AskPassphrase, {
    h: h,
    React: ctx.React,
    C: C,
    title: "解锁保险箱",
    hint: "解锁状态只保存在当前进程内存，空闲超时会自动锁定。",
    label: "主口令",
    value: unlockS[0].value,
    busy: unlockS[0].busy,
    error: unlockS[0].error,
    show: unlockS[0].show,
    onChange: function (v) { unlockS[1](Object.assign({}, unlockS[0], { value: v })); },
    onToggle: function () { unlockS[1](Object.assign({}, unlockS[0], { show: !unlockS[0].show })); },
    onCancel: function () {
      if (unlockS[0].busy) return;
      unlockS[1](null);
      if (ctx.fillPendingS[0]) {
        ctx.fillPendingS[1](null);
        ctx.closeForm();
        ctx.msgS[1]("已关闭编辑：查看当前明文需要先解锁。");
      }
    },
    onConfirm: ctx.confirmUnlock,
  });
}

/** 所属凭据集：只读清单，按名称排序；改归属统一去「凭据集」页。 */
function renderSetsOf(ctx) {
  var h = ctx.h;
  var d = ctx.setsOfS[0];
  if (!d) return null;
  var setIndex = ctx.setIndex;
  var items = (d.row.setIds || []).map(function (id) {
    return { id: id, name: (setIndex[id] && setIndex[id].name) || id, count: setIndex[id] ? setIndex[id].count : 0 };
  }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name), "zh-Hans-CN"); });
  return h(Dialog, {
    h: h,
    React: ctx.React,
    title: "所属凭据集",
    titleId: "wbv-sets-of-title",
    onClose: function () { ctx.setsOfS[1](null); },
    closeLabel: "关闭",
  },
    h("p", { className: "wbv-modal-sub" }, "「" + d.row.name + "」共 " + items.length + " 个凭据集；凭据集归属在「凭据集」页修改。"),
    items.length
      ? h("div", { className: "wbv-chips wbv-sets-of" },
          items.map(function (item) {
            return h("span", { key: item.id, className: "wbv-chip", title: item.name + " · " + item.count + " 条" },
              h("span", null, item.name),
              h("span", { className: "wbv-muted" }, item.count + " 条"));
          }))
      : h(C.Empty, { h: h, text: "未加入任何凭据集" }),
    h("div", { className: "wbv-modal-foot" },
      h(C.Btn, { h: h, onClick: function () { ctx.setsOfS[1](null); } }, "关闭")));
}

/** 删除确认：绑定它的连接器会失效，措辞要写明不可恢复。 */
function renderDelete(ctx) {
  var h = ctx.h;
  var delS = ctx.delS;
  if (!delS[0]) return null;
  return h(ConfirmDialog, {
    h: h,
    React: ctx.React,
    title: "删除凭据「" + delS[0].row.name + "」？",
    message: "绑定它的连接器会失效；删除后明文无法恢复。",
    confirmText: "确认删除",
    busyText: "删除中…",
    busy: ctx.busyS[0],
    onCancel: function () { if (!ctx.busyS[0]) delS[1](null); },
    onConfirm: ctx.confirmRemove,
  });
}

module.exports = { renderUnlock: renderUnlock, renderSetsOf: renderSetsOf, renderDelete: renderDelete };
