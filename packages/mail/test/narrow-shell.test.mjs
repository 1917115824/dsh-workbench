// mail 窄屏 v2 的真渲染断言：
// 1) 注册壳真的声明了 messages/compose 三档 + accounts 窄档，每档组件互不相同；
// 2) 320–519 的光标落在窄壳上；
// 3) 会话列表点一行真的 push 详情（messageGet 只发一次），返回真的回到列表；
// 4) 多选从「⋯」进入后，顶栏换成 全选/归档/删除；
// 5) 写信窄壳的发送底条与收件人 chips 真的渲染；
// 6) 换壳不重发首屏请求（用计数桩统计 mail.messageGet）。

import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { createReact } from '../../../../scripts/shared/react-shim.mjs';

const require = createRequire(import.meta.url);
const root = process.cwd();
const rt = createReact();
const reactPath = require.resolve('react', { paths: [path.join(root, 'packages/addons/mail/client')] });
require.cache[reactPath] = { id: reactPath, filename: reactPath, loaded: true, exports: rt.React, children: [], paths: [] };

let addon = null;
globalThis.__ADDON_VERSION__ = '0.0.0-test';
globalThis.window = {
  __WB_HOST__: { registerAddon: (def) => { addon = def; }, Slot: () => null },
  addEventListener() {}, removeEventListener() {},
};

const D = require(path.join(root, 'packages/addons/lib/display-variants.cjs'));
const Query = require(path.join(root, 'packages/addons/lib/client/query.cjs'));
const common = require(path.join(root, 'packages/addons/mail/client/ui/common.cjs'));
const lockGate = require(path.join(root, 'packages/addons/mail/client/ui/lock-gate.cjs'));
const PS = require(path.join(root, 'packages/addons/lib/panel-host.cjs'));
const realCreateStore = PS.createStore;
PS.createStore = () => realCreateStore();

const ITEMS = [1, 2].map((i) => ({
  id: 'm' + i, uid: i, subject: 'S' + i, accountId: 'a', mailbox: 'INBOX', flags: '',
  fromName: 'Alice', from: 'a@test', accountName: '工作邮箱', dateAt: new Date(2026, 9, 20 - i, 9).getTime(),
}));
const accounts = [{ id: 'a', name: '工作邮箱', email: 'me@test', enabled: true, lastMessageAt: 0 }];
// 桩按共享查询层的真实契约给（只有 refetch/invalidate，没有 refresh）：
// 谁把调用点改回 refresh()，这里的用例会立刻抛 TypeError，而不是被桩糊过去。
Query.useQuery = () => ({ refetch() {}, invalidate() {}, loading: false, data: { items: ITEMS, hasMore: false, nextCursor: null } });
common.useLoad = (_React, _api, name) => ({
  refresh() {},
  data: { items: name === 'mail.mailboxList'
    ? [{ id: 'INBOX', name: 'INBOX' }, { id: 'Archive', name: 'Archive' }]
    : accounts },
});
lockGate.lock.use = () => ({ ready: true, locked: false, initialized: true, error: '', refresh() {} });

const stats = { messageGet: 0 };
function makeApi() {
  return {
    async call(name) {
      if (name === 'mail.messageGet') {
        stats.messageGet++;
        return Object.assign({}, ITEMS[0], { body: '正文', to: 'me@test' });
      }
      if (name === 'wb.configCenterGet') return { values: { 'list.pageSize': 20 } };
      return {};
    },
  };
}

