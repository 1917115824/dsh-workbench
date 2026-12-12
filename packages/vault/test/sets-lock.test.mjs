/**
 * 集合页的锁定态与凭据选择回归。
 *
 * 覆盖：
 * - 锁定态整页让位：不渲染集合/凭据/分组信息，也不发列表与详情请求，只留锁定提示卡；
 * - 解锁后正常渲染集合列表、凭据名与操作入口；
 * - 详情页只读：外围不再有「加入凭据」选择器与每行「移出」，增删只在编辑面板；
 * - 弹窗第二步直接把搜索框与勾选清单铺在表单里（不用触发器浮层，避免被弹窗裁切）；
 * - 集合弹窗只有两步（基本信息 / 关联凭据），新建凭据整步已移除。
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, "..", "..", "..", "..");
const h = require("react").createElement;
const C = require(path.join(root, "packages/addons/lib/client-common.cjs"))("wbv");
// 宿主按 views[].display 的尺寸段裁决挂哪个壳；测试也按同一口径选壳，不在壳内部量宽度。
const SetsShells = {
  wide: require(path.join(root, "packages/addons/vault/client/views/sets.cjs")),
  mid: require(path.join(root, "packages/addons/vault/client/views/sets/mid.cjs")),
  compact: require(path.join(root, "packages/addons/vault/client/views/sets/compact.cjs")),
  narrow: require(path.join(root, "packages/addons/vault/client/views/sets/narrow.cjs")),
};

/** 极简 hook 宿主：按「组件在树里的路径」隔离槽位，让视图能被反复调用重绘。 */
function mountSets(api, variant) {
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
    // 默认按桌面宽档渲染：宽窄两条路径各有自己的断言，避免一个 mount 混着测两档。
    const View = SetsShells[variant] || SetsShells.wide;
    try { tree = View({ h, api, lang: "zh", React: FakeReact, variant: variant }); } finally { frame = prev; }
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

function byClass(tree, cls) {
  return walk(tree, []).filter((n) => typeof n.props?.className === "string" && n.props.className.split(/\s+/).includes(cls));
}

/** 递归拼出按钮里的全部文字（图标是组件节点，跳过即可）。 */
function labelOf(node) {
  const flat = (c) => {
    if (Array.isArray(c)) return c.map(flat).join("");
    if (c == null || typeof c === "boolean") return "";
    if (typeof c === "object") return flat(c.props ? c.props.children : "");
    return String(c);
  };
  return node && node.props ? flat(node.props.children) : "";
}

function buttonByText(tree, label) {
  return walk(tree, []).filter((n) => n.type === "button" && labelOf(n) === label)[0] || null;
}

async function flush() {
  for (let i = 0; i < 12; i += 1) await Promise.resolve();
}

/** 首屏要等两拍：先取到 vault.status，effect 才会按解锁态发三个列表请求。 */
async function settle(view) {
  view.paint();
  await flush();
  view.paint();
  await flush();
  return view.paint();
}

const ITEMS = {
  sets: [
    { id: "set_1", name: "工作邮箱", description: "主号", color: "", groupIds: ["grp_1"], secretCount: 2 },
  ],
  secrets: [
    { id: "sec_1", name: "邮箱密码", kinds: ["password"], updatedAt: 1700000000000 },
    { id: "sec_2", name: "备用手机号", kinds: ["phone"], updatedAt: 1700000000000 },
  ],
  groups: [{ id: "grp_1", name: "公司" }],
};

function makeApi(locked) {
  const calls = [];
  const sets = ITEMS.sets;
  return {
    calls,
    call(action, args) {
      calls.push({ action, args });
      if (action === "vault.status") return Promise.resolve({ locked, initialized: true });
      if (action === "vault.setList") return Promise.resolve({ items: sets });
      if (action === "vault.setGet") {
        return Promise.resolve({ set: sets[0], secrets: [ITEMS.secrets[0]], groupIds: ["grp_1"] });
      }
      if (action === "vault.secretList") return Promise.resolve({ items: ITEMS.secrets });
      if (action === "vault.groupList") return Promise.resolve({ items: ITEMS.groups });
      if (action === "vault.secretReveal") return Promise.resolve({ secret: "p@ss" });
      return Promise.resolve({ ok: true });
    },
  };
}

test("锁定态：整页让位，不渲染集合/凭据信息也不发列表请求", async () => {
  const api = makeApi(true);
  const view = mountSets(api);
  const tree = await settle(view);

  const body = texts(tree);
  assert.match(body, /保险箱已锁定/, "应只给锁定提示卡");
  assert.doesNotMatch(body, /工作邮箱/, "锁定时不得渲染集合名");
  assert.doesNotMatch(body, /邮箱密码/, "锁定时不得渲染凭据名");
  assert.equal(byClass(tree, "wbv-split").length, 0, "锁定时不应渲染列表/详情分栏");
  assert.equal(buttonByText(tree, "新建凭据集"), null, "锁定时不渲染新建入口");
  assert.equal(buttonByText(tree, "刷新"), null, "锁定时不渲染刷新入口");

  const listCalls = api.calls.filter((c) => ["vault.setList", "vault.setGet", "vault.secretList", "vault.groupList"].indexOf(c.action) >= 0);
  assert.deepEqual(listCalls, [], "锁定时不应请求任何列表/详情接口");
});

test("两栏档：列表与详情并排，点行只选中、详情就地出现，不压面板栈", async () => {
  const api = makeApi(false);
  const view = mountSets(api, "compact");
  let tree = await settle(view);

  // 主平面：没有左右分栏外的第三块、没有表格、没有早开的面板
  assert.equal(byClass(tree, "wbv-split").length, 0, "两栏档不用宽档的 wbv-split");
  assert.equal(byClass(tree, "wbv-table-wrap").length, 0, "两栏档不得把表格压成窄条");
  assert.equal(byClass(tree, "wbv-panes").length, 1, "两栏档是列表 + 详情");
  assert.equal(byClass(tree, "wbv-card-btn").length, 1, "一条凭据集一行");
  assert.equal(byClass(tree, "wbpanel").length, 0, "点行之前没有抽屉");

  // 点整行：右边就地换成这条凭据集的详情，动作在详情底部
  byClass(tree, "wbv-card-btn")[0].props.onClick();
  await flush();
  tree = view.paint();
  assert.equal(byClass(tree, "wbpanel").length, 0, "详情是就地展开，不再压面板栈");
  assert.match(texts(tree), /邮箱密码/, "详情里是这一条凭据集的明细");
  assert.ok(buttonByText(tree, "编辑"), "编辑在详情底部");
  assert.ok(buttonByText(tree, "删除凭据集"), "删除在详情底部");
});

test("形态判定：variant=compact 是整行卡片，缺省 variant 走宽档两栏", async () => {
  // 形态由宿主按 views[].display 裁决：视图只认 variant，不量宽度。
  const wide = mountSets(makeApi(false));
  const wideTree = await settle(wide);
  assert.equal(byClass(wideTree, "wbv-split").length, 1, "缺省变体应走宽档：左右两栏");
  assert.equal(byClass(wideTree, "wbv-item").length, 1, "宽档列表仍是左栏条目");
  assert.equal(byClass(wideTree, "wbv-card-btn").length, 0, "宽档不渲染整行卡片");

  const compact = mountSets(makeApi(false), "compact");
  const compactTree = await settle(compact);
  assert.equal(byClass(compactTree, "wbv-split").length, 0, "compact 不渲染两栏");
  assert.equal(byClass(compactTree, "wbv-item").length, 0, "compact 不渲染宽档左栏条目");
  assert.equal(byClass(compactTree, "wbv-card-btn").length, 1, "compact 列表是一行一个的整行卡片");
});

test("解锁态：详情页只读，加入/移出只在编辑面板里做", async () => {
  const api = makeApi(false);
  const view = mountSets(api);
  let tree = await settle(view);

  byClass(tree, "wbv-item")[0].props.onClick();
  await flush();
  tree = view.paint();

  // 详情页只有展示：没有选择器、没有加入按钮、每行也没有移出
  assert.equal(byClass(tree, "wbck").length, 0, "详情页不再有凭据清单");
  assert.doesNotMatch(texts(tree), /加入凭据|加入 1/, "外围不再有加入入口");
  assert.equal(buttonByText(tree, "移出"), null, "每行不再有移出按钮");
  // 详情改成一条凭据一行（抽屉式），不再铺「名称/类型/备注/更新时间/操作」五列表格。
  assert.ok(byClass(tree, "wbv-card-row").length >= 1, "详情要有凭据行");
  assert.ok(buttonByText(tree, "查看明文"), "每行只留一个只读入口：查看明文");
  assert.doesNotMatch(texts(tree), /更新时间.*操作/, "不再有表格列头");
  assert.match(texts(tree), /邮箱密码/, "集合内凭据仍要展示");

  // 增删都走编辑面板：取消已挂的、勾一条新的，保存后一个 setUpdate + 一个 setDetachSecret
  buttonByText(tree, "编辑").props.onClick();
  tree = view.paint();
  buttonByText(tree, "下一步").props.onClick();
  tree = view.paint();
  assert.equal(byClass(tree, "wbck").length, 1, "面板第二步直接铺出共享勾选清单");
  assert.match(texts(tree), /邮箱密码/, "已挂凭据在清单里回显");

  const opts = byClass(tree, "wbck-opt");
  assert.equal(opts.length, 2, "两条凭据都可勾选");
  // 取消已挂的 sec_1、勾上 sec_2
  walk(opts[0], []).filter((n) => n.type === "input")[0].props.onChange({});
  tree = view.paint();
  walk(byClass(tree, "wbck-opt")[1], []).filter((n) => n.type === "input")[0].props.onChange({});
  tree = view.paint();
  buttonByText(tree, "保存").props.onClick();
  await flush();

  const update = api.calls.filter((c) => c.action === "vault.setUpdate").pop();
  assert.ok(update, "保存应调用 vault.setUpdate");
  assert.equal(update.args.id, "set_1");
  assert.deepEqual(update.args.secrets, [{ id: "sec_2", note: "" }], "新勾选的凭据随集合保存（备注默认空串）");
  const detached = api.calls.filter((c) => c.action === "vault.setDetachSecret");
  assert.deepEqual(detached.map((c) => c.args.secretId), ["sec_1"], "取消勾选的凭据在保存后摘除");

  // 反向断言挡住回流：外围写入口与其配套状态、辅助函数都不许再出现
  const src = setsSrc();
  assert.doesNotMatch(src, /"加入凭据"/, "外围「加入凭据」标题不许回流");
  assert.doesNotMatch(src, /"移出"/, "移出按钮不许回流");
  assert.doesNotMatch(src, /attachPicked|pickS/, "外围「待加入」状态与按钮不许回流");
  assert.doesNotMatch(src, /function detach\(|onClick: function \(\) \{ detach/, "详情页不再直接调摘除");
  assert.match(src, /点右上角「编辑」/, "空态要引导用户去编辑面板");
});

/** 整棵 sets 视图树（壳 + 子模块）的源码，用于挡「已删除的入口回流」。 */
function setsSrc() {
  const dir = path.join(root, "packages/addons/vault/client/views");
  const files = [path.join(dir, "sets.cjs")].concat(
    fs.readdirSync(path.join(dir, "sets")).filter((f) => f.endsWith(".cjs")).map((f) => path.join(dir, "sets", f)),
  );
  return files.map((f) => fs.readFileSync(f, "utf8")).join("\n");
}

function inputByPlaceholder(tree, ph) {
  return walk(tree, []).filter((n) => n.type === "input" && n.props?.placeholder === ph)[0] || null;
}

/** 走完第 1 步（填集合名）并进入第 2 步；返回当前渲染树。 */
function toStep2(view, name) {
  buttonByText(view.paint(), "新建凭据集").props.onClick();
  let tree = view.paint();
  inputByPlaceholder(tree, "如 acc_1 / 工作邮箱").props.onChange({ target: { value: name || "工作集合" } });
  tree = view.paint();
  buttonByText(tree, "下一步").props.onClick();
  return view.paint();
}

test("解锁态：详情页每行小眼睛看明文，弹层与凭据页同一份", async () => {
  const api = makeApi(false);
  const view = mountSets(api);
  let tree = await settle(view);

  byClass(tree, "wbv-item")[0].props.onClick();
  await flush();
  tree = view.paint();

  const eye = buttonByText(tree, "查看明文");
  assert.ok(eye, "每行应该有「查看明文」按钮");
  assert.equal(eye.props["aria-label"] || "", "查看明文", "图标按钮要有可读名称");
  assert.doesNotMatch(texts(tree), /p@ss/, "列表里内联不出现明文");

  eye.props.onClick();
  await flush();
  tree = view.paint();

  const revealCall = api.calls.filter((c) => c.action === "vault.secretReveal").pop();
  assert.deepEqual(revealCall.args, { id: "sec_1" }, "按凭据 id 取明文");
  assert.match(texts(tree), /凭据明文 · 邮箱密码/, "弹层标题带凭据名");
  assert.match(texts(tree), /p@ss/, "弹层里显示明文");
  assert.match(texts(tree), /复制/, "弹层可复制");
  assert.match(texts(tree), /明文不会写入日志/, "弹层给出提醒");

  buttonByText(tree, "关闭").props.onClick();
  tree = view.paint();
  assert.doesNotMatch(texts(tree), /p@ss/, "关闭后明文从树里消失");
});

test("解锁态：会话超时被锁时，点小眼睛拉起主口令并重试一次", async () => {
  const api = makeApi(false);
  let locked = true;
  api.call = function (action, args) {
    api.calls.push({ action, args });
    if (action === "vault.status") return Promise.resolve({ locked: false, initialized: true });
    if (action === "vault.setList") return Promise.resolve({ items: ITEMS.sets });
    if (action === "vault.setGet") return Promise.resolve({ set: ITEMS.sets[0], secrets: [ITEMS.secrets[0]], groupIds: [] });
    if (action === "vault.secretList") return Promise.resolve({ items: ITEMS.secrets });
    if (action === "vault.groupList") return Promise.resolve({ items: [] });
    if (action === "vault.secretReveal") {
      return locked ? Promise.reject(new Error("保险箱已锁定")) : Promise.resolve({ secret: "p@ss" });
    }
    if (action === "vault.unlock") {
      locked = false;
      return Promise.resolve({ ok: true });
    }
    return Promise.resolve({ ok: true });
  };
  const view = mountSets(api);
  let tree = await settle(view);
  byClass(tree, "wbv-item")[0].props.onClick();
  await flush();
  tree = view.paint();

  buttonByText(tree, "查看明文").props.onClick();
  await flush();
  tree = view.paint();
  assert.match(texts(tree), /自动继续查看/, "锁定错误要就地提示并弹解锁框");

  const passInput = walk(tree, []).filter((n) => n.type === "input")[0];
  passInput.props.onChange({ target: { value: "hunter2" } });
  tree = view.paint();
  buttonByText(tree, "确认").props.onClick();
  await flush();
  tree = view.paint();

  assert.match(texts(tree), /凭据明文 · 邮箱密码/, "解锁后自动重试并弹出明文");
  assert.match(texts(tree), /p@ss/);
  assert.equal(api.calls.filter((c) => c.action === "vault.secretReveal").length, 2, "只重试一次");
});

test("解锁态：集合弹窗分两步，第二步直接把搜索框与勾选清单铺出来", async () => {
  const api = makeApi(false);
  const view = mountSets(api);
  await settle(view);

  buttonByText(view.paint(), "新建凭据集").props.onClick();
  const step1 = view.paint();
  const labels = texts(step1);
  assert.match(labels, /基本信息/, "第一步是基本信息");
  assert.match(labels, /关联凭据/, "步骤条列出第二步");
  assert.doesNotMatch(labels, /新凭据名称|新凭据需要/, "集合弹窗不再兼任新建凭据入口");
  assert.match(labels, /1 \/ 2/, "步骤计数按两步算");
  assert.equal(byClass(step1, "wbck").length, 0, "第一步不渲染凭据清单");

  const tree = toStep2(view, "工作集合");
  assert.equal(byClass(tree, "wbck").length, 1, "第二步直接铺出共享勾选清单");
  assert.equal(byClass(tree, "wbck-input").length, 1, "清单自带搜索框，不用再点按钮展开");
  assert.equal(walk(tree, []).filter((n) => n.type === "button" && n.props["aria-haspopup"] === "dialog").length, 0,
    "不再有展开浮层的触发器");
  assert.match(texts(tree), /空凭据集也能保存/, "第二步给出可选提示");
  assert.match(texts(tree), /2 \/ 2/, "末步进度显示 2 / 2");
  assert.ok(buttonByText(tree, "保存"), "末步按钮直接是保存");
  assert.equal(buttonByText(tree, "下一步"), null, "末步不再出现下一步");

  walk(byClass(tree, "wbck-opt")[0], []).filter((n) => n.type === "input")[0].props.onChange({});
  const picked = view.paint();
  assert.match(texts(picked), /邮箱密码/, "清单里始终能看到凭据名");
  assert.match(texts(picked), /已选 1/, "勾选后清单头部显示已选数量");

  // 搜索框直接用：输入关键字后清单就地收窄，不再经过浮层。
  byClass(picked, "wbck-input")[0].props.onChange({ target: { value: "手机" } });
  const filtered = view.paint();
  assert.equal(byClass(filtered, "wbck-opt").length, 1, "搜索后只剩一条匹配");
  assert.match(texts(filtered), /备用手机号/, "匹配项留下");
  assert.doesNotMatch(texts(byClass(filtered, "wbck")[0]), /邮箱密码/, "不匹配项被过滤掉");
});

test("解锁态：空名拦在第一步；弹窗只剩两步，新建凭据整步不存在", async () => {
  const api = makeApi(false);
  const view = mountSets(api);
  await settle(view);

  buttonByText(view.paint(), "新建凭据集").props.onClick();
  buttonByText(view.paint(), "下一步").props.onClick();
  let tree = view.paint();
  assert.match(texts(tree), /凭据集名不能为空/, "空名就地提示");
  assert.equal(byClass(tree, "wbck").length, 0, "校验失败停在第 1 步");

  tree = toStep2(view, "工作集合");
  const flat = walk(tree, []);
  assert.equal(byClass(tree, "wbv-kindgrid").length, 0, "类型网格随第三步一起移除");
  assert.equal(flat.filter((n) => n.props?.["aria-label"] === "新凭据类型").length, 0, "没有新凭据类型组");
  assert.equal(flat.filter((n) => n.type === "input" && n.props.type === "password").length, 0, "弹窗里没有明文输入");
  assert.equal(flat.filter((n) => n.type === "button" && labelOf(n) === "加入待建清单").length, 0, "没有加入待建清单入口");
  assert.doesNotMatch(texts(tree), /新凭据名称|新凭据需要|加入待建清单/, "弹窗里找不到新建凭据相关文案");

  // 重开不残留：取消后再新建，仍从第一步开始，第二步只有凭据选择。
  buttonByText(tree, "取消").props.onClick();
  buttonByText(view.paint(), "新建凭据集").props.onClick();
  assert.match(texts(view.paint()), /基本信息/, "重开回到第一步");
  const again = toStep2(view, "二次打开");
  assert.equal(byClass(again, "wbck").length, 1, "第二步仍然直接铺出共享勾选清单");
  assert.equal(walk(again, []).filter((n) => n.type === "input" && n.props.type === "password").length, 0, "重开后也没有明文入口");
});

test("解锁态：只挂已有凭据保存，提交 { id } 形式且空集合不带 secrets", async () => {
  const api = makeApi(false);
  const view = mountSets(api);
  await settle(view);

  // 不选凭据直接保存：能存空集合，body 里不带 secrets。
  let tree = toStep2(view, "空集合");
  buttonByText(tree, "保存").props.onClick();
  await flush();
  const empty = api.calls.filter((c) => c.action === "vault.setCreate").pop();
  assert.ok(empty, "空集合也能保存");
  assert.equal("secrets" in empty.args, false, "没有挂凭据时不传 secrets 字段");

  // 勾一条已有凭据再保存：只提交 { id }，不再拼内联明文对象。
  tree = toStep2(view, "工作集合");
  walk(byClass(tree, "wbck-opt")[0], []).filter((n) => n.type === "input")[0].props.onChange({});
  tree = view.paint();
  buttonByText(tree, "保存").props.onClick();
  await flush();
  const saved = api.calls.filter((c) => c.action === "vault.setCreate").pop();
  assert.deepEqual(saved.args.secrets, [{ id: "sec_1", note: "" }], "只提交已有凭据的 id 与关联备注");
  assert.doesNotMatch(JSON.stringify(saved.args.secrets), /secret|name|kinds/, "不残留内联新建字段");
});
