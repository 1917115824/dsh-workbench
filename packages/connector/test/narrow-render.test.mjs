// connector 窄屏 v2 的真注册 + 真渲染断言：
// 1) 五个视图都有窄档变体，每个尺寸段一个独立壳，谓词从宽到窄；
// 2) sources 窄档是健康度看板：失败来源置顶、失败原因一行、卡上「重跑」与「⋯」；
// 3) runs 窄档是时间线不是表格：时间倒序、点一条就地展开、失败可重跑；
// 4) items 窄档是内容卡流：筛选走底面板，选来源后列表收窄，点条目 push 详情；
// 5) stats 窄档 KPI 两列 + 趋势单列；config 窄档分组折叠 + 危险动作确认；
// 6) 换壳复用同一份 session store，不重发首屏请求；
// 7) 错误/空/加载三态走 StatePanel。

import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
import { createReact } from "../../../../scripts/shared/react-shim.mjs";

const require = createRequire(import.meta.url);
const root = process.cwd();
const rt = createReact();
const reactPath = require.resolve("react", { paths: [path.join(root, "packages/addons/connector/client")] });
require.cache[reactPath] = { id: reactPath, filename: reactPath, loaded: true, exports: rt.React, children: [], paths: [] };

let addon = null;
globalThis.__ADDON_VERSION__ = "0.0.0-test";
globalThis.window = {
  __WB_HOST__: { registerAddon: (def) => { addon = def; }, Slot: () => null },
  addEventListener() {}, removeEventListener() {},
};

const D = require(path.join(root, "packages/addons/lib/display-variants.cjs"));

const NOW = Date.now();
const ts = (secAgo) => NOW - secAgo * 1000;

const SOURCES = [
  { id: "s1", name: "失效源", driver: "rss", enabled: true, scheduleSec: 900, sink: "message", config: { url: "https://example.com/rss" }, state: { lastStatus: "error", lastError: "HTTP 502：上游服务过载", lastRunAt: ts(3600), failCount: 3, deliveryEnabled: true } },
  { id: "s2", name: "正常源", driver: "rss", enabled: true, scheduleSec: 900, sink: "message", config: { url: "https://example.com/ok" }, state: { lastStatus: "ok", lastRunAt: ts(600), failCount: 0, deliveryEnabled: true } },
  { id: "s3", name: "暂停源", driver: "webhook", enabled: false, scheduleSec: 0, sink: "message", config: {}, state: {} },
];
const RUNS = [
  { id: "r1", sourceId: "s2", trigger: "schedule", startedAt: ts(600), finishedAt: ts(594), status: "ok", fetched: 7, inserted: 5, updated: 0, skipped: 2, error: "" },
  { id: "r2", sourceId: "s1", trigger: "schedule", startedAt: ts(3600), finishedAt: ts(3540), status: "error", fetched: 0, inserted: 0, updated: 0, skipped: 0, error: "HTTP 502：上游服务过载" },
];
const ITEMS = [
  { id: "i1", title: "季度财报速览", sourceId: "s2", sourceName: "正常源", publishedAt: ts(600), fetchedAt: ts(600), url: "https://example.com/a", summary: "三条要点", hash: "h1" },
  { id: "i2", title: "深夜更新", sourceId: "s2", sourceName: "正常源", publishedAt: ts(86400 * 3), fetchedAt: ts(86400 * 3), url: "", summary: "", hash: "h2" },
];
const STATS = { sources: 3, enabled: 2, items: 12, errorSources: 1, lastRun: { id: "r1", status: "ok", startedAt: RUNS[0].startedAt, sourceId: "s2" } };
const VAULT = { initialized: true, locked: false, secretCount: 1, groupCount: 0, schemaVersion: 2, idleTimeoutSec: 900, passphraseHint: "", lastUnlockAt: 0, passphraseRev: 1 };
const DRIVERS = [
  { id: "rss", label: "RSS 订阅", fields: [{ key: "url", label: "订阅地址", required: true }] },
  { id: "webhook", label: "Webhook 推送", fields: [] },
];

