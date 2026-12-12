// 任务视图的弹层集合：宽档与窄档共用同一份，避免两套布局各写一遍弹窗接线。
//
// 窄档下这些弹窗把共享 overlay 外壳铺成整屏 sheet（m.compact 决定），宽档仍是居中对话框；
// 目录/筛选/详情这类「连续浏览」走面板栈。一次性表单与连续浏览不混用同一形态。
module.exports = function createOverlays(deps) {
  var React = deps.React;
  var h = React.createElement;
  var TaskItem = deps.TaskItem;
  var CreateModal = deps.CreateModal;
  var TimelineModal = deps.TimelineModal;
  var NodeModal = deps.NodeModal;
  var EditModal = deps.EditModal;
  var DoneModal = deps.DoneModal;
  var BatchModal = deps.BatchModal;
  var TaskPreview = require("../../modals/task-preview.cjs")(React, TaskItem);
  var ownership = require("../../modals/ownership.cjs");

  // 返回单个容器而不是数组：弹层是同一次渲染的子节点，顺序（预览叠在时间线弹窗之上）
  // 才能被源码顺序断言验证；display:contents 保证它不参与布局。
  return function renderOverlays(m) {
    var t = m.t;
    // 窄档：一次性表单铺满整屏，键盘弹起也不会只露出半个字段。
    var sheet = m.compact === true;
    var api = m.api;
    var lang = m.lang;
    return h("div", { className: "wbt-overlays", style: { display: "contents" } }, [
      m.createState ? h(CreateModal, {
        sheet: sheet,
        key: (m.createState.source || "0") + "-" + (m.createState.originTask && m.createState.originTask.id || ""),
        t: t, api: api, tree: m.tree, source: m.createState.source,
        originTask: m.createState.originTask, defaultTableId: m.createState.defaultTableId,
        defaults: {
          priority: m.cfg["form.defaultPriority"], difficulty: m.cfg["form.defaultDifficulty"],
          targetOffset: m.cfg["form.defaultTargetOffset"],
        },
        onClose: function () { m.setCreateState(null); },
        onCreated: function (result) { m.setCreateState(null); m.refreshList(); m.refreshTree(); m.bumpTimeline(); m.say(ownership.receipt(result)); },
      }) : null,
      m.timelineTask ? h(TimelineModal, {
        sheet: sheet,
        key: m.timelineTask.id, t: t, api: api, task: m.timelineTask, onChanged: m.refreshList, refreshKey: m.timelineReload,
        onClose: function () { m.setTimelineTask(null); m.setTimelinePreview(null); },
        // 成员行只开只读预览；预览里的「编辑」才进编辑面板。
        onOpen: m.openTimelinePreview,
        onCreateTimeline: function (originTask) {
          m.setTimelineTask(null);
          m.setTimelinePreview(null);
          m.setCreateState({ source: "1", originTask: originTask, defaultTableId: originTask.tableId });
        },
      }) : null,
      m.timelineTask && m.timelinePreview ? h(TaskPreview, {
        key: "preview-" + m.timelinePreview.id, t: t, task: m.timelinePreview, onClose: m.closeTimelinePreview,
        cardProps: {
          task: m.timelinePreview, t: t, lang: lang, keyword: "", bodyMode: m.cfg["ui.bodyMode"],
          update: function (task, patch) {
            api.call("tasks.update", Object.assign({ id: task.id }, patch)).then(function (r) {
              if (!r || !r.ok) { m.say((r && r.error) || "update failed"); return; }
              return api.call("tasks.get", { id: task.id }).then(function (next) {
                if (next && next.ok && next.result && next.result.task) m.setTimelinePreview(next.result.task);
                m.refreshList(); m.bumpTimeline();
              });
            }).catch(function (e) { m.say(String((e && e.message) || e)); });
          },
          onEdit: function (task) { m.closeTimelinePreview(); m.setEditTask(task); },
          onDone: function (task) { m.closeTimelinePreview(); m.setDoneTask(task); },
          onRestart: function (task) { m.closeTimelinePreview(); m.setCreateState({ source: "2", originTask: task }); },
          onTimeline: function (task) { m.closeTimelinePreview(); m.setTimelineTask(task); },
          onDelete: m.deletePreviewTask,
        },
      }) : null,
      m.nodeModal ? h(NodeModal, {
        sheet: sheet,
        key: "node-" + (m.nodeModal.node ? m.nodeModal.node.id : "new"),
        t: t, api: api, node: m.nodeModal.node, parentId: m.nodeModal.parentId, type: m.nodeModal.type,
        onClose: function () { m.setNodeModal(null); },
        onSaved: m.nodeSaved,
      }) : null,
      m.editTask ? h(EditModal, {
        sheet: sheet,
        key: "edit-" + m.editTask.id, t: t, api: api, task: m.editTask, lang: lang, tree: m.tree,
        onClose: function () { m.setEditTask(null); },
        onSaved: function (result) { m.setEditTask(null); m.refreshList(); m.bumpTimeline(); m.say(ownership.receipt(result)); },
      }) : null,
      m.doneTask ? h(DoneModal, {
        sheet: sheet,
        key: m.doneTask.id, t: t, api: api, task: m.doneTask, lang: lang,
        onClose: function () { m.setDoneTask(null); },
        onDone: function () { m.setDoneTask(null); m.refreshList(); m.bumpTimeline(); m.say(t.doneSuccess); },
        onError: function (e) { m.setDoneTask(null); m.say(e); },
      }) : null,
      (m.selectedOpen && m.batchMode) ? h(BatchModal, {
        sheet: sheet,
        key: m.batchMode, t: t, api: api, mode: m.batchMode, items: m.selectedItems, tables: m.tables, tree: m.tree,
        onClose: function () { m.setBatchMode(null); },
        onDone: m.batchDone,
      }) : null,
      m.toast ? h("div", { className: "wbt-toast", key: "toast" }, m.toast) : null,
    ]);
  };
};
