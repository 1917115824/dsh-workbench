// 弹幕库四档壳的真注册 + 真渲染自检：
// 1) 入口声明的四条变体互不相同，设备宽度裁决落到对应壳（用 lib/display-variants 真裁决）；
// 2) 每个壳渲染出自己那一档的结构（两栏 / 单列常显预览 / 单列折叠预览 + 固定发送条）；
// 3) 编辑即预览：改颜色后预览区当场跟着变；
// 4) 空文本发送就地红字、不发请求；
// 5) 换壳后草稿还在（同一份 store 单例）。
//
// 断言只看渲染出来的 DOM 与真实的 action 调用记录，不对源码做字串/顺序断言。
import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";

const root = process.cwd();
const require = createRequire(import.meta.url);
const { loadCjs } = await import("../../../../scripts/shared/data-ui-harness.mjs");
const { createReact } = await import("../../../../scripts/shared/react-shim.mjs");
const variants = require(path.join(root, "packages/addons/lib/display-variants.cjs"));

const ROWS = [
  {
    id: "d1",
    body: "今晚八点开播，记得来",
    tone: "accent",
    enabled: true,
    card: true,
    fontSize: 24,
    speed: 150,
    opacity: 0.92,
    fontWeight: 600,
    fontFamily: "rounded",
    band: "full",
    prefix: "",
    chance: 1,
    sortOrder: 1,
    createdAt: "2026-03-01 10:00:00",
  },
  {
    id: "d2",
    body: "第二条弹幕，跟随全局样式",
    tone: "warn",
    enabled: false,
    card: false,
    fontSize: null,
    speed: null,
    opacity: null,
    fontWeight: null,
    fontFamily: null,
    band: "",
    prefix: "",
    chance: 1,
    sortOrder: 2,
    createdAt: "2026-03-02 10:00:00",
  },
];

// 桩后端：list 返回两条库记录，写操作记录调用并回空结果，subscribe 什么都不推。
function mkApi(options) {
  const opts = options || {};
  const calls = [];
  const api = {
    calls,
    subscribe() {
      return function () {};
    },
    call(name, args) {
      calls.push({ name: name, args: args });
      if (name === "danmaku.list") {
        if (opts.listError) return Promise.reject(new Error("网络断了"));
        return Promise.resolve({ items: ROWS, total: ROWS.length, paused: false, enabled: 3 });
      }
      return Promise.resolve({ ok: true, result: {} });
    },
  };
  return api;
}

// 沙箱里造出来的数组和宿主的 Array 不是同一个原型，先搬回本 realm 再比。
const flat = (list) => (Array.isArray(list) ? list.reduce((acc, x) => acc.concat(flat(x)), []) : [list]);
const kidsOf = (n) =>
  flat(Array.isArray(n?.children) ? n.children : n?.props?.children != null ? [n.props.children] : []);
const walk = (n, out = []) => {
  if (Array.isArray(n)) {
    n.forEach((c) => walk(c, out));
    return out;
  }
  if (typeof n === "object" && n) {
    out.push(n);
    kidsOf(n).forEach((c) => walk(c, out));
  }
  return out;
};
const nodes = (tree) => walk(tree).filter((n) => typeof n === "object" && n);
const byClass = (tree, cls) => nodes(tree).filter((n) => String(n.props?.className || "").split(/\s+/).includes(cls));
const byText = (tree, text) => nodes(tree).filter((n) => textOf(n) === text && kidsOf(n).length <= 1);
const textOf = (n) => (typeof n === "string" || typeof n === "number" ? String(n) : kidsOf(n).map(textOf).join(""));

/** 挂一个壳：同一份 cache + 同一个 api 时，两次挂载读到同一个 store 单例（换壳不丢状态）。 */
async function mount(api, shellFile, cache, shared, winExtra) {
  // 换壳用例要两个壳共用同一个渲染实例：模块缓存里 store/壳拿到的也是先加载时的那个 React。
  const rt = shared || createReact();
  const mod = loadCjs(
    path.join(root, "packages/addons/danmaku/client/library/shells", shellFile),
    { react: rt.React },
    { document: fakeDocument(), window: fakeWindow(winExtra) },
    cache,
  );
  const Shell = typeof mod === "function" ? mod : mod.default;
  const props = { api, lang: "zh" };
  const settle = async () => {
    for (let round = 0; round < 4; round += 1) {
      await new Promise((r) => setTimeout(r, 0));
      rt.rerender();
    }
    return rt.tree;
  };
  const tree = rt.mount(Shell, props);
  const painted = await settle();
  return { tree: painted, rerender: settle, rt };
}

