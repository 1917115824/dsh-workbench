// 目录屏：整屏 push，一次只走一层目录，面包屑可回跳任意层。
// 为什么不是底部抽屉：目录允许逐层下钻，抽屉里再开一层是误关率最高的形态（UI/11）；
// 这里在同一屏里替换主体、面包屑增长，返回键关屏时回到进入前的列表。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var QM = require("../../../../lib/quick-menu.cjs");

var ROOT = { id: "0", name: "" };

// 起点是当前列表所在路径：进目录屏时用户看到的就是「我现在在哪」。
function crumbList(m) {
  var path = m.current.path || [];
  if (!path.length) return [ROOT];
  return [ROOT].concat(path.map(function (n) { return { id: String(n.id), name: n.name }; }));
}

function DirRow(p) {
  var node = p.node;
  var lang = p.lang;
  return h("div", { className: "wbs-dirrow" + (p.active ? " cur" : ""), "data-dir-id": String(node.id) },
    h("button", { type: "button", className: "wbs-dirrow-main", onClick: p.onEnter },
      h(Icon, { name: "folder", size: 16 }),
      h("span", { className: "wbs-dirrow-name", title: node.name }, node.name),
      p.active ? h("span", { className: "wbs-dirrow-cur" }, text(lang, "curDir")) : null,
      h(Icon, { name: "chevron-right", size: 14 }),
    ),
    h("button", {
      type: "button", className: "wbs-btn icononly wbs-iconbtn", title: text(lang, "more"),
      "aria-label": text(lang, "more"), onClick: p.onMenu,
    }, h(Icon, { name: "more-horizontal", size: 16 })),
  );
}

function DirBrowser(p) {
  var m = p.m;
  var lang = m.lang;
  var drillPair = React.useState(crumbList(m));
  var drill = drillPair[0];
  var setDrill = drillPair[1];
  var menuPair = React.useState(null);
  var menu = menuPair[0];
  var setMenu = menuPair[1];
  var here = drill[drill.length - 1];
  var kids = m.tree.kids[here.id] || [];

  // 树是懒加载的：下钻到没加载过的目录时补一次子目录请求。
  React.useEffect(function () {
    if (!Object.prototype.hasOwnProperty.call(m.tree.kids, here.id)) {
      m.tree.loadChildren(here.id).catch(function () {});
    }
  }, [here.id]);

  function enter(node) {
    setDrill(drill.concat([{ id: String(node.id), name: node.name }]));
  }

  function close() {
    p.store.pop("sites-dirs");
  }

  function pickHere() {
    m.selectDir(here.id);
    close();
  }

  function openMenu(e, node) {
    var rect = null;
    if (e && e.currentTarget && e.currentTarget.getBoundingClientRect) {
      var r = e.currentTarget.getBoundingClientRect();
      rect = { left: r.left, top: r.top, bottom: r.bottom, width: r.width, height: r.height };
    }
    setMenu({ node: node, rect: rect });
  }

  var rows = kids.map(function (node) {
    return h(DirRow, {
      key: String(node.id),
      node: node,
      lang: lang,
      active: m.current.id === String(node.id),
      onEnter: function () { enter(node); },
      onMenu: function (e) { e.stopPropagation(); openMenu(e, node); },
    });
  });

  return h("div", { className: "wbs-dirscreen" },
    h("div", { className: "wbs-crumbs wbs-dirbar" },
      drill.map(function (node, i) {
        var last = i === drill.length - 1;
        return h(React.Fragment, { key: node.id + "-" + i },
          i > 0 ? h("span", { className: "wbs-sep", "aria-hidden": "true" }, h(Icon, { name: "chevron-right", size: 11 })) : null,
          h("button", {
            type: "button",
            className: "wbs-crumb" + (last ? " cur" : ""),
            title: node.name || text(lang, "all"),
            onClick: function () { setDrill(drill.slice(0, i + 1)); },
          }, h(Icon, { name: i === 0 ? "house" : last ? "folder-open" : "folder", size: 12 }),
          h("span", null, node.name || text(lang, "all"))),
        );
      }),
    ),
    rows.length
      ? h("div", { className: "wbs-dirlayer" }, rows)
      : h("div", { className: "wbs-dirrow-empty" },
        h(Icon, { name: "folder-open", size: 22 }),
        h("b", null, text(lang, "noSubDirs")),
        h("span", null, text(lang, "noSubDirsHint"))),
    h("div", { className: "wbs-dirscreen-foot" },
      h("button", {
        type: "button", className: "wbs-btn",
        onClick: function () { m.openDirDlg({ mode: "create", parentId: here.id, name: "" }); },
      }, h(Icon, { name: "folder-plus", size: 14 }), text(lang, "addChild")),
      h("div", { className: "wbs-grow" }),
      h("button", { type: "button", className: "wbs-btn primary", onClick: pickHere },
        h(Icon, { name: "check", size: 14 }), text(lang, "useThisDir")),
    ),
    menu
      ? h(QM.QuickMenu, {
        h: h, React: React,
        anchorRect: menu.rect,
        x: menu.rect ? undefined : 8,
        y: menu.rect ? undefined : 8,
        items: [
          {
            key: "create", label: text(lang, "addChild"),
            onSelect: function () {
              var node = menu.node;
              setMenu(null);
              m.openDirDlg({ mode: "create", parentId: String(node.id), name: "" });
            },
          },
          {
            key: "rename", label: text(lang, "rename"),
            onSelect: function () {
              var node = menu.node;
              setMenu(null);
              m.openDirDlg({ mode: "rename", id: String(node.id), name: node.name });
            },
          },
          {
            key: "delete", label: text(lang, "remove"), tone: "danger",
            confirm: { text: text(lang, "removeDirText", { name: menu.node.name }) },
            onSelect: function () {
              var node = menu.node;
              setMenu(null);
              m.openDirDlg({ mode: "delete", id: String(node.id), name: node.name });
            },
          },
        ],
        onClose: function () { setMenu(null); },
      })
      : null,
  );
}

function openDirScreen(p) {
  p.store.push({
    id: "sites-dirs",
    kind: "full",
    title: text(p.mRef.current.lang, "directory"),
    // 渲染闭包从 ref 现取 model：面板挂上之后列表状态还会继续变化，不能捕获开屏那一刻的快照。
    render: function () { return h(DirBrowser, { m: p.mRef.current, store: p.store }); },
  });
}

module.exports = { openDirScreen: openDirScreen, DirBrowser: DirBrowser };
