/**
 * 保险箱解锁页 / 初始化页的键盘回归。
 *
 * 覆盖：
 * - 锁定态在主口令框按 Enter 与点「解锁」完全同路：一次 vault.unlock、页面刷新；
 * - 空口令按 Enter 只提示「请输入口令」，不发请求；
 * - 解锁请求在途时连续按 Enter 只发一次（busy 护栏）；
 * - 输入法组合期（isComposing / keyCode 229）与带修饰键的 Enter 都不提交；
 * - 小眼睛是普通 button：点它只切换明文，不提交；初始化分支主口令 Enter 只跳到确认框；
 * - 初始化分支确认框 Enter 等同点「创建保险箱」，两次不一致时不发请求。
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, "..", "..", "..", "..");
const h = require("react").createElement;
const StatusView = require(path.join(root, "packages/addons/vault/client/views/status.cjs"));

/** 极简 hook 宿主：按组件路径隔离槽位，让同一个视图能被反复重绘。 */
function mount(api) {
  const frames = new Map();
  let frame = null;
  let epoch = 0;
  function frameOf(key) {
    let f = frames.get(key);
    if (!f) { f = { slots: [], effects: [], idx: 0 }; frames.set(key, f); }
    f.epoch = epoch;
    return f;
  }
  function depsChanged(slot, deps) {
    if (!slot) return true;
    if (!deps) return !!slot.first;
    if (!slot.deps || slot.deps.length !== deps.length) return true;
    return deps.some((d, k) => d !== slot.deps[k]);
  }
  const FakeReact = {
    useState(init) {
      const f = frame;
      const i = f.idx;
      f.idx += 1;
      if (!(i in f.slots)) f.slots[i] = typeof init === "function" ? init() : init;
      return [f.slots[i], (v) => { f.slots[i] = typeof v === "function" ? v(f.slots[i]) : v; }];
    },
    useRef(init) {
      const f = frame;
      const i = f.idx;
      f.idx += 1;
      if (!(i in f.slots) || !f.slots[i] || typeof f.slots[i] !== "object" || !("current" in f.slots[i])) f.slots[i] = { current: init };
      return f.slots[i];
    },
    useEffect(fn, deps) {
      const f = frame;
      const i = f.idx;
      f.idx += 1;
      if (!depsChanged(f.effects[i], deps)) return;
      if (f.effects[i] && typeof f.effects[i].cleanup === "function") f.effects[i].cleanup();
      f.effects[i] = { deps: deps ? deps.slice() : null, first: false, cleanup: fn() };
    },
    useMemo(fn) { return fn(); },
    useCallback(fn) { return fn; },
    Fragment: "Fragment",
  };
  function expand(node, pathKey) {
    if (!node || typeof node !== "object") return node;
    if (Array.isArray(node)) return node.map((n, i) => expand(n, pathKey + "[" + i + "]"));
    if (typeof node.type === "function") {
      const key = pathKey + "|" + (node.type.displayName || node.type.name || "anon");
      const prev = frame;
      const f = frameOf(key);
      f.idx = 0;
      frame = f;
      let out;
      try { out = node.type(node.props); } finally { frame = prev; }
      return expand(out, key);
    }
    if (!node.props || node.props.children === undefined) return node;
    return { type: node.type, props: Object.assign({}, node.props, { children: expand(node.props.children, pathKey + "/kids") }) };
  }
  function paint() {
    epoch += 1;
    const prev = frame;
    const f = frameOf("root");
    f.idx = 0;
    frame = f;
    let tree;
    try { tree = StatusView({ h, api, lang: "zh", React: FakeReact }); } finally { frame = prev; }
    const out = expand(tree, "root");
    for (const [key, slot] of frames) if (slot.epoch !== epoch) frames.delete(key);
    return out;
  }
  return { paint };
}

function walk(node, out) {
  if (!node || typeof node !== "object") return out;
  if (Array.isArray(node)) { node.forEach((n) => walk(n, out)); return out; }
  if (typeof node.type === "function") return walk(node.type(node.props), out);
  out.push(node);
  if (node.props && node.props.children !== undefined) walk(node.props.children, out);
  return out;
}

