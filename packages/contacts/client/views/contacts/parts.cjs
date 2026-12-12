"use strict";
/**
 * 联系人四个壳共用的展示件：人卡、详情动作区、字段行、搜索、分组。
 *
 * 这里只做「长什么样」，不判断设备；同样的件在窄档全屏详情里是首屏主体，
 * 在中宽档里嵌在右栏，差距由壳的布局与密度决定。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var icons = require("../../ui/icons.cjs");
var cardList = require("../../../../lib/card-list.cjs");
var statePanel = require("../../../../lib/state-panel.cjs");
var stickyBar = require("../../../../lib/sticky-bar.cjs");
var clipboard = require("../../../../lib/clipboard.cjs");

var Icon = icons.Icon;
var Card = cardList.Card;

var TEXT = {
  zh: {
    search: "搜索",
    more: "更多",
    back: "返回",
    title: "联系人",
    contactsTitle: "联系人",
    all: "全部",
    groups: "分组",
    select: "多选",
    done: "完成",
    add: "新建",
    addContact: "新建联系人",
    noName: "未命名",
    noPhone: "暂无电话",
    noEmail: "暂无邮箱",
    call: "拨号",
    copy: "复制",
    copyPhone: "复制号码",
    copyEmail: "复制邮箱",
    mail: "发邮件",
    copied: "已复制",
    copyFail: "复制失败，请手动选择",
    fields: "联系方式",
    info: "资料",
    note: "备注",
    groupsLabel: "所在分组",
    organization: "组织",
    jobTitle: "职位",
    birthday: "生日",
    edit: "编辑",
    remove: "删除",
    deleteConfirm: "删除后该联系人及其联系方式会从列表移除，且不可在本机恢复。",
    deletePicked: "删除所选联系人",
    deletePickedConfirm: "将删除所选的 {n} 位联系人，删除后不可在本机恢复。",
    cancel: "取消",
    confirm: "确认删除",
    empty: "还没有联系人",
    emptyHint: "新建一位，或用导入把通讯录带进来。",
    emptySearch: "没有匹配的联系人",
    emptyGroup: "这个分组还没有人",
    error: "加载失败",
    retry: "重新加载",
    offline: "当前离线",
    locked: "通讯录已锁定",
    lockedHint: "需要在设置中解锁后再查看联系人。",
    searchPlaceholder: "搜姓名、组织、电话或邮箱",
    searchEmpty: "输入关键词开始搜索",
    searchNo: "没有找到结果",
    searchError: "搜索失败",
    selected: "已选 {n} 人",
    selectAll: "全选",
    clear: "取消选择",
    addToGroup: "加入分组",
    pickGroup: "选择分组",
    newGroup: "新建分组",
    groupName: "分组名称",
    create: "创建",
    noGroups: "还没有分组",
    filterAll: "全部联系人",
    unnamedGroup: "未命名分组",
    loading: "加载中",
    pickHint: "点一行选中，长按也可进入多选。",
    detailTitle: "联系人详情",
    editTitle: "编辑联系人",
    newTitle: "新建联系人",
    save: "保存",
    saving: "保存中…",
    name: "姓名",
    phone: "电话",
    email: "邮箱",
    other: "其他",
    required: "请填写姓名",
    open: "打开",
    selectedOne: "已选择 1 人",
  },
  en: {
    search: "Search",
    more: "More",
    back: "Back",
    title: "Contacts",
    contactsTitle: "Contacts",
    all: "All",
    groups: "Groups",
    select: "Select",
    done: "Done",
    add: "New",
    addContact: "New contact",
    noName: "Unnamed",
    noPhone: "No phone",
    noEmail: "No email",
    call: "Call",
    copy: "Copy",
    copyPhone: "Copy number",
    copyEmail: "Copy email",
    mail: "Email",
    copied: "Copied",
    copyFail: "Copy failed, select it manually",
    fields: "Contact details",
    info: "Profile",
    note: "Note",
    groupsLabel: "Groups",
    organization: "Organization",
    jobTitle: "Job title",
    birthday: "Birthday",
    edit: "Edit",
    remove: "Delete",
    deleteConfirm: "This removes the contact and its details from this device; it cannot be restored here.",
    deletePicked: "Delete selected",
    deletePickedConfirm: "This deletes {n} selected contacts and cannot be undone on this device.",
    cancel: "Cancel",
    confirm: "Delete",
    empty: "No contacts yet",
    emptyHint: "Create one, or import your address book.",
    emptySearch: "No matching contacts",
    emptyGroup: "Nobody in this group yet",
    error: "Could not load",
    retry: "Reload",
    offline: "Offline",
    locked: "Contacts are locked",
    lockedHint: "Unlock the address book in Settings first.",
    searchPlaceholder: "Name, organization, phone or email",
    searchEmpty: "Type a keyword to search",
    searchNo: "No results",
    searchError: "Search failed",
    selected: "{n} selected",
    selectAll: "Select all",
    clear: "Clear",
    addToGroup: "Add to group",
    pickGroup: "Choose a group",
    newGroup: "New group",
    groupName: "Group name",
    create: "Create",
    noGroups: "No groups yet",
    filterAll: "All contacts",
    unnamedGroup: "Unnamed group",
    loading: "Loading",
    pickHint: "Tap a row to pick it; long press also starts selecting.",
    detailTitle: "Contact",
    editTitle: "Edit contact",
    newTitle: "New contact",
    save: "Save",
    saving: "Saving…",
    name: "Name",
    phone: "Phone",
    email: "Email",
    other: "Other",
    required: "Name is required",
    open: "Open",
    selectedOne: "1 selected",
  },
};

function L(lang, key, vars) {
  var pack = TEXT[lang === "en" ? "en" : "zh"] || TEXT.zh;
  var text = pack[key] || TEXT.zh[key] || key;
  if (vars) {
    Object.keys(vars).forEach(function (k) { text = text.replace("{" + k + "}", String(vars[k])); });
  }
  return text;
}

function fieldOf(row, kind) {
  var fields = (row && row.fields) || [];
  var primary = fields.filter(function (f) { return f.kind === kind && f.primary; })[0];
  return primary || fields.filter(function (f) { return f.kind === kind; })[0] || null;
}
function primaryPhone(row) { return fieldOf(row, "phone"); }
function primaryEmail(row) { return fieldOf(row, "email"); }
function contactLine(row, lang) {
  var phone = primaryPhone(row);
  var email = primaryEmail(row);
  if (phone) return phone.value;
  if (email) return email.value;
  return L(lang, "noPhone");
}
function initials(name) {
  var text = String(name || "").trim();
  if (!text) return "?";
  return /[\u4e00-\u9fff]/.test(text) ? text.slice(-1) : text.slice(0, 1).toUpperCase();
}
function groupNames(row) {
  return ((row && row.groups) || []).map(function (g) { return g.name || g.id; }).filter(Boolean);
}
function telHref(value) {
  return "tel:" + String(value || "").replace(/[^\d+]/g, "");
}
function mailHref(value) {
  return "mailto:" + String(value || "");
}
function copyTo(store, text, lang) {
  Promise.resolve(clipboard.copyText(String(text || ""))).then(function (ok) {
    store.toast(ok ? L(lang, "copied") : L(lang, "copyFail"));
  }).catch(function () { store.toast(L(lang, "copyFail")); });
}

/** 人卡：窄档一行一人（姓名 + 首要联系方式 + 分组徽标 + 拨号/复制）。 */
function ContactCard(props) {
  var row = props.row;
  var lang = props.lang;
  var selecting = props.selecting;
  var picked = props.picked;
  var phone = primaryPhone(row);
  var email = primaryEmail(row);
  var line = phone ? phone.value : (email ? email.value : L(lang, "noPhone"));
  var actions = [];
  if (!selecting) {
    if (phone) {
      actions.push(h("a", {
        key: "call",
        className: "wbct-rowact",
        href: telHref(phone.value),
        "aria-label": L(lang, "call") + " " + row.name,
        title: L(lang, "call"),
        onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); },
      }, h(Icon, { name: "phone", size: 16 })));
    }
    if (phone || email) {
      actions.push(h("button", {
        key: "copy",
        type: "button",
        className: "wbct-rowact",
        "aria-label": L(lang, "copy") + " " + ((phone || email).value),
        title: L(lang, "copy"),
        onClick: function (e) {
          if (e && e.stopPropagation) e.stopPropagation();
          copyTo(props.store, (phone || email).value, lang);
        },
      }, h(Icon, { name: "copy", size: 16 })));
    }
  }
  // Card 的 badges 只吃字符串或 { text, tone }；传元素会被渲染成空徽标。
  var badges = groupNames(row).slice(0, props.maxGroups || 2).map(function (name, i) {
    return { text: name, tone: "muted", key: "g" + i };
  });
  return h(Card, {
    h: h,
    density: props.density || "D2",
    title: row.name || L(lang, "noName"),
    meta: [row.org || row.title ? [row.org, row.title].filter(Boolean).join(" · ") : ""].filter(Boolean),
    badges: badges,
    body: h("div", { className: "wbct-contact-line" }, line),
    actions: actions,
    active: selecting ? Boolean(picked) : props.active,
    className: "wbct-contact-card" + (selecting && picked ? " wbct-card-picked" : ""),
  });
}

