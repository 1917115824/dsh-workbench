// 分组 / 导入导出 / 设置的真注册与真渲染：四档分组壳、两档导入导出与设置。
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
const tick = async () => { await new Promise((r) => setTimeout(r, 0)); rt.rerender(); await new Promise((r) => setTimeout(r, 0)); rt.rerender(); };
const click = async (node) => {
  if (!node || !node.props || typeof node.props.onClick !== 'function') throw new Error('不可点击的节点');
  await node.props.onClick({ currentTarget: node, target: node, preventDefault() {}, stopPropagation() {} });
  await tick();
};
const viewOf = (id) => addon.views.find((v) => v.id === id);

const GROUPS = [{ id: 'g1', name: '同学', color: '#7c9cff', count: 2 }, { id: 'g2', name: '合作方', count: 1 }];
const MEMBERS = [{ id: 'c1', name: '张伟', fields: [{ id: 'f1', kind: 'phone', value: '13800000001' }] }, { id: 'c2', name: '李娜', fields: [] }];

function makeApi() {
  const stats = { groupList: 0, list: 0, created: 0, deleted: 0, exported: 0, imported: 0 };
  return {
    stats,
    async call(name) {
      if (name === 'contacts.groupList') { stats.groupList += 1; return { items: GROUPS }; }
      if (name === 'contacts.list') { stats.list += 1; return { items: MEMBERS }; }
      if (name === 'contacts.groupCreate') { stats.created += 1; return {}; }
      if (name === 'contacts.groupDelete') { stats.deleted += 1; return {}; }
      if (name === 'contacts.exportVcf') { stats.exported += 1; return { vcf: 'BEGIN:VCARD\nEND:VCARD', count: 2 }; }
      if (name === 'contacts.importVcf') { stats.imported += 1; return { imported: 2, skipped: 0 }; }
      if (name === 'contacts.status') return { contacts: 3, groups: 2, fields: 5 };
      return {};
    },
  };
}

function mount(view, variantId, api) {
  const v = viewOf(view);
  const comp = variantId === 'default' ? v.component : v.display.find((d) => d.id === variantId).component;
  rt.frames.length = 0;
  rt.frameIdx = 0;
  const props = { api, lang: 'zh', viewParams: {} };
  if (variantId !== 'default') props.variant = variantId;
  return rt.mount(comp, props);
}

test('分组声明：三档 + 宽档兜底，四个组件互不相同', () => {
  const view = viewOf('groups');
  assert.deepEqual(view.display.map((d) => d.id), ['mid', 'compact', 'narrow']);
  assert.deepEqual(view.display.map((d) => d.when.maxWidth), [899, 759, 519]);
  assert.equal(new Set([view.component].concat(view.display.map((d) => d.component))).size, 4);
  assert.equal(D.resolveVariant(view, { width: 390, height: 844 }).id, 'narrow');
  assert.equal(D.resolveVariant(view, { width: 500, height: 1200 }).id, 'narrow');
  assert.equal(D.resolveVariant(view, { width: 700, height: 900 }).id, 'compact');
  assert.equal(D.resolveVariant(view, { width: 834, height: 1112 }).id, 'mid');
});

test('分组窄档：单列分组卡，点卡进成员全屏页，删除在卡内二次确认', async () => {
  const api = makeApi();
  mount('groups', 'narrow', api);
  await tick();
  assert.equal(byClass(rt.tree, 'wbct-groupname').length, 2, '两个分组');
  assert.equal(byClass(rt.tree, 'wbct-table').length, 0, '窄档不渲染表');
  assert.ok(textOf(rt.tree).includes('2 人'), '人数可见');
  await click(byClass(rt.tree, 'wbcard-item')[0]);
  assert.equal(byClass(rt.tree, 'wbpanel').length, 1, '成员全屏页');
  assert.ok(textOf(rt.tree).includes('张伟'), '成员在页内');
  await click(byAria(rt.tree, '返回')[0]);
  assert.equal(byClass(rt.tree, 'wbpanel').length, 0);
  await click(byAria(rt.tree, '删除分组 同学')[0]);
  assert.ok(textOf(rt.tree).includes('不会删除联系人'), '说明删除影响');
  await click(byClass(rt.tree, 'wbct-confirm-acts')[0].children[1]);
  await tick();
  assert.equal(api.stats.deleted, 1, '确认后才发删除请求');
});

test('分组紧凑档：新建表单常驻，卡片密度更高', async () => {
  const api = makeApi();
  mount('groups', 'compact', api);
  await tick();
  assert.equal(byClass(rt.tree, 'wbct-group-form').length, 1, '表单在首屏');
  assert.equal(byClass(rt.tree, 'wbcard').length, 2);
  assert.ok(byClass(rt.tree, 'wbcard-item').length === 2);
});

test('分组中档：左选右看，不跳页', async () => {
  const api = makeApi();
  mount('groups', 'mid', api);
  await tick();
  await click(byClass(rt.tree, 'wbct-grouplink')[0]);
  assert.equal(byClass(rt.tree, 'wbpanel').length, 0, '不压面板');
  assert.equal(byClass(rt.tree, 'wbct-table').length, 1, '右栏成员表');
  assert.ok(textOf(rt.tree).includes('张伟'));
});

test('分组宽档：分组表 + 成员表，窄档才没有表', async () => {
  const api = makeApi();
  mount('groups', 'default', api);
  await tick();
  assert.equal(byClass(rt.tree, 'wbct-table').length, 1, '左侧分组表');
  const row = byClass(rt.tree, 'wbct-table')[0] && walk(rt.tree).filter((n) => n.type === 'tr' && n.props && n.props.onClick)[0];
  await click(row);
  assert.equal(byClass(rt.tree, 'wbct-table').length, 2, '成员表出现');
});

test('导入导出窄档：一屏一步，导出后给出备份文本', async () => {
  const api = makeApi();
  mount('importExport', 'narrow', api);
  await tick();
  assert.equal(byClass(rt.tree, 'wbct-choice').length, 2, '先选方向');
  await click(byClass(rt.tree, 'wbct-choice')[1]);
  assert.equal(api.stats.exported, 1);
  assert.ok(byClass(rt.tree, 'wbct-code').length >= 1, '结果文本就地展示');
  assert.equal(byClass(rt.tree, 'wbct-wide-two').length, 0, '窄档不摆双栏');
});

test('设置窄档：三张统计卡而不是桌面两栏', async () => {
  const api = makeApi();
  mount('config', 'narrow', api);
  await tick();
  assert.equal(byClass(rt.tree, 'wbct-kpi').length, 3);
  assert.equal(byClass(rt.tree, 'wbct-wide-two').length, 0);
});
