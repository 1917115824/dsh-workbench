"use strict";

/**
 * 邮件消息页的会话状态：所有形态壳共享的唯一一份状态与动作。
 *
 * 形态变体由宿主按视口裁决（见 client.src.cjs 的 views[].display）。换档时命中的壳是不同的
 * 组件，React 会把整棵子树卸载重挂——所以「当前账户、文件夹、搜索词、分页游标、选中邮件、
 * 正文缓存、滚动位置、面板栈」都必须落在壳之外，否则每跨一档就重发一轮请求、丢掉选中。
 *
 * 这份 store 挂在模块级、按 api 实例弱引用（宿主的 apiFor 有缓存，跨挂载是同一个对象）；
 * 壳只读它、只调它的动作，自己不留状态。
 */

var C = require("../../ui/common.cjs");
// 面板栈（抽屉）由共享件提供：后进先出、遮罩、焦点归还、滚动锁都在里面。
var PS = require("../../../../lib/panel-host.cjs");
var Reader = require("../reader-context.cjs");
var prefsApi = require("../prefs.cjs");

// 位置快照只记 id 与数字：换档、切到写信再回来都不该丢筛选与选中。
// 放 sessionStorage 而不是本地库：关掉标签页就没了，换设备更不会带上任何邮件线索。
var POSITION_KEY = "wbml.pos";
var POSITION_MAX_AGE = 3600 * 1000;

function positionStorage() {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage || null; // 隐私模式下连取这个属性都可能抛
  } catch (e) {
    return null;
  }
}

function readPosition() {
  var store = positionStorage();
  if (!store) return null;
  try {
    var value = JSON.parse(store.getItem(POSITION_KEY) || "null");
    if (!value || typeof value !== "object") return null;
    if (!value.at || Date.now() - Number(value.at) > POSITION_MAX_AGE) return null; // 超过一小时就当没记
    return value;
  } catch (e) {
    return null;
  }
}

function writePosition(value) {
  var store = positionStorage();
  if (!store) return;
  try {
    store.setItem(POSITION_KEY, JSON.stringify(Object.assign({}, value, { at: Date.now() })));
  } catch (e) {
    // 写不进去不影响收发，静默跳过。
  }
}

function isUnread(m) {
  return !/\\Seen/.test(String(m.flags || ""));
}

function sender(m) {
  return m.fromName || m.from || "未知发件人";
}

function senderDetail(m) {
  return m.from && m.fromName && m.from !== m.fromName ? m.fromName + " <" + m.from + ">" : sender(m);
}

/* ---------- store 本体 ---------- */

function emit(st) {
  var listeners = st.listeners.slice();
  for (var i = 0; i < listeners.length; i++) {
    try {
      listeners[i](st);
    } catch (e) {
      // 单个订阅者出错不能拖垮状态机，否则一次渲染异常就再也刷不动。
    }
  }
}

function subscribe(st, fn) {
  st.listeners.push(fn);
  return function () {
    var i = st.listeners.indexOf(fn);
    if (i >= 0) st.listeners.splice(i, 1);
  };
}

function accountsOf(st) {
  return (st.accountsQ && st.accountsQ.data && st.accountsQ.data.items) || [];
}

function foldersOf(st) {
  return (st.boxesQ && st.boxesQ.data && st.boxesQ.data.items) || [];
}

// 服务器搜索结果优先：它是另一份（可能被截断的）结果集，本地列表暂时不显示。
function resultOf(st) {
  return st.server || st.listQ || { loading: true, data: null, error: "" };
}

function itemsOf(st) {
  var result = resultOf(st);
  var raw = (result.data && result.data.items) || [];
  return raw.filter(function (m) {
    return !st.hidden[m.id];
  });
}

function currentOf(st) {
  return st.message;
}

