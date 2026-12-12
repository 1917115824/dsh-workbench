"use strict";
/**
 * 凭据集页在窄屏三档的共享版面：按凭据集组折叠的列表、行、详情平面。
 *
 * 为什么窄档要把列表按组折叠：凭据集名与组名都是用户自己起的，平铺十几条之后就分不清
 * 哪几条属于同一个业务线。折叠分区带计数，合并/展开都只动一个 `details`，不需要分页。
 * 中档的左栏则用同一份分组数据做「点一下只看这个组」的筛选，避免两个入口两套分组逻辑。
 */
var C = require("../../ui/common.cjs");
var N = require("../../ui/notice.cjs");
var P = require("../../ui/page.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var iconLabel = require("../../../../lib/icon-label.cjs");
var sectionFold = require("../../../../lib/section-fold.cjs");
var Parts = require("./parts.cjs");

// createSectionFold 每次调用都新建组件类型，按 React 缓存一份，避免每帧重建把展开状态冲掉。
var foldMakers = typeof WeakMap === "function" ? new WeakMap() : null;
var foldFallback = null;
function sectionFoldOf(M) {
  var React = M.React && typeof M.React.createElement === "function" ? M.React : { createElement: M.h };
  if (!foldMakers || !React) {
    if (!foldFallback) foldFallback = sectionFold.createSectionFold(React);
    return foldFallback;
  }
  var hit = foldMakers.get(React);
  if (!hit) { hit = sectionFold.createSectionFold(React); foldMakers.set(React, hit); }
  return hit;
}

/** 把凭据集按「挂靠的组」分组；没挂任何组的一律进最后一段「未分组」。 */
function sectionsOf(M) {
  var items = M.items || [];
  var groups = M.groups || [];
  var used = {};
  var out = groups.map(function (grp) {
    var rows = items.filter(function (setRow) { return (setRow.groupIds || []).indexOf(grp.id) >= 0; });
    rows.forEach(function (setRow) { used[setRow.id] = true; });
    return { id: grp.id, title: grp.name, count: rows.length, rows: rows };
  }).filter(function (sec) { return sec.count > 0; });
  var loose = items.filter(function (setRow) { return !used[setRow.id]; });
  if (loose.length) out.push({ id: "", title: "未分组", count: loose.length, rows: loose });
  return out;
}

/**
 * 收起态摘要：组内前两个名称，再多就写「等 N 个」（N 是组内总数）。
 * 收起的分区也要能回答「这条组里都是些什么」，否则用户只能逐个展开找。
 */
function foldHint(sec) {
  var rows = sec.rows || [];
  var names = rows.slice(0, 2).map(function (row) { return row.name; }).filter(Boolean);
  if (!names.length) return "";
  return rows.length > names.length ? names.join("、") + " 等 " + rows.length + " 个" : names.join("、");
}

/** 一条凭据集：名称 + 条数 + 组数，点整行看详情。 */
function setRow(M, setRowData, onPick, dense) {
  var h = M.h;
  var on = M.active && M.active.id === setRowData.id;
  var groupText = (setRowData.groupIds || []).length + " 个凭据集组";
  var countPill = h("span", { className: "wbv-pill" }, (setRowData.secretCount || 0) + " 条");
  // 窄档与两栏手机档走紧凑行：条数胶囊并进标题行，描述与组数合成同一行，
  // 一屏能从 8 条涨到 14 条以上，同时名称仍是最重的一层（13.5px/600）。
  var row = dense
    ? {
        className: "dense",
        title: h("span", { className: "wbv-set-line" }, [
          h("span", { className: "wbv-set-line-name" }, setRowData.name),
          countPill,
        ]),
        note: h("span", { className: "wbv-set-note" }, [
          setRowData.description ? h("span", { className: "wbv-set-note-text" }, setRowData.description) : null,
          h("span", { className: "wbv-set-note-meta" }, setRowData.description ? " · " + groupText : groupText),
        ]),
      }
    : { title: setRowData.name, badges: countPill, note: setRowData.description || "", meta: groupText };
  return h("button", {
    key: setRowData.id,
    type: "button",
    className: "wbv-card-btn" + (on ? " on" : ""),
    "aria-pressed": on ? "true" : "false",
    "data-row-id": setRowData.id,
    onClick: function () { (onPick || function (r) { M.openSet(r); })(setRowData); },
  }, h(P.CardRow, Object.assign({ h: h, rowId: setRowData.id }, row)));
}

/**
 * 折叠分区列表：窄档主平面与两栏手机档共用同一份行。
 *
 * 分区默认全收起（strategy: "never"）：收起头本身带着组名、计数与组内前两个名称，
 * 一屏能扫到更多组；组里只有一个凭据集时不需要折叠，直接渲染那一行。
 * 展开状态按 `o.foldScope` 分开记（窄档与两栏档各记各的），刷新与切页签都沿用。
 */
function renderGroupedList(M, opts) {
  var h = M.h;
  var o = opts || {};
  var D = sectionFoldOf(M).SectionFold;
  if (M.snap.loading) return h(C.Empty, { h: h, text: "读取凭据集…" });
  if (!M.items.length) return Parts.renderEmpty(M);
  var sections = sectionsOf(M);
  return h("div", { className: "wbv-sec-group" }, sections.map(function (sec) {
    var key = sec.id || "loose";
    var cards = h("div", { className: "wbv-cards wbv-cards-dense" }, sec.rows.map(function (row) {
      return setRow(M, row, o.onPick, true);
    }));
    // 组里只有一个凭据集：折叠头只会重复一行信息，直接给那一行。
    if (sec.count === 1) return h("div", { key: key, className: "wbv-sec-single" }, cards);
    return h(D, {
      key: key,
      id: key,
      title: sec.title,
      count: sec.count,
      countLabel: "个凭据集",
      hint: foldHint(sec),
      strategy: "never",
      storageKey: o.foldScope || "vault-sets",
      react: M.React,
      className: "wbv-set-section",
    }, cards);
  }));
}

/** 中档左栏：按组筛选（点「全部」恢复）。 */
function renderRail(M) {
  var h = M.h;
  var groups = M.groups || [];
  var active = M.snap.groupFilter || "";
  function item(id, label, count) {
    return h("button", {
      key: id || "all",
      type: "button",
      className: "wbv-rail-item" + (active === id ? " on" : ""),
      onClick: function () { M.setGroupFilter(id); },
    }, h("span", { className: "wbv-rail-name" }, label),
    h("span", { className: "wbv-rail-count" }, String(count)));
  }
  return h("aside", { className: "wbv-rail", "aria-label": "凭据集组筛选" },
    h("div", { className: "wbv-rail-title" }, "凭据集组"),
    item("", "全部凭据集", (M.snap.items || []).length),
    groups.map(function (grp) {
      var n = (M.snap.items || []).filter(function (s) { return (s.groupIds || []).indexOf(grp.id) >= 0; }).length;
      return item(grp.id, grp.name, n);
    }));
}

/** 详情平面：中档右栏、两栏档与窄档整屏共用；窄档多一个返回键。 */
function renderDetailPane(M, opts) {
  var h = M.h;
  var o = opts || {};
  if (!M.active) {
    return h(P.EmptyState, {
      h: h,
      icon: GLYPHS.folder,
      title: "选一个凭据集",
      hint: "左边点一个看它里面的凭据与挂靠的凭据集组。",
    });
  }
  return h("div", { className: "wbv-sec-detail" },
    o.narrow ? h("div", { className: "wbv-screen-head" },
      h(P.IconAction, { h: h, Icon: GLYPHS["arrow-left"], label: "返回凭据集列表", onClick: function () { M.clearActive(); } }),
      h("span", { className: "wbv-screen-title" }, M.active.name)) : null,
    M.snap.msg ? h(N.Notice, { h: h, kind: "error", text: M.snap.msg }) : null,
    Parts.renderDetailBody(M),
    h("div", { className: "wbv-sec-actions" }, Parts.renderDetailFoot(M)));
}

module.exports = {
  sectionsOf: sectionsOf,
  renderGroupedList: renderGroupedList,
  renderRail: renderRail,
  renderDetailPane: renderDetailPane,
  renderSetRow: setRow,
};