function fakeDocument() {
  return {
    head: { appendChild() {} },
    // 面板打开时会锁 body 滚动（style.overflow）并打 data-wb-panel-lock 标记，给空实现即可。
    body: { style: {}, setAttribute() {}, removeAttribute() {} },
    documentElement: { appendChild() {}, clientHeight: 800 },
    getElementById() {
      return null;
    },
    createElement() {
      return { style: {}, setAttribute() {} };
    },
    addEventListener() {},
    removeEventListener() {},
    querySelector() {
      return null;
    },
  };
}

// 共享件（键盘让位、手势）在模块加载时会挂 window 监听，沙箱里给一个空壳即可。
function fakeWindow(extra) {
  return Object.assign({
    addEventListener() {},
    removeEventListener() {},
    matchMedia() {
      return { matches: false, addEventListener() {}, removeEventListener() {} };
    },
    innerWidth: 390,
    innerHeight: 844,
    setTimeout() {
      return 0;
    },
    clearTimeout() {},
    getComputedStyle() {
      return { getPropertyValue() { return ""; } };
    },
  }, extra || {});
}

/** 真注册：把 client.src.cjs 在沙箱里跑一遍，取宿主收到的 addon 声明。 */
function bootAddon() {
  const rt = createReact();
  const addons = [];
  const host = {
    addons,
    registerAddon(addon) {
      addons.push(addon);
    },
  };
  const win = {
    __WB_HOST__: host,
    // 注册后的补注册定时器不需要跑：只验第一次注册拿到的声明。
    setTimeout() {
      return 0;
    },
  };
  loadCjs(
    path.join(root, "packages/addons/danmaku/client/client.src.cjs"),
    {
      react: rt.React,
      // 界面层挂 body 与弹幕浮层跟本测试无关，用不着真 DOM。
      "./overlay/mount.cjs": { mount() {}, call() {}, DOMAIN: "wb-addon-danmaku" },
    },
    { document: fakeDocument(), window: win, __ADDON_VERSION__: "0.0.0" },
  );
  return addons[0];
}

test("真注册：library 声明三条 display，四档组件互不相同且裁决落到对应壳", () => {
  const addon = bootAddon();
  assert.ok(addon, "宿主收到了 addon 声明");
  const view = addon.views[0];
  assert.equal(view.id, "library");
  // 沙箱里造出来的数组和宿主的 Array 不是同一个原型，先搬回本 realm 再比。
  assert.deepEqual(
    Array.from(view.display, (v) => v.id),
    ["pad", "compact", "narrow"],
    "pad → compact → narrow，最窄档写在最后",
  );
  const comps = [view.component].concat(Array.from(view.display, (v) => v.component));
  assert.equal(new Set(comps).size, 4, "四个尺寸段四个不同的 component");
  comps.forEach((c) => assert.equal(typeof c, "function", "component 是真组件"));

  const pick = (width) => variants.resolveVariant(view, { width: width, height: 800 }).component;
  assert.equal(pick(390), view.display[2].component, "390 宽落到最窄档壳");
  assert.equal(pick(600), view.display[1].component, "600 宽落到紧凑档壳");
  assert.equal(pick(800), view.display[0].component, "800 宽落到中档壳");
  assert.equal(pick(1200), view.component, "≥900 用兜底宽档壳");
});

test("宽档壳：列表 + 编辑预览两栏，发送条在右栏内联", async () => {
  const { tree } = await mount(mkApi(), "wide.cjs");
  const two = byClass(tree, "wbdm-two")[0];
  assert.ok(two, "宽档是两栏");
  assert.equal(byClass(tree, "wbdm-col-list").length, 1, "左栏是列表");
  assert.equal(byClass(tree, "wbdm-col-edit").length, 1, "右栏是编辑与预览");
  assert.equal(byClass(tree, "wbcard").length, 2, "两条记录两张卡");
  assert.equal(byClass(tree, "wbdm-pv-chip").length, 1, "预览常显");
  assert.equal(byClass(tree, "wbdm-pv-fold").length, 0, "宽档没有折叠条");
  assert.equal(byClass(tree, "wbdm-textarea").length, 1, "右栏有内容框");
  const bar = byClass(tree, "wbdm-send")[0];
  assert.ok(bar, "有发送条");
  assert.equal(bar.props["data-flow"], "inline", "宽档发送条内联，不浮在屏底");
  assert.equal(byClass(tree, "wbdm-fields")[0].props.className.includes("is-two"), true, "字段两列");
});

