"use strict";

/**
 * 写信各形态壳共用的部件：编辑器、草稿选择、投递记录、数据接线。
 *
 * 编辑器本身与尺寸段无关（字段顺序、草稿自动保存、串行写入都在这里），壳只决定
 * 「编辑器与投递记录怎么摆」「主操作在正文下方还是屏底」。窄档把发送/保存搬进屏底动作条，
 * 靠 createFooterStore 与 Editor 对齐，不把 Editor 的内部状态提升出来。
 */

var DS = require("../../../../lib/dropdown-select.cjs");
// 附件折叠走共享 Disclosure（此前是本文件手写的 <details>，观感与别处折叠头不一致）。
var Disclosure = require("../../../../lib/disclosure.cjs").createDisclosure(require("react")).Disclosure;
var C = require("../../ui/common.cjs");
var M = require("../../ui/compose-model.cjs");
var useAttachments = require("../../ui/send-attachments.cjs");
var DL = require("../../ui/delivery-log.cjs");
var DeliveryLog = DL.DeliveryLog;
var labels = DL.labels;
// reply-tools 反过来 require 了 compose.cjs 的 Editor，顶层互相 require 会拿到半成品导出；
// 共享的 footer 存储在真正要用的时候再取（那时模块都已加载完）。
function createFooterStore() {
  return require("../../ui/reply-tools.cjs").createFooterStore();
}

// 同一封草稿的写入按 key 串行：自动保存、手动保存、发送前的 flush 谁先到谁先落库。
var writes = new Map();
function queued(key, operation) {
  var prev = writes.get(key) || Promise.resolve();
  var next = prev.catch(function () {}).then(operation);
  writes.set(key, next);
  next.finally(function () { if (writes.get(key) === next) writes.delete(key); }).catch(function () {});
  return next;
}

/** 收件人 chips：回车/逗号成一块，退格删最后一块；点「＋」展开账户地址搜索面板。 */
function AddressChips(p) {
  var h = p.h;
  var R = p.React;
  var value = String(p.value || "");
  var list = M.addresses(value, false);
  var openS = R.useState(false), open = openS[0], setOpen = openS[1];
  var qS = R.useState(""), q = qS[0], setQ = qS[1];
  var draftS = R.useState(""), draft = draftS[0], setDraft = draftS[1];

  function commit(text) {
    var add = M.addresses(text, false).filter(function (x) { return list.indexOf(x) < 0; });
    if (!add.length) { setDraft(""); return; }
    p.onChange(list.concat(add).join(", "));
    setDraft("");
  }
  function drop(index) {
    p.onChange(list.filter(function (_, i) { return i !== index; }).join(", "));
  }
  var options = (p.accounts || []).filter(function (a) {
    var text = (a.name || "") + " " + (a.email || "");
    return !q || text.toLowerCase().indexOf(q.toLowerCase()) >= 0;
  });
  return h("div", { className: "wbml-chips-field" },
    h("span", { className: "wbml-label" }, p.label),
    h("div", { className: "wbml-chips" + (list.length ? "" : " is-empty") },
      list.map(function (addr, i) {
        return h("span", { className: "wbml-chip", key: addr + i },
          h("span", null, addr),
          h("button", {
            type: "button",
            className: "wbml-chip-x",
            "aria-label": "移除 " + addr,
            disabled: p.disabled,
            onClick: function () { drop(i); },
          }, "×"));
      }),
      h("input", {
        className: "wbml-chip-input",
        value: draft,
        placeholder: list.length ? "" : "姓名或邮箱，回车添加",
        disabled: p.disabled,
        onChange: function (e) {
          var v = e.target.value;
          if (/[,;]$/.test(v)) commit(v);
          else setDraft(v);
        },
        onKeyDown: function (e) {
          if (e.key === "Enter" && draft.trim()) { e.preventDefault(); commit(draft); }
          else if (e.key === "Backspace" && !draft && list.length) drop(list.length - 1);
          else if (e.key === "Escape") setOpen(false);
        },
        onBlur: function () { if (draft.trim()) commit(draft); },
      }),
      h("button", {
        type: "button",
        className: "wbml-chip-add",
        "aria-label": "从账户地址选择",
        disabled: p.disabled,
        onClick: function () { setOpen(!open); },
      }, "＋")),
    open
      ? h("div", { className: "wbml-chip-panel", role: "group", "aria-label": "选择收件人" },
          h("input", {
            className: "wbml-input",
            placeholder: "搜索账户或邮箱",
            value: q,
            onChange: function (e) { setQ(e.target.value); },
            autoFocus: true,
          }),
          options.length
            ? options.map(function (a) {
                return h("button", {
                  type: "button",
                  key: a.id,
                  className: "wbml-chip-option",
                  onClick: function () { commit(a.email); setOpen(false); setQ(""); },
                }, (a.name || a.email) + " <" + a.email + ">");
              })
            : h("span", { className: "wbml-muted" }, "没有匹配的账户地址"))
      : null);
}

