// calendar 窄屏 v2 的真渲染断言：
// 1) 注册壳真的声明了 events 三档 + calendars/config 窄档，每档组件互不相同、最窄档最后；
// 2) 设备矩阵裁决：320/390/500 → narrow，673 → compact，820 → wide，1000 → 桌面兜底；
// 3) 窄壳首屏真的渲染日期条 + 当日议程；点窗口内的日期不再发 eventsBetween；
// 4) 重叠事件超过两件时只并排两列，第三件起折成「+N」，展开后全部可见；
// 5) 换壳（narrow → narrow 重挂载，同一 api）保留选中日期且不重发窗口请求。

import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { createReact } from '../../../../scripts/shared/react-shim.mjs';

const require = createRequire(import.meta.url);
const root = process.cwd();
const rt = createReact();
const reactPath = require.resolve('react', { paths: [path.join(root, 'packages/addons/calendar/client')] });
require.cache[reactPath] = { id: reactPath, filename: reactPath, loaded: true, exports: rt.React, children: [], paths: [] };

let addon = null;
globalThis.__ADDON_VERSION__ = '0.0.0-test';
globalThis.window = {
  __WB_HOST__: { registerAddon: (def) => { addon = def; }, Slot: () => null },
  addEventListener() {}, removeEventListener() {},
};

const D = require(path.join(root, 'packages/addons/lib/display-variants.cjs'));
const F = require(path.join(root, 'packages/addons/calendar/client/ui/format.cjs'));
const store = require(path.join(root, 'packages/addons/calendar/client/views/events/store.cjs'));

const TODAY = F.todayKey();
const DAY2 = F.addDays(TODAY, 2);
const DAY30 = F.addDays(TODAY, 30);

/** 同一天 9:00 起四件相互重叠的事件：用来验证「最多两列 + 折成 +N」。 */
const OVERLAP = [0, 1, 2, 3].map((i) => ({
  id: 'e' + i,
  calendarId: 'c1',
  title: '重叠 ' + i,
  startAt: F.atTime(TODAY, 9) + i * 60000,
  endAt: F.atTime(TODAY, 10),
  allDay: false,
  location: '会议室 A',
  description: '',
}));

const CALENDARS = [{ id: 'c1', name: '工作', color: '#11a89b', tz: 'Asia/Shanghai' }];

const stats = { eventsBetween: 0, calendarList: 0, lastArgs: null };

function makeApi() {
  return {
    async call(name, args) {
      if (name === 'calendar.eventsBetween') {
        stats.eventsBetween++;
        stats.lastArgs = args;
        // 真后端按请求窗口回 { items, from, to }；桩必须原样回窗口，否则 covers 永远不命中。
        return { items: OVERLAP, from: args.from, to: args.to };
      }
      if (name === 'calendar.calendarList') {
        stats.calendarList++;
        return { items: CALENDARS };
      }
      if (name === 'calendar.stats') return { version: 1, calendars: 1, events: 4, upcoming: 0, next7d: 4 };
      if (name === 'calendar.eventGet') return Object.assign({ attendees: [], reminders: [] }, OVERLAP[0]);
      return {};
    },
  };
}

require(path.join(root, 'packages/addons/calendar/client/client.src.cjs'));

const kidsOf = (n) => {
  const own = n && n.children;
  const c = own && own.length ? own : n && n.props && n.props.children;
  return c == null ? [] : Array.isArray(c) ? c : [c];
};
const walk = (n, out = []) => {
  if (n && typeof n === 'object') { out.push(n); kidsOf(n).flat(9).forEach((c) => walk(c, out)); }
  return out;
};
const cls = (n) => String((n.props && n.props.className) || '').split(/\s+/).filter(Boolean);
const byClass = (tree, name) => walk(tree).filter((n) => cls(n).includes(name));
const textOf = (n) => {
  if (n == null) return '';
  if (typeof n === 'string' || typeof n === 'number') return String(n);
  if (Array.isArray(n)) return n.map(textOf).join('');
  return kidsOf(n).map(textOf).join('');
};
const byText = (tree, text) => walk(tree).filter((n) => textOf(n) === text);
const click = async (node) => {
  if (!node || !node.props || typeof node.props.onClick !== 'function') throw new Error('不可点击的节点');
  await node.props.onClick({ currentTarget: node, target: node, preventDefault() {}, stopPropagation() {} });
  await new Promise((r) => setTimeout(r, 0));
  const next = rt.rerender();
  await new Promise((r) => setTimeout(r, 0));
  return next;
};
const viewOf = (id) => addon.views.find((v) => v.id === id);
const compOf = (view, variantId) =>
  !variantId || variantId === 'default'
    ? view.component
    : view.display.find((d) => d.id === variantId).component;