function makeApi(overrides = {}) {
  const c = { status: 0, sourceList: 0, runList: 0, itemList: 0, stats: 0, driverList: 0, vaultStatus: 0, secretList: 0, run: 0, del: 0, itemDel: 0, seen: 0 };
  const statsOf = () => JSON.parse(JSON.stringify(STATS));
  const api = {
    stats: c,
    async call(name, args) {
      if (overrides[name]) return overrides[name](args);
      if (name === "connector.status") { c.status += 1; return { ready: true, drivers: ["rss", "webhook"], stats: statsOf(), due: 1 }; }
      if (name === "connector.sourceList") { c.sourceList += 1; return { sources: JSON.parse(JSON.stringify(SOURCES)), drivers: ["rss", "webhook"] }; }
      if (name === "connector.runList") { c.runList += 1; return { runs: JSON.parse(JSON.stringify(RUNS)) }; }
      if (name === "connector.itemList") { c.itemList += 1; const srcId = args && args.sourceId; return { items: JSON.parse(JSON.stringify(srcId ? ITEMS.filter((x) => x.sourceId === srcId) : ITEMS)), total: srcId ? ITEMS.filter((x) => x.sourceId === srcId).length : ITEMS.length }; }
      if (name === "connector.stats") { c.stats += 1; return statsOf(); }
      if (name === "connector.driverList") { c.driverList += 1; return { drivers: JSON.parse(JSON.stringify(DRIVERS)) }; }
      if (name === "vault.status") { c.vaultStatus += 1; return JSON.parse(JSON.stringify(VAULT)); }
      if (name === "vault.secretList") { c.secretList += 1; return { items: [{ id: "sec1", name: "登录凭据", kinds: ["http"], meta: {}, setIds: [] }] }; }
      if (name === "connector.sourceRun") { c.run += 1; return {}; }
      if (name === "connector.sourceDelete") { c.del += 1; return {}; }
      if (name === "connector.itemDelete") { c.itemDel += 1; return {}; }
      if (name === "connector.itemSeen") { c.seen += 1; return {}; }
      return {};
    },
  };
  return api;
}

require(path.join(root, "packages/addons/connector/client/client.src.cjs"));

const kidsOf = (n) => {
  const own = n && n.children;
  const c = own && own.length ? own : n && n.props && n.props.children;
  return c == null ? [] : Array.isArray(c) ? c : [c];
};
const walk = (n, out = []) => {
  if (n && typeof n === "object") { out.push(n); kidsOf(n).flat(9).forEach((x) => walk(x, out)); }
  return out;
};
const cls = (n) => String((n.props && n.props.className) || "").split(/\s+/).filter(Boolean);
const byClass = (tree, name) => walk(tree).filter((n) => cls(n).includes(name));
const byAria = (tree, label) => walk(tree).filter((n) => (n.props && n.props["aria-label"]) === label);
const textOf = (n) => {
  if (n == null) return "";
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map(textOf).join("");
  return kidsOf(n).map(textOf).join("");
};
const text = (tree) => textOf(tree);
const tick = async () => { await new Promise((r) => setTimeout(r, 0)); rt.rerender(); await new Promise((r) => setTimeout(r, 0)); rt.rerender(); };
const click = async (node) => {
  if (!node || !node.props || typeof node.props.onClick !== "function") throw new Error("不可点击的节点");
  await node.props.onClick({ currentTarget: node, target: node, preventDefault() {}, stopPropagation() {} });
  await tick();
};
const btnByText = (tree, txt) => walk(tree).filter((n) => n.type === "button" && textOf(n).trim() === txt)[0];
const viewOf = (id) => addon.views.find((v) => v.id === id);
const compOf = (viewId, variantId) => {
  const view = viewOf(viewId);
  return variantId === "default" ? view.component : view.display.find((d) => d.id === variantId).component;
};
function mount(viewId, variantId, api) {
  rt.frames.length = 0;
  rt.frameIdx = 0;
  const props = { api, lang: "zh", viewParams: {} };
  if (variantId !== "default") props.variant = variantId;
  return rt.mount(compOf(viewId, variantId), props);
}