function createStore(api) {
  var saved = readPosition() || {};
  var st = {
    api: api,
    // —— 渲染上下文（每次渲染由 useMessages 写回）——
    lang: "zh",
    Slot: null,
    viewParams: {},
    prefs: prefsApi.PREFS,
    pageSize: 20,
    accountsQ: null,
    boxesQ: null,
    listQ: null,
    // —— 筛选与位置 ——
    accountId: saved.accountId || "",
    folder: saved.folder || (saved.accountId ? "INBOX" : ""),
    unified: true,
    search: saved.q || "",
    q: saved.q || "",
    unseen: !!saved.unseen,
    tokens: [],
    server: null,
    // —— 阅读 ——
    selId: "",
    message: null,
    bodyState: {},
    target: "",
    expanded: false,
    busy: false,
    remote: null,
    notice: null,
    hidden: {},
    selecting: false,
    attachmentUpdates: new Map(),
    upgraded: new Set(),
    // —— 换壳时要接着用的东西 ——
    listScroll: Number(saved.listScroll) || 0,
    restoreSelId: saved.selId || "",
    restoredSel: false,
    deepDone: "",
    pane: null,
    listBody: null,
    reading: null,
    returning: null,
    panels: PS.createStore(),
    // —— 竞态守卫 ——
    generation: 0,
    selected: 0,
    busyRef: false,
    listeners: [],
    actions: null,
  };

  function report(e) {
    st.notice = { kind: "error", text: C.errText(e) };
  }

  // 刷新统一走共享查询层（packages/addons/lib/client/query.cjs 的 useQuery）的既有契约：
  // 句柄只有 refetch / invalidate，没有 refresh。这里是「写完之后当前数据已经过期，现在就要新值」，
  // 所以用 refetch（立即重取，重取期间保留上一份数据，页面不闪空）；
  // invalidate 只把查询标脏，等下一轮事件或重新订阅才取数，替代不了这里的即时刷新。
  function refreshList() {
    if (st.listQ) st.listQ.refetch();
  }

  function refreshBoxes() {
    if (st.boxesQ) st.boxesQ.refetch();
  }

  function closeReader() {
    st.expanded = false;
    st.reading = null;
    st.returning = null;
    st.selected++;
    st.selId = "";
    st.message = null;
    st.target = "";
    st.bodyState = {};
  }

  function back() {
    var savedReading = st.reading;
    closeReader();
    st.returning = savedReading;
    emit(st);
  }

  function reset() {
    st.server = null;
    closeReader();
    st.tokens = [];
    st.message = null;
    emit(st);
  }

  function changeFolder(value) {
    st.generation++;
    st.busyRef = false;
    st.busy = false;
    st.remote = null;
    st.folder = value;
    reset();
  }

  function setAccount(value) {
    // 换账户等于换一份列表：文件夹回到 INBOX、游标与选中全部作废（旧实现靠 key 重挂达到同样效果）。
    st.accountId = value;
    st.folder = value ? "INBOX" : "";
    st.remote = null;
    reset();
  }

  function open(m, continuing) {
    if (st.selecting || st.busy) return;
    if (!continuing || !st.reading) st.reading = Reader.capture(st.pane, itemsOf(st), m.id);
    st.returning = null;
    st.target = "";
    var rev = ++st.selected;
    st.selId = m.id;
    st.message = m;
    st.bodyState = { loading: true };
    // 「展开阅读」是这个视图的阅读方式而不是某一封的属性：上一封/下一封接着用，换走才复位。
    if (!continuing) st.expanded = false;
    emit(st);
    C.call(st.api, "mail.messageGet", { id: m.id })
      .then(function (d) {
        if (rev !== st.selected) return;
        st.message = Object.assign({}, m, d);
        emit(st);
        loadBody(st.message, false, rev);
        if (st.prefs["read.autoSeen"] !== false && isUnread(d) && d.uid > 0) {
          mutate("mail.messageMarkRead", { id: d.id, read: true }, false, rev);
        }
      })
      .catch(function (e) {
        if (rev !== st.selected) return;
        st.bodyState = { error: C.errText(e) };
        emit(st);
      });
  }

  function loadBody(m, force, rev) {
    st.bodyState = { loading: true };
    emit(st);
    C.call(st.api, "mail.messageBody", { id: m.id, force: !!force })
      .then(function (r) {
        if (rev !== st.selected) return;
        if (!r || r.ok === false) throw new Error((r && r.message) || "正文下载失败");
        if (Array.isArray(r.attachments)) {
          st.attachmentUpdates.set(m.id, {
            hasAttachment: r.attachments.length > 0,
            attachmentName: r.attachments[0] ? r.attachments[0].filename || "" : "",
          });
        }
        st.bodyState = { data: r };
        emit(st);
        // 老缓存只有纯文本（htmlStale）：静默补拉一次富文本，失败时保留已显示的纯文本。
        if (!force && r && r.htmlStale && !st.upgraded.has(m.id)) {
          st.upgraded.add(m.id);
          loadBody(m, true, rev);
        }
      })
      .catch(function (e) {
        if (rev !== st.selected) return;
        st.bodyState = { error: C.errText(e) };
        emit(st);
      });
  }

  function mutate(action, args, leave, rev) {
    if (st.busyRef) return;
    var epoch = st.generation;
    st.busyRef = true;
    st.busy = true;
    emit(st);
    C.call(st.api, action, args)
      .then(function () {
        if (epoch !== st.generation) return;
        refreshList();
        if (rev !== st.selected) return;
        if (leave) {
          back();
          return;
        }
        if (!st.message) return;
        var flags = String(st.message.flags || "").replace(/\\Seen\b/gi, "").replace(/\\Flagged\b/gi, "").trim();
        if (action === "mail.messageMarkRead" && args.read) flags = (flags + " \\Seen").trim();
        if (action === "mail.messageStar" && args.star) flags = (flags + " \\Flagged").trim();
        st.message = Object.assign({}, st.message, { flags: flags });
        emit(st);
      })
      .catch(function (e) {
        if (epoch === st.generation) {
          report(e);
          emit(st);
        }
      })
      .finally(function () {
        if (epoch !== st.generation) return;
        st.busyRef = false;
        st.busy = false;
        emit(st);
      });
  }

  /** 星标/取消星标：走与已读同一条串行写链路，结束后只刷新本地列表。 */
  function star(m, on) {
    if (!m || !m.id) return;
    return mutate("mail.messageStar", { id: m.id, star: !!on }, false, st.selected);
  }

  /** 归档：目标是账户里名字像 Archive 的文件夹；找不到就明确报错，不猜。 */
  function archiveBox() {
    var hit = foldersOf(st).filter(function (f) {
      return /^(archive|all mail|归档|存档)$/i.test(String(f.name || "").trim());
    })[0];
    return hit ? hit.name : "";
  }

  /** 快速标已读/未读：不离开当前屏。 */
  function markRead(m, read) {
    if (!m || !m.id) return;
    return mutate("mail.messageMarkRead", { id: m.id, read: read !== false }, false, st.selected);
  }

  function archive(m) {
    if (!m || !m.id) return;
    var box = archiveBox();
    if (!box) {
      st.notice = { kind: "warn", text: "当前账户没有可识别的归档文件夹，请先同步文件夹" };
      emit(st);
      return;
    }
    return mutate("mail.messageMove", { id: m.id, mailbox: box }, false, st.selected);
  }

  function sync(older, onlyFolders) {
    if (!st.accountId || st.busyRef) return;
    var localOnly = foldersOf(st).some(function (f) {
      return f.name === st.folder && f.localOnly;
    });
    var canRemote = !localOnly;
    if (!onlyFolders && !canRemote) return;
    var epoch = st.generation;
    var args = { id: st.accountId };
    if (!onlyFolders) {
      args.mailbox = st.folder;
      args.limit = st.pageSize;
      if (older) {
        if (!st.remote || !st.remote.nextBeforeUid) return;
        args.beforeUid = st.remote.nextBeforeUid;
        args.uidValidity = st.remote.uidValidity;
      }
    }
    st.busyRef = true;
    st.busy = true;
    st.notice = null;
    emit(st);
    C.call(st.api, onlyFolders ? "mail.mailboxSync" : "mail.sync", args)
      .then(function (r) {
        if (epoch !== st.generation) return;
        if (onlyFolders) {
          refreshBoxes();
          return;
        }
        st.remote = r;
        refreshList();
        st.notice = { kind: "ok", text: "抓取 " + r.fetched + " 封，新增 " + r.inserted + " 封" };
        emit(st);
      })
      .catch(function (e) {
        if (epoch !== st.generation) return;
        report(e);
        emit(st);
      })
      .finally(function () {
        if (epoch !== st.generation) return;
        st.busyRef = false;
        st.busy = false;
        emit(st);
      });
  }

  function changePage(stack) {
    closeReader();
    st.tokens = stack;
    emit(st);
  }

  function searchServer() {
    closeReader();
    if (!st.search.trim()) return;
    st.server = { loading: true };
    emit(st);
    C.call(st.api, "mail.serverSearch", {
      accountId: st.accountId,
      mailbox: st.folder,
      q: st.search.trim(),
      unread: st.unseen,
    })
      .then(function (r) {
        st.server = { data: r };
        emit(st);
        refreshList();
      })
      .catch(function (e) {
        st.server = { error: "服务器搜索失败：" + C.errText(e) };
        emit(st);
      });
  }

  function clearServer() {
    if (!st.server) return;
    st.server = null;
    emit(st);
  }

  function rememberScroll(e) {
    st.listScroll = e.target.scrollTop;
  }

  function hide(ids) {
    var next = Object.assign({}, st.hidden);
    ids.forEach(function (id) {
      next[id] = true;
    });
    st.hidden = next;
    emit(st);
  }

  function unhide(id) {
    if (!st.hidden[id]) return;
    var next = Object.assign({}, st.hidden);
    delete next[id];
    st.hidden = next;
    emit(st);
  }

  // 筛选相关的输入都从这里的同一个入口改，壳只拿到成对的 [值, setter]，与共享左栏的约定一致。
  var setters = {
    accountId: setAccount,
    folder: changeFolder,
    unified: function (v) {
      st.unified = v;
      reset();
    },
    search: function (v) {
      st.search = v;
      emit(st);
    },
    q: function (v) {
      st.q = v;
      reset();
    },
    unseen: function (v) {
      st.unseen = v;
      reset();
    },
    target: function (v) {
      st.target = v;
      emit(st);
    },
  };

  st.actions = {
    emit: function () {
      emit(st);
    },
    set: function (field, value) {
      if (!setters[field]) return;
      setters[field](value);
    },
    setRemote: function (value) {
      st.remote = value;
      emit(st);
    },
    open: open,
    loadBody: loadBody,
    mutate: mutate,
    sync: sync,
    changePage: changePage,
    searchServer: searchServer,
    clearServer: clearServer,
    close: function () {
      closeReader();
      emit(st);
    },
    back: back,
    reset: function () {
      reset();
      refreshList();
    },
    refreshList: refreshList,
    refreshBoxes: refreshBoxes,
    rememberScroll: rememberScroll,
    hide: hide,
    unhide: unhide,
    toggleExpanded: function () {
      st.expanded = !st.expanded;
      emit(st);
    },
    star: star,
    markRead: markRead,
    archive: archive,
    archiveBox: archiveBox,
    setSelecting: function (value) {
      st.selecting = !!value;
    },
    // 跨插件跳转（任务里的「原邮件」）：带 messageId 进来就直接打开那封信。
    // 不要求它在当前列表里——messageGet 按 id 取，跨账户、跨文件夹都能读到。
    openDeep: function (id) {
      if (!id || st.deepDone === id) return;
      st.deepDone = id;
      var rev = ++st.selected;
      st.bodyState = { loading: true };
      emit(st);
      C.call(st.api, "mail.messageGet", { id: id })
        .then(function (d) {
          if (rev !== st.selected) return;
          st.selId = d.id;
          st.message = d;
          emit(st);
          loadBody(d, false, rev);
        })
        .catch(function (e) {
          if (rev !== st.selected) return;
          st.bodyState = { error: "打开来源邮件失败：" + C.errText(e) };
          emit(st);
        });
    },
    // 每次挂载写一次位置快照；滚动位置由列表自己的 onScroll 记进 st.listScroll，
    // 免得滚动每移动一像素就写一次 sessionStorage。
    savePosition: function () {
      writePosition({
        accountId: st.accountId || "",
        folder: st.folder || "",
        unified: !!st.unified,
        q: st.q || "",
        unseen: !!st.unseen,
        page: st.tokens.length,
        selId: st.message && st.message.id ? st.message.id : "",
        listScroll: st.listScroll,
      });
    },
  };
  return st;
}

// 宿主 apiFor 按插件 id 缓存 api 对象，跨挂载是同一个引用；测试里每个用例新建 api，
// 于是「按 api 弱引用」既保证换壳共享，又不会把上一个用例的状态带进下一个。

module.exports = {
  createStore: createStore,
  // 只读取值器：壳与 session 用它们读同一份 store，不各自摸字段。
  subscribe: subscribe,
  accountsOf: accountsOf,
  foldersOf: foldersOf,
  resultOf: resultOf,
  itemsOf: itemsOf,
  currentOf: currentOf,
  isUnread: isUnread,
  sender: sender,
  senderDetail: senderDetail,
  POSITION_KEY: POSITION_KEY,
};
