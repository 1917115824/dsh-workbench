// 站点卡：窄屏 v2 的唯一列表单元，三层信息——名称/域名 + 目录路径 + 标签与状态。
// 结构由形态壳决定（一列 / 两列 / 侧栏旁），这里只负责「一张卡里放什么」，
// 不读宽度、不看 display，也不决定自己在几列网格里。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;

// 默认链接 → 让人一眼认出的域名：去协议、去路径、去 www.。
function hostOf(link) {
  var raw = String(link || "").trim();
  if (!raw) return "";
  var s = raw.replace(/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, "").replace(/^www\./, "");
  var cut = s.search(/[/?#]/);
  return cut >= 0 ? s.slice(0, cut) : s;
}

// 目录路径最多显示两段：层级深时保留第一段与最后一段，中间省略。
function pathOf(dirs) {
  var first = dirs && dirs[0];
  var names = (first && first.path ? first.path : []).map(function (n) { return n.name; });
  if (!names.length) return { names: [], more: 0 };
  var shown = names.length > 2 ? [names[0], names[names.length - 1]] : names;
  return { names: shown, more: (dirs || []).length - 1 };
}

function tagBadges(s) {
  var tags = s.tags || [];
  var shown = tags.slice(0, 3);
  var extra = tags.length - shown.length;
  return {
    badges: shown.map(function (t) {
      return h("span", { className: "wbs-sitecard-tag", key: String(t.id), title: t.name }, t.name);
    }),
    extra: extra > 0 ? h("span", { className: "wbs-sitecard-tag more" }, "+" + extra) : null,
  };
}

// 状态点：有默认链接=可以直接打开；没有=警示，打开入口禁用。
function StateDot(p) {
  var on = !!p.hasLink;
  return h("span", {
    className: "wbs-sitecard-dot",
    "data-state": on ? "ok" : "warn",
    title: on ? text(p.lang, "openLink") : text(p.lang, "noLinkYet"),
    "aria-hidden": "true",
  });
}

function SiteCard(p) {
  var s = p.site;
  var lang = p.lang;
  var host = hostOf(s.defaultLink);
  var dirs = pathOf(s.dirs);
  var tags = tagBadges(s);
  var when = s.updateTime || s.createTime || "";
  var linkCount = (s.siteLinks || []).length;
  return h("div", {
    className: "wbs-sitecard" + (p.selected ? " sel" : "") + (p.selectOn ? " selecting" : ""),
    "data-site-id": String(s.id),
    onPointerDown: p.press.onPointerDown,
    onPointerMove: p.press.onPointerMove,
    onPointerUp: p.press.onPointerUp,
    onPointerCancel: p.press.onPointerCancel,
    onPointerLeave: p.press.onPointerLeave,
    onClick: function (e) {
      if (p.press.consume()) { if (e && e.preventDefault) e.preventDefault(); return; }
      if (p.selectOn) p.onToggleSelect(s);
      else p.onOpen(s);
    },
  },
    h("div", { className: "wbs-sitecard-top" },
      p.selectOn ? h("input", {
        type: "checkbox",
        className: "wbs-sitecard-pick",
        checked: !!p.selected,
        "aria-label": text(lang, "pick"),
        onChange: function () { p.onToggleSelect(s); },
        onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); },
      }) : StateDot({ lang: lang, hasLink: !!s.defaultLink }),
      h("div", { className: "wbs-sitecard-id" },
        // 卡片标题行与宽中档表格同口径：站名左侧一枚语义图标，名称单独一格才收得住省略号。
        h("div", { className: "wbs-sitecard-name", title: s.siteName },
          h("span", { className: "wbs-sitecard-ico" }, h(Icon, { name: s.defaultLink ? "globe" : "link", size: 13 })),
          h("span", { className: "wbs-sitecard-name-text" }, s.siteName)),
        h("div", { className: "wbs-sitecard-host", title: s.defaultLink || "" }, host || text(lang, "noLink")),
      ),
      s.defaultLink
        ? h("a", {
          className: "wbs-sitecard-open",
          href: s.defaultLink,
          target: "_blank",
          rel: "noreferrer noopener",
          title: text(lang, "openLink"),
          "aria-label": text(lang, "openLink") + "：" + s.siteName,
          onClick: function (e) { if (e && e.stopPropagation) e.stopPropagation(); },
        }, h(Icon, { name: "external", size: 15 }))
        : h("span", { className: "wbs-sitecard-open is-disabled", "aria-hidden": "true" }, h(Icon, { name: "external", size: 15 })),
    ),
    h("div", { className: "wbs-sitecard-path" },
      h(Icon, { name: "folder", size: 12 }),
      dirs.names.length
        ? dirs.names.map(function (name, i) {
          return h(React.Fragment, { key: i },
            i > 0 ? h("span", { className: "wbs-sitecard-sep", "aria-hidden": "true" }, "›") : null,
            h("span", null, name));
        })
        : h("span", { className: "wbs-sitecard-nofolder" }, text(lang, "noFolder")),
      dirs.more > 0 ? h("span", { className: "wbs-sitecard-more" }, "+" + dirs.more) : null,
    ),
    h("div", { className: "wbs-sitecard-bot" },
      h("div", { className: "wbs-sitecard-tags" },
        tags.badges,
        tags.extra,
        !tags.badges.length && !tags.extra ? h("span", { className: "wbs-sitecard-tag none" }, text(lang, "tagCol") + " —") : null,
      ),
      h("span", { className: "wbs-sitecard-time" },
        when ? h("span", null, when) : null,
        linkCount > 1 ? h("span", { className: "wbs-sitecard-links" }, text(lang, "linkCount", { n: linkCount })) : null,
      ),
    ),
  );
}

module.exports = { SiteCard: SiteCard, hostOf: hostOf };
