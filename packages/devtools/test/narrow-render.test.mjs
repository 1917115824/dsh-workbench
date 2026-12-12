/** devtools 窄屏 v2 渲染断言：四个壳真挂载、真渲染，断言看得见的结与状态。
 *
 * 钉住四件事：
 * 1. 窄档首屏是工具清单，点一项就进单工具全屏（清单消失、工具页出现）；
 * 2. 执行中与失败由壳用共享 state-panel 表达（骨架 / 错误条带重试）；
 * 3. 换壳（窄档 → 中宽档）后参数草稿还在，不用重打；
 * 4. 中宽档仍是 rail + 主区，宽档双栏并排、中档上下堆叠。
 */

import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

const ROOT = process.cwd();
const CLIENT = path.join(ROOT, "packages/addons/devtools/client");
const { loadCjs } = await import("../../../../scripts/shared/data-ui-harness.mjs");
const { createReact } = await import("../../../../scripts/shared/react-shim.mjs");

// bcryptjs 在浏览器侧由插件自己打包，测试里给一个能按需失败/变慢的桩。
function bcryptStub(options) {
  const opts = options || {};
  return {
    hashSync(text, cost) {
      if (opts.fail) throw new Error("boom");
      return "h$" + cost + "$" + text;
    },
    compareSync() {
      return true;
    },
  };
}

function depsFor(react, bcrypt) {
  return { react: react, bcryptjs: bcrypt || bcryptStub() };
}

