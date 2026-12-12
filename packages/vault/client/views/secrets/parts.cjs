"use strict";
/**
 * 凭据页的档位无关部件：表格/卡片行、行详情、弹层外壳。
 *
 * 各档壳只负责「怎么摆」——页头放几个动作、工具条在不在、列表走表格还是卡片行；
 * 行长什么样、详情里有哪些字段、弹层挂在哪个栈上，都在这里，避免每拆一档就复制一遍。
 */
var Icons = require("../../ui/icons.cjs");
var GLYPHS = Icons.ICONS;
var C = require("../../ui/common.cjs");
var N = require("../../ui/notice.cjs");
var P = require("../../ui/page.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");
var K = require("../../ui/kinds.cjs");
var renderSecretForm = require("../secrets-form.cjs").renderSecretForm;
var D = require("../secrets-dialogs.cjs");

var Eye = GLYPHS["eye"];
var Pencil = GLYPHS["pencil"];
var Trash = GLYPHS["trash-2"];
var Folders = GLYPHS["folder"];
var SearchPicker = require("../../../../lib/search-picker.cjs");
var Lock = require("../../ui/lock.cjs");

// 类型筛选的候选是静态八项；SearchPicker 传 items 时走本地过滤，不需要任何 action。
var KIND_ITEMS = K.CREATABLE_KINDS.map(function (kind) {
  return { id: kind, name: K.KIND_LABEL[kind] || kind };
});
var KIND_TEXTS = {
  all: "凭据类型",
  selected: "已选",
  clear: "清空",
  selectAll: "全选",
  searchPlaceholder: "搜索类型",
  empty: "没有可选类型",
  noMatch: "没有匹配的类型",
  noMore: "共 " + K.CREATABLE_KINDS.length + " 种类型",
};

/** 类型多选：宽/中档的工具条与窄档的筛选抽屉共用同一份。 */
function renderKindPicker(M) {
  var h = M.h;
  return h(SearchPicker, {
    h: M.h,
    React: M.React,
    mode: "multi",
    selectAll: true,
    label: "类型",
    title: "凭据类型",
    items: KIND_ITEMS,
    selected: M.pickedKinds,
    autoFocus: false,
    classes: { root: "wbv-filter", btn: "wbv-filter-btn", btnOn: "on", menu: "wbv-filter-menu" },
    texts: KIND_TEXTS,
    onChange: function (next) { M.setKinds(next); },
  });
}

/** 工具条：搜索框 + 类型多选。宽档与中档都有，窄档把它整体收进底部抽屉。 */
function renderToolbar(M) {
  var h = M.h;
  return h(P.Toolbar, { h: h },
    h(P.Input, {
      h: h,
      className: "wbv-search",
      placeholder: "搜索名称、备注或凭据集",
      "aria-label": "搜索凭据",
      value: M.snap.q,
      onChange: function (e) { M.setQ(e.target.value); },
      onKeyDown: function (e) { if (e.key === "Enter") M.load(); },
    }),
    renderKindPicker(M),
    h("span", { className: "wbv-toolbar-tail" }));
}

/** 备注：新数据统一用 meta.note；旧数据回退「用户名 · URL」。 */
function noteOf(meta) {
  if (!meta) return "";
  if (meta.note) return String(meta.note);
  return [meta.username, meta.url].filter(Boolean).join(" · ");
}

function emptyForm() {
  // setId / groupId 是新增时的归属（二选一）：schema 只收一个，分组会落到它的默认集合。
  return { id: "", name: "", kinds: ["password"], secret: "", note: "", multiline: false, setId: "", groupId: "" };
}

function metaOf(row) {
  try { return JSON.parse(row.meta || "{}"); } catch (e) { return {}; }
}

/**
 * 表格列：宽档保留「类型 / 最近使用」两列，中档只留名称、备注与操作。
 * 列集是结构差异，所以按壳传进来的档位取，不由 CSS 隐藏。
 */
function columnsFor(tier) {
  if (tier === "mid") {
    return [
      { key: "name", label: "名称" },
      { key: "note", label: "备注" },
      { key: "ops", label: "操作", align: "right" },
    ];
  }
  return [
    { key: "name", label: "名称" },
    { key: "kind", label: "类型", className: "wbv-c-kind" },
    { key: "note", label: "备注" },
    { key: "used", label: "最近使用", className: "wbv-c-used" },
    { key: "ops", label: "操作", align: "right" },
  ];
}

/**
 * 行锚图标：名称左侧的类型图标，口径与右侧「类型」胶囊同源（kinds.cjs 的 KIND_ICON）。
 * 一条凭据多种类型时取第一个，title 里列出全部；没有类型的旧数据由 kindEntries 兜底「其它」。
 */
function kindAnchor(M, row) {
  var h = M.h;
  var kinds = K.kindsOf(row);
  var first = K.kindEntries(kinds)[0];
  return h("span", { className: "wbv-cell-kind", title: K.kindsText(kinds) },
    h(Icons.Icon, { name: K.KIND_ICON[first.id] || K.KIND_ICON.other, size: "inline" }));
}

