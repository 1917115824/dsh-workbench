// 刷新链路的回归断言：邮件会话里所有「现在就要新数据」的入口都必须落在共享查询层的
// refetch 上。事故现场：state.cjs 的 refreshList() 调 st.listQ.refresh()，而
// packages/addons/lib/client/query.cjs 的 useQuery 只返回 refetch / invalidate，
// 于是同步、标已读、换账户之后每次都抛 `st.listQ.refresh is not a function`，
// 顶栏下方常驻一条红色错误条。
//
// 这里刻意用两种句柄：一个是按真实契约手写的桩（只有 refetch/invalidate），
// 一个是 createQueryLayer 真的 observe 出来的句柄——后者能顺带证明「句柄上没有 refresh 这个方法」。

import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const root = process.cwd();
const State = require(path.join(root, 'packages/addons/mail/client/views/shell/state.cjs'));
const Query = require(path.join(root, 'packages/addons/lib/client/query.cjs'));

/** 按 useQuery 的真实返回形状造句柄：只有 refetch/invalidate，故意不带 refresh。 */
function handleStub(calls) {
  return {
    key: 'stub::mail.messageList::{}',
    status: 'success',
    loading: false,
    fetching: false,
    data: { items: [], hasMore: false, nextCursor: null },
    error: '',
    updatedAt: 1,
    refetch: function () {
      calls.push('refetch');
      return Promise.resolve();
    },
    invalidate: function () {
      calls.push('invalidate');
      return Promise.resolve();
    },
  };
}

async function settle() {
  await new Promise(function (resolve) { setTimeout(resolve, 0); });
}

test('刷新本地列表走 refetch，不再调用不存在的 refresh', function () {
  const calls = [];
  const st = State.createStore({ call: async function () { return { ok: true, result: {} }; } });
  st.listQ = handleStub(calls);
  st.boxesQ = handleStub(calls);

  // 顶栏「刷新本地列表」按钮与「⋯」菜单都点这一个动作（parts.cjs 的 m.actions.reset）。
  st.actions.reset();
  // 同步完成、写操作完成后走的两条入口。
  st.actions.refreshList();
  st.actions.refreshBoxes();

  assert.deepEqual(calls, ['refetch', 'refetch', 'refetch'], '三处入口都必须 refetch（即时重取）');
  assert.equal(st.notice, null, '刷新是正常动作，不应变成错误提示');
});

test('句柄还没挂上时刷新是安全空操作', function () {
  const st = State.createStore(null);
  assert.doesNotThrow(function () {
    st.actions.refreshList();
    st.actions.refreshBoxes();
  });
});

test('真实查询层句柄上刷新会重发一次请求，且句柄本身没有 refresh', async function () {
  let requests = 0;
  const api = {
    domainId: 'wb-addon-mail',
    call: async function (action) {
      requests += 1;
      return { ok: true, result: { action: action, items: [{ id: 'm' + requests }], hasMore: false } };
    },
  };
  const layer = Query.createQueryLayer();
  layer.bind(api);
  const handle = layer.observe({ action: 'mail.messageList', args: { folder: 'INBOX' } }, { staleTime: 0 });
  assert.equal(typeof handle.refresh, 'undefined', '共享查询层的句柄只有 refetch/invalidate');
  assert.equal(typeof handle.refetch, 'function');

  await handle.retain(); // 首帧取数
  assert.equal(requests, 1);

  const st = State.createStore(api);
  st.listQ = handle;
  st.actions.refreshList();
  await settle();

  assert.equal(requests, 2, 'refetch 应立刻向服务端再取一次，而不是只标脏等下一轮事件');
  assert.equal(st.notice, null);
});
