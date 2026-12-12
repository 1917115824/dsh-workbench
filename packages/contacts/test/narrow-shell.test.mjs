// contacts 窄屏 v2 的真注册 + 真渲染断言：
// 1) 联系人视图四个尺寸段各一个独立壳，谓词顺序与档位正确；
// 2) 窄档列表是人卡而不是被压扁的表格，卡片上有拨号/复制；
// 3) 点人 push 全屏详情，首屏第一块是动作区，返回回到列表；
// 4) 点人 push 全屏详情，首屏第一块是动作区，返回回到列表；分组筛选在顶栏触发的底面板里；
// 5) 紧凑档有两列字段，中档列表与详情并存，宽档才是表格；
// 6) 换壳复用同一份 store，不重发首屏请求；
// 7) 空/错/锁定六态走 StatePanel。

import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { createReact } from '../../../../scripts/shared/react-shim.mjs';

const require = createRequire(import.meta.url);
const root = process.cwd();
const rt = createReact();
const reactPath = require.resolve('react', { paths: [path.join(root, 'packages/addons/contacts/client')] });
require.cache[reactPath] = { id: reactPath, filename: reactPath, loaded: true, exports: rt.React, children: [], paths: [] };

let addon = null;
globalThis.__ADDON_VERSION__ = '0.0.0-test';
globalThis.window = {
  __WB_HOST__: { registerAddon: (def) => { addon = def; }, Slot: () => null },
  addEventListener() {}, removeEventListener() {},
};

const D = require(path.join(root, 'packages/addons/lib/display-variants.cjs'));

const ROWS = [
  {
    id: 'c1', name: '张伟', org: '海图科技', title: '产品经理', note: '周一例会',
    fields: [
      { id: 'f1', kind: 'phone', label: '手机', value: '13800000001', primary: true },
      { id: 'f2', kind: 'email', label: '邮箱', value: 'zhangwei@example.com', primary: true },
      { id: 'f3', kind: 'phone', label: '工作', value: '01088886666', primary: false },
    ],
    groups: ['g1'],
  },
  {
    id: 'c2', name: '李娜', org: '独立设计', title: '设计师',
    fields: [{ kind: 'email', label: '邮箱', value: 'lina@example.com', primary: true }],
    groups: ['g2'],
  },
  { id: 'c3', name: '王强', fields: [{ kind: 'phone', label: '手机', value: '13900000003', primary: true }], groups: [] },
];
const GROUPS = [
  { id: 'g1', name: '同学', color: '#888888', count: 1 },
  { id: 'g2', name: '合作方', count: 1 },
];

function makeApi(overrides = {}) {
  const stats = { list: 0, groupList: 0, search: 0, deleted: 0, updated: 0, created: 0 };
  const api = {
    stats,
    async call(name, args) {
      if (overrides[name]) return overrides[name](args);
      if (name === 'contacts.list') { stats.list += 1; return { items: JSON.parse(JSON.stringify(ROWS)) }; }
      if (name === 'contacts.groupList') { stats.groupList += 1; return { items: JSON.parse(JSON.stringify(GROUPS)) }; }
      if (name === 'contacts.search') {
        stats.search += 1;
        return [{ id: 'c1', title: '张伟', snippet: '海图科技 · 13800000001' }];
      }
      if (name === 'contacts.delete') { stats.deleted += 1; return {}; }
      if (name === 'contacts.update') { stats.updated += 1; return {}; }
      if (name === 'contacts.create') { stats.created += 1; return { id: 'new' }; }
      return {};
    },
  };
  return api;
}

