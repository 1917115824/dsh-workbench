// 四个形态壳共用的装配零件：根节点、错误条、选择条、批量操作条、列表滚动位置。
// 这里不放任何「按宽度换结构」的判断——每个函数都只服务一种已经固定的结构，
// 由各自的壳决定用不用。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var text = kit.text;
var Icon = kit.Icon;
var MP = require("../parts/main-parts.cjs");
var TB = require("../parts/topbar.cjs");

// 壳根：宿主只挂命中的那一个壳，所以根节点上只标「哪一档」，不写宽度。
function Root(p) {
  var m = p.m;
  return h("div", { className: "wbs-root wb-fill wbs-" + p.layout + (p.cls ? " " + p.cls : ""), "data-wb-tier": p.layout },
    p.children,
    m.overlays(),
  );
}

function ErrorStrip(p) {
  return p.m.error ? h("div", { className: "wbs-error", role: "alert" }, p.m.error) : null;
}

// 选择模式：整条顶栏换成「取消 / 已选 N 条 / 全选」，各档同一份。
function SelectTopbar(p) {
  var m = p.m;
  return TB.SelectBar({
    lang: m.lang,
    count: m.selectedIds.length,
    allSelected: m.allSelected,
    onToggleAll: m.toggleAll,
    onExit: m.exitSelect,
  });
}

function BatchBar(p) {
  var m = p.m;
  if (!m.selectOn) return null;
  return MP.BatchBar({
    lang: m.lang,
    count: m.selectedIds.length,
    onMove: m.batchMove,
    onDelete: m.deleteSelected,
  });
}

// 已生效的筛选只用一行说明 + 一个清除按钮：不做 chip 横滑条，也不再占第二行控件高度。
function FilterNote(p) {
  var m = p.m;
  if (!m.filtered) return null;
  var lang = m.lang;
  var bits = [];
  if (m.textQuery) bits.push(text(lang, "search") + "：" + m.textQuery);
  if (m.tagFilter.length) bits.push(text(lang, "tagFilter") + " · " + m.tagFilter.length);
  return h("div", { className: "wbs-filtersum" },
    h(Icon, { name: "filter", size: 12 }),
    h("span", { className: "wbs-filtersum-text" }, bits.join(" · ")),
    h("button", { type: "button", className: "wbs-mini", onClick: m.clearFilter }, text(lang, "clearFilter")),
  );
}

// 面包屑：三个壳都用同一份，滚动到路径末尾由壳自己决定要不要做。
function Crumbs(p) {
  var m = p.m;
  return TB.Crumbs({
    lang: m.lang,
    current: m.current,
    crumbsRef: p.crumbsRef,
    onHome: function () { m.selectDir("0"); },
    onCrumb: m.selectCrumb,
  });
}

/**
 * 列表是唯一滚动层：换档时壳会重挂，滚动位置从缓存快照恢复，
 * 用户不会因为转了个屏又回到列表顶部。
 */
function useListScroll(m) {
  var ref = React.useRef(null);
  React.useEffect(function () {
    var box = ref.current;
    if (box) box.scrollTop = m.listScroll || 0;
  }, []);
  return {
    ref: ref,
    onScroll: function (e) { m.setListScroll(e.currentTarget.scrollTop); },
  };
}

// 位移与新建这类动作由壳决定摆在哪：宽档并排，窄档只留一个主按钮。
function NewSiteButton(p) {
  var m = p.m;
  return h("button", { type: "button", className: "wbs-btn primary", onClick: m.openCreate },
    h(kit.Icon, { name: "plus", size: 14 }), text(m.lang, "newSite"));
}

module.exports = {
  Root: Root,
  ErrorStrip: ErrorStrip,
  SelectTopbar: SelectTopbar,
  BatchBar: BatchBar,
  FilterNote: FilterNote,
  Crumbs: Crumbs,
  useListScroll: useListScroll,
  NewSiteButton: NewSiteButton,
};
