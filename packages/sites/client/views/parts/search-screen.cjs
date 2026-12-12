// 搜索屏：整屏 push，输入 + 结果两段，一次只做「找站点」这件事。
// 顶栏不放常驻搜索框（UI/08 红线）：搜索是独立任务，进来以后再占满整屏，键盘也不遮列表。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var hostOf = require("./site-card.cjs").hostOf;

function SearchScreen(p) {
  var m = p.m;
  var lang = m.lang;
  var inputPair = React.useState(m.searchInput || "");
  var input = inputPair[0];
  var setInput = inputPair[1];
  var ref = React.useRef(null);

  React.useEffect(function () {
    var box = ref.current;
    if (box && typeof box.focus === "function") box.focus();
  }, []);

  function submit(e) {
    if (e && e.preventDefault) e.preventDefault();
    m.searchNow(input);
  }

  var results = input.trim() && m.textQuery ? m.sites : [];
  var showEmpty = !!(input.trim() && m.textQuery) && !m.loading && !results.length;

  return h("div", { className: "wbs-searchscreen" },
    h("form", { className: "wbs-searchform", onSubmit: submit },
      h("div", { className: "wbs-searchbox" },
        h(Icon, { name: "search", size: 16 }),
        h("input", {
          ref: ref,
          type: "search",
          className: "wbs-searchinput",
          value: input,
          placeholder: text(lang, "search"),
          "aria-label": text(lang, "search"),
          onChange: function (e) { setInput(e.target.value); },
        }),
        input ? h("button", {
          type: "button", className: "wbs-mini", title: text(lang, "clear"), "aria-label": text(lang, "clear"),
          onClick: function () { setInput(""); m.clearSearch(); },
        }, h(Icon, { name: "x", size: 14 })) : null,
      ),
      h("button", { type: "submit", className: "wbs-btn primary" }, text(lang, "search")),
    ),
    !input.trim()
      ? h("div", { className: "wbs-searchhint" }, h(Icon, { name: "search", size: 18 }), h("span", null, text(lang, "searchHint")))
      : null,
    m.loading && m.textQuery ? h("div", { className: "wbs-loading" }, text(lang, "loading")) : null,
    showEmpty
      ? h("div", { className: "wbs-empty" },
        h("span", { className: "wbs-empty-ico" }, h(Icon, { name: "search", size: 22 })),
        h("b", null, text(lang, "filteredEmpty")))
      : null,
    results.length
      ? h("div", { className: "wbs-searchlist" },
        h("div", { className: "wbs-searchcount" }, text(lang, "total", { n: m.total })),
        results.map(function (s) {
          return h("div", { className: "wbs-searchrow", key: s.id },
            h("button", { type: "button", className: "wbs-searchrow-main", onClick: function () { m.openDetail(s); } },
              h("span", { className: "wbs-searchrow-name", title: s.siteName }, s.siteName),
              h("span", { className: "wbs-searchrow-host" }, hostOf(s.defaultLink) || text(lang, "noLink")),
            ),
            s.defaultLink
              ? h("a", {
                className: "wbs-btn icononly wbs-iconbtn", href: s.defaultLink, target: "_blank", rel: "noreferrer noopener",
                title: text(lang, "openLink"), "aria-label": text(lang, "openLink"),
              }, h(Icon, { name: "external", size: 15 }))
              : null,
          );
        }))
      : null,
  );
}

function openSearchScreen(p) {
  p.store.push({
    id: "sites-search",
    kind: "full",
    title: text(p.mRef.current.lang, "searchTitle"),
    // 渲染闭包从 ref 现取 model：提交后 m.sites 会变，快照闭包会永远停在开屏那一刻。
    render: function () { return h(SearchScreen, { m: p.mRef.current, store: p.store }); },
  });
}

module.exports = { openSearchScreen: openSearchScreen, SearchScreen: SearchScreen };
