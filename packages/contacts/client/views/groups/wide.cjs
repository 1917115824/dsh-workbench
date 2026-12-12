"use strict";
/**
 * 分组页宽档（≥900）：分组表在左、成员表在右，新建表单进工具栏。
 *
 * 只有这一档允许表格；窄/中档不会渲染表格，也不会把表格压窄。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var statePanel = require("../../../../lib/state-panel.cjs");
var state = require("./state.cjs");
var parts = require("./parts.cjs");

module.exports = function GroupsWide(props) {
  var store = state.useGroupsStore(React, props);
  var st = store.state;
  var active = st.groups.filter(function (g) { return g.id === st.activeId; })[0];
  var box = active ? store.membersFor(active.id) : null;
  return h(parts.Overlays, { store: store },
    h("div", { className: "wbct-shell wbct-wide-shell", "data-variant": "wide" },
      h("div", { className: "wbct-bar" },
        h("div", { className: "wbct-bartitle" }, "分组"),
        h("div", { className: "wbct-toolbar" }, h(parts.CreateForm, { store: store }))),
      h("div", { className: "wbct-wide wbct-groups-wide" },
        h("div", { className: "wbct-pane" },
          st.loading ? h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: "加载中" }) : null,
          st.error ? h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "加载失败", description: st.error, onRetry: function () { store.load(); } }) : null,
          !st.loading && !st.error && !st.groups.length ? h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: "还没有分组" }) : null,
          !st.loading && !st.error && st.groups.length ? h("div", { className: "wbct-tablewrap" },
            h("table", { className: "wbct-table" },
              h("thead", null, h("tr", null, ["名称", "人数", "操作"].map(function (x) { return h("th", { key: x }, x); }))),
              h("tbody", null, st.groups.map(function (g) {
                var confirming = st.confirmId === g.id;
                return h("tr", { key: g.id, className: g.id === st.activeId ? "wbct-tr-active" : "", onClick: function () { store.loadMembers(g.id); } },
                  h("td", null, h("span", { className: "wbct-swatch", style: g.color ? { background: g.color } : null, "aria-hidden": "true" }), g.name || "未命名分组"),
                  h("td", null, String(g.count)),
                  h("td", null, confirming
                    ? h("span", { className: "wbct-confirm-acts" },
                      h(C.Btn, { h: h, onClick: function (e) { if (e) e.stopPropagation(); store.askDelete(""); } }, "取消"),
                      h(C.Btn, { h: h, kind: "danger", onClick: function (e) { if (e) e.stopPropagation(); store.remove(g); } }, "确认删除"))
                    : h(C.Btn, { h: h, onClick: function (e) { if (e) e.stopPropagation(); store.askDelete(g.id); } }, "删除")));
              })))) : null),
        h("div", { className: "wbct-pane" },
          !active ? h("div", { className: "wbct-paneempty" }, "选一个分组查看成员") : null,
          active && box.loading ? h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: "加载中" }) : null,
          active && box.error ? h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "加载失败", description: box.error, onRetry: function () { store.loadMembers(active.id); } }) : null,
          active && !box.loading && !box.error ? h(parts.MemberTable, { rows: box.rows }) : null))));
};