function texts(tree) {
  return walk(tree, []).map((n) => {
    const c = n.props && n.props.children;
    return typeof c === "string" ? c : "";
  }).join(" | ");
}

function inputByLabel(tree, label) {
  return walk(tree, []).filter((n) => n.type === "input" && n.props["aria-label"] === label)[0] || null;
}

function buttonByLabel(tree, label) {
  return walk(tree, []).filter((n) => n.type === "button" && n.props["aria-label"] === label)[0] || null;
}

function buttonByText(tree, label) {
  const flat = (c) => {
    if (Array.isArray(c)) return c.map(flat).join("");
    if (c == null || typeof c === "boolean") return "";
    if (typeof c === "object") return flat(c.props ? c.props.children : "");
    return String(c);
  };
  return walk(tree, []).filter((n) => n.type === "button" && flat(n.props.children) === label)[0] || null;
}

async function flush() {
  for (let i = 0; i < 16; i += 1) await Promise.resolve();
}

async function settle(view) {
  view.paint();
  await flush();
  return view.paint();
}

/** 造一个 keydown 事件：默认是普通 Enter，可按需加输入法/修饰键特征。 */
function keyEvent(flags = {}) {
  return Object.assign({ key: "Enter", isComposing: false, keyCode: 13, preventDefault() {}, stopPropagation() {} }, flags);
}

function makeApi(opts = {}) {
  const calls = [];
  const state = { locked: opts.locked !== false, initialized: opts.initialized !== false };
  return {
    calls,
    state,
    call(action, args) {
      calls.push({ action, args });
      if (action === "vault.status") return Promise.resolve({ locked: state.locked, initialized: state.initialized });
      if (action === "vault.unlock") {
        // pendingUnlock 用一个可外部 resolve 的挂起请求，模拟「请求在途」。
        if (opts.pendingUnlock) return new Promise((resolve) => { opts.pendingUnlock.resolve = resolve; });
        state.locked = false;
        return Promise.resolve({ ok: true });
      }
      if (action === "vault.setup") {
        state.initialized = true;
        return Promise.resolve({ ok: true });
      }
      return Promise.resolve({ ok: true });
    },
  };
}

test("锁定态：主口令框回车与点解锁同路，一次 vault.unlock 后刷新", async () => {
  const api = makeApi();
  const view = mount(api);
  let tree = await settle(view);

  const input = inputByLabel(tree, "主口令");
  assert.ok(input, "锁定态要渲染主口令框");
  assert.ok(buttonByText(tree, "解锁"), "解锁按钮仍在，回车与它同路");
  input.props.onChange({ target: { value: "correct horse battery" } });
  tree = view.paint();
  inputByLabel(tree, "主口令").props.onKeyDown(keyEvent());
  await flush();
  await flush();

  const unlocks = api.calls.filter((c) => c.action === "vault.unlock");
  assert.equal(unlocks.length, 1, "回车只发一次解锁请求");
  assert.equal(unlocks[0].args.passphrase, "correct horse battery");
  // refresh() 改 refreshTick，宿主需要再画一次才会重跑取状态的 effect。
  view.paint();
  await flush();
  const statusCalls = api.calls.filter((c) => c.action === "vault.status").length;
  assert.ok(statusCalls >= 2, "解锁成功后要重取状态");
  assert.equal(api.state.locked, false, "解锁成功");
});

test("锁定态：空口令回车只提示，不发请求", async () => {
  const api = makeApi();
  const view = mount(api);
  const tree = await settle(view);
  inputByLabel(tree, "主口令").props.onKeyDown(keyEvent());
  await flush();
  assert.equal(api.calls.filter((c) => c.action === "vault.unlock").length, 0, "空口令不发解锁请求");
  assert.match(texts(view.paint()), /请输入口令/, "要给出空口令提示");
});

