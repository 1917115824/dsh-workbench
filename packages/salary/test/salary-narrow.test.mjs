/**
 * 工资插件窄屏 v2 的真渲染断言。
 *
 * 覆盖六件事：
 * 1. 变体声明契约：四档宽度 + short 矮屏，每条变体指向不同的组件文件，顺序保证窄档最后命中。
 * 2. 各档壳真渲染出不同结构：单列账单流 / 两列账单流 / 五列表格 / 压缩表格，四档差异落在结构上。
 * 3. 就地交互：点账单卡就地展开（不推抽屉）、实发金额直编、非法金额不提交。
 * 4. 月份条：切月只做本地过滤，不重发请求；换壳保留月份、选中与滚动位置。
 * 5. 筛选：顶栏一个入口，底面板里含发薪月区间，draft 变更才提交。
 * 6. 统计窄档：KPI 两列、口径入口常驻、六线开关横滑、构成改单列可展开排行。
 *
 * 用最小 React hooks 运行时渲染，不做像素比对；断言只落在渲染树、样本文本与请求计数上。
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import Module from "node:module";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);
const ROOT = fileURLToPath(new URL("../../../../", import.meta.url));

const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request.startsWith("lucide-react/icons/")) return { default: function StubIcon() { return { type: "svg", props: {}, children: [] }; } };
  if (request === "react") return HOST.react;
  return origLoad.call(this, request, parent, isMain);
};

const records = [
  {
    id: "sal_2", payDate: "2026-10-15", cycle: "monthly", employmentType: "regular",
    incomePeriod: "2026-10", grossPay: 12280, netPay: 10672.36, incomeTax: 175.44,
    basePay: 11000, performancePay: 1000, allowance: 200, performanceBonus: 80,
    pension: 640, medical: 160, unemployment: 40, housingFund: 960, note: "十月工资",
    updatedAt: "2026-10-15T10:00:00.000Z",
  },
  {
    id: "sal_1", payDate: "2026-09-15", cycle: "daily", employmentType: "parttime",
    incomePeriod: "2026-09", grossPay: 9720, netPay: 8189.17, incomeTax: 98.63,
    basePay: 9000, performancePay: 500, allowance: 220, performanceBonus: 0,
    pension: 480, medical: 120, unemployment: 30, housingFund: 720, note: "",
    updatedAt: "2026-09-15T10:00:00.000Z",
  },
];

const RESPONSES = {
  "salary.status": { records: 2, latestDate: "2026-10-15", latestNetPay: 10672.36, currentYear: 2026, currentYearNetPay: 18861.53, currentYearRecords: 2, year: 2026, years: [2026] },
  "salary.recordList": { items: records, total: records.length, year: 2026 },
};

class Hooks {
  constructor() { this.slots = []; this.deps = []; this.cursor = 0; this.effects = []; this.dirty = false; }
  reset() { this.cursor = 0; this.effects = []; }
  useState(init) {
    const i = this.cursor++;
    if (!(i in this.slots)) this.slots[i] = typeof init === "function" ? init() : init;
    const self = this;
    return [this.slots[i], (value) => { self.slots[i] = typeof value === "function" ? value(self.slots[i]) : value; self.dirty = true; }];
  }
  useEffect(fn, deps) {
    const i = this.cursor++;
    const first = !(i in this.deps);
    const changed = first || JSON.stringify(this.deps[i]) !== JSON.stringify(deps);
    this.deps[i] = deps;
    if (changed) this.effects.push(fn);
  }
  useMemo(fn) { return fn(); }
  useCallback(fn) { return fn; }
  useRef(value) { return { current: value }; }
}

function makeReact(hooks) {
  return {
    createElement: (type, props, ...children) => ({ type, props: props || {}, children }),
    useState: (v) => hooks.useState(v),
    useEffect: (fn, deps) => hooks.useEffect(fn, deps),
    useMemo: (fn) => hooks.useMemo(fn),
    useCallback: (fn) => hooks.useCallback(fn),
    useRef: (v) => hooks.useRef(v),
    Fragment: "Fragment",
    forwardRef: (render) => render,
    createContext: () => ({ Provider: (p) => p, Consumer: () => null }),
    useContext: () => ({}),
    useId: () => "id",
  };
}

async function render(component, props, api) {
  const hooks = new Hooks();
  const React = makeReact(hooks);
  let tree = null;
  for (let pass = 0; pass < 8; pass += 1) {
    hooks.dirty = false;
    hooks.reset();
    tree = component({ ...props, React, api });
    for (const effect of hooks.effects) effect();
    await new Promise((resolve) => setTimeout(resolve, 0));
    if (!hooks.dirty) break;
  }
  return tree;
}

function walk(tree, visitor) {
  if (!tree || typeof tree !== "object") return;
  if (Array.isArray(tree)) { tree.forEach((item) => walk(item, visitor)); return; }
  visitor(tree);
  (tree.children || []).forEach((child) => walk(child, visitor));
}

function classNames(tree) {
  const found = new Set();
  walk(tree, (node) => {
    const className = node.props && node.props.className;
    if (typeof className === "string") className.split(/\s+/).forEach((name) => name && found.add(name));
  });
  return found;
}

function findAll(tree, predicate) {
  const hits = [];
  walk(tree, (node) => {
    if (Array.isArray(node)) return;
    if (predicate(node)) hits.push(node);
  });
  return hits;
}

function textOf(node) {
  if (node === null || node === undefined) return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("|");
  if (typeof node !== "object") return "";
  return (node.children || []).map(textOf).join("|");
}

function findPanelHost(tree) {
  const panelHost = require(ROOT + "packages/addons/lib/panel-host.cjs");
  return findAll(tree, (node) => node.type === panelHost.PanelHost)[0] || null;
}

function byClass(tree, className) {
  return findAll(tree, (node) => typeof (node.props && node.props.className) === "string"
    && node.props.className.split(/\s+/).includes(className));
}

const HOST = { react: null, h: null, registerAddon(addon) { HOST.addon = addon; } };
const styles = [];
global.window = { __WB_HOST__: HOST };
global.document = { head: { appendChild: (el) => styles.push(el) }, getElementById: () => null, createElement: () => ({ setAttribute() {}, appendChild() {}, textContent: "" }) };

HOST.react = makeReact(new Hooks());
HOST.h = (type, props, ...children) => ({ type, props: props || {}, children });
globalThis.__ADDON_VERSION__ = "0.0.0";
require(ROOT + "packages/addons/salary/client/client.src.cjs");

const variants = require(ROOT + "packages/addons/lib/display-variants.cjs");
const views = new Map(HOST.addon.views.map((view) => [view.id, view]));

// ── 1. 变体声明：一个尺寸段一个独立壳 ─────────────────────────────────────────
{
  const recordsView = views.get("records");
  const statsView = views.get("stats");
  assert.ok(recordsView && statsView, "记录与统计视图都已注册");

  assert.deepEqual(recordsView.display.map((v) => v.id), ["short", "mid", "compact", "narrow"], "记录变体顺序：矮屏在前、宽度从宽到窄、窄档最后");
  assert.deepEqual(statsView.display.map((v) => v.id), ["mid", "compact", "narrow"], "统计变体顺序：从宽到窄");

  assert.equal(recordsView.display[0].when.maxHeight, 560, "short 以矮屏为判据");
  assert.equal(recordsView.display[0].when.minWidth, 760, "short 只接管不窄的矮屏，窄屏仍走账单流");
  assert.deepEqual(statsView.display.map((v) => v.when.maxWidth), [899, 759, 519], "统计三档阈值");
  assert.deepEqual(recordsView.display.slice(1).map((v) => v.when.maxWidth), [899, 759, 519], "记录宽度三档阈值");

  for (const view of [recordsView, statsView]) {
    const components = view.display.map((v) => v.component).concat(view.component);
    assert.equal(new Set(components).size, components.length, view.id + " 每条变体与宽档都是不同组件");
  }

  const recordsAt = (width, height) => variants.resolveVariant(recordsView, { width, height }).id;
  assert.equal(recordsAt(1356, 800), "default", "1356 宽档不命中变体，回落八列表格壳");
  assert.equal(recordsAt(899, 800), "mid", "≤899 命中中档壳");
  assert.equal(recordsAt(759, 800), "compact", "≤759 命中紧凑壳");
  assert.equal(recordsAt(520, 800), "compact", "520 仍是紧凑壳");
  assert.equal(recordsAt(519, 800), "narrow", "≤519 命中窄壳");
  assert.equal(recordsAt(844, 390), "short", "844×390 手机横屏命中矮屏壳");
  assert.equal(recordsAt(1280, 520), "short", "1280×520 矮窗命中矮屏壳");
  assert.equal(recordsAt(390, 500), "narrow", "390×500 太窄，矮屏壳让位窄壳");

  const statsAt = (width, height) => variants.resolveVariant(statsView, { width, height }).id;
  assert.equal(statsAt(1356, 800), "default", "统计 1356 走宽档");
  assert.equal(statsAt(519, 800), "narrow", "统计 ≤519 命中窄档");
}

// ── 2. 样式契约：结构差异不进容器查询，颜色只走主题 token ──────────────────────
{
  const css = styles.map((el) => el.textContent).join("\n");
  assert.ok(css.includes(".wbsal-v2-sum") && css.includes(".wbsal-v2-month"), "v2 形态类已注入");
  assert.ok(/\.wbsal-table th,\.wbsal-table td\{[^}]*text-align:right[^}]*font-variant-numeric:tabular-nums/.test(css), "表格金额列右对齐 + tabular-nums");
  assert.ok(/\.wbsal-v2-bill-amount\{[^}]*font-variant-numeric:tabular-nums/.test(css), "账单卡金额保留 tabular-nums");

  const containers = [];
  const marker = "@container wbsal (max-width:";
  for (let at = css.indexOf(marker); at >= 0; at = css.indexOf(marker, at + 1)) {
    const open = css.indexOf("{", at);
    let depth = 0;
    let end = open;
    for (; end < css.length; end += 1) {
      if (css[end] === "{") depth += 1;
      else if (css[end] === "}") { depth -= 1; if (depth === 0) break; }
    }
    containers.push(css.slice(open + 1, end));
  }
  for (const block of containers) {
    assert.ok(!/grid-template-columns/.test(block), "@container 不参与列数");
    assert.ok(!/flex-direction/.test(block), "@container 不参与主轴");
    assert.ok(!/display:none/.test(block), "@container 不参与显隐");
  }

  // v2 自己写的规则不靠宽度判断、不写死颜色：四档分化只写在壳类名下。
  // 共享件样式（scroll-strip / sticky-bar）里另带 @media，那是别人已经验过的部分，不在这里断言。
  const fs = await import("node:fs");
  const v2Source = fs.readFileSync(ROOT + "packages/addons/salary/client/ui/v2-styles.cjs", "utf8");
  const local = v2Source.slice(0, v2Source.indexOf("].concat("))
    .split("\n").filter((line) => !/^\s*(\/\/|\*|\/\*)/.test(line)).join("\n");
  assert.ok(!/@media/.test(local), "v2 自己的规则不靠媒体查询改布局");
  // @container 只准写像素细节：拦住列数、主轴与显隐。
  for (const block of local.match(/@container[^{]*\{([^}]*\})/g) || []) {
    assert.ok(!/grid-template-columns|flex-direction|flex-wrap|display:none/.test(block), "v2 的 @container 只调像素细节");
  }
  assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(local), "v2 自己的规则不写死颜色，只用主题 token");
  assert.ok(/\.wbsal-shell-narrow \.wbsal-page/.test(local) && /\.wbsal-shell-short \.wbsal-v2-table td/.test(local), "四档分化写在壳类名下");
}

// ── 3. 记录各档壳：真渲染出不同结构 ──────────────────────────────────────────
const recordsStore = require(ROOT + "packages/addons/salary/client/views/records/store.cjs");
const RecordsWide = require(ROOT + "packages/addons/salary/client/views/records.cjs");
const RecordsMid = require(ROOT + "packages/addons/salary/client/views/records/mid.cjs");
const RecordsCompact = require(ROOT + "packages/addons/salary/client/views/records/compact.cjs");
const RecordsNarrow = require(ROOT + "packages/addons/salary/client/views/records/narrow.cjs");
const RecordsShort = require(ROOT + "packages/addons/salary/client/views/records/short.cjs");
const NF = require(ROOT + "packages/addons/lib/number-field.cjs");
const SB = require(ROOT + "packages/addons/lib/sticky-bar.cjs");

function makeRecordsApi() {
  const calls = [];
  return {
    calls,
    call: async (action, args) => {
      calls.push({ action, args });
      return { ok: true, result: RESPONSES[action] || {} };
    },
  };
}

const baseProps = { lang: "zh", h: HOST.h, title: "工资记录" };

function tables(tree) { return findAll(tree, (node) => node.type === "table"); }
function tableHeaders(tree) {
  const first = tables(tree)[0];
  return first ? findAll(first, (node) => node.type === "th") : [];
}
function billHeads(tree) {
  return findAll(tree, (node) => node.type === "button" && /wbsal-v2-bill-head/.test(node.props.className || ""));
}

async function bootRecords() {
  recordsStore.reset();
  const api = makeRecordsApi();
  const tree = await render(RecordsNarrow, { ...baseProps, api }, api);
  return { api, tree };
}

{
  const { api, tree: narrow } = await bootRecords();
  const narrowNames = classNames(narrow);

  // 窄档：月份条 + 三数汇总 + 单列账单流 + 贴底记一笔。
  assert.ok(!narrowNames.has("wbsal-table"), "390 不渲染表格");
  assert.ok(narrowNames.has("wbsal-v2-sum"), "390 有收入/支出/结余三数汇总");
  assert.ok(narrowNames.has("wbsal-v2-months"), "390 有粘性月份条");
  assert.equal(byClass(narrow, "wbsal-v2-month").length, 12, "月份条 12 个月都能切");
  assert.equal(billHeads(narrow).length, 1, "默认落在最近月，只显示当月这一笔");
  assert.ok(!narrowNames.has("wbsal-v2-bills-2"), "窄档单列");
  assert.ok(narrowNames.has("wbsal-v2-quick"), "窄档有快捷记一笔");
  const narrowBar = findAll(narrow, (node) => node.type === SB.StickyBar)[0];
  assert.equal(narrowBar.props.flow, "fixed", "窄档底条贴视口底");

  // 切月：本地过滤，不发请求。
  const callsBeforeMonth = api.calls.length;
  recordsStore.selectMonth("2026-09");
  const sept = await render(RecordsNarrow, { ...baseProps, api }, api);
  assert.equal(billHeads(sept).length, 1, "切到 9 月后只剩 9 月这一笔");
  assert.equal(api.calls.length, callsBeforeMonth, "切月不重发 salary.recordList");
  assert.ok(/8,189\.17/.test(textOf(sept)), "9 月账单显示 9 月的实发金额");
  recordsStore.stepMonth(1);
  const oct = await render(RecordsNarrow, { ...baseProps, api }, api);
  assert.ok(/10,672\.36/.test(textOf(oct)), "右箭头回到 10 月");
  assert.equal(api.calls.length, callsBeforeMonth, "月份箭头同样不发请求");

  // 就地展开：点卡头只改 store.openId，不推抽屉。
  const billHead = billHeads(oct)[0];
  billHead.props.onClick();
  assert.equal(recordsStore.get().openId, "sal_2", "点卡头把选中写进 store");
  const host = findPanelHost(oct);
  assert.equal(host.props.store.list.length, 0, "就地展开不 push 任何抽屉");
  const expanded = await render(RecordsNarrow, { ...baseProps, api }, api);
  assert.ok(classNames(expanded).has("wbsal-v2-bill-body"), "展开后就地出现明细区");
  assert.ok(/十月工资/.test(textOf(expanded)), "展开区展示备注全文");
  assert.ok(/工资所属期/.test(textOf(expanded)), "展开区展示所属期等事实");
  assert.ok(!classNames(expanded).has("wbsal-drawer-body"), "不急用抽屉");

  // 就地改实发：非法值不提交，合法值只提交 netPay。
  const field = findAll(expanded, (node) => node.type === NF.NumberField)[0];
  assert.ok(field, "展开区有金额输入控件");
  assert.ok(!Object.prototype.hasOwnProperty.call(field.props, "type"), "不是 type=number 原生输入");

  const callsBeforeBad = api.calls.length;
  field.props.onCommit("abc");
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(api.calls.length, callsBeforeBad, "非法金额不发 salary.recordUpdate");
  assert.equal(recordsStore.get().list.data.items[0].netPay, 10672.36, "非法金额不改本地数据");

  const callsBeforeGood = api.calls.length;
  field.props.onCommit("11000");
  await new Promise((resolve) => setTimeout(resolve, 0));
  const updates = api.calls.filter((call) => call.action === "salary.recordUpdate");
  assert.equal(updates.length, 1, "合法金额只发一次 recordUpdate");
  assert.equal(api.calls.length, callsBeforeGood + 1, "就地改金额不整页重取");
  assert.equal(updates[0].args.id, "sal_2", "更新的是展开的这笔");
  assert.equal(updates[0].args.netPay, 11000, "只提交实发 netPay");
  assert.equal(recordsStore.get().list.data.items[0].netPay, 11000, "成功后本地数据同步");

  // 紧凑档：两列账单 + 流内底条。
  const compact = await render(RecordsCompact, { ...baseProps, api }, api);
  assert.ok(classNames(compact).has("wbsal-v2-bills-2"), "759 账单两列");
  assert.equal(findAll(compact, (node) => node.type === SB.StickyBar)[0].props.flow, "inline", "紧凑档底条跟在内容流里");
  assert.ok(!classNames(compact).has("wbsal-table"), "759 仍不渲染表格");

  // 中档：五列表格 + 月份条并排汇总。
  recordsStore.set({ openId: "" });
  const mid = await render(RecordsMid, { ...baseProps, api }, api);
  assert.equal(tableHeaders(mid).length, 5, "中档五列表格");
  assert.ok(classNames(mid).has("wbsal-v2-table"), "中档用 v2 表格");
  assert.ok(classNames(mid).has("wbsal-v2-brief"), "中档头区月份条与汇总并排");
  assert.ok(!classNames(mid).has("wbsal-v2-quick"), "中档不挂底条，记一笔在顶栏");

  // 矮屏：同一套表格压高度，头区标记不同。
  const short = await render(RecordsShort, { ...baseProps, api }, api);
  assert.equal(tableHeaders(short).length, 5, "矮屏五列");
  assert.ok(classNames(short).has("wbsal-v2-head-short"), "矮屏头区带压缩标记");

  // 换壳不重发请求，月份/选中留在壳之上。
  const callsAfterShells = api.calls.length;
  await render(RecordsCompact, { ...baseProps, api }, api);
  await render(RecordsWide, { ...baseProps, api }, api);
  assert.equal(api.calls.length, callsAfterShells, "换壳不重发 salary.status / salary.recordList");
  assert.equal(recordsStore.get().month, "2026-10", "换壳保留月份");
}

// ── 4. 筛选与年份面板 ───────────────────────────────────────────────────────
{
  recordsStore.reset();
  const api = makeRecordsApi();
  const tree = await render(RecordsNarrow, { ...baseProps, api }, api);

  // 顶栏只有一个筛选入口，没有常驻第二行 chip。
  assert.equal(byClass(tree, "wbsal-v2-filter").length, 1, "筛选只有一个顶栏入口");
  assert.ok(!classNames(tree).has("wbsal-chips"), "不再挂 chip 横滑条");

  byClass(tree, "wbsal-v2-filter")[0].props.onClick();
  const opened = await render(RecordsNarrow, { ...baseProps, api }, api);
  const sheetText = textOf(opened);
  assert.ok(/发薪月区间/.test(sheetText), "筛选面板有发薪月区间");
  assert.ok(/近三月/.test(sheetText), "筛选面板有区间预设");
  assert.ok(/结算方式/.test(sheetText) && /用工类型/.test(sheetText), "筛选面板保留结算与用工两组");

  // draft 改了但没点应用：不发请求。
  const callsBeforeDraft = api.calls.length;
  recordsStore.setDraftFilter({ cycle: "daily" });
  assert.equal(api.calls.length, callsBeforeDraft, "draft 变更不发请求");
  recordsStore.applyFilters();
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.ok(api.calls.some((call) => call.action === "salary.recordList" && call.args.cycle === "daily"), "应用筛选后带 cycle 重新取数");

  // 年份是底面板。
  recordsStore.setFilterOpen(false);
  const closed = await render(RecordsNarrow, { ...baseProps, api }, api);
  byClass(closed, "wbsal-v2-year")[0].props.onClick();
  const host = findPanelHost(closed);
  const yearPanel = host.props.store.list[host.props.store.list.length - 1];
  assert.equal(yearPanel.kind, "bottom", "年份是半屏抽屉");
  assert.ok(classNames(yearPanel.render({ close() {}, store: host.props.store, panel: yearPanel })).has("wbsal-pick-item"), "年份抽屉是单列选项");
}

// ── 5. 统计各档壳 ───────────────────────────────────────────────────────────
const statsStore = require(ROOT + "packages/addons/salary/client/views/stats/store.cjs");
const StatsWide = require(ROOT + "packages/addons/salary/client/views/stats.cjs");
const StatsMid = require(ROOT + "packages/addons/salary/client/views/stats/mid.cjs");
const StatsCompact = require(ROOT + "packages/addons/salary/client/views/stats/compact.cjs");
const StatsNarrow = require(ROOT + "packages/addons/salary/client/views/stats/narrow.cjs");

const monthsFixture = Array.from({ length: 12 }, (_, index) => ({
  month: index + 1,
  period: "2026-" + String(index + 1).padStart(2, "0"),
  records: index === 9 || index === 10 ? 1 : 0,
  basePay: index === 9 || index === 10 ? 14000 : 0,
  performancePay: index === 10 ? 2000 : 0,
  allowance: 0,
  performanceBonus: 0,
  netPay: index === 9 ? 12400 : index === 10 ? 12800 : 0,
  grossPay: index === 9 || index === 10 ? 16000 : 0,
  incomeTax: 200,
  socialTotal: 500,
  pension: 300,
  medical: 100,
  unemployment: 20,
  housingFund: 80,
}));
const statsPayload = {
  year: 2026, basis: "arrival", records: 2, months: 2,
  netTotal: 25200, grossTotal: 32000, incomeTaxTotal: 400, socialTotal: 1000,
  social: { pension: 600, medical: 200, unemployment: 40, housingFund: 160 },
  deductionTotal: 1400, avgNetPay: 12600, unassignedRecords: 0,
  monthly: monthsFixture,
  yearly: [{ bucket: "2026", count: 2, netTotal: 25200, grossTotal: 32000, netMax: 12800, grossMax: 16000, netAvg: 12600, grossAvg: 16000 }],
  quarterly: [{ bucket: "2026-Q4", count: 2, netTotal: 25200, grossTotal: 32000, netMax: 12800, grossMax: 16000, netAvg: 12600, grossAvg: 16000 }],
  priorYear: 2025,
  priorMonthly: Array.from({ length: 12 }, (_, index) => ({ month: index + 1, records: 0, netPay: 0, grossPay: 0 })),
  distribution: [{ key: "a", label: "5k 以下", count: 0 }, { key: "b", label: "5k–8k", count: 1 }],
  latestMonth: {
    period: "2026-10", records: 1, netPay: 12800,
    breakdown: {
      fields: { basePay: 14000, performancePay: 2000, pension: 300, medical: 100, incomeTax: 200 },
      income: 16000, preTax: 0, social: 500, tax: 200, net: 12800,
    },
  },
  peakMonth: { month: 10 },
  lowestMonth: { month: 9 },
};

function makeStatsApi() {
  const calls = [];
  return {
    calls,
    call: async (action, args) => {
      calls.push({ action, args });
      return { ok: true, result: action === "salary.stats" ? statsPayload : {} };
    },
  };
}

{
  statsStore.reset();
  const api = makeStatsApi();
  const wide = await render(StatsWide, { ...baseProps, title: "工资统计", api }, api);
  assert.ok(classNames(wide).has("wbsal-toolbar"), "统计宽档保留口径工具条");
  assert.ok(classNames(wide).has("wbsal-kpis"), "统计宽档渲染 KPI 网格");

  const mid = await render(StatsMid, { ...baseProps, title: "工资统计", api }, api);
  assert.ok(classNames(mid).has("wbsal-kpis-3"), "统计中档 KPI 三列");

  const compact = await render(StatsCompact, { ...baseProps, title: "工资统计", api }, api);
  assert.ok(classNames(compact).has("wbsal-kpis-2"), "统计紧凑档 KPI 两列");

  const narrow = await render(StatsNarrow, { ...baseProps, title: "工资统计", api }, api);
  const narrowNames = classNames(narrow);
  assert.ok(!narrowNames.has("wbsal-toolbar"), "统计窄档不再用多行工具条");
  assert.ok(narrowNames.has("wbsal-topbar"), "统计窄档顶栏一行");
  assert.ok(narrowNames.has("wbsal-kpis-2"), "统计窄档 KPI 两列");
  assert.ok(/口径/.test(textOf(narrow)), "口径入口常驻，不藏进「⋯」");
  const SS = require(ROOT + "packages/addons/lib/scroll-strip.cjs");
  assert.ok(findAll(narrow, (node) => node.type === SS.ScrollStrip).length >= 3, "六线开关在窄档改成横滑条");
  const titles = findAll(narrow, (node) => node.props && (node.props.title === "收入项" || node.props.title === "扣款项"));
  assert.equal(titles.length, 2, "构成在窄档改成可展开的收入项/扣款项两段");
  assert.equal(byClass(narrow, "wbsal-v2-rank-row").length, 5, "排行单列列出当月 5 个非零项");
  assert.ok(/基本/.test(textOf(narrow)) && /绩效/.test(textOf(narrow)) && /个税/.test(textOf(narrow)), "排行带项目名");

  const callsAfterWide = api.calls.length;
  await render(StatsWide, { ...baseProps, title: "工资统计", api }, api);
  assert.equal(api.calls.length, callsAfterWide, "统计换壳不重发 salary.stats");

  const statsHost = findPanelHost(narrow);
  const statsYear = byClass(narrow, "wbsal-topbar-year")[0];
  assert.ok(statsYear, "统计窄档顶栏有年份入口");
  statsYear.props.onClick();
  const yearPanel = statsHost.props.store.list[statsHost.props.store.list.length - 1];
  assert.equal(yearPanel.kind, "bottom", "统计年份是半屏抽屉");
  statsHost.props.store.closeAll();

  const statsMore = byClass(narrow, "wbsal-topbar-more")[0];
  assert.ok(/口径/.test(textOf(statsMore)), "口径按钮是文字入口");
  statsMore.props.onClick();
  const caliber = statsHost.props.store.list[statsHost.props.store.list.length - 1];
  assert.equal(caliber.kind, "bottom", "统计口径是半屏抽屉");
  const caliberTree = caliber.render({ close() {}, store: statsHost.props.store, panel: caliber });
  assert.ok(/工资归月/.test(textOf(caliberTree)), "口径抽屉有工资归月");
  assert.ok(/趋势金额/.test(textOf(caliberTree)), "口径抽屉有趋势金额");
}
