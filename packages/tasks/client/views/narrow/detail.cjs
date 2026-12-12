// 详情屏：整屏压栈，信息分段折叠，底部固定三操作条。
//
// 分段而不是横滑切段：横滑在窄屏上永远和「右滑返回」抢手势，而且用户不知道右边还有内容。
// 折叠分段把长度交给用户，返回键只有一个含义。任务域里没有「评论」「子任务」这两类数据
// （领域只有任务、时间线、工作区、标签），所以分段取真实存在的四块 + 来源回链插槽。
"use strict";

module.exports = function createDetail(deps) {
  var React = deps.React;
  var h = React.createElement;
  var Icon = deps.Icon;

  /** 一段：标题可点折叠，右侧给「有/无」摘要，折叠状态存进导航状态，换档回来还开着。 */
  function Segment(props) {
    var key = props.id;
    var open = props.nav.isOpen(key);
    return h(
      "section",
      { className: "wbn-seg" + (open ? " is-open" : ""), "data-seg": props.id },
      h(
        "button",
        {
          type: "button",
          className: "wbn-seg-head",
          "aria-expanded": open ? "true" : "false",
          onClick: function () { props.nav.toggleSection(key); },
        },
        h("span", { className: "wbn-seg-label" }, props.label),
        h("span", { className: "wbn-seg-meta" }, props.meta || ""),
        h(Icon, { name: open ? "up" : "down", size: 14 })
      ),
      open ? h("div", { className: "wbn-seg-body" }, props.children) : null
    );
  }

  function DetailScreen(props) {
    var m = props.model;
    var task = props.task;
    var lang = props.lang;
    var t = props.txt;
    var nav = props.nav;
    var tagNodes = (task.tags || []).map(function (tag) {
      return h(
        "button",
        {
          key: String(tag.id),
          type: "button",
          className: "wbn-chip",
          title: tag.name,
          onClick: function () { m.toggleTagId(tag.id); },
        },
        tag.name
      );
    });
    var workspaces = task.workspaces || [];
    var timeline = task.timeline || null;
    var done = deps.isFinished(task);

    return h(
      "div",
      { className: "wbn-screen wbn-detail", "data-wb-screen": "detail", "data-task-id": task.id },
      h(
        "header",
        { className: "wbn-topbar" },
        h(
          "button",
          { type: "button", className: "wbn-icon", "aria-label": t.back, "data-wb-action": "detail-back", onClick: props.onBack },
          h(Icon, { name: "left", size: 16 })
        ),
        h("div", { className: "wbn-topbar-title" }, h("strong", null, task.title || t.detail)),
        h(
          "button",
          {
            type: "button",
            className: "wbn-icon",
            "aria-label": t.more,
            "data-wb-action": "detail-more",
            onClick: function (event) { props.onMore(event, task); },
          },
          h(Icon, { name: "more", size: 16 })
        )
      ),
      h(
        "div",
        { className: "wbn-body" },
        h(
          "div",
          { className: "wbn-summary" },
          h(
            "div",
            { className: "wbn-summary-row" },
            h("span", { className: "wbt-badge" }, deps.statusInfo(task.status, lang).label),
            Number(task.priority) > 0
              ? h("span", { className: deps.pClass(task.priority) }, "P" + task.priority)
              : null,
            h(
              "span",
              { className: "wbn-due" + (deps.dayGap(task.targetDate) < 0 ? " is-overdue" : "") },
              task.targetDate ? task.targetDate + " · " + deps.dueText(task, lang) : t.noDate
            )
          ),
          tagNodes.length ? h("div", { className: "wbn-chips" }, tagNodes) : null
        ),
        h(
          Segment,
          { id: "desc", label: t.desc, nav: nav, meta: task.description ? "" : t.noDesc },
          task.description
            ? h("p", { className: "wbn-prose" }, task.description)
            : h("p", { className: "wbn-hint" }, t.noDesc)
        ),
        h(
          Segment,
          { id: "review", label: t.review, nav: nav, meta: task.review ? "" : t.noReview },
          task.review ? h("p", { className: "wbn-prose" }, task.review) : h("p", { className: "wbn-hint" }, t.noReview)
        ),
        h(
          Segment,
          { id: "timeline", label: t.timeline, nav: nav, meta: timeline ? timeline.title || "" : t.noTimeline },
          timeline
            ? h(
                "button",
                { type: "button", className: "wbn-link", onClick: function () { props.onTimeline(task); } },
                h(Icon, { name: "timeline", size: 14 }),
                timeline.title || t.openTimeline
              )
            : h("p", { className: "wbn-hint" }, t.noTimeline)
        ),
        h(
          Segment,
          { id: "workspace", label: t.workspace, nav: nav, meta: workspaces.length ? String(workspaces.length) : t.noWorkspace },
          workspaces.length
            ? h(
                "div",
                { className: "wbn-chips" },
                workspaces.map(function (w) {
                  return h("span", { key: String(w.id), className: "wbn-chip", title: w.dir || "" }, w.title || w.id);
                })
              )
            : h("p", { className: "wbn-hint" }, t.noWorkspace)
        ),
        h(
          Segment,
          { id: "source", label: t.source, nav: nav, meta: "" },
          h(deps.Slot, {
            slot: "item.actions",
            ownerId: "wb-addon-tasks",
            lang: lang,
            item: { kind: "task", id: String(task.id || ""), title: String(task.title || ""), description: String(task.description || "") },
          }) || h("p", { className: "wbn-hint" }, t.noSource)
        ),
        task.path && task.path.length
          ? h(
              "div",
              { className: "wbn-path" },
              h(deps.PathCrumbs, { path: task.path, t: m.t, onPick: function (p, i, arr) { m.pickPath(p, i, arr); props.onBack(); } })
            )
          : null
      ),
      h(
        "footer",
        { className: "wbn-actions", "data-wb-region": "detail-actions" },
        h(
          "button",
          {
            type: "button",
            className: "wbn-btn is-primary",
            "data-wb-action": done ? "reopen" : "complete",
            onClick: function () { props.onToggle(task); },
          },
          h(Icon, { name: done ? "restart" : "check", size: 15 }),
          done ? t.reopen : t.complete
        ),
        h(
          "button",
          {
            type: "button",
            className: "wbn-btn",
            "data-wb-action": "reschedule",
            onClick: function (event) { props.onReschedule(event, task); },
          },
          h(Icon, { name: "calendar", size: 15 }),
          t.reschedule
        ),
        h(
          "button",
          {
            type: "button",
            className: "wbn-btn is-icon",
            "aria-label": t.more,
            onClick: function (event) { props.onMore(event, task); },
          },
          h(Icon, { name: "more", size: 15 })
        )
      )
    );
  }

  return { DetailScreen: DetailScreen };
};
