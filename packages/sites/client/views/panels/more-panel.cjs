// 窄档卡片「更多」面板：把卡片上放不下的动作收进一个底部面板，每行 44px 命中区；
// 以及链接数超过 5 条时的只读整屏面板（卡片里只内联前 5 条）。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var Slot = kit.Slot;
var cardVisibleLinks = kit.cardVisibleLinks;
var clipboard = require("../../../../lib/clipboard.cjs");

function Row(p) {
  return h("button", {
    type: "button",
    className: "wbs-panelrow" + (p.danger ? " danger" : "") + (p.disabled ? " is-disabled" : ""),
    disabled: !!p.disabled,
    onClick: p.onClick,
  },
    h("span", { className: "wbs-panelrow-ico" }, h(Icon, { name: p.icon, size: 16 })),
    h("span", { className: "wbs-panelrow-label" }, p.label),
    p.meta ? h("span", { className: "wbs-panelrow-meta" }, p.meta) : null,
  );
}

// 面板里的一行「打开链接」：a 不能用 button 包裹，所以单独写成链接样式行。
function LinkRow(p) {
  return h("a", {
    className: "wbs-panelrow",
    href: p.href,
    target: "_blank",
    rel: "noreferrer noopener",
    title: p.href,
    onClick: function () { if (p.onAfter) p.onAfter(); },
  },
    h("span", { className: "wbs-panelrow-ico" }, h(Icon, { name: "external", size: 16 })),
    h("span", { className: "wbs-panelrow-label" }, p.label),
    h("span", { className: "wbs-panelrow-meta" }, p.meta || ""),
  );
}

// 站点详情抽屉（整屏）：描述、标签、全部链接、所属目录都在这里，一行一件事。
// 卡片上只留一个入口，点开就是这一屏；动作条放底栏，不跟内容抢位置。
function openSiteDetail(p) {
  var lang = p.lang || "zh";
  var s = p.site;
  var links = s.siteLinks || [];
  var dirs = s.dirs || [];
  function run(fn) {
    return function () { p.store.pop("sites-detail"); fn(s); };
  }
  p.store.push({
    id: "sites-detail",
    kind: "full",
    title: s.siteName,
    render: function () {
      return h("div", { className: "wbs-sheet wbs-linklist" },
        s.defaultLink
          ? LinkRow({ href: s.defaultLink, label: text(lang, "openLink"), meta: s.defaultLink,
            onAfter: function () { p.store.pop("sites-detail"); } })
          : Row({ icon: "external", label: text(lang, "noLinkYet"), disabled: true }),
        s.description ? h("div", { className: "wbs-detail-sec" },
          h("div", { className: "wbs-filter-title" }, text(lang, "desc")),
          h("div", { className: "wbs-detail-desc" }, s.description)) : null,
        s.tags && s.tags.length ? h("div", { className: "wbs-detail-sec" },
          h("div", { className: "wbs-filter-title" }, text(lang, "tagCol")),
          h("div", { className: "wbs-tagstrip" }, s.tags.map(function (t) {
            return h("span", { className: "wbs-chip", key: t.id, title: t.name }, t.name);
          }))) : null,
        h("div", { className: "wbs-detail-sec" },
          h("div", { className: "wbs-filter-title" }, text(lang, "links"), " (", String(links.length), ")"),
          links.length
            ? h("div", { className: "wbs-linklist-body" }, links.map(function (l, i) {
              return h("div", { className: "wbs-linkrow-line" + (l.isDefault ? " def" : ""), key: i },
                h("div", { className: "wbs-linkrow-desc" },
                  l.isDefault ? h(Icon, { name: "star", size: 12 }) : null,
                  h("span", null, l.description || "—")),
                h("div", { className: "wbs-linkrow-url" },
                  l.link
                    ? h("a", { href: l.link, target: "_blank", rel: "noreferrer noopener" }, l.link)
                    : h("span", { className: "wbs-muted" }, "—"),
                  l.link ? h("button", {
                    type: "button",
                    className: "wbs-btn sm",
                    title: text(lang, "copyLink"),
                    "aria-label": text(lang, "copyLink"),
                    onClick: function () {
                      clipboard.copyText(l.link).then(function (ok) {
                        if (p.showToast) p.showToast(ok ? text(lang, "copied") : text(lang, "opFail", { msg: "" }));
                      }).catch(function () {});
                    },
                  }, h(Icon, { name: "copy", size: 13 })) : null,
                ));
            }))
            : h("div", { className: "wbs-muted" }, text(lang, "noLinkYet"))),
        h("div", { className: "wbs-detail-sec" },
          h("div", { className: "wbs-filter-title" }, text(lang, "dirs")),
          dirs.length
            ? h("div", { className: "wbs-dirpath" }, dirs.map(function (d) {
              var label = (d.path || []).map(function (x) { return x.name; }).join(" / ");
              return h("div", { key: d.id }, h(Icon, { name: "folder", size: 12 }), h("span", null, label || d.name || "—"));
            }))
            : h("div", { className: "wbs-muted" }, text(lang, "noDirs"))),
        h(Slot, {
          slot: "item.actions",
          item: { kind: "site", id: s.id, title: s.siteName },
          lang: lang,
          ownerId: "wb-addon-sites",
        }),
      );
    },
    footer: function (rr) {
      return h("div", { className: "wbs-form-foot" },
        h("button", { type: "button", className: "wbs-btn", onClick: function () { rr.close(); } }, text(lang, "close")),
        h("div", { className: "wbs-grow" }),
        h("button", { type: "button", className: "wbs-btn", onClick: run(p.onSelect) },
          h(Icon, { name: "check-square", size: 13 }), text(lang, "pick")),
        h("button", { type: "button", className: "wbs-btn", onClick: run(p.onEdit) },
          h(Icon, { name: "edit", size: 13 }), text(lang, "edit")),
        h("button", { type: "button", className: "wbs-btn danger", onClick: run(p.onDelete) },
          h(Icon, { name: "trash", size: 13 }), text(lang, "del")),
      );
    },
  });
}

