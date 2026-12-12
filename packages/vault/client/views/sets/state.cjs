"use strict";
/**
 * 凭据集页的共享模型：状态、取数、动作与面板栈都在这里，四个形态壳只负责各自的结构。
 *
 * 为什么状态不在壳里：宿主按 views[].display 的尺寸段裁决挂哪个壳，换档就是「卸载旧壳 +
 * 挂载新壳」。状态若留在壳里，换一次档就丢选中、丢草稿、把列表请求重发一遍。所以状态
 * 挂在壳之上的模块级槽位（ui/store.cjs，按宿主 api 分桶），壳只读模型、只调动作。
 *
 * 锁定态整页让位：凭据集名、描述与凭据名同样是业务信息，未解锁时不渲染列表/详情，
 * 也不向服务端发列表请求；解锁后自动重载。
 */
var C = require("../../ui/common.cjs");
var K = require("../../ui/kinds.cjs");
var Lock = require("../../ui/lock.cjs");
var Reveal = require("../../ui/reveal.cjs");
var Panel = require("../../ui/panel.cjs");
var store = require("../../ui/store.cjs");
var Parts = require("./parts.cjs");

var VIEW_KEY = "sets";
var DETAIL_ID = "vault-set-detail";
// 左侧凭据集列表每页条数：22 个凭据集时一屏能扫完，继续变多也只翻一两次。
var SET_PAGE_SIZE = 10;

var stages = typeof WeakMap === "function" ? new WeakMap() : null;
// 请求序号 + 守卫结算态：换档重建壳时不重发列表，也不把已解锁的页面闪回锁卡。
var ledgers = typeof WeakMap === "function" ? new WeakMap() : null;
// 面板闭包登记在「压栈那一帧」，把模型对象续命成同一份，闭包才能读到最新详情。
var models = typeof WeakMap === "function" ? new WeakMap() : null;

function init() {
  return {
    loading: true,
    items: [],
    error: "",
    secrets: [],
    groups: [],
    active: null, // 当前选中的凭据集（换档不丢）
    detail: { setId: "", secrets: [], groups: [], error: "" },
    q: "",
    page: 1,
    msg: "",
    busy: false,
    draft: null, // { id?, name, description, secretIds, prevSecretIds, notes }
    del: null, // { set } 删除确认
    pickQ: "", // 弹窗第二步的凭据搜索词
    groupFilter: "", // 中档左栏的凭据集组筛选（空串 = 全部）
    guard: null, // 上一次壳记下的守卫快照
  };
}

function stageFor(React, h, api) {
  if (!stages) return Panel.createStage(React, h);
  var hit = stages.get(api);
  if (!hit) {
    hit = Panel.createStage(React, h);
    stages.set(api, hit);
  }
  return hit;
}

function ledgerFor(api) {
  if (!ledgers) return { seq: 0, settled: false };
  var hit = ledgers.get(api);
  if (!hit) {
    hit = { seq: 0, settled: false };
    ledgers.set(api, hit);
  }
  return hit;
}