require(path.join(root, 'packages/addons/mail/client/client.src.cjs'));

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
const byAria = (tree, label) => walk(tree).filter((n) => (n.props && n.props['aria-label']) === label);
const byText = (tree, text) => walk(tree).filter((n) => textOf(n) === text);
const textOf = (n) => {
  if (n == null) return '';
  if (typeof n === 'string' || typeof n === 'number') return String(n);
  if (Array.isArray(n)) return n.map(textOf).join('');
  return kidsOf(n).map(textOf).join('');
};
const click = async (node) => {
  if (!node || !node.props || typeof node.props.onClick !== 'function') throw new Error('不可点击的节点');
  await node.props.onClick({ currentTarget: node, target: node, preventDefault() {}, stopPropagation() {} });
  await new Promise((r) => setTimeout(r, 0));
  rt.rerender();
  await new Promise((r) => setTimeout(r, 0));
};
const viewOf = (id) => addon.views.find((v) => v.id === id);
function mount(viewId, variantId, props) {
  const view = viewOf(viewId);
  const comp = !variantId || variantId === 'default'
    ? view.component
    : view.display.find((d) => d.id === variantId).component;
  // 每次挂载都当一次全新挂载：垫片的 hook 帧槽按帧持久，跨用例复用会把上一用例
  // 组件的 useState/useRef 值带进来（批量选择的 selecting、账户表单的草稿、附件列表
  // 都因此串台），旧桩里的 rt.hooks/rt.idx 字段在新垫片里已不存在，这里按现行
  // 垫片的帧模型真正清空。同一用例内的 rt.rerender 不清帧，组件状态照常保留。
  rt.frames.length = 0;
  rt.effects.length = 0;
  const base = { api: makeApi(), lang: 'zh', viewParams: {} };
  if (variantId && variantId !== 'default') base.variant = variantId;
  return { tree: rt.mount(comp, Object.assign(base, props)), comp, props: Object.assign(base, props) };
}

test('声明：messages/compose 三档各一个独立壳，accounts 补窄档', () => {
  for (const id of ['messages', 'compose']) {
    const view = viewOf(id);
    assert.deepEqual(view.display.map((v) => v.id), ['mid', 'compact', 'narrow']);
    const comps = [view.component].concat(view.display.map((v) => v.component));
    assert.equal(new Set(comps).size, 4, id + ' 四档必须四个不同组件');
    assert.deepEqual(view.display.map((v) => v.when.maxWidth), [899, 759, 519]);
  }
  const accountsView = viewOf('accounts');
  assert.deepEqual(accountsView.display.map((v) => v.id), ['narrow']);
  assert.notEqual(accountsView.display[0].component, accountsView.component);
});

test('设备矩阵：320/390/500 落到窄档，673 窄档只到账户之外', () => {
  for (const [w, want] of [[320, 'narrow'], [390, 'narrow'], [500, 'narrow']]) {
    for (const id of ['messages', 'accounts']) {
      const got = D.resolveVariant(viewOf(id), { width: w, height: 800 });
      assert.equal(got.id, want, id + ' @' + w);
    }
  }
  assert.equal(D.resolveVariant(viewOf('messages'), { width: 673, height: 800 }).id, 'compact');
  assert.equal(D.resolveVariant(viewOf('accounts'), { width: 673, height: 800 }).id, 'default');
});

test('会话列表点一行 push 详情，返回回到列表；messageGet 只发一次', async () => {
  stats.messageGet = 0;
  const api = makeApi();
  const first = mount('messages', 'narrow', { api });
  assert.equal(byClass(first.tree, 'wbml-shell-narrow').length, 1, '窄档屏壳');
  const rows = byClass(first.tree, 'wbml-conv');
  assert.equal(rows.length, 2, '两封邮件都在列表里');
  assert.equal(byClass(first.tree, 'wbml-avatar').length, 2, '每行有发件人首字头像');
  assert.ok(textOf(first.tree).includes('Alice'), '发件人可见');
  assert.ok(byClass(first.tree, 'wbml-star').length >= 2, '星标就地可达');

  await click(byClass(rows[0], 'wbml-conv-main')[0] || rows[0]);
  const detail = rt.tree;
  assert.equal(byClass(detail, 'wbmlc-detail-narrow').length, 1, '详情是独立一屏');
  assert.equal(byAria(detail, '返回列表').length, 1, '详情顶栏只有返回');
  assert.ok(byText(detail, '回复').length >= 1 && byClass(detail, 'wbmlc-reply').length >= 2, '底栏回复/转发可见');
  assert.equal(stats.messageGet, 1);

  await click(byAria(detail, '返回列表')[0]);
  assert.equal(byClass(rt.tree, 'wbmlc-detail-narrow').length, 0, '返回后回到列表');
  assert.equal(stats.messageGet, 1, '返回不重新拉取');
});