// 「⋯」抽屉：窄档主平面放不下的入口都在这里，一行一个动作。
function openMenu(p) {
  var lang = p.lang || "zh";
  function run(fn) {
    return function () { p.store.pop("sites-menu"); fn(); };
  }
  p.store.push({
    id: "sites-menu",
    kind: "bottom",
    title: text(lang, "more"),
    render: function () {
      return h("div", { className: "wbs-sheet" },
        Row({ icon: "plus", label: text(lang, "newSite"), onClick: run(p.onCreate) }),
        Row({ icon: "folder-tree", label: text(lang, "directory"), meta: p.currentLabel || "", onClick: run(p.onTree) }),
        Row({ icon: "search", label: text(lang, "searchTitle"), onClick: run(p.onSearch) }),
        Row({
          icon: "filter",
          label: text(lang, "filterTitle"),
          meta: p.filterLabel || "",
          onClick: run(p.onFilter),
        }),
        Row({ icon: "check-square", label: text(lang, "pick"), onClick: run(p.onSelect) }),
        p.selectedCount
          ? Row({ icon: "trash", label: text(lang, "deleteSelected") + " (" + p.selectedCount + ")", danger: true, onClick: run(p.onDeleteSelected) })
          : null,
      );
    },
  });
}

// 只读「全部链接」整屏面板：每行描述 + 网址 + 复制。
function openAllLinks(p) {
  var lang = p.lang || "zh";
  var s = p.site;
  var info = cardVisibleLinks(s);
  p.store.push({
    id: "sites-links",
    kind: "full",
    title: text(lang, "linkListTitle"),
    render: function (rr) {
      return h("div", { className: "wbs-sheet wbs-linklist" },
        h("div", { className: "wbs-linklist-head" },
          h("div", { className: "wbs-linklist-name", title: s.siteName }, s.siteName),
          h("div", { className: "wbs-muted" }, text(lang, "linkCount", { n: info.total }))),
        (s.siteLinks || []).map(function (l, i) {
          return h("div", { className: "wbs-linkrow-line" + (l.isDefault ? " def" : ""), key: i },
            h("div", { className: "wbs-linkrow-desc" },
              l.isDefault ? h(Icon, { name: "star", size: 12 }) : null,
              h("span", null, l.description || "—")),
            h("div", { className: "wbs-linkrow-url" },
              l.link
                ? h("a", { href: l.link, target: "_blank", rel: "noreferrer noopener" }, l.link)
                : h("span", { className: "wbs-muted" }, "—"),
              l.link ? h("button", {
                type: "button",
                className: "wbs-btn sm",
                title: text(lang, "copyLink"),
                "aria-label": text(lang, "copyLink"),
                onClick: function () {
                  clipboard.copyText(l.link).then(function (ok) {
                    if (p.showToast) p.showToast(ok ? text(lang, "copied") : text(lang, "opFail", { msg: "" }));
                  }).catch(function () {});
                },
              }, h(Icon, { name: "copy", size: 13 })) : null,
            ),
          );
        }),
        null,
      );
    },
    footer: function (rr) {
      return h("div", { className: "wbs-form-foot" },
        h("div", { className: "wbs-grow" }),
        h("button", { type: "button", className: "wbs-btn", onClick: function () { rr.close(); } }, text(lang, "close")),
      );
    },
  });
}

// 目录数超过 3 个时，卡片里只内联前 3 个，剩下的进这个只读整屏面板。
function openAllDirs(p) {
  var lang = p.lang || "zh";
  var s = p.site;
  var dirs = s.dirs || [];
  p.store.push({
    id: "sites-dirs",
    kind: "full",
    title: text(lang, "dirsTitle"),
    render: function () {
      return h("div", { className: "wbs-sheet wbs-dirlist" },
        h("div", { className: "wbs-linklist-head" },
          h("div", { className: "wbs-linklist-name", title: s.siteName }, s.siteName),
          h("div", { className: "wbs-muted" }, text(lang, "dirCount", { n: dirs.length }))),
        dirs.map(function (d) {
          var label = (d.path || []).map(function (x) { return x.name; }).join(" / ");
          return h("div", { className: "wbs-linkrow-line", key: d.id },
            h("div", { className: "wbs-linkrow-desc" }, h(Icon, { name: "folder", size: 12 }), h("span", null, label || d.name || "—")),
          );
        }),
      );
    },
    footer: function (rr) {
      return h("div", { className: "wbs-form-foot" },
        h("div", { className: "wbs-grow" }),
        h("button", { type: "button", className: "wbs-btn", onClick: function () { rr.close(); } }, text(lang, "close")),
      );
    },
  });
}

module.exports = { openSiteDetail: openSiteDetail, openMenu: openMenu, openAllLinks: openAllLinks, openAllDirs: openAllDirs, Row: Row };