test("锁定态：请求在途时连按回车只发一次", async () => {
  const pending = { resolve: null };
  const api = makeApi({ pendingUnlock: pending });
  const view = mount(api);
  let tree = await settle(view);
  inputByLabel(tree, "主口令").props.onChange({ target: { value: "another long passphrase" } });
  tree = view.paint();
  // 真实 React 在 setState 后立即重渲染，按下一次时读到的是 busy=true 的新闭包；
  // 这个宿主只在 paint() 时重渲染，所以这里显式重绘一次再连按。
  inputByLabel(tree, "主口令").props.onKeyDown(keyEvent());
  await flush();
  tree = view.paint();
  inputByLabel(tree, "主口令").props.onKeyDown(keyEvent());
  inputByLabel(tree, "主口令").props.onKeyDown(keyEvent());
  await flush();
  assert.equal(api.calls.filter((c) => c.action === "vault.unlock").length, 1, "busy 期间回车被忽略");
  pending.resolve({ ok: true });
  await flush();
});

test("锁定态：输入法组合期与带修饰键的 Enter 不提交", async () => {
  const api = makeApi();
  const view = mount(api);
  let tree = await settle(view);
  inputByLabel(tree, "主口令").props.onChange({ target: { value: "ime passphrase here" } });
  tree = view.paint();
  const input = inputByLabel(tree, "主口令");
  input.props.onKeyDown(keyEvent({ isComposing: true }));
  input.props.onKeyDown(keyEvent({ keyCode: 229, isComposing: false }));
  input.props.onKeyDown(keyEvent({ metaKey: true }));
  input.props.onKeyDown(keyEvent({ ctrlKey: true }));
  await flush();
  assert.equal(api.calls.filter((c) => c.action === "vault.unlock").length, 0, "这些 Enter 都不算提交");
});

test("锁定态：小眼睛只切换明文，不触发解锁", async () => {
  const api = makeApi();
  const view = mount(api);
  let tree = await settle(view);
  const eye = buttonByLabel(tree, "显示明文");
  assert.ok(eye, "小眼睛要有无障碍名");
  assert.equal(eye.props.type, "button", "小眼睛必须是 type=button，回车只会触发原生点击");
  eye.props.onClick({ preventDefault() {}, stopPropagation() {}, currentTarget: { parentNode: null } });
  tree = view.paint();
  assert.ok(buttonByLabel(tree, "隐藏明文"), "点击后切到明文态");
  assert.equal(inputByLabel(tree, "主口令").props.type, "text", "切换后输入框变文本框");
  assert.equal(api.calls.filter((c) => c.action === "vault.unlock").length, 0, "切换明文不提交");
});

test("初始化页：主口令回车不发请求，确认框回车等同创建", async () => {
  const api = makeApi({ initialized: false, locked: true });
  const view = mount(api);
  let tree = await settle(view);
  assert.match(texts(tree), /创建保险箱/);

  inputByLabel(tree, "主口令").props.onChange({ target: { value: "short" } });
  tree = view.paint();
  inputByLabel(tree, "主口令").props.onKeyDown(keyEvent());
  await flush();
  assert.equal(api.calls.filter((c) => c.action === "vault.setup").length, 0, "第一步 Enter 只跳焦点，不创建");

  inputByLabel(tree, "主口令").props.onChange({ target: { value: "a very long passphrase" } });
  inputByLabel(tree, "确认口令").props.onChange({ target: { value: "a very long passphrase" } });
  tree = view.paint();
  inputByLabel(tree, "确认口令").props.onKeyDown(keyEvent());
  await flush();
  const setups = api.calls.filter((c) => c.action === "vault.setup");
  assert.equal(setups.length, 1, "确认框回车创建保险箱");
  assert.equal(setups[0].args.passphrase, "a very long passphrase");
});

test("初始化页：两次不一致回门不提交", async () => {
  const api = makeApi({ initialized: false, locked: true });
  const view = mount(api);
  let tree = await settle(view);
  inputByLabel(tree, "主口令").props.onChange({ target: { value: "a very long passphrase" } });
  inputByLabel(tree, "确认口令").props.onChange({ target: { value: "another passphrase x" } });
  tree = view.paint();
  inputByLabel(tree, "确认口令").props.onKeyDown(keyEvent());
  await flush();
  assert.equal(api.calls.filter((c) => c.action === "vault.setup").length, 0, "不一致不发请求");
  assert.match(texts(view.paint()), /两次输入不一致/);
});

