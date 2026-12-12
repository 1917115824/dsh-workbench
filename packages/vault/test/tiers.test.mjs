/**
 * 四档形态回归（窄屏 v2）：一个尺寸段一个独立壳，断言只看真渲染出来的 DOM 事实。
 *
 * 覆盖四件事：
 * 1) 每档骨架不同（表格 / 三栏 / 两栏 / 单列三屏），换档不是「同一版面换宽度」；
 * 2) 锁定态是独立整屏锁页，不继承列表壳与页头；
 * 3) 详情里的密码默认遮蔽，点按才取明文（且仍走 vault.secretReveal + 共享面板栈）；
 * 4) 同一个 api 句柄连续挂多档只发一次列表请求——状态在壳之上。
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createContext, runInContext } from "node:vm";
import { createReact } from "../../../../scripts/shared/data-ui-harness.mjs";

const root = process.cwd();
const CLIENT = resolve(root, "packages/addons/vault/client");
const VIEWS = resolve(CLIENT, "views");

/** 一个视图的多档壳跑在同一份沙箱里：共享 store / state 模块级状态，等价于宿主的一份 bundle。 */
function loadShared(entries, deps, globals = {}) {
  const sandbox = createContext(Object.assign({
    console, Promise, Set, Map, WeakMap, JSON, Object, Array, String, Number, Boolean,
    Error, RegExp, Date, Math, Symbol, parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent,
    setTimeout, clearTimeout, setInterval, clearInterval,
  }, globals));
  const cache = new Map();
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    const mod = { exports: {} };
    cache.set(file, mod);
    const stubRequire = (name) => {
      if (Object.prototype.hasOwnProperty.call(deps, name)) return deps[name];
      if (name.startsWith(".")) return load(resolve(dirname(file), name));
      if (name.startsWith("lucide-react/")) return { default: function Icon() { return null; } };
      throw new Error("Unexpected runtime dependency: " + name);
    };
    runInContext("(function (module, exports, require) {" + readFileSync(file, "utf8") + "\n})", sandbox)(
      mod,
      mod.exports,
      stubRequire,
    );
    return mod.exports;
  }
  return entries.map(load);
}

const SHELLS = {
  secrets: {
    wide: resolve(VIEWS, "secrets.cjs"),
    mid: resolve(VIEWS, "secrets/mid.cjs"),
    compact: resolve(VIEWS, "secrets/compact.cjs"),
    narrow: resolve(VIEWS, "secrets/narrow.cjs"),
  },
  sets: {
    wide: resolve(VIEWS, "sets.cjs"),
    mid: resolve(VIEWS, "sets/mid.cjs"),
    compact: resolve(VIEWS, "sets/compact.cjs"),
    narrow: resolve(VIEWS, "sets/narrow.cjs"),
  },
  groups: {
    wide: resolve(VIEWS, "groups.cjs"),
    mid: resolve(VIEWS, "groups/mid.cjs"),
    narrow: resolve(VIEWS, "groups/narrow.cjs"),
  },
  status: {
    wide: resolve(VIEWS, "status.cjs"),
    compact: resolve(VIEWS, "status/compact.cjs"),
    narrow: resolve(VIEWS, "status/narrow.cjs"),
  },
};

function text(node) {
  if (Array.isArray(node)) return node.map(text).join("");
  if (node === null || node === undefined || typeof node !== "object") return String(node ?? "");
  if (typeof node.type === "function") return "";
  return text(node.children);
}

function classes(node, out = []) {
  if (Array.isArray(node)) { node.forEach((n) => classes(n, out)); return out; }
  if (node === null || node === undefined || typeof node !== "object") return out;
  if (typeof node.type === "function") return out;
  if (typeof node.props?.className === "string") out.push(...node.props.className.split(/\s+/).filter(Boolean));
  return classes(node.children, out);
}

function nodes(node, out = []) {
  if (Array.isArray(node)) { node.forEach((n) => nodes(n, out)); return out; }
  if (node === null || node === undefined || typeof node !== "object") return out;
  if (typeof node.type === "function") return out;
  if (node.props) out.push(node);
  return nodes(node.children, out);
}

const labelOf = (props) => props?.["aria-label"] || props?.title || "";
const hasLabel = (tree, label) => nodes(tree).some((n) => labelOf(n.props).includes(label));
const findByLabel = (tree, label) => nodes(tree).find((n) => labelOf(n.props).includes(label) && typeof n.props.onClick === "function");
const findByClass = (tree, cls) => nodes(tree).find((n) => String(n.props.className || "").split(/\s+/).includes(cls) && typeof n.props.onClick === "function");

