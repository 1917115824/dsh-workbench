"use strict";
/**
 * 分组页中宽档（760–899）：左选分组、右看成员，两栏同屏。
 *
 * 分组不再是导航层：选中的分组只在右栏换内容，不跳页、不压面板。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var statePanel = require("../../../../lib/state-panel.cjs");
var icons = require("../../ui/icons.cjs");
var state = require("./state.cjs");
var parts = require("./parts.cjs");

module.exports = function GroupsMid(props) {
  var store = state.useGroupsStore(React, props);
  var st = store.state;
  var active = st.groups.filter(function (g) { return g.id === st.activeId; })[0];
  var box = active ? store.membersFor(active.id) : null;
  return h(parts.Overlays, { store: store },
    h("div", { className: "wbct-shell wbct-mid-shell", "data-variant": "mid" },
      h("div", { className: "wbct-bar" }, h("div", { className: "wbct-bartitle" }, "分组")),
      h("div", { className: "wbct-mid" },
        h("div", { className: "wbct-pane" },
          h(parts.CreateForm, { store: store }),
          st.error ? h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "加载失败", description: st.error, onRetry: function () { store.load(); } }) : null,
          !st.loading && !st.error && !st.groups.length ? h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: "还没有分组" }) : null,
          h("div", { className: "wbct-grouplist" }, st.groups.map(function (g) {
            var confirming = st.confirmId === g.id;
            return h("div", { key: g.id, className: "wbct-grouprow" + (g.id === st.activeId ? " wbct-grouprow-active" : "") },
              h("button", { type: "button", className: "wbct-grouplink", onClick: function () { store.loadMembers(g.id); } },
                h("span", { className: "wbct-swatch", style: g.color ? { background: g.color } : null, "aria-hidden": "true" }),
                h("span", { className: "wbct-groupname" }, g.name || "未命名分组"),
                h("span", { className: "wbct-groupcount" }, String(g.count) + " 人")),
              confirming
                ? h("span", { className: "wbct-confirm-acts" },
                  h(C.Btn, { h: h, onClick: function () { store.askDelete(""); } }, "取消"),
                  h(C.Btn, { h: h, kind: "danger", onClick: function () { store.remove(g); } }, "确认删除"))
                : h("button", { type: "button", className: "wbct-ico", "aria-label": "删除分组 " + g.name, onClick: function () { store.askDelete(g.id); } }, h(icons.Icon, { name: "trash-2", size: 16 })));
          }))),
        h("div", { className: "wbct-pane" },
          !active ? h("div", { className: "wbct-paneempty" }, "选一个分组查看成员") : null,
          active && box.loading ? h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: "加载中" }) : null,
          active && box.error ? h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "加载失败", description: box.error, onRetry: function () { store.loadMembers(active.id); } }) : null,
          active && !box.loading && !box.error ? h(parts.MemberTable, { rows: box.rows }) : null))));
};
