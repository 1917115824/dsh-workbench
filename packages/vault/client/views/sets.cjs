"use strict";
/**
 * 凭据集页（宽档壳）：左右分栏——左侧列表 + 右侧详情。
 *
 * 尺寸段的裁决在宿主（views[].display），这个壳只知道自己被挂上了，壳里不量宽度、
 * 不读 isCompactVariant：其它形态各有自己的壳文件（sets/mid.cjs 等），结构差异写在那边。
 * 状态、取数与面板栈都在 sets/state.cjs，换档重建壳不会丢选中、也不会重发列表请求。
 */
var State = require("./sets/state.cjs");
var Parts = require("./sets/parts.cjs");
var C = require("../ui/common.cjs");
var N = require("../ui/notice.cjs");
var P = require("../ui/page.cjs");
var Lock = require("../ui/lock.cjs");
var GLYPHS = require("../ui/icons.cjs").ICONS;

var Layers = GLYPHS["layers"];

module.exports = function SetsWide(props) {
  var h = props.h;
  var M = State.useModel(props, "wide");

  if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h: h, text: "正在读取保险箱状态…" }));
  if (M.guard.locked) return h(Lock.Panel, { h: h, C: C, lang: M.lang, error: M.guard.error });

  var active = M.active;
  var screen = h("div", Object.assign({ className: "wbv" }, M.scroll),
    M.reveal.view,
    h(P.PageHead, {
      h: h,
      count: M.snap.loading ? "" : M.items.length + " 个凭据集",
      actions: [Parts.renderRefreshBtn(M), Parts.renderCreateBtn(M)],
    }),
    Parts.renderToolbar(M),
    Parts.renderNotice(M),
    h("div", { className: "wbv-split" },
      h("div", { className: "wbv-list" },
        h("div", { className: "wbv-list-body" },
          M.snap.loading ? Parts.renderLoading(M) : M.items.length === 0 ? Parts.renderEmpty(M) : Parts.renderItems(M),
          Parts.renderPager(M))),
      h(P.Card, {
        h: h,
        title: active ? active.name : null,
        icon: active ? Layers : null,
        actions: active
          ? [
              h(C.Btn, { h: h, key: "edit", onClick: function () { M.startEdit(active); } },
                h("span", null, "编辑")),
              h(C.Btn, { h: h, key: "del", kind: "danger", onClick: function () { M.removeSet(active); } },
                h("span", null, "删除凭据集")),
            ]
          : null,
      }, Parts.renderDetailBody(M))),
    Parts.renderFormDialog(M),
    Parts.renderDeleteConfirm(M));

  return M.stage.host(screen);
};
