"use strict";
/**
 * 分组页窄档（≤519）：一行一个分组卡，点卡进成员全屏页，新建走底面板。
 *
 * 分组名与人数是找分组的主信息；删除只在卡内二次确认，不叠第二层面板。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var cardList = require("../../../../lib/card-list.cjs");
var statePanel = require("../../../../lib/state-panel.cjs");
var state = require("./state.cjs");
var parts = require("./parts.cjs");

module.exports = function GroupsNarrow(props) {
  var store = state.useGroupsStore(React, props);
  var st = store.state;
  var rows = st.groups;
  var body;
  if (st.loading) body = h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: "加载中" });
  else if (st.error) body = h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "加载失败", description: st.error, onRetry: function () { store.load(); } });
  else if (!rows.length) body = h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: "还没有分组", description: "建一个分组，把常联系的人放进去。", onAction: function () { openCreate(store); }, actionLabel: "新建分组" });
  else {
    body = h(cardList.CardList, {
      h: h, React: React, items: rows, density: "D2", loading: false, error: "",
      onItemClick: function (group) { if (!st.confirmId) store.openMembers(group); },
      renderItem: function (group) {
        return h(parts.GroupCard, {
          group: group,
          density: "D2",
          confirmId: st.confirmId,
          onAskDelete: function (id) { store.askDelete(id); },
          onDelete: function (g) { store.remove(g); },
          onOpen: function (g) { store.openMembers(g); },
        });
      },
    });
  }
  return h(parts.Overlays, { store: store },
    h("div", { className: "wbct-shell wbct-narrow", "data-variant": "narrow" },
      h("div", { className: "wbct-bar" },
        h("div", { className: "wbct-bartitle" }, "分组"),
        h("button", { type: "button", className: "wbct-ico", "aria-label": "新建分组", onClick: function () { openCreate(store); } }, h(require("../../ui/icons.cjs").Icon, { name: "plus", size: 18 }))),
      h("div", { className: "wbct-scroll" }, body)));
};

function openCreate(store) {
  if (store.panels.list().some(function (p) { return p.kind === "group-create"; })) return;
  var id = "grp-create";
  store.panels.push({
    id: id,
    kind: "group-create",
    title: "新建分组",
    height: "42%",
    back: { label: "取消", onClick: function () { store.panels.pop(id); } },
    render: function (ctx) {
      return React.createElement("div", { className: "wbct-body" },
        React.createElement(parts.CreateForm, { store: store, onDone: ctx.close }),
        React.createElement(C.Btn, { h: h, onClick: ctx.close }, "取消"));
    },
  });
}