/** 壳的入口。tier 只用来决定动作收在哪里，结构差异全部写在各自的壳文件里。 */
function useModel(props, tier) {
  var h = props.h;
  var api = props.api;
  var lang = props.lang || "zh";
  var React = props.React;

  var slot = store.slot(api, VIEW_KEY, init);
  var snap = store.use(React, slot);
  var ledger = ledgerFor(api);
  // 列表滚动位置跟着壳走：换档重建后按台账回位（写它不触发重渲染）。
  var scroll = store.scrollProps(React, ledger);
  var stage = stageFor(React, h, api);
  function set(patch) { store.write(slot, patch); }
  function now() { return slot.value; }

  var guard = Lock.use({ api: api, C: C, React: React });
  var g = guard.ready
    ? { ready: true, locked: guard.locked, initialized: guard.initialized, error: guard.error }
    : (snap.guard || { ready: false, locked: true, initialized: false, error: "" });

  // 明文仍走 reveal 自带的模态弹层（`.wbv-modal`，z-index 960）与一次解锁重试：
  // 这两条都是安全边界，拆壳不动它，所以这里不传 stage/onLocked。
  var reveal = Reveal({ api: api, C: C, React: React, h: h, onError: function (text) { set({ msg: text }); } });

  function load() {
    if (g.locked) return;
    var seq = (ledger.seq += 1);
    set({ loading: true });
    Promise.all([
      C.call(api, "vault.setList", { q: now().q }),
      C.call(api, "vault.secretList", {}),
      C.call(api, "vault.groupList", {}),
    ]).then(function (r) {
      if (ledger.seq !== seq) return;
      set({
        loading: false,
        items: (r[0] && r[0].items) || [],
        secrets: (r[1] && (r[1].items || r[1].secrets)) || [],
        groups: (r[2] && r[2].items) || [],
        error: "",
      });
      var cur = now().active;
      if (cur) openSet(cur);
    }).catch(function (e) {
      if (ledger.seq !== seq) return;
      set({ loading: false, items: [], error: C.errText(e) });
    });
  }

  // 守卫结算：锁定即清空全部业务数据并作废在途响应；解锁后自动重载。
  React.useEffect(function () {
    if (!guard.ready) return;
    store.write(slot, { guard: g });
    if (g.locked) {
      ledger.seq += 1;
      ledger.settled = true;
      set({
        loading: false, items: [], secrets: [], groups: [], active: null,
        detail: { setId: "", secrets: [], groups: [], error: "" },
        q: "", draft: null, del: null, msg: "",
      });
      stage.close(DETAIL_ID);
      reveal.close();
      return;
    }
    if (ledger.settled) return;
    ledger.settled = true;
    load();
  }, [guard.ready, guard.locked]);

  /** 窄屏：从详情屏退回列表屏（选中项与滚动位置仍在共享状态里）。 */
  function clearActive() {
    set({ active: null, detail: { setId: "", secrets: [], groups: [], error: "" } });
  }

  /** 中档左栏的组筛选：只收窄可见列表，不重新取数。 */
  function setGroupFilter(id) {
    set({ groupFilter: id || "" });
  }

  function openSet(row) {
    set({ active: row, detail: { setId: row.id, secrets: [], groups: [], error: "" } });
    var seq = (ledger.seq += 1);
    return C.call(api, "vault.setGet", { id: row.id }).then(function (r) {
      if (ledger.seq !== seq) return;
      set({ detail: { setId: row.id, secrets: (r && r.secrets) || [], groups: (r && r.groupIds) || [], error: "" } });
    }).catch(function (e) {
      if (ledger.seq !== seq) return;
      set({ detail: { setId: row.id, secrets: [], groups: [], error: C.errText(e) } });
    });
  }

  /**
   * 窄档的三步：选中 + 压栈。抽屉的 render/footer 闭包经过续命的 model 读最新详情，
   * 换档重建壳时 panel 会被卸载清理，再按 store 里的 active 重新压栈（宿主只挂载命中的壳）。
   */
  function openDetailPanel(row) {
    return openSet(row).then(function () {
      model = Object.assign(model, {});
      stage.open({
        id: DETAIL_ID,
        kind: "full",
        title: (row && row.name) || "凭据集详情",
        dismissible: true,
        maskLabel: "返回凭据集列表",
        render: function () { return Parts.renderDetailBody(model); },
        footer: function () { return Parts.renderDetailFoot(model); },
      });
    });
  }

  function startCreate() {
    set({ draft: { name: "", description: "", secretIds: [], prevSecretIds: [], notes: {} }, pickQ: "", msg: "" });
  }

  function startEdit(setRow) {
    // 已挂凭据回填到草稿：编辑面板既是唯一入口，就得先显示现状，否则「取消已选」无从操作。
    var current = now().detail.setId === setRow.id ? now().detail.secrets : [];
    var ids = current.map(function (s) { return s.id; });
    var notes = {};
    current.forEach(function (s) { if (s.note) notes[s.id] = s.note; });
    set({
      draft: {
        id: setRow.id,
        name: setRow.name,
        description: setRow.description || "",
        secretIds: ids,
        prevSecretIds: ids.slice(),
        notes: notes,
      },
      pickQ: "",
      msg: "",
    });
  }

  function patchDraft(patch) {
    // patch 为 null 表示关闭弹窗：原地合并会把 null 当成空补丁，草稿反而关不掉。
    if (!patch) { set({ draft: null }); return; }
    var d = now().draft;
    if (!d) return;
    set({ draft: Object.assign({}, d, patch) });
  }

  function saveDraft() {
    var d = now().draft;
    if (!d || !String(d.name || "").trim()) return set({ msg: "凭据集名不能为空" });
    set({ busy: true, msg: "" });
    // 弹窗只挂已有凭据：提交 { id } 数组；空数组不传 secrets，后端内联新建能力与 schema 保持不动。
    var secrets = [];
    var next = d.secretIds || [];
    var notes = d.notes || {};
    next.forEach(function (id) { secrets.push({ id: id, note: String(notes[id] || "") }); });
    var body = { name: String(d.name).trim(), description: d.description || "" };
    if (secrets.length) body.secrets = secrets;
    var req = d.id
      ? C.call(api, "vault.setUpdate", Object.assign({ id: d.id }, body))
      : C.call(api, "vault.setCreate", body);
    req.then(function () {
      // setUpdate 只负责「挂上」，被取消勾选的要在保存后逐个摘除：同一个写操作集中在这里，
      // 详情页不再提供「移出」按钮，能力本身（vault.setDetachSecret）保持不动。
      var removed = (d.prevSecretIds || []).filter(function (id) { return next.indexOf(id) < 0; });
      if (!d.id || !removed.length) return null;
      var jobs = removed.map(function (secretId) {
        return C.call(api, "vault.setDetachSecret", { setId: d.id, secretId: secretId });
      });
      return Promise.all(jobs).catch(function (e) {
        set({ msg: "凭据集已保存，但有凭据没能移出：" + C.errText(e) });
      });
    }).then(function () {
      set({ busy: false, draft: null });
      // 新建的凭据集排在最前（按更新时间倒序），保存后回到第 1 页让它可见；编辑保页。
      if (!d.id) set({ page: 1 });
      load();
    }).catch(function (e) {
      set({ busy: false, msg: C.errText(e) });
    });
  }

  function removeSet(setRow) { set({ del: { set: setRow } }); }

  function confirmRemoveSet() {
    var d = now().del;
    if (!d) return;
    set({ busy: true, msg: "" });
    C.call(api, "vault.setDelete", { id: d.set.id }).then(function () {
      set({ busy: false, del: null, active: null });
      load();
    }).catch(function (e) {
      set({ busy: false, msg: C.errText(e) });
    });
  }

  function toggleGroup(groupId, on) {
    var active = now().active;
    if (!active) return;
    set({ busy: true, msg: "" });
    var action = on ? "vault.groupAttachSet" : "vault.groupDetachSet";
    C.call(api, action, { groupId: groupId, setId: active.id }).then(function () {
      set({ busy: false });
      openSet(active);
      load();
    }).catch(function (e) {
      set({ busy: false, msg: C.errText(e) });
    });
  }

  function setQ(v) { set({ q: v, page: 1 }); }
  function setPage(v) { set({ page: v }); }
  function setPickQ(v) { set({ pickQ: v }); }
  function setDel(v) { set({ del: v }); }

  // 换档重挂载：凭据集四档的详情都长在正文里（宽档右栏、中档第三栏、两栏档右栏、窄档整屏），
  // 所以换档只需按 store 里的选中重新取一遍详情，不要再压一层整屏面板。
  React.useEffect(function () {
    var cur = now().active;
    if (cur) openSet(cur);
  }, []);

  // 壳卸载（换档或离开视图）时收起自己那一套面板：旧闭包里的明文与表单不许留在栈上。
  React.useEffect(function () {
    return function () {
      if (stage.has(DETAIL_ID)) stage.close(DETAIL_ID);
    };
  }, []);

  var items = (snap.items || []).filter(function (setRow) {
    var q = (snap.q || "").trim();
    if (q && (setRow.name || "").indexOf(q) < 0 && (setRow.description || "").indexOf(q) < 0) return false;
    if (snap.groupFilter && (setRow.groupIds || []).indexOf(snap.groupFilter) < 0) return false;
    return true;
  });

  var model = {
    props: props,
    h: h,
    React: React,
    api: api,
    lang: lang,
    C: C,
    K: K,
    tier: tier,
    snap: snap,
    guard: g,
    stage: stage,
    scroll: scroll,
    reveal: reveal,
    items: items,
    pageSize: SET_PAGE_SIZE,
    detail: snap.detail,
    active: snap.active,
    locked: Boolean(snap.guard && snap.guard.locked) || Boolean((snap.items || []).length === 0 && g.locked),
    load: load,
    refreshGuard: function () { guard.refresh(); },
    openSet: openSet,
    openDetailPanel: openDetailPanel,
    startCreate: startCreate,
    startEdit: startEdit,
    patchDraft: patchDraft,
    saveDraft: saveDraft,
    removeSet: removeSet,
    confirmRemoveSet: confirmRemoveSet,
    toggleGroup: toggleGroup,
    setQ: setQ,
    setPage: setPage,
    setPickQ: setPickQ,
    clearActive: clearActive,
    setGroupFilter: setGroupFilter,
    groups: snap.groups || [],
    setDel: setDel,
  };
  if (!models || !api || typeof api !== "object") return model;
  var live = models.get(api);
  if (!live) { live = {}; models.set(api, live); }
  Object.keys(live).forEach(function (k) { delete live[k]; });
  model = Object.assign(live, model);
  return model;
}

module.exports = { useModel: useModel, SET_PAGE_SIZE: SET_PAGE_SIZE, DETAIL_ID: DETAIL_ID };
