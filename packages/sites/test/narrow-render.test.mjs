// 站点四档壳与统计四档壳的真渲染自检：每个尺寸段一个独立壳，壳里只读状态、不按宽度改结构。
// 断言的是渲染出来的 DOM（容器、列数、面板层级、折叠清单、请求次数），不对源码做字串/顺序断言；
// 真实像素与手势仍在预览页和真宿主里看。
import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

const root = process.cwd();
const { loadCjs } = await import("../../../../scripts/shared/data-ui-harness.mjs");
const { createReact } = await import("../../../../scripts/shared/react-shim.mjs");

const SITES = [
  {
    id: "s1",
    siteName: "示例站",
    defaultLink: "https://www.example.com/a/b",
    description: "演示用站点",
    createTime: "2026-01-02",
    updateTime: "2026-03-04",
    tags: [{ id: "t1", name: "工具" }, { id: "t2", name: "参考" }, { id: "t3", name: "工作" }, { id: "t4", name: "长期" }],
    siteLinks: [{ link: "https://example.com", description: "首页", isDefault: true }],
    dirs: [{ id: "d1", path: [{ id: "d1", name: "根" }, { id: "d2", name: "子" }] }],
  },
  {
    id: "s2",
    siteName: "第二个站",
    defaultLink: "",
    createTime: "2026-02-02",
    updateTime: "2026-02-02",
    tags: [],
    siteLinks: [],
    dirs: [],
  },
];

const STATS = {
  generatedAt: "2026-03-05T10:00:00+08:00",
  totals: { sites: 2, bindable: 1, tagged: 1, noLink: 1, multiLink: 0, nodes: 2, newSites: 1 },
  rates: { tagCoverage: 0.5, bindableRatio: 0.5, linkCoverage: 1 },
  breakdowns: { links: [{ key: "1", label: "1 条", count: 1 }], freshness: [{ bucket: "30d", count: 1 }] },
  rankings: { topNodes: [{ id: "d1", name: "根", subtree: 1 }], topTags: [{ id: "t1", name: "工具", count: 1 }] },
  trend: [{ bucket: "2026-03", sites: 1, nodes: 1 }],
  lists: {
    stale: [{ id: "s1", name: "示例站", ageDays: 120, updatedAt: "2025-11-01" }],
    duplicates: [{ url: "https://example.com", sites: [{ name: "示例站" }] }],
    orphanSites: [{ id: "s2", name: "第二个站" }],
    emptyNodes: [{ id: "d2", name: "子", depth: 2 }],
  },
  warnings: [],
};

// 桩：记录每次请求，列表与统计各返回一份固定数据；目录树两层，够验下钻与面包屑回跳。
function mkApi() {
  const calls = [];
  const api = {
    calls,
    subscribe() { return function () {}; },
    call(name, args) {
      calls.push({ name, args });
      if (name === "sites.list") return Promise.resolve({ ok: true, result: { records: SITES, total: 2 } });
      // capabilities 返回空：标签域未挂载时不应该渲染标签筛选控件（也避开 search-picker 的动画定时器）。
      if (name === "sites.capabilities") return Promise.resolve({ ok: true, result: null });
      if (name === "sites.statsReport") return Promise.resolve({ ok: true, result: STATS });
      // 共享壳经 kit.withConfig 取宿主配置中心快照：给一份空声明，壳才会从「载入中」进到真列表。
      if (name === "wb.configCenterGet") return Promise.resolve({ ok: true, result: { values: {}, declared: {}, overrides: {}, schemes: [], activeSchemeId: null } });
      if (name === "siteNodes.children") {
        if (String(args && args.id) === "0") {
          return Promise.resolve({ ok: true, result: [{ id: "d1", name: "根", parentId: "0", hasChildren: true }] });
        }
        if (String(args && args.id) === "d1") {
          return Promise.resolve({ ok: true, result: [{ id: "d2", name: "子", parentId: "d1" }] });
        }
        return Promise.resolve({ ok: true, result: [] });
      }
      if (name === "siteNodes.path") return Promise.resolve({ ok: true, result: [{ id: "d1", name: "根" }] });
      return Promise.resolve({ ok: true, result: null });
    },
  };
  return api;
}

