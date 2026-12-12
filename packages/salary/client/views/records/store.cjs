"use strict";
/**
 * 工资记录页的模块级状态：筛选、选中、表单、抽屉栈、滚动位置都在这里。
 *
 * 形态壳（宽/中/矮/紧凑/窄）只负责排结构：换档时宿主换壳重挂，但状态留在本模块，
 * 因此不重发请求、不丢选中、不丢填到一半的表单，滚动位置也在新壳挂载后恢复。
 */
var storeLib = require("../store.cjs");
var panelHost = require("../../../../lib/panel-host.cjs");
var C = require("../../ui/common.cjs");
var F = require("../../ui/fields.cjs");
var NF = require("../../../../lib/number-field.cjs");

function seed(api, props) {
  props = props || {};
  return {
    api: api || null,
    loaded: false,
    filter: { year: String(new Date().getFullYear()), cycle: "", employmentType: "", from: "", to: "" },
    month: "",
    openId: String(props.initialOpenId || ""),
    confirmId: "",
    form: props.initialForm || null,
    formStep: props.initialStep || 1,
    msg: null,
    saving: false,
    badKeys: {},
    closeAsk: false,
    filterOpen: false,
    draftFilter: { cycle: "", employmentType: "", from: "", to: "" },
    quick: { amount: "", cycle: "monthly" },
    savingQuick: false,
    savingId: "",
    status: { loading: true, data: null, error: "" },
    list: { loading: true, data: null, error: "" },
  };
}

var bus = storeLib.create(seed(null, null));
var panels = panelHost.createStore();
var listSeq = 0;
var statusSeq = 0;
// 滚动位置不放进可通知状态：滚动时每帧都通知会让整页重渲染；换壳时按这个值恢复。
var scrollMemory = 0;

function get() {
  return bus.get();
}

function set(patch) {
  if (patch && typeof patch === "object" && Object.keys(patch).length === 0) return;
  bus.set(patch);
}

function loadStatus() {
  var state = get();
  var api = state.api;
  if (!api) return;
  var my = ++statusSeq;
  set({ status: { loading: true, data: state.status.data, error: "" } });
  C.call(api, "salary.status", {})
    .then(function (data) {
      if (my !== statusSeq) return;
      set({ status: { loading: false, data: data, error: "" } });
    })
    .catch(function (e) {
      if (my !== statusSeq) return;
      set({ status: { loading: false, data: null, error: C.errText(e) } });
    });
}

function listArgs(filter) {
  return {
    year: filter.year ? Number(filter.year) : undefined,
    cycle: filter.cycle || undefined,
    employmentType: filter.employmentType || undefined,
    from: filter.from ? filter.from + "-01" : undefined,
    to: filter.to ? filter.to + "-31" : undefined,
    limit: 400,
  };
}

function loadList() {
  var state = get();
  var api = state.api;
  if (!api) return;
  var my = ++listSeq;
  set({ list: { loading: true, data: null, error: "" } });
  C.call(api, "salary.recordList", listArgs(state.filter))
    .then(function (data) {
      if (my !== listSeq) return;
      set({ list: { loading: false, data: data, error: "" } });
    })
    .catch(function (e) {
      if (my !== listSeq) return;
      set({ list: { loading: false, data: null, error: C.errText(e) } });
    });
}

/** 壳挂载时调用：首次进入取一次数，之后换壳沿用同一份数据。 */
function ensure(api, props) {
  var state = get();
  if (state.api !== api) {
    panels.closeAll();
    bus.set(seed(api, props));
    state = get();
  }
  if (state.loaded) return;
  set({ loaded: true });
  loadStatus();
  loadList();
}

function refreshAll() {
  loadStatus();
  loadList();
}

var FILTER_KEYS = ["year", "cycle", "employmentType", "from", "to"];

function sameFilter(a, b) {
  return FILTER_KEYS.every(function (key) { return (a[key] || "") === (b[key] || ""); });
}

function setFilter(next) {
  var state = get();
  var filter = Object.assign({}, state.filter, next);
  if (sameFilter(filter, state.filter)) return;
  // 年份/范围变了，月份选择归零：由控制器回落到新数据里的最近月份，避免停在空月份。
  set({ filter: filter, month: "", openId: "", confirmId: "" });
  loadList();
}

/** 当前自然月（YYYY-MM）。 */
function currentMonthKey() {
  var now = new Date();
  return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
}