test("中档壳：仍是两栏，但列表密度降到 D2、字段单列", async () => {
  const { tree } = await mount(mkApi(), "pad.cjs");
  assert.ok(byClass(tree, "wbdm-two")[0], "中档保留两栏");
  assert.equal(byClass(tree, "wbdm-pv-chip").length, 1, "预览常显");
  assert.equal(byClass(tree, "wbcard").length, 2);
  assert.equal(byClass(tree, "wbdm-fields")[0].props.className.includes("is-two"), false, "中档字段单列");
});

test("紧凑档壳：单列、预览常显、发送条固定在屏底", async () => {
  const { tree } = await mount(mkApi(), "compact.cjs");
  assert.equal(byClass(tree, "wbdm-two").length, 0, "紧凑档不再是两栏");
  assert.equal(byClass(tree, "wbdm-screen").length, 1, "主平面只有一个");
  assert.equal(byClass(tree, "wbdm-pv-chip").length, 1, "预览常显在列表上方");
  assert.equal(byClass(tree, "wbdm-pv-fold").length, 0, "紧凑档不折叠预览");
  assert.equal(byClass(tree, "wbcard").length, 2);
  assert.equal(byClass(tree, "wbdm-textarea").length, 0, "窄档不在主平面摆大文本域");
  const bar = byClass(tree, "wbdm-send")[0];
  assert.equal(bar.props["data-flow"], "fixed", "发送条固定在屏底");
});

test("最窄档壳：预览折成一行、发送条固定，列表仍可点开就地编辑", async () => {
  const { tree } = await mount(mkApi(), "narrow.cjs");
  assert.equal(byClass(tree, "wbdm-two").length, 0);
  assert.equal(byClass(tree, "wbdm-pv-fold").length, 1, "预览默认折成一行，把高度让给列表");
  assert.equal(byClass(tree, "wbdm-pv-chip").length, 0, "折起来时不渲染预览本体");
  assert.equal(byClass(tree, "wbcard").length, 2);
  const bar = byClass(tree, "wbdm-send")[0];
  assert.equal(bar.props["data-flow"], "fixed", "发送条固定在屏底");
  assert.ok(textOf(byClass(tree, "wbdm-title")[0]).length > 0, "顶栏有标题");
});

test("编辑即预览：点色点后预览区当场换色，不需要点预览", async () => {
  const { tree, rerender } = await mount(mkApi(), "compact.cjs");
  const before = byClass(tree, "wbdm-pv-chip")[0].props.style.color;
  const chip = nodes(tree).filter(
    (n) => n.props && String(n.props.className || "").includes("wbdm-tone-chip") && n.props["data-tone"] === "danger",
  )[0];
  assert.ok(chip, "样式条里有颜色点");
  chip.props.onClick();
  const after = byClass(await rerender(), "wbdm-pv-chip")[0].props.style.color;
  assert.notEqual(after, before, "预览颜色跟着草稿变了");
  assert.equal(after, "var(--wb-danger)", "用的是主题里的危险色");
});

test("空文本发送：就地红字拦住，一个请求都不发", async () => {
  const api = mkApi();
  const { tree, rerender } = await mount(api, "compact.cjs");
  const button = byClass(tree, "wbdm-send-btn")[0];
  assert.ok(button, "有发送主按钮");
  button.props.onClick();
  const painted = await rerender();
  const err = byClass(painted, "wbdm-send-err")[0];
  assert.ok(err, "红字就在发送条里");
  assert.equal(err.props.role, "alert");
  assert.ok(textOf(err).length > 0, "红字有文案");
  assert.equal(
    api.calls.filter((c) => c.name === "danmaku.create").length,
    0,
    "校验不过就不发 danmaku.create",
  );
});

