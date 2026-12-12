// 窄屏流程工具箱：三个壳（单任务流 / 双层列表 / 三栏）共用同一套状态与形态件接线。
//
// 这里只放「接线」——状态从哪来、面板怎么压、长按菜单怎么弹、屏栈怎么退。
// 具体版式（几栏、行高、有没有摘要）留在各自 flows/*.cjs 里，壳与壳之间不共享版式，
// 但绝不能各写一份「返回该关谁」的逻辑，否则三档的行为会慢慢分叉。
"use strict";

var PS = require("../../../../lib/panel-host.cjs");
var QM = require("../../../../lib/quick-menu.cjs");
var G = require("../../../../lib/gestures.cjs");
var NAV = require("./nav.cjs");
var TXT = require("./narrow-text.cjs");

// 面板正文按「声明」取：面板栈里存的是纯数据，正文在渲染时用当前模型拼出来，
// 这样换档后旧栈里的面板也能继续渲染，而不是拿着上一层壳的闭包。
var CTX = { current: null };

module.exports = function createFlowKit(deps) {
  var React = deps.React;
  var h = React.createElement;
  var Icon = deps.Icon;
  var renderOverlays = deps.renderOverlays;

  var panels = require("./panels.cjs")({ React: React, Icon: Icon, todayISO: TXT.todayISO, addDays: TXT.addDays });
  var rows = require("./row.cjs")({ React: React, Icon: Icon, dueText: TXT.dueText, pClass: deps.pClass });
  var compose = require("./compose.cjs")({ React: React, Icon: Icon, txt: TXT.txt, todayISO: TXT.todayISO, addDays: TXT.addDays });
  var detail = require("./detail.cjs")({
    React: React,
    Icon: Icon,
    txt: TXT.txt,
    dueText: TXT.dueText,
    dayGap: TXT.dayGap,
    isFinished: TXT.isFinished,
    statusInfo: deps.statusInfo,
    pClass: deps.pClass,
    PathCrumbs: deps.PathCrumbs,
    Slot: deps.Slot,
  });

  /** 面板正文入口：所有面板都从这里渲染，面板数据里只记「我是谁」。 */
  function renderPanel(args) {
    var ctx = CTX.current || {};
    var panel = (args && args.panel) || {};
    var Body = panels.BODIES[panel.panel] || panels.BODIES.actions;
    var task = ctx.taskOf ? ctx.taskOf(panel.taskId) : null;
    return h(Body, {
      m: ctx.m,
      t: ctx.t,
      close: args.close,
      task: task,
      panel: panel,
      push: function (spec) { if (ctx.pushPanel) ctx.pushPanel(spec); },
      onEdit: function (target) { if (ctx.openCompose) ctx.openCompose("edit", target); },
      onTimeline: function (target) { if (ctx.openTimeline) ctx.openTimeline(target); },
      onCreate: function () { if (ctx.openCompose) ctx.openCompose("create"); },
    });
  }

  /**
   * 取一份流程上下文。所有壳都先调它，再按自己的版式铺内容。
   * 状态归属：数据与筛选在 tasks-state，屏栈/折叠/选中在 nav，面板栈在 panel-host。
   */
  function useFlow(m, lang) {
    var nav = NAV.navFor(m.api, { view: "tasks" });
    var snap = NAV.useNav(React, m.api, { view: "tasks" });
    var panelState = PS.usePanels(React, nav.panels);
    var t = TXT.txt(lang);
    var quickState = React.useState(null);
    var quick = quickState[0];
    var setQuick = quickState[1];
    var screens = snap.screens || [];
    var screen = screens.length ? screens[screens.length - 1] : null;

    // 屏栈里存的是任务快照：分页/刷新把记录换掉后，详情屏不能突然变成「任务不存在」。
    function liveTask(id) {
      var records = (m.data && m.data.records) || [];
      for (var i = 0; i < records.length; i += 1) if (String(records[i].id) === String(id)) return records[i];
      return null;
    }
    function taskOf(id) {
      var live = liveTask(id);
      if (live) return live;
      for (var i = screens.length - 1; i >= 0; i -= 1) if (String(screens[i].taskId) === String(id) && screens[i].task) return screens[i].task;
      return null;
    }

    function pushPanel(spec) {
      if (!spec) return;
      nav.panels.push({
        id: spec.id || spec.panel,
        kind: spec.kind || "bottom",
        title: spec.title || "",
        panel: spec.panel || "actions",
        taskId: spec.taskId || null,
        render: renderPanel,
      });
    }

    function back() {
      if (panelState.depth) {
        nav.panels.pop();
        return true;
      }
      if (screens.length) {
        nav.popScreen();
        return true;
      }
      if (snap.selected) {
        nav.setSelected(null);
        return true;
      }
      return false;
    }

    function openDetail(task) {
      setQuick(null);
      nav.setSelected(task.id);
      nav.pushScreen({ kind: "detail", taskId: String(task.id), task: task });
    }

    function openCompose(mode, task) {
      setQuick(null);
      nav.pushScreen({
        kind: "compose",
        mode: mode || "create",
        taskId: task ? String(task.id) : null,
        task: task || null,
        draft: task ? null : undefined,
      });
    }

    function openTimeline(task) {
      if (task) m.setTimelineTask(task);
    }

    function toggle(task) {
      if (TXT.isFinished(task)) m.update(task, { type: "0", status: "0" });
      else m.update(task, { type: "0", status: "2", date: TXT.todayISO() });
    }

    /** 长按：贴着触点弹就地动作菜单（改期/优先级/移表……），不走底 sheet。 */
    function openMenu(task, point) {
      setQuick({ task: task, x: (point && point.clientX) || 0, y: (point && point.clientY) || 0 });
    }

    function openActions(task) {
      setQuick(null);
      pushPanel({ id: "actions:" + task.id, kind: "bottom", panel: "actions", title: t.more, taskId: String(task.id) });
    }

    CTX.current = {
      m: m,
      t: t,
      pushPanel: pushPanel,
      taskOf: taskOf,
      openCompose: openCompose,
      openTimeline: openTimeline,
    };

    var ctx = {
      m: m,
      t: t,
      lang: lang,
      nav: nav,
      snap: snap,
      screens: screens,
      screen: screen,
      panels: panelState,
      quick: quick,
      setQuick: setQuick,
      back: back,
      openDetail: openDetail,
      openCompose: openCompose,
      openTimeline: openTimeline,
      toggle: toggle,
      openMenu: openMenu,
      openActions: openActions,
      pushPanel: pushPanel,
      taskOf: taskOf,
      rows: rows,
      compose: compose,
      detail: detail,
      boards: null,
    };

    // —— 公共渲染件 ——

    /** 屏栈顶部：有屏就整屏替换主平面，没有就返回 null 交给壳铺列表。 */
    ctx.screenNode = function () {
      if (!screen) return null;
      if (screen.kind === "compose") {
        var editing = screen.mode === "edit" ? taskOf(screen.taskId) : null;
        return h(compose.ComposeScreen, {
          lang: lang,
          t: t,
          mode: screen.mode || "create",
          task: editing || screen.task || null,
          draft: screen.draft || null,
          tables: (m.tables || []).map(function (table) {
            return { id: table.id, name: table.name, path: table.path };
          }),
          api: m.api,
          onDraft: function (draft) { nav.saveDraft(draft); },
          onCancel: function () { nav.popScreen(); },
          onSaved: function (msg) {
            nav.popScreen();
            m.refreshList();
            m.refreshTree();
            m.say(msg);
          },
        });
      }
      var task = taskOf(screen.taskId);
      if (!task) return h("div", { className: "wbn-screen" }, h("p", { className: "wbn-hint" }, t.noTask));
      return h(detail.DetailScreen, {
        model: m,
        nav: nav,
        task: task,
        lang: lang,
        txt: t,
        onBack: function () { nav.popScreen(); },
        onMore: function (event, target) { openActions(target); },
        onToggle: toggle,
        onReschedule: function (event, target) {
          pushPanel({ id: "reschedule:" + target.id, kind: "bottom", panel: "reschedule", title: t.reschedule, taskId: String(target.id) });
        },
        onTimeline: openTimeline,
      });
    };

    /** 面板层：基础内容 + 栈内面板（共享件负责遮罩、Escape、焦点与滚动锁）。 */
    ctx.host = function (children) {
      return h(PS.PanelHost, { h: h, React: React, store: nav.panels }, children);
    };

    /** 长按菜单。QuickMenu 自己处理点外关闭、Esc 与焦点归还，这里只给条目。 */
    ctx.quickNode = function () {
      if (!quick || !quick.task) return null;
      var task = quick.task;
      var done = TXT.isFinished(task);
      var items = [
        {
          key: "toggle",
          label: done ? t.reopen : t.complete,
          icon: function () { return h(Icon, { name: done ? "restart" : "check", size: 15 }); },
          onSelect: function () { setQuick(null); toggle(task); },
        },
        {
          key: "reschedule",
          label: t.reschedule,
          icon: function () { return h(Icon, { name: "calendar", size: 15 }); },
          onSelect: function () {
            setQuick(null);
            pushPanel({ id: "reschedule:" + task.id, kind: "bottom", panel: "reschedule", title: t.reschedule, taskId: String(task.id) });
          },
        },
        {
          key: "priority",
          label: t.priority,
          icon: function () { return h(Icon, { name: "chart", size: 15 }); },
          onSelect: function () {
            setQuick(null);
            pushPanel({ id: "priority:" + task.id, kind: "bottom", panel: "priority", title: t.priority, taskId: String(task.id) });
          },
        },
        {
          key: "move",
          label: t.move,
          icon: function () { return h(Icon, { name: "table", size: 15 }); },
          onSelect: function () {
            setQuick(null);
            pushPanel({ id: "move:" + task.id, kind: "bottom", panel: "move", title: t.move, taskId: String(task.id) });
          },
        },
        {
          key: "edit",
          label: t.edit,
          icon: function () { return h(Icon, { name: "pencil", size: 15 }); },
          onSelect: function () { setQuick(null); openCompose("edit", task); },
        },
      ];
      return h(QM.QuickMenu, {
        h: h,
        React: React,
        x: quick.x,
        y: quick.y,
        items: items,
        label: task.title,
        onClose: function () { setQuick(null); },
      });
    };

    /** 页脚：翻页 + 新建（拇指区）。选择模式时换成批量条。 */
    ctx.footerNode = function (opts) {
      var extra = (opts && opts.extra) || null;
      if (m.selectionMode) {
        return h(
          "footer",
          { className: "wbn-actions", "data-wb-region": "selection-actions" },
          h("span", { className: "wbn-selected" }, t.selectedCount + " " + (m.selectedIds ? m.selectedIds.size : 0) + " " + t.items),
          h(
            "button",
            { type: "button", className: "wbn-btn is-primary", onClick: function () { m.setSelectedOpen(true); } },
            t.select
          ),
          h(
            "button",
            { type: "button", className: "wbn-btn", onClick: function () { m.clearSelection(); } },
            t.cancel
          )
        );
      }
      return h(
        "footer",
        { className: "wbn-actions", "data-wb-region": "flow-actions" },
        h(
          "button",
          {
            type: "button",
            className: "wbn-btn is-icon",
            "aria-label": t.prev,
            disabled: m.pageNumber <= 1 ? "disabled" : null,
            onClick: function () { m.setPageNumber(Math.max(1, m.pageNumber - 1)); },
          },
          h(Icon, { name: "left", size: 15 })
        ),
        h("span", {
            className: "wbn-page",
            // 底条只有一行的宽度：数字用「1 / 3」，完整说法留给读屏（aria-label 仍念「第 1 页 / 共 3」）。
            "aria-label": t.page + " " + m.pageNumber + " " + t.pageOf + " " + m.totalPages,
          }, m.pageNumber + " / " + (m.totalPages || 1)),
        h(
          "button",
          {
            type: "button",
            className: "wbn-btn is-icon",
            "aria-label": t.next,
            disabled: m.pageNumber >= m.totalPages ? "disabled" : null,
            onClick: function () { m.setPageNumber(Math.min(m.totalPages || 1, m.pageNumber + 1)); },
          },
          h(Icon, { name: "right", size: 15 })
        ),
        extra,
        h(
          "button",
          { type: "button", className: "wbn-btn is-primary", "data-wb-action": "new-task", onClick: function () { openCompose("create"); } },
          h(Icon, { name: "plus", size: 15 }),
          t.newTask
        )
      );
    };

    /** 顶栏：一行，目录 + 标题 + 筛选 + ⋯。 */
    ctx.topbarNode = function (opts) {
      var title = (opts && opts.title) || titleOf(m);
      return h(
        "header",
        { className: "wbn-topbar" },
        h(
          "button",
          {
            type: "button",
            className: "wbn-icon",
            "aria-label": t.tree,
            "data-wb-action": "open-tree",
            onClick: function () { pushPanel({ id: "tree", kind: "full", panel: "tree", title: t.tree }); },
          },
          h(Icon, { name: "tree", size: 16 })
        ),
        h("div", { className: "wbn-topbar-title" }, h("strong", null, title)),
        h(
          "button",
          {
            type: "button",
            className: "wbn-icon",
            "aria-label": t.filter,
            "data-wb-action": "open-filter",
            onClick: function () { pushPanel({ id: "filter", kind: "full", panel: "filter", title: t.filter }); },
          },
          h(Icon, { name: "filter", size: 16 })
        ),
        h(
          "button",
          {
            type: "button",
            className: "wbn-icon",
            "aria-label": t.more,
            "data-wb-action": "open-more",
            onClick: function () { pushPanel({ id: "more", kind: "bottom", panel: "more", title: t.more }); },
          },
          h(Icon, { name: "more", size: 16 })
        )
      );
    };

    /** 记录平铺：顺序完全是数据层给的（与服务端分页一致），不再按日期切段、不带段头。 */
    ctx.recordsNode = function (opts) {
      var Row = (opts && opts.row) || rows.NarrowRow;
      var onOpen = (opts && opts.onOpen) || openDetail;
      // 勾选框由版式显式决定，缺省保留（矮屏与平板三栏面板里各自决定）。
      var checkable = !opts || opts.checkable !== false;
      var records = (m.data && m.data.records) || [];
      if (!m.data && m.loading) return h("p", { className: "wbn-hint" }, t.loading);
      if (!records.length) return h("p", { className: "wbn-hint" }, t.noTask);
      return records.map(function (task) {
        return h(Row, {
          key: String(task.id),
          task: task,
          lang: lang,
          gap: TXT.dayGap(task.targetDate),
          t: t,
          selectionMode: m.selectionMode,
          checked: m.selectedIds ? m.selectedIds.has(String(task.id)) : false,
          checkable: checkable,
          onOpen: onOpen,
          onToggle: toggle,
          onCheck: function (target) { m.toggleSelect(target.id); },
          onMenu: openMenu,
          disabled: false,
        });
      });
    };

    ctx.overlaysNode = function () {
      return renderOverlays ? renderOverlays(m) : null;
    };

    return ctx;
  }

  /** 标题取当前目录名：目录树路径最后一个节点，没有就「全部」。 */
  function titleOf(m) {
    var path = m.currentPath;
    if (Array.isArray(path) && path.length) {
      var last = path[path.length - 1];
      if (last && last.name) return String(last.name);
    }
    return m.t && m.t.all ? m.t.all : "全部";
  }

  return { useFlow: useFlow, rows: rows, panels: panels, renderPanel: renderPanel };
};
