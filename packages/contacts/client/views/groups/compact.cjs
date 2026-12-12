"use strict";
/**
 * 分组页紧凑档（520–759）：新建表单常驻第一屏，卡片更密，成员仍走全屏页。
 *
 * 与窄档的真实差异：窄档把新建收进底面板，这里一进来就能直接填名字。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var cardList = require("../../../../lib/card-list.cjs");
var statePanel = require("../../../../lib/state-panel.cjs");
var icons = require("../../ui/icons.cjs");
var state = require("./state.cjs");
var parts = require("./parts.cjs");

module.exports = function GroupsCompact(props) {
  var store = state.useGroupsStore(React, props);
  var st = store.state;
  var rows = st.groups;
  var body;
  if (st.loading) body = h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: "加载中" });
  else if (st.error) body = h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "加载失败", description: st.error, onRetry: function () { store.load(); } });
  else if (!rows.length) body = h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: "还没有分组", description: "先在上面建一个分组。" });
  else {
    body = h(cardList.CardList, {
      h: h, React: React, items: rows, density: "D3", loading: false, error: "",
      onItemClick: function (group) { if (!st.confirmId) store.openMembers(group); },
      renderItem: function (group) {
        return h(parts.GroupCard, {
          group: group,
          density: "D3",
          confirmId: st.confirmId,
          onAskDelete: function (id) { store.askDelete(id); },
          onDelete: function (g) { store.remove(g); },
          onOpen: function (g) { store.openMembers(g); },
        });
      },
    });
  }
  return h(parts.Overlays, { store: store },
    h("div", { className: "wbct-shell wbct-compact", "data-variant": "compact" },
      h("div", { className: "wbct-bar" }, h("div", { className: "wbct-bartitle" }, "分组")),
      h("div", { className: "wbct-scroll" },
        h(parts.CreateForm, { store: store }),
        body)));
};
