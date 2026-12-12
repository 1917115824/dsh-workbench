"use strict";

/**
 * 消息页唯一的入口 hook：把会话状态接到 React 上，并负责重挂后的恢复。
 *
 * 查询、状态订阅、位置与选中恢复都在这里；壳只拿模型去画，不自己取数、不自己存状态。
 * 数据请求统一走共享查询层（缓存 + mail.synced 失效），换壳重挂时命中缓存就不再发请求。
 */

var Created = require("./state.cjs");
var createStore = Created.createStore;
// 取景与订阅都走 state.cjs 的同一份实现：壳不认识 store 字段，只认这几个读法。
var subscribe = Created.subscribe;
var accountsOf = Created.accountsOf;
var foldersOf = Created.foldersOf;
var resultOf = Created.resultOf;
var itemsOf = Created.itemsOf;
var currentOf = Created.currentOf;
var C = require("../../ui/common.cjs");
var Query = require("../../../../lib/client/query.cjs");
var Reader = require("../reader-context.cjs");
var prefsApi = require("../prefs.cjs");
var bulkMod = require("../bulk.cjs");

// 宿主 apiFor 按插件 id 缓存 api 对象，跨挂载是同一个引用；测试里每个用例新建 api，
// 于是「按 api 弱引用」既保证换壳共享，又不会把上一个用例的状态带进下一个。
var byApi = new WeakMap();
var detached = null;

function sessionFor(api) {
  if (!api || (typeof api !== "object" && typeof api !== "function")) {
    if (!detached) detached = createStore(null);
    return detached;
  }
  var st = byApi.get(api);
  if (!st) {
    st = createStore(api);
    byApi.set(api, st);
  }
  return st;
}

/* ---------- 壳共用的 hook：把 store 接到 React 上，并处理「重挂后接着看」 ---------- */

function useSession(React, st) {
  var setTick = React.useState(0)[1];
  React.useEffect(function () {
    return subscribe(st, function () {
      setTick(function (n) {
        return n + 1;
      });
    });
  }, []);
}

function buildModel(props, st) {
  var result = resultOf(st);
  var items = itemsOf(st);
  var current = currentOf(st);
  var state = st.bodyState || {};
  var accs = accountsOf(st);
  var folders = foldersOf(st);
  var order = (st.reading && st.reading.order) || [];
  var localOnly = folders.some(function (f) {
    return f.name === st.folder && f.localOnly;
  });
  var canSync = !!st.accountId;
  // 共享左栏只认成对的 [值, setter]（见 mail-rail.cjs）：这里把 store 的字段接成同一形状，
  // 壳与抽屉拿到的是同一份数据，抽屉里改筛选与宽档左栏改筛选走同一条动作。
  function pair(value, field, setter) {
    return [value, setter || function (v) { st.actions.set(field, v); }];
  }
  return {
    props: props,
    h: props.h,
    React: props.React,
    api: props.api,
    lang: props.lang || "zh",
    title: props.title,
    Slot: props.Slot,
    prefs: st.prefs,
    st: st,
    panels: st.panels,
    actions: st.actions,
    pairs: {
      accountId: pair(st.accountId, "accountId"),
      folder: pair(st.folder, "folder"),
      unified: pair(st.unified, "unified"),
      search: pair(st.search, "search"),
      q: pair(st.q, "q"),
      unseen: pair(st.unseen, "unseen"),
      target: pair(st.target, "target"),
      remote: pair(st.remote, "remote", st.actions.setRemote),
      // 同步中不可再改：共享左栏会用 busy[0] 禁用同步按钮，setter 不存在时它不会写值。
      busy: [st.busy, null],
    },
    // 数据
    result: result,
    items: items,
    current: current,
    bodyState: state,
    bodyData: state.data || {},
    accounts: accs,
    folders: folders,
    // 筛选
    accountId: st.accountId,
    folder: st.folder,
    unified: st.unified,
    search: st.search,
    q: st.q,
    unseen: st.unseen,
    tokens: st.tokens,
    page: st.tokens.length + 1,
    server: st.server,
    remote: st.remote,
    // 能力判断
    canSync: canSync,
    localOnly: localOnly,
    canRemote: canSync && !localOnly,
    names: Array.from(
      new Set(
        ["INBOX"].concat(
          folders.map(function (f) {
            return f.name;
          }),
        ),
      ),
    ),
    // 阅读
    busy: st.busy,
    target: st.target,
    notice: st.notice,
    hidden: st.hidden,
    selecting: st.selecting,
    attachmentUpdates: st.attachmentUpdates,
    expanded: st.expanded,
    archiveBox: st.actions.archiveBox(),
    previous: current ? Reader.neighbor(order, items, current.id, -1) : null,
    next: current ? Reader.neighbor(order, items, current.id, 1) : null,
    errors: [st.accountsQ && st.accountsQ.error, st.boxesQ && st.boxesQ.error].filter(Boolean).join("；"),
  };
}

/**
 * 消息页唯一的入口 hook：查询、状态订阅、重挂后的恢复都在这里，壳只拿模型去画。
 */
