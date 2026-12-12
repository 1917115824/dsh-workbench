// 顶栏零件：面包屑、搜索框、图标按钮、选择条、已生效筛选 chip 行。
// 每条顶栏由各自的形态壳自己拼（宽档一行并排工具、中档一行、紧凑档三个入口、窄档只留一个「⋯」），
// 这里只提供与档位无关的零件——零件里没有宽度判断，也就没有「一个壳按宽度改结构」。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;

function Crumbs(p) {
  var lang = p.lang;
  var current = p.current || { id: "0", path: [] };
  var path = current.path || [];
  return h("div", {
    className: "wbs-crumbs",
    ref: p.crumbsRef,
    onWheel: function (e) {
      var box = e.currentTarget;
      if (box.scrollWidth > box.clientWidth) { box.scrollLeft += e.deltaY; e.stopPropagation(); }
    },
  },
    h("button", {
      className: "wbs-crumb home" + (current.id === "0" ? " cur" : ""),
      title: text(lang, "all"),
      "aria-label": text(lang, "all"),
      onClick: function () { p.onHome(); },
    }, h(Icon, { name: "house", size: 13 })),
    path.map(function (node, i) {
      var last = i === path.length - 1;
      return h(React.Fragment, { key: String(node.id) },
        h("span", { className: "wbs-sep", "aria-hidden": "true" }, h(Icon, { name: "chevron-right", size: 11 })),
        h("button", {
          className: "wbs-crumb" + (last ? " cur" : ""),
          title: node.name,
          onClick: function () { p.onCrumb(node, i); },
        }, h(Icon, { name: last ? "folder-open" : "folder", size: 12 }), h("span", null, node.name)),
      );
    }),
  );
}

// 搜索框：回车与放大镜都提交，非空时右侧多一个清空按钮。
function SearchBox(p) {
  var lang = p.lang;
  return h("div", { className: "wbs-search" },
    h("input", {
      value: p.value,
      placeholder: text(lang, "search"),
      "aria-label": text(lang, "search"),
      onChange: function (e) { p.onInput(e.target.value); },
      onKeyDown: function (e) { if (e.key === "Enter") p.onSubmit(); },
    }),
    h("button", { type: "button", title: text(lang, "search"), "aria-label": text(lang, "search"), onClick: p.onSubmit }, h(Icon, { name: "search", size: 14 })),
    p.value ? h("button", { type: "button", title: text(lang, "close"), "aria-label": text(lang, "close"), onClick: p.onClear }, h(Icon, { name: "x", size: 14 })) : null,
  );
}

// 32×32 的图标按钮：窄档顶栏只放得下图标，文字留给读屏（.wbs-sr）。
// 类名必须同时带 .wbs-btn：基础外观（appearance/边框/底色/文字色）与 hover、focus-visible、
// disabled 三态都写在 .wbs-btn 上，只挂 .wbs-iconbtn 会退化成浏览器默认按钮样式。
// .icononly 表示「只有图标」，由 .wbs-iconbtn 把自己的内边距收回去。
function IconAction(p) {
  // on 表示当前有生效的查询/筛选，两者都是切换型图标按钮：调用方没单独给 pressed 时，
  // 用 on 推导 aria-pressed，让读屏与视觉的「已激活」状态一致。
  var pressed = p.pressed === undefined ? p.on : p.pressed;
  return h("button", {
    type: "button",
    className: "wbs-btn icononly wbs-iconbtn" + (p.on ? " on" : "") + (p.primary ? " primary" : ""),
    title: p.label,
    "aria-label": p.label,
    "aria-pressed": pressed === undefined ? undefined : (pressed ? "true" : "false"),
    ref: p.btnRef,
    onClick: p.onClick,
  },
    h(Icon, { name: p.icon, size: 16 }),
    h("span", { className: "wbs-sr" }, p.label),
    p.badge ? h("span", { className: "wbs-badge", "aria-hidden": "true" }, p.badge) : null,
  );
}

// 选择模式顶栏：整条替换掉编辑工具，避免误触其它动作。
function SelectBar(p) {
  var lang = p.lang;
  return h("div", { className: "wbs-topbar wbs-selbar" },
    h("button", { type: "button", className: "wbs-btn icononly wbs-iconbtn", title: text(lang, "exitSelect"), "aria-label": text(lang, "exitSelect"), onClick: p.onExit },
      h(Icon, { name: "x", size: 16 }), h("span", { className: "wbs-sr" }, text(lang, "exitSelect"))),
    h("span", { className: "wbs-selcount", "aria-live": "polite" }, text(lang, "selectTitle", { n: p.count })),
    h("div", { className: "wbs-grow" }),
    h("button", { type: "button", className: "wbs-btn sm", onClick: p.onToggleAll },
      h(Icon, { name: p.allSelected ? "check" : "check-square", size: 13 }), text(lang, "selectAll")),
  );
}

module.exports = { Crumbs: Crumbs, SearchBox: SearchBox, IconAction: IconAction, SelectBar: SelectBar };
