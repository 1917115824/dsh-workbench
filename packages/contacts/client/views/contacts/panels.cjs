"use strict";
/**
 * 联系人页的面板栈入口：详情、编辑、搜索、分组选择、批量操作。
 *
 * 面板栈由 lib/panel-host 统一渲染；这里只声明每层的内容与容器形态。
 * 详情与编辑用 full（藏起底下的列表），筛选与批量用 bottom。
 */
var parts = require("./parts.cjs");
var editor = require("./editor.cjs");

var seq = 0;
function nextId(kind) {
  seq += 1;
  return "wbct-" + kind + "-" + seq;
}
function closeOf(store, id) {
  return function () { store.panels.pop(id); };
}

/** 联系人详情：窄档与紧凑档从列表推进来，宽档嵌在右栏时由壳直接渲染正文。 */
function openDetail(store, row, lang, opts) {
  if (!row) return null;
  // 选中项是壳之上的状态：窄档在这里打开全屏详情，换到中/宽档时右栏要接着显示同一个人。
  store.openContact(row);
  var id = nextId("detail");
  return store.panels.push({
    id: id,
    kind: "full",
    hideBase: true,
    title: row.name || parts.L(lang, "noName"),
    subtitle: [row.org, row.title].filter(Boolean).join(" · "),
    back: { label: parts.L(lang, "back"), onClick: closeOf(store, id) },
    render: function (ctx) {
      var live = store.rowById(row.id) || row;
      return require("react").createElement(parts.DetailBody, {
        store: store,
        lang: lang,
        row: live,
        twoCol: Boolean(opts && opts.twoCol),
        close: ctx.close,
        onEdit: function (current) { openEditor(store, current || live, lang); },
      });
    },
  });
}

/** 编辑/新增：全屏页 + 底部 sticky 保存；保存成功关闭，失败留在面板里。 */
function openEditor(store, row, lang) {
  var id = nextId("edit");
  var isNew = !row;
  return store.panels.push({
    id: id,
    kind: "full",
    hideBase: true,
    title: parts.L(lang, isNew ? "newTitle" : "editTitle"),
    back: { label: parts.L(lang, "cancel"), onClick: closeOf(store, id) },
    render: function (ctx) {
      return require("react").createElement(editor.EditorBody, { store: store, lang: lang, row: row, close: ctx.close });
    },
  });
}

/** 搜索页：全屏、输入框即焦点；点结果再压一层详情，返回回到结果列表。 */
function openSearch(store, lang) {
  var id = nextId("search");
  return store.panels.push({
    id: id,
    kind: "full",
    hideBase: true,
    title: parts.L(lang, "search"),
    back: { label: parts.L(lang, "back"), onClick: closeOf(store, id) },
    render: function (ctx) {
      return require("react").createElement(parts.SearchBody, {
        store: store,
        lang: lang,
        initial: store.state.q,
        onOpen: function (row) {
          store.setQuery(store.state.search.q);
          openDetail(store, row, lang);
        },
      });
    },
  });
}

/** 分组筛选：底面板，选中后关闭并回到列表；也可以就地新建。 */
function openGroups(store, lang) {
  var id = nextId("groups");
  return store.panels.push({
    id: id,
    kind: "bottom",
    height: "58%",
    title: parts.L(lang, "groups"),
    render: function (ctx) {
      return require("react").createElement(parts.GroupPickerBody, { store: store, lang: lang, close: ctx.close });
    },
  });
}

/** 多选后的批量动作：底面板里选分组或删除，底部条常驻。 */
function openBatch(store, lang, mode) {
  var id = nextId("batch");
  return store.panels.push({
    id: id,
    kind: "bottom",
    height: "52%",
    title: parts.L(lang, "select"),
    render: function (ctx) {
      return require("react").createElement(parts.BatchBody, { store: store, lang: lang, close: ctx.close, startConfirm: mode === "delete" });
    },
  });
}

module.exports = {
  openDetail: openDetail,
  openEditor: openEditor,
  openSearch: openSearch,
  openGroups: openGroups,
  openBatch: openBatch,
};