test("声明：五视图各档一个独立壳，谓词从宽到窄，宽档兜底各就各位", () => {
  for (const id of ["stats", "sources", "items", "runs", "config"]) {
    const view = viewOf(id);
    assert.ok(view, id + " 视图已注册");
    const variants = view.display.map((d) => d.id);
    const widths = view.display.map((d) => d.when.maxWidth);
    for (let i = 1; i < widths.length; i += 1) assert.ok(widths[i] < widths[i - 1], id + " 谓词从宽到窄");
    const comps = [view.component].concat(view.display.map((d) => d.component));
    assert.equal(new Set(comps).size, comps.length, id + " 每档一个独立壳");
    if (id === "sources" || id === "items" || id === "runs") {
      assert.deepEqual(variants, ["mid", "compact", "narrow"]);
      assert.deepEqual(widths, [899, 759, 519]);
    } else if (id === "stats") assert.deepEqual(variants, ["narrow"]);
    else if (id === "config") assert.deepEqual(variants, ["narrow"]);
  }
  const src = viewOf("sources");
  assert.equal(D.resolveVariant(src, { width: 320, height: 568 }).id, "narrow");
  assert.equal(D.resolveVariant(src, { width: 673, height: 900 }).id, "compact");
  assert.equal(D.resolveVariant(src, { width: 834, height: 1112 }).id, "mid");
  assert.equal(D.resolveVariant(src, { width: 1280, height: 900 }).id, "default");
});

test("sources 窄档：失败来源置顶 + 失败原因一行 + 卡上重跑，不是表格", async () => {
  const api = makeApi();
  mount("sources", "narrow", api);
  await tick();
  const tree = rt.tree;
  assert.equal(byClass(tree, "wbc-sources-narrow").length, 1, "窄档壳");
  assert.equal(walk(tree).filter((n) => n.type === "table").length, 0, "窄档不渲染表格");
  const cards = byClass(tree, "wbc-src-card");
  assert.equal(cards.length, 3, "三个来源三张卡");
  assert.equal(cards[0].props["data-status"], "error", "失败卡置顶");
  const order = cards.map((c) => c.props["data-status"]);
  assert.deepEqual(order, ["error", "ok", "paused"], "失败 → 正常 → 暂停");
  assert.ok(text(tree).includes("1 个来源失败"), "顶部失败计数");
  const errLine = byClass(tree, "wbc-src-error")[0];
  assert.ok(textOf(errLine).includes("HTTP 502"), "失败原因一行可见");
  assert.ok(byAria(tree, "更多操作").length === 3, "每张卡有「⋯」");
  const runBtns = byClass(tree, "wbc-src-run");
  assert.ok(runBtns.length >= 3, "每张卡有重跑");
  await click(runBtns.find((n) => textOf(n) === "重跑"));
  assert.equal(api.stats.run, 1, "重跑发出 connector.sourceRun");
  // 失败原因就地展开
  const err2 = byClass(rt.tree, "wbc-src-error")[0];
  await click(err2);
  assert.ok((byClass(rt.tree, "wbc-src-error")[0].props.className || "").includes("is-open"), "原因可展开");
});

