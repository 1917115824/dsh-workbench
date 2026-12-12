"use strict";
/**
 * 凭据页的共享状态与动作（壳之上）。
 *
 * 四个形态壳（宽 / 中 / 大屏手机 / 窄）只负责摆版式，数据请求、搜索词、类型筛选、
 * 当前详情行、抽屉栈、锁定态全在这里：
 * - 状态放在 `ui/store.cjs` 的模块级槽里，按宿主 api 句柄分桶，换档只换渲染树，不丢选中、不重发请求；
 * - 抽屉栈（`ui/panel.cjs` 的 stage）同样按 api 缓存，换档后详情面板还能原样回来；
 * - 三个壳共用 `parts.cjs` 的行、详情与弹层，避免拆一档复制一遍。
 *
 * 安全边界不在这里改写：明文停留上限、自动隐藏、visibilitychange 收回、关闭归还焦点都在
 * `ui/reveal.cjs`；锁层表单在 `ui/lock.cjs` 的 Gate。这里只负责「什么时候给它们上场面」。
 */
var C = require("../../ui/common.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var K = require("../../ui/kinds.cjs");
var P = require("../../ui/page.cjs");
var Lock = require("../../ui/lock.cjs");
var Panel = require("../../ui/panel.cjs");
var Reveal = require("../../ui/reveal.cjs");
var Store = require("../../ui/store.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");
var SearchPicker = require("../../../../lib/search-picker.cjs");
var Parts = require("./parts.cjs");

var VIEW_KEY = "secrets";
var DETAIL_ID = "vault-secret-detail";
var FILTER_ID = "vault-secret-filter";
var GATE_ID = "vault-gate";
var REVEAL_ID = "vault-reveal";
var PANEL_IDS = [GATE_ID, DETAIL_ID, REVEAL_ID, FILTER_ID];

/** 抽屉栈按 api 缓存：换档只换壳，面板栈不重建。 */
var stages = typeof WeakMap === "function" ? new WeakMap() : null;
var stageFallback = null;
function stageOf(props) {
  var key = props.api;
  if (!stages || !key || (typeof key !== "object" && typeof key !== "function")) {
    if (!stageFallback) stageFallback = Panel.createStage(props.React, props.h);
    return stageFallback;
  }
  var hit = stages.get(key);
  if (!hit) {
    hit = Panel.createStage(props.React, props.h);
    stages.set(key, hit);
  }
  return hit;
}

/** 不该触发重绘的记账本：请求序号、守卫结算状态。 */
var ledgers = typeof WeakMap === "function" ? new WeakMap() : null;
// 面板栈里的 render/footer 闭包是「登记它的那一帧」留下的：把模型对象按 api 续命并原地覆盖，
// 换帧后闭包读到的才是最新 activeRow，否则详情正文会一直空着。
var models = typeof WeakMap === "function" ? new WeakMap() : null;
var ledgerFallback = { seq: 0, settled: "" };
function ledgerOf(api) {
  if (!ledgers || !api || (typeof api !== "object" && typeof api !== "function")) return ledgerFallback;
  var hit = ledgers.get(api);
  if (!hit) {
    hit = { seq: 0, settled: "" };
    ledgers.set(api, hit);
  }
  return hit;
}

function init() {
  return {
    loading: true,
    rows: [],
    error: "",
    q: "",
    // 类型筛选默认全选：与「不筛选」等价，用户取消勾选后才真正收窄。
    kinds: K.CREATABLE_KINDS.slice(),
    status: null,
    sets: [],
    form: Parts.emptyForm(),
    editing: false,
    showSecret: false,
    busy: false,
    msg: "",
    unlock: null, // { value, busy, error, show } 解锁弹层
    filling: false, // 编辑时正在回填当前明文
    fillPending: null, // { row, retried } 锁定后要回填的那一条
    del: null, // { row } 删除确认弹层
    setsOf: null, // { row } 所属凭据集弹层
    activeRow: null, // 当前详情行：宽/中档由面板读它，窄屏直接靠它切「详情屏」
    setFilter: "", // 中档左栏的凭据集筛选（空串 = 全部）
    step: 0, // 窄屏新增/编辑的分步索引（0 类型 / 1 字段 / 2 归属分组）
    guard: null, // 上一次壳记下的守卫快照，换档首帧直接沿用
  };
}

/**
 * 壳的入口。tier 就是壳自己的尺寸段：wide / mid / compact / narrow。
 * 壳里不再比较宽度——档位由宿主按 views[].display 裁决后以「选中的是哪个壳」表达。
 */
function useModel(props, tier) {
  var h = props.h;
  var api = props.api;
  var lang = props.lang || "zh";
  var React = props.React;
  var slot = Store.slot(api, VIEW_KEY, init);
  var snap = Store.use(React, slot);
  var guard = Lock.use({ api: api, C: C, React: React });
  var ledger = ledgerOf(api);
  // 列表滚动位置跟着壳走：换档重建后按台账回位（写它不触发重渲染）。
  var scroll = Store.scrollProps(React, ledger);
  var stage = stageOf(props);
  // 卡片流（整行进详情抽屉、筛选进底部抽屉）是大屏手机档与窄档的共同形态。
  var cardList = tier === "compact" || tier === "narrow";

  function set(patch) {
    return Store.write(slot, patch);
  }
  function now() {
    return slot.value;
  }

  // 明文弹层与解锁重试都在共享模块里：凭据集详情页用的是同一份。
  var reveal = Reveal({
    api: api,
    C: C,
    React: React,
    h: h,
    stage: stage,
    scroll: scroll,
    narrow: cardList,
    onError: function (text) { set({ msg: text }); },
    onNotice: function (text) { set({ msg: text }); },
    // 取明文时才撞上锁定：交给锁层（它固定在栈顶，任何弹层都盖不过去）。
    onLocked: function () { guard.refresh(); },
  });

  // 换档首帧用上一次壳记下的守卫快照，避免闪一下「正在读取保险箱状态…」再把布局抽掉。
  var lastGuard = snap.guard;
  var g = guard.ready
    ? { ready: true, locked: Boolean(guard.locked), initialized: Boolean(guard.initialized), error: guard.error || "" }
    : lastGuard || { ready: false, locked: true, initialized: false, error: "" };

  function isLockedText(text) {
    return /保险箱已锁定|请先解锁/.test(String(text || ""));
  }

  function load() {
    if (g.locked) {
      set({ loading: false, rows: [], error: "" });
      return;
    }
    var seq = (ledger.seq += 1);
    set({ loading: true });
    Promise.all([
      // 类型不走服务端 kind 参数：列表本来就全量返回（不分页），在渲染前按多选结果过滤，
      // 勾选/取消就立即生效，不会出现「请求带的是上一次筛选值」的晚一拍问题。
      // 将来若给凭据列表加分页，必须把这段过滤搬回服务端（listSecrets 的 kinds 数组）。
      C.call(api, "vault.secretList", { q: now().q }),
      C.call(api, "vault.status").catch(function () { return null; }),
      C.call(api, "vault.setList", {}).catch(function () { return { items: [] }; }),
    ]).then(function (r) {
      if (ledger.seq !== seq) return; // 已被锁定或重新加载，旧响应不许回填
      set({
        loading: false,
        rows: (r[0] && (r[0].items || r[0].secrets)) || [],
        error: "",
        status: r[1],
        sets: (r[2] && r[2].items) || [],
      });
    }).catch(function (e) {
      if (ledger.seq !== seq) return;
      set({ loading: false, rows: [], error: C.errText(e) });
    });
  }

  /** 锁定：清空一切可能残留明文的展示面（列表、明文弹层、解锁弹层、编辑表单、删除确认）。 */
  function resetLocked() {
    ledger.seq += 1;
    reveal.close();
    set({
      loading: false,
      rows: [],
      error: "",
      unlock: null,
      del: null,
      setsOf: null,
      form: Parts.emptyForm(),
      editing: false,
      showSecret: false,
      fillPending: null,
      msg: "",
      activeRow: null,
      step: 0,
      setFilter: "",
    });
  }

  /**
   * 窄档的搜索与类型筛选收进底部抽屉：主平面只留「一行标题 + 一个主操作」。
   * 抽屉里的输入与多选直接写同一份状态，点「应用」只负责重新取数并收起，不另存草稿，
   * 免得出现「抽屉关了筛选却没生效」的两套真值。
   */
  function openFilters() {
    stage.open({
      id: FILTER_ID,
      kind: "bottom",
      title: "搜索与筛选",
      dismissible: true,
      maskLabel: "关闭搜索与筛选",
      render: function () {
        return filterSheet();
      },
      footer: function () {
        return h("div", { className: "wbv-sheet-foot" },
          h(C.Btn, { h: h, onClick: load }, iconLabel(h, GLYPHS["refresh-cw"], "刷新", { short: true })),
          h(C.Btn, { h: h, onClick: function () { set({ q: "" }); load(); } }, "清空搜索"),
          h(C.Btn, {
            h: h,
            kind: "primary",
            onClick: function () { load(); stage.close(FILTER_ID); },
          }, "应用"));
      },
    });
  }

  function filterSheet() {
    return h("div", { className: "wbv-filter-sheet" },
      h(P.Input, {
        h: h,
        className: "wbv-search",
        placeholder: "搜索名称、备注或凭据集",
        "aria-label": "搜索凭据",
        "data-autofocus": "",
        value: now().q,
        onChange: function (e) { set({ q: e.target.value }); },
        onKeyDown: function (e) { if (e.key === "Enter") { load(); stage.close(FILTER_ID); } },
      }),
      h("div", { className: "wbv-filter-sheet-row" }, Parts.renderKindPicker(model)));
  }

  /**
   * 详情：窄屏三档直接换「屏」（状态驱动），宽档仍开整屏面板。
   * 两条路读的是同一个 activeRow，所以换档后回到哪一屏由状态决定，不需要额外记忆。
   */
  function openDetail(row) {
    set({ activeRow: row, msg: "" });
  }

  function closeDetail() {
    set({ activeRow: null });
  }

  /** 中档左栏的集合筛选：只影响列表可见行，不重新取数。 */
  function setSetFilter(id) {
    set({ setFilter: id || "" });
  }

  /** 表单字段的通用改写：分步表单的每一步都写同一份草稿（草稿在壳之上）。 */
  function patchForm(patch) {
    set({ form: Object.assign({}, now().form, patch || {}), msg: "" });
  }

  function setStep(index) {
    set({ step: Math.max(0, Math.min(2, Number(index) || 0)) });
  }

  /** 详情面板：宽档没有抽屉（行内直接给动作），其余档位点了整行才进这里。 */
  function openRow(row) {
      set({ activeRow: row });
    stage.open({
      id: DETAIL_ID,
      kind: "full",
      title: "凭据详情",
      dismissible: true,
      maskLabel: "返回凭据列表",
      render: function () { return Parts.renderDetailBody(model); },
      footer: function () { return Parts.renderDetailFoot(model); },
    });
  }

  function startCreate() {
    set({ form: Parts.emptyForm(), showSecret: false, editing: true, msg: "", step: 0 });
  }

  function startEdit(row) {
    var meta = Parts.metaOf(row);
    set({
      showSecret: false,
      editing: true,
      msg: "",
      step: 0,
      form: {
        id: row.id,
        name: row.name,
        kinds: K.kindsOf(row),
        secret: "",
        note: Parts.noteOf(meta),
        multiline: meta.multiline === true,
        // 编辑时归属已有集合；改用它走 set 的 secretIds 差量代价太大，改成「只能新增挂靠」：
        // 已挂在某个集合上时把该集合预选上，保存时带 setId 表示「也挂到这里」。
        setId: (row.setIds || [])[0] || "",
        groupId: "",
      },
    });
    fillSecret(row, false);
  }

  /**
   * 编辑时回填当前明文：面板不再玩「留空不轮换」，所以打开就得看到原值。
   * 取不到（会话超时被锁）时拉主口令框，解锁后重试一次；用户取消就关掉面板，
   * 不留下一个永远填不上明文的保存按钮。
   */
  function fillSecret(row, retried) {
    set({ filling: true });
    C.call(api, "vault.secretReveal", { id: row.id }).then(function (r) {
      set({ filling: false });
      // 只回填还没被改过的那一版，避免迟到的响应盖掉用户已经输入的明文。
      var old = now().form;
      if (!old || old.id !== row.id || old.secret) return;
      var filled = (r && r.secret) || "";
      // 老数据没有 meta.multiline：内容里已经带换行时按多行回填，否则保存会把换行压掉。
      var multi = old.multiline || /[\r\n]/.test(filled);
      set({ form: Object.assign({}, old, { secret: filled, multiline: multi }) });
    }).catch(function (e) {
      set({ filling: false });
      var text = C.errText(e);
      if (isLockedText(text) && !retried) {
        set({ fillPending: { row: row, retried: true } });
        askUnlock("保险箱已锁定，输入主口令后会自动回填当前明文。");
        return;
      }
      set({ msg: "没能读到当前明文：" + text });
    });
  }

  function closeForm() {
    // 明文只活在这个面板里：关闭即清空
    set({ editing: false, showSecret: false, fillPending: null, form: Parts.emptyForm() });
  }

  function askUnlock(hint) {
    set({ unlock: { value: "", busy: false, error: hint || "", show: false } });
  }

  function confirmUnlock() {
    var u = now().unlock;
    if (!u || !u.value) return;
    set({ unlock: Object.assign({}, u, { busy: true, error: "" }) });
    C.call(api, "vault.unlock", { passphrase: u.value }).then(function () {
      var p = now().fillPending;
      set({ unlock: null, msg: "", fillPending: null });
      if (p) fillSecret(p.row, true);
      else if (now().editing) save(true);
      else load();
    }).catch(function (e) {
      set({ unlock: Object.assign({}, now().unlock || u, { busy: false, error: C.errText(e) }) });
    });
  }

  /**
   * 保存凭据。
   *
   * 三条硬约定（都来自「保存后列表不新增」这个线上问题）：
   * 1. 锁定态必须当场说清楚，并给出解锁入口，不能点了保存什么都不发生；
   * 2. 写入成功后**无条件** load()，凭据集挂载失败只提示、不回滚、不跳过刷新；
   * 3. 失败时保留弹窗和用户输入，错误原文留在弹窗内。
   */
  function save(alreadyUnlocked) {
    var f = now().form;
    if (!f.name.trim()) return set({ msg: "名称不能为空" });
    if (!f.secret) return set({ msg: "请填写明文" });
    var status = now().status;
    if (!alreadyUnlocked && status && status.locked) {
      set({ msg: "保险箱已锁定，请先解锁再保存" });
      askUnlock("保险箱已锁定，输入主口令后会自动继续保存。");
      return;
    }
    set({ busy: true, msg: "" });
    var meta = {};
    var note = (f.note || "").trim();
    if (note) meta.note = note;
    // 多行只是内容格式标记，只有「文本」类型才写，避免其它类型被误标
    if (f.multiline && (f.kinds || []).indexOf("text") >= 0) meta.multiline = true;
    // create 的 payload 里不能出现 id 键：schema 是 additionalProperties:false，多带一个键就会被拒。
    var payload = { name: f.name.trim(), kinds: f.kinds, meta: meta };
    payload.secret = f.secret; // 编辑也带明文：面板里就是当前值，保存即覆盖（重新加密写入）
    if (f.id) payload.id = f.id;
    // 归属分组：schema 只收一个 setId 或 groupId（groupId 会落到该组的默认集合），不许多带键。
    if (!f.id) {
      if (f.setId) payload.setId = f.setId;
      else if (f.groupId) payload.groupId = f.groupId;
    }
    var p = f.id ? C.call(api, "vault.secretUpdate", payload) : C.call(api, "vault.secretCreate", payload);
    p.then(function () {
      set({ busy: false, editing: false, showSecret: false, form: Parts.emptyForm() });
      load();
    }).catch(function (e) {
      set({ busy: false });
      var text = C.errText(e);
      set({ msg: text });
      // 失败也要刷新：锁定状态和服务端对齐后，顶部才会出现解锁入口。
      load();
      if (isLockedText(text)) askUnlock("保险箱已锁定，输入主口令后会自动继续保存。");
    });
  }

  function remove(row) {
    set({ del: { row: row } });
  }

  function confirmRemove() {
    var d = now().del;
    if (!d) return;
    set({ busy: true, msg: "" });
    C.call(api, "vault.secretDelete", { id: d.row.id }).then(function () {
      set({ busy: false, del: null });
      load();
    }).catch(function (e) {
      set({ busy: false, msg: C.errText(e) });
    });
  }

  /** 所属凭据集弹窗：只读展示，不在这里增删（归属修改统一走凭据集页）。 */
  function openSets(row) {
    set({ msg: "", setsOf: { row: row } });
  }

  function revealRow(row) {
    // 0.7.0 起只有主口令一种解锁因子：已解锁即可直接查看明文，不再二次验证。
    set({ msg: "" });
    reveal.show(row);
  }

  // 锁定 -> 清空；解锁 -> 自动重载。同一形态状态下的重复挂载（换档）不再重发请求。
  React.useEffect(function () {
    if (!guard.ready) return;
    var next = { ready: true, locked: Boolean(guard.locked), initialized: Boolean(guard.initialized), error: guard.error || "" };
    var prev = slot.value.guard;
    if (!prev || prev.ready !== next.ready || prev.locked !== next.locked || prev.error !== next.error) set({ guard: next });
    var want = next.locked ? "locked" : "open";
    if (ledger.settled === want) return;
    ledger.settled = want;
    if (next.locked) {
      resetLocked();
      return;
    }
    load();
  }, [guard.ready, guard.locked]);

  // 锁定态不再压面板栈：三档壳都直接换成一整屏独立锁页（views/lock-screen.cjs）。
  // 这里只把残留的锁层面板收干净，避免换档时旧壳的闭包留在栈上。
  React.useEffect(function () {
    if (!g.ready) return;
    if (stage.has(GATE_ID)) stage.close(GATE_ID);
  }, [g.ready, g.locked]);

  // 换档重建时把共享状态里仍在的详情面板换成当前壳的闭包（同 id 在栈顶会被原地替换）。
  React.useEffect(function () {
    var row = slot.value.activeRow;
    if (row) openRow(row);
  }, []);

  // 壳卸载（换档或离开视图）时收起自己那一套面板：旧闭包里的明文与解锁表单不许留在栈上。
  React.useEffect(function () {
    return function () {
      PANEL_IDS.forEach(function (id) {
        if (stage.has(id)) stage.close(id);
      });
    };
  }, []);

  var rows = snap.rows || [];
  var pickedKinds = snap.kinds || [];
  var allKindsPicked = pickedKinds.length >= K.CREATABLE_KINDS.length;
  // 多值凭据按「任一命中」：与后端 kind 筛选（EXISTS ... kind = ?）的口径一致。
  var bySet = snap.setFilter
    ? rows.filter(function (row) { return (row.setIds || []).indexOf(snap.setFilter) >= 0; })
    : rows;
  var visibleRows = pickedKinds.length
    ? bySet.filter(function (row) { return K.matchesKinds(row, pickedKinds); })
    : [];
  var setIndex = {};
  (snap.sets || []).forEach(function (s) { setIndex[s.id] = { name: s.name, count: Number(s.secretCount || 0) }; });

  /** 把 store 上的一个字段包成子模块认识的 [值, setter] 二元组（getter 保证读到最新值）。 */
  function field(key) {
    return {
      get 0() { return slot.value[key]; },
      1: function (v) {
        var patch = {};
        patch[key] = typeof v === "function" ? v(slot.value[key]) : v;
        set(patch);
      },
    };
  }

  var model = {
    props: props,
    h: h,
    React: React,
    api: api,
    lang: lang,
    C: C,
    K: K,
    tier: tier,
    cardList: cardList,
    lockedInline: tier === "wide" || tier === "mid",
    snap: snap,
    guard: g,
    stage: stage,
    reveal: reveal,
    rows: visibleRows,
    locked: Boolean(snap.status && snap.status.locked),
    pickedKinds: pickedKinds,
    allKindsPicked: allKindsPicked,
    filtered: Boolean(snap.q || !allKindsPicked),
    setIndex: setIndex,
    load: load,
    refreshGuard: function () { guard.refresh(); },
    openFilters: openFilters,
    openRow: openRow,
    openDetail: openDetail,
    closeDetail: closeDetail,
    patchForm: patchForm,
    setStep: setStep,
    setSetFilter: setSetFilter,
    startCreate: startCreate,
    startEdit: startEdit,
    closeForm: closeForm,
    save: save,
    remove: remove,
    confirmRemove: confirmRemove,
    openSets: openSets,
    revealRow: revealRow,
    askUnlock: askUnlock,
    confirmUnlock: confirmUnlock,
    setQ: function (v) { set({ q: v }); },
    setKinds: function (v) { set({ kinds: v }); },
    formS: field("form"),
    showSecretS: field("showSecret"),
    fillS: field("filling"),
    busyS: field("busy"),
    msgS: field("msg"),
    unlockS: field("unlock"),
    fillPendingS: field("fillPending"),
    delS: field("del"),
    setsOfS: field("setsOf"),
    kindsS: field("kinds"),
    qS: field("q"),
    stepS: field("step"),
  };
  if (!models || !api || typeof api !== "object") return model;
  var live = models.get(api);
  if (!live) { live = {}; models.set(api, live); }
  Object.keys(live).forEach(function (k) { delete live[k]; });
  // 关键：把 model 这个局部绑定指到续命对象上，面板闭包引用的才是同一份；
  // 只 return 新对象的话，闭包里读到的仍是登记面板那一帧的旧模型。
  model = Object.assign(live, model);
  return model;
}

module.exports = { useModel: useModel, noteOf: Parts.noteOf, emptyForm: Parts.emptyForm, KIND_ITEMS: Parts.KIND_ITEMS, KIND_TEXTS: Parts.KIND_TEXTS };