/** 桩 api：一份句柄可以连续喂给多档壳，用来证明换档不重发列表请求。 */
function stubApi(opts = {}) {
  const rows = [
    { id: "s1", name: "p1", kind: "password", updatedAt: Date.now(), lastUsedAt: Date.now(), meta: '{"note":"note-1","username":"alice"}' },
    { id: "s2", name: "p2", kind: "token", updatedAt: Date.now(), lastUsedAt: 0, meta: "{}" },
  ];
  const items = [
    { id: "set-1", name: "集合一", description: "描述一", secretCount: 2, groupCount: 1, groupIds: ["grp-1"] },
    { id: "set-2", name: "集合二", description: "描述二", secretCount: 0, groupCount: 0, groupIds: [] },
    // 组一再加一条：让「多条组折叠 / 单条组不折叠」两条分支都能被真渲染覆盖。
    { id: "set-3", name: "集合三", description: "", secretCount: 1, groupCount: 1, groupIds: ["grp-1"] },
  ];
  const groups = [
    { id: "grp-1", name: "组一", description: "组描述一", setIds: ["set-1"], secretCount: 2 },
    { id: "grp-2", name: "组二", description: "", setIds: [], secretCount: 0 },
  ];
  const calls = [];
  const api = {
    calls,
    call(name) {
      calls.push(name);
      if (name === "vault.status") {
        return Promise.resolve({
          locked: Boolean(opts.locked),
          initialized: true,
          secretCount: rows.length,
          groupCount: groups.length,
          legacy: null,
        });
      }
      if (name === "vault.secretList") return Promise.resolve({ items: rows });
      if (name === "vault.setList") return Promise.resolve({ items });
      if (name === "vault.groupList") return Promise.resolve({ items: groups });
      if (name === "vault.setGet") return Promise.resolve({ id: "set-1", name: "集合一", secrets: rows.slice(0, 1), groups: [] });
      if (name === "vault.secretReveal") return Promise.resolve({ secret: "hunter2" });
      if (name === "vault.groupSubjects") return Promise.resolve({ items: [] });
      return Promise.resolve({});
    },
  };
  return api;
}

const tick = () => new Promise((r) => setTimeout(r, 10));

async function mount(rt, View, tier, api) {
  const props = { api, lang: "zh", h: rt.React.createElement, React: rt.React, variant: tier };
  let tree = rt.mount(View, props);
  for (let i = 0; i < 8; i += 1) {
    if (api.calls.length === 0) break;
    await tick();
    tree = rt.mount(View, props);
  }
  return tree;
}

/** 同一视图的多档壳装进同一个沙箱：store 与 state 模块级状态共享。 */
function loadShells(shellMap) {
  const rt = createReact();
  const names = Object.keys(shellMap);
  const mods = loadShared(names.map((n) => shellMap[n]), { react: rt.React });
  const Views = {};
  names.forEach((n, i) => { Views[n] = mods[i]; });
  return { rt, Views };
}

/** 模拟一次点击并等状态回填（迷你 React 不自动重渲染，需要重新 mount 才看得到新树）。 */
async function click(rt, View, props, node, rounds = 6) {
  node.props.onClick({ preventDefault() {}, stopPropagation() {} });
  let tree = rt.mount(View, props);
  for (let i = 0; i < rounds; i += 1) { await tick(); tree = rt.mount(View, props); }
  return tree;
}

test("凭据页：宽档表格 / 中档三栏 / 两栏档 / 窄档单列，四档结构真不同", async () => {
  const api = stubApi();
  const k = loadShells(SHELLS.secrets);

  const wide = await mount(k.rt, k.Views.wide, "wide", api);
  assert.ok(classes(wide).includes("wbv-table"), "宽档用表格");
  assert.match(text(wide), /最近使用/, "宽档保留最近使用列");

  const mid = await mount(k.rt, k.Views.mid, "mid", api);
  assert.equal(classes(mid).includes("wbv-table"), false, "中档不再渲染表格");
  assert.ok(classes(mid).includes("wbv-panes-3"), "中档是三栏");
  assert.ok(classes(mid).includes("wbv-rail"), "中档左栏是凭据集导航");
  assert.ok(classes(mid).includes("wbv-sec-list"), "中档中栏是凭据列表");

  const compact = await mount(k.rt, k.Views.compact, "compact", api);
  assert.ok(classes(compact).includes("wbv-panes"), "两栏档是两栏");
  assert.equal(classes(compact).includes("wbv-panes-3"), false, "两栏档没有第三栏");
  assert.equal(classes(compact).includes("wbv-rail"), false, "两栏档没有左导航");

  const narrow = await mount(k.rt, k.Views.narrow, "narrow", api);
  assert.equal(classes(narrow).includes("wbv-panes"), false, "窄档没有并排平面");
  assert.ok(classes(narrow).includes("wbv-sec-list"), "窄档一屏只有列表");
  assert.equal(api.calls.filter((n) => n === "vault.secretList").length, 1, "换档不重发列表请求");
});

