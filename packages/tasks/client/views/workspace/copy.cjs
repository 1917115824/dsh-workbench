"use strict";
// 工作区视图的文案：宽档视图与窄屏壳共用同一份，避免两套说法漂移。
var COPY = {
  zh: {
    title: "工作区", hint: "目录只保存与回显，不校验是否存在；任务数可点开记录页",
    create: "新建工作区", search: "搜索标题、标识、目录与描述", refresh: "刷新",
    count: function (n) { return "共 " + n + " 个"; },
    match: function (n) { return "匹配 " + n + " 个"; },
    tasks: function (n) { return n + " 个任务"; },
    noDir: "未设置目录", edit: "编辑", del: "删除", cancel: "取消", confirm: "确认删除",
    empty: "还没有工作区。新建一个，就能在任务里关联本机会话目录。",
    noMatch: "没有匹配的工作区。", loading: "正在读取工作区…",
    error: "工作区加载失败", retry: "重试",
    formCreate: "新建工作区", formEdit: "编辑工作区",
    fTitle: "标题 *", fName: "标识（可空）", fDir: "目录（本机绝对路径，可空）", fDesc: "描述（可空）",
    save: "保存", titleRequired: "标题不能为空", dirInvalid: "目录必须是本机绝对路径（/ 或 X:\\）",
    created: "已创建工作区", updated: "已更新工作区", removed: "已删除工作区",
    deleteWithTasks: function (title, n) { return "删除「" + title + "」？它关联了 " + n + " 个任务，删除后这些任务会解除关联，任务本身不会被删除。"; },
    deletePlain: function (title) { return "删除「" + title + "」？此操作不可撤销。"; },
    openTasks: "在记录页查看该工作区的任务",
  },
  en: {
    title: "Workspaces", hint: "Directories are displayed only, never checked; click a task count to open Records",
    create: "New workspace", search: "Search title, name, directory and description", refresh: "Refresh",
    count: function (n) { return n + (n === 1 ? " workspace" : " workspaces"); },
    match: function (n) { return n + " match" + (n === 1 ? "" : "es"); },
    tasks: function (n) { return n + (n === 1 ? " task" : " tasks"); },
    noDir: "No directory", edit: "Edit", del: "Delete", cancel: "Cancel", confirm: "Confirm delete",
    empty: "No workspaces yet. Create one to link local session directories to tasks.",
    noMatch: "No matching workspaces.", loading: "Loading workspaces…",
    error: "Failed to load workspaces", retry: "Retry",
    formCreate: "New workspace", formEdit: "Edit workspace",
    fTitle: "Title *", fName: "Name (optional)", fDir: "Directory (absolute local path, optional)", fDesc: "Description (optional)",
    save: "Save", titleRequired: "Title is required", dirInvalid: "Directory must be an absolute local path (/ or X:\\)",
    created: "Workspace created", updated: "Workspace updated", removed: "Workspace deleted",
    deleteWithTasks: function (title, n) { return "Delete \"" + title + "\"? " + n + " task(s) will be unlinked; the tasks themselves are kept."; },
    deletePlain: function (title) { return "Delete \"" + title + "\"? This cannot be undone."; },
    openTasks: "Open the tasks of this workspace in Records",
  },
};

module.exports = COPY;
