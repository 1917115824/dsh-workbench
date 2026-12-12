// 站点行/卡片共用的三块外挂：行内操作、展开详情、批量条与「移动到…」流程。
// 这三块都要读写列表页的状态，所以由 sites-body 把它们需要的上下文一次性传进来，
// 自己不留状态；这样 sites-body 只管取数与排布。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var Slot = kit.Slot;
var flattenTree = kit.flattenTree;
var cardVisibleLinks = kit.cardVisibleLinks;
var errText = kit.errText;
var callApi = kit.callApi;
var SB = require("../../../../lib/sticky-bar.cjs");
var FC = require("../../../../lib/filter-checklist.cjs");
var morePanel = require("../panels/more-panel.cjs");

// 宽档表格的行内操作：五枚常显按钮，顺序与旧版一致（链接 / 目录 / 插槽 / 编辑 / 删除）。
function Actions(p) {
  var lang = p.lang;
  var s = p.site;
  var row = p.expandedRow || null;
  // dense（中档表格）没有行内展开区，两枚按钮直接把站点详情推到面板栈上。
  function toggle(type) {
    if (p.dense) { p.onOpenDetail(s); return; }
    p.onToggle(row && row.id === s.id && row.type === type ? null : { id: s.id, type: type });
  }
  return h("div", { className: "wbs-actions" },
    h("button", {
      className: "wbs-btn sm", title: text(lang, "links") + " · " + String((s.siteLinks || []).length),
      "aria-label": text(lang, "links"), onClick: function () { toggle("links"); },
    }, h(Icon, { name: "link", size: 12 })),
    h("button", {
      className: "wbs-btn sm", title: text(lang, "dirs") + " · " + String((s.dirs || []).length),
      "aria-label": text(lang, "dirs"), onClick: function () { toggle("dirs"); },
    }, h(Icon, { name: "folder", size: 12 })),
    h(Slot, {
      slot: "item.actions",
      item: { kind: "site", id: s.id, title: s.siteName },
      lang: lang,
      ownerId: "wb-addon-sites",
    }),
    h("button", {
      className: "wbs-btn sm icononly", title: text(lang, "edit"), "aria-label": text(lang, "edit"),
      onClick: function () { p.onEdit(s); },
    }, h(Icon, { name: "edit", size: 13 })),
    h("button", {
      className: "wbs-btn sm danger icononly", title: text(lang, "del"), "aria-label": text(lang, "del"),
      onClick: function () { p.onDelete(s); },
    }, h(Icon, { name: "trash", size: 13 })),
  );
}

// 展开详情：链接表（窄档内联最多 5 条）或目录路径（窄档内联前 3 个）。
function Detail(p) {
  var lang = p.lang;
  var s = p.site;
  var type = p.expandedRow ? p.expandedRow.type : "links";
  if (type === "links") {
    var info = cardVisibleLinks(s);
    var rows = p.compact ? info.links : (s.siteLinks || []);
    if (!rows.length) return h("div", { className: "wbs-muted" }, text(lang, "noLink"));
    return h("div", null,
      h("table", { className: "wbs-subtable" },
        h("thead", null, h("tr", null,
          h("th", null, text(lang, "linkDesc")),
          h("th", null, text(lang, "linkUrl")))),
        h("tbody", null, rows.map(function (l, i) {
          return h("tr", { key: i },
            h("td", null,
              l.isDefault ? h("span", { className: "wbs-def", title: text(lang, "default") }, h(Icon, { name: "star", size: 11 })) : null,
              l.description || "—"),
            h("td", null, l.link
              ? h("a", { href: l.link, target: "_blank", rel: "noreferrer noopener" }, l.link)
              : "—"),
          );
        })),
      ),
      p.compact && info.more ? h("button", {
        type: "button", className: "wbs-btn sm", style: { marginTop: 6 },
        onClick: function () { morePanel.openAllLinks({ store: p.store, lang: lang, site: s, showToast: p.showToast }); },
      }, text(lang, "viewAllLinks", { n: info.total })) : null,
    );
  }
  var dirs = s.dirs || [];
  if (!dirs.length) return h("div", { className: "wbs-muted" }, text(lang, "noDirs"));
  var shown = p.compact ? dirs.slice(0, 3) : dirs;
  return h("div", null,
    h("div", { className: "wbs-dirpath" }, shown.map(function (d) {
      var label = (d.path || []).map(function (x) { return x.name; }).join(" / ");
      return h("div", { key: d.id }, h(Icon, { name: "folder", size: 12 }), label || d.name);
    })),
    p.compact && dirs.length > shown.length ? h("button", {
      type: "button", className: "wbs-btn sm", style: { marginTop: 6 },
      onClick: function () { morePanel.openAllDirs({ store: p.store, lang: lang, site: s }); },
    }, text(lang, "moreDirs", { n: dirs.length - shown.length })) : null,
  );
}

