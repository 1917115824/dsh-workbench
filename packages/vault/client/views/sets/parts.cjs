"use strict";
/**
 * 凭据集页的档位无关部件：条目行、卡片行、分页、详情正文、表单与删除确认。
 *
 * 这里不判断尺寸段：每种列表形态各是一个函数，由四个壳自己挑（壳里写死自己那一份结构），
 * 所以同一个部件在宽/中/窄档可以长得不一样，而「谁长什么样」只由壳的调用表达。
 */
var C = require("../../ui/common.cjs");
var N = require("../../ui/notice.cjs");
var P = require("../../ui/page.cjs");
var K = require("../../ui/kinds.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var Icon = require("../../ui/icons.cjs").Icon;
var FilterChecklist = require("../../../../lib/filter-checklist.cjs");
var ListPager = require("../../../../lib/list-pager.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");
var Dialog = require("../../ui/dialog.cjs").Dialog;
var ConfirmDialog = require("../../ui/dialog.cjs").ConfirmDialog;
var FormDialog = require("../../ui/dialog.cjs").FormDialog;

var Layers = GLYPHS["layers"];
var Plus = GLYPHS["plus"];
var Refresh = GLYPHS["refresh-cw"];
var Eye = GLYPHS["eye"];

/** 工具条：搜索框与右侧留白，四档共用（窄档把它搬进页头也不影响这一份）。 */
function renderToolbar(M) {
  var h = M.h;
  return h(P.Toolbar, { h: h },
    h(P.Input, {
      h: h,
      className: "wbv-search",
      placeholder: "搜索凭据集名或描述",
      "aria-label": "搜索凭据集",
      value: M.snap.q,
      onChange: function (e) { M.setQ(e.target.value); },
    }),
    h("span", { className: "wbv-toolbar-tail" }));
}

function renderSearch(M) {
  var h = M.h;
  return h(P.Input, {
    h: h,
    className: "wbv-search",
    placeholder: "搜索凭据集名或描述",
    "aria-label": "搜索凭据集",
    value: M.snap.q,
    onChange: function (e) { M.setQ(e.target.value); },
  });
}

/** 空态：无数据 / 无匹配两种终态，主操作都是「新建凭据集」。 */
function renderEmpty(M) {
  var h = M.h;
  var q = String(M.snap.q || "").trim();
  return h(P.EmptyState, {
    h: h,
    icon: q ? GLYPHS["search"] : Layers,
    title: q ? "没有匹配的凭据集" : "还没有凭据集",
    hint: q ? "换个关键词试试。" : "新建一个后，可以把凭据和凭据集组都挂进来。",
  }, h(C.Btn, { h: h, kind: "primary", onClick: M.startCreate },
    h(Icon, { name: "plus", size: "inline", "aria-hidden": true }), "新建凭据集"));
}

function renderLoading(M) {
  var h = M.h;
  return h(C.Empty, { h: h, text: "读取凭据集…" });
}

/**
 * 中档条目：一行一个，图标 + 名称 + 条数，副信息写描述与凭据集组数。
 * `onPick` 决定点击后详情往哪去：宽档留在右栏（缺省 openSet），中档没有右栏，压栈看整屏面板。
 */
function renderItems(M, onPick) {
  var h = M.h;
  var pick = onPick || function (setRow) { M.openSet(setRow); };
  var page = ListPager.clampPage(M.snap.page, M.items.length, M.pageSize);
  return ListPager.pageSlice(M.items, page, M.pageSize).map(function (setRow) {
    var on = M.active && M.active.id === setRow.id;
    return h("button", {
      key: setRow.id,
      type: "button",
      className: "wbv-item" + (on ? " on" : ""),
      "aria-pressed": on ? "true" : "false",
      onClick: function () { pick(setRow); },
    },
      h("div", { className: "wbv-item-top" },
        h(Icon, { name: "layers", size: "inline", className: "wbv-item-icon", "aria-hidden": true }),
        h("span", { className: "wbv-item-title" }, setRow.name),
        h("span", { className: "wbv-grow" }),
        h("span", { className: "wbv-pill" }, (setRow.secretCount || 0) + " 条")),
      h("div", { className: "wbv-item-sub" },
        (setRow.description || "—") + " · " + (setRow.groupIds || []).length + " 个凭据集组"));
  });
}

/**
 * 卡片行：窄档与大屏手机档共用一份骨架，副信息由壳决定要不要。
 * detailed=false 时只留名称与条数，描述/组数都不渲染（结构差异，不是 CSS 显隐）。
 */
function renderCards(M, detailed) {
  var h = M.h;
  var page = ListPager.clampPage(M.snap.page, M.items.length, M.pageSize);
  return ListPager.pageSlice(M.items, page, M.pageSize).map(function (setRow) {
    var on = M.active && M.active.id === setRow.id;
    return h("button", {
      key: setRow.id,
      type: "button",
      className: "wbv-card-btn" + (on ? " on" : ""),
      "aria-pressed": on ? "true" : "false",
      onClick: function () { M.openDetailPanel(setRow); },
    }, h(P.CardRow, {
      h: h,
      title: setRow.name,
      badges: h("span", { className: "wbv-pill" }, (setRow.secretCount || 0) + " 条"),
      note: detailed ? (setRow.description || "未填写描述") : "",
      meta: detailed ? (setRow.groupIds || []).length + " 个凭据集组" : "",
    }));
  });
}

function renderPager(M) {
  var h = M.h;
  if (ListPager.pageCount(M.items.length, M.pageSize) <= 1) return null;
  var page = ListPager.clampPage(M.snap.page, M.items.length, M.pageSize);
  return h(ListPager, {
    h: h,
    key: "pager",
    page: page,
    pageSize: M.pageSize,
    total: M.items.length,
    label: "凭据集",
    onChange: function (next) { M.setPage(next); },
  });
}

/** 滚动容器：类名由壳挑（列表体 / 单列主体），滚动偏移与 ref 从共享台账来。 */
function renderScroll(M, children, className) {
  var h = M.h;
  return h("div", Object.assign({ className: className || "wbv-list-body" }, M.scroll), children);
}

/** 列表主体：加载 / 空 / 条目 + 分页，四档共用。 */
function renderListBody(M, rows, pager) {
  var h = M.h;
  return renderScroll(M, [
    M.snap.loading ? renderLoading(M) : M.items.length === 0 ? renderEmpty(M) : rows,
    pager || null,
  ]);
}

/** 详情正文：宽档挂在右栏 Card 里，其余档挂在 full 面板里，共用这一份结构。 */
function renderDetailBody(M) {
  var h = M.h;
  var active = M.active;
  var detail = M.detail || {};
  if (!active) return h(C.Empty, { h: h, text: "左侧选一个凭据集，查看凭据与凭据集组。" });
  return h(M.React.Fragment, null,
    h("div", { className: "wbv-muted", style: { marginBottom: "10px" } },
      active.description || "未填写描述"),
    detail.error ? h(N.Notice, { h: h, kind: "error", text: detail.error }) : null,
    h("div", { className: "wbv-section-title" },
      h(Icon, { name: "key-round", size: "section", "aria-hidden": true }), "凭据集内凭据"),
    (detail.secrets || []).length === 0
      ? h("div", { className: "wbv-muted" }, "还没有凭据。点右上角「编辑」，在面板里勾选要挂入的凭据。")
      // 一条凭据一行：名称 + 类型 + 一行副信息，主入口只有「查看明文」，不再铺四列表格。
      : h("div", { className: "wbv-cards" }, (detail.secrets || []).map(function (s) {
          return h(P.CardRow, {
            h: h,
            key: s.id,
            rowId: s.id,
            title: s.name,
            badges: K.kindPills(h, K.kindsOf(s)),
            note: s.note ? s.note : "未填备注",
            meta: C.fmtTime(s.updatedAt, M.lang),
            actions: [
              h(C.Btn, {
                h: h,
                key: "eye",
                kind: "ghost",
                disabled: M.reveal.busy,
                title: "查看明文",
                "aria-label": "查看明文",
                onClick: function () { M.reveal.show(s); },
              }, iconLabel(h, Eye, "查看明文")),
            ],
          });
        })),
    h("div", { className: "wbv-section-title", style: { marginTop: "14px" } },
      h(Icon, { name: "folder-tree", size: "card", "aria-hidden": true }), "挂靠凭据集组"),
    h("div", { className: "wbv-chips" },
      (M.snap.groups || []).length === 0 ? h("span", { className: "wbv-muted" }, "还没有凭据集组。") :
        (M.snap.groups || []).map(function (grp) {
          var on = (detail.groups || []).indexOf(grp.id) >= 0;
          return h("label", { key: grp.id, className: "wbv-chip", style: { cursor: "pointer" } },
            h("input", {
              type: "checkbox",
              checked: on,
              disabled: M.snap.busy,
              onChange: function (e) { M.toggleGroup(grp.id, e.target.checked); },
            }),
            h("span", null, grp.name));
        })));
}

/** 抽屉 footer：一屏一件事，动作集中在底部。 */
function renderDetailFoot(M) {
  var h = M.h;
  var active = M.active;
  if (!active) return null;
  return h("div", { className: "wbv-modal-foot" },
    h(C.Btn, { h: h, onClick: function () { M.startEdit(active); } },
      h(Icon, { name: "pencil", size: "inline", "aria-hidden": true }), "编辑"),
    h(C.Btn, { h: h, kind: "danger", onClick: function () { M.removeSet(active); } },
      h(Icon, { name: "trash-2", size: "inline", "aria-hidden": true }), "删除凭据集"));
}

/** 新建 / 编辑凭据集：两步表单（基本信息 → 关联凭据），弹窗外壳来自 ui/dialog.cjs。 */
function renderFormDialog(M) {
  var h = M.h;
  var React = M.React;
  var draft = M.snap.draft;
  if (!draft) return null;
  function patch(v) { M.patchDraft(v); }
  return h(FormDialog, {
    h: h,
    React: React,
    title: draft.id ? "编辑凭据集" : "新建凭据集",
    titleId: "wbv-set-form-title",
    icon: draft.id ? "pencil" : "plus",
    bodyClassName: "wbv-modal-body",
    steps: [
      {
        key: "basic",
        label: "基本信息",
        hint: "凭据集名与外观",
        render: function (hh) {
          return hh("div", { className: "wbctl-form" },
            hh(C.Field, { h: hh, label: "凭据集名", hint: "凭据集是凭据的归类容器，名称在凭据集页可见" },
              hh(P.Input, {
                h: hh,
                autoFocus: true,
                value: draft.name,
                placeholder: "如 acc_1 / 工作邮箱",
                onChange: function (e) { patch({ name: e.target.value }); },
              })),
            hh(C.Field, { h: hh, label: "描述", hint: "可选，一句话说明用途" },
              hh(P.Input, {
                h: hh,
                value: draft.description,
                placeholder: "可选",
                onChange: function (e) { patch({ description: e.target.value }); },
              })));
        },
        validate: function () { return String(draft.name || "").trim() ? "" : "凭据集名不能为空"; },
      },
      {
        key: "secrets",
        label: "关联凭据",
        hint: "可跳过；保存凭据集时一并建立关联",
        optional: true,
        render: function (hh) {
          // 清单直接铺在表里：弹窗里再点一次按钮才展开既多一步，浮层还容易被裁切，这里省掉触发器。
          var q = (M.snap.pickQ || "").trim().toLowerCase();
          var rows = (M.snap.secrets || []).filter(function (sec) {
            if (!q) return true;
            var kind = K.KIND_LABEL[sec.kind] || sec.kind || "";
            return (sec.name || "").toLowerCase().indexOf(q) >= 0 || kind.toLowerCase().indexOf(q) >= 0;
          });
          var notes = draft.notes || {};
          var picked = (draft.secretIds || []).map(function (id) {
            var hit = (M.snap.secrets || []).filter(function (sec) { return sec.id === id; })[0];
            return { id: id, name: hit ? hit.name : id };
          });
          function setNote(id, value) {
            var next = Object.assign({}, notes);
            next[id] = value;
            patch({ notes: next });
          }
          function toggleSecret(id) {
            var ids = (draft.secretIds || []).slice();
            var at = ids.indexOf(id);
            if (at >= 0) ids.splice(at, 1); else ids.push(id);
            patch({ secretIds: ids });
          }
          return hh("div", { className: "wbctl-form" },
            hh("div", { className: "full" },
              picked.length ? hh(C.Field, {
                h: hh,
                label: "本凭据集的备注",
                hint: "可选：每行只作用于「这条凭据 + 这个凭据集」，不影响凭据本体的备注",
              }, picked.map(function (item) {
                return hh("div", { key: item.id, className: "wbv-note-row" },
                  hh("span", { className: "wbv-note-name", title: item.name }, item.name),
                  hh(P.Input, {
                    h: hh,
                    value: notes[item.id] || "",
                    maxLength: 200,
                    placeholder: "如：工作邮箱 / 每月轮换",
                    "aria-label": item.name + " 的备注",
                    onChange: function (e) { setNote(item.id, e.target.value); },
                  }));
              })) : null,
            hh(C.Field, { h: hh, label: "凭据", hint: "上面直接搜、下面直接勾；空凭据集也能保存，稍后再挂" },
              hh(FilterChecklist, {
                items: rows.map(function (sec) {
                  return { id: sec.id, name: sec.name, meta: K.KIND_LABEL[sec.kind] || sec.kind };
                }),
                selected: draft.secretIds || [],
                onToggle: toggleSecret,
                query: M.snap.pickQ,
                onQuery: function (v) { M.setPickQ(v); },
                title: "保险箱里的凭据",
                total: (M.snap.secrets || []).length,
                selectedText: "已选",
                clearText: "清空",
                onClear: function () {
                  if (M.snap.busy) return;
                  patch({ secretIds: [] });
                },
                searchPlaceholder: "搜索凭据名或类型",
                emptyText: "保险箱还没有凭据，先去凭据页新建一条",
                noMatchText: "没有匹配的凭据",
                loadingText: "读取中…",
                disabled: M.snap.busy,
                autoFocus: false,
              }))));
        },
        validate: function () { return ""; },
      },
    ],
    submitting: M.snap.busy,
    error: M.snap.msg,
    onClose: M.snap.busy ? null : function () { M.patchDraft(null); },
    onSubmit: M.saveDraft,
    submitText: "保存",
    cancelText: "取消",
    nextText: "下一步",
    backText: "上一步",
  });
}

function renderDeleteConfirm(M) {
  var h = M.h;
  var del = M.snap.del;
  if (!del) return null;
  return h(ConfirmDialog, {
    h: h,
    React: M.React,
    title: "删除凭据集「" + del.set.name + "」？",
    message: "只解除与凭据、凭据集组的关联，凭据本身保留。",
    confirmText: "确认删除",
    busyText: "删除中…",
    busy: M.snap.busy,
    onCancel: function () { if (!M.snap.busy) M.setDel(null); },
    onConfirm: M.confirmRemoveSet,
  });
}

/** 提示条：列表与动作错误共用一条 error Notice。 */
function renderNotice(M) {
  var h = M.h;
  return h(N.Notice, { h: h, kind: "error", text: M.snap.error || M.snap.msg });
}

function renderCreateBtn(M, short) {
  var h = M.h;
  return h(C.Btn, { h: h, key: "create", kind: "primary", onClick: M.startCreate },
    iconLabel(h, Plus, "新建凭据集", { short: Boolean(short) }));
}

function renderRefreshBtn(M, short) {
  var h = M.h;
  return h(C.Btn, { h: h, key: "refresh", onClick: M.load },
    iconLabel(h, Refresh, "刷新", { short: Boolean(short) }));
}

module.exports = {
  renderToolbar: renderToolbar,
  renderSearch: renderSearch,
  renderEmpty: renderEmpty,
  renderLoading: renderLoading,
  renderItems: renderItems,
  renderCards: renderCards,
  renderPager: renderPager,
  renderListBody: renderListBody,
  renderScroll: renderScroll,
  renderDetailBody: renderDetailBody,
  renderDetailFoot: renderDetailFoot,
  renderFormDialog: renderFormDialog,
  renderDeleteConfirm: renderDeleteConfirm,
  renderNotice: renderNotice,
  renderCreateBtn: renderCreateBtn,
  renderRefreshBtn: renderRefreshBtn,
};
