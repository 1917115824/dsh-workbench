/**
 * 邮件配置：宿主配置中心声明与读取缓存（插件侧兼容 action 已下线）。
 *
 * 配置所有权已交给宿主的统一配置中心（host_config_scheme）：
 * - configDecl() 必须是一份能通过宿主校验的声明（group 存在、uiType/valueType 匹配、
 *   select 有 options、slider 是数字且 default 在范围内）；
 * - 读取走 setup 注入的 api.config（bindHostConfig），首次读缓存、宿主 onChange 后失效；
 * - 7 个 mail.config* 兼容 action 已删除，读写统一由宿主 wb.configCenter* 提供。
 * 旧方案表 mail_config_scheme 已删除，这些用例不再建表。
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DOMAIN,
  bindHostConfig,
  configDecl,
  configState,
  configValues,
  loadConfig,
  onConfigChange,
  unbindHostConfig,
} from '../lib/infra/config.js';
import * as configModule from '../lib/infra/config.js';

const DEFAULTS = {
  'images.remote': true,
  'display.html': true,
  'display.mailTheme': 'original',
  'read.autoSeen': true,
  'list.pageSize': 20,
  'autosync.enabled': true,
  'autosync.onUnlock': true,
  'autosync.mode': 'interval',
  'autosync.intervalSec': 300,
  'autosync.notify': true,
  'debug.fetch': false,
};

// 宿主统一配置中心的句柄替身：values/scheme/onChange，行为对齐 config-center.ts。
function hostApi(values) {
  const state = { values: Object.assign({}, values), changes: [], listeners: [], scheme: null, unsubscribed: 0, reads: 0 };
  return {
    state,
    api: {
      config: {
        domain: DOMAIN,
        values() {
          state.reads += 1;
          return Object.assign({}, state.values);
        },
        scheme() {
          return state.scheme;
        },
        onChange(cb) {
          state.listeners.push(cb);
          return () => {
            state.unsubscribed += 1;
            const index = state.listeners.indexOf(cb);
            if (index >= 0) state.listeners.splice(index, 1);
          };
        },
      },
    },
    emit(reason, itemKeys) {
      for (const cb of state.listeners.slice()) cb({ reason: reason, itemKeys: itemKeys });
    },
  };
}

test('configDecl 是一份能通过宿主校验的声明', () => {
  const decl = configDecl();
  assert.ok(Array.isArray(decl.groups) && decl.groups.length > 0, 'groups 不能为空');
  assert.ok(Array.isArray(decl.items) && decl.items.length > 0, 'items 不能为空');

  const groupKeys = decl.groups.map((g) => g.key);
  assert.deepEqual(groupKeys, ['images', 'display', 'read', 'list', 'autosync', 'debug']);
  assert.equal(new Set(groupKeys).size, groupKeys.length, 'group key 必须唯一');
  for (const group of decl.groups) {
    assert.ok(group.key, 'group key 不能为空');
    assert.ok(group.title, group.key + ' 需要 title');
  }

  const itemKeys = decl.items.map((item) => item.key);
  assert.deepEqual(itemKeys, Object.keys(DEFAULTS));
  assert.equal(new Set(itemKeys).size, itemKeys.length, 'item key 必须唯一');
  const UI_TYPES = ['switch', 'slider', 'input', 'textarea', 'select', 'multiselect', 'modules'];
  const VALUE_TYPES = ['boolean', 'number', 'string', 'string[]'];
  for (const [index, item] of decl.items.entries()) {
    assert.ok(item.key, 'item key 不能为空');
    assert.ok(item.name, item.key + ' 需要 name');
    assert.ok(groupKeys.includes(item.group), item.key + ' 的 group 不存在的：' + item.group);
    assert.ok(UI_TYPES.includes(item.uiType), item.key + ' 的 uiType 不受支持：' + item.uiType);
    assert.ok(VALUE_TYPES.includes(item.valueType), item.key + ' 的 valueType 不受支持：' + item.valueType);
    assert.equal(item.order, index, item.key + ' 的 order 应等于声明顺序');
    assert.notEqual(item.default, undefined, item.key + ' 需要 default');
    assert.equal(typeof item.default, item.valueType === 'boolean' ? 'boolean' : item.valueType, item.key + ' 的 default 与 valueType 不一致');

    if (item.uiType === 'switch') assert.equal(item.valueType, 'boolean', item.key + ' 的 switch 必须是 boolean');
    if (item.uiType === 'slider') {
      assert.equal(item.valueType, 'number', item.key + ' 的 slider 必须是 number');
      assert.equal(typeof item.min, 'number', item.key + ' 的 slider 需要 min');
      assert.equal(typeof item.max, 'number', item.key + ' 的 slider 需要 max');
      assert.ok(item.default >= item.min && item.default <= item.max, item.key + ' 的 default 越界');
      assert.equal(item.step, 1, item.key + ' 的 slider 按整数步长');
    }
    if (item.uiType === 'select') {
      assert.equal(item.valueType, 'string', item.key + ' 的 select 必须是 string');
      assert.ok(Array.isArray(item.options) && item.options.length > 0, item.key + ' 的 select 需要 options');
      for (const option of item.options) {
        assert.equal(typeof option.value, 'string', item.key + ' 的 option.value 必须是 string');
        assert.ok(option.label, item.key + ' 的 option 需要 label');
      }
      assert.ok(item.options.some((option) => option.value === item.default), item.key + ' 的 default 不在 options 里');
    }
  }

  const pageSize = decl.items.find((item) => item.key === 'list.pageSize');
  assert.deepEqual([pageSize.uiType, pageSize.valueType, pageSize.min, pageSize.max], ['slider', 'number', 10, 50]);
  const mode = decl.items.find((item) => item.key === 'autosync.mode');
  assert.deepEqual(mode.options, [
    { value: 'interval', label: '定时循环' },
    { value: 'idle', label: 'IMAP 推送' },
  ]);
  // 本插件的 multi 是单选枚举，映射成 select 而不是 multiselect（值不是数组）。
  assert.equal(mode.valueType, 'string');
});

test('没接宿主时按默认值继续，不碰数据库', () => {
  unbindHostConfig();
  const loaded = loadConfig();
  assert.deepEqual(loaded.values, DEFAULTS);
  assert.deepEqual(loaded.overrides, {});
  assert.deepEqual(loaded.warnings, []);
  assert.equal(loaded.scheme, null);
  assert.equal(configValues()['list.pageSize'], 20);
  const state = configState();
  assert.equal(state.domain, DOMAIN);
  assert.equal(state.table, undefined, '旧 table 字段应已退场');
  assert.equal(state.schemes, undefined, '旧 schemes 字段应已退场');
});

test('读取走 api.config.values()：合并默认值、只读一次、返回拷贝', () => {
  const host = hostApi({ 'images.remote': false, 'list.pageSize': 30 });
  bindHostConfig(host.api);
  try {
    const first = loadConfig();
    assert.equal(first.values['images.remote'], false);
    assert.equal(first.values['list.pageSize'], 30);
    assert.equal(first.values['debug.fetch'], false);
    assert.deepEqual(first.overrides, { 'images.remote': false, 'list.pageSize': 30 });
    assert.equal(host.state.reads, 1, '首次读之后就应命中缓存');

    const second = configValues();
    assert.equal(host.state.reads, 1, '未收到宿主变更前不应重复读');
    second['list.pageSize'] = 999;
    assert.equal(configValues()['list.pageSize'], 30, '调用方改返回值不应污染缓存');

    // 宿主没有声明的键不许漏进来。
    host.state.values['nope'] = 1;
    host.emit('set', ['nope']);
    assert.equal(configValues()['nope'], undefined);
  } finally {
    unbindHostConfig();
  }
});

test('宿主 onChange 后缓存失效并广播配置项', () => {
  const host = hostApi({ 'images.remote': true });
  const seen = [];
  const off = onConfigChange((changed) => seen.push(changed));
  bindHostConfig(host.api);
  try {
    assert.equal(configValues()['images.remote'], true);
    host.state.values['images.remote'] = false;
    host.emit('set', ['images.remote']);
    assert.equal(configValues()['images.remote'], false, '宿主变更后必须重新读');
    assert.equal(host.state.reads, 2, '缓存失效后下一次读取才回源');
    assert.deepEqual(seen, [['images.remote']]);
  } finally {
    off();
    unbindHostConfig();
  }
});

test('当前方案从宿主句柄读，解绑后退订并回默认值', () => {
  const host = hostApi({ 'autosync.intervalSec': 900 });
  host.state.scheme = { id: 'cs_1', name: '工作时间' };
  bindHostConfig(host.api);
  const scheme = loadConfig().scheme;
  assert.deepEqual(scheme, { id: 'cs_1', name: '工作时间' });

  unbindHostConfig();
  assert.equal(host.state.unsubscribed, 1, '解绑必须退订宿主通知');
  assert.equal(configValues()['autosync.intervalSec'], 300, '解绑后回默认值');
});

test('兼容配置 action 已彻底下线', () => {
  assert.equal(typeof configModule.registerConfigActions, 'undefined', '不应再导出 registerConfigActions');
  assert.equal(typeof configModule.configDomainId, 'undefined', '不应再导出 configDomainId');
});