// 批量条：只在窄档选择模式下出现，用 inline 流挂在本页主体底部。
function BatchBar(p) {
  var lang = p.lang;
  var off = !p.count;
  return h(SB.StickyBar, { h: h, flow: "inline", tone: "accent", label: text(lang, "selectTitle", { n: p.count }) }, [
    h("button", {
      key: "move", type: "button", className: "wbs-btn", disabled: off,
      onClick: p.onMove,
    }, h(Icon, { name: "move", size: 14 }), text(lang, "moveTo")),
    h("div", { key: "grow", className: "wbs-grow" }),
    h("button", {
      key: "del", type: "button", className: "wbs-btn danger", disabled: off,
      onClick: p.onDelete,
    }, h(Icon, { name: "trash", size: 14 }), text(lang, "deleteSelected")),
  ]);
}

// 批量「移动到…」：目标目录用共享单选清单（带搜索），选完逐条把目标目录并入站点。
// 并入而不是替换，是因为一个站点可以同时挂多个目录，替换会把用户已有的归类抹掉。
function openMoveTo(d, ids) {
  callApi(d.api, "siteNodes.tree").then(function (rows) {
    var items = flattenTree(rows || [], 0).map(function (it) {
      return { id: String(it.node.id), name: it.node.name };
    });
    d.store.push({
      id: "sites-move",
      kind: "bottom",
      title: text(d.lang, "movePickTitle"),
      render: function (rr) {
        return h("div", { className: "wbs-sheet" },
          h("div", { className: "wbs-note" }, text(d.lang, "movePickHint")),
          h(FC, {
            items: items,
            selected: [],
            mode: "single",
            hideClear: true,
            disabledIds: [String(d.current.id)],
            searchPlaceholder: text(d.lang, "search"),
            emptyText: text(d.lang, "noDirs"),
            noMatchText: text(d.lang, "tagNoMatch"),
            title: text(d.lang, "directory"),
            groupLabel: text(d.lang, "movePickTitle"),
            onPick: function (id) {
              rr.close();
              moveInto(d, ids, String(id));
            },
          }),
        );
      },
    });
  }).catch(function (e) {
    d.showToast(text(d.lang, "opFail", { msg: errText(e) }), "err");
  });
}

function moveInto(d, ids, targetId) {
  var chain = Promise.resolve();
  var done = 0;
  ids.forEach(function (id) {
    chain = chain.then(function () {
      var site = null;
      for (var i = 0; i < d.sites.length; i += 1) if (d.sites[i].id === id) site = d.sites[i];
      var dirs = site && site.dirs ? site.dirs.map(function (x) { return String(x.id); }) : [];
      if (dirs.indexOf(targetId) < 0) dirs = dirs.concat([targetId]);
      return callApi(d.api, "sites.update", { id: id, dirIds: dirs }).then(function () { done += 1; });
    });
  });
  chain.then(function () {
    d.showToast(text(d.lang, "movePicked", { n: done }));
    d.onDone();
  }).catch(function (e) {
    d.showToast(text(d.lang, "opFail", { msg: errText(e) }), "err");
  });
}

module.exports = {
  Actions: Actions, Detail: Detail, BatchBar: BatchBar,
  openMoveTo: openMoveTo, moveInto: moveInto,
};