function ActionArea(props) {
  var row = props.row;
  var lang = props.lang;
  var store = props.store;
  var phone = primaryPhone(row);
  var email = primaryEmail(row);
  var acts = [];
  if (phone) {
    acts.push(h("a", {
      key: "call",
      className: "wbct-actbtn",
      "data-primary": "true",
      href: telHref(phone.value),
    }, h(Icon, { name: "phone", size: 16 }), L(lang, "call")));
    acts.push(h("button", {
      key: "copyPhone",
      type: "button",
      className: "wbct-actbtn",
      onClick: function () { copyTo(store, phone.value, lang); },
    }, h(Icon, { name: "copy", size: 16 }), L(lang, "copyPhone")));
  }
  if (email) {
    acts.push(h("a", {
      key: "mail",
      className: "wbct-actbtn",
      "data-primary": phone ? "false" : "true",
      href: mailHref(email.value),
    }, h(Icon, { name: "mail", size: 16 }), L(lang, "mail")));
    acts.push(h("button", {
      key: "copyEmail",
      type: "button",
      className: "wbct-actbtn",
      onClick: function () { copyTo(store, email.value, lang); },
    }, h(Icon, { name: "copy", size: 16 }), L(lang, "copyEmail")));
  }
  if (!acts.length) {
    return h("p", { className: "wbct-note" }, L(lang, "noPhone"));
  }
  return h("div", { className: "wbct-acts", role: "group", "aria-label": L(lang, "fields") }, acts);
}