function Editor(p) {
  var h = p.h;
  var R = p.React;
  var api = p.api;
  var key = p.draftKey;
  var accounts = p.accounts;
  // 屏式壳由屏底动作条承担主操作，普通写信页仍用正文下方的按钮行。
  var footerStore = p.footerStore || null;
  // 先用手上的草稿/初始值渲染，draftGet 回来再覆盖；否则窄壳首帧会闪一下「正在读取草稿」。
  var valuePair = R.useState(p.initial || null), value = valuePair[0], setValue = valuePair[1];
  var noticePair = R.useState(""), notice = noticePair[0], setNotice = noticePair[1];
  var busyPair = R.useState(false), busy = busyPair[0], setBusy = busyPair[1];
  var statusPair = R.useState(""), status = statusPair[0], setStatus = statusPair[1];
  var attachments = useAttachments(R, api, value, p.originalAttachments);
  var latest = R.useRef(null), pending = R.useRef(null), timer = R.useRef(null);
  var revision = R.useRef(0), locked = R.useRef(false), alive = R.useRef(false);
  function flush() {
    clearTimeout(timer.current);
    var draft = pending.current;
    if (!draft) return writes.get(key) || Promise.resolve();
    pending.current = null;
    var rev = revision.current;
    return queued(key, function () { return C.call(api, "mail.draftSave", draft); }).then(function () {
      if (alive.current && revision.current === rev) setStatus("草稿已保存");
    }, function (e) {
      if (revision.current === rev) {
        pending.current = draft;
        if (alive.current) setStatus("草稿未保存：" + C.errText(e));
      }
      throw e;
    });
  }
  R.useEffect(function () {
    var current = true;
    alive.current = true;
    (writes.get(key) || Promise.resolve()).catch(function () {}).then(function () {
      return C.call(api, "mail.draftGet", { key: key });
    }).then(function (r) {
      if (!current) return;
      latest.current = r.draft || p.initial;
      setValue(latest.current);
      if (!latest.current) setNotice("草稿已不存在");
    }).catch(function (e) {
      if (current) setNotice("草稿读取失败：" + C.errText(e));
    });
    var onHide = function () { flush().catch(function () {}); };
    if (typeof window !== "undefined") window.addEventListener("pagehide", onHide);
    return function () {
      current = false;
      alive.current = false;
      if (typeof window !== "undefined") window.removeEventListener("pagehide", onHide);
      onHide();
    };
  }, [key]);
  function change(field, v) {
    if (locked.current) return;
    var next = Object.assign({}, latest.current);
    next[field] = v;
    latest.current = next;
    pending.current = next;
    revision.current++;
    setValue(next);
    setStatus("正在保存草稿…");
    clearTimeout(timer.current);
    timer.current = setTimeout(function () { flush().catch(function () {}); }, 350);
  }
  function send() {
    if (locked.current) return Promise.resolve();
    var terminal = false;
    locked.current = true;
    setBusy(true);
    setNotice("");
    return (async function () {
      var d = latest.current;
      var seen = new Set();
      var to = M.unique(M.addresses(d.to, true), seen), cc = M.unique(M.addresses(d.cc, true), seen);
      if (!d.accountId || !to.length) throw new Error("请选择账户并填写收件人");
      await flush();
      var files = await attachments.read();
      var r;
      try {
        r = await C.call(api, "mail.composeSend", {
          accountId: d.accountId, to: to, cc: cc, subject: d.subject, text: d.text, mode: d.mode, originId: d.originId,
          ...files,
        });
      } catch (e) {
        throw new Error(C.errText(e) + "；未取得投递结果时请先核对投递记录");
      }
      p.onDelivery?.();
      if (!r.sent && r.status !== "unknown") throw new Error((labels[r.status] || "发送失败") + "：" + (r.reason || ""));
      terminal = true;
      await queued(key, function () { return C.call(api, "mail.draftDelete", { key: key }); });
      p.onSent(labels[r.status]);
    })().catch(function (e) {
      if (alive.current) setNotice((terminal ? "本次投递请勿重发，但未能清理草稿：" : "") + C.errText(e));
    }).finally(function () {
      if (!terminal) {
        locked.current = false;
        if (alive.current) setBusy(false);
      }
    });
  }
  // 屏底动作条在另一棵 React 树里，每次渲染都 publish，busy 与 status 才会同步到那颗发送键。
  R.useEffect(function () {
    if (!footerStore) return;
    footerStore.publish({
      busy: busy,
      status: status,
      send: function () { send(); },
      save: function () { flush().catch(function () {}); },
    });
  }, [busy, status, footerStore]);
  var fieldName = function (name) {
    return name === "to" ? " wbml-compose-to" : name === "cc" ? " wbml-compose-cc" : name === "text" ? " wbml-compose-body" : "";
  };
  var field = function (name, label, area) {
    return h(C.Field, { h: h, label: label }, h(area ? "textarea" : "input", {
      className: "wbml-input" + fieldName(name),
      value: value[name],
      rows: area ? 8 : undefined,
      disabled: busy,
      onChange: function (e) { change(name, e.target.value); },
    }));
  };
  if (!value) return h("p", { role: "status" }, notice || "正在读取草稿…");
  return h("div", { className: "wbml-card wbml-compose" + (p.hideActions ? " is-panel" : "") },
    // 屏式壳的顶栏已经有模式标题，卡片里不再重复一遍。
    p.hideActions ? null : h("strong", null, M.labels[value.mode]),
    h(C.Field, { h: h, label: "发件账户" }, h(DS.Select, {
      className: "wbml-input",
      value: value.accountId,
      disabled: busy || value.mode !== "new",
      onChange: function (e) { change("accountId", e.target.value); },
    }, h("option", { value: "" }, "请选择"), accounts.map(function (a) {
      return h("option", { key: a.id, value: a.id }, a.name + " <" + a.email + ">");
    }))),
    h(AddressChips, {
      h: h,
      React: R,
      label: "收件人",
      value: value.to,
      accounts: accounts,
      disabled: busy,
      onChange: function (v) { change("to", v); },
    }),
    field("cc", "抄送"), field("subject", "主题"), field("text", "正文", true),
    h(Disclosure, { className: "wbml-attach-fold", title: "附件" },
      attachments.render(h, busy)),
    h(C.Notice, { h: h, kind: "error", text: notice }),
    p.hideActions ? null : h("div", { className: "wbml-actions" },
      h(C.Btn, { h: h, kind: "primary", disabled: busy, onClick: function () { send(); } }, busy ? "处理中…" : "发送"),
      h(C.Btn, { h: h, disabled: busy || !pending.current, onClick: function () { flush().catch(function () {}); } }, "保存草稿"),
      h("span", { role: "status" }, status)));
}

