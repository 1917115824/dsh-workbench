'use strict';
const C = require('./common.cjs');
const M = require('./compose-model.cjs');
const Editor = require('../views/compose.cjs').Editor;
const iconLabel = require('../../../lib/icon-label.cjs');
const GLYPHS = require('./icons.cjs').ICONS;
const icons = { reply: GLYPHS.reply, replyAll: GLYPHS['reply-all'], forward: GLYPHS.forward };

// footer 的发送键与正文编辑器分属两棵 React 树（编辑器在面板 render 里，按钮在 panel.footer 里），
// 用一份极小的订阅式存储把 busy / status / send 对齐，不把 Editor 的内部状态整份提升出去。
function createFooterStore() {
  let value = { busy: false, status: '', send: () => {}, save: () => {} };
  const listeners = new Set();
  return {
    get: () => value,
    subscribe: fn => { listeners.add(fn); return () => { listeners.delete(fn); }; },
    publish: next => { value = Object.assign({}, value, next); listeners.forEach(fn => fn()); },
  };
}

function ComposeFooter(p) {
  const { h, React: R, store } = p;
  const state = R.useSyncExternalStore(store.subscribe, store.get);
  return h('div', { className: 'wbml-compose-foot' },
    h('span', { className: 'wbml-muted', role: 'status' }, state.status || ''),
    h(C.Btn, { h, disabled: state.busy, onClick: state.save }, '保存草稿'),
    h(C.Btn, { h, kind: 'primary', disabled: state.busy, onClick: state.send }, state.busy ? '处理中…' : '发送'));
}

module.exports = function ReplyTools(p) {
  const { React: R, h, api, message: m, panels } = p;
  const accounts = C.useLoad(R, api, 'mail.accountList', {}, []);
  const [mode, setMode] = R.useState(''), [sent, setSent] = R.useState('');
  const rows = accounts.data && accounts.data.items || [];
  const owner = rows.some(a => a.id === m.accountId);
  // 屏式壳（紧凑/窄档）把回复/转发做成整屏面板：详情留在面板下面，返回时回到原文而不是列表。
  // 判定只看调用方有没有给面板栈——壳自己知道要不要屏式面板，这里不再读 variant，
  // 也不按宽度推断。面板栈缺失（单测或预览里没传）时退回内联编辑器。

  const initial = mode && M.initial(mode, m, p.body || '', rows);
  function start(v) {
    setSent('');
    if (!panels) { setMode(v); return; }
    // 草稿 initial 只在推面板时求值一次：放渲染里会在面板每次重绘时重算主题与收件人。
    const draft = M.initial(v, m, p.body || '', rows);
    const store = createFooterStore();
    panels.push({
      id: 'mail-compose-' + v,
      kind: 'full',
      title: M.labels[v],
      render: () => h(Editor, Object.assign({}, p, {
        key: draft.key,
        draftKey: draft.key,
        initial: draft,
        accounts: rows,
        footerStore: store,
        hideActions: true,
        onSent: outcome => { setSent(outcome); panels.pop(); },
      })),
      footer: () => h(ComposeFooter, { h, React: R, store }),
    });
  }
  return h('section', null,
    h('div', { className: 'wbml-actions' },
      Object.keys(icons).map(v => h(C.Btn, { key: v, h, disabled: !owner || (v === 'forward' && !p.bodyReady), onClick: () => start(v) },
        iconLabel(h, icons[v], M.labels[v]))),
      mode ? h(C.Btn, { h, onClick: () => setMode('') }, '收起草稿') : null),
    h(C.Notice, { h, kind: 'error', text: accounts.error }), h(C.Notice, { h, kind: 'ok', text: sent }),
    initial ? h(Editor, Object.assign({}, p, {
      key: initial.key, draftKey: initial.key, initial, accounts: rows,
      onSent: outcome => { setMode(''); setSent(outcome); },
    })) : null);
};
module.exports.createFooterStore = createFooterStore;
module.exports.ComposeFooter = ComposeFooter;