/** 数据里最近的发薪月；没有记录时回落到当前月。 */
function fallbackMonth() {
  var items = (get().list.data && get().list.data.items) || [];
  var latest = "";
  items.forEach(function (item) {
    var key = String(item.payDate || "").slice(0, 7);
    if (key > latest) latest = key;
  });
  return latest || currentMonthKey();
}

/** 实际生效的月份：用户没选过就跟随数据里的最近月份。 */
function activeMonth() {
  return get().month || fallbackMonth();
}

function shiftMonth(key, delta) {
  var parts = String(key || "").split("-");
  var year = Number(parts[0]) || new Date().getFullYear();
  var month = (Number(parts[1]) || 1) - 1 + delta;
  year += Math.floor(month / 12);
  month = ((month % 12) + 12) % 12;
  return year + "-" + String(month + 1).padStart(2, "0");
}

/** 切月只改本地选择，不重发请求。 */
function selectMonth(key) {
  set({ month: String(key || ""), openId: "", confirmId: "" });
}

function stepMonth(delta) {
  selectMonth(shiftMonth(activeMonth(), delta));
}

/** 底条草稿：金额与结算方式写在模块级 store 里，换壳不丢。 */
function setQuick(patch) {
  set(function (state) {
    return { quick: Object.assign({}, state.quick, typeof patch === "function" ? patch(state.quick) : patch) };
  });
}

/** 快捷记账的日期：落在当前查看的月份里；当月取今天，其它月取 15 日。 */
function quickPayDate(month, cycle) {
  var now = new Date();
  var key = month || currentMonthKey();
  var todayKey = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
  if ((cycle || "monthly") === "daily" && key === todayKey) {
    return key + "-" + String(now.getDate()).padStart(2, "0");
  }
  return key + "-15";
}

/** 快捷记账：只写一个到账金额，应发按同额提交，社保等明细之后在「编辑明细」补。 */
function submitQuick(lang, done) {
  var state = get();
  if (!state.api || state.savingQuick) return;
  var check = NF.validateNumber(state.quick.amount, { min: 0, step: 0.01, allowEmpty: false, lang: lang });
  if (!check.ok) {
    set({ msg: { kind: "error", text: "金额：" + check.error } });
    return;
  }
  var month = activeMonth();
  var cycle = state.quick.cycle || "monthly";
  var amount = check.value;
  set({ savingQuick: true, msg: null });
  C.call(state.api, "salary.recordCreate", {
    payDate: quickPayDate(month, cycle),
    cycle: cycle,
    grossPay: amount,
    netPay: amount,
  }).then(function () {
    set({
      savingQuick: false,
      month: month,
      quick: { amount: "", cycle: cycle },
      msg: { kind: "ok", text: "已记一笔" },
    });
    refreshAll();
    if (done) done();
  }).catch(function (e) {
    set({ savingQuick: false, msg: { kind: "error", text: C.errText(e) } });
  });
}

/**
 * 就地改实发：先校验（非法红字、不提交），再只提交 netPay。
 * 后端只收到 netPay 时不重算应发，因此展开区只开放实发直编。
 */
function inlineAmount(id, raw, lang) {
  var state = get();
  var check = NF.validateNumber(raw, { min: 0, step: 0.01, allowEmpty: false, lang: lang });
  if (!check.ok) return check;
  if (!state.api) return { ok: false, value: null, error: "离线，无法保存" };
  set({ savingId: id, msg: null });
  C.call(state.api, "salary.recordUpdate", { id: id, netPay: check.value })
    .then(function () {
      // 就地更新一行，不整页重取：展开态与滚动位置都不动。
      set(function (prev) {
        var data = prev.list.data;
        if (!data || !data.items) return { savingId: "", msg: { kind: "ok", text: "实发已更新" } };
        var items = data.items.map(function (item) {
          return item.id === id ? Object.assign({}, item, { netPay: check.value }) : item;
        });
        return { savingId: "", list: Object.assign({}, prev.list, { data: Object.assign({}, data, { items: items }) }), msg: { kind: "ok", text: "实发已更新" } };
      });
    })
    .catch(function (e) {
      set({ savingId: "", msg: { kind: "error", text: C.errText(e) } });
    });
  return check;
}

function pickDate(cycle) {
  var now = new Date();
  var year = now.getFullYear();
  var month = String(now.getMonth() + 1).padStart(2, "0");
  return cycle === "monthly" ? year + "-" + month + "-15" : year + "-" + month + "-" + String(now.getDate()).padStart(2, "0");
}