/** 写信页的数据接线：账户、草稿列表、当前草稿键、投递记录刷新。壳之间共用同一份。 */
function useCompose(p) {
  var h = p.h;
  var R = p.React;
  var api = p.api;
  var accounts = C.useLoad(R, api, "mail.accountList", {}, []);
  var drafts = C.useLoad(R, api, "mail.draftList", {}, []);
  var revPair = R.useState(0), deliveryRev = revPair[0], refreshDelivery = revPair[1];
  var keyPair = R.useState("new"), key = keyPair[0], setKey = keyPair[1];
  var resetPair = R.useState(0), reset = resetPair[0], setReset = resetPair[1];
  var msgPair = R.useState(""), message = msgPair[0], setMessage = msgPair[1];
  var rows = (accounts.data && accounts.data.items) || [];
  var draftItems = (drafts.data && drafts.data.items) || [];
  return {
    h: h, React: R, api: api, p: p,
    accounts: accounts, drafts: drafts, rows: rows, draftItems: draftItems,
    deliveryRev: deliveryRev, refreshDelivery: refreshDelivery,
    key: key, setKey: setKey, reset: reset, setReset: setReset, message: message, setMessage: setMessage,
    // 发送成功后回到「新邮件草稿」并让编辑器重挂一次（key 里带 reset 计数）。
    onSent: function (outcome) { setMessage(outcome); setKey("new"); setReset(reset + 1); drafts.refresh(); },
  };
}