require(path.join(root, 'packages/addons/contacts/client/client.src.cjs'));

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
const textOf = (n) => {
  if (n == null) return '';
  if (typeof n === 'string' || typeof n === 'number') return String(n);
  if (Array.isArray(n)) return n.map(textOf).join('');
  return kidsOf(n).map(textOf).join('');
};
const text = (tree) => textOf(tree);
const tick = async () => { await new Promise((r) => setTimeout(r, 0)); rt.rerender(); await new Promise((r) => setTimeout(r, 0)); rt.rerender(); };
const click = async (node) => {
  if (!node || !node.props || typeof node.props.onClick !== 'function') throw new Error('不可点击的节点');
  await node.props.onClick({ currentTarget: node, target: node, preventDefault() {}, stopPropagation() {} });
  await tick();
};
const viewOf = (id) => addon.views.find((v) => v.id === id);

function mount(variantId, api) {
  const view = viewOf('contacts');
  const comp = variantId === 'default'
    ? view.component
    : view.display.find((d) => d.id === variantId).component;
  rt.frames.length = 0;
  rt.frameIdx = 0;
  const props = { api, lang: 'zh', viewParams: {} };
  if (variantId !== 'default') props.variant = variantId;
  return rt.mount(comp, props);
}

test('声明：联系人四个尺寸段各一个独立壳，谓词从宽到窄', () => {
  const view = viewOf('contacts');
  assert.deepEqual(view.display.map((d) => d.id), ['mid', 'compact', 'narrow']);
  assert.deepEqual(view.display.map((d) => d.when.maxWidth), [899, 759, 519]);
  const comps = [view.component].concat(view.display.map((d) => d.component));
  assert.equal(new Set(comps).size, 4, '四档必须是四个不同组件');
  assert.equal(D.resolveVariant(view, { width: 320, height: 568 }).id, 'narrow');
  assert.equal(D.resolveVariant(view, { width: 500, height: 1200 }).id, 'narrow');
  assert.equal(D.resolveVariant(view, { width: 673, height: 900 }).id, 'compact');
  assert.equal(D.resolveVariant(view, { width: 834, height: 1112 }).id, 'mid');
  assert.equal(D.resolveVariant(view, { width: 1280, height: 900 }).id, 'default');
});

test('窄档：单列人卡、无表格、卡片自带拨号/复制、分组成员可见', async () => {
  const api = makeApi();
  mount('narrow', api);
  await tick();
  const tree = rt.tree;
  assert.equal(byClass(tree, 'wbct-narrow').length, 1, '窄档壳');
  assert.equal(byClass(tree, 'wbct-contact-card').length, 3, '三个人三张卡');
  assert.equal(byClass(tree, 'wbct-table').length, 0, '窄档不渲染表格');
  assert.equal(byAria(tree, '拨号 张伟').length, 1, '主操作是拨号');
  assert.equal(byAria(tree, '复制 13800000001').length, 1, '主操作可复制');
  assert.ok(byClass(tree, 'wbcard-badge').length >= 2, '分组徽标在卡上');
  assert.ok(text(tree).includes('同学'), '分组名可见');
});

test('窄档详情：push 全屏页，首屏第一块是动作区，返回回列表', async () => {
  const api = makeApi();
  mount('narrow', api);
  await tick();
  await click(byClass(rt.tree, 'wbcard-item')[0]);
  const detail = rt.tree;
  assert.equal(byClass(detail, 'wbpanel').length, 1, '只有一层面板');
  assert.equal(byClass(detail, 'wbct-detail').length, 1, '详情主体');
  assert.equal(byClass(detail, 'wbct-actbtn').length, 4, '拨号/复制号码/发邮件/复制邮箱');
  const acts = byClass(detail, 'wbct-acts')[0];
  const labels = byClass(acts, 'wbct-actbtn').map((n) => textOf(n));
  assert.deepEqual(labels, ['拨号', '复制号码', '发邮件', '复制邮箱']);
  const scroll = byClass(detail, 'wbct-detail-scroll')[0];
  assert.ok(cls(kidsOf(scroll)[1]).includes('wbct-acts'), '动作区排在字段之前');
  assert.equal(byClass(detail, 'wbct-fieldrow').length, 3, '多值字段一项一行');
  await click(byAria(detail, '返回')[0]);
  assert.equal(byClass(rt.tree, 'wbpanel').length, 0, '返回后落回列表');
  assert.equal(byClass(rt.tree, 'wbct-contact-card').length, 3);
});

