"use strict";
/**
 * 凭据集组页（宽档，>899）：左右两栏——左栏按名称过滤的组列表，右栏就地显示组内凭据集分段明细。
 *
 * 这是默认视图组件（`client.src.cjs` 的 `view.component`），也是没有 display 声明时唯一的兜底：
 * 四档里只有它渲染 `.wbv-split` 两栏，其余三档各自是独立壳，不再靠宽度改这一份结构。
 */
var State = require("./groups/state.cjs");
var Parts = require("./groups/parts.cjs");
var C = require("../ui/common.cjs");
var P = require("../ui/page.cjs");
var Lock = require("../ui/lock.cjs");

// state 不在加载期 require parts（避免循环依赖），壳这边把部件模块注入回去供面板闭包使用。
State.bindParts(Parts);

module.exports = function GroupsView(props) {
  var h = props.h;
  var M = State.useModel(props, "wide");

  if (!M.guard.ready) return h("div", Object.assign({ className: "wbv" }, M.scroll), h(C.Empty, { h: h, text: "正在读取保险箱状态…" }));
  if (M.guard.locked) return h(Lock.Panel, { h: h, C: C, lang: M.lang, error: M.guard.error });

  return M.stage.host(h("div", Object.assign({ className: "wbv" }, M.scroll),
    M.reveal.view,
    h(P.PageHead, {
      h: h,
      count: Parts.renderCount(M),
      sub: "把凭据集归组，再把业务模块的对象关联到组；组本身不存明文。",
      actions: [Parts.renderRefreshBtn(M), Parts.renderCreateBtn(M)],
    }),
    Parts.renderNotice(M),
    h("div", { className: "wbv-split" },
      // renderListPane 自己就是 `.wbv-list`（.wbv-split 的第一条轨道），这里不再套一层。
      // 宽档右栏就是详情，点行只换右栏（selectGroup）；压栈会把同一份详情再叠一层整屏抽屉。
      Parts.renderListPane(M, Parts.renderListBody(M, Parts.renderItems(M, M.selectGroup))),
      h("div", { className: "wbv-detail" }, Parts.renderDetailBody(M), Parts.renderDetailFoot(M))),
    Parts.renderForm(M),
    Parts.renderDeleteConfirm(M),
    Parts.renderSubjects(M)));
};

module.exports.filterGroups = State.filterGroups;