/** 每个用例开头清空模块级 store：事件壳的状态在壳之上，测试之间必须显式隔离。 */
function resetStore() {
  store.set({
    anchor: TODAY, span: 'day', spanPicked: false, calendars: [], calendarsLoaded: false,
    list: { loading: false, error: '', items: [] }, fetched: null, hiddenCal: {}, expanded: {},
    clusterOpen: {}, weekOpen: {}, detail: {}, msg: null, saving: false, scroll: 0,
  });
  store.panels.closeAll();
}
function mount(viewId, variantId, props) {
  const view = viewOf(viewId);
  const base = { api: makeApi(), lang: 'zh', viewParams: {} };
  if (variantId && variantId !== 'default') base.variant = variantId;
  // 垫片正在被共享层改造：同时兼容「hooks 槽」与「按组件分帧」两版，都不改垫片本身。
  if (Array.isArray(rt.hooks)) rt.hooks.length = 0;
  if (typeof rt.idx === 'number') rt.idx = 0;
  if (Array.isArray(rt.frames)) { rt.frames.length = 0; rt.frameIdx = 0; }
  rt.effects.length = 0;
  return rt.mount(compOf(view, variantId), Object.assign(base, props));
}
/** 日期 chip 的文本是「星期 + 日号」；按日号找 chip，避免依赖星期与月份标签。 */
function chipFor(tree, dayKey) {
  const num = String(Number(dayKey.slice(8)));
  const chips = byClass(tree, 'wbstrip-chip');
  return chips.find((chip) => textOf(chip).endsWith(num));
}

test('声明：events 三档各一个独立壳，最窄档最后；calendars/config 补窄档', () => {
  const events = viewOf('events');
  assert.deepEqual(events.display.map((v) => v.id), ['wide', 'compact', 'narrow']);
  assert.deepEqual(events.display.map((v) => v.when.maxWidth), [899, 759, 519]);
  const comps = [events.component].concat(events.display.map((v) => v.component));
  assert.equal(new Set(comps).size, 4, 'events 四档必须是四个不同组件');
  for (const id of ['calendars', 'config']) {
    const view = viewOf(id);
    assert.deepEqual(view.display.map((v) => v.id), ['narrow']);
    assert.equal(view.display[0].when.maxWidth, 759);
    assert.notEqual(view.display[0].component, view.component, id + ' 窄档必须是独立壳');
  }
});

test('设备矩阵：320/390/500 落 narrow，673 compact，820 wide，1000 桌面兜底', () => {
  const view = viewOf('events');
  const display = (width) => D.describeFromBox({ width, height: 844 }, { pointer: 'coarse', platform: 'web' });
  for (const [w, want] of [[320, 'narrow'], [390, 'narrow'], [500, 'narrow'], [673, 'compact'], [820, 'wide'], [1000, 'default']]) {
    assert.equal(D.resolveVariant(view, display(w)).id, want, w + 'px 裁决');
  }
});

test('窄壳：首屏渲染日期条 + 当日议程，点窗口内日期不重发事件列表', async () => {
  resetStore();
  const api = makeApi();
  stats.eventsBetween = 0;
  let tree = mount('events', 'narrow', { api });
  await new Promise((r) => setTimeout(r, 5));
  tree = rt.rerender();
  assert.equal(stats.eventsBetween, 1, '首屏只发一次窗口请求');
  assert.ok(byClass(tree, 'wbca-datebar').length, '日期条是主结构的横向轴');
  assert.ok(byClass(tree, 'wbca-dayhead').length, '当日议程渲染日期头');
  assert.equal(byClass(tree, 'wbca-day').length >= 7, true, '日期条至少一周 7 枚 chip');
  const todayNum = String(Number(TODAY.slice(8)));
  assert.ok(byClass(tree, 'wbca-day-n').some((n) => textOf(n) === todayNum), '今天在日期条上');

  // 窗口内的另一天：只换选中日，不重新取数。
  const chip = chipFor(tree, DAY2);
  assert.ok(chip, '日期条上有 +2 天的 chip');
  tree = await click(chip);
  const snapshot = store.get();
  assert.equal(snapshot.anchor, DAY2, '选中日期落到壳之上的状态');
  assert.equal(stats.eventsBetween, 1, '窗口内切日期不重发事件列表');
  const text = textOf(tree);
  assert.ok(text.includes(F.fmtDay(DAY2, 'zh')), '当日议程跟着选中日换');
});