// 渲染环境：迷你 React 垫片就地展开函数组件，断言到的是真渲染出来的结构。
async function mount(api, moduleFile, exportName) {
  const rt = createReact();
  const mod = loadCjs(path.join(root, "packages/addons/sites/client", moduleFile), { react: rt.React });
  const Shell = mod[exportName];
  const props = { h: rt.React.createElement, React: rt.React, api, lang: "zh", cfg: {} };
  const paint = async () => {
    let tree = rt.mount(Shell, props);
    for (let round = 0; round < 4; round += 1) {
      await new Promise((r) => setTimeout(r, 0));
      tree = rt.rerender();
    }
    return tree;
  };
  const refresh = async () => {
    await new Promise((r) => setTimeout(r, 0));
    return rt.rerender();
  };
  return { paint, refresh };
}

// 垫片不摊平数组 children（真 React 会），所以这里把嵌套数组一并拍平再遍历。
const flat = (list) => (Array.isArray(list) ? list.reduce((acc, x) => acc.concat(flat(x)), []) : [list]);
const kidsOf = (n) => flat(Array.isArray(n?.children) ? n.children : n?.props?.children != null ? [n.props.children] : []);
const walk = (n, out = []) => {
  if (Array.isArray(n)) { n.forEach((c) => walk(c, out)); return out; }
  if (typeof n === "object" && n) { out.push(n); kidsOf(n).forEach((c) => walk(c, out)); }
  return out;
};
const byClass = (tree, cls) => walk(tree).filter((n) => String(n.props?.className || "").split(/\s+/).includes(cls));
const textOf = (n) => (typeof n === "string" || typeof n === "number" ? String(n) : kidsOf(n).map(textOf).join(""));
const tierOf = (tree) => byClass(tree, "wbs-root")[0].props["data-wb-tier"];
const panelOf = (tree) => {
  const layers = byClass(tree, "wbpanel");
  return layers[layers.length - 1];
};

test("宽档壳：目录树 + 表格两栏，底栏是分页", async () => {
  const tree = await (await mount(mkApi(), "views/layouts/shell-wide.cjs", "SitesWide")).paint();
  assert.equal(tierOf(tree), "wide", "根节点标注宽档");
  const side = byClass(tree, "wbsplit-side")[0];
  const pane = byClass(tree, "wbsplit-main")[0];
  assert.ok(side && pane, "宽档由共享分栏壳承载左右两栏");
  assert.equal(byClass(side, "wbs-tree").length, 1, "左栏是目录树");
  assert.equal(byClass(pane, "wbs-table").length, 1, "右栏是表格");
  assert.equal(byClass(tree, "wbs-sitecard").length, 0, "宽档不渲染站点卡");
  const main = byClass(tree, "wbs-main")[0];
  const last = kidsOf(main)[kidsOf(main).length - 1];
  assert.ok(String(last.props?.className || "").includes("wbs-pager"), "分页是主区最后一个孩子");
});

test("中档壳：目录窄栏 + 两列卡片，没有表格也不挂分栏", async () => {
  const tree = await (await mount(mkApi(), "views/layouts/shell-mid.cjs", "SitesMid")).paint();
  assert.equal(tierOf(tree), "mid");
  assert.equal(byClass(tree, "wbs-midsplit").length, 1, "中档用自己的一栏一侧装配，不挂共享分栏");
  assert.equal(walk(tree).filter((n) => n.props && n.props.left && n.props.right).length, 0, "中档没有 SplitPanel");
  assert.equal(byClass(tree, "wbs-tree").length, 1, "目录以常驻侧栏出现");
  assert.equal(byClass(tree, "wbs-table").length, 0, "中档不再渲染表格");
  const grid = byClass(tree, "wbs-cards")[0];
  assert.ok(String(grid.props.className).includes("cols-2"), "中档是两列卡片");
  assert.equal(byClass(tree, "wbs-sitecard").length, 2, "两条记录两张卡");
});

test("紧凑档壳：两列卡片 + 页码翻页，目录改走整屏", async () => {
  const tree = await (await mount(mkApi(), "views/layouts/shell-compact.cjs", "SitesCompact")).paint();
  assert.equal(tierOf(tree), "compact");
  assert.equal(byClass(tree, "wbs-table").length, 0, "紧凑档不渲染表格");
  assert.equal(byClass(tree, "wbs-tree").length, 0, "主平面不得摆目录树");
  assert.ok(String(byClass(tree, "wbs-cards")[0].props.className).includes("cols-2"), "紧凑档两列");
  assert.equal(byClass(tree, "wbs-sitecard").length, 2, "两条记录两张卡");
  assert.equal(byClass(tree, "wbs-pager").length, 1, "紧凑档用页码");
  assert.equal(byClass(tree, "wbs-loadmore").length, 0, "不再叠加加载更多");
  assert.equal(byClass(tree, "wbs-filterbar").length, 0, "顶栏不摆 chip 横滑条");
});