test('多选：从「⋯」进入后顶栏换成 全选/归档/删除', async () => {
  mount('messages', 'narrow', { api: makeApi() });
  await click(byAria(rt.tree, '更多操作')[0]);
  const menuNode = rt.tree;
  const start = byText(menuNode, '选择邮件')[0];
  assert.ok(start, '菜单里能进入多选');
  await click(start);
  const bar = byClass(rt.tree, 'wbmlc-bar').filter((n) => cls(n).includes('is-selecting'))[0];
  assert.ok(bar, '顶栏切成选择态');
  assert.deepEqual(['全选', '归档', '删除'].map((t) => textOf(byText(bar, t)[0])), ['全选', '归档', '删除']);
});

test('换壳不重发：窄档打开的详情在紧凑壳里原地还在，messageGet 计数不变', async () => {
  stats.messageGet = 0;
  const api = makeApi();
  mount('messages', 'narrow', { api });
  await click(byClass(byClass(rt.tree, 'wbml-conv')[0], 'wbml-conv-main')[0]);
  assert.equal(stats.messageGet, 1);
  mount('messages', 'compact', { api });
  await new Promise((r) => setTimeout(r, 0));
  rt.rerender();
  assert.equal(byClass(rt.tree, 'wbmlc-detailcol').length, 1, '紧凑壳有详情列');
  assert.ok(byClass(rt.tree, 'wbmlc-detail-compact').length >= 1, '详情仍是已打开那封');
  assert.equal(stats.messageGet, 1, '换壳没有重新请求 messageGet');
  assert.equal(byClass(rt.tree, 'wbml-avatar').length, 2, '列表也没有重发首屏（同一份 items）');
});

test('中档三列壳：侧栏 + 列表 + 详情同屏', async () => {
  mount('messages', 'mid', { api: makeApi() });
  await click(byClass(byClass(rt.tree, 'wbml-conv')[0], 'wbml-conv-main')[0]);
  assert.equal(byClass(rt.tree, 'wbml-layout-mid').length, 1, '三列布局');
  assert.ok(byClass(rt.tree, 'wbml-rail').length >= 1, '左栏在');
  assert.equal(byClass(rt.tree, 'wbmlc-detail-mid').length, 1, '详情列在');
});

test('写信窄档：发送固定在屏底，收件人 chips 可见', async () => {
  mount('compose', 'narrow', { api: makeApi() });
  await new Promise((r) => setTimeout(r, 0));
  rt.rerender();
  const tree = rt.tree;
  assert.equal(byClass(tree, 'wbmlc-sendbar').length, 1, '屏底发送条');
  assert.ok(textOf(tree).includes('发送'), '发送键可见');
  assert.ok(byClass(tree, 'wbml-chips').length >= 1, '收件人 chips');
  assert.ok(byClass(tree, 'wbml-compose-body').length >= 1, '正文占满');
});

test('账户窄档：紧凑卡片 + 默认标记 + 连接参数折叠', async () => {
  mount('accounts', 'narrow', { api: makeApi() });
  await new Promise((r) => setTimeout(r, 0));
  rt.rerender();
  const tree = rt.tree;
  assert.equal(byClass(tree, 'wbml-shell-accounts-narrow').length, 1);
  assert.ok(byClass(tree, 'wbml-card-compact').length >= 1);
  assert.ok(textOf(tree).includes('默认'));
  assert.ok(byClass(tree, 'wb-disc').length >= 1, 'IMAP/SMTP 参数在折叠里');
});