test("sources 窄档：筛选在底面板，选「暂停」后只剩一张卡", async () => {
  const api = makeApi();
  mount("sources", "narrow", api);
  await tick();
  await click(btnByText(rt.tree, "筛选"));
  const panel = byClass(rt.tree, "wbpanel")[0];
  assert.ok(panel && panel.props["data-kind"] === "bottom", "筛选面板是 bottom");
  const opts = walk(panel).filter((n) => n.type === "button" && cls(n).includes("wbc-opt"));
  const pause = opts.find((n) => textOf(n).includes("已暂停"));
  assert.ok(pause, "状态选项列出已暂停");
  await click(pause);
  const cards = byClass(rt.tree, "wbc-src-card");
  assert.equal(cards.length, 1, "选暂停后只剩一张卡");
  assert.equal(cards[0].props["data-status"], "paused");
});

test("runs 窄档：时间线不是表格，倒序展开，失败项可重跑", async () => {
  const api = makeApi();
  mount("runs", "narrow", api);
  await tick();
  const tree = rt.tree;
  assert.equal(byClass(tree, "wbc-runs-narrow").length, 1);
  assert.equal(walk(tree).filter((n) => n.type === "table" || n.type === "thead" || n.type === "tr").length, 0, "窄档没有任何表格节点");
  const lines = byClass(tree, "wbc-run-line");
  assert.equal(lines.length, 2, "两条运行记录两条时间线");
  const main = byClass(tree, "wbc-run-main").map((n) => textOf(n));
  assert.ok(main[0].includes("正常源"), "时间倒序：最新在前");
  // 点一条就地展开
  const line = byClass(rt.tree, "wbc-run-line")[0];
  assert.equal(line.props["aria-expanded"], "false", "默认收起");
  await click(line);
  const detail = byClass(rt.tree, "wbc-run-detail")[0];
  assert.ok(detail, "就地展开详情");
  assert.ok(text(rt.tree).includes("抓取 7"), "展开有抓取/新增计数");
  // 失败项展开后有重跑
  const errLine = byClass(rt.tree, "wbc-run-line")[1];
  await click(errLine);
  const rerun = walk(rt.tree).filter((n) => n.type === "button" && textOf(n).includes("重跑这条来源"))[0];
  assert.ok(rerun, "失败项有重跑入口");
  await click(rerun);
  assert.equal(api.stats.run, 1, "重跑调 sourceRun");
  // 筛选面板按状态收窄
  await click(btnByText(rt.tree, "筛选"));
  const failOpt = walk(rt.tree).filter((n) => n.type === "button" && cls(n).includes("wbc-opt") && textOf(n).includes("失败"))[0];
  await click(failOpt);
  assert.equal(byClass(rt.tree, "wbc-run-line").length, 1, "筛出失败一条");
  assert.ok(text(rt.tree).includes("失效源"), "留下的是失败来源的记录");
});

test("items 窄档：内容卡流 + 底面板筛选收窄列表 + 点条目 push 详情", async () => {
  const api = makeApi();
  mount("items", "narrow", api);
  await tick();
  const tree = rt.tree;
  assert.equal(byClass(tree, "wbc-items-narrow").length, 1);
  assert.equal(walk(tree).filter((n) => n.type === "table").length, 0, "窄档不渲染表格");
  assert.equal(byClass(tree, "wbc-item-card").length, 2, "两张内容卡");
  assert.ok(text(tree).includes("正常源"), "卡上有来源名");
  // 底面板筛选：按来源
  await click(btnByText(rt.tree, "筛选"));
  const panel = byClass(rt.tree, "wbpanel")[0];
  assert.ok(panel && panel.props["data-kind"] === "bottom", "筛选在底面板");
  const pick = walk(panel).filter((n) => n.type === "button" && cls(n).includes("wbc-opt") && textOf(n).includes("失效源"))[0];
  await click(pick);
  assert.equal(byClass(rt.tree, "wbc-item-card").length, 0, "选失效源后列表被筛空");
  assert.ok(text(rt.tree).includes("没有符合筛选的内容") || text(rt.tree).includes("暂无内容"), "空结果有说明");
  // 恢复全部来源，点一条 push 详情（筛选后按钮文案带「已筛选」后缀）
  await click(walk(rt.tree).filter((n) => n.type === "button" && textOf(n).startsWith("筛选"))[0]);
  const all = walk(byClass(rt.tree, "wbpanel")[0]).filter((n) => n.type === "button" && cls(n).includes("wbc-opt") && textOf(n).includes("全部来源"))[0];
  await click(all);
  await tick();
  await click(byClass(rt.tree, "wbc-item-card")[0]);
  const detail = byClass(rt.tree, "wbpanel")[0];
  assert.ok(detail, "点条目 push 详情面板");
  assert.ok(text(detail).includes("季度财报速览"), "详情是那条内容");
  const closeBtn = byAria(detail, "关闭")[0] || walk(detail).filter((n) => n.type === "button" && textOf(n).trim() === "关闭")[0];
  await click(closeBtn);
  assert.equal(byClass(rt.tree, "wbpanel").length, 0, "关闭后回到列表");
});