test("最窄档壳：单列卡 + 追加加载，顶栏只剩三个入口", async () => {
  const tree = await (await mount(mkApi(), "views/layouts/shell-narrow.cjs", "SitesNarrow")).paint();
  assert.equal(tierOf(tree), "narrow");
  assert.equal(byClass(tree, "wbs-table").length, 0, "最窄档不渲染表格");
  assert.ok(String(byClass(tree, "wbs-cards")[0].props.className).includes("cols-1"), "最窄档单列");
  assert.equal(byClass(tree, "wbs-sitecard").length, 2, "两条记录两张卡");
  assert.equal(byClass(tree, "wbs-loadmore").length, 1, "没有页码，只有加载更多");
  assert.equal(byClass(tree, "wbs-pager").length, 0, "最窄档不出现分页条");
  assert.equal(byClass(tree, "wbs-filterbar").length, 0, "顶栏不摆 chip 横滑条");
  const topbar = byClass(tree, "wbs-topbar-slim")[0];
  assert.equal(kidsOf(topbar).length, 3, "路径 + 搜索 + 更多，三个入口");
});

test("站点卡三层：域名、目录路径、标签徽标按层渲染", async () => {
  const tree = await (await mount(mkApi(), "views/layouts/shell-narrow.cjs", "SitesNarrow")).paint();
  const card = byClass(tree, "wbs-sitecard")[0];
  assert.equal(byClass(card, "wbs-sitecard-host").length, 1, "第二层有域名");
  assert.ok(textOf(byClass(card, "wbs-sitecard-host")[0]).includes("example.com"), "域名去掉了协议、www 与路径");
  assert.ok(textOf(byClass(card, "wbs-sitecard-name")[0]).includes("示例站"));
  assert.ok(textOf(byClass(card, "wbs-sitecard-path")[0]).includes("根"), "目录路径在第三层");
  const tagBadges = byClass(card, "wbs-sitecard-tag").filter((n) => !String(n.props.className).includes("more"));
  assert.equal(tagBadges.length, 3, "标签最多三枚");
  assert.ok(textOf(card).includes("+1"), "超出的标签折成 +N");
  assert.ok(byClass(card, "wbs-sitecard-time").length === 1, "有最近访问/更新时间");
  assert.ok(byClass(card, "wbs-sitecard-open")[0].props.href, "有默认链接时打开入口是真链接");
});

test("点卡进整屏详情，详情里能看到默认链接与标签", async () => {
  const h1 = await mount(mkApi(), "views/layouts/shell-narrow.cjs", "SitesNarrow");
  let tree = await h1.paint();
  byClass(tree, "wbs-sitecard")[0].props.onClick();
  tree = await h1.refresh();
  const layer = panelOf(tree);
  assert.ok(layer, "详情挂到面板栈上");
  assert.equal(layer.props["data-kind"], "full", "详情是整屏 push，不是半屏抽屉");
  assert.ok(textOf(layer).includes("示例站"), "标题是站点名");
  assert.ok(textOf(layer).includes("工具"), "详情里能看到标签");
});

test("「⋯」菜单里目录开整屏，可逐层下钻并用面包屑回跳", async () => {
  const h1 = await mount(mkApi(), "views/layouts/shell-narrow.cjs", "SitesNarrow");
  let tree = await h1.paint();
  const more = byClass(tree, "wbs-iconbtn").find((n) => n.props["aria-label"] === "更多");
  assert.ok(more, "顶栏有「更多」入口");
  more.props.onClick();
  tree = await h1.refresh();
  assert.equal(panelOf(tree).props["data-kind"], "bottom", "菜单是底部半屏");
  const dirRow = byClass(panelOf(tree), "wbs-panelrow").find((r) => textOf(r).includes("目录"));
  assert.ok(dirRow, "菜单里有目录入口");
  dirRow.props.onClick();
  tree = await h1.refresh();
  assert.equal(panelOf(tree).props["data-kind"], "full", "目录是整屏 push");
  assert.equal(byClass(panelOf(tree), "wbs-dirrow").length, 1, "第一层有一个子目录");
  byClass(panelOf(tree), "wbs-dirrow-main")[0].props.onClick();
  tree = await h1.refresh();
  assert.equal(byClass(panelOf(tree), "wbs-crumb").length, 2, "下钻后面包屑两层");
  assert.ok(textOf(panelOf(tree)).includes("子"), "第二层列出子目录");
  byClass(panelOf(tree), "wbs-crumb")[0].props.onClick();
  tree = await h1.refresh();
  assert.equal(byClass(panelOf(tree), "wbs-crumb").length, 1, "点面包屑回跳根层");
});

