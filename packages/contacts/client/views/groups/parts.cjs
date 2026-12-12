"use strict";
/**
 * 分组页四个壳共用的展示件：分组卡、成员行、新建表单、删除确认、成员表。
 *
 * 只做展示，不判断设备；同一件在窄档是单列卡，在宽档进表格。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var icons = require("../../ui/icons.cjs");
var cardList = require("../../../../lib/card-list.cjs");
var panelHost = require("../../../../lib/panel-host.cjs");
var statePanel = require("../../../../lib/state-panel.cjs");
var clipboard = require("../../../../lib/clipboard.cjs");

var Icon = icons.Icon;
var Card = cardList.Card;

function memberLine(m) {
  return m.phone || "暂无电话";
}

function GroupCard(props) {
  var group = props.group;
  var confirming = props.confirmId === group.id;
  var actions = [];
  if (!confirming) {
    actions.push(h("button", {
      key: "del",
      type: "button",
      className: "wbct-rowact",
      "aria-label": "删除分组 " + group.name,
      title: "删除分组",
      onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); props.onAskDelete(group.id); },
    }, h(Icon, { name: "trash-2", size: 16 })));
  }
  var body = confirming
    ? h("div", { className: "wbct-confirm" },
      h("p", null, "删除分组「" + group.name + "」不会删除联系人，只移除分组本身。"),
      h("div", { className: "wbct-confirm-acts" },
        h(C.Btn, { h: h, onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); props.onAskDelete(""); } }, "取消"),
        h(C.Btn, { h: h, kind: "danger", onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); props.onDelete(group); } }, "确认删除")))
    : h("div", { className: "wbct-groupcount" }, String(group.count) + " 人");
  return h(Card, {
    h: h,
    density: props.density || "D2",
    title: h("span", { className: "wbct-groupname" },
      h("span", { className: "wbct-swatch", style: group.color ? { background: group.color } : null, "aria-hidden": "true" }),
      group.name || "未命名分组"),
    body: body,
    actions: actions,
    active: props.active,
  });
}

function MemberCard(props) {
  var member = props.member;
  var actions = [];
  if (member.phone) {
    actions.push(h("a", {
      key: "call",
      className: "wbct-rowact",
      href: "tel:" + String(member.phone).replace(/[^\d+]/g, ""),
      "aria-label": "拨号 " + member.name,
      title: "拨号",
      onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); },
    }, h(Icon, { name: "phone", size: 16 })));
    actions.push(h("button", {
      key: "copy",
      type: "button",
      className: "wbct-rowact",
      "aria-label": "复制 " + member.phone,
      title: "复制",
      onClick: function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        Promise.resolve(clipboard.copyText(member.phone)).then(function (ok) {
          props.onToast(ok ? "已复制" : "复制失败，请手动选择");
        });
      },
    }, h(Icon, { name: "copy", size: 16 })));
  }
  return h(Card, { h: h, density: "D2", title: member.name || "未命名", meta: [memberLine(member)], actions: actions });
}

function MemberPane(props) {
  var store = props.store;
  var box = store.membersFor(props.group.id);
  var rows = box.rows || [];
  var body;
  if (box.loading) body = h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: "加载中" });
  else if (box.error) body = h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "加载失败", description: box.error, onRetry: function () { store.loadMembers(props.group.id); } });
  else if (!rows.length) body = h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: "这个分组还没有人", description: "在联系人详情里把 TA 加入分组。" });
  else body = h(cardList.CardList, {
    h: h, React: React, items: rows, density: "D2", loading: false, error: "",
    renderItem: function (item) {
      return h(MemberCard, { member: item, onToast: store.toast });
    },
  });
  return h("div", { className: "wbct-body wbct-member-pane" }, body);
}

function CreateForm(props) {
  var store = props.store;
  var st = store.state;
  return h("form", {
    className: "wbct-group-form",
    onSubmit: function (e) {
      if (e && e.preventDefault) e.preventDefault();
      Promise.resolve(store.create()).then(function (ok) { if (ok && props.onDone) props.onDone(); });
    },
  },
    h("input", {
      className: "wbct-input",
      placeholder: "新分组名称",
      value: st.name,
      "aria-label": "新分组名称",
      onChange: function (e) { store.setName(e.target.value); },
    }),
    h("input", {
      className: "wbct-input wbct-color",
      type: "color",
      value: st.color,
      "aria-label": "分组颜色",
      onChange: function (e) { store.setColor(e.target.value); },
    }),
    h(C.Btn, { h: h, kind: "primary", type: "submit", disabled: st.busy }, st.busy ? "创建中…" : "新建"),
    st.formError ? h("span", { className: "wbct-form-error" }, st.formError) : null);
}

/** 成员表：宽档右侧用；窄档不渲染表格。 */
function MemberTable(props) {
  var rows = props.rows || [];
  if (!rows.length) return h("div", { className: "wbct-paneempty" }, "这个分组还没有人");
  return h("div", { className: "wbct-tablewrap" },
    h("table", { className: "wbct-table" },
      h("thead", null, h("tr", null, ["姓名", "电话", "操作"].map(function (x) { return h("th", { key: x }, x); }))),
      h("tbody", null, rows.map(function (m) {
        return h("tr", { key: m.id },
          h("td", null, m.name || "未命名"),
          h("td", null, m.phone || "—"),
          h("td", null, m.phone ? h("a", { className: "wbct-rowact", href: "tel:" + String(m.phone).replace(/[^\d+]/g, ""), "aria-label": "拨号 " + m.name, title: "拨号" }, h(Icon, { name: "phone", size: 16 })) : null));
      }))));
}

/** 面板栈与轻提示：分组页只有成员详情与新建两个面板，统一从这里出。 */
function Overlays(props) {
  var store = props.store;
  return h("div", { className: "wbct-overlays" },
    h(panelHost.PanelHost, { h: h, React: React, store: store.panels }, props.children),
    store.state.toast ? h("div", { className: "wbct-toast", role: "status" }, store.state.toast) : null);
}

module.exports = {
  Overlays: Overlays,
  GroupCard: GroupCard,
  MemberCard: MemberCard,
  MemberPane: MemberPane,
  CreateForm: CreateForm,
  MemberTable: MemberTable,
  memberLine: memberLine,
};