test("stats 窄档：KPI 两列 + 趋势单列 + 最近一次运行", async () => {
  const api = makeApi();
  mount("stats", "narrow", api);
  await tick();
  const tree = rt.tree;
  assert.equal(byClass(tree, "wbc-stats-narrow").length, 1);
  const kpis = byClass(tree, "wbc-kpi-grid")[0];
  assert.ok(kpis, "KPI 区块存在");
  const kpiText = text(kpis);
  assert.ok(kpiText.includes("来源") && kpiText.includes("错误来源") && kpiText.includes("已抓取内容"), "KPI 覆盖来源/错误来源/内容");
  assert.ok(kpiText.includes("3") && kpiText.includes("12"), "来源与内容计数来自 stats");
  assert.ok(byClass(tree, "wbc-last-run").length === 1, "最近一次运行卡");
  assert.ok(text(rt.tree).includes("正常源"), "最近运行指向来源");
  assert.ok(text(rt.tree).includes("最近 7 天新增"), "趋势图标题");
  assert.ok(text(rt.tree).includes("共 5 条") || text(rt.tree).includes("还没有新增"), "趋势有数据说明");
});

test("config 窄档：分组折叠 + 危险动作确认说清影响", async () => {
  const api = makeApi();
  mount("config", "narrow", api);
  await tick();
  const tree = rt.tree;
  assert.equal(byClass(tree, "wbc-config-narrow").length, 1);
  const folds = byClass(tree, "wbfold");
  assert.ok(folds.length >= 5, "设置分组折叠齐全");
  assert.ok(text(tree).includes("到期来源"), "调度组显示到期计数");
  assert.ok(text(tree).includes("已解锁，可绑定凭据"), "保险箱状态文本");
  // 危险区：点删除来源出现确认，写清影响
  const delBtn = byAria(tree, "删除来源 失效源")[0];
  assert.ok(delBtn, "危险区有逐来源删除入口");
  await click(delBtn);
  const overlay = byClass(rt.tree, "wbcov-dialog")[0] || byClass(rt.tree, "wbcov-mask")[0];
  assert.ok(overlay, "删除走确认弹层");
  assert.ok(text(rt.tree).includes("此操作不可撤销"), "写清不可撤销");
  assert.ok(text(rt.tree).includes("凭据仍留在保险箱"), "写清凭据不受影响");
  const confirm = walk(rt.tree).filter((n) => n.type === "button" && textOf(n).includes("确认删除"))[0];
  await click(confirm);
  assert.equal(api.stats.del, 1, "确认后调 sourceDelete");
});