/** 多值字段：一项一行，点即拨号/发信，不做窄档自动列化。 */
function FieldRow(props) {
  var f = props.field;
  var lang = props.lang;
  var store = props.store;
  var isPhone = f.kind === "phone";
  var isEmail = f.kind === "email";
  var kindLabel = isPhone ? L(lang, "phone") : (isEmail ? L(lang, "email") : (f.kind === "url" ? "URL" : (f.label || L(lang, "other"))));
  var main;
  if (isPhone || isEmail) {
    main = h("a", {
      className: "wbct-fieldmain",
      href: isPhone ? telHref(f.value) : mailHref(f.value),
    },
      h("span", { className: "wbct-fieldkind" }, kindLabel),
      h("span", { className: "wbct-fieldvalue" + (isPhone ? " mono" : "") }, f.value));
  } else {
    main = h("button", {
      type: "button",
      className: "wbct-fieldmain",
      onClick: function () { copyTo(store, f.value, lang); },
    },
      h("span", { className: "wbct-fieldkind" }, kindLabel),
      h("span", { className: "wbct-fieldvalue" }, f.value));
  }
  return h("div", { className: "wbct-fieldrow" }, h(Icon, { name: isPhone ? "phone" : (isEmail ? "mail" : "copy"), size: 15 }), main, h("button", {
    type: "button",
    className: "wbct-rowact",
    "aria-label": L(lang, "copy") + " " + kindLabel,
    title: L(lang, "copy"),
    onClick: function () { copyTo(store, f.value, lang); },
  }, h(Icon, { name: "copy", size: 15 })));
}

