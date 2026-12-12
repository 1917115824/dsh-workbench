// 目录树面板：宽档常驻左栏、中档常驻左侧窄栏、紧凑档进抽屉，三处渲染同一份节点树。
// 树本身不含状态：节点数据、展开态、拖拽移动都在 sites-state.cjs，这里只照着画。
// 拖拽移动是壳内操作（不依赖宽度），所以三档都有；只有「可收起 / 可拖宽」是壳自己的事。
"use strict";

var React = require("react");
var h = React.createElement;
var IT = require("../../../../lib/icon-toggle.cjs");
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;

function nodeOf(m, node, depth, pick) {
  var lang = m.lang;
  var open = !!m.tree.expanded[node.id];
  var choose = pick || function (id) { m.selectDir(id); };
  var list = m.tree.kids[node.id] || [];
  var drag = m.move.nodeProps(node);
  return h("div", { key: node.id },
    h("div", Object.assign({
      className: "wbs-node" + (m.current.id === String(node.id) ? " active" : ""),
      style: { paddingLeft: 4 + depth * 14 },
    }, drag),
      h("span", { className: "wbs-caret" + (open ? " open" : ""), onClick: function (e) { e.stopPropagation(); m.tree.toggleNode(node); } }, h(Icon, { name: "chevron-right", size: 13 })),
      h("span", { className: "wbs-node-ico" }, h(Icon, { name: open ? "folder-open" : "folder", size: 13 })),
      h("span", { className: "wbs-node-name", onClick: function () { choose(String(node.id)); }, title: node.name }, node.name),
      h("span", { className: "wbs-node-actions" },
        h("button", { className: "wbs-mini", title: text(lang, "addChild"), "aria-label": text(lang, "addChild"), onClick: function (e) { e.stopPropagation(); m.openDirDlg({ mode: "create", parentId: String(node.id), name: "" }); } }, h(Icon, { name: "plus", size: 13 })),
        h("button", { className: "wbs-mini", title: text(lang, "rename"), "aria-label": text(lang, "rename"), onClick: function (e) { e.stopPropagation(); m.openDirDlg({ mode: "rename", id: String(node.id), name: node.name }); } }, h(Icon, { name: "edit", size: 13 })),
        h("button", { className: "wbs-mini", title: text(lang, "remove"), "aria-label": text(lang, "remove"), onClick: function (e) { e.stopPropagation(); m.openDirDlg({ mode: "delete", id: String(node.id), name: node.name }); } }, h(Icon, { name: "trash", size: 13 })),
      ),
    ),
    open ? list.map(function (child) { return nodeOf(m, child, depth + 1, pick); }) : null,
  );
}

/**
 * p.m = 站点页模型；p.pick(id) 选中后要不要顺手关抽屉由调用方决定；
 * p.showCollapse 只有可收起的宽档壳会传 true。
 */
function TreePane(p) {
  var m = p.m;
  var lang = m.lang;
  return h("aside", { className: "wbs-tree" },
    h("div", { className: "wbs-tree-top" },
      h("span", { className: "wbs-tree-title" }, h(Icon, { name: "folder-tree", size: 13 }), text(lang, "directory")),
      h("span", { className: "wbs-grow" }),
      h(IT.IconToggle, {
        h: h, on: m.move.moveMode, icon: h(Icon, { name: "move", size: 14 }),
        label: text(lang, "moveMode"), title: text(lang, "moveModeTip"),
        onClick: function (next) { m.move.setMoveMode(next); },
      }),
      h("button", { className: "wbs-mini", title: text(lang, "addDir"), "aria-label": text(lang, "addDir"), onClick: function () { m.openDirDlg({ mode: "create", parentId: "0", name: "" }); } }, h(Icon, { name: "folder-plus", size: 13 })),
      h("button", { className: "wbs-mini", title: text(lang, "refresh"), "aria-label": text(lang, "refresh"), onClick: m.tree.refreshTree }, h(Icon, { name: "refresh", size: 13 })),
      p.showCollapse
        ? h("button", { className: "wbs-mini", title: text(lang, "collapseTree"), "aria-label": text(lang, "collapseTree"), onClick: function () { m.collapseTree(true); } }, h(Icon, { name: "chevron-left", size: 13 }))
        : null,
    ),
    h("div", { className: "wbs-tree-scroll" },
      (m.tree.kids["0"] || []).map(function (node) { return nodeOf(m, node, 1, p.pick); }),
      m.move.moveMode
        ? h("div", {
          className: "wbs-rootdrop" + (m.move.rootOver ? " over" : ""),
          onDragOver: function (e) { e.preventDefault(); m.move.setRootOver(true); },
          onDragLeave: function () { m.move.setRootOver(false); },
          onDrop: m.move.onDropRoot,
        }, text(lang, "rootDrop"))
        : null,
    ),
  );
}

// 抽屉里的树：顶上多一行「全部站点」，点目录就选中并关掉抽屉（一次只占一个平面）。
function TreeSheet(p) {
  var m = p.m;
  var lang = m.lang;
  function pick(id) { m.selectDir(id); m.closePanel("sites-tree"); }
  return h("div", { className: "wbs-tree-sheet" },
    h("div", {
      className: "wbs-node wbs-node-root" + (m.current.id === "0" ? " active" : ""),
      onClick: function () { pick("0"); },
    },
      h("span", { className: "wbs-node-ico" }, h(Icon, { name: "house", size: 13 })),
      h("span", { className: "wbs-node-name" }, text(lang, "all")),
    ),
    TreePane({ m: m, pick: pick }),
  );
}

module.exports = { TreePane: TreePane, TreeSheet: TreeSheet };