function draftPicker(c) {
  var h = c.h;
  var drafts = c.drafts;
  return h(C.Field, { h: h, label: "本地草稿" }, h(DS.Select, {
    className: "wbml-input",
    value: c.key,
    onChange: function (e) { c.setKey(e.target.value); c.setMessage(""); },
  }, h("option", { value: "new" }, "新邮件草稿"), c.draftItems.filter(function (d) {
    return d.key !== "new";
  }).map(function (d) {
    return h("option", { key: d.key, value: d.key },
      M.labels[d.mode] + " · " + (d.subject || "(无主题)"));
  })));
}

function editorNode(c, extra) {
  return c.h(Editor, Object.assign({
    h: c.h, React: c.React, api: c.api,
    key: c.key + ":" + c.reset, draftKey: c.key,
    initial: c.key === "new" ? M.initial() : null,
    accounts: c.rows,
    onDelivery: function () { c.refreshDelivery(function (n) { return n + 1; }); },
    onSent: c.onSent,
  }, extra));
}

function logNode(c, refreshKey, extra) {
  return c.h(DeliveryLog, Object.assign({ h: c.h, React: c.React, api: c.api, refreshKey: refreshKey === undefined ? c.deliveryRev : refreshKey }, extra || {}));
}

function errorNotice(c) {
  return c.h(C.Notice, { h: c.h, kind: "error", text: c.accounts.error || c.drafts.error });
}

function statusNotice(c) {
  return c.h(C.Notice, { h: c.h, kind: "ok", text: c.message });
}

/** 屏式写信壳的屏底动作条：发送 / 保存草稿 + 状态，从 footerStore 读编辑器状态。 */
// 屏底条必须自己是一个组件：useSyncExternalStore 的 hook 落在它自己身上，
// 编辑器 publish 时只重渲染这条底栏，不会连带重渲染整屏写信壳（否则 effect 自激成死循环）。
function FooterBar(p) {
  var h = p.h;
  var state = p.React.useSyncExternalStore(p.store.subscribe, p.store.get);
  return h("div", { className: "wbml-actions wbmlc-foot-actions" },
    h("span", { className: "wbml-muted", role: "status" }, state.status || ""),
    h(C.Btn, { h: h, disabled: state.busy, onClick: state.save }, "保存草稿"),
    h(C.Btn, { h: h, kind: "primary", disabled: state.busy, onClick: state.send }, state.busy ? "处理中…" : "发送"));
}
function composeFooter(c, store) {
  return c.h(FooterBar, { h: c.h, React: c.React, store: store });
}

module.exports = {
  Editor: Editor,
  useCompose: useCompose,
  draftPicker: draftPicker,
  editorNode: editorNode,
  logNode: logNode,
  errorNotice: errorNotice,
  statusNotice: statusNotice,
  composeFooter: composeFooter,
  createFooterStore: createFooterStore,
};