test("搜索从顶栏进整屏，提交后按关键词重查", async () => {
  const api = mkApi();
  const h1 = await mount(api, "views/layouts/shell-narrow.cjs", "SitesNarrow");
  let tree = await h1.paint();
  byClass(tree, "wbs-iconbtn").find((n) => n.props["aria-label"] === "搜索").props.onClick();
  tree = await h1.refresh();
  const layer = panelOf(tree);
  assert.equal(layer.props["data-kind"], "full", "搜索是整屏独立任务");
  const input = byClass(layer, "wbs-searchinput")[0];
  assert.ok(input, "整屏里才有输入框");
  input.props.onChange({ target: { value: "示例" } });
  tree = await h1.refresh();
  byClass(panelOf(tree), "wbs-searchform")[0].props.onSubmit({ preventDefault() {} });
  tree = await h1.refresh();
  const listCalls = api.calls.filter((c) => c.name === "sites.list");
  const last = listCalls[listCalls.length - 1];
  assert.equal(last.args.text, "示例", "提交后带关键词重查");
  assert.equal(byClass(panelOf(tree), "wbs-searchrow").length, 2, "结果以行列出");
});

test("长按进入多选：卡片换勾选、底条出现批量动作", async () => {
  const h1 = await mount(mkApi(), "views/layouts/shell-narrow.cjs", "SitesNarrow");
  let tree = await h1.paint();
  const card = byClass(tree, "wbs-sitecard")[0];
  card.props.onPointerDown({ pointerId: 1, clientX: 10, clientY: 10 });
  await new Promise((r) => setTimeout(r, 600));
  tree = await h1.refresh();
  assert.equal(byClass(tree, "wbs-selbar").length, 1, "顶栏换成选择条");
  assert.equal(byClass(tree, "wbbar").length, 1, "底部出现批量操作条");
  assert.equal(byClass(tree, "wbs-sitecard-pick").length, 2, "每张卡左侧换成勾选框");
});

test("统计页层级：窄/短档由面板栈底座兜底滚动，宽/中档的根就是统计框", async () => {
  for (const name of ["SitesStatsNarrow", "SitesStatsShort"]) {
    const tree = await (await mount(mkApi(), "views/stats.cjs", name)).paint();
    assert.equal(byClass(tree, "wbpanel-base").length, 1, name + " 整页包在面板栈底座里（时间范围面板要盖在统计页上）");
    const base = byClass(tree, "wbpanel-base")[0];
    const frame = kidsOf(base).filter((n) => typeof n === "object" && n)[0];
    assert.ok(String(frame.props?.className || "").includes("wbs-stats"), name + " 的底座唯一子节点就是统计框，滚动槽由底座交给它");
    assert.equal(byClass(base, "wbpanel").length, 0, "面板层是底座的兄弟，不跟视图抢横向空间");
  }
  for (const name of ["SitesStatsView", "SitesStatsMid"]) {
    const tree = await (await mount(mkApi(), "views/stats.cjs", name)).paint();
    assert.equal(byClass(tree, "wbpanel-base").length, 0, name + " 不包面板栈：滚动由宿主 .wb-view-host 的兜底给到视图根");
    assert.ok(String(byClass(tree, "wbs-stats")[0].props?.className || "").includes("wbs-stats"), name + " 的视图根就是统计框");
  }
});