function renderRow(M, row) {
  var h = M.h;
  var meta = metaOf(row);
  var withKind = M.tier !== "mid";
  return h("tr", { key: row.id },
    h("td", null,
      h("div", { className: "wbv-cell-name" }, kindAnchor(M, row), h("div", { className: "wbv-cell-main" }, row.name)),
      h("div", { className: "wbv-cell-sub" }, row.id)),
    withKind ? h("td", { className: "wbv-c-kind", title: K.kindsText(K.kindsOf(row)) }, K.kindPills(h, K.kindsOf(row))) : null,
    h("td", null, noteOf(meta) || "—"),
    withKind ? h("td", { className: "wbv-c-used" }, C.fmtTime(row.lastUsedAt, M.lang)) : null,
    h("td", null, h("div", { className: "wbv-actions" },
      h(C.Btn, { h: h, kind: "ghost", onClick: function () { M.revealRow(row); } }, iconLabel(h, Eye, "查看")),
      h(C.Btn, { h: h, kind: "ghost", onClick: function () { M.startEdit(row); } }, iconLabel(h, Pencil, "编辑")),
      // 凭据集信息改到操作列：一条凭据可能挂十几个凭据集，铺在列表里会把行高撑成好几行。
      h(C.Btn, {
        h: h,
        kind: "ghost",
        title: "查看所属凭据集",
        "aria-label": "查看所属凭据集",
        onClick: function () { M.openSets(row); },
      }, iconLabel(h, Folders, "所属凭据集")),
      h(C.Btn, { h: h, kind: "ghost wbv-delete", onClick: function () { M.remove(row); } }, iconLabel(h, Trash, "删除")))));
}

function renderTable(M, rows) {
  var h = M.h;
  return h(P.DataTable, { h: M.h, label: "凭据列表", columns: columnsFor(M.tier), rows: rows, renderRow: function (row) { return renderRow(M, row); } });
}

/**
 * 卡片行：窄档只留名称与类型，大屏手机档再加一行「最近使用」副信息。
 * 点整行进详情抽屉，行内不再并排四个图标。
 */
function renderCards(M, rows, detailed) {
  var h = M.h;
  return h("div", { className: "wbv-cards" }, rows.map(function (row) {
    return h("button", {
      key: row.id,
      type: "button",
      className: "wbv-card-btn",
      onClick: function () { M.openRow(row); },
    }, h(P.CardRow, {
      h: h,
      rowId: row.id,
      // 标题本身带行锚图标：卡片档与表格档同一枚图标，不是另起一套映射。
      title: h(M.React.Fragment, null, kindAnchor(M, row), h("span", { className: "wbv-card-row-title-text" }, row.name)),
      badges: K.kindPills(h, K.kindsOf(row)),
      meta: detailed ? "最近使用 " + (row.lastUsedAt ? C.fmtTime(row.lastUsedAt, M.lang) : "从未使用") : "",
    }));
  }));
}

/** 行详情：面板正文。读的是共享状态里的当前行，换档重建面板也不会丢。 */
function renderDetailBody(M) {
  var h = M.h;
  var row = M.snap.activeRow;
  if (!row) return null;
  var meta = metaOf(row);
  return h(M.React.Fragment, null,
    h("div", { className: "wbv-detail-title" }, row.name),
    h("div", { className: "wbv-detail-meta" }, K.kindPills(h, K.kindsOf(row))),
    h("div", { className: "wbv-field" },
      h("span", { className: "wbv-field-label" }, "备注"),
      h("div", { className: "wbv-field-value" }, noteOf(meta) || "未填写")),
    h("div", { className: "wbv-field" },
      h("span", { className: "wbv-field-label" }, "最近使用"),
      h("div", { className: "wbv-field-value" },
        row.lastUsedAt ? C.fmtTime(row.lastUsedAt, M.lang) : "从未使用")),
    h("div", { className: "wbv-muted" },
      "明文不在这里铺开：点下方「查看明文」在独立抽屉里看，30 秒后自动隐藏。"));
}

function renderDetailFoot(M) {
  var h = M.h;
  var row = M.snap.activeRow;
  if (!row) return null;
  return h("div", { className: "wbv-modal-foot" },
    h(C.Btn, { h: h, kind: "primary", onClick: function () { M.revealRow(row); } }, iconLabel(h, Eye, "查看明文")),
    h(C.Btn, { h: h, onClick: function () { M.startEdit(row); } }, iconLabel(h, Pencil, "编辑")),
    h(C.Btn, { h: h, onClick: function () { M.openSets(row); } }, iconLabel(h, Folders, "所属凭据集")),
    h(C.Btn, { h: h, kind: "danger", onClick: function () { M.remove(row); } }, iconLabel(h, Trash, "删除")));
}