test('重叠事件：两列并排，第三件起折成 +N，展开后全部显示', async () => {
  resetStore();
  let tree = mount('events', 'narrow', { api: makeApi() });
  await new Promise((r) => setTimeout(r, 5));
  tree = rt.rerender();
  const cards = byClass(tree, 'wbca-ev');
  assert.equal(cards.length, 2, '重叠超过两件时只渲染两张卡');
  const cluster = byClass(tree, 'wbca-cluster')[0];
  assert.equal(cluster.props['data-cols'], '2', '并排两列由结构属性表达');
  const more = byClass(tree, 'wbca-more').find((n) => textOf(n) === '+2');
  assert.ok(more, '第三件起折成「+2」');
  tree = await click(more);
  assert.equal(byClass(tree, 'wbca-ev').length, 4, '展开后四张卡全部可见');
  assert.ok(byText(tree, '收起').length, '展开后出现「收起」');
});

test('窄档无月网格：≤759 两档不渲染网格结构，月跨度是「有事件日期」清单', async () => {
  resetStore();
  let tree = mount('events', 'narrow', { api: makeApi() });
  await new Promise((r) => setTimeout(r, 5));
  tree = rt.rerender();
  assert.equal(byClass(tree, 'wbca-cols').length, 0, '窄档不渲染 7 列周网格');
  assert.equal(byClass(tree, 'wbca-grid').length, 0, '窄档不渲染月格结构');

  // 切到月跨度：结构仍是「有事件日期」清单行 + 当日议程，不是 7×6 格子。
  const monthBtn = byClass(tree, 'wbca-seg-btn').find((n) => textOf(n) === '月');
  assert.ok(monthBtn, '窄档有日/周/月分段切换');
  tree = await click(monthBtn);
  assert.equal(store.get().span, 'month', '分段切换落到壳之上的状态');
  assert.ok(byClass(tree, 'wbca-month-row').length, '月跨度按清单行渲染');
  assert.equal(byClass(tree, 'wbca-cols').length, 0, '月跨度也没有网格');
  assert.equal(byClass(tree, 'wbca-grid').length, 0, '月跨度也没有月格');

  // 中档（520–759）同样不出现网格：主平面是周议程，不是 7 列事件块。
  resetStore();
  tree = mount('events', 'compact', { api: makeApi() });
  await new Promise((r) => setTimeout(r, 5));
  tree = rt.rerender();
  assert.equal(byClass(tree, 'wbca-cols').length, 0, '中档不渲染 7 列周网格');
  assert.equal(byClass(tree, 'wbca-grid').length, 0, '中档不渲染月格结构');
  assert.ok(byClass(tree, 'wbca-week-seg').length, '中档周跨度是七段可折叠议程');
});

test('议程点开是 bottom 面板，不是整页跳转', async () => {
  resetStore();
  let tree = mount('events', 'narrow', { api: makeApi() });
  await new Promise((r) => setTimeout(r, 5));
  tree = rt.rerender();
  const card = byClass(tree, 'wbca-ev')[0];
  assert.ok(card, '当日议程里有事件卡');
  tree = await click(card);
  const top = store.panels.top();
  assert.ok(top, '点事件卡开了一层面板');
  assert.equal(top.kind, 'bottom', '详情是 bottom 面板');
  assert.equal(top.height, 'half', 'bottom 高度 half，不遮整屏');
  assert.equal(store.panels.list.filter((p) => p.kind === 'full').length, 0, '没有整页 push');
  assert.ok(byClass(tree, 'wbca-datebar').length, '主平面原位不动（没有页面级导航）');
  assert.ok(textOf(tree).includes(F.fmtDay(TODAY, 'zh')), '选中日不变，上下文保留');
});

test('换壳：重挂载窄壳保留选中日期，且不重发窗口请求', async () => {
  resetStore();
  const api = makeApi();
  stats.eventsBetween = 0;
  let tree = mount('events', 'narrow', { api });
  await new Promise((r) => setTimeout(r, 5));
  rt.rerender();
  tree = await click(chipFor(tree, DAY2));
  assert.equal(stats.eventsBetween, 1);

  tree = mount('events', 'narrow', { api });
  await new Promise((r) => setTimeout(r, 5));
  rt.rerender();
  assert.equal(store.get().anchor, DAY2, '选中日期存在壳之上，重挂载后仍在');
  assert.equal(stats.eventsBetween, 1, '窗口已被 covers，换壳不重发');
  assert.ok(textOf(tree).includes(F.fmtDay(DAY2, 'zh')), '换壳后首屏仍是选中日的议程');
});