test('搜索：顶栏图标进全屏搜索页，结果点进详情', async () => {
  const api = makeApi();
  mount('narrow', api);
  await tick();
  await click(byAria(rt.tree, '搜索')[0]);
  assert.equal(byClass(rt.tree, 'wbct-search-form').length, 1, '搜索页是独立一屏');
  const form0 = byClass(rt.tree, 'wbct-search-form')[0];
  const input = walk(form0).find((n) => n && n.type === 'input');
  await input.props.onChange({ target: { value: '张' } });
  await tick();
  const form = byClass(rt.tree, 'wbct-search-form')[0];
  await form.props.onSubmit({ preventDefault() {} });
  await tick();
  assert.equal(api.stats.search, 1);
  const hit = byClass(rt.tree, 'wbct-hit')[0];
  assert.ok(hit, '结果就地展示');
  await click(hit);
  assert.equal(byClass(rt.tree, 'wbpanel').length, 2, '详情压在搜索页之上');
  assert.ok(byClass(rt.tree, 'wbct-acts').length >= 1);
});

test('多选：顶栏动作进入选择态，底条批量加分组/删除，删除有影响说明', async () => {
  const api = makeApi();
  mount('narrow', api);
  await tick();
  await click(byAria(rt.tree, '多选')[0]);
  assert.ok(byClass(rt.tree, 'wbct-sel-head').length >= 1, '顶栏切成选择态');
  const bar = byClass(rt.tree, 'wbbar')[0];
  assert.ok(bar, '底部批量条');
  assert.ok(textOf(bar).includes('加入分组') && textOf(bar).includes('删除所选'));
  await click(byClass(bar, 'wbbar-act').find((n) => textOf(n).includes('删除所选')));
  assert.equal(byClass(rt.tree, 'wbpanel').length, 1, '删除确认在底面板');
  assert.ok(textOf(rt.tree).includes('不可在本机恢复'), '说清删除影响');
  assert.ok(textOf(rt.tree).includes('删除所选'), '二次确认按钮');
});

test('紧凑档：无常驻分组条 + 详情字段两列', async () => {
  const api = makeApi();
  mount('compact', api);
  await tick();
  assert.equal(byClass(rt.tree, 'wbct-compact').length, 1);
  assert.equal(byClass(rt.tree, 'wbstrip-chip').length, 0, '分组筛选不常驻列表头');
  assert.equal(byClass(rt.tree, 'wbct-chips').length, 0);
  await click(byClass(rt.tree, 'wbcard-item')[0]);
  assert.equal(byClass(rt.tree, 'wbct-fields-two').length, 1, '字段两列');
  assert.equal(byClass(rt.tree, 'wbct-actbtn').length, 4);
});

test('分组筛选在底面板：全部/组名切换，顶栏标题与按下态跟随', async () => {
  const api = makeApi();
  mount('narrow', api);
  await tick();
  const openBtn = byAria(rt.tree, '分组')[0];
  assert.ok(openBtn, '顶栏有分组入口');
  await click(openBtn);
  const panel = byClass(rt.tree, 'wbpanel')[0];
  assert.ok(panel && panel.props['data-kind'] === 'bottom', '分组面板是 bottom');
  assert.ok(text(panel).includes('全部'), '面板首项是「全部」');
  assert.ok(text(panel).includes('同学') && text(panel).includes('合作方'), '面板列全分组');
  const choiceNode = byClass(rt.tree, 'wbct-choice')[0];
  await click(walk(choiceNode).filter((n) => n.type === 'button' && textOf(n).includes('同学'))[0]);
  assert.equal(byClass(rt.tree, 'wbcard-item').length, 1, '选同学后列表只剩 1 人');
  assert.ok(text(rt.tree).includes('联系人 · 同学'), '顶栏标题带组名');
  // 垫片会把数组 child 整体存进 props.children，这里在 choice 子树里按文本找按钮。
  const pickIn = (host, txt) => walk(host).filter((n) => n.type === 'button' && textOf(n).includes(txt))[0];
  await click(byAria(rt.tree, '分组')[0]);
  assert.equal(byAria(rt.tree, '分组')[0].props['aria-pressed'], 'true', '分组图标呈按下态');
  await click(pickIn(choiceNode, '全部'));
  assert.equal(byClass(rt.tree, 'wbcard-item').length, 3, '全部恢复三人');
  assert.ok(text(rt.tree).includes('联系人'), '标题回正常');
});

