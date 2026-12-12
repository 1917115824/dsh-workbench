/**
 * 凭据集组页的布局与过滤回归（2026-12-06 用户三条反馈）。
 *
 * 覆盖：
 * - 左栏顶部有「按名称过滤凭据集组」输入框，输入即过滤、空结果给空态、清空恢复全量；
 * - 过滤后分页条按过滤结果收敛（结果不足一页时不渲染分页条）；
 * - 右栏不再重复展示「挂载凭据集」胶囊行，只保留按凭据集分段的明细表。
 *
 * 用 scripts/shared/react-shim.mjs 真跑视图函数，断言渲染出来的文字与节点，不断言源码字串。
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
import { createReact } from "../../../../scripts/shared/react-shim.mjs";

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, "..", "..", "..", "..");
const C = require(path.join(root, "packages/addons/lib/client-common.cjs"))("wbv");
const GroupsView = require(path.join(root, "packages/addons/vault/client/views/groups.cjs"));

const GROUPS = [
  { id: "g-qq", name: "QQ", description: "腾讯账号", secretCount: 8 },
  { id: "g-gitee", name: "gitee", description: "", secretCount: 4 },
  { id: "g-deepseek", name: "deepseek", description: "", secretCount: 2 },
];

const SETS = [
  { id: "s-qq303", name: "QQ-303", groupIds: ["g-qq"], secretCount: 4 },
  { id: "s-qq319", name: "QQ-319", groupIds: ["g-qq"], secretCount: 4 },
];

/** 假 api：只回本页用到的 action，其余一律空对象。 */
function makeApi(groups, sets) {
  return {
    call(action) {
      if (action === "vault.status") return Promise.resolve({ locked: false, initialized: true });
      if (action === "vault.groupList") return Promise.resolve({ items: groups });
      if (action === "vault.setList") return Promise.resolve({ items: sets });
      if (action === "vault.setGet") return Promise.resolve({ secrets: [] });
      if (action === "vault.subjectsOf") return Promise.resolve({ items: [] });
      return Promise.resolve({});
    },
  };
}

/** 挂载视图并等异步状态落定：rerender + 让出事件循环，直到没有新的 setState。 */
async function mount(api) {
  const rt = createReact();
  // 这几条测的是右栏（宽档两栏布局），不传 variant 即宿主默认宽档；窄档形态由 ui.test.mjs 覆盖。
  rt.mount(GroupsView, {
    h: rt.React.createElement,
    api,
    lang: "zh",
    React: rt.React,
  });
  for (let i = 0; i < 10; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    rt.rerender();
  }
  return rt;
}

/** 展开后的元素树拍平成节点数组（shim 的每个元素都带 children）。 */
function nodesOf(node, out = []) {
  if (Array.isArray(node)) {
    node.forEach((child) => nodesOf(child, out));
    return out;
  }
  if (!node || typeof node !== "object") return out;
  out.push(node);
  if (node.children !== undefined) nodesOf(node.children, out);
  return out;
}

function textOf(tree) {
  const parts = [];
  (function walk(node) {
    if (Array.isArray(node)) return node.forEach(walk);
    if (typeof node === "string" || typeof node === "number") return parts.push(String(node));
    if (!node || typeof node !== "object") return undefined;
    if (node.children !== undefined) return walk(node.children);
    if (node.props && node.props.children !== undefined) return walk(node.props.children);
    return undefined;
  })(tree);
  return parts.join(" ");
}

function find(node, predicate) {
  return nodesOf(node).filter(predicate);
}

function searchInput(tree) {
  return find(tree, (n) => n.type === "input" && n.props && n.props["aria-label"] === "按名称过滤凭据集组")[0];
}

function setQuery(rt, value) {
  const input = searchInput(rt.tree);
  assert.ok(input, "左栏要有按名称过滤的输入框");
  input.props.onChange({ target: { value } });
}