function defaultPeriod(payDate, cycle) {
  if (cycle === "daily") return payDate;
  if (payDate === "" || payDate.startsWith("2000-01-")) return "";
  return F.incomePeriod(payDate);
}

function formSignature(form) {
  var values = F.KEYS.map(function (key) { return F.num(form.values[key]) || 0; }).join(",");
  return [form.payDate, form.cycle, form.employmentType, form.incomePeriod, form.note, values].join("|");
}

function formDirty() {
  var form = get().form;
  return !!(form && form.baseline && form.baseline !== formSignature(form));
}

function openCreate() {
  set({ confirmId: "", openId: "", msg: null, badKeys: {}, closeAsk: false });
  var payDate = pickDate("monthly");
  var next = {
    mode: "create", id: "", payDate: payDate, incomePeriod: defaultPeriod(payDate, "monthly"),
    cycle: "monthly", employmentType: "", note: F.defaultNote(payDate, "monthly"),
    values: F.blankValues(), lockGross: false,
  };
  next.baseline = formSignature(next);
  set({ form: next, formStep: 1 });
}

function openEdit(item) {
  var values = F.blankValues();
  F.KEYS.forEach(function (key) {
    values[key] = key === "grossPay" || key === "netPay" ? F.fmtAmount(item[key]) : item[key] ? F.fmtAmount(item[key]) : "";
  });
  var incomeZero = F.INCOME_KEYS.every(function (key) { return !F.num(item[key]); });
  set({ badKeys: {}, confirmId: "", openId: "", msg: null, closeAsk: false });
  var next = {
    mode: "edit", id: item.id, payDate: item.payDate, incomePeriod: item.incomePeriod || "",
    cycle: item.cycle || "monthly", employmentType: item.employmentType || "",
    note: item.note || "", values: values, original: item,
    lockGross: incomeZero && F.num(item.grossPay) > 0,
  };
  next.baseline = formSignature(next);
  set({ form: next, formStep: 1 });
}

function closeForm(force) {
  if (force !== true && formDirty()) {
    set({ closeAsk: true });
    return;
  }
  set({ closeAsk: false, form: null, msg: null, badKeys: {}, formStep: 1 });
}

function setFilterOpen(value) {
  set({ filterOpen: !!value });
}

function openFilters() {
  var filter = get().filter;
  set({ draftFilter: { cycle: filter.cycle, employmentType: filter.employmentType, from: filter.from, to: filter.to }, filterOpen: true });
}

function applyFilters() {
  var state = get();
  var next = Object.assign({}, state.filter, state.draftFilter);
  // draft 与已生效筛选一致时只关抽屉，不重发请求。
  var changed = !sameFilter(next, state.filter);
  set({ filter: next, filterOpen: false, month: "", openId: "", confirmId: "" });
  if (changed) loadList();
}

function clearFilter(key) {
  var patch = {};
  patch[key] = "";
  setFilter(patch);
}

function setDraftFilter(patch) {
  set(function (state) {
    return { draftFilter: Object.assign({}, state.draftFilter, typeof patch === "function" ? patch(state.draftFilter) : patch) };
  });
}

function setField(key, value) {
  set(function (state) {
    var prev = state.form;
    if (!prev) return {};
    var next = Object.assign({}, prev);
    next[key] = value;
    if (key === "incomePeriod") next.periodTouched = true;
    if (key === "note") next.noteTouched = true;
    if (prev.mode === "create" && (key === "payDate" || key === "cycle")) {
      if (!prev.periodTouched) next.incomePeriod = defaultPeriod(next.payDate, next.cycle);
      else if (key === "cycle" && next.cycle !== prev.cycle && prev.incomePeriod) {
        next.incomePeriod = next.cycle === "monthly" ? prev.incomePeriod.slice(0, 7) : "";
      }
    }
    if (prev.mode === "create" && !next.noteTouched) {
      next.note = next.cycle === "monthly" && next.incomePeriod ? F.monthLabel(next.incomePeriod.slice(0, 7)) + "工资" : "";
    }
    return { form: next };
  });
}

function setValue(key, value) {
  set(function (state) {
    var prev = state.form;
    if (!prev) return {};
    var values = Object.assign({}, prev.values);
    values[key] = value;
    return { form: Object.assign({}, prev, { values: values }) };
  });
}

function markAmount(key, ok) {
  set(function (state) {
    var known = !!state.badKeys[key];
    if (known === !ok) return {};
    var next = Object.assign({}, state.badKeys);
    if (ok) delete next[key];
    else next[key] = true;
    return { badKeys: next };
  });
}

