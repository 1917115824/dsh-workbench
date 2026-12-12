// 站点卡片流：一列 / 两列由壳传 cols 决定，卡片本身在 site-card.cjs。
// 列表是唯一滚动层（.wbs-scroll 的子节点），长按进多选，点卡进详情。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var gestures = require("../../../../lib/gestures.cjs");
var SiteCard = require("./site-card.cjs").SiteCard;

// 长按与点击共用一个手势通道：长按后紧随的 click 由 consume() 吞掉，
// 否则一进选择模式就顺手把卡片点开了。
function usePress(p) {
  var pressed = React.useRef(null);
  var lp = gestures.useLongPress(React, {
    disabled: !!p.selectOn,
    onLongPress: function () {
      var site = pressed.current;
      if (site) p.onLongPress(site);
    },
  });
  return function pressOf(site) {
    return {
      onPointerDown: function (e) { pressed.current = site; lp.handlers.onPointerDown(e); },
      onPointerMove: function (e) {
        if (pressed.current !== site) return;
        lp.handlers.onPointerMove(e);
      },
      onPointerUp: function (e) {
        lp.handlers.onPointerUp(e);
        pressed.current = null;
      },
      onPointerCancel: lp.handlers.onPointerCancel,
      onPointerLeave: function (e) {
        lp.handlers.onPointerLeave(e);
        pressed.current = null;
      },
      consume: lp.consume,
    };
  };
}

function emptyNode(p) {
  var lang = p.lang;
  return h("div", { className: "wbs-empty" },
    h("span", { className: "wbs-empty-ico" }, h(Icon, { name: p.filtered ? "filter" : "folder-open", size: 24 })),
    h("b", null, p.filtered ? text(lang, "filteredEmpty") : text(lang, "empty")),
    p.filtered
      ? h("button", { type: "button", className: "wbs-btn sm", onClick: p.onClearFilter }, text(lang, "clearFilter"))
      : h("span", null, text(lang, "emptyHint")),
  );
}

// 骨架三张：形状与真实卡一致，数据回来时列表高度不跳。
function skeleton(n) {
  var out = [];
  for (var i = 0; i < n; i += 1) {
    out.push(h("div", { className: "wbs-sitecard wbs-skel", key: "sk" + i, "aria-hidden": "true" },
      h("div", { className: "wbs-skel-line w1" }),
      h("div", { className: "wbs-skel-line w2" }),
      h("div", { className: "wbs-skel-line w3" }),
    ));
  }
  return out;
}

function CardsGrid(p) {
  var lang = p.lang;
  var pressOf = usePress(p);
  var sites = p.sites || [];
  var cols = p.cols === 2 ? 2 : 1;
  return h("div", { className: "wbs-cards cols-" + cols, "aria-busy": p.loading ? "true" : "false" },
    p.loading && !sites.length ? skeleton(3) : null,
    !p.loading && !sites.length ? emptyNode(p) : null,
    sites.map(function (s) {
      // 直接调用而不是 h(SiteCard, …)：这是纯渲染函数，列表要能被测试与调试一层看穿。
      return h(React.Fragment, { key: s.id }, SiteCard({
        site: s,
        press: pressOf(s),
        lang: lang,
        selectOn: p.selectOn,
        selected: !!(p.selected && p.selected[s.id]),
        onToggleSelect: p.onToggleSelect,
        onOpen: p.onOpen,
      }));
    }),
  );
}

module.exports = { CardsGrid: CardsGrid, usePress: usePress };
