"use strict";
/**
 * 凭据集组页的档位无关部件：条目行 / 卡片行 / 分段明细 / 表单 / 删除确认 / 关联对象弹层。
 *
 * 结构差异不在这个文件里判：每种列表形态各是一个函数，壳自己挑自己那一份，
 * 所以「宽档左栏条目」和「窄档整行卡片」是两段代码，不是同一段 CSS 的显隐。
 */
var C = require("../../ui/common.cjs");
var N = require("../../ui/notice.cjs");
var P = require("../../ui/page.cjs");
var K = require("../../ui/kinds.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var Icon = require("../../ui/icons.cjs").Icon;
var ListPager = require("../../../../lib/list-pager.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");
var Dialog = require("../../ui/dialog.cjs").Dialog;
var ConfirmDialog = require("../../ui/dialog.cjs").ConfirmDialog;
var renderGroupForm = require("../groups-form.cjs").renderGroupForm;

var Folder = GLYPHS["folder"];
var Plus = GLYPHS["plus"];
var Refresh = GLYPHS["refresh-cw"];
var Eye = GLYPHS["eye"];

function page(M) {
  return ListPager.clampPage(M.snap.groupPage, M.rows.length, M.pageSize);
}

/** 左栏（宽/中档）：搜索固定顶部、列表内部滚动、分页条固定底部。 */
function renderListPane(M, body) {
  var h = M.h;
  return h("div", { className: "wbv-list" },
    h(P.Input, {
      h: h,
      className: "wbv-search",
      placeholder: "按名称过滤凭据集组",
      "aria-label": "按名称过滤凭据集组",
      value: M.snap.q,
      onChange: function (e) { M.setQ(e.target.value); },
    }),
    body,
    renderPager(M));
}

/**
 * 条目默认只「选中」：有右栏的档就地换内容，不该替调用方决定压栈。
 * 单列档（窄档）自己显式传 `M.openDetailPanel`，把整屏抽屉当成它的详情屏。
 */
function picker(M, onPick) {
  return onPick || function (row) { M.selectGroup(row); };
}

/** 中档条目：一行一个组，图标 + 名称 + 条数，副信息是描述与凭据集个数。 */
function renderItems(M, onPick) {
  var h = M.h;
  var pick = picker(M, onPick);
  return ListPager.pageSlice(M.rows, page(M), M.pageSize).map(function (row) {
    var on = M.active && M.active.id === row.id;
    var sets = M.setsOfGroup(row);
    return h("button", {
      key: row.id,
      type: "button",
      className: "wbv-item" + (on ? " on" : ""),
      "aria-pressed": on ? "true" : "false",
      onClick: function () { pick(row); },
    },
      h("div", { className: "wbv-item-top" },
        h(Icon, { name: "folder", size: "inline", className: "wbv-item-icon", "aria-hidden": true }),
        h("span", { className: "wbv-item-title" }, row.name),
        h("span", { className: "wbv-grow" }),
        h("span", { className: "wbv-pill" }, (row.secretCount || 0) + " 条")),
      h("div", { className: "wbv-item-sub" },
        (row.description || "—") + " · " + sets.length + " 个凭据集"));
  });
}

/**
 * 卡片行：窄档与大屏手机档共用骨架；detailed=false 时只留名称与条数，
 * 描述与凭据集个数收进详情（结构差异，不是 CSS 显隐）。
 */
function renderCards(M, detailed, onPick) {
  var h = M.h;
  var pick = picker(M, onPick);
  return ListPager.pageSlice(M.rows, page(M), M.pageSize).map(function (row) {
    var on = M.active && M.active.id === row.id;
    // 只有需要展示「N 个凭据集」时才去拉每组的集合：窄档列表只留名称与条数，
    // 不为一行副信息多打一圈接口。
    var sets = detailed ? M.setsOfGroup(row) : [];
    return h("button", {
      key: row.id,
      type: "button",
      className: "wbv-card-btn" + (on ? " on" : ""),
      "aria-pressed": on ? "true" : "false",
      onClick: function () { pick(row); },
    }, h(P.CardRow, {
      h: h,
      title: row.name,
      badges: h("span", { className: "wbv-pill" }, (row.secretCount || 0) + " 条"),
      note: detailed ? (row.description || "未填写描述") : "",
      meta: detailed ? sets.length + " 个凭据集" : "",
    }));
  });
}

function renderPager(M) {
  var h = M.h;
  if (ListPager.pageCount(M.rows.length, M.pageSize) <= 1) return null;
  return h(ListPager, {
    h: h,
    page: page(M),
    pageSize: M.pageSize,
    total: M.rows.length,
    label: "凭据集组",
    key: "group-pager",
    onChange: function (next) { M.setPage(next); },
  });
}

/** 列表主体：加载 / 无组 / 无匹配 / 条目，四档共用。 */
function renderListBody(M, rows) {
  var h = M.h;
  return h("div", { className: "wbv-list-body" },
    M.snap.loading
      ? h(C.Empty, { h: h, text: "读取凭据集组…" })
      : M.snap.rows.length === 0
        ? h(P.EmptyState, {
            h: h,
            icon: Folder,
            title: "还没有凭据集组",
            hint: "建一个组，把凭据集挂进来，再把模块对象关联到组。",
          }, h(C.Btn, { h: h, kind: "primary", onClick: M.openCreate },
            h(Icon, { name: "plus", size: "inline", "aria-hidden": true }), "新建凭据集组"))
        : M.rows.length === 0
          ? h(P.EmptyState, {
              h: h,
              icon: GLYPHS["search"],
              title: "没有匹配的凭据集组",
              hint: "换个关键词试试。",
            }, h(C.Btn, { h: h, onClick: function () { M.setQ(""); } }, "清空过滤"))
          : rows);
}

/** 组内每个凭据集一段，段内一条凭据一行（卡片行），主入口只有「查看明文」。 */
function renderGroupSets(M, active) {
  var h = M.h;
  var groupSets = M.setsOfGroup(active);
  if (groupSets.length === 0) {
    return h("div", { className: "wbv-muted", style: { marginTop: "10px" } },
      "这个凭据集组还没挂凭据集。点右上角「编辑」把凭据集挂进来，组里就会带上它们的凭据。");
  }
  var detail = M.snap.detail;
  return h(M.React.Fragment, null, groupSets.map(function (setRow, i) {
    var hit = detail.id === active.id
      ? (detail.rows.filter(function (r) { return r.id === setRow.id; })[0] || null)
      : null;
    var body;
    if (!hit || detail.loading) body = h("div", { className: "wbv-muted" }, "读取中…");
    else if (hit.error) body = h(N.Notice, { h: h, kind: "error", text: hit.error });
    else if (hit.secrets.length === 0) body = h("div", { className: "wbv-muted" }, "这个凭据集还没有凭据。");
    else body = h("div", { className: "wbv-cards" }, hit.secrets.map(function (sec) {
      return h(P.CardRow, {
        h: h,
        key: sec.id,
        rowId: sec.id,
        title: sec.name,
        badges: K.kindPills(h, K.kindsOf(sec)),
        note: sec.note ? sec.note : "未填备注",
        meta: C.fmtTime(sec.updatedAt, M.lang),
        actions: [
          h(C.Btn, {
            h: h,
            key: "eye",
            kind: "ghost",
            title: "查看明文",
            "aria-label": "查看明文",
            onClick: function () { M.reveal.show(sec); },
          }, iconLabel(h, Eye, "查看明文")),
        ],
      });
    }));
    return h("div", { key: setRow.id, className: "wbv-set-block" },
      h("div", { className: "wbv-label", style: { marginTop: i === 0 ? "14px" : "12px" } },
        setRow.name + " · " + ((setRow.secretCount || 0) + " 条")),
      body);
  }));
}

/** 右侧详情 / 抽屉正文：宽档挂在 Card 里，单列档挂在 full 面板里，两档共用这一份结构。 */
function renderDetailBody(M) {
  var h = M.h;
  var active = M.active;
  return !active
    ? h(C.Empty, { h: h, text: "左侧选一个凭据集组，查看组内凭据集与凭据。" })
    : h(M.React.Fragment, null,
        h("div", { className: "wbv-muted", style: { marginBottom: "10px" } },
          active.description || "未填写描述"),
        // 挂载凭据集不再单独列一排胶囊：下面每段明细的标题已经写着「集合名 · N 条」。
        renderGroupSets(M, active));
}

/** 抽屉 footer：编辑 / 关联对象 / 删除，三个动作都收在底部一条。 */
function renderDetailFoot(M) {
  var h = M.h;
  var active = M.active;
  if (!active) return null;
  return h("div", { className: "wbv-modal-foot" },
    h(C.Btn, { h: h, key: "edit", onClick: function () { M.openEdit(active); } },
      h(Icon, { name: "pencil", size: "inline", "aria-hidden": true }), "编辑"),
    h(C.Btn, { h: h, key: "subjects", onClick: function () { M.showSubjects(active); } },
      h(Icon, { name: "link-2", size: "inline", "aria-hidden": true }), "关联对象"),
    h(C.Btn, { h: h, key: "del", kind: "danger", onClick: function () { M.remove(active); } },
      h(Icon, { name: "trash-2", size: "inline", "aria-hidden": true }), "删除凭据集组"));
}

function formSlot(M) {
  var f = M.snap.form;
  return {
    get 0() { return f; },
    1: function (v) { M.patchForm(v); },
  };
}

function pickSlot(M) {
  // groups-form 只读 pickS[0]（改清单走 pickQuery/pickClear/pickMore），setter 仍接真状态，
  // 免得将来有人写 pickS[1](...) 时把弹窗整个关掉。
  return {
    get 0() { return M.snap.pick; },
    1: function (v) { M.setPick(v); },
  };
}

function renderForm(M) {
  if (!M.snap.form) return null;
  // groups-form 是按「状态槽 + 回调」写的老接口：这里用只读 getter 把它接到共享模型上，
  // 表单本身一行都不用改，也就不存在两份真值。
  return renderGroupForm({
    h: M.h,
    React: M.React,
    formS: formSlot(M),
    pickS: pickSlot(M),
    patchForm: M.patchForm,
    toggleFormSet: M.toggleFormSet,
    pickQuery: M.pickQuery,
    pickClear: M.pickClear,
    pickMore: M.pickMore,
    closeForm: M.closeForm,
    submitForm: M.submitForm,
    PICK_PAGE: M.pickPage,
  });
}

function renderDeleteConfirm(M) {
  var h = M.h;
  var del = M.snap.del;
  if (!del) return null;
  return h(ConfirmDialog, {
    h: h,
    React: M.React,
    title: "删除凭据集组「" + del.row.name + "」？",
    message: "只删除凭据集组与凭据集、关联对象的绑定，凭据与凭据集本身都保留。",
    confirmText: "确认删除",
    busyText: "删除中…",
    busy: M.snap.busy,
    onCancel: function () { if (!M.snap.busy) M.setDel(null); },
    onConfirm: M.confirmRemove,
  },
    h(C.Field, { h: h, label: "组内凭据集改挂到", hint: "留空表示从所有凭据集组移出（凭据集与凭据不删）" },
      h(P.Select, {
        h: h,
        value: del.moveTo,
        disabled: M.snap.busy,
        onChange: function (e) { M.setDel({ row: del.row, moveTo: e.target.value }); },
      },
        h("option", { value: "" }, "不转移（移出凭据集组）"),
        M.snap.rows.filter(function (grp) { return grp.id !== del.row.id; }).map(function (grp) {
          return h("option", { key: grp.id, value: grp.id }, grp.name);
        }))));
}

/** 关联对象弹层：只读，关联在业务方界面里设置。 */
function renderSubjects(M) {
  var h = M.h;
  var subjects = M.snap.subjects;
  if (!subjects) return null;
  return h(Dialog, {
    h: h,
    React: M.React,
    title: "「" + subjects.group.name + "」的关联对象",
    titleId: "wbv-group-subjects-title",
    onClose: function () { M.setSubjects(null); },
  },
    h("div", { className: "wbv-modal-body" },
      subjects.loading ? h(C.Empty, { h: h, text: "读取中…" })
        : subjects.error ? h(N.Notice, { h: h, kind: "error", text: subjects.error })
        : subjects.items.length === 0
          ? h(P.EmptyState, {
              h: h,
              title: "还没有模块关联到这个凭据集组",
              hint: "关联在业务方界面里设置（例如站点记录页的「凭据集组」）；这里只读。",
            })
          : h(P.DataTable, {
              h: h,
              label: "关联对象",
              columns: [{ key: "type", label: "类型" }, { key: "id", label: "对象 id" }, { key: "title", label: "标题" }],
              rows: subjects.items,
              renderRow: function (item, i) {
                return h("tr", { key: i },
                  h("td", null, h("span", { className: "wbv-pill" }, item.subjectType)),
                  h("td", null, h("span", { className: "wbv-code" }, item.subjectId)),
                  h("td", null, item.title || "—"));
              },
            })),
    h("div", { className: "wbv-modal-foot" },
      h("span", { className: "wbv-muted wbv-grow" }, "关联在业务方界面里设置（例如站点记录页的「凭据集组」）；这里只读。"),
      h(C.Btn, { h: h, onClick: function () { M.setSubjects(null); } }, "关闭")));
}

function renderRefreshBtn(M, short) {
  var h = M.h;
  return h(C.Btn, { h: h, key: "refresh", onClick: M.load }, iconLabel(h, Refresh, "刷新", { short: Boolean(short) }));
}

function renderCreateBtn(M, short) {
  var h = M.h;
  return h(C.Btn, { h: h, key: "create", kind: "primary", onClick: M.openCreate },
    iconLabel(h, Plus, "新建凭据集组", { short: Boolean(short) }));
}

function renderNotice(M) {
  var h = M.h;
  return h(N.Notice, { h: h, kind: "error", text: M.snap.error || M.snap.msg });
}

function renderCount(M) {
  if (M.snap.loading) return "";
  return M.keyword
    ? M.rows.length + " / " + M.snap.rows.length + " 个凭据集组"
    : M.rows.length + " 个凭据集组";
}

module.exports = {
  renderListPane: renderListPane,
  renderListBody: renderListBody,
  renderItems: renderItems,
  renderCards: renderCards,
  renderPager: renderPager,
  renderGroupSets: renderGroupSets,
  renderDetailBody: renderDetailBody,
  renderDetailFoot: renderDetailFoot,
  renderForm: renderForm,
  renderDeleteConfirm: renderDeleteConfirm,
  renderSubjects: renderSubjects,
  renderRefreshBtn: renderRefreshBtn,
  renderCreateBtn: renderCreateBtn,
  renderNotice: renderNotice,
  renderCount: renderCount,
};