function amountRules(key, lang) {
  return { min: key === "performanceBonus" ? undefined : 0, step: 0.01, allowEmpty: true, lang: lang };
}

function firstBadAmount(lang) {
  var form = get().form;
  if (!form) return null;
  var keys = F.KEYS;
  for (var i = 0; i < keys.length; i += 1) {
    var check = NF.validateNumber(form.values[keys[i]], amountRules(keys[i], lang));
    if (!check.ok) return { key: keys[i], error: check.error };
  }
  return null;
}

function recalcFromDetail() {
  set(function (state) {
    var prev = state.form;
    if (!prev) return {};
    var computed = F.totals(prev.values);
    var values = Object.assign({}, prev.values, { grossPay: F.fmtAmount(computed.gross), netPay: F.fmtAmount(computed.net) });
    return { form: Object.assign({}, prev, { values: values, lockGross: false }) };
  });
}

function submit(lang, done) {
  var state = get();
  var form = state.form;
  if (!form || state.saving) return;
  var bad = firstBadAmount(lang);
  if (bad) {
    set({ msg: { kind: "error", text: F.LABELS[bad.key] + "：" + bad.error } });
    return;
  }
  var computed = F.totals(form.values);
  var payload = {
    payDate: form.payDate,
    cycle: form.cycle,
    incomePeriod: form.incomePeriod || "",
    employmentType: form.employmentType || "",
    note: form.note || "",
  };
  // 只改日期、所属期或备注时，不把金额重新提交给后端。
  var moneyChanged = !form.original || F.KEYS.some(function (key) { return F.num(form.values[key]) !== F.num(form.original[key]); });
  if (moneyChanged) F.KEYS.forEach(function (key) {
    if (key === "grossPay" && form.lockGross) { payload.grossPay = F.num(form.values.grossPay); return; }
    if (key === "grossPay" || key === "netPay") {
      payload[key] = F.num(form.values[key]) || computed[key === "grossPay" ? "gross" : "net"];
      return;
    }
    payload[key] = F.num(form.values[key]);
  });
  set({ saving: true });
  var request = form.mode === "edit"
    ? C.call(state.api, "salary.recordUpdate", Object.assign({ id: form.id }, payload))
    : C.call(state.api, "salary.recordCreate", payload);
  request.then(function () {
    set({ saving: false });
    closeForm(true);
    refreshAll();
    set({ msg: { kind: "ok", text: "已保存" } });
    if (done) done();
  }).catch(function (e) {
    set({ saving: false, msg: { kind: "error", text: C.errText(e) } });
  });
}

function remove(id) {
  var state = get();
  C.call(state.api, "salary.recordDelete", { id: id }).then(function () {
    set({ confirmId: "", msg: { kind: "ok", text: "已删除" } });
    refreshAll();
    panels.pop("detail-" + id);
  }).catch(function (e) {
    set({ msg: { kind: "error", text: C.errText(e) } });
  });
}

function toggleOpen(id) {
  set(function (state) {
    return { openId: state.openId === id ? "" : id, confirmId: "" };
  });
}

function setConfirm(id) {
  set({ confirmId: id });
}

function setScroll(top) {
  if (typeof top === "number") scrollMemory = top;
}

function getScroll() {
  return scrollMemory;
}

function reset() {
  listSeq = 0;
  statusSeq = 0;
  scrollMemory = 0;
  panels.closeAll();
  bus.set(seed(null, null));
}

module.exports = {
  bus: bus,
  panels: panels,
  get: get,
  set: set,
  ensure: ensure,
  refreshAll: refreshAll,
  loadList: loadList,
  setFilter: setFilter,
  setDraftFilter: setDraftFilter,
  openCreate: openCreate,
  openEdit: openEdit,
  closeForm: closeForm,
  setFilterOpen: setFilterOpen,
  openFilters: openFilters,
  applyFilters: applyFilters,
  clearFilter: clearFilter,
  setField: setField,
  setValue: setValue,
  markAmount: markAmount,
  amountRules: amountRules,
  recalcFromDetail: recalcFromDetail,
  submit: submit,
  remove: remove,
  toggleOpen: toggleOpen,
  setConfirm: setConfirm,
  setScroll: setScroll,
  getScroll: getScroll,
  activeMonth: activeMonth,
  selectMonth: selectMonth,
  stepMonth: stepMonth,
  setQuick: setQuick,
  submitQuick: submitQuick,
  inlineAmount: inlineAmount,
  reset: reset,
  defaultPeriod: defaultPeriod,
  pickDate: pickDate,
};