function InfoRow(props) {
  if (!props.value) return null;
  return h("div", { className: "wbct-info" }, h("span", null, props.label), h("p", null, props.value));
}

/**
 * 详情主体：首屏第一块就是动作区，其次字段明细，最后资料与备注。
 * 删除二次确认就地展开，说明影响而不是弹系统 confirm。
 */
function DetailBody(props) {
  var store = props.store;
  var lang = props.lang;
  var row = props.row;
  var confirm = React.useState(false);
  var busy = React.useState(false);
  var err = React.useState("");
  if (!row) {
    return h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: L(lang, "empty"), description: L(lang, "emptyHint") });
  }
  var groups = groupNames(row);
  function doRemove() {
    busy[1](true);
    err[1]("");
    store.removeContact(row.id).then(function () {
      busy[1](false);
      if (props.onDeleted) props.onDeleted();
      if (props.close) props.close();
    }).catch(function (e) {
      busy[1](false);
      err[1](C.errText(e));
    });
  }
  return h("div", { className: "wbct-detail" },
    h("div", { className: "wbct-detail-scroll" },
      h("div", { className: "wbct-hero" },
        h("span", { className: "wbct-avatar", "aria-hidden": "true" }, initials(row.name)),
        h("div", { className: "wbct-hero-main" },
          h("h2", { className: "wbct-hero-name" }, row.name || L(lang, "noName")),
          h("p", { className: "wbct-hero-sub" }, [row.org, row.title].filter(Boolean).join(" · ") || L(lang, "noPhone")))),
      h(ActionArea, { row: row, lang: lang, store: store }),
      h("section", { className: "wbct-section", "aria-label": L(lang, "fields") },
        h("h3", null, L(lang, "fields")),
        (row.fields || []).length
          ? h("div", { className: props.twoCol ? "wbct-fields-two" : null }, row.fields.map(function (f) { return h(FieldRow, { key: f.id, field: f, lang: lang, store: store }); }))
          : h("p", { className: "wbct-note" }, L(lang, "noPhone"))),
      h("section", { className: "wbct-section", "aria-label": L(lang, "info") },
        h("h3", null, L(lang, "info")),
        h(InfoRow, { label: L(lang, "organization"), value: row.org }),
        h(InfoRow, { label: L(lang, "jobTitle"), value: row.title }),
        h(InfoRow, { label: L(lang, "birthday"), value: row.birthday }),
        groups.length ? h(InfoRow, { label: L(lang, "groupsLabel"), value: groups.join("、") }) : null,
        h(InfoRow, { label: L(lang, "note"), value: row.note })),
      confirm[0] ? h("div", { className: "wbct-confirm", role: "alertdialog", "aria-label": L(lang, "remove") },
        h("p", null, L(lang, "deleteConfirm")),
        err[0] ? h("p", { className: "wbct-err" }, err[0]) : null,
        h("div", { className: "wbct-detail-foot" },
          h(C.Btn, { h: h, onClick: function () { confirm[1](false); } }, L(lang, "cancel")),
          h(C.Btn, { h: h, kind: "danger", disabled: busy[0], onClick: doRemove }, busy[0] ? L(lang, "saving") : L(lang, "confirm")))) : null),
    h("div", { className: "wbct-detail-foot" },
      h(C.Btn, { h: h, kind: "primary", onClick: function () { props.onEdit(row, props.close); } }, L(lang, "edit")),
      h(C.Btn, { h: h, kind: "danger", onClick: function () { confirm[1](true); } }, L(lang, "remove"))));
}

