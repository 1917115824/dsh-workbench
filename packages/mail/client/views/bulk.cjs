"use strict";
const React = require("react");
const C = require("../ui/common.cjs");
// 失败原因折叠走共享控件（原生 details + 统一折叠头）。
const Disclosure = require("../../../lib/disclosure.cjs").createDisclosure(React).Disclosure;
const icons = require("../ui/icons.cjs");
const labels = { trash: "移入废纸篓", read: "标为已读", archive: "归档" };
// 「选中全部筛选结果」的上限：再多就不是人确认得过来的量了，到顶要明说。
const SELECT_ALL_CAP = 2000;
const remote = m => Boolean(m?.id && m.accountId && m.mailbox && m.uid > 0 && m.uidValidity > 0);
const unread = m => !/\\Seen\b/i.test(String(m.flags || ""));
// 选择集合里存的是快照：跨页选中时那些邮件已经不在当前页的 items 里了，
// 执行前逐封核对远端身份需要这份快照，而不是每页重查列表。
const snap = m => Object.freeze({ id: m.id, accountId: m.accountId, accountName: m.accountName || m.accountId,
  subject: m.subject || "(无主题)", mailbox: m.mailbox, uid: m.uid, uidValidity: m.uidValidity,
  flags: String(m.flags || "") });

function snapshot(items, kind, checked) {
  const result = new Map();
  for (const m of items) {
    if (!remote(m) || (kind === "trash" ? !checked.has(m.id) : !unread(m))) continue;
    result.set(m.id, snap(m));
  }
  return [...result.values()];
}

async function executeBatch(api, kind, targets, active, hooks = {}) {
  const done = [], failed = [];
  let finished = 0;
  for (const item of targets) {
    if (!active()) break;
    try {
      const m = await C.call(api, "mail.messageGet", { id: item.id });
      if (!active()) break;
      if (!remote(m) || ["id", "accountId", "mailbox", "uid", "uidValidity"].some(k => m[k] !== item[k])) {
        throw new Error("邮件位置或远端身份已变化，请刷新列表");
      }
      if (kind === "read" && unread(m)) {
        const ack = await C.call(api, "mail.messageMarkRead", { id: item.id, read: true });
        if (ack?.updated !== 1) throw new Error("未收到已读回执");
      } else if (kind === "trash") {
        const ack = await C.call(api, "mail.messageDelete", { id: item.id });
        if (ack?.trashed !== true) throw new Error("未收到移入废纸篓回执");
      } else if (kind === "archive") {
        const box = hooks.archiveBox;
        if (!box) throw new Error("没有可识别的归档文件夹");
        const ack = await C.call(api, "mail.messageMove", { id: item.id, mailbox: box });
        if (!ack || ack.mailbox !== box) throw new Error("未收到归档回执");
      }
      done.push(item.id);
    } catch (error) {
      failed.push({ item, error: C.errText(error) });
      // 乐观隐藏的行要在这封失败时立刻放回来，不能让用户以为已经删掉。
      if (kind === "trash" && hooks.restore) hooks.restore(item.id);
    }
    finished += 1;
    if (hooks.progress) hooks.progress(finished, targets.length);
  }
  return { done, failed };
}

function accountCounts(targets, accounts) {
  const counts = new Map();
  for (const m of targets) {
    const name = accounts.find(a => a.id === m.accountId)?.email || m.accountName;
    const entry = counts.get(m.accountId) || { name, count: 0 };
    counts.set(m.accountId, { name, count: entry.count + 1 });
  }
  return [...counts.values()].map(({ name, count }) => `${name} ${count} 封`).join("、");
}

// 选择范围只跟筛选语义走：翻页游标不参与，否则翻一页就清空勾选。
// 服务器搜索是另一份（可能被截断的）结果集：进入/退出时清空选择，并禁用「选中全部」。
function createBulkScope(opts) {
  const filterArgs = {
    accountId: opts.accountId || undefined,
    mailbox: opts.folder || undefined,
    unifiedInbox: !!opts.unified,
    q: opts.q,
    unread: opts.unread,
  };
  const serverActive = !!opts.serverActive;
  return {
    filterArgs,
    scope: JSON.stringify([opts.accountId || "", opts.folder || "", !!opts.unified, opts.q || "", !!opts.unread, serverActive ? 1 : 0]),
    fetchAll: serverActive || typeof opts.call !== "function" ? null
      : cursor => opts.call("mail.messageList", Object.assign({}, filterArgs, { limit: 200, cursor })),
    canSelectAll: !serverActive,
    selectAllReason: "服务器搜索结果可能被截断，请先清除服务器搜索再用本地筛选全选",
  };
}

