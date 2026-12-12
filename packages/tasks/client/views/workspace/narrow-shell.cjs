"use strict";
/**
 * 任务工作区 · 窄屏壳（≤519）。
 *
 * 与宽档视图的结构差异：宽档把「列表 + 新建表单 + 行内操作」铺在一屏；窄屏改成
 * 主平面只放列表，详情与表单各自压进整屏面板栈。工作区是任务的归属维度，手机上最主要的
 * 动作是「看有哪些工作区、点进去看它下面的任务」，编辑属于低频次要动作。
 */
var panelHost = require("../../../../lib/panel-host.cjs");
var WS_COPY = require("./copy.cjs");

module.exports = function createWorkspaceNarrowShell(deps) {
  var React = deps.React, h = React.createElement;
  var Icon = deps.Icon;
  // 同时间线：工作区窄壳单独挂载时也要有自己的样式。
  var injectCss = deps.injectCss;

  function result(r) {
    if (!r || !r.ok) throw new Error((r && r.error) || "Request failed");
    return r.result;
  }

  return function WorkspaceNarrowView(props) {
    React.useEffect(function () { if (injectCss) injectCss(); }, []);
    var lang = props.lang === "en" ? "en" : "zh", t = WS_COPY[lang], api = props.api;
    var stackRef = React.useRef(null);
    if (!stackRef.current) stackRef.current = panelHost.createStore();
    var stack = stackRef.current;
    var listS = React.useState(null), records = listS[0], setRecords = listS[1];
    var busyS = React.useState(true), busy = busyS[0], setBusy = busyS[1];
    var errS = React.useState(""), error = errS[0], setError = errS[1];
    var tickS = React.useState(0), tick = tickS[0], setTick = tickS[1];
    var queryS = React.useState(""), query = queryS[0], setQuery = queryS[1];
    var askS = React.useState(null), ask = askS[0], setAsk = askS[1];
    var toastS = React.useState(""), toast = toastS[0], setToast = toastS[1];

    React.useEffect(function () {
      var cancelled = false;
      setBusy(true); setError("");
      api.call("taskWorkspaces.list", { pageSize: 100 }).then(result).then(function (r) {
        if (cancelled) return;
        setRecords(Array.isArray(r && r.records) ? r.records : []);
        setBusy(false);
      }).catch(function (e) {
        if (!cancelled) { setBusy(false); setError(String((e && e.message) || e)); }
      });
      return function () { cancelled = true; };
    }, [api, tick]);

    React.useEffect(function () {
      if (!api || typeof api.subscribe !== "function") return undefined;
      return api.subscribe(function (p) {
        if (p && (p.event === "task-workspaces-changed" || p.event === "tasks-changed")) setTick(function (n) { return n + 1; });
      });
    }, [api]);

    React.useEffect(function () {
      if (!toast) return undefined;
      var id = setTimeout(function () { setToast(""); }, 2600);
      return function () { clearTimeout(id); };
    }, [toast]);

    function reload() { setTick(function (n) { return n + 1; }); }

    /** 表单面板正文：独立组件，hooks 在真 React 下按组件实例走，不挂到面板栈上。 */
    function openForm(mode, ws) {
      var draft = {
        title: String((ws && ws.title) || ""), name: String((ws && ws.name) || ""),
        dir: String((ws && ws.dir) || ""), description: String((ws && ws.description) || ""),
      };
      function FormBody() {
        // 草稿只活在这个面板里：关掉面板即丢弃，不污染列表状态。
        var ds = React.useState(draft), cur = ds[0], setCur = ds[1];
        var es = React.useState(""), err = es[0], setErr = es[1];
        var bs = React.useState(false), saving = bs[0], setSaving = bs[1];
        function field(key) {
          return function (event) {
            var value = event.target.value;
            setCur(function (prev) { var next = Object.assign({}, prev); next[key] = value; return next; });
          };
        }
        function submit() {
          var title = cur.title.trim();
          if (!title) { setErr(t.titleRequired); return; }
          var dir = cur.dir.trim();
          if (dir && !(/^\//.test(dir) || /^[A-Za-z]:[\\/]/.test(dir) || /^\\\\/.test(dir))) { setErr(t.dirInvalid); return; }
          setErr(""); setSaving(true);
          var args = { title: title, name: cur.name.trim(), description: cur.description, dir: dir || null };
          if (mode === "edit") args.id = String(ws.id);
          api.call(mode === "edit" ? "taskWorkspaces.update" : "taskWorkspaces.create", args).then(function (r) {
            setSaving(false);
            try { result(r); } catch (e) { setErr(String((e && e.message) || e)); return; }
            stack.pop("workspace-form"); reload(); setToast(mode === "edit" ? t.updated : t.created);
          }, function (e) { setSaving(false); setErr(String((e && e.message) || e)); });
        }
        return h("div", { className: "wbn-form", "data-wb-region": "workspace-form" },
          h("label", { className: "wbn-field" }, h("span", { className: "wbn-label" }, t.fTitle),
            h("input", { className: "wbn-input", value: cur.title, placeholder: t.fTitle, onChange: field("title") })),
          h("label", { className: "wbn-field" }, h("span", { className: "wbn-label" }, t.fName),
            h("input", { className: "wbn-input", value: cur.name, placeholder: t.fName, onChange: field("name") })),
          h("label", { className: "wbn-field" }, h("span", { className: "wbn-label" }, t.fDir),
            h("input", { className: "wbn-input", value: cur.dir, placeholder: t.fDir, onChange: field("dir") })),
          h("label", { className: "wbn-field" }, h("span", { className: "wbn-label" }, t.fDesc),
            h("textarea", { className: "wbn-textarea", value: cur.description, placeholder: t.fDesc, onChange: field("description") })),
          err ? h("div", { className: "wbn-error", role: "alert" }, err) : null,
          h("button", { type: "button", className: "wbn-btn is-primary", disabled: saving, onClick: submit }, t.save));
      }
      stack.push({
        id: "workspace-form",
        kind: "full",
        title: mode === "edit" ? t.formEdit : t.formCreate,
        render: function () { return h(FormBody); },
      });
    }

    function openDetail(ws) {
      var id = String(ws.id), name = String(ws.title || ws.name || id);
      stack.push({
        id: "workspace-detail",
        kind: "full",
        title: name,
        render: function () {
          var count = Number(ws.taskCount) || 0;
          return h("div", { className: "wbn-ws-detail", "data-wb-region": "workspace-detail" },
            h("div", { className: "wbn-meta" },
              h("span", null, t.tasks(count)),
              ws.dir ? h("span", { className: "wbn-path" }, ws.dir) : h("span", null, t.noDir)),
            ws.description ? h("p", { className: "wbn-prose" }, ws.description) : null,
            h("div", { className: "wbn-ws-actions" },
              h("button", {
                type: "button", className: "wbn-btn is-primary",
                onClick: function () { if (typeof props.onNavigate === "function") props.onNavigate("tasks", { workspaceIds: [id] }); },
              }, t.openTasks),
              h("button", { type: "button", className: "wbn-btn", onClick: function () { openForm("edit", ws); } }, t.edit),
              h("button", { type: "button", className: "wbn-btn is-danger", onClick: function () { setAsk({ ws: ws, count: count }); } }, t.del)));
        },
      });
    }

    function confirmDelete() {
      if (!ask) return;
      api.call("taskWorkspaces.delete", { id: String(ask.ws.id) }).then(function (r) {
        try { result(r); } catch (e) { setToast(String((e && e.message) || e)); return; }
        setAsk(null); stack.pop("workspace-detail"); reload(); setToast(t.removed);
      }, function (e) { setToast(String((e && e.message) || e)); });
    }

    var list = records || [];
    var keyword = query.trim().toLowerCase();
    var shown = list.filter(function (w) {
      if (!keyword) return true;
      return [w.title, w.name, w.dir, w.description].some(function (v) { return String(v || "").toLowerCase().indexOf(keyword) >= 0; });
    });

    return h("div", { className: "wbn-root wbn-workspaces", "data-wb-layout": "narrow" },
      h("div", { className: "wbn-topbar" },
        h("div", { className: "wbn-topbar-title" },
          h("strong", null, t.title),
          h("span", { className: "wbn-path" }, t.count(shown.length))),
        h("button", { type: "button", className: "wbn-icon", "aria-label": t.create, onClick: function () { openForm("create", null); } },
          h(Icon, { name: "folderPlus", size: 16 }))),
      h("div", { className: "wbn-searchbar" },
        h("input", {
          className: "wbn-input", value: query, placeholder: t.search, "aria-label": t.search,
          onChange: function (event) { setQuery(event.target.value); },
        })),
      h(panelHost.PanelHost, { h: h, React: React, store: stack },
        h("div", { className: "wbn-screen" },
          h("div", { className: "wbn-scroll wbn-ws-list", "data-wb-region": "workspace-list" },
            error ? h("div", { className: "wbn-error", role: "alert" }, error) : null,
            busy && !list.length ? h("div", { className: "wbn-hint" }, t.loading) : null,
            !busy && !error && !list.length ? h("div", { className: "wbn-hint" }, t.empty) : null,
            !busy && !error && list.length && !shown.length ? h("div", { className: "wbn-hint" }, t.noMatch) : null,
            shown.map(function (w) {
              var id = String(w.id);
              return h("button", {
                key: id, type: "button", className: "wbn-card wbn-ws-row", "data-workspace-id": id,
                onClick: function () { openDetail(w); },
              },
                h("span", { className: "wbn-ws-row-title" }, String(w.title || w.name || id)),
                h("span", { className: "wbn-meta" },
                  h("span", null, t.tasks(Number(w.taskCount) || 0)),
                  h("span", null, w.dir || t.noDir)));
            })))),
      ask ? h("div", { className: "wbn-confirm", role: "alertdialog", "aria-modal": "true" },
        h("p", null, ask.count > 0 ? t.deleteWithTasks(String(ask.ws.title || ask.ws.name || ""), ask.count) : t.deletePlain(String(ask.ws.title || ask.ws.name || ""))),
        h("div", { className: "wbn-confirm-actions" },
          h("button", { type: "button", className: "wbn-btn", onClick: function () { setAsk(null); } }, t.cancel),
          h("button", { type: "button", className: "wbn-btn is-danger", onClick: confirmDelete }, t.confirm))) : null,
      toast ? h("div", { className: "wbn-toast", role: "status" }, toast) : null);
  };
};