/** 锁定提示条：宽/中档平铺在列表上方，卡片档直接由页头「解锁」入口承担。 */
function renderLockedNotice(M) {
  if (!M.locked || !M.lockedInline) return null;
  var h = M.h;
  return h(N.Notice, { h: M.h, kind: "error", text: "保险箱已锁定：新增、编辑和查看明文都需要先用主口令解锁。点右上角「解锁」，或直接保存时按提示解锁。" });
}

/** 列表主体：类型未选 / 无数据 / 有数据三种终态，各档共用。 */
function renderListBody(M, rows, onEmptyAction) {
  var h = M.h;
  if (M.snap.loading) return h(C.Empty, { h: h, text: "读取中…" });
  var picked = M.snap.kinds || [];
  if (!picked.length) {
    return h(P.EmptyState, {
      h: h,
      icon: GLYPHS["tag"],
      title: "未选择类型",
      hint: "类型筛选里至少要勾选一种类型；点「全选」可以恢复显示全部凭据。",
    });
  }
  if (!rows.length) {
    return h(P.EmptyState, {
      h: h,
      icon: M.filtered ? GLYPHS["search"] : GLYPHS["key-round"],
      title: M.filtered ? "没有匹配的凭据" : "还没有凭据",
      hint: M.filtered
        ? "换个关键词或类型试试。"
        : "新增一条后，把它加入凭据集；站点账号会自动用账号 id 作为凭据集名，并把登录名写进账号。",
    }, M.filtered ? null : onEmptyAction);
  }
  return M.cardList ? renderCards(M, rows, M.tier === "compact") : renderTable(M, rows);
}

/**
 * 解锁 / 所属凭据集 / 删除确认 +（宽中档的）编辑弹窗，各档共用。
 * 窄屏新增/编辑是整屏分步（`secrets/form-screen.cjs`），传 skipForm 把它排除掉，
 * 否则同一份草稿会同时出现在弹窗和整屏里。
 */
function renderOverlays(M, opts) {
  var h = M.h;
  var skipForm = !!(opts && opts.skipForm);
  return [
    M.snap.editing && !skipForm ? renderSecretForm({
      h: h,
      React: M.React,
      formS: M.formS,
      showSecretS: M.showSecretS,
      fillS: M.fillS,
      busyS: M.busyS,
      msgS: M.msgS,
      save: M.save,
      closeForm: M.closeForm,
    }) : null,
    D.renderUnlock({
      h: h,
      React: M.React,
      unlockS: M.unlockS,
      fillPendingS: M.fillPendingS,
      closeForm: M.closeForm,
      confirmUnlock: M.confirmUnlock,
      msgS: M.msgS,
    }),
    D.renderSetsOf({ h: h, React: M.React, setsOfS: M.setsOfS, setIndex: M.setIndex }),
    D.renderDelete({ h: h, React: M.React, delS: M.delS, busyS: M.busyS, confirmRemove: M.confirmRemove }),
  ];
}

// 明文视图由 reveal 模块自己建，这里只把引用摆到壳里，保持安全模块是唯一入口。
function renderReveal(M) {
  return M.reveal.view;
}

/** 守卫还没读到状态时的占位：与锁定态同样的外壳，避免布局跳变。 */
function renderLoading(M) {
  var h = M.h;
  return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h: h, text: "正在读取保险箱状态…" }));
}

/** 内联锁层（宽/中档）：Gate 就在主平面上，overlay 盖不过它，也不需要面板栈。 */
function renderGateBase(M) {
  var h = M.h;
  return h("div", { className: "wbv wbv-gate-base" },
    h(Lock.Gate, {
      h: h,
      React: M.React,
      C: C,
      api: M.api,
      error: M.guard.error,
      onUnlocked: function () { M.refreshGuard(); M.load(); },
    }));
}

function renderErrorNotice(M) {
  var h = M.h;
  return h(N.Notice, { h: M.h, kind: "error", text: M.snap.error || M.snap.msg });
}

/** 空态里的主操作：各档都是「新增凭据」，只在这里写一次。 */
function renderCreateButton(M, label) {
  var h = M.h;
  return h(C.Btn, { h: h, kind: "primary", onClick: M.startCreate }, iconLabel(h, GLYPHS["plus"], label || "新增凭据", { short: true }));
}

module.exports = {
  noteOf: noteOf,
  emptyForm: emptyForm,
  metaOf: metaOf,
  KIND_ITEMS: KIND_ITEMS,
  KIND_TEXTS: KIND_TEXTS,
  renderKindPicker: renderKindPicker,
  renderToolbar: renderToolbar,
  columnsFor: columnsFor,
  kindAnchor: kindAnchor,
  renderRow: renderRow,
  renderTable: renderTable,
  renderCards: renderCards,
  renderDetailBody: renderDetailBody,
  renderDetailFoot: renderDetailFoot,
  renderLockedNotice: renderLockedNotice,
  renderListBody: renderListBody,
  renderOverlays: renderOverlays,
  renderReveal: renderReveal,
  renderLoading: renderLoading,
  renderGateBase: renderGateBase,
  renderErrorNotice: renderErrorNotice,
  renderCreateButton: renderCreateButton,
};
