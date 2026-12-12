// 窄档记录页共用的文案与日期工具。
//
// 记录页已改成平铺（顺序与服务端分页一致，不再按日期切段），所以这里不再有分段函数；
// 留下的只有窄档四档版式都要用的两样东西：一整套中英文案，以及「目标日期 ↔ 今天」的
// 纯日期换算（dueText 用于卡片上的信息量，todayISO/addDays 用于新建与改期面板的默认值）。
"use strict";

var LABELS = {
  zh: { today: "今天", week: "本周", later: "稍后", done: "已完成",
    all: "全部", back: "返回", search: "搜索", filter: "筛选", tree: "目录", more: "更多",
    newTask: "新建", detail: "详情", complete: "完成", reopen: "重新开启", reschedule: "改期",
    move: "移到别的表", priority: "优先级", edit: "编辑", del: "删除", timeline: "时间线",
    workspace: "工作区", desc: "正文", review: "复核", source: "来源", subtasks: "子任务",
    next: "下一步", prev: "上一步", submit: "保存", cancel: "取消", belong: "归属",
    titleLabel: "标题", descLabel: "描述", dateLabel: "日期", difficulty: "难度", tags: "标签",
    table: "任务表", timelineLabel: "时间线", noTask: "当前范围没有任务",
    pickTask: "从左侧列表选一条任务，详情显示在这里",
    loading: "载入中…",
    retry: "重试", selectedCount: "已选", items: "条", page: "第", pageOf: "页 / 共",
    refresh: "刷新", manage: "管理", addGroup: "加组", addTable: "加表", select: "选择",
    clearDate: "清除日期", dueToday: "今天", dueTomorrow: "明天", dueWeekEnd: "本周日",
    doneToast: "已完成", movedToast: "已移动", savedToast: "已保存", noDesc: "没有填写正文",
    noReview: "还没有复核", noTimeline: "没有加入时间线", noWorkspace: "没有关联工作区",
    noSource: "没有来源信息", undo: "撤销", close: "关闭",
    titlePh: "要做什么", descPh: "补充说明（可选）", filterHint: "标签与难度决定列表范围",
    step1: "标题", step2: "时间与优先级", step3: "归属",
    pickTable: "选任务表", needTitle: "标题不能为空", needTable: "请选择任务表",
    moveTo: "移到", openTimeline: "打开时间线", taskId: "任务", count: "条",
  },
  en: {
    overdue: "Overdue", today: "Today", week: "This week", later: "Later", done: "Done",
    all: "All", back: "Back", search: "Search", filter: "Filter", tree: "Folders", more: "More",
    newTask: "New", detail: "Detail", complete: "Complete", reopen: "Reopen", reschedule: "Reschedule",
    move: "Move to table", priority: "Priority", edit: "Edit", del: "Delete", timeline: "Timeline",
    workspace: "Workspaces", desc: "Body", review: "Review", source: "Source", subtasks: "Subtasks",
    next: "Next", prev: "Back", submit: "Save", cancel: "Cancel", belong: "Belongs to",
    titleLabel: "Title", descLabel: "Description", dateLabel: "Date", difficulty: "Difficulty", tags: "Tags",
    table: "Table", timelineLabel: "Timeline", noTask: "No tasks in this scope",
    pickTask: "Pick a task from the list to see its details",
    loading: "Loading…",
    retry: "Retry", selectedCount: "Selected", items: "items", page: "Page", pageOf: "/",
    refresh: "Refresh", manage: "Manage", addGroup: "Add group", addTable: "Add table", select: "Select",
    clearDate: "Clear date", dueToday: "Today", dueTomorrow: "Tomorrow", dueWeekEnd: "This Sunday",
    doneToast: "Completed", movedToast: "Moved", savedToast: "Saved", noDesc: "No body text",
    noReview: "No review yet", noTimeline: "Not in a timeline", noWorkspace: "No workspace linked",
    noSource: "No source info", undo: "Undo", close: "Close",
    titlePh: "What to do", descPh: "Extra notes (optional)", filterHint: "Tags and difficulty scope the list",
    step1: "Title", step2: "When & priority", step3: "Belongs to",
    pickTable: "Pick a table", needTitle: "Title is required", needTable: "Pick a table",
    moveTo: "Move to", openTimeline: "Open timeline", taskId: "Task", count: "items",
  },
};

function txt(lang) {
  return LABELS[lang === "en" ? "en" : "zh"];
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function todayISO() {
  var d = new Date();
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function addDays(n) {
  var d = new Date();
  d.setDate(d.getDate() + Number(n || 0));
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

/** 目标日期与今天的差（天）；没有日期或格式不合法返回 null。 */
function dayGap(dateText) {
  if (!dateText) return null;
  var d = new Date(String(dateText) + "T00:00:00");
  if (Number.isNaN(d.getTime())) return null;
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - today.getTime()) / 86400000);
}

function isFinished(task) {
  var status = String(task && task.status);
  return status === "1" || status === "2" || status === "3";
}

/** 剩余天数文案：负数说逾期几天，0 说今天，正数说还有几天。 */
function dueText(task, lang) {
  var gap = dayGap(task.targetDate);
  if (!task.targetDate) return lang === "en" ? "No date" : "未定日期";
  if (gap === null) return String(task.targetDate);
  if (gap < 0) return lang === "en" ? -gap + "d late" : "逾期 " + -gap + " 天";
  if (gap === 0) return lang === "en" ? "today" : "今天";
  if (gap === 1) return lang === "en" ? "tomorrow" : "明天";
  return lang === "en" ? "in " + gap + "d" : gap + " 天后";
}

module.exports = {
  txt: txt, todayISO: todayISO, addDays: addDays, dayGap: dayGap,
  isFinished: isFinished, dueText: dueText,
};