function useBulk(opts) {
  const { React, h, api, items, scope, accounts, blocked, refresh } = opts;
  // filterArgs / fetchAll 用于「选中全部筛选结果」：fetchAll(cursor) 返回一页列表结果。
  const filterArgs = opts.filterArgs || null;
  const fetchAll = typeof opts.fetchAll === "function" ? opts.fetchAll : null;
  const canFetchAll = opts.canSelectAll !== false;
  const fetchAllReason = opts.selectAllReason || "当前筛选不支持一次选全";
  const archiveBox = String(opts.archiveBox || "");
  const [, setRev] = React.useState(0);
  const ref = React.useRef(null), mounted = React.useRef(true);
  React.useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  if (!ref.current || ref.current.scope !== scope) {
    // scope 只表达筛选语义（账户/文件夹/统一收件箱/未读/关键词）；翻页与分页游标不参与，
    // 否则翻一页就把勾选清空，跨页选择无从谈起。筛选真的变了才清空，并留一句提示。
    const stale = ref.current && ref.current.checked.size > 0;
    const notice = stale ? "筛选条件已变化，已清空之前的勾选" : "";
    // 换筛选就退出选择模式：保留半截勾选最容易误删，宁可让用户重新进入后重挑。
    ref.current = { scope, checked: new Map(), selecting: false, notice };
  }
  const state = ref.current;
  const active = () => mounted.current && ref.current === state;
  const redraw = () => setRev(v => v + 1);
  const available = items.filter(remote);
  const selected = [...state.checked.values()].filter(remote);
  const pageIds = new Set(available.map(m => m.id));
  const offPage = selected.filter(m => !pageIds.has(m.id)).length;
  const pageAll = available.length > 0 && available.every(m => state.checked.has(m.id));
  const button = (text, onClick, disabled) => h(C.Btn, { h, onClick, disabled }, text);
  function prepare(kind, targets) {
    if (blocked || state.running || ref.current !== state) return;
    const picked = (targets || []).filter(Boolean);
    if (!picked.length) return;
    state.plan = { kind, targets: picked, done: 0 };
    redraw();
  }
  function toggle(m, on) {
    if (on) state.checked.set(m.id, snap(m)); else state.checked.delete(m.id);
    redraw();
  }
  // 本页全选 / 取消本页：只动当前页的 id，其他页的勾选原样保留。
  function togglePage() {
    if (pageAll) for (const id of pageIds) state.checked.delete(id);
    else for (const m of available) state.checked.set(m.id, snap(m));
    redraw();
  }
  async function selectAllFiltered() {
    if (!fetchAll || blocked || state.running || state.filling || ref.current !== state) return;
    state.filling = true;
    state.notice = "";
    redraw();
    let cursor = undefined, capped = false;
    try {
      for (;;) {
        const r = await fetchAll(cursor);
        if (!active()) return;
        for (const m of (r && r.items) || []) if (remote(m)) state.checked.set(m.id, snap(m));
        if (state.checked.size >= SELECT_ALL_CAP) { capped = true; break; }
        if (!r || !r.hasMore || !r.nextCursor) break;
        cursor = r.nextCursor;
      }
      state.notice = capped ? `已选中前 ${SELECT_ALL_CAP} 封（命中更多，请缩小筛选范围）` : "";
    } catch (error) {
      if (active()) state.notice = "选中全部失败：" + C.errText(error);
    } finally {
      if (active()) { state.filling = false; redraw(); }
    }
  }
  async function run() {
    const plan = state.plan;
    if (!plan || blocked || state.running || ref.current !== state) return;
    state.running = true;
    state.progress = { done: 0, total: plan.targets.length };
    redraw();
    // 批量移入废纸篓：先把整批行从列表里摘掉（乐观），再逐封拿回执；失败的单封由 restore 放回。
    if (plan.kind === "trash" && opts.onHide) opts.onHide(plan.targets.map(item => item.id));
    const result = await executeBatch(api, plan.kind, plan.targets, active, {
      restore: id => { if (opts.onRestore) opts.onRestore(id); },
      progress: (done, total) => {
        if (!active() || state.plan !== plan) return;
        state.progress = { done, total };
        redraw();
      },
    });
    if (!active()) return;
    state.running = false;
    state.progress = null;
    state.checked.clear();
    state.selecting = false;
    state.plan = null;
    state.report = { kind: plan.kind, done: plan.done + result.done.length, failed: result.failed };
    if (result.done.length) refresh(plan.kind, result.done);
    redraw();
  }
  const plan = state.plan, report = state.report;
  // 说明/确认类内容才占整行；日常按钮交给列表头同一行渲染（tools），不再整行独占。
  const confirm = plan ? [
    h("strong", { key: "ask" }, `确认将 ${plan.targets.length} 封邮件${labels[plan.kind]}？`),
    h("span", { key: "who" }, accountCounts(plan.targets, accounts)),
    h(C.Btn, { key: "go", h: h, onClick: run, disabled: blocked || state.running },
      state.running
        ? (state.progress ? `正在处理 ${state.progress.done}/${state.progress.total}…` : "正在处理…")
        : "确认" + labels[plan.kind]),
    h(C.Btn, { key: "cancel", h: h, onClick: () => { state.plan = null; redraw(); }, disabled: state.running }, "取消"),
  ] : null;
  // 跨页时「已选 N 封」是这个集合的真实规模，另标出其中不在当前页的封数。
  const summary = state.selecting && selected.length > 0
    ? h("span", { key: "sum", className: "wbml-muted" }, `已选 ${selected.length} 封` + (offPage ? `（其中 ${offPage} 封在其他页）` : ""))
    : null;
  const noticeNode = state.notice ? h("span", { key: "notice", className: "wbml-muted", role: "status" }, state.notice) : null;
  const checkedUnread = selected.filter(unread).length;
  const readTargets = state.selecting ? selected.filter(unread) : snapshot(items, "read", state.checked);
  // 进出选择模式只有一条实现：窄档顶栏的「选择邮件」与「×」都调它，
  // 与工具条里那颗按钮完全等价，避免两处状态各自改写 state.selecting。
  function toggleSelect() {
    if (blocked) return;
    state.selecting = !state.selecting;
    state.checked.clear();
    state.notice = "";
    redraw();
  }
  const tools = plan ? null : [
    h(C.Btn, { key: "pick", h: h, disabled: blocked || !available.length, onClick: toggleSelect },
      icons.label("square-check", state.selecting ? "退出选择" : "选择邮件")),
    state.selecting && button(pageAll ? "清除选择" : "本页全选", togglePage, blocked || !available.length),
    state.selecting && fetchAll && h(C.Btn, { key: "all", h: h, disabled: blocked || !canFetchAll || state.filling, onClick: selectAllFiltered },
      state.filling ? "正在选中…" : "选中全部筛选结果"),
    state.selecting && !canFetchAll ? h("span", { key: "nofetch", className: "wbml-muted" }, fetchAllReason) : null,
    state.selecting && summary,
    noticeNode,
    state.selecting && archiveBox ? h(C.Btn, { key: "archive", h: h, disabled: blocked || !selected.length, onClick: () => prepare("archive", selected) },
      icons.label("folder-input", `归档（${selected.length}）`)) : null,
    state.selecting && h(C.Btn, { key: "trash", h: h, disabled: blocked || !selected.length, onClick: () => prepare("trash", selected) },
      icons.label("trash-2", `移入废纸篓（${selected.length}）`)),
    h(C.Btn, { key: "read", h: h, disabled: blocked || !readTargets.length, onClick: () => prepare("read", readTargets) },
      icons.label("check-check", state.selecting ? `标为已读（${checkedUnread}）` : "全部标为已读")),
    state.selecting && items.length > available.length
      ? h("span", { key: "hint", className: "wbml-muted" }, "本地副本或远端身份未确认的邮件不可选择")
      : null,
  ];
  const reportNode = report ? h("div", { className: "wbml-bulk-report", role: "status" },
    `${labels[report.kind]}：成功 ${report.done} 封，失败 ${report.failed.length} 封`,
    report.failed.length > 0 && h(Disclosure, { title: "查看失败原因" },
      report.failed.map(({item, error}) => h("div", { key: item.id }, `${item.accountName} · ${item.subject}：${error}`))),
    report.failed.length > 0 && button("仅重试失败项", () => { state.plan = { kind: report.kind, targets: report.failed.map(f => f.item), done: report.done }; redraw(); }, blocked),
    button("收起结果", () => { state.report = null; redraw(); })) : null;
  const toolbar = (confirm || reportNode) ? h("div", { className: "wbml-bulk" }, ...(confirm || []), reportNode) : null;
  function wrapRow(m, row) {
    if (!state.selecting) return row;
    return h("div", { className: "wbml-bulk-row", key: m.id },
      h("input", { type: "checkbox", "aria-label": "选择邮件：" + (m.subject || "(无主题)"), checked: state.checked.has(m.id),
        disabled: blocked || !remote(m) || !!plan, onChange: e => toggle(m, e.target.checked) }), row);
  }
  // 窄档顶栏要知道当前是否在选择、选了几封、其中几封不在本页，以及如何进出选择模式；
  // 这些值全部从同一份 state 读，顶栏与列表行的勾选不会出现两个真相。
  return {
    wrapRow,
    locked: () => !!state.plan,
    tools,
    toolbar,
    selecting: !!state.selecting,
    count: selected.length,
    offPage,
    toggleSelect,
    togglePage,
    archiveSelected: () => prepare("archive", selected),
    trashSelected: () => prepare("trash", selected),
    selectedIds: selected.map(m => m.id),
    archiveBox: opts.archiveBox || "",
  };
}
function updateSearch(server, kind, ids, unreadOnly) {
  const done = new Set(ids);
  const items = server.data.items.flatMap(m => {
    if (!done.has(m.id)) return [m];
    if (kind === "trash" || unreadOnly) return [];
    return [{ ...m, flags: unread(m) ? `${m.flags || ""} \\Seen`.trim() : m.flags }];
  });
  return { ...server, data: { ...server.data, items } };
}
module.exports = { snapshot, executeBatch, useBulk, updateSearch, createBulkScope, SELECT_ALL_CAP };
