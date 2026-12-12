// dsh-workbench-tasks 浏览器侧源码。构建：node scripts/build/build-addon-clients.mjs → lib/client.js
(function () {
  "use strict";

  var host = window.__WB_HOST__;
  if (!host) {
    console.error("[wb-addon-tasks] 宿主桥 window.__WB_HOST__ 不存在，视图未注册");
    module.exports = { name: "dsh-workbench-tasks", inject: [], apply: function () {} };
    return;
  }
  var limits = require('../shared/tree/limits.cjs');
  var React = require("react");
  // 客户端注册的版本号同样只认 package.json，避免与 package.json / 服务端注册三处漂移。
  var h = React.createElement;
  var TagFilter = require("./ui/tagfilter.cjs");
  var WorkspaceFilter = require("./ui/workspacefilter.cjs");
  var statsView = require("./views/stats.cjs");
  // 统计页四壳（69 稿 §4）：每档独立组件引用，换档只换壳；取数状态在 stats/store.cjs 模块级总线里。
  var TasksStatsWideShell = require("./views/stats/wide-shell.cjs");
  var TasksStatsMidShell = require("./views/stats/mid-shell.cjs");
  var TasksStatsCompactShell = require("./views/stats/compact-shell.cjs");
  var TasksStatsNarrowShell = require("./views/stats/narrow-shell.cjs");
  // 配置统一从宿主配置中心读取，不再有插件自带的配置视图。
  var configClient = require("../../lib/config-client.cjs");

  var COPY = require("./ui/copy.cjs");
  // 标签是可选子插件：以宿主已安装/启用列表为准；旧宿主没有列表时返回 true，交给后端降级。
  function hostHasAddon(id) {
    var list = host.addons;
    if (!Array.isArray(list)) return true;
    return list.some(function (a) { return a && a.id === id && a.enabled !== false; });
  }

  var STATUS = {
    "0": { zh: "已开启", en: "Active", cls: "active" },
    "1": { zh: "已关闭", en: "Closed", cls: "shutdown" },
    "2": { zh: "已完成", en: "Done", cls: "done" },
    "3": { zh: "已重启", en: "Restarted", cls: "restarted" },
    "4": { zh: "已接取", en: "Claimed", cls: "claimed" },
  };

  var icons = require("./ui/icons.cjs"), ICONS = icons.ICONS, Icon = icons.Icon;
  var createOverlay = require("../../lib/overlay.cjs");
  // 工作区文案只此一份：宽档与窄壳都从 views/workspace/copy.cjs 取，视图内不再 require 业务文件。
  var WorkspaceCopy = require("./views/workspace/copy.cjs");
  var workspaceView = require("./views/workspace-view.cjs")({ React: React, Icon: Icon, createOverlay: createOverlay, copy: WorkspaceCopy });
  // 工作区窄档壳：列表主平面 + 整屏详情/表单面板（见 views/workspace/narrow-shell.cjs 文件头）。
  // 标签页标题左侧图标：宿主统一按 size 14 渲染，两边都传 14 兜底。
  function tabIcon(name) { return function TasksTabIcon() { return React.createElement(Icon, { name: name, size: 14 }); }; }

  // 计划完成倒计时：按秒刷新，超过计划完成时间后转为「逾期 hh:mm:ss」。
  function Countdown(props) {
    var s = React.useState(Date.now());
    var now = s[0];
    var setNow = s[1];
    React.useEffect(function () {
      var id = setInterval(function () { setNow(Date.now()); }, 1000);
      return function () { clearInterval(id); };
    }, []);
    var diff = props.target - now;
    var over = diff < 0;
    var total = Math.floor(Math.abs(diff) / 1000);
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var text = (over ? "逾期 " : "") + pad(Math.floor(total / 3600)) + ":" + pad(Math.floor((total % 3600) / 60)) + ":" + pad(total % 60);
    return h("span", {
      className: "wbt-countdown" + (over ? " overdue" : diff < 3600000 ? " soon" : ""),
      title: over ? "已超过计划完成时间" : "距计划完成",
    }, h(Icon, { name: "clock", size: 11 }), h("span", { className: "wbt-cd-num" }, text));
  }

  // 时间线样式并入插件全局样式：时间线页、时间线弹窗与「新建任务」弹窗共用一份，
  // 避免只在某个视图里 <style> 注入、其他入口退回浏览器默认按钮。
  // 抽到 ui/inject-css.cjs 是因为插槽贡献组件渲染在别的插件界面里，也要能自己保证样式到位。
  var injectCss = require("./ui/inject-css.cjs");
  var WorkspaceNarrowView = require("./views/workspace/narrow-shell.cjs")({ React: React, Icon: Icon, injectCss: injectCss });

  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(" ");
  }
  function addDays(n) {
    var d = new Date();
    d.setDate(d.getDate() + Number(n || 0));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function daysBetween(dateText) {
    if (!dateText) return null;
    var d = new Date(String(dateText) + "T00:00:00");
    if (Number.isNaN(d.getTime())) return null;
    var n = new Date();
    n.setHours(0, 0, 0, 0);
    return Math.round((d.getTime() - n.getTime()) / 86400000);
  }
  /** "工作, 开发" → ["工作","开发"]（去空、去重，保留顺序）。 */
  function splitTags(text) {
    var out = [];
    String(text || "").split(/[,，]/).forEach(function (x) {
      var v = String(x).trim();
      if (v && out.indexOf(v) < 0) out.push(v);
    });
    return out;
  }
  function tagNames(task) {
    return (task && task.tags ? task.tags : []).map(function (x) { return String(x.name || ""); }).filter(Boolean);
  }
  function statusInfo(id) {
    return STATUS[String(id)] || STATUS["0"];
  }
  function treeFlat(nodes, depth, out) {
    var arr = out || [];
    for (var i = 0; i < (nodes || []).length; i++) {
      var n = nodes[i];
      arr.push({ id: String(n.id), name: n.name, type: String(n.type), depth: depth || 0 });
      if (n.children && n.children.length) treeFlat(n.children, (depth || 0) + 1, arr);
    }
    return arr;
  }
  function treeWalk(nodes, depth, out) {
    var arr = out || [];
    for (var i = 0; i < (nodes || []).length; i++) {
      var n = nodes[i];
      arr.push({ node: n, depth: depth || 0 });
      if (n.children && n.children.length) treeWalk(n.children, (depth || 0) + 1, arr);
    }
    return arr;
  }
  function findFirstTable(nodes) {
    for (var i = 0; i < (nodes || []).length; i++) {
      var n = nodes[i];
      if (String(n.type) === "1") return n;
      var found = findFirstTable(n.children || []);
      if (found) return found;
    }
    return null;
  }
  function findNode(nodes, id) {
    for (var i = 0; i < (nodes || []).length; i++) {
      var n = nodes[i];
      if (String(n.id) === String(id)) return n;
      var found = findNode(n.children || [], id);
      if (found) return found;
    }
    return null;
  }
  function allTables(nodes) {
    return treeFlat(nodes).filter(function (n) { return n.type === "1"; });
  }
  function pClass(n) {
    return n >= 6 ? "high" : n >= 3 ? "mid" : "low";
  }
  function stars(n) {
    var v = Number(n || 0);
    var full = Math.floor(v);
    var half = v - full >= 0.5;
    var out = "";
    for (var i = 0; i < full; i++) out += "★";
    if (half) out += "⯪";
    for (var j = full + (half ? 1 : 0); j < 5; j++) out += "☆";
    return out;
  }

  // 路径图标与任务树保持一致：根=屋、组=文件夹、表=表格。
  function pathIcon(type) {
    var code = String(type);
    return code === "1" ? "table" : code === "2" ? "house" : "folder";
  }

  function PathCrumbs(props) {
    var path = props.path || [];
    if (!path.length) return null;
    return h("div", { className: "wbt-path" }, path.map(function (p, i) {
      return h(React.Fragment, { key: p.id + "-" + i },
        i > 0 ? h("span", { className: "sep", children: "›" }) : null,
        h("button", {
          type: "button",
          title: p.name || p.id,
          onClick: function (e) {
            e.stopPropagation();
            if (props.onPick) props.onPick(p, i, path);
          },
        }, h(Icon, { name: pathIcon(p.type), size: 11 }), h("span", null, p.name || p.id))
      );
    }));
  }

  var TaskItem = require("./item/task-item.cjs")({ React: React, statusInfo: statusInfo, stars: stars, pClass: pClass,
    today: today, daysBetween: daysBetween, cx: cx, Icon: Icon, Countdown: Countdown, PathCrumbs: PathCrumbs,
    // 任务详情也开 item.actions 落点：来源插件把「回到原处」挂进来。
    Slot: host.Slot });

  function TreeNode(props) {
    var node = props.node;
    var t = props.t;
    var expanded = props.expanded;
    var isExpanded = expanded.has(String(node.id));
    var hasKids = node.children && node.children.length > 0;
    var selected = props.selectedTable === String(node.id) || (!props.selectedTable && props.selectedGroup === String(node.id));
    var isTable = String(node.type) === "1";
    var isRoot = String(node.parent) === "0" || String(node.parentId) === "0";
    var pad = 3 + (props.depth || 0) * 15;
    var editing = props.edit && String(props.edit.id) === String(node.id);
    var kids = node.children ? node.children.length : 0;

    function toggle(e) {
      e.stopPropagation();
      props.onToggle(node.id);
    }
    function select() {
      props.onSelect(node);
    }
    function stop(fn) {
      return function (e) { e.stopPropagation(); fn(); };
    }
    function drop(e) {
      e.preventDefault();
      e.stopPropagation();
      var src = props.dragId;
      if (!src || String(src) === String(node.id)) return;
      // 任务组（含没有任何子节点的空组）一律接收为子节点；停到任务表上则作为同级插入
      var asChild = !isTable;
      props.onMove(src, node.id, asChild ? 0 : 2);
    }
    return h("div", null,
      h("div", {
        className: cx("wbt-tree-row", selected && "sel", props.dropId === String(node.id) && "drop"),
        style: { paddingLeft: pad + "px" },
        draggable: props.manager && !isRoot,
        onDragStart: function (e) { props.onDragStart(node.id); },
        onDragOver: function (e) { e.preventDefault(); props.onDragOver(node.id); },
        onDrop: drop,
      },
        isTable || !hasKids
          ? h("span", { className: "wbt-tw void" })
          : h("button", { className: "wbt-tw", "aria-label": node.name, "aria-expanded": !!isExpanded, onClick: toggle }, h(Icon, { name: isExpanded ? "down" : "right", size: 12 })),
        h("span", { className: "wbt-ti" }, h(Icon, { name: isRoot ? "house" : isTable ? "table" : isExpanded ? "folderOpen" : "folder", size: 13 })),
        h("div", { className: "wbt-tn", onClick: select, title: node.description ? node.name + "\n" + node.description : node.name },
          editing ? h("input", {
            className: "wbt-input", style: { padding: "2px 6px", fontSize: "12px", width: "150px" },
            value: props.editName, maxLength: limits.NAME_MAX,
            autoFocus: true,
            onClick: function (e) { e.stopPropagation(); },
            onChange: function (e) { props.onEditName(e.target.value); },
            onKeyDown: function (e) {
              if (e.key === "Enter") { e.preventDefault(); props.onRename(node.id, props.editName); }
              if (e.key === "Escape") props.onCancelEdit();
            },
            onBlur: function () { props.onRename(node.id, props.editName); },
          }) : h("span", { className: "nm" }, node.name),
          !editing && node.description ? h("span", { className: "wbt-tdesc" }, String(node.description).replace(/\s+/g, " ")) : null,
          !isTable && hasKids && !editing ? h("span", { className: "wbt-tcnt" }, kids) : null
        ),
        h("div", { className: "wbt-tacts" },
          !isTable ? h("button", { title: t.addGroup, "aria-label": t.addGroup, onClick: stop(function () { props.onAdd(node.id, "0"); }) }, h(Icon, { name: "folderPlus", size: 12 })) : null,
          !isTable ? h("button", { title: t.addTable, "aria-label": t.addTable, onClick: stop(function () { props.onAdd(node.id, "1"); }) }, h(Icon, { name: "filePlus", size: 12 })) : null,
          !isRoot ? h("button", { title: t.rename, "aria-label": t.rename, onClick: stop(function () { props.onEdit(node); }) }, h(Icon, { name: "pencil", size: 12 })) : null,
          props.manager && !isRoot ? h("button", { title: t.del, "aria-label": t.del, className: "wbt-danger", onClick: stop(function () { props.onDelete(node); }) }, h(Icon, { name: "trash", size: 12 })) : null
        )
      ),
      isExpanded && hasKids ? h("div", null, node.children.map(function (kid) {
        return h(TreeNode, Object.assign({}, props, { key: kid.id, node: kid, depth: (props.depth || 0) + 1 }));
      })) : null
    );
  }

  function NodeModal(props) {
    var t = props.t;
    var node = props.node || null;
    var editing = !!node;
    var f = React.useState({
      name: node ? String(node.name || "") : "",
      description: node ? String(node.description || "") : "",
    });
    var form = f[0], setForm = f[1];
    var err = React.useState("");
    var error = err[0], setError = err[1];
    var busy = React.useState(false);
    var isBusy = busy[0], setBusy = busy[1];

    function set(k, v) {
      var next = Object.assign({}, form);
      next[k] = v;
      setForm(next);
    }
    function submit() {
      var name = String(form.name || "").trim();
      if (!name) { setError(t.needName); return; }
      if (name.length > limits.NAME_MAX) { setError(t === COPY.en ? "Name cannot exceed " + limits.NAME_MAX + " characters" : "名称不能超过 " + limits.NAME_MAX + " 个字符"); return; }
      setBusy(true);
      setError("");
      var desc = String(form.description || "");
      var req = editing
        ? props.api.call("taskNodes.update", { id: node.id, name: name, description: desc })
        : props.api.call("taskNodes.create", { parentId: props.parentId, type: props.type, name: name, description: desc });
      req.then(function (r) {
        if (!r || !r.ok) { setError((r && r.error) || "failed"); setBusy(false); return; }
        props.onSaved(editing ? "update" : "create");
      }).catch(function (e) { setError(String((e && e.message) || e)); setBusy(false); });
    }

    var isTable = String(node ? node.type : props.type) === "1";
    var title = editing ? (isTable ? t.editTable : t.editGroup) : (isTable ? t.addTable : t.addGroup);
    return h("div", { className: "wbt-modal-mask", onMouseDown: function (e) { if (e.target === e.currentTarget) props.onClose(); } },
      h("div", { className: "wbt-modal" },
        h("div", { className: "wbt-modal-head" }, h("h3", null, title), h("button", { className: "wbt-icon", onClick: props.onClose }, "×")),
        h("div", { className: "wbt-form" },
          h("label", { className: "wbt-field full" }, h("span", null, t.nodeName + " *"),
            h("input", { className: "wbt-input", "aria-label": t.nodeName, value: form.name, maxLength: limits.NAME_MAX, autoFocus: true, onChange: function (e) { set("name", e.target.value); } })),
          h("label", { className: "wbt-field full" }, h("span", null, t.nodeDesc),
            h("textarea", { className: "wbt-textarea", rows: 3, value: form.description, placeholder: t.nodeDescPh, onChange: function (e) { set("description", e.target.value); } }))
        ),
        error ? h("div", { className: "wbt-err", role: "alert" }, error) : null,
        h("div", { className: "wbt-modal-foot" },
          h("button", { className: "wbt-btn ghost", onClick: props.onClose }, t.cancel),
          h("button", { className: "wbt-btn primary", disabled: isBusy, onClick: submit }, isBusy ? "…" : (editing ? t.save : t.create))
        )
      )
    );
  }

  var CreateModal = require("./modals/create-modal.cjs")({ React: React, allTables: allTables, tagNames: tagNames, splitTags: splitTags, today: today, addDays: addDays, hostHasAddon: hostHasAddon });

  // 插槽贡献：把「从邮件建任务」挂进邮件视图的动作条。
  var slotTaskFromMessage = require("./views/slot-task-from-message.cjs")({ React: React, Icon: Icon, injectCss: injectCss });

  var TimelineModal = require("./timeline/task-timeline-modal.cjs")(React, statusInfo);

  function DoneModal(props) {
    var t = props.t;
    var s = React.useState(Number(props.task.difficulty) || 0);
    var value = s[0], setValue = s[1];
    var rs = React.useState(String(props.task.review || ""));
    var review = rs[0], setReview = rs[1];
    var busy = React.useState(false);
    var isBusy = busy[0], setBusy = busy[1];
    return h("div", { className: "wbt-modal-mask", onMouseDown: function (e) { if (e.target === e.currentTarget) props.onClose(); } },
      h("div", { className: "wbt-modal", style: { width: "420px" } },
        h("div", { className: "wbt-modal-head" }, h("h3", null, t.complete + " · " + props.task.title), h("button", { className: "wbt-icon", onClick: props.onClose }, "×")),
        h("div", { className: "wbt-mhint" }, t.difficultyHint),
        require("./item/difficulty-field.cjs")(React)(t, value, setValue, "wbt-done-difficulty", props.lang),
        h("label", { className: "wbt-field", style: { marginTop: "12px" } },
          h("span", null, t.review + " · " + t.reviewHint),
          h("textarea", { className: "wbt-textarea", rows: 3, placeholder: t.reviewPlaceholder, value: review, onChange: function (e) { setReview(e.target.value); } })
        ),
        h("div", { className: "wbt-modal-foot" },
          h("button", { className: "wbt-btn ghost", onClick: props.onClose }, t.cancel),
          h("button", { className: "wbt-btn primary", disabled: isBusy, onClick: function () {
            var difficulty = Number(value) || 0;
            setBusy(true);
            props.api.call("tasks.update", { id: props.task.id, type: "STATUS", status: "2", date: today(), difficulty: difficulty, review: String(review || "") }).then(function (r) {
              setBusy(false);
              if (r && r.ok) props.onDone();
              else props.onError((r && r.error) || "update failed");
            });
          } }, isBusy ? "…" : t.confirm)
        )
      )
    );
  }

  var EditModal = require("./modals/edit-modal.cjs")(React, statusInfo, stars);

  var BatchModal = require("./modals/batch-modal.cjs")(React, cx, Icon);

  var CFG_FALLBACK = {
    "ui.expandDepth": 2, "ui.confirmDelete": true, "ui.defaultPreset": "",
    "list.pageSize": 12, "list.sort": "auto",
    "form.defaultPriority": 1, "form.defaultDifficulty": 0, "form.defaultTargetOffset": 0,
    "stats.range": "30d", "stats.top": 10, "stats.showKpi": true,
    "stats.recentPublishLimit": 10, "stats.recentDoneLimit": 10, "stats.recentShutdownLimit": 10, "stats.recentClaimedLimit": 10,
    "stats.sections": ["eventTrend", "trend", "status", "priority", "difficulty", "aging", "overdue", "tables", "groups", "workspaces", "recent"],
  };

  // 记录视图的六个壳共用同一份依赖：卡片、路径面包屑与七个弹窗。窄档卡片要自己排版
// （标题两行、摘要两行、元信息一行），所以状态/星级/配色这几个纯展示助手也一并注入；
// 它们都不取数，只是把同一份数据换个密度呈现。
var tasksViewDeps = { React: React, statusInfo: statusInfo, stars: stars, pClass: pClass, daysBetween: daysBetween, configClient: configClient, CFG_FALLBACK: CFG_FALLBACK, COPY: COPY, injectCss: injectCss, allTables: allTables, findFirstTable: findFirstTable, treeWalk: treeWalk, treeFlat: treeFlat, cx: cx, Icon: Icon, TaskItem: TaskItem, PathCrumbs: PathCrumbs, TagFilter: TagFilter, WorkspaceFilter: WorkspaceFilter, TreeNode: TreeNode, CreateModal: CreateModal, TimelineModal: TimelineModal, NodeModal: NodeModal, EditModal: EditModal, DoneModal: DoneModal, BatchModal: BatchModal };
  // 六个壳各自独立成文件、各自组状态与布局：宿主只挂命中那一个，
  // 所以不能像此前那样在入口里按 variant 再分叉挑壳（审计会判 VIEW_VARIANT_SHARED_COMPONENT）。
  // 宽档（桌面）不声明变体，直接回落到 views[].component 的 TasksWideView。
  // 窄屏形态件要的两样东西：宿主插槽（详情「来源」段）与共享弹层集合。
  // 弹层集合与宽档同一份，窄档弹窗只在 m.compact 下换成整屏 sheet，不另写一套。
  tasksViewDeps.Slot = host.Slot;
  tasksViewDeps.renderOverlays = require("./views/layouts/tasks-overlays.cjs")(tasksViewDeps);

  var TasksWideView = require("./views/tasks-view.cjs")(tasksViewDeps);
  var TasksPadView = require("./views/shells/pad-shell.cjs")(tasksViewDeps);
  var TasksCompactView = require("./views/shells/compact-shell.cjs")(tasksViewDeps);
  var TasksNarrowView = require("./views/shells/narrow-shell.cjs")(tasksViewDeps);
  var TasksShortView = require("./views/shells/short-shell.cjs")(tasksViewDeps);
  var TimelineView = require("./views/timeline-view.cjs")({ React: React, COPY: COPY, injectCss: injectCss, statusInfo: statusInfo, configClient: configClient, CFG_FALLBACK: CFG_FALLBACK, TaskItem: TaskItem, EditModal: EditModal, DoneModal: DoneModal, TimelineModal: TimelineModal, CreateModal: CreateModal });
  // 时间线窄档壳：宽档是「左列表 + 右成员」两列工作台，窄屏一列放不下，拆成
  // 列表主平面 + 整屏成员面板（见 views/timeline/narrow-shell.cjs 文件头）。
  var TimelineNarrowView = require("./views/timeline/narrow-shell.cjs")({ React: React, COPY: COPY, statusInfo: statusInfo, Icon: Icon, injectCss: injectCss });

  host.registerAddon({
    id: "wb-addon-tasks",
    version: __ADDON_VERSION__,
    icon: ICONS["list-checks"],
    // 贡献声明写在 registerAddon 里：卸载任务插件时宿主按 addonId 一起撤销，
    // 不会在邮件里留一个渲染即报错的孤儿按钮。
    slots: [{ slot: "item.actions", id: "tasks.create-from-mail", order: 100, component: slotTaskFromMessage }],
    views: [
      {
        id: "stats", icon: tabIcon("chart"), title: { zh: "统计", en: "Stats" }, component: TasksStatsWideShell, keepAlive: true,
        // 形态声明（69 号设计稿 §4）：一个尺寸段一个独立壳，清偿此前「compact 与兜底同组件」的假变体。
        // 谓词都是单叶 maxWidth、具体度相同，同分后写者胜，所以按「宽 → 窄」书写，最窄档在最后：
        //   ≤899 → mid；≤759 → compact；≤519 → narrow；更宽回落 StatsWide。
        // 阈值只在这里出现一次；各壳内不读宽度，结构差异写在壳自己的类名上。
        display: [
          { id: "mid", when: { maxWidth: 899 }, component: TasksStatsMidShell },
          { id: "compact", when: { maxWidth: 759 }, component: TasksStatsCompactShell },
          { id: "narrow", when: { maxWidth: 519 }, component: TasksStatsNarrowShell },
        ],
      },
      {
        id: "tasks", icon: tabIcon("list"), title: { zh: "记录", en: "Records" }, component: TasksWideView,
        // 形态声明：一个尺寸段一个独立壳，命中哪个就只挂哪个（宿主不会同时挂两个）。
        // 五档收敛成四档，每一档都有自己的结构，不留「只改行高」的空壳：
        //   pad   三栏（左目录/中列表/右详情）—— 760–899 与粗指针平板，合并原 mid 与 org-compact；
        //   narrow 单任务流 —— ≤519，一屏一件事；
        //   compact 双层列表（分组 + 行内摘要）—— 520–759；
        //   short  短屏网格压缩 —— maxHeight≤560，结构与单任务流一致、列数交给 CSS auto-fill。
        // 具体度相同时后写者胜，所以顺序是 pad → narrow → compact → short：
        //   390/320 → narrow；500×1200 → compact；834 与 1112×834 → pad；
        //   844×390 与 1280×520 → short；1280 及以上 → 不声明，回落 TasksWideView。
        // 阈值只在这里出现一次；各壳内不读宽度、不量容器，结构差异写在壳自己的类名上。
        display: [
          { id: "pad", when: { any: [{ maxWidth: 899 }, { all: [{ pointer: "coarse" }, { minWidth: 900 }] }] }, component: TasksPadView },
          // 宽度组按「同分后写者胜」降序书写：760–899 写 pad、520–759 写 compact、≤519 写 narrow，
          // 三档都命中时最窄的那条最后落笔，避免 390 宽被 759 的分组抢走。
          { id: "compact", when: { maxWidth: 759 }, component: TasksCompactView },
          { id: "narrow", when: { maxWidth: 519 }, component: TasksNarrowView },
          { id: "short", when: { maxHeight: 560 }, component: TasksShortView },
        ],
      },
      // 时间线/工作区窄档（≤519）各有一个独立壳：宽档是两列/多列工作台，单列放不下两件事，
      // 窄档改成「列表主平面 + 整屏面板」。520–899 仍走同一宽壳里的 display.isCompact 收口
      // （结构只差层叠，不另立壳），避免为「只改间距」造空壳。
      {
        id: "timeline", icon: tabIcon("timeline"), title: { zh: "时间线", en: "Timeline" }, component: TimelineView,
        display: [{ id: "narrow", when: { maxWidth: 519 }, component: TimelineNarrowView }],
      },
      {
        id: "workspace", icon: tabIcon("folder"), title: { zh: "工作区", en: "Workspaces" }, component: workspaceView.WorkspaceView,
        display: [{ id: "narrow", when: { maxWidth: 519 }, component: WorkspaceNarrowView }],
      },
    ],
  });

  module.exports = { name: "dsh-workbench-tasks", inject: [], apply: function () {} };
})();