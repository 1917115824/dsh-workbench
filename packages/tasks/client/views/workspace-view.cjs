// 「工作区」页：工作区实体的列表 / 新建 / 编辑 / 删除，并显示每个工作区下的任务数。
// 数据只走本插件自己的 taskWorkspaces.* action；目录只回显不校验（与 action 语义一致）。
// 点任务数会通过宿主 onNavigate 跳到「记录」页并带上 workspaceIds 筛选。
// 结构对齐记录页：.wbt-pathrow 工具栏 + .wbt-content / .wbt-item 列表容器（见 docs/specs/44）。
"use strict";
module.exports = function (deps) {
  var React = deps.React, h = React.createElement;
  // 窄档判据走共享层，视图不自己量视口。
  var DV = require("../../../lib/display-variants.cjs");
  // 视图不自己 require：外壳工厂由入口注入，测试沙箱里也能只注入依赖。
  var createOverlay = deps.createOverlay;
  var FormOverlay = createOverlay({
    React: React,
    maskClass: "wbt-modal-mask",
    dialogClass: "wbt-modal",
    ariaLabelOf: function (props) {
      return props.mode === "edit" ? props.t.formEdit : props.t.formCreate;
    },
    closeOnMask: false,
  });
  // 视图本身不 require：图标由入口注入；测试里没传时退化为无图标，结构不变。
  var Icon = typeof deps.Icon === "function" ? deps.Icon : null;
  function icon(name, size) { return Icon ? h(Icon, { name: name, size: size || 13 }) : null; }

  // 文案从同目录 copy.cjs 取：窄屏壳与宽档视图共用一份，不各写一套。
  // 文案由入口注入：视图文件不再 require 相对业务模块，宽窄两档共用同一份措辞
  // （窄壳从 views/workspace/copy.cjs 取，入口只加载一次）。
  var COPY = deps.copy;

  // 只补共享样式没覆盖到的结构间距；容器、行卡片、按钮、输入框、空态与错误态都复用 styles.cjs。
  var CSS = [
    /* 窄档：卡片单列铺满，操作按钮整行靠右，长标题换行不截断。 */
    ".wbt-compact .wbt-ws-row{flex-direction:column;align-items:stretch;gap:10px}",
    ".wbt-compact .wbt-ws-titleline{flex-wrap:wrap}",
    ".wbt-compact .wbt-ws-ops{justify-content:flex-end;width:100%;flex-wrap:wrap}",
    ".wbt-ws-heading{display:flex;flex-direction:column;gap:2px;min-width:0}",
    ".wbt-ws-h2{margin:0;font-size:17px;line-height:1.3;font-weight:600}",
    ".wbt-ws-hint{font-size:12px;line-height:1.4;color:var(--dsw-alias-label-secondary,inherit);overflow-wrap:anywhere}",
    ".wbt-ws-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;flex:none}",
    ".wbt-ws-toolbar .wbt-input{flex:1 1 220px;min-width:0}",
    ".wbt-ws-count{font-size:12px;color:var(--dsw-alias-label-secondary,inherit);white-space:nowrap}",
    ".wbt-ws-row{align-items:flex-start}",
    ".wbt-ws-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}",
    ".wbt-ws-titleline{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}",
    ".wbt-ws-title{font-weight:600;font-size:13.5px;line-height:1.4;overflow-wrap:anywhere}",
    ".wbt-ws-name{font-size:11px;line-height:1.6;border:1px solid var(--wbt-line);border-radius:999px;padding:0 8px;color:var(--dsw-alias-label-secondary,inherit)}",
    ".wbt-ws-dir{font-size:12px;line-height:1.5;overflow-wrap:anywhere}",
    ".wbt-ws-dir code{background:color-mix(in oklab,currentColor 6%,transparent);padding:1px 6px;border-radius:4px}",
    ".wbt-ws-nodir{color:var(--dsw-alias-label-secondary,inherit)}",
    ".wbt-ws-desc{margin:0;font-size:12.5px;line-height:1.55;color:var(--dsw-alias-label-secondary,inherit);overflow-wrap:anywhere}",
    ".wbt-ws-ops{display:flex;gap:6px;flex:none;flex-wrap:wrap;justify-content:flex-end}",
    ".wbt-ws-ask{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:2px;border:1px solid color-mix(in oklab,var(--dsw-alias-state-error-primary) 45%,transparent);border-radius:var(--wb-radius-sm);padding:7px 9px;font-size:12.5px;line-height:1.5}",
    ".wbt-ws-ask .wbt-btn[data-danger]{color:var(--dsw-alias-state-error-primary)}",
    ".wbt-ws-toast{font-size:12px;color:var(--dsw-alias-label-secondary,inherit);white-space:nowrap}",
    ".wbt-ws-fields{display:flex;flex-direction:column;gap:8px}",
    ".wbt-ws-fields .wbt-input{width:100%;box-sizing:border-box}",
    ".wbt-ws-fields textarea.wbt-input{min-height:64px;resize:vertical;font:inherit}",
  ].join("");

  function result(r) {
    if (!r || !r.ok) throw new Error((r && r.error) || "Request failed");
    return r.result || {};
  }

  function WorkspaceForm(props) {
    var t = props.t;
    var ws = props.workspace || {};
    var ss = React.useState({
      title: String(ws.title || ""), name: String(ws.name || ""),
      dir: String(ws.dir || ""), description: String(ws.description || ""),
    });
    var draft = ss[0], setDraft = ss[1];
    var es = React.useState(""), err = es[0], setErr = es[1];
    var bs = React.useState(false), busy = bs[0], setBusy = bs[1];
    function field(key) {
      // 用函数式更新：同一次渲染内的连续输入不能互相覆盖。
      return function (event) {
        var value = event.target.value;
        setDraft(function (prev) { return Object.assign({}, prev, { [key]: value }); });
      };
    }
    function submit() {
      var title = draft.title.trim();
      if (!title) { setErr(t.titleRequired); return; }
      var dir = draft.dir.trim();
      if (dir && !(/^\//.test(dir) || /^[A-Za-z]:[\\/]/.test(dir) || /^\\\\/.test(dir))) { setErr(t.dirInvalid); return; }
      setErr(""); setBusy(true);
      var args = { title: title, name: draft.name.trim(), description: draft.description };
      if (props.mode === "edit") args.id = String(ws.id);
      args.dir = dir || null;
      props.api.call(props.mode === "edit" ? "taskWorkspaces.update" : "taskWorkspaces.create", args).then(function (r) {
        setBusy(false);
        try { result(r); } catch (e) { setErr(String((e && e.message) || e)); return; }
        props.onSaved(props.mode);
      }, function (e) { setBusy(false); setErr(String((e && e.message) || e)); });
    }
    return h(FormOverlay, { t: t, mode: props.mode, onClose: props.onCancel, closeOnMask: false },
        h("div", { className: "wbt-modal-head" }, h("h3", null, props.mode === "edit" ? t.formEdit : t.formCreate)),
        h("div", { className: "wbt-ws-fields" },
          h("input", { className: "wbt-input", value: draft.title, placeholder: t.fTitle, "aria-label": t.fTitle, onChange: field("title") }),
          h("input", { className: "wbt-input", value: draft.name, placeholder: t.fName, "aria-label": t.fName, onChange: field("name") }),
          h("input", { className: "wbt-input", value: draft.dir, placeholder: t.fDir, "aria-label": t.fDir, onChange: field("dir") }),
          h("textarea", { className: "wbt-input", value: draft.description, placeholder: t.fDesc, "aria-label": t.fDesc, onChange: field("description") })),
        err ? h("div", { className: "wbt-err", role: "alert" }, err) : null,
        h("div", { className: "wbt-modal-foot" },
          h("button", { className: "wbt-btn primary", type: "button", disabled: busy, onClick: submit }, t.save),
          h("button", { className: "wbt-btn ghost", type: "button", onClick: props.onCancel }, t.cancel)));
  }

  function WorkspaceView(props) {
    var lang = props.lang === "en" ? "en" : "zh", t = COPY[lang];
    // 窄档：工作区卡片单列铺满，操作按钮整行靠右。
    var compact = DV.isCompact(props.display);
    var api = props.api;
    var listS = React.useState(null), records = listS[0], setRecords = listS[1];
    var busyS = React.useState(true), busy = busyS[0], setBusy = busyS[1];
    var errS = React.useState(""), error = errS[0], setError = errS[1];
    var tickS = React.useState(0), tick = tickS[0], setTick = tickS[1];
    var queryS = React.useState(""), query = queryS[0], setQuery = queryS[1];
    var formS = React.useState(null), form = formS[0], setForm = formS[1];
    var askS = React.useState(null), ask = askS[0], setAsk = askS[1];
    var toastS = React.useState(""), toast = toastS[0], setToast = toastS[1];

    React.useEffect(function () {
      var cancelled = false;
      setBusy(true); setError("");
      api.call("taskWorkspaces.list", { pageSize: 100 }).then(result).then(function (r) {
        if (cancelled) return;
        setRecords(Array.isArray(r.records) ? r.records : []);
        setBusy(false);
      }).catch(function (e) {
        if (cancelled) return;
        setBusy(false);
        setError(String((e && e.message) || e));
      });
      return function () { cancelled = true; };
    }, [api, tick]);

    // 工作区改名/删除或任务挂接变化时，列表与任务数一起刷新；切走视图时退订。
    React.useEffect(function () {
      if (!api || typeof api.subscribe !== "function") return undefined;
      var off = api.subscribe(function (p) {
        if (!p) return;
        if (p.event === "task-workspaces-changed" || p.event === "tasks-changed") setTick(function (n) { return n + 1; });
      });
      return off;
    }, [api]);

    React.useEffect(function () {
      if (!toast) return;
      var id = setTimeout(function () { setToast(""); }, 2600);
      return function () { clearTimeout(id); };
    }, [toast]);

    function reload() { setTick(function (n) { return n + 1; }); }
    function say(msg) { setToast(msg); }
    function openTasks(id) {
      if (typeof props.onNavigate === "function") props.onNavigate("tasks", { workspaceIds: [String(id)] });
    }
    function confirmDelete() {
      if (!ask) return;
      api.call("taskWorkspaces.delete", { id: String(ask.id) }).then(function (r) {
        try { result(r); } catch (e) { say(String((e && e.message) || e)); return; }
        setAsk(null); say(t.removed); reload();
      }, function (e) { say(String((e && e.message) || e)); });
    }

    var list = records || [];
    var keyword = query.trim().toLowerCase();
    var shown = list.filter(function (w) {
      if (!keyword) return true;
      return [w.title, w.name, w.dir, w.description].some(function (v) { return String(v || "").toLowerCase().indexOf(keyword) >= 0; });
    });

    function row(w) {
      var id = String(w.id), name = String(w.title || w.name || id);
      var count = Number(w.taskCount) || 0;
      return h("article", { className: "wbt-item wbt-ws-row", key: id },
        h("div", { className: "wbt-ws-main" },
          h("div", { className: "wbt-ws-titleline" },
            h("span", { className: "wbt-ws-title" }, name),
            w.name && w.name !== w.title ? h("span", { className: "wbt-ws-name" }, String(w.name)) : null,
            h("button", {
              className: "wbt-btn ghost", type: "button", title: t.openTasks,
              "aria-label": t.openTasks + " " + name,
              onClick: function () { openTasks(id); },
            }, icon("list"), t.tasks(count))),
          h("div", { className: "wbt-ws-dir" },
            w.dir ? h("code", null, String(w.dir)) : h("span", { className: "wbt-ws-nodir" }, t.noDir)),
          w.description ? h("p", { className: "wbt-ws-desc" }, String(w.description)) : null,
          ask && String(ask.id) === id
            ? h("div", { className: "wbt-ws-ask", role: "alert" },
              h("span", null, count ? t.deleteWithTasks(name, count) : t.deletePlain(name)),
              h("button", { className: "wbt-btn", type: "button", "data-danger": "1", onClick: confirmDelete }, icon("trash"), t.confirm),
              h("button", { className: "wbt-btn ghost", type: "button", onClick: function () { setAsk(null); } }, t.cancel))
            : null),
        h("div", { className: "wbt-ws-ops" },
          h("button", { className: "wbt-btn ghost", type: "button", onClick: function () { setForm({ mode: "edit", workspace: w }); } }, icon("pencil"), t.edit),
          h("button", { className: "wbt-btn ghost", type: "button", onClick: function () { setAsk({ id: id, title: name }); } }, icon("trash"), t.del)));
    }

    var body;
    if (busy) body = h("p", { className: "wbt-empty", role: "status" }, t.loading);
    else if (error) {
      body = h("div", { className: "wbt-err", role: "alert" },
        h("div", null, t.error + "：" + error),
        h("button", { className: "wbt-btn", type: "button", onClick: reload }, icon("refresh"), t.retry));
    } else if (!list.length) body = h("p", { className: "wbt-empty", role: "status" }, t.empty);
    else if (!shown.length) body = h("p", { className: "wbt-empty", role: "status" }, t.noMatch);
    else body = shown.map(row);

    return h("div", { className: "wbt-root wbt-ws" + (compact ? " wbt-compact" : ""), "data-wb-layout": compact ? "compact" : "wide" },
      h("style", null, CSS),
      h("div", { className: "wbt-pathrow" },
        h("div", { className: "wbt-ws-heading" },
          h("h2", { className: "wbt-ws-h2" }, t.title),
          h("span", { className: "wbt-ws-hint" }, t.hint)),
        h("div", { className: "wbt-grow" }),
        toast ? h("span", { className: "wbt-ws-toast", "aria-live": "polite" }, toast) : null,
        h("button", { className: "wbt-btn ghost", type: "button", title: t.refresh, "aria-label": t.refresh, onClick: reload }, icon("refresh"), t.refresh),
        h("button", {
          className: "wbt-btn primary", type: "button",
          onClick: function () { setForm({ mode: "create", workspace: null }); },
        }, icon("plus", 14), t.create)),
      h("div", { className: "wbt-ws-toolbar" },
        h("input", {
          className: "wbt-input", value: query, placeholder: t.search, "aria-label": t.search,
          onChange: function (e) { setQuery(e.target.value); },
        }),
        busy ? null : h("span", { className: "wbt-ws-count", role: "status" }, keyword ? t.count(list.length) + " · " + t.match(shown.length) : t.count(list.length))),
      h("div", { className: "wbt-content" },
        h("div", { className: "wbt-list-scroll" }, body)),
      form
        ? h(WorkspaceForm, {
          api: api, t: t, mode: form.mode, workspace: form.workspace,
          onCancel: function () { setForm(null); },
          onSaved: function (mode) {
            setForm(null);
            say(mode === "edit" ? t.updated : t.created);
            reload();
          },
        })
        : null);
  }

  return { WorkspaceView: WorkspaceView, CSS: CSS };
};