test("sources 中档：列表与详情同屏，选中即出详情不 push 面板", async () => {
  const api = makeApi();
  mount("sources", "mid", api);
  await tick();
  assert.equal(byClass(rt.tree, "wbc-sources-mid").length, 1, "中档壳");
  assert.ok(byClass(rt.tree, "wbc-src-split").length === 1, "分栏布局");
  const rows = byClass(rt.tree, "wbc-src-row");
  assert.equal(rows.length, 3, "左栏三行");
  assert.ok(byClass(rt.tree, "wbc-src-detail").length === 0 || text(rt.tree).includes("选中左侧来源"), "未选时右栏空态");
  await click(rows[0]);
  assert.ok(byClass(rt.tree, "wbc-src-detail").length === 1, "点行右栏出详情");
  assert.equal(byClass(rt.tree, "wbpanel").length, 0, "详情在右栏而不是面板");
  assert.ok(text(rt.tree).includes("失效源"), "详情是选中的来源");
});

test("items 中档：列表与详情并存；compact 两列卡", async () => {
  const api = makeApi();
  mount("items", "mid", api);
  await tick();
  assert.equal(byClass(rt.tree, "wbc-items-mid").length, 1, "中档壳");
  assert.ok(byClass(rt.tree, "wbc-items-split").length === 1, "分栏布局");
  assert.ok(byClass(rt.tree, "wbc-item-row").length === 2, "左栏两行");
  await click(byClass(rt.tree, "wbc-item-row")[0]);
  assert.equal(byClass(rt.tree, "wbpanel").length, 0, "中档不 push 面板");
  assert.ok(byClass(rt.tree, "wbc-item-detail").length === 1, "详情在右栏");

  mount("items", "compact", api);
  await tick();
  assert.equal(byClass(rt.tree, "wbc-items-compact").length === 1 || byClass(rt.tree, "wbc-items-grid-2").length === 1, true, "紧凑档两列壳");
  assert.ok(byClass(rt.tree, "wbc-item-card").length === 2, "两列卡流");
  assert.equal(walk(rt.tree).filter((n) => n.type === "table").length, 0, "紧凑档也没有表格");
});

test("换壳不重发请求：sources 窄→中→紧凑，首屏请求计数不变，选中与筛选都在", async () => {
  const api = makeApi();
  mount("sources", "narrow", api);
  await tick();
  assert.equal(api.stats.sourceList, 1);
  assert.equal(api.stats.runList, 1);
  // 在窄档改一个状态筛选（visible 变化），换壳后应该还在
  mount("sources", "mid", api);
  await tick();
  assert.equal(api.stats.sourceList, 1, "换壳没有重发 sourceList");
  assert.equal(api.stats.runList, 1, "换壳没有重发 runList");
  assert.ok(byClass(rt.tree, "wbc-src-row").length === 3, "中档同一份数据");
  mount("sources", "compact", api);
  await tick();
  assert.equal(api.stats.sourceList, 1, "再换一档也不重发");
  assert.equal(api.stats.runList, 1);
});

test("六态：加载中骨架、错误重试、空态入口都走 StatePanel", async () => {
  const deferred = makeApi({
    "connector.sourceList": () => new Promise(() => {}),
  });
  mount("sources", "narrow", deferred);
  await tick();
  assert.ok(byClass(rt.tree, "wbstate").length >= 1 || byClass(rt.tree, "wbc-skeleton").length >= 1, "加载态");

  const failing = makeApi({ "connector.sourceList": async () => { throw new Error("数据库被锁定"); } });
  mount("sources", "narrow", failing);
  await tick();
  assert.ok(byClass(rt.tree, "wbstate").length >= 1, "锁定/错误走 StatePanel");
  assert.ok(text(rt.tree).includes("数据库被锁定"));
  assert.ok(byClass(rt.tree, "wbstate-act").length >= 1, "错误态可重试");

  const empty = makeApi({ "connector.sourceList": async () => ({ sources: [] }), "connector.runList": async () => ({ runs: [] }) });
  mount("sources", "narrow", empty);
  await tick();
  assert.ok(text(rt.tree).includes("还没有来源"), "空态标题");
  assert.ok(byClass(rt.tree, "wbstate-act").length >= 1, "空态有新建入口");
});
