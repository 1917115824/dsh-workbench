"use strict";
/**
 * 凭据页在窄屏三档里的共享版面：列表平面、行、详情平面、锁定/空态。
 *
 * 为什么单独一份：中档（三列）、大屏手机（两列）与窄档（单列）的差别只在「怎么摆」，
 * 行长什么样、详情里有哪些字段、点按哪里显密码都必须一致——三份壳各写一遍，
 * 早晚有一档忘了「防截屏提示」或「遮蔽口令」。
 *
 * 长按与 ⋯ 按钮走同一份菜单：长按靠 lib/gestures 的 500ms 裁决，⋯ 是给读屏、
 * 键盘和真渲染断言用的等价入口（长按在单测里没法按，但菜单内容必须能断言）。
 */
var C = require("../../ui/common.cjs");
var N = require("../../ui/notice.cjs");
var P = require("../../ui/page.cjs");
var K = require("../../ui/kinds.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var iconLabel = require("../../../../lib/icon-label.cjs");
var gestures = require("../../../../lib/gestures.cjs");
var QuickMenu = require("../../../../lib/quick-menu.cjs");
var Quick = require("./quick.cjs");
var Parts = require("./parts.cjs");

// 防截屏提示：桌面端由宿主窗口自己负责，这里只做「劝告 + 提醒明文停留上限」。
var CAPTURE_NOTE = "防截屏提醒：系统级截屏/录屏无法被网页禁止。明文只在独立弹层出现，30 秒后自动隐藏，离开页面立即收回。";

function metaOf(row) {
  return Parts.metaOf(row);
}

/** 列表行：名称 + 类型徽标，右侧复制密码与 ⋯ 菜单。 */
function SecretRow(props) {
  var M = props.M;
  var row = props.row;
  var h = M.h;
  var React = M.React;
  var meta = metaOf(row);
  var press = gestures.useLongPress(React, {
    onLongPress: function (point) { props.onMenu(row, point); },
  });
  function activate(fn) {
    return function () {
      // 长按刚结束时的 click 属于「长按手势的尾巴」，吃掉它，别顺手把详情打开。
      if (press.consume()) return;
      fn();
    };
  }
  return h("div", Object.assign({
    className: "wbv-sec",
    "data-row-id": row.id,
    role: "button",
    tabIndex: 0,
    onClick: activate(function () { M.openDetail(row); }),
    onKeyDown: function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); M.openDetail(row); }
    },
  }, press.handlers),
    h(P.CardRow, {
      h: h,
      rowId: row.id,
      // 卡片档与表格档共用同一枚类型图标：窄档列表只有卡片，图标必须挂在名称左侧。
      title: h(React.Fragment, null, Parts.kindAnchor(M, row), h("span", { className: "wbv-card-row-title-text" }, row.name)),
      badges: K.kindPills(h, K.kindsOf(row)),
      // 备注是唯一的口径：旧数据的 meta.username 由 Parts.noteOf 回退拼进来，不再单独占一行。
      meta: Parts.noteOf(meta) || "",
      actions: [
        h(P.IconAction, {
          h: h, Icon: GLYPHS["key-round"], label: "复制密码",
          onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); Quick.copySecret(M, row); },
        }),
        h(P.IconAction, {
          h: h, Icon: GLYPHS["more-horizontal"], label: "更多操作",
          onClick: function (e) {
            if (e && e.stopPropagation) e.stopPropagation();
            var rect = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : null;
            props.onMenu(row, rect ? { clientX: rect.left, clientY: rect.bottom } : { clientX: 0, clientY: 0 });
          },
        }),
      ],
    }));
}

/**
 * 列表平面：搜索行 + 结果计数 + 行。菜单由这一层持有（长按与 ⋯ 都指到这里），
 * 因为菜单是一次性浮层，交给某个具体行持有会随行卸载一起消失。
 */
function SecretList(props) {
  var M = props.M;
  var h = M.h;
  var React = M.React;
  var menuS = React.useState(null);

  function openMenu(row, point) {
    menuS[1]({ row: row, x: point && point.clientX, y: point && point.clientY });
  }
  var menu = menuS[0];
  return h("div", { className: "wbv-sec-list" },
    props.search ? h("div", { className: "wbv-sec-search" },
      h(P.Input, {
        h: h,
        className: "wbv-search",
        placeholder: "搜索名称、备注或凭据集",
        "aria-label": "搜索凭据",
        value: M.snap.q,
        onChange: function (e) { M.setQ(e.target.value); },
        onKeyDown: function (e) { if (e.key === "Enter") M.load(); },
      }),
      h(C.Btn, { h: h, kind: "ghost", onClick: M.openFilters }, "筛选")) : null,
    M.filtered
      ? h("div", { className: "wbv-sec-count" }, M.rows.length + " / " + (M.snap.rows || []).length + " 条")
      : null,
    M.snap.loading
      ? h(C.Empty, { h: h, text: "读取中…" })
      : M.rows.length
        ? M.rows.map(function (row) {
          return h(SecretRow, { key: row.id, M: M, row: row, onMenu: openMenu });
        })
        : h(P.EmptyState, {
          h: h,
          icon: M.filtered ? GLYPHS["search"] : GLYPHS["key-round"],
          title: M.filtered ? "没有匹配的凭据" : "还没有凭据",
          hint: M.filtered ? "换个关键词或类型试试。" : "新增一条后，把它加入凭据集。",
        }, M.filtered ? null : Parts.renderCreateButton(M, "新增凭据")),
    menu ? h(QuickMenu.QuickMenu, {
      h: h,
      React: React,
      x: menu.x,
      y: menu.y,
      label: "凭据操作",
      items: Quick.menuItems(M, menu.row, {
        onEdit: function (row) { M.startEdit(row); },
        onClose: function () { menuS[1](null); },
      }),
      onClose: function () { menuS[1](null); },
    }) : null);
}