test('中档：列表与详情同屏，点行不 push 面板', async () => {
  const api = makeApi();
  mount('mid', api);
  await tick();
  assert.equal(byClass(rt.tree, 'wbct-mid').length, 1, '两栏布局');
  await click(byClass(rt.tree, 'wbcard-item')[0]);
  assert.equal(byClass(rt.tree, 'wbpanel').length, 0, '详情在右栏而不是面板');
  assert.equal(byClass(rt.tree, 'wbct-detail').length, 1);
  assert.equal(byClass(rt.tree, 'wbct-actbtn').length, 4);
});

test('宽档：分组轨 + 表格 + 详情三栏，窄档才没有表格', async () => {
  const api = makeApi();
  mount('default', api);
  await tick();
  assert.ok(byClass(rt.tree, 'wbct-rail').length >= 1, '分组轨');
  assert.equal(byClass(rt.tree, 'wbct-table').length, 1, '宽档才用表格');
  assert.equal(byClass(rt.tree, 'wbct-table').length && byClass(rt.tree, 'wbct-tablewrap').length, 1);
  const tr = walk(byClass(rt.tree, 'wbct-table')[0]).filter((n) => n.type === 'tr' && n.props && n.props.onClick)[0];
  await click(tr);
  assert.equal(byClass(rt.tree, 'wbct-detail').length, 1);
  assert.equal(byClass(rt.tree, 'wbpanel').length, 0);
});

test('换壳不重发：同一 api 从窄档切中档，列表请求计数不变且详情还在', async () => {
  const api = makeApi();
  mount('narrow', api);
  await tick();
  await click(byClass(rt.tree, 'wbcard-item')[0]);
  assert.equal(byClass(rt.tree, 'wbpanel').length, 1);
  assert.equal(api.stats.list, 1);
  mount('mid', api);
  await tick();
  assert.equal(api.stats.list, 1, '换壳没有重新请求 contacts.list');
  assert.equal(api.stats.groupList, 1, '分组也没有重发');
  assert.equal(byClass(rt.tree, 'wbct-detail').length, 1, '打开的人还在右栏');
  assert.equal(byClass(rt.tree, 'wbpanel').length, 0, '中档不沿用窄档的面板');
});

test('六态：加载失败与锁定都走 StatePanel，空列表给新建入口', async () => {
  const failing = makeApi({ 'contacts.list': async () => { throw new Error('数据库被锁定'); } });
  mount('narrow', failing);
  await tick();
  assert.ok(byClass(rt.tree, 'wbstate').length >= 1, '锁定态');
  assert.ok(text(rt.tree).includes('锁定'));

  const broken = makeApi({ 'contacts.list': async () => { throw new Error('网络已断开'); } });
  mount('narrow', broken);
  await tick();
  assert.ok(text(rt.tree).includes('加载失败'), '错误态');
  assert.ok(byClass(rt.tree, 'wbstate-act').length >= 1, '错误态可重试');

  const empty = makeApi({ 'contacts.list': async () => ({ items: [] }), 'contacts.groupList': async () => ({ items: [] }) });
  mount('narrow', empty);
  await tick();
  assert.ok(text(rt.tree).includes('还没有联系人'), '空态标题');
  assert.ok(byClass(rt.tree, 'wbstate-act').length >= 1, '空态有新建入口');
});