async function settle() {
  for (let i = 0; i < 4; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  await new Promise((resolve) => setTimeout(resolve, 60));
  await new Promise((resolve) => setTimeout(resolve, 0));
}

/** 用同一份 sharedCache 加载两个壳，才能共享 session 模块实例（验换壳续态）。 */
function shell(file, exportName, options) {
  const opts = options || {};
  const rt = opts.rt || createReact();
  const cache = opts.cache || new Map();
  const react = Object.assign({}, rt.React, { useImperativeHandle: function () {} });
  const mod = loadCjs(path.join(CLIENT, file), depsFor(react, opts.bcrypt), opts.globals || {}, cache);
  const Shell = mod[exportName];
  assert.equal(typeof Shell, "function", exportName + " 必须是一个组件");
  const props = Object.assign({ h: react.createElement, React: react, lang: "zh", display: {}, variant: opts.variant }, opts.props);
  let tree = null;
  const paint = async () => {
    tree = rt.mount(Shell, props);
    await settle();
    tree = rt.rerender();
    await settle();
    tree = rt.rerender();
    return tree;
  };
  const step = async () => {
    await settle();
    tree = rt.rerender();
    await settle();
    tree = rt.rerender();
    return tree;
  };
  return { rt, cache, paint, step, get tree() { return tree; } };
}

// ---- 树的读取小工具（只读渲染结果，不碰源码）----
// 垫片里元素同时有 children（已展开）与 props.children（原始），统一以 children 为准。
function kidsOf(node) {
  if (!node || typeof node !== "object") return [];
  const raw = node.children !== undefined ? node.children : node.props && node.props.children;
  return Array.isArray(raw) ? raw.flat(8) : raw === undefined || raw === null ? [] : [raw];
}
function walk(node, visit) {
  if (node === undefined || node === null) return;
  if (typeof node !== "object") return;
  visit(node);
  kidsOf(node).forEach((kid) => walk(kid, visit));
}
function byClass(tree, cls) {
  const out = [];
  walk(tree, (node) => {
    const name = node.props && node.props.className;
    if (typeof name === "string" && name.split(/\s+/).includes(cls)) out.push(node);
  });
  return out;
}
function textOf(node) {
  const out = [];
  walk(node, (child) => {
    kidsOf(child).forEach((kid) => {
      if (typeof kid === "string" || typeof kid === "number") out.push(String(kid));
    });
  });
  return out.join("");
}

function tier(tree) {
  const root = byClass(tree, "wbdt-page")[0];
  assert.ok(root, "壳根 .wbdt-page 必须渲染");
  return root.props["data-wb-tier"];
}

function pickTool(tree, name) {
  const cards = byClass(tree, "wbcard-item");
  const needle = name.toLowerCase();
  const hit = cards.find((card) => textOf(card).toLowerCase().indexOf(needle) >= 0);
  assert.ok(hit, "工具清单里应有 " + name);
  hit.props.onClick({ clientX: 0, clientY: 0 });
  return hit;
}

test("窄档：首屏是工具清单，点一项进单工具全屏", async () => {
  const s = shell("./views/tools/shell-narrow.cjs", "ToolsNarrow");
  const tree = await s.paint();
  assert.equal(tier(tree), "narrow");
  assert.equal(byClass(tree, "wbdt-screen-list").length, 1);
  assert.equal(byClass(tree, "wbdt-screen-tool").length, 0);
  assert.equal(byClass(tree, "wbcard-item").length, 10, "十个工具都应出现在清单里");
  assert.equal(byClass(tree, "wbcard-group").length, 4, "清单按四个用途分组");

  pickTool(tree, "bcrypt");
  const tool = await s.step();
  assert.equal(byClass(tool, "wbdt-screen-tool").length, 1, "点清单后应进工具页");
  assert.equal(byClass(tool, "wbdt-screen-list").length, 0, "工具页里不应再并排画清单");
  assert.equal(byClass(tool, "wbdt-rail").length, 0, "窄档工具页不能残留 rail 双栏");
  assert.ok(byClass(tool, "wbdt-top")[0], "工具页要有顶栏");
  assert.match(textOf(byClass(tool, "wbdt-top")[0]), /bcrypt/i, "顶栏标题应是工具名");
  const scrolls = byClass(tool, "wbdt-tool-scroll");
  assert.equal(scrolls.length, 1, "工具页主体只有输出滚动区一块");
  assert.ok(byClass(tool, "wbdt-enc-grid")[0], "bcrypt 的输入/输出网格应落在输出区里");
  assert.ok(byClass(tool, "wbbar-act").length > 0, "bcrypt 有明确执行时刻，底条要有执行");
});

// 壳内禁止宽度分档：分档只靠 props.variant/display，因此壳与部件源码不得出现宽度 API。
// parts.cjs 里的 getBoundingClientRect 只用于 ⋯ 菜单锚点定位，不属于宽度判断，不在断言之列。
test("四个壳与部件源码无宽度 API（matchMedia/ResizeObserver/innerWidth 等）", async () => {
  const files = [
    "shell-narrow.cjs", "shell-compact.cjs", "shell-mid.cjs", "shell-wide.cjs", "index.cjs", "parts.cjs",
  ].map((name) => path.join(CLIENT, "views/tools", name));
  files.push(path.join(CLIENT, "ui/session.cjs"));
  const fs = await import("node:fs");
  const banned = /matchMedia|ResizeObserver|innerWidth|offsetWidth|clientWidth|scrollWidth/;
  for (const file of files) {
    const source = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(source, banned, path.basename(file) + " 里不应出现宽度 API");
  }
});

test("窄档：执行中与失败都用共享 state-panel 表达", async () => {
  const s = shell("./views/tools/shell-narrow.cjs", "ToolsNarrow", bcryptOption());
  let tree = await s.paint();
  pickTool(tree, "bcrypt");
  tree = await s.step();

  const input = byClass(tree, "wbdt-textarea")[0] || byClass(tree, "wbdt-input")[0];
  assert.ok(input, "bcrypt 要有输入框");
  input.props.onChange({ target: { value: "secret" } });
  tree = await s.step();

  const runBtn = byClass(tree, "wbbar-act").find((node) => /执行|哈希|生成/.test(textOf(node)));
  assert.ok(runBtn, "底条要有可点的执行按钮");
  runBtn.props.onClick({});
  await new Promise((resolve) => setTimeout(resolve, 0));
  const running = s.rt.rerender();
  const busy = byClass(running, "wbstate");
  assert.equal(busy.length, 1, "执行中应出现一条 state-panel");
  assert.ok(
    busy[0].props["data-kind"] === "skeleton" || busy[0].props["aria-busy"] === "true" || /正在/.test(textOf(busy[0])),
    "执行中的 state-panel 应是骨架态",
  );

  const done = await s.step();
  assert.equal(byClass(done, "wbstate").length, 0, "算完后状态条应撤掉");
});

test("窄档：失败态是 error 的 state-panel，带重试", async () => {
  const s = shell("./views/tools/shell-narrow.cjs", "ToolsNarrow", { bcrypt: bcryptStub({ fail: true }) });
  let tree = await s.paint();
  pickTool(tree, "bcrypt");
  tree = await s.step();
  const input = byClass(tree, "wbdt-textarea")[0] || byClass(tree, "wbdt-input")[0];
  input.props.onChange({ target: { value: "secret" } });
  tree = await s.step();
  byClass(tree, "wbbar-act").find((node) => /执行|哈希|生成/.test(textOf(node))).props.onClick({});
  await new Promise((resolve) => setTimeout(resolve, 80));
  const failed = await s.step();
  const panel = byClass(failed, "wbstate")[0];
  assert.ok(panel, "失败后要有 state-panel");
  assert.equal(panel.props["data-kind"], "error");
  assert.equal(panel.props.role, "alert");
  assert.ok(byClass(failed, "wbstate-act").length > 0, "失败态要给重试入口");
});

test("换壳：窄档草稿在 760–899 档的 rail 主区里还在", async () => {
  const cache = new Map();
  const rt = createReact();
  const narrow = shell("./views/tools/shell-narrow.cjs", "ToolsNarrow", { cache, rt });
  let tree = await narrow.paint();
  pickTool(tree, "哈希");
  tree = await narrow.step();
  const input = byClass(tree, "wbdt-textarea")[0];
  assert.ok(input, "哈希工具页应有输入框");
  input.props.onChange({ target: { value: "draft-text" } });
  tree = await narrow.step();

  const mid = shell("./views/tools/shell-mid.cjs", "ToolsMid", { cache, rt, props: { viewParams: {} } });
  const midTree = await mid.paint();
  assert.equal(tier(midTree), "mid");
  assert.equal(byClass(midTree, "wbdt-rail").length, 1, "760–899 档保留 rail");
  assert.equal(byClass(midTree, "wbdt-main").length, 1, "760–899 档是 rail + 主区");
  const midInput = byClass(midTree, "wbdt-textarea")[0];
  assert.ok(midInput, "换壳后应落在同一个工具上");
  assert.equal(midInput.props.value, "draft-text", "换壳后草稿不能丢");
});

test("760–899 与 ≥900：中档上下堆叠，宽档双栏并排", async () => {
  const mid = shell("./views/tools/shell-mid.cjs", "ToolsMid", { props: { viewParams: { unit: "json" } } });
  const midTree = await mid.paint();
  const midPane = byClass(midTree, "wbdt-panes")[0];
  assert.ok(midPane, "json 有输入/结果两栏");
  assert.match(String(midPane.props.className), /is-stacked/, "中档两栏上下堆叠");

  const wide = shell("./views/tools/shell-wide.cjs", "ToolsWide", { props: { viewParams: { unit: "json" } } });
  const wideTree = await wide.paint();
  assert.equal(tier(wideTree), "wide");
  const widePane = byClass(wideTree, "wbdt-panes")[0];
  assert.ok(widePane);
  assert.doesNotMatch(String(widePane.props.className), /is-stacked/, "宽档两栏并排");
  assert.equal(byClass(wideTree, "wbdt-rail").length, 1);
});

function bcryptOption() {
  return { bcrypt: bcryptStub() };
}
