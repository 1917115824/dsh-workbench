"use strict";
/**
 * 凭据集组的新建 / 编辑表单弹层：名称 + 描述 + 勾选挂靠的凭据集（分页清单）。
 *
 * 从 views/groups.cjs 抽出来单独一份：列表与详情按宽窄档走两套结构，
 * 表单两档完全一样，跟着列表一起变胖只会让那个文件越来越难读。
 */
var C = require("../ui/common.cjs");
var N = require("../ui/notice.cjs");
var P = require("../ui/page.cjs");
var Dialog = require("../ui/dialog.cjs").Dialog;
var FilterChecklist = require("../../../lib/filter-checklist.cjs");

/**
 * @param ctx.h / ctx.React
 * @param ctx.formS 表单状态槽
 * @param ctx.pickS 凭据集候选清单状态槽
 * @param ctx.patchForm / ctx.toggleFormSet  字段与勾选回调
 * @param ctx.pickQuery / ctx.pickClear / ctx.pickMore  候选清单搜索与翻页
 * @param ctx.closeForm / ctx.submitForm  关闭与提交
 */
function renderGroupForm(ctx) {
  var h = ctx.h;
  var React = ctx.React;
  var formS = ctx.formS;
  var pickS = ctx.pickS;
  var patchForm = ctx.patchForm;
  var toggleFormSet = ctx.toggleFormSet;
  var pickQuery = ctx.pickQuery;
  var pickClear = ctx.pickClear;
  var pickMore = ctx.pickMore;
  var closeForm = ctx.closeForm;
  var submitForm = ctx.submitForm;
  var PICK_PAGE = ctx.PICK_PAGE;
  return h(Dialog, {
      h: h,
      React: React,
      title: formS[0].mode === "edit" ? "编辑凭据集组" : "新建凭据集组",
      titleId: "wbv-group-form-title",
      icon: formS[0].mode === "edit" ? "pencil" : "plus",
      busy: formS[0].busy,
      onClose: closeForm,
      closeOnEscape: !formS[0].busy,
      closeOnMask: !formS[0].busy,
      autoFocus: false,
    },
      h("div", { className: "wbv-modal-body" },
        h(C.Field, { h: h, label: "凭据集组名称" },
          h(P.Input, {
            h: h,
            value: formS[0].name,
            placeholder: "如 少数派 / 工作邮箱",
            disabled: formS[0].busy,
            autoFocus: true,
            onChange: function (e) { patchForm({ name: e.target.value }); },
          })),
        h(C.Field, { h: h, label: "描述" },
          h(P.Input, {
            h: h,
            value: formS[0].description,
            placeholder: "可选",
            disabled: formS[0].busy,
            onChange: function (e) { patchForm({ description: e.target.value }); },
          })),
        h(C.Field, { h: h, label: "凭据集（可多选）", hint: "勾选的凭据集会一并挂到这个凭据集组" },
          h(FilterChecklist, {
            items: pickS[0].rows.slice(0, pickS[0].page * PICK_PAGE).map(function (set) {
              return { id: set.id, name: set.name, meta: (set.secretCount || 0) + " 条" };
            }),
            selected: formS[0].setIds || [],
            onToggle: toggleFormSet,
            query: pickS[0].q,
            onQuery: pickQuery,
            title: "全部凭据集",
            total: pickS[0].rows.length,
            selectedText: "已选",
            clearText: "清空",
            onClear: pickClear,
            searchPlaceholder: "搜索凭据集名、账号或描述",
            loading: pickS[0].loading,
            hasMore: pickS[0].page * PICK_PAGE < pickS[0].rows.length,
            onLoadMore: pickMore,
            emptyText: "还没有凭据集，可先建组，再到「凭据集」页新建",
            noMatchText: "没有匹配的凭据集",
            noMoreText: pickS[0].rows.length > PICK_PAGE ? "没有更多" : "",
            loadingText: "加载中…",
            disabled: formS[0].busy,
            autoFocus: false,
          })),
        h(N.Notice, { h: h, kind: "error", text: formS[0].error })),
      h("div", { className: "wbv-modal-foot" },
        h("span", { className: "wbv-grow" }),
        h(C.Btn, { h: h, disabled: formS[0].busy, onClick: closeForm }, "取消"),
        h(C.Btn, { h: h, kind: "primary", disabled: formS[0].busy, onClick: submitForm },
          formS[0].busy
            ? (formS[0].mode === "edit" ? "保存中…" : "创建中…")
            : (formS[0].mode === "edit" ? "保存" : "创建"))));
}

module.exports = { renderGroupForm: renderGroupForm };