test("凭据页窄档：点行换详情屏，密码默认遮蔽、点按才现", async () => {
  const api = stubApi();
  const k = loadShells(SHELLS.secrets);
  const props = { api, lang: "zh", h: k.rt.React.createElement, React: k.rt.React, variant: "narrow" };
  let tree = await mount(k.rt, k.Views.narrow, "narrow", api);

  const row = findByClass(tree, "wbv-sec");
  assert.ok(row, "窄档列表行可点");
  tree = await click(k.rt, k.Views.narrow, props, row);
  assert.ok(classes(tree).includes("wbv-screen-head"), "详情是整屏 push，带返回键");
  assert.ok(classes(tree).includes("wbv-pass"), "详情里有密码字段");
  assert.doesNotMatch(text(tree), /hunter2/, "详情默认不铺明文");
  assert.match(text(tree), /防截屏|截屏/, "详情顶部常驻防截屏提示");

  const pass = findByClass(tree, "wbv-pass-btn");
  assert.ok(pass, "密码区可点开");
  assert.equal(api.calls.filter((n) => n === "vault.secretReveal").length, 0, "未点按前不取明文");
  tree = await click(k.rt, k.Views.narrow, props, pass);
  assert.equal(api.calls.filter((n) => n === "vault.secretReveal").length, 1, "点按才走 vault.secretReveal");
  assert.match(text(tree), /hunter2/, "明文出现在共享面板里");
  assert.match(text(tree), /清空剪贴板/, "安全边界（清空剪贴板）未削弱");
});

test("凭据页窄档：新增走整屏分步表单，第二步能开生成密码面板", async () => {
  const api = stubApi();
  const k = loadShells(SHELLS.secrets);
  const props = { api, lang: "zh", h: k.rt.React.createElement, React: k.rt.React, variant: "narrow" };
  let tree = await mount(k.rt, k.Views.narrow, "narrow", api);

  const create = nodes(tree).find((n) => typeof n.props.onClick === "function" && /新增凭据/.test(JSON.stringify(n.props.children ?? "")));
  assert.ok(create, "页头有新增凭据");
  tree = await click(k.rt, k.Views.narrow, props, create);
  assert.ok(classes(tree).includes("wbv-form-screen"), "新增是全屏分步表单");
  assert.ok(classes(tree).some((c) => c.indexOf("wbctl-step") === 0), "分步表单有步骤条");

  const next = nodes(tree).find((n) => typeof n.props.onClick === "function" && /下一步/.test(JSON.stringify(n.props.children ?? "")));
  assert.ok(next, "第一步有下一步");
  tree = await click(k.rt, k.Views.narrow, props, next);

  const gen = nodes(tree).find((n) => typeof n.props.onClick === "function" && /生成密码/.test(JSON.stringify(n.props.children ?? "")));
  assert.ok(gen, "字段步有生成密码入口");
  tree = await click(k.rt, k.Views.narrow, props, gen);
  assert.ok(classes(tree).includes("wbv-gen"), "生成密码走底部面板");
  assert.match(text(tree), /使用这个密码/, "面板里能直接回填");
});

test("锁定态：独立整屏锁页，不继承列表与指标", async () => {
  const api = stubApi({ locked: true });
  const k = loadShells(SHELLS.status);
  const tree = await mount(k.rt, k.Views.narrow, "narrow", api);
  assert.ok(classes(tree).includes("wbv-lock-screen"), "锁定态是独立整屏锁页");
  assert.ok(classes(tree).includes("wbv-lock-shape"), "锁形占位在最上层");
  assert.equal(classes(tree).includes("wbv-stats"), false, "锁定态不铺指标");
  assert.equal(classes(tree).includes("wbv-head"), false, "锁定态不继承页头");

  const secretsApi = stubApi({ locked: true });
  const s = loadShells(SHELLS.secrets);
  const locked = await mount(s.rt, s.Views.narrow, "narrow", secretsApi);
  assert.ok(classes(locked).includes("wbv-lock-screen"), "凭据页锁定态同样用整屏锁页");
  assert.equal(classes(locked).includes("wbv-sec-list"), false, "锁定时不铺列表");
});

