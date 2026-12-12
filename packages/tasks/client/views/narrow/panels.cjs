// 窄档面板：动作菜单、改期、优先级、移表、目录、筛选、更多。
//
// 全部走 panel-host 的两种容器：短、可中断的动作走底 sheet；目录/筛选要滚要逐层看，走整屏。
// 删除在面板里做二次确认（系统 confirm 会压住底条、左右按钮还和系统语言相反）。
// 目录与筛选的正文直接复用状态层已经渲染好的 `m.treeBody` / `m.filterPanel`，
// 保证窄档和宽档看到的是同一棵树、同一组筛选条件——只是容器换了。
"use strict";

var DP = require("../../../../lib/date-picker.cjs");

module.exports = function createPanels(deps) {
  var React = deps.React;
  var h = React.createElement;
  var Icon = deps.Icon;
  var todayISO = deps.todayISO;
  var addDays = deps.addDays;

  /** 一行整行按钮：触屏目标 ≥40px，图标 + 文案 + 可选危险色。 */
  function MenuRow(props) {
    return h(
      "button",
      {
        type: "button",
        className: "wbn-menu-row" + (props.danger ? " is-danger" : ""),
        "data-wb-action": props.action,
        onClick: props.onClick,
      },
      props.icon ? h(Icon, { name: props.icon, size: 15 }) : null,
      h("span", { className: "wbn-menu-label" }, props.children)
    );
  }

  /** 删任务：面板内确认，确认后直接打接口（不再走 window.confirm）。 */
  function DeleteRow(props) {
    var state = React.useState(false);
    var confirm = state[0];
    var setConfirm = state[1];
    var m = props.m;
    var t = props.t;
    if (!confirm) {
      return h(MenuRow, { icon: "trash", danger: true, action: "delete", onClick: function () { setConfirm(true); } }, t.del);
    }
    return h(
      "div",
      { className: "wbn-confirm" },
      h("p", null, t.deleteTaskConfirm),
      h(
        "button",
        {
          type: "button",
          className: "wbn-btn is-danger",
          "data-wb-action": "delete-confirm",
          onClick: function () {
            props.close();
            m.api.call("tasks.delete", { id: props.task.id }).then(function (r) {
              if (r && r.ok) {
                m.refreshList();
                m.refreshTagNav();
                m.say(t.deleted);
              } else m.say((r && r.error) || "delete failed");
            });
          },
        },
        t.confirm
      ),
      h("button", { type: "button", className: "wbn-btn", onClick: function () { setConfirm(false); } }, t.cancel)
    );
  }

  function ActionsBody(props) {
    var m = props.m;
    var t = props.t;
    var task = props.task;
    var close = props.close;
    function run(fn) {
      close();
      fn();
    }
    return h(
      "div",
      { className: "wbn-menu" },
      h(MenuRow, { icon: "pencil", action: "edit", onClick: function () { run(function () { props.onEdit(task); }); } }, t.edit),
      h(MenuRow, { icon: "calendar", action: "reschedule", onClick: function () { props.push({ kind: "bottom", id: "reschedule:" + task.id, title: t.reschedule, panel: "reschedule", task: task }); } }, t.reschedule),
      h(MenuRow, { icon: "chart", action: "priority", onClick: function () { props.push({ kind: "bottom", id: "priority:" + task.id, title: t.priority, panel: "priority", task: task }); } }, t.priority),
      h(MenuRow, { icon: "table", action: "move", onClick: function () { props.push({ kind: "bottom", id: "move:" + task.id, title: t.move, panel: "move", task: task }); } }, t.move),
      h(MenuRow, { icon: "timeline", action: "timeline", onClick: function () { run(function () { props.onTimeline(task); }); } }, t.timeline),
      h(MenuRow, { icon: "select", action: "select", onClick: function () { run(function () { m.setSelectionMode(true); }); } }, t.select),
      h(DeleteRow, { m: m, t: t, task: task, close: close })
    );
  }

  function RescheduleBody(props) {
    var m = props.m;
    var t = props.t;
    var task = props.task;
    var options = [
      { label: t.dueToday, value: todayISO() },
      { label: t.dueTomorrow, value: addDays(1) },
      { label: t.dueWeekEnd, value: addDays(7) },
      { label: t.clearDate, value: "" },
    ];
    function pick(value) {
      m.update(task, { targetDate: value });
      m.say(t.savedToast);
      props.close();
    }
    return h(
      "div",
      { className: "wbn-menu" },
      h(
        "div",
        { className: "wbn-quick-dates" },
        options.map(function (item) {
          return h(
            "button",
            {
              key: item.label,
              type: "button",
              className: "wbn-chip" + (String(task.targetDate || "") === item.value ? " is-active" : ""),
              "data-wb-action": "reschedule-" + (item.value || "clear"),
              onClick: function () { pick(item.value); },
            },
            item.label
          );
        })
      ),
      h(DP.DatePicker, {
        React: React, h: h, prefix: "wbt", lang: m.lang,
        label: t.dateLabel, value: task.targetDate || "",
        onChange: pick,
      })
    );
  }

  function PriorityBody(props) {
    var m = props.m;
    var t = props.t;
    var task = props.task;
    return h(
      "div",
      { className: "wbn-menu" },
      [0, 1, 2, 3].map(function (value) {
        return h(
          MenuRow,
          {
            key: "p" + value,
            action: "priority-" + value,
            onClick: function () {
              m.update(task, { type: "1", priority: value });
              m.say(t.savedToast);
              props.close();
            },
          },
          "P" + value + (String(task.priority) === String(value) ? " ·" : "")
        );
      })
    );
  }

  function MoveBody(props) {
    var m = props.m;
    var t = props.t;
    var task = props.task;
    var tables = m.tables || [];
    return h(
      "div",
      { className: "wbn-menu" },
      tables.length
        ? tables.map(function (table) {
            return h(
              MenuRow,
              {
                key: String(table.id),
                icon: "table",
                action: "move-" + table.id,
                onClick: function () {
                  m.update(task, { tableId: table.id });
                  m.say(t.movedToast);
                  props.close();
                },
              },
              table.path || table.name || table.id
            );
          })
        : h("p", { className: "wbn-hint" }, t.emptyTree)
    );
  }

  /** 目录面板：复用状态层的树；选中目录后自动关面板（选完要立刻看见结果）。 */
  function TreeBody(props) {
    var m = props.m;
    var t = props.t;
    var start = String((m.target && m.target.tableId) || "") + "|" + String((m.target && m.target.groupId) || "");
    var current = String((m.target && m.target.tableId) || "") + "|" + String((m.target && m.target.groupId) || "");
    React.useEffect(function () {
      if (current !== start) props.close();
    }, [current]);
    return h(
      "div",
      { className: "wbn-tree-panel" },
      h(
        "form",
        {
          className: "wbn-search",
          onSubmit: function (event) {
            event.preventDefault();
          },
        },
        h("input", {
          className: "wbn-input",
          value: m.treeQuery,
          placeholder: t.treeSearch,
          "aria-label": t.treeSearch,
          onChange: function (event) { m.setTreeQuery(event.target.value); },
        })
      ),
      h("div", { className: "wbn-tree-body" }, m.treeBody),
      h(
        "button",
        { type: "button", className: "wbn-btn", onClick: function () { m.setTarget({ groupId: "", tableId: null }); } },
        t.all
      )
    );
  }

  /** 筛选面板：整屏，正文复用宽档同一份筛选器；底部「完成」把用户带回主平面。 */
  function FilterBody(props) {
    var m = props.m;
    var t = props.t;
    return h(
      "div",
      { className: "wbn-filter-panel" },
      h("div", { className: "wbn-filter-body" }, m.filterPanel),
      h(
        "div",
        { className: "wbn-actions" },
        h("button", { type: "button", className: "wbn-btn", onClick: props.close }, t.cancel),
        h("button", { type: "button", className: "wbn-btn is-primary", onClick: props.close }, t.confirm)
      )
    );
  }

  function MoreBody(props) {
    var m = props.m;
    var t = props.t;
    function run(fn) {
      props.close();
      fn();
    }
    return h(
      "div",
      { className: "wbn-menu" },
      h(MenuRow, { icon: "plus", action: "new", onClick: function () { run(props.onCreate); } }, t.newTask),
      h(MenuRow, { icon: "folderPlus", action: "add-group", onClick: function () { run(function () { m.addNode({ type: "0", parentId: m.footGroupId }); }); } }, t.addGroup),
      h(MenuRow, { icon: "filePlus", action: "add-table", onClick: function () { run(function () { m.addNode({ type: "1", parentId: m.footGroupId }); }); } }, t.addTable),
      h(MenuRow, { icon: "settings", action: "manager", onClick: function () { run(function () { m.setManager(true); }); } }, t.manage),
      h(MenuRow, { icon: "refresh", action: "refresh", onClick: function () { run(m.refreshList); } }, t.refresh),
      h(MenuRow, { icon: "select", action: "select", onClick: function () { run(function () { m.setSelectionMode(true); }); } }, t.select)
    );
  }

  var BODIES = {
    actions: ActionsBody,
    reschedule: RescheduleBody,
    priority: PriorityBody,
    move: MoveBody,
    tree: TreeBody,
    filter: FilterBody,
    more: MoreBody,
  };

  /**
   * 把一个面板声明变成 panel-host 需要的 spec。
   * 面板只声明「我是谁、多高、正文是哪个 body」，正文从 BODIES 里取，避免一份面板两处实现。
   */
  function spec(panel, ctx) {
    var Body = BODIES[panel.panel];
    if (!Body) Body = ActionsBody;
    return {
      id: panel.id || panel.panel,
      kind: panel.kind || "bottom",
      title: panel.title || "",
      render: function () {
        return h(Body, Object.assign({ m: ctx.m, t: ctx.t, close: ctx.close }, panel));
      },
    };
  }

  return { MenuRow: MenuRow, spec: spec, BODIES: BODIES };
};
