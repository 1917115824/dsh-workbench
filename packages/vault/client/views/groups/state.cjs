"use strict";
/**
 * 凭据集组页的共享模型：列表、右栏详情的分段明细、表单与面板栈都在这里。
 *
 * 换档 = 宿主卸载旧壳、挂载新壳，状态留在壳里就会丢选中、丢表单、重发列表请求，
 * 所以状态挂在模块级槽位（ui/store.cjs，按宿主 api 分桶）之上，壳只读模型、只调动作。
 *
 * 明文只在操作列的小眼睛里出现（共享 Reveal 弹层）：切换凭据集组、刷新、锁定即关闭。
 */
var C = require("../../ui/common.cjs");
var Lock = require("../../ui/lock.cjs");
var Reveal = require("../../ui/reveal.cjs");
var Panel = require("../../ui/panel.cjs");
var store = require("../../ui/store.cjs");

var VIEW_KEY = "groups";
var DETAIL_ID = "vault-group-detail";
var GROUP_PAGE_SIZE = 20;
// 建组弹窗的凭据集清单：200ms 防抖走后端模糊搜索；接口不分页，本地每页 20 条切片。
var PICK_PAGE = 20;

var stages = typeof WeakMap === "function" ? new WeakMap() : null;
var ledgers = typeof WeakMap === "function" ? new WeakMap() : null;
var models = typeof WeakMap === "function" ? new WeakMap() : null;

/**
 * 左栏按名称过滤：只匹配凭据集组名称，忽略大小写与首尾空格；空关键词原样返回。
 * 纯函数，视图与测试共用同一份口径，避免测试里再抄一遍 includes 判断。
 */
function filterGroups(rows, keyword) {
  var q = String(keyword || "").trim().toLowerCase();
  var list = rows || [];
  if (!q) return list;
  return list.filter(function (row) {
    return String(row.name || "").toLowerCase().indexOf(q) >= 0;
  });
}

function init() {
  return {
    loading: true,
    rows: [],
    error: "",
    msg: "",
    busy: false,
    form: null, // { mode, id, name, description, setIds, error, busy }
    active: null, // 当前选中的凭据集组（换档不丢）
    detail: { id: null, rows: [], loading: false, error: "" }, // 组内每个凭据集一段
    groupPage: 1,
    q: "", // 左栏按名称过滤，纯客户端，不落库
    subjects: null, // 模块关联对象的只读弹层
    sets: [],
    del: null, // { row, moveTo }
    pick: { q: "", rows: [], page: 1, loading: false },
    guard: null,
  };
}

function stageFor(React, h, api) {
  if (!stages) return Panel.createStage(React, h);
  var hit = stages.get(api);
  if (!hit) { hit = Panel.createStage(React, h); stages.set(api, hit); }
  return hit;
}