/** 搜索页主体：结果就地展示，点一条进详情；空词、无结果、失败各走六态。 */
function SearchBody(props) {
  var store = props.store;
  var lang = props.lang;
  var value = React.useState(props.initial || "");
  var box = store.state.search;
  function submit(e) {
    if (e && e.preventDefault) e.preventDefault();
    store.search(value[0]);
  }
  var rows = box.rows || [];
  var body;
  if (box.loading) body = h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: L(lang, "loading") });
  else if (box.error) body = h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: L(lang, "searchError"), description: box.error, onRetry: submit, actionLabel: L(lang, "retry") });
  else if (!box.q) body = h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: L(lang, "search"), description: L(lang, "searchEmpty") });
  else if (!rows.length) body = h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: L(lang, "searchNo"), description: L(lang, "searchPlaceholder") });
  else {
    body = h("div", null, rows.map(function (hit) {
      return h("button", {
        key: hit.id,
        type: "button",
        className: "wbct-hit",
        onClick: function () {
          var row = store.rowById(hit.id);
          if (row && props.onOpen) props.onOpen(row);
        },
      },
        h("span", { className: "wbct-hit-main" },
          h("span", { className: "wbct-hit-name" }, hit.name || L(lang, "noName")),
          hit.snippet ? h("span", { className: "wbct-hit-sub" }, hit.snippet) : null),
        h(Icon, { name: "chevron-right", size: 16 }));
    }));
  }
  return h("div", { className: "wbct-body" },
    h("form", { className: "wbct-search-form", onSubmit: submit },
      h("input", {
        type: "search",
        value: value[0],
        placeholder: L(lang, "searchPlaceholder"),
        "aria-label": L(lang, "searchPlaceholder"),
        autoFocus: true,
        onChange: function (e) { value[1](e.target.value); },
      }),
      h(C.Btn, { h: h, kind: "primary", type: "submit", onClick: submit }, L(lang, "search"))),
    h("div", { className: "wbct-scroll" }, body));
}

/** 分组底面板：选一个筛选（含「全部」清掉筛选）、或直接新建。 */
function GroupPickerBody(props) {
  var store = props.store;
  var lang = props.lang;
  var name = React.useState("");
  var busy = React.useState(false);
  var err = React.useState("");
  var groups = store.state.groups || [];
  function create() {
    var text = String(name[0] || "").trim();
    if (!text) return;
    busy[1](true);
    C.call(store.state.api, "contacts.groupCreate", { name: text }).then(function () {
      return store.refresh();
    }).then(function () {
      busy[1](false);
      name[1]("");
      store.toast(L(lang, "create"));
    }).catch(function (e) {
      busy[1](false);
      err[1](C.errText(e));
    });
  }
  return h("div", { className: "wbct-body" },
    h("div", { className: "wbct-scroll" },
      h("div", { className: "wbct-choice" }, [
        h("button", {
          key: "__all",
          type: "button",
          onClick: function () { store.setFilter(""); if (props.close) props.close(); },
        },
          h("span", { className: "wbct-swatch", style: { background: "var(--wb-muted)" } }),
          h("span", { className: "wbct-grow" }, h("b", null, L(lang, "all"))),
          !store.state.groupId ? h(Icon, { name: "check", size: 16 }) : null),
      ].concat(groups.map(function (g) {
        return h("button", {
          key: g.id,
          type: "button",
          onClick: function () { store.setFilter(g.id); if (props.close) props.close(); },
        },
          h("span", { className: "wbct-swatch", style: { background: g.color || "var(--wb-muted)" } }),
          h("span", { className: "wbct-grow" }, h("b", null, g.name || L(lang, "unnamedGroup")), h("span", null, String(g.count || 0) + " 人")),
          g.id === store.state.groupId ? h(Icon, { name: "check", size: 16 }) : null);
      }))),
      groups.length ? null : h("p", { className: "wbct-note" }, L(lang, "noGroups")),
      h("div", { className: "wbct-section" },
        h("h3", null, L(lang, "newGroup")),
        h("div", { className: "wbct-editrow" },
          h("input", { value: name[0], placeholder: L(lang, "groupName"), "aria-label": L(lang, "groupName"), onChange: function (e) { name[1](e.target.value); } }),
          h(C.Btn, { h: h, kind: "primary", disabled: busy[0] || !String(name[0]).trim(), onClick: create }, L(lang, "create"))),
        err[0] ? h("p", { className: "wbct-err" }, err[0]) : null)));
}