test("换壳不丢草稿：宽档里写的文本，最窄档壳打开时还在", async () => {
  const api = mkApi();
  const cache = new Map();
  const rt = createReact();
  const wide = await mount(api, "wide.cjs", cache, rt);
  byClass(wide.tree, "wbdm-textarea")[0].props.onChange({ target: { value: "换壳也不能丢的草稿" } });
  const widePainted = await wide.rerender();
  assert.equal(
    byClass(widePainted, "wbdm-textarea")[0].props.value,
    "换壳也不能丢的草稿",
    "宽档里草稿进了 store",
  );

  const narrow = await mount(api, "narrow.cjs", cache, rt);
  const input = byClass(narrow.tree, "wbdm-send-input")[0];
  assert.equal(input.props.value, "换壳也不能丢的草稿", "最窄档读到同一份草稿");
  assert.equal(
    api.calls.filter((c) => c.name === "danmaku.list").length,
    1,
    "换壳不会再发一次列表请求",
  );
});

test("列表请求失败：错误条就地重试，不清空已有内容位", async () => {
  const { tree } = await mount(mkApi({ listError: true }), "compact.cjs");
  const bar = byClass(tree, "wbdm-errbar")[0];
  assert.ok(bar, "有行内错误条");
  assert.equal(bar.props.role, "alert");
  assert.ok(textOf(bar).length > 0);
});

test("筛选在底面板：顶栏按钮推 bottom 面板，条件生效不发请求", async () => {
  const api = mkApi();
  const { tree, rerender } = await mount(api, "compact.cjs");
  const filterBtn = nodes(tree).filter((n) => n.props && n.props["aria-label"] === "筛选")[0];
  assert.ok(filterBtn, "顶栏有筛选入口");
  filterBtn.props.onClick();
  const painted = await rerender();
  const panel = nodes(painted).filter((n) => n.props && n.props["data-kind"] === "bottom")[0];
  assert.ok(panel, "筛选以 bottom 面板出现，不在屏间 push");
  assert.ok(nodes(painted).filter((n) => n.props && n.props.id === "wbdm-filter-kw")[0], "面板里有关键词输入");
  // 选「启用」：只留 d1 那张卡，且全程没有新增列表请求（筛选是内存过滤）。
  const on = byText(painted, "启用").filter((n) => String(n.props?.className || "").includes("wbdm-choice-btn"))[0];
  assert.ok(on, "面板里有状态筛选项");
  on.props.onClick();
  const filtered = await rerender();
  assert.equal(byClass(filtered, "wbcard").length, 1, "停用的那条被筛掉了");
  assert.equal(api.calls.filter((c) => c.name === "danmaku.list").length, 1, "筛选不重发请求");
  // 面板底部「查看 N 条」关面板回列表。
  const view = byText(filtered, "查看 1 条")[0];
  assert.ok(view, "面板底部有「查看 N 条」");
  view.props.onClick();
  const closed = await rerender();
  // 关闭走一段退场动画：剩下的节点只允许是带 data-closing 的退场残影，不再是活动面板。
  const live = nodes(closed).filter((n) => n.props["data-kind"] && n.props["data-closing"] !== "1");
  assert.equal(live.length, 0, "点查看后面板关闭（只剩退场残影也不算）");
});

test("无壳内宽度分档：同一壳在不同窗口宽度下结构一致", async () => {
  // 结构切换只由 display 变体决定；同一个壳拿到 396 与 744 两种窗口宽度时，
  // 渲染出的结构标记必须完全一致（壳内不做任何宽度判断）。
  const api = mkApi();
  const cache = new Map();
  const rt = createReact();
  const tight = await mount(api, "compact.cjs", cache, rt, { innerWidth: 396, innerHeight: 844 });
  const loose = await mount(api, "compact.cjs", cache, rt, { innerWidth: 744, innerHeight: 1200 });
  const marks = (tree) =>
    nodes(tree)
      .filter((n) => n.props && (n.props["data-variant"] || n.props["data-flow"] || n.props.className))
      .map((n) => [n.props.className, n.props["data-variant"], n.props["data-flow"]]);
  assert.deepEqual(marks(tight.tree), marks(loose.tree), "宽度变了，结构标记不变");
  assert.equal(byClass(loose.tree, "wbdm-send")[0].props["data-flow"], "fixed", "744 宽下发送条仍常驻屏底");
});