test("重建弹层：关掉「同时清空」开关就传 keepSecrets=true，并给出保留口径的提示", async () => {
  const api = makeApi({ locked: true });
  const view = mount(api);
  let tree = await settle(view);
  buttonByText(tree, "忘记主口令？").props.onClick();
  tree = view.paint();

  // 开关默认是「同时清空」，提示也写清空。
  const findSwitch = (t) => walk(t, []).filter((n) => n.type === "button" && n.props.role === "switch")[0] || null;
  const toggle = findSwitch(tree);
  assert.ok(toggle, "旧凭据处理必须是可切换的开关，而不是写死的说明");
  assert.equal(toggle.props["aria-checked"], "true");
  assert.match(texts(tree), /重建后旧凭据全部清空/);

  toggle.props.onClick({ preventDefault() {} });
  tree = view.paint();
  const off = findSwitch(tree);
  assert.equal(off.props["aria-checked"], "false");
  assert.match(texts(tree), /旧凭据一行不动/, "关闭清空后要说明旧凭据会保留但暂时读不出");

  inputByLabel(tree, "新主口令").props.onChange({ target: { value: "brand-new-pass-9" } });
  tree = view.paint();
  inputByLabel(tree, "确认新主口令").props.onChange({ target: { value: "brand-new-pass-9" } });
  tree = view.paint();
  inputByLabel(tree, "确认短语").props.onChange({ target: { value: "重置保险箱" } });
  tree = view.paint();
  buttonByText(tree, "重建保险箱").props.onClick();
  await flush();
  const resetCall = api.calls.filter((c) => c.action === "vault.reset");
  assert.equal(resetCall.length, 1);
  assert.equal(resetCall[0].args.keepSecrets, true, "关掉清空开关必须显式要求保留");
});

test("忘记主口令：锁定页入口 → 短语不对按钮不可用 → 填对才提交 vault.reset", async () => {
  const api = makeApi({ locked: true });
  const view = mount(api);
  let tree = await settle(view);
  assert.match(texts(tree), /忘记主口令/);

  // 入口只存在于锁定态：点开前页面上没有任何口令输入框之外的重建字段。
  assert.equal(inputByLabel(tree, "确认短语"), null);
  buttonByText(tree, "忘记主口令？").props.onClick();
  tree = view.paint();
  assert.match(texts(tree), /重建保险箱/);
  assert.match(texts(tree), /没有导出、没有恢复码/);
  assert.ok(inputByLabel(tree, "确认短语"), "点开入口后才出现确认短语输入框");
  assert.ok(inputByLabel(tree, "新主口令") && inputByLabel(tree, "确认新主口令"), "两个新口令框都要有");

  // 三个输入框都填对之前按钮一直是禁用态。
  let go = buttonByText(tree, "重建保险箱");
  assert.equal(go.props.disabled, true);

  inputByLabel(tree, "新主口令").props.onChange({ target: { value: "brand-new-pass-1" } });
  tree = view.paint();
  inputByLabel(tree, "确认新主口令").props.onChange({ target: { value: "brand-new-pass-1" } });
  tree = view.paint();
  inputByLabel(tree, "确认短语").props.onChange({ target: { value: "重置" } });
  tree = view.paint();
  go = buttonByText(tree, "重建保险箱");
  assert.equal(go.props.disabled, true, "短语不对时不能提交");

  inputByLabel(tree, "确认短语").props.onChange({ target: { value: "重置保险箱" } });
  tree = view.paint();
  go = buttonByText(tree, "重建保险箱");
  assert.equal(go.props.disabled, false);

  go.props.onClick();
  await flush();
  tree = view.paint();
  const resetCall = api.calls.filter((c) => c.action === "vault.reset");
  assert.equal(resetCall.length, 1);
  assert.equal(resetCall[0].args.confirm, "重置保险箱");
  assert.equal(resetCall[0].args.passphrase, "brand-new-pass-1");
  assert.equal(resetCall[0].args.keepSecrets, false, "默认勾选清空，显式传 false");
  // 成功后弹层关闭，回到页面（vault.status 会再刷一次）。
  assert.equal(inputByLabel(tree, "确认短语"), null);
});