/** 批量操作：选分组加入，或删除所选；底部条固定。 */
function BatchBody(props) {
  var store = props.store;
  var lang = props.lang;
  var confirm = React.useState(Boolean(props.startConfirm));
  var busy = React.useState(false);
  var err = React.useState("");
  var groups = store.state.groups || [];
  var count = store.pickedCount();
  function add(groupId) {
    busy[1](true);
    store.addGroupToPicked(groupId).then(function () {
      busy[1](false);
      if (props.close) props.close();
    }).catch(function (e) { busy[1](false); err[1](C.errText(e)); });
  }
  function remove() {
    busy[1](true);
    store.removePicked().then(function () {
      busy[1](false);
      if (props.close) props.close();
    }).catch(function (e) { busy[1](false); err[1](C.errText(e)); });
  }
  var content;
  if (confirm[0]) {
    content = h("div", { className: "wbct-scroll" },
      h("p", null, L(lang, "deletePickedConfirm", { n: count })),
      err[0] ? h("p", { className: "wbct-err" }, err[0]) : null);
  } else {
    content = h("div", { className: "wbct-scroll" },
      h("h3", { className: "wbct-rail-title" }, L(lang, "addToGroup")),
      h("div", { className: "wbct-choice" }, groups.map(function (g) {
        return h("button", { key: g.id, type: "button", disabled: busy[0], onClick: function () { add(g.id); } },
          h("span", { className: "wbct-swatch", style: { background: g.color || "var(--wb-muted)" } }),
          h("span", { className: "wbct-grow" }, g.name || L(lang, "unnamedGroup")));
      })),
      groups.length ? null : h("p", { className: "wbct-note" }, L(lang, "noGroups")),
      err[0] ? h("p", { className: "wbct-err" }, err[0]) : null);
  }
  var actions = confirm[0]
    ? [
      { key: "cancel", label: L(lang, "cancel"), onClick: function () { confirm[1](false); } },
      { key: "delete", label: L(lang, "confirm"), tone: "danger", disabled: busy[0], onClick: remove },
    ]
    : [{ key: "delete", label: L(lang, "deletePicked"), tone: "danger", disabled: busy[0], onClick: function () { confirm[1](true); } }];
  return h("div", { className: "wbct-body" }, content, h(stickyBar.StickyBar, {
    h: h,
    React: React,
    flow: "inline",
    label: L(lang, "selected", { n: count }),
    actions: actions,
  }));
}

module.exports = {
  TEXT: TEXT,
  L: L,
  Icon: Icon,
  ContactCard: ContactCard,
  ActionArea: ActionArea,
  FieldRow: FieldRow,
  InfoRow: InfoRow,
  DetailBody: DetailBody,
  SearchBody: SearchBody,
  GroupPickerBody: GroupPickerBody,
  BatchBody: BatchBody,
  primaryPhone: primaryPhone,
  primaryEmail: primaryEmail,
  contactLine: contactLine,
  initials: initials,
  groupNames: groupNames,
  telHref: telHref,
  mailHref: mailHref,
  copyTo: copyTo,
};
