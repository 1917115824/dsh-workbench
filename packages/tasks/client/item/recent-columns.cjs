// Shared recent-completed/closed table cells retain native table and button semantics.
var React = require("react"), h = React.createElement;
var taskTitle = require("../stats/task-link.cjs");
module.exports = function recentColumns(t, lang, onNavigate, options) {
  var en = lang === "en";
  var cols = [
    { key: "title", label: t.colTitle, render: taskTitle(lang, onNavigate) },
    { key: "difficulty", label: en ? "Difficulty" : "难度", className: "wbt-c-difficulty", render: function (row) {
      var n = Number(row.difficulty);
      if (!(n > 0)) return "—";
      var bounded = Math.min(5, n), full = Math.floor(bounded), half = bounded - full >= .5;
      return h("span", { className: "wbt-recent-difficulty", "aria-label": (en ? "Difficulty: " : "难度：") + n },
        h("span", { "aria-hidden": true }, "★".repeat(full) + (half ? "⯪" : "") + "☆".repeat(5 - full - (half ? 1 : 0))), " " + n);
    } },
    { key: "tableTitle", label: t.colTable, className: "wbt-c-tabletitle", render: function (row) {
      if (row.tableDeleted || !row.tableId) return h("span", { title: en ? "Task table deleted; cannot open" : "任务表已删除，无法打开" }, row.tableTitle || (en ? "Deleted task table" : "已删除任务表"));
      if (typeof onNavigate !== "function") return row.tableTitle;
      return h("button", { type: "button", className: "wbt-table-link", "aria-label": (en ? "Open task table: " : "打开任务表：") + row.tableTitle,
        onClick: function () { onNavigate("tasks", { tableId: String(row.tableId), groupId: row.groupId == null ? null : String(row.groupId), allTableTasks: true }); }
      }, row.tableTitle);
    } },
    { key: "date", label: t.colDate, render: function (row) { return row.date || "—"; } },
  ];
  // 「最近接取」多一列：同一列在已接取时是执有人、终态时是办结人（5.8.0 起终态保留 owner）。
  if (options && options.owner) {
    cols.splice(2, 0, {
      key: "owner", label: t.colOwner || (en ? "Claimed by" : "接取人"), className: "wbt-c-owner",
      render: function (row) {
        var who = row.owner === null || row.owner === undefined ? "" : String(row.owner).trim();
        return who || "—";
      },
    });
  }
  return cols;
};