function useMessages(props) {
  var React = props.React;
  var api = props.api;
  var st = sessionFor(api);
  st.lang = props.lang || "zh";
  st.Slot = props.Slot || null;
  st.viewParams = props.viewParams || {};
  var prefs = prefsApi.usePrefs(React, api);
  st.prefs = prefs;
  st.pageSize = prefs.pageSize || 20;
  useSession(React, st);
  var accounts = Query.useQuery(React, api, {
    action: "mail.accountList",
    args: {},
    // 重挂不重取：账户与文件夹是低频变化的数据，取一次够几屏用。
    staleTime: 60 * 1000,
  });
  var boxes = Query.useQuery(React, api, {
    action: "mail.mailboxList",
    args: { accountId: st.accountId || undefined },
    staleTime: 60 * 1000,
  });
  st.accountsQ = accounts;
  st.boxesQ = boxes;
  var list = Query.useQuery(React, api, {
    action: "mail.messageList",
    args: {
      accountId: st.accountId || undefined,
      mailbox: st.folder || undefined,
      unifiedInbox: !st.accountId && st.unified,
      q: st.q,
      unread: st.unseen,
      limit: st.pageSize,
      cursor: st.tokens[st.tokens.length - 1],
    },
    // 后台同步抓到新信只失效「当前账户 + 当前文件夹」这一条，不整页重取。
    invalidateOn: [
      {
        event: "mail.synced",
        match: function (data, args) {
          var evt = data || {};
          if (evt.accountId && args.accountId && evt.accountId !== args.accountId) return false;
          var box = String(args.mailbox || "INBOX").toUpperCase();
          if (!args.unifiedInbox && evt.mailbox && String(evt.mailbox).toUpperCase() !== box) return false;
          return true;
        },
      },
    ],
    // 换壳时列表数据直接从缓存出；刷新/翻页/筛选变化本来就会换键或显式 refetch。
    staleTime: 15 * 1000,
  });
  st.listQ = list;
  var model = buildModel(props, st);

  // 批量选择仍是壳内的瞬时态（退出选择模式不跨档保留），但动作与筛选范围在这里统一接线。
  var bulkScope = bulkMod.createBulkScope({
    call: function (action, args) {
      return C.call(api, action, args);
    },
    accountId: st.accountId,
    folder: st.folder,
    unified: !st.accountId && st.unified,
    q: st.q,
    unread: st.unseen,
    serverActive: !!st.server,
  });
  var bulk = bulkMod.useBulk({
    React: React,
    h: props.h,
    api: api,
    accounts: model.accounts,
    items: model.items,
    scope: bulkScope.scope,
    filterArgs: bulkScope.filterArgs,
    fetchAll: bulkScope.fetchAll,
    canSelectAll: bulkScope.canSelectAll,
    selectAllReason: bulkScope.selectAllReason,
    archiveBox: st.actions.archiveBox(),
    blocked: !!(st.busy || model.result.loading || model.result.error || model.current),
    onHide: st.actions.hide,
    onRestore: st.actions.unhide,
    refresh: function (kind, ids) {
      st.actions.refreshList();
      if (st.server && st.server.data) st.server = bulkMod.updateSearch(st.server, kind, ids, st.unseen);
    },
  });
  st.selecting = !!bulk.selecting;
  model.bulk = bulk;

  // 选中邮件要等列表真的回来再打开：直接打开会把「展开那封」变成一次远程 messageGet 空跑。
  React.useEffect(function () {
    if (st.restoredSel) return;
    if (model.result.loading || !model.items.length) return;
    st.restoredSel = true;
    if (!st.restoreSelId) return;
    var hit = model.items.filter(function (m) {
      return m.id === st.restoreSelId;
    })[0];
    if (hit) st.actions.open(hit, false);
  }, [model.result.loading, model.items.length]);

  // 跨插件跳转的 messageId 只在第一次见到时打开。
  var deepId = props.viewParams && props.viewParams.messageId ? String(props.viewParams.messageId) : "";
  React.useEffect(
    function () {
      if (deepId) st.actions.openDeep(deepId);
    },
    [deepId],
  );

  // 回到列表时把焦点与滚动还给摘下去的那一封（宽档与窄档共用一份实现）。
  (React.useLayoutEffect || React.useEffect)(function () {
    if (!st.returning || model.current || model.result.loading) return;
    Reader.restore(st.pane, st.returning);
    if (!st.busy) st.returning = null;
  }, [model.current, model.result.loading, st.busy]);

  // 列表首次回来时恢复滚动位置；每个壳挂载各恢复一次（ref 随壳重挂清零）。
  var scrollDone = React.useRef(false);
  React.useEffect(
    function () {
      if (scrollDone.current || !model.items.length || !st.listBody) return;
      scrollDone.current = true;
      if (st.listScroll > 0) st.listBody.scrollTop = st.listScroll;
    },
    [model.items.length],
  );

  // 新一页数据回来时，把已经不在结果里的乐观隐藏项清掉。
  (React.useLayoutEffect || React.useEffect)(function () {
    var ids = new Set(((model.result.data && model.result.data.items) || []).map(function (m) {
      return m.id;
    }));
    var changed = false;
    var next = {};
    Object.keys(st.hidden).forEach(function (id) {
      if (ids.has(id)) next[id] = true;
      else changed = true;
    });
    if (changed) st.hidden = next;
  }, [model.result.data]);

  // 筛选、翻页、选中变化各写一次快照。分页游标是服务端不透明字符串，快照只存页数，
  // 所以页码不恢复——记在汇报里，不假装能还。
  React.useEffect(function () {
    st.actions.savePosition();
  }, [st.accountId, st.folder, st.unified, st.q, st.unseen, st.tokens.length, model.current && model.current.id]);

  return model;
}

module.exports = {
  useMessages: useMessages,
  sessionFor: sessionFor,
  isUnread: Created.isUnread,
  sender: Created.sender,
  senderDetail: Created.senderDetail,
  POSITION_KEY: Created.POSITION_KEY,
};