function ledgerFor(api) {
  if (!ledgers) return { seq: 0, settled: false };
  var hit = ledgers.get(api);
  if (!hit) { hit = { seq: 0, settled: false }; ledgers.set(api, hit); }
  return hit;
}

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

  var cardList = tier === "compact" || tier === "narrow";
  // 明文走 reveal 自带的模态弹层与一次解锁重试（安全边界，拆壳不改），不接面板栈。
  var reveal = Reveal({ api: api, C: C, React: React, h: h, onError: function (text) { set({ msg: text }); } });

  function setsOfGroup(row) {
    return (now().sets || []).filter(function (set) { return (set.groupIds || []).indexOf(row.id) >= 0; });
  }

  function load() {
    if (g.locked) {
      set({ loading: false, rows: [], error: "" });
      return;
    }
    reveal.close();
    var seq = (ledger.seq += 1);
    set({ loading: true });
    Promise.all([
      C.call(api, "vault.groupList"),
      C.call(api, "vault.setList", {}).catch(function () { return { items: [] }; }),
    ]).then(function (r) {
      if (ledger.seq !== seq) return;
      set({
        loading: false,
        rows: (r[0] && r[0].items) || [],
        sets: (r[1] && r[1].items) || [],
        error: "",
      });
      // 选中的凭据集组被删/改名时，用最新列表里的那一份替换。
      var cur = now().active;
      if (cur) {
        var hit = ((r[0] && r[0].items) || []).filter(function (grp) { return grp.id === cur.id; })[0];
        set({ active: hit || null });
        if (!hit) set({ detail: { id: null, rows: [], loading: false, error: "" } });
      }
    }).catch(function (e) {
      if (ledger.seq !== seq) return;
      set({ loading: false, rows: [], error: C.errText(e) });
    });
  }

  // 锁定即收起新建/删除/查看等全部弹窗并清空列表与明文；解锁后自动重载。
  React.useEffect(function () {
    if (!guard.ready) return;
    store.write(slot, { guard: g });
    if (g.locked) {
      ledger.seq += 1;
      ledger.settled = true;
      set({
        loading: false, rows: [], sets: [], active: null,
        detail: { id: null, rows: [], loading: false, error: "" },
        form: null, del: null, subjects: null,
        pick: { q: "", rows: [], page: 1, loading: false }, msg: "",
      });
      stage.close(DETAIL_ID);
      reveal.close();
      return;
    }
    if (ledger.settled) return;
    ledger.settled = true;
    load();
  }, [guard.ready, guard.locked]);

  function patchForm(patch) {
    var f = now().form;
    if (!patch) { set({ form: null }); return; }
    if (!f) return;
    set({ form: Object.assign({}, f, patch) });
  }

  function openCreate() {
    set({
      form: { mode: "create", id: "", name: "", description: "", setIds: [], error: "", busy: false },
      pick: { q: "", rows: [], page: 1, loading: false },
    });
  }

  function openEdit(row) {
    set({
      form: {
        mode: "edit",
        id: row.id,
        name: row.name || "",
        description: row.description || "",
        setIds: setsOfGroup(row).map(function (s) { return s.id; }),
        error: "",
        busy: false,
      },
      pick: { q: "", rows: [], page: 1, loading: false },
    });
  }

  function closeForm() {
    var f = now().form;
    if (f && f.busy) return;
    set({ form: null });
  }

  function toggleFormSet(id) {
    var f = now().form;
    if (!f) return;
    var cur = f.setIds || [];
    var next = cur.indexOf(id) >= 0 ? cur.filter(function (x) { return x !== id; }) : cur.concat([id]);
    patchForm({ setIds: next });
  }

  function pickQuery(v) {
    set({ pick: Object.assign({}, now().pick, { q: v, page: 1, loading: true }) });
  }

  function pickMore() {
    var p = now().pick;
    if (p.page * PICK_PAGE >= p.rows.length) return;
    set({ pick: Object.assign({}, p, { page: p.page + 1 }) });
  }

  function pickClear() {
    patchForm({ setIds: [] });
    set({ pick: Object.assign({}, now().pick, { q: "", page: 1 }) });
  }

  // 挂/摘一批凭据集：逐条发（接口幂等），返回失败条数；部分失败只提示，不回滚凭据集组。
  function syncSets(groupId, setIds) {
    return Promise.all(setIds.map(function (setId) {
      return C.call(api, "vault.groupAttachSet", { groupId: groupId, setId: setId }).then(
        function () { return 0; },
        function () { return 1; },
      );
    })).then(function (results) {
      return results.reduce(function (sum, n) { return sum + n; }, 0);
    });
  }
  function unsyncSets(groupId, setIds) {
    return Promise.all(setIds.map(function (setId) {
      return C.call(api, "vault.groupDetachSet", { groupId: groupId, setId: setId }).then(
        function () { return 0; },
        function () { return 1; },
      );
    })).then(function (results) {
      return results.reduce(function (sum, n) { return sum + n; }, 0);
    });
  }

  function submitForm() {
    var f = now().form;
    if (!f) return;
    if (!f.name.trim()) return patchForm({ error: "凭据集组名称不能为空" });
    var name = f.name.trim();
    var description = f.description.trim();
    patchForm({ busy: true, error: "" });

    if (f.mode === "create") {
      C.call(api, "vault.groupCreate", { name: name, description: description }).then(function (r) {
        return syncSets(r && r.id, f.setIds || []).then(function (failed) {
          set({ form: null });
          set({ msg: failed ? "凭据集组已创建，" + failed + " 个凭据集挂载失败，可再次编辑补挂" : "" });
          load();
        });
      }).catch(function (e) { patchForm({ busy: false, error: C.errText(e) }); });
      return;
    }

    // 编辑：名称/描述没改就不发 groupUpdate；凭据集只对差异逐条挂/摘（幂等，重复提交安全）。
    var group = (now().rows || []).filter(function (grp) { return grp.id === f.id; })[0];
    if (!group) return patchForm({ busy: false, error: "这个凭据集组已不存在，请刷新后再试" });
    var attached = setsOfGroup(group).map(function (set) { return set.id; });
    var toAdd = (f.setIds || []).filter(function (id) { return attached.indexOf(id) < 0; });
    var toRemove = attached.filter(function (id) { return (f.setIds || []).indexOf(id) < 0; });
    var renamed = name !== String(group.name || "");
    var redescribed = description !== String(group.description || "");
    var update = renamed || redescribed
      ? C.call(api, "vault.groupUpdate", { id: f.id, name: name, description: description })
      : Promise.resolve(null);
    update.then(function () {
      return Promise.all([syncSets(f.id, toAdd), unsyncSets(f.id, toRemove)]);
    }).then(function (counts) {
      var failed = (counts[0] || 0) + (counts[1] || 0);
      set({ form: null });
      set({ msg: failed ? "凭据集组已保存，" + failed + " 个凭据集调整失败，可再次编辑补做" : "" });
      load();
    }).catch(function (e) { patchForm({ busy: false, error: C.errText(e) }); });
  }

  // 桌面端 webview 不支持 window.prompt，删除凭据集组用应用内确认弹层（可选接收凭据集组）。
  function remove(row) { set({ del: { row: row, moveTo: "" } }); }

  function setDel(v) { set({ del: v }); }

  function confirmRemove() {
    var d = now().del;
    if (!d) return;
    set({ busy: true, msg: "" });
    C.call(api, "vault.groupDelete", { id: d.row.id, moveTo: d.moveTo || undefined }).then(function () {
      set({ busy: false, del: null });
      var cur = now().active;
      if (cur && cur.id === d.row.id) {
        set({ active: null, detail: { id: null, rows: [], loading: false, error: "" } });
        reveal.close();
      }
      load();
    }).catch(function (e) { set({ busy: false, msg: C.errText(e) }); });
  }

  /** 选中（不压栈）：宽档右栏就地渲染。 */
  function selectGroup(row) {
    if (g.locked) return;
    var cur = now().active;
    if (cur && cur.id === row.id) return;
    reveal.close();
    set({ active: row });
    return null;
  }

  /** 选中并载入明细，不压栈：窄档与两栏档用「换屏 / 换右栏」，不是再叠一层面板。 */
  function openDetail(row) {
    selectGroup(row);
    setsOfGroup(row);
    return null;
  }

  /** 窄档从详情屏退回列表屏；选中项清空，滚动位置仍由共享台账恢复。 */
  function clearActive() {
    reveal.close();
    set({ active: null });
  }

  /** 选中 + 压栈：单列档的详情屏。闭包读续命后的 model，换档重建壳也不丢。 */
  function openDetailPanel(row) {
    selectGroup(row);
    stage.open({
      id: DETAIL_ID,
      kind: "full",
      title: (row && row.name) || "凭据集组详情",
      dismissible: true,
      maskLabel: "返回凭据集组列表",
      render: function () { return Parts.renderDetailBody(model); },
      footer: function () { return Parts.renderDetailFoot(model); },
    });
    return null;
  }

  function showSubjects(row) {
    set({ subjects: { group: row, items: [], loading: true, error: "" } });
    var seq = (ledger.seq += 1);
    C.call(api, "vault.subjectsOf", { groupId: row.id }).then(function (r) {
      if (ledger.seq !== seq) return;
      set({ subjects: { group: row, items: (r && r.items) || [], loading: false, error: "" } });
    }).catch(function (e) {
      if (ledger.seq !== seq) return;
      set({ subjects: { group: row, items: [], loading: false, error: C.errText(e) } });
    });
  }

  // 候选清单状态槽的写入口：groups-form 只读 pickS[0]，这里留一个真实可用的 setter。
  function setPick(patch) {
    if (!patch) return;
    set({ pick: Object.assign({}, now().pick, patch) });
  }

  function setQ(v) { set({ q: v, groupPage: 1 }); }
  function setPage(v) { set({ groupPage: v }); }
  function setSubjects(v) { set({ subjects: v }); }
  function setPickPage(v) { set({ pick: Object.assign({}, now().pick, { page: v }) }); }

  // 建组弹窗开着时按搜索词重拉凭据集清单：200ms 防抖，关掉弹窗就不发。
  var formOpen = Boolean(snap.form);
  var pickQ = snap.pick.q;
  React.useEffect(function () {
    if (!formOpen) return undefined;
    var alive = true;
    var timer = setTimeout(function () {
      set({ pick: Object.assign({}, now().pick, { loading: true }) });
      C.call(api, "vault.setList", pickQ ? { q: pickQ } : {}).then(function (r) {
        if (!alive) return;
        set({ pick: { q: pickQ, rows: (r && r.items) || [], page: 1, loading: false } });
      }).catch(function () {
        if (alive) set({ pick: Object.assign({}, now().pick, { loading: false }) });
      });
    }, pickQ ? 200 : 0);
    return function () { alive = false; clearTimeout(timer); };
  }, [formOpen, pickQ]);

  // 选中凭据集组后面的分段明细：按组内凭据集逐个 setGet（已带类型与关联备注）。
  var active = snap.active;
  // 按名称排序：删掉胶囊行之后，排序职责从胶囊挪到分段明细本身。
  var activeSets = active
    ? setsOfGroup(active).slice().sort(function (a, b) { return String(a.name).localeCompare(String(b.name), "zh-Hans-CN"); })
    : [];
  var activeSetKey = activeSets.map(function (s) { return s.id; }).join(",");
  var activeId = active ? active.id : "";
  React.useEffect(function () {
    if (!activeId || g.locked) {
      set({ detail: { id: null, rows: [], loading: false, error: "" } });
      return undefined;
    }
    var alive = true;
    set({ detail: { id: activeId, rows: [], loading: true, error: "" } });
    var jobs = activeSets.map(function (setRow) {
      return C.call(api, "vault.setGet", { id: setRow.id }).then(function (r) {
        return { id: setRow.id, name: setRow.name, secrets: (r && r.secrets) || [], error: "" };
      }).catch(function (e) {
        return { id: setRow.id, name: setRow.name, secrets: [], error: C.errText(e) };
      });
    });
    Promise.all(jobs).then(function (rows) {
      if (!alive) return;
      set({ detail: { id: activeId, rows: rows, loading: false, error: "" } });
    });
    return function () { alive = false; };
  }, [activeId, activeSetKey, g.locked]);

  // 换档重挂载：只有单列档的详情是一层抽屉，重建壳后要按 store 里的选中重新压栈
  // （同 id 在栈顶原地 replace，闭包换成新壳）。宽档/两栏档的详情就在右栏，压栈只会多一层。
  React.useEffect(function () {
    var cur = now().active;
    if (cur && tier === "narrow") openDetailPanel(cur);
  }, []);

  // 壳卸载（换档或离开视图）时收起自己那一套面板：旧闭包里的明文不许留在栈上。
  React.useEffect(function () {
    return function () {
      if (stage.has(DETAIL_ID)) stage.close(DETAIL_ID);
    };
  }, []);

  var keyword = String(snap.q || "").trim();
  var rows = filterGroups(snap.rows, keyword);
  var model = {
    props: props,
    h: h,
    React: React,
    api: api,
    lang: lang,
    C: C,
    tier: tier,
    snap: snap,
    guard: g,
    stage: stage,
    scroll: scroll,
    reveal: reveal,
    cardList: cardList,
    rows: rows,
    keyword: keyword,
    pageSize: GROUP_PAGE_SIZE,
    pickPage: PICK_PAGE,
    active: active,
    activeSets: activeSets,
    load: load,
    refreshGuard: function () { guard.refresh(); },
    openCreate: openCreate,
    openEdit: openEdit,
    closeForm: closeForm,
    patchForm: patchForm,
    toggleFormSet: toggleFormSet,
    pickQuery: pickQuery,
    pickMore: pickMore,
    pickClear: pickClear,
    submitForm: submitForm,
    remove: remove,
    setDel: setDel,
    confirmRemove: confirmRemove,
    selectGroup: selectGroup,
    openDetail: openDetail,
    clearActive: clearActive,
    openDetailPanel: openDetailPanel,
    setsOfGroup: setsOfGroup,
    showSubjects: showSubjects,
    setSubjects: setSubjects,
    setQ: setQ,
    setPage: setPage,
    setPickPage: setPickPage,
    setPick: setPick,
  };
  if (!models || !api || typeof api !== "object") return model;
  var live = models.get(api);
  if (!live) { live = {}; models.set(api, live); }
  Object.keys(live).forEach(function (k) { delete live[k]; });
  // 关键：把 model 这个局部绑定指到续命对象上，面板闭包引用的才是同一份。
  model = Object.assign(live, model);
  return model;
}

var Parts = null;
// 循环依赖（parts 需要 filterGroups，state 需要用 parts 渲染面板）在这里解：延迟到调用时再取。
function bindParts(mod) { Parts = mod; }

module.exports = {
  useModel: useModel,
  filterGroups: filterGroups,
  bindParts: bindParts,
  GROUP_PAGE_SIZE: GROUP_PAGE_SIZE,
  DETAIL_ID: DETAIL_ID,
};
