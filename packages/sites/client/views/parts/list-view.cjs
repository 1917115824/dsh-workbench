// 表格与分页零件：宽档六列、中档五列（去掉创建时间列，详情走面板），窄档不用表格。
// 两种列集合都从这里出，避免把同一张表的 JSX 复制两份；差异由调用方传 columns 表达，
// 不是靠宽度规则去藏列。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var DS = require("../../../../lib/dropdown-select.cjs");

// p.columns = "wide"（全选 + 站点 + 标签 + 创建 + 更新 + 操作）| "mid"（无创建列）
// p.expandable 为 true 时行下可展开详情行（只有宽档这么做）。
function TableView(p) {
  var lang = p.lang;
  var sites = p.sites || [];
  var tagsVisible = !!p.tagsVisible;
  var full = p.columns !== "mid";
  var colCount = (tagsVisible ? 1 : 0) + (full ? 5 : 4) + 1;
  return h("div", { className: "wbs-tablewrap" },
    h("table", { className: "wbs-table" + (full ? "" : " wbs-table-mid") },
      h("colgroup", null,
        h("col", { style: { width: 34 } }),
        h("col", null),
        tagsVisible ? h("col", { style: { width: 200 } }) : null,
        full ? h("col", { style: { width: 96 } }) : null,
        h("col", { style: { width: 96 } }),
        h("col", { style: { width: full ? 252 : 148 } }),
      ),
      h("thead", null,
        h("tr", null,
          h("th", null, h("input", { type: "checkbox", checked: p.allSelected, onChange: p.onToggleAll, "aria-label": text(lang, "selectAll") })),
          h("th", null, text(lang, "siteCol")),
          tagsVisible ? h("th", { className: "wbs-c-tags" }, text(lang, "tagCol")) : null,
          full ? h("th", { className: "wbs-th-sort wbs-c-create" + (p.sortCol === "create_time" ? " on" : ""), onClick: function () { p.onSort("create_time"); } },
            h("span", { className: "wbs-th-label" }, text(lang, "createTime"), p.sortIcon("create_time"))) : null,
          h("th", { className: "wbs-th-sort wbs-c-update" + (p.sortCol === "update_time" ? " on" : ""), onClick: function () { p.onSort("update_time"); } },
            h("span", { className: "wbs-th-label" }, text(lang, "updateTime"), p.sortIcon("update_time"))),
          h("th", null, text(lang, "actions")),
        ),
      ),
      h("tbody", null,
        p.loading ? h("tr", null, h("td", { colSpan: colCount }, h("div", { className: "wbs-loading" }, text(lang, "loading")))) : null,
        !p.loading && !sites.length ? h("tr", null, h("td", { colSpan: colCount },
          h("div", { className: "wbs-empty" },
            h("span", { className: "wbs-empty-ico" }, h(Icon, { name: p.filtered ? "filter" : "folder-open", size: 24 })),
            h("b", null, p.filtered ? text(lang, "filteredEmpty") : text(lang, "empty")),
            p.filtered
              ? h("button", { type: "button", className: "wbs-btn sm", onClick: p.onClearFilter }, text(lang, "clearFilter"))
              : h("span", null, text(lang, "emptyHint")),
          ),
        )) : null,
        !p.loading ? sites.map(function (s) {
          var row = h("tr", { key: s.id },
            h("td", null, h("input", { type: "checkbox", checked: !!p.selected[s.id], onChange: function () { p.onToggleSelect(s); }, "aria-label": text(lang, "pick") })),
            // 站名左侧的行锚图标：有默认链接用 globe、没有用 link（语义同站点本身，不取远端 favicon）。
            // 图标与名称放在同一行容器里，名称仍占满剩余宽度并保留省略号，三档表格一致。
            h("td", null,
              h("div", { className: "wbs-site-line" },
                h("span", { className: "wbs-site-ico" }, h(Icon, { name: s.defaultLink ? "globe" : "link", size: 13 })),
                p.onOpenName
                  ? h("button", { type: "button", className: "wbs-site-name as-link", title: s.siteName, onClick: function () { p.onOpenName(s); } }, s.siteName)
                  : s.defaultLink
                  ? h("a", { className: "wbs-site-name", href: s.defaultLink, target: "_blank", rel: "noreferrer noopener", title: s.defaultLink }, s.siteName)
                  : h("div", { className: "wbs-site-name", title: s.siteName }, s.siteName)),
              s.description ? h("div", { className: "wbs-site-desc", title: s.description }, s.description) : null,
            ),
            tagsVisible ? h("td", { className: "wbs-c-tags" }, s.tags && s.tags.length ? h("div", {
              className: "wbs-tagstrip",
              onWheel: function (e) {
                if (e.currentTarget.scrollWidth > e.currentTarget.clientWidth) { e.currentTarget.scrollLeft += e.deltaY; e.stopPropagation(); }
              },
            }, s.tags.map(function (t) {
              return h("span", { className: "wbs-chip", key: t.id, title: t.name }, t.name);
            })) : h("span", { className: "wbs-muted" }, "—")) : null,
            full ? h("td", { className: "wbs-muted wbs-c-create" }, s.createTime || "—") : null,
            h("td", { className: "wbs-muted wbs-c-update" }, s.updateTime || "—"),
            h("td", null, p.renderActions(s)),
          );
          if (!p.expandable || p.expandedId !== s.id) return row;
          return h(React.Fragment, { key: s.id + ":detail" },
            row,
            h("tr", { className: "wbs-expand" }, h("td", { colSpan: colCount }, p.renderDetail(s))),
          );
        }) : null,
      ),
    ),
  );
}

// 翻页条：宽档带每页条数，其它档只翻页。
function Pager(p) {
  var lang = p.lang;
  return h("div", { className: "wbs-pager" },
    h("span", null, text(lang, "total", { n: p.total })),
    h("button", {
      type: "button", className: "wbs-btn sm icononly", title: text(lang, "prev"), "aria-label": text(lang, "prev"),
      disabled: p.page <= 1, onClick: function () { p.onPage(Math.max(1, p.page - 1)); },
    }, h(Icon, { name: "chevron-left", size: 14 })),
    h("span", { className: "wbs-pager-pos" }, p.page + " / " + p.pages),
    h("button", {
      type: "button", className: "wbs-btn sm icononly", title: text(lang, "next"), "aria-label": text(lang, "next"),
      disabled: p.page >= p.pages, onClick: function () { p.onPage(Math.min(p.pages, p.page + 1)); },
    }, h(Icon, { name: "chevron-right", size: 14 })),
    p.showPageSize === false ? null : h(DS.Select, {
      value: p.pageSize,
      "aria-label": text(lang, "perPage"),
      onChange: function (e) { p.onPageSize(Number(e.target.value)); },
    }, [16, 30, 50].map(function (n) { return h("option", { key: n, value: n }, n + " / 页"); })),
  );
}

// 追加式底条：最窄一档没有页码概念，只有「已显示 N / M」与一个加载更多。
function LoadMore(p) {
  var lang = p.lang;
  return h("div", { className: "wbs-loadmore" },
    h("span", { className: "wbs-muted" }, text(lang, "shownItems", { n: (p.sites || []).length, m: p.total })),
    p.hasMore
      ? h("button", { type: "button", className: "wbs-btn sm", disabled: !!p.loading, onClick: p.onLoadMore },
        h(Icon, { name: p.loading ? "loader" : "chevron-down", size: 13 }), text(lang, "loadMore"))
      : null,
  );
}

module.exports = { TableView: TableView, Pager: Pager, LoadMore: LoadMore };
