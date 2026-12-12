"use strict";
/**
 * 分组页的状态仓：分组清单、当前分组、成员列表、新建表单与面板栈都在壳之上。
 *
 * 四个尺寸段共用这一份数据；换壳复用缓存，分组与成员不会重新请求。
 */
var C = require("../../ui/common.cjs");
var panelHost = require("../../../../lib/panel-host.cjs");

var CACHE = typeof WeakMap === "function" ? new WeakMap() : null;

function empty(api) {
  return {
    api: api,
    groups: [],
    loading: true,
    loaded: false,
    error: "",
    activeId: "",
    members: {},
    name: "",
    color: "#11a89b",
    busy: false,
    formError: "",
    confirmId: "",
    toast: "",
    createOpen: false,
    panels: null,
  };
}

function normalize(g) {
  return {
    id: g.id,
    name: g.name || "",
    color: g.color || "",
    count: Number(g.count !== undefined ? g.count : g.contactCount) || 0,
  };
}

function createStore(api) {
  var state = empty(api);
  var listeners = [];
  var panels = panelHost.createStore([], { strict: true });
  state.panels = panels;

  function emit() {
    listeners.slice().forEach(function (fn) { fn(); });
  }
  function set(patch) {
    Object.assign(state, patch);
    emit();
  }
  function call(action, args) {
    return C.call(api, action, args || {});
  }

  function load() {
    return Promise.all([
      call("contacts.groupList", {}),
      call("contacts.status", {}).catch(function () { return {}; }),
    ]).then(function (out) {
      set({
        groups: ((out[0] && out[0].items) || []).map(normalize),
        loading: false,
        loaded: true,
        error: "",
      });
    }).catch(function (e) {
      set({ loading: false, loaded: true, error: C.errText(e) });
    });
  }

  function ensure() {
    if (state.ensured) return Promise.resolve();
    set({ ensured: true, loading: true });
    return load();
  }

  function create() {
    var name = String(state.name || "").trim();
    if (!name) { set({ formError: "请填写分组名称" }); return Promise.resolve(null); }
    set({ busy: true, formError: "" });
    return call("contacts.groupCreate", { name: name, color: state.color }).then(function () {
      set({ busy: false, name: "" });
      return load().then(function () { set({ createOpen: false, toast: "分组已创建" }); return true; });
    }).catch(function (e) {
      set({ busy: false, formError: C.errText(e) });
      return null;
    });
  }

  function remove(group) {
    if (!group) return Promise.resolve(null);
    set({ busy: true, confirmId: "" });
    return call("contacts.groupDelete", { id: group.id }).then(function () {
      var members = Object.assign({}, state.members);
      delete members[group.id];
      set({ busy: false, members: members, toast: "分组已删除，联系人本身保留" });
      (panels.list() || []).forEach(function (p) {
        if (p.kind === "group-members" && p.groupId === group.id) panels.pop(p.id);
      });
      return load();
    }).catch(function (e) {
      set({ busy: false, toast: C.errText(e) });
      return null;
    });
  }

  function openMembers(group) {
    if (!group) return;
    set({ activeId: group.id });
    var id = "grp-members-" + group.id;
    panels.push({
      id: id,
      kind: "group-members",
      groupId: group.id,
      hideBase: true,
      title: group.name,
      subtitle: group.count ? group.count + " 人" : "",
      back: { label: "返回", onClick: function () { panels.pop(id); } },
      render: function (ctx) {
        return require("react").createElement(require("./parts.cjs").MemberPane, {
          store: store,
          group: group,
          close: ctx.close,
        });
      },
    });
    loadMembers(group.id);
  }

  function loadMembers(groupId) {
    if (!groupId) return Promise.resolve([]);
    set({ activeId: groupId });
    var next = Object.assign({}, state.members);
    next[groupId] = { rows: [], loading: true, error: "" };
    set({ members: next });
    return call("contacts.list", { groupId: groupId, limit: 200 }).then(function (out) {
      var patch = Object.assign({}, state.members);
      patch[groupId] = { rows: ((out && out.items) || []).map(normalizeMember), loading: false, error: "" };
      set({ members: patch });
      return patch[groupId].rows;
    }).catch(function (e) {
      var patch = Object.assign({}, state.members);
      patch[groupId] = { rows: [], loading: false, error: C.errText(e) };
      set({ members: patch });
      return [];
    });
  }

  function normalizeMember(row) {
    var fields = (row && row.fields) || [];
    var phone = fields.filter(function (f) { return f.kind === "phone" && f.value; })[0];
    return { id: row.id, name: row.name || "", phone: phone ? phone.value : "" };
  }

  function membersFor(groupId) {
    return state.members[groupId] || { rows: [], loading: false, error: "" };
  }

  function setName(value) { set({ name: value, formError: "" }); }
  function setColor(value) { set({ color: value }); }
  function openCreate(open) { set({ createOpen: Boolean(open), formError: "" }); }
  function askDelete(id) { set({ confirmId: state.confirmId === id ? "" : id }); }
  function toast(text) { set({ toast: text || "" }); }

  function useGroupsStore(React, props) {
    var ref = React.useRef(null);
    if (!ref.current) ref.current = store;
    React.useEffect(function () {
      var fn = function () { ref.current = store; };
      listeners.push(fn);
      ensure();
      return function () {
        var i = listeners.indexOf(fn);
        if (i >= 0) listeners.splice(i, 1);
      };
    }, []);
    var tick = React.useState(0);
    React.useEffect(function () {
      var fn = function () { tick[1](tick[0] + 1); };
      listeners.push(fn);
      return function () {
        var i = listeners.indexOf(fn);
        if (i >= 0) listeners.splice(i, 1);
      };
    }, []);
    return store;
  }

  var store = {
    state: state,
    useGroupsStore: useGroupsStore,
    panels: panels,
    ensure: ensure,
    load: load,
    create: create,
    remove: remove,
    openMembers: openMembers,
    loadMembers: loadMembers,
    membersFor: membersFor,
    setName: setName,
    setColor: setColor,
    openCreate: openCreate,
    askDelete: askDelete,
    toast: toast,
  };
  return store;
}

function storeFor(api) {
  if (!CACHE) return createStore(api);
  var s = CACHE.get(api);
  if (!s) { s = createStore(api); CACHE.set(api, s); }
  return s;
}

module.exports = {
  createStore: createStore,
  storeFor: storeFor,
  useGroupsStore: function (React, props) {
    return storeFor(props.api).useGroupsStore(React, props);
  },
};