/**
 * 屏蔽的口令字段：点按才去独立弹层取明文，详情页本身不放明文字节。
 * 这是详情页**唯一**的取明文入口（`data-reveal-entry` 由测试数成 1）：
 * 入口贴着被遮蔽的数据本身，窄屏也不必滚到底部按钮行。
 */
function passField(M, row) {
  var h = M.h;
  return h("div", { className: "wbv-pass" },
    h("span", { className: "wbv-field-label" }, "密码"),
    h("button", {
      type: "button",
      className: "wbv-pass-btn",
      "aria-label": "查看明文",
      "data-reveal-entry": "field",
      onClick: function () { M.revealRow(row); },
    }, h("code", { className: "wbv-pass-mask" }, "••••••••"),
    h("span", { className: "wbv-pass-hint" }, "点按显示")),
    h("p", { className: "wbv-hint" }, "明文在独立弹层里显示，30 秒后自动隐藏；复制后剪贴板也在 30 秒后清空。"));
}

/** 详情平面：中档、大屏手机档右栏与窄档整屏共用。 */
function renderDetailPane(M, opts) {
  var h = M.h;
  var o = opts || {};
  var row = M.snap.activeRow;
  if (!row) {
    return h(P.EmptyState, {
      h: h,
      icon: GLYPHS["key-round"],
      title: "选一条凭据",
      hint: "左边点一条查看详情；密码默认遮蔽，点「查看明文」才出现。",
    });
  }
  var meta = metaOf(row);
  var sets = (M.snap.sets || []).filter(function (s) { return (row.setIds || []).indexOf(s.id) >= 0; });
  return h("div", { className: "wbv-sec-detail" },
    o.narrow ? h("div", { className: "wbv-screen-head" },
      h(P.IconAction, { h: h, Icon: GLYPHS["arrow-left"], label: "返回凭据列表", onClick: function () { M.closeDetail(); } }),
      h("span", { className: "wbv-screen-title" }, "凭据详情")) : null,
    h(N.Notice, { h: h, kind: "warn", text: CAPTURE_NOTE }),
    h("h3", { className: "wbv-detail-title" }, row.name),
    h("div", { className: "wbv-detail-meta" }, K.kindPills(h, K.kindsOf(row))),
    passField(M, row),
    meta.url ? h("div", { className: "wbv-field" },
      h("span", { className: "wbv-field-label" }, "网址"),
      h("div", { className: "wbv-field-value" }, meta.url)) : null,
    h("div", { className: "wbv-field" },
      h("span", { className: "wbv-field-label" }, "备注"),
      h("div", { className: "wbv-field-value" }, Parts.noteOf(meta) || "未填写")),
    h("div", { className: "wbv-field" },
      h("span", { className: "wbv-field-label" }, "所属凭据集"),
      sets.length
        ? h("div", { className: "wbv-chips" }, sets.map(function (s) { return h("span", { className: "wbv-chip", key: s.id }, s.name); }))
        : h("div", { className: "wbv-field-value" }, "未加入凭据集")),
    h("div", { className: "wbv-field" },
      h("span", { className: "wbv-field-label" }, "最近使用"),
      h("div", { className: "wbv-field-value" }, row.lastUsedAt ? C.fmtTime(row.lastUsedAt, M.lang) : "从未使用")),
    // 底部这一行不再放「查看明文」：iconLabel 会把文字视觉隐藏，剩下的青色方块
    // 既没有可见文案、又和字段内入口重复。主操作改成「复制密码」，最常用的动作带文字。
    h("div", { className: "wbv-sec-actions" },
      h(C.Btn, { h: h, kind: "primary", onClick: function () { Quick.copySecret(M, row); } }, "复制密码"),
      h(C.Btn, { h: h, onClick: function () { M.startEdit(row); } }, iconLabel(h, GLYPHS.pencil, "编辑")),
      h(C.Btn, { h: h, kind: "danger", onClick: function () { M.remove(row); } }, iconLabel(h, GLYPHS["trash-2"], "删除"))));
}

/** 中档左栏：凭据集与类型筛选，点一条把列表收窄到该集合（点「全部」恢复）。 */
function renderRail(M) {
  var h = M.h;
  var sets = M.snap.sets || [];
  var activeSet = M.snap.setFilter || "";
  function chip(id, label, count) {
    return h("button", {
      key: id || "all",
      type: "button",
      className: "wbv-rail-item" + (activeSet === id ? " on" : ""),
      onClick: function () { M.setSetFilter(id); },
    }, h("span", { className: "wbv-rail-name" }, label),
    h("span", { className: "wbv-rail-count" }, String(count)));
  }
  return h("aside", { className: "wbv-rail", "aria-label": "凭据集筛选" },
    h("div", { className: "wbv-rail-title" }, "凭据集"),
    chip("", "全部凭据", (M.snap.rows || []).length),
    sets.map(function (s) {
      var n = (M.snap.rows || []).filter(function (r) { return (r.setIds || []).indexOf(s.id) >= 0; }).length;
      return chip(s.id, s.name, n);
    }));
}

module.exports = {
  CAPTURE_NOTE: CAPTURE_NOTE,
  SecretList: SecretList,
  renderDetailPane: renderDetailPane,
  renderRail: renderRail,
  renderListPane: function (M, opts) {
    var h = M.h;
    var o = opts || {};
    return h(SecretList, { M: M, search: o.search !== false });
  },
};