test("凭据集页四档：宽档两栏 / 三栏 / 两栏 / 按组折叠", async () => {
  const api = stubApi();
  const k = loadShells(SHELLS.sets);

  const wide = await mount(k.rt, k.Views.wide, "wide", api);
  assert.ok(classes(wide).includes("wbv-split"), "宽档左右分栏");

  const mid = await mount(k.rt, k.Views.mid, "mid", api);
  assert.ok(classes(mid).includes("wbv-panes-3"), "中档三栏");
  assert.ok(classes(mid).includes("wbv-rail"), "中档左栏按凭据集组筛选");

  const compact = await mount(k.rt, k.Views.compact, "compact", api);
  assert.ok(classes(compact).includes("wbv-panes"), "两栏档两栏");
  assert.equal(classes(compact).includes("wbv-rail"), false, "两栏档没有左导航");

  const narrow = await mount(k.rt, k.Views.narrow, "narrow", api);
  assert.ok(classes(narrow).includes("wb-disc"), "窄档按组折叠分区");
  assert.match(text(narrow), /组一/, "折叠分区标题是组名");
  const folds = nodes(narrow).filter((n) => String(n.props.className || "").includes("wbv-set-section"));
  assert.equal(folds.length, 1, "只有含多条凭据集的组才出折叠头");
  assert.equal(folds[0].props.open, false, "分区默认收起，进页先看组清单");
  assert.match(text(narrow), /集合一、集合三/, "收起头带组内前两个名称");
  assert.ok(classes(narrow).includes("wbv-sec-single"), "组里只有一条时不渲染折叠头");
  assert.equal(api.calls.filter((n) => n === "vault.setList").length, 1, "换档不重发列表请求");
});

test("凭据集组页三档：宽档两栏 / 两栏就地 / 窄档 push 详情", async () => {
  const api = stubApi();
  const k = loadShells(SHELLS.groups);

  const wide = await mount(k.rt, k.Views.wide, "wide", api);
  assert.ok(classes(wide).includes("wbv-split"), "宽档左右分栏");
  const mid = await mount(k.rt, k.Views.mid, "mid", api);
  assert.ok(classes(mid).includes("wbv-panes"), "中档两栏就地看详情");
  assert.ok(classes(mid).includes("wbv-item"), "中档条目一行一个组");

  const narrow = await mount(k.rt, k.Views.narrow, "narrow", api);
  assert.equal(classes(narrow).includes("wbv-panes"), false, "窄档不并排");
  const row = findByClass(narrow, "wbv-card-btn") || findByClass(narrow, "wbv-card-row");
  assert.ok(row, "窄档组行可点");
  const props = { api, lang: "zh", h: k.rt.React.createElement, React: k.rt.React, variant: "narrow" };
  const detail = await click(k.rt, k.Views.narrow, props, row);
  assert.ok(classes(detail).includes("wbv-screen-head"), "窄档详情是整屏 push");
  assert.equal(api.calls.filter((n) => n === "vault.groupList").length, 1, "换档不重发列表请求");

  // 宽档右栏就是详情：点行只换右栏，绝不能再叠一层同内容的整屏抽屉（曾经两条路径都弹）。
  // 用独立沙箱：store 是模块级的，在同一个 k 里点行会把选中态带给上面的窄档。
  const k2 = loadShells(SHELLS.groups);
  const api2 = stubApi();
  const wide2 = await mount(k2.rt, k2.Views.wide, "wide", api2);
  const rows = nodes(wide2).filter((n) => String(n.props.className || "").split(/\s+/).includes("wbv-item") && typeof n.props.onClick === "function");
  assert.ok(rows.length > 0, "宽档左栏一行一个组");
  const wideProps = { api: api2, lang: "zh", h: k2.rt.React.createElement, React: k2.rt.React, variant: "wide" };
  const afterPick = await click(k2.rt, k2.Views.wide, wideProps, rows[0]);
  assert.equal(classes(afterPick).includes("wbpanel"), false, "宽档点行不压面板栈");
  assert.equal(classes(afterPick).includes("wbv-mask"), false, "宽档点行没有遮罩");
  assert.equal(classes(afterPick).includes("wbv-split"), true, "宽档仍是两栏就地");
});

test("状态页三档：宽档四张横排 / 中档两列 / 窄档两列 + 折叠指纹", async () => {
  const api = stubApi();
  const k = loadShells(SHELLS.status);

  const wide = await mount(k.rt, k.Views.wide, "wide", api);
  assert.ok(classes(wide).includes("wbv-stats"), "宽档有指标卡");
  assert.equal(classes(wide).includes("wbv-stats-half"), false, "宽档指标四张横排");
  assert.match(text(wide), /明文只在本机解锁后可见/, "宽档页头有说明行");

  const compact = await mount(k.rt, k.Views.compact, "compact", api);
  assert.ok(classes(compact).includes("wbv-stats-half"), "中档指标两列两行");

  const narrow = await mount(k.rt, k.Views.narrow, "narrow", api);
  assert.ok(classes(narrow).includes("wbv-stats-half"), "窄档指标固定 2×2");
  assert.ok(classes(narrow).includes("wb-disc"), "窄档指纹说明折叠");
  assert.equal(text(narrow).includes("明文只在本机解锁后可见"), false, "窄档页头不留说明行");
});