test("统计窄档：KPI 两列、单列网格、明细改折叠清单且不出现表格", async () => {
  const tree = await (await mount(mkApi(), "views/stats.cjs", "SitesStatsNarrow")).paint();
  const kpis = byClass(tree, "wbs-kpis")[0];
  assert.ok(String(kpis.props.className).includes("wbs-kpis-2"), "KPI 固定两列");
  const grid = byClass(tree, "wbs-sgrid")[0];
  assert.ok(String(grid.props.className).includes("wbs-sgrid-1"), "窄档网格单列");
  assert.equal(byClass(tree, "wbs-table").length, 0, "窄档不渲染需要横向滚动的表格");
  assert.equal(byClass(tree, "wbs-nsec").length, 4, "四份明细都是折叠清单");
  assert.ok(byClass(tree, "wb-disc").length >= 4, "折叠头走共享 disclosure");
  assert.equal(byClass(tree, "wbs-scard").length, 5, "五张图表卡各占一整行");
});

test("统计短屏档：砍趋势、图表两列成对，明细仍是折叠清单", async () => {
  const tree = await (await mount(mkApi(), "views/stats.cjs", "SitesStatsShort")).paint();
  assert.ok(String(byClass(tree, "wbs-stats")[0].props.className).includes("wbs-stats-short"), "短屏档自己的框");
  assert.ok(String(byClass(tree, "wbs-sgrid")[0].props.className).includes("wbs-sgrid-2"), "图表两列成对");
  assert.equal(byClass(tree, "wbs-scard").length, 4, "趋势卡被砍掉");
  assert.equal(byClass(tree, "wbs-table").length, 0, "仍不出现表格");
  assert.equal(byClass(tree, "wbs-nsec").length, 4, "明细清单保留");
});

test("「⋯」里的筛选面板在底部打开，只放排序/每页/标签", async () => {
  const h1 = await mount(mkApi(), "views/layouts/shell-narrow.cjs", "SitesNarrow");
  let tree = await h1.paint();
  byClass(tree, "wbs-iconbtn").find((n) => n.props["aria-label"] === "更多").props.onClick();
  tree = await h1.refresh();
  const filterRow = byClass(panelOf(tree), "wbs-panelrow").find((r) => textOf(r).includes("筛选"));
  assert.ok(filterRow, "「⋯」菜单里有筛选入口");
  filterRow.props.onClick();
  tree = await h1.refresh();
  const layer = panelOf(tree);
  assert.equal(layer.props["data-kind"], "bottom", "筛选是底部半屏，不抢整屏");
  assert.ok(byClass(layer, "wbs-filter-sec").length >= 2, "筛选面板里有排序、每页与标签");
  assert.equal(byClass(layer, "wbs-filter-input").length, 0, "关键词只走整屏搜索，筛选面板不重复");
});

test("换壳不重发请求：同一份状态在窄/紧凑/中档之间复用列表结果", async () => {
  const api = mkApi();
  // 一次加载站点包的全部壳：三个壳共用一个模块注册表，状态缓存（WeakMap<api, …>）才是同一份。
  // 壳里 require 到的 react 必须与挂载用的是同一个垫片实例，hooks 才不会落到另一个运行时里。
  const shared = createReact();
  const mod = loadCjs(path.join(root, "packages/addons/sites/client", "views/sites-body.cjs"), { react: shared.React });
  const renderShell = async (exportName) => {
    let tree = shared.mount(mod[exportName], { h: shared.React.createElement, React: shared.React, api, lang: "zh", cfg: {} });
    for (let round = 0; round < 4; round += 1) {
      await new Promise((r) => setTimeout(r, 0));
      tree = shared.rerender();
    }
    return tree;
  };
  const countList = () => api.calls.filter((c) => c.name === "sites.list").length;

  const narrowTree = await renderShell("SitesNarrow");
  assert.equal(byClass(narrowTree, "wbs-sitecard").length, 2, "窄档先拿到两条记录");
  const afterNarrow = countList();
  assert.equal(afterNarrow, 1, "首屏只发一次列表请求");

  const compactTree = await renderShell("SitesCompact");
  assert.equal(countList(), afterNarrow, "换到紧凑档不重发列表请求");
  assert.equal(byClass(compactTree, "wbs-sitecard").length, 2, "紧凑档直接拿到缓存数据");

  const midTree = await renderShell("SitesMid");
  assert.equal(countList(), afterNarrow, "换到中档同样不重发列表请求");
  assert.equal(byClass(midTree, "wbs-sitecard").length, 2, "中档也拿到缓存数据");
});