test("过滤口径：只按名称匹配，忽略大小写与首尾空格，不匹配描述", () => {
  const rows = [
    { name: "QQ" },
    { name: "gitee" },
    { name: "腾讯 QQ 邮箱", description: "qq" },
  ];
  assert.deepEqual(GroupsView.filterGroups(rows, " qq ").map((r) => r.name), ["QQ", "腾讯 QQ 邮箱"]);
  assert.equal(GroupsView.filterGroups(rows, "").length, 3);
  assert.equal(GroupsView.filterGroups(rows, "  ").length, 3);
  assert.equal(GroupsView.filterGroups(rows, "核心").length, 0, "描述里有 qq 不算命中");
  assert.equal(GroupsView.filterGroups(undefined, "x").length, 0, "列表未加载时不能抛");
});

test("凭据集组页：默认铺全量，右栏不再重复展示挂载凭据集胶囊", async () => {
  const rt = await mount(makeApi(GROUPS, SETS));
  const text = textOf(rt.tree);

  GROUPS.forEach((group) => assert.match(text, new RegExp(group.name)));
  assert.match(text, /3 个凭据集组/, "未过滤时页头只显示总数");
  assert.match(text, /左侧选一个凭据集组/, "默认右栏是空态提示");

  assert.doesNotMatch(text, /挂载凭据集/, "重复的胶囊区标题要删掉");
  assert.equal(find(rt.tree, (n) => n.props && n.props.className === "wbv-chips").length, 0, "右栏不再有胶囊行");

  assert.ok(searchInput(rt.tree), "左栏顶部要有过滤输入框");
  assert.equal(find(rt.tree, (n) => n.props && n.props.className === "wbv-list").length, 1, "左栏保持 .wbv-list 容器");
  assert.equal(find(rt.tree, (n) => n.props && n.props.className === "wbv-list-body").length, 1, "左栏列表独立滚动区");
});

test("凭据集组页：输入「qq」只剩匹配项、计数变成匹配/总数、清空后恢复", async () => {
  const rt = await mount(makeApi(GROUPS, SETS));

  setQuery(rt, "qq");
  rt.rerender();
  let text = textOf(rt.tree);
  assert.match(text, /QQ/, "命中的组要留下");
  assert.doesNotMatch(text, /gitee/, "没命中的组不能渲染");
  assert.match(text, /1 \/ 3 个凭据集组/, "过滤时页头显示匹配数与总数");

  setQuery(rt, "  ");
  rt.rerender();
  text = textOf(rt.tree);
  assert.match(text, /gitee/, "只有空格等于没过滤");
  assert.match(text, /3 个凭据集组/);

  setQuery(rt, "zzz");
  rt.rerender();
  text = textOf(rt.tree);
  assert.match(text, /没有匹配的凭据集组/);
  assert.match(text, /清空过滤/, "空结果要给清空入口");
  assert.equal(find(rt.tree, (n) => n.props && n.props.className === "wbp-pager").length, 0, "没有结果时不出分页条");
});

test("凭据集组页：过滤后分页条按结果收敛，超出一页才出现", async () => {
  const many = Array.from({ length: 25 }, (_, i) => ({
    id: "g-" + i,
    name: "组 " + String(i + 1).padStart(2, "0"),
    description: "",
    secretCount: 1,
  }));
  const rt = await mount(makeApi(many, []));

  let pagers = find(rt.tree, (n) => n.props && n.props.className === "wbp-pager");
  assert.equal(pagers.length, 1, "25 个组超过一页，要出分页条");
  assert.match(textOf(rt.tree), /1–20 \/ 25/);

  setQuery(rt, "组 1");
  rt.rerender();
  assert.equal(find(rt.tree, (n) => n.props && n.props.className === "wbp-pager").length, 0, "结果不足一页就没有分页条");
  assert.match(textOf(rt.tree), /10 \/ 25 个凭据集组/);
});
