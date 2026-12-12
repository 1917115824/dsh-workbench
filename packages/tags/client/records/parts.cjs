// 标签记录页的共用零件：顶栏、分组分区、标签卡、表格行、引用内联、分页、六态。
// 三档壳只决定「摆成单列 / 双列 / 表格 + 侧栏」，每个零件的交互都回调到 store。
var React = require("react");
var h = React.createElement;
var icons = require("../ui/icons.cjs");
var Icon = icons.Icon;
var gestures = require("../../../lib/gestures.cjs");
var makeButton = require("../../../lib/button.cjs");
var makeSkeleton = require("../../../lib/skeleton.cjs");
var palette = require("./palette.cjs");

/** 按钮与骨架屏统一走共享件：类名前缀仍用 wbg，与插件样式表对得上。 */
var Button = makeButton({ prefix: "wbg", Icon: function (props) { return h(Icon, { name: props.name, size: props.size || 16 }); } });

/** 引用类型 → 展示名。未知类型原样展示，便于业务扩展。 */
function typeLabel(t, itemType) {
  var key = String(itemType || "");
  if (key === "site") return t.refTypeSite;
  if (key === "task") return t.refTypeTask;
  if (key === "storage") return t.refTypeStorage;
  if (!key) return t.refTypeOther;
  return key;
}

function TopBar(props) {
  var store = props.store, t = props.t;
  var title = props.title || t.title;
  var children = [
    h("div", { className: "wbg-head-title", key: "title" }, h("h2", null, title), props.sub === false ? null : h("div", { className: "wbg-sub" }, t.hint)),
    props.searchInline ? h("div", { className: "wbg-toolbar", key: "search" },
      h("input", {
        className: "wbg-input wbg-search", value: store.text,
        placeholder: t.search, "aria-label": t.search, maxLength: 64,
        onChange: function (event) { store.setText(event && event.target ? event.target.value : ""); },
        onKeyDown: function (event) { if (event && event.key === "Enter") { if (event.preventDefault) event.preventDefault(); store.applySearch(); } },
      }),
      h(Button, { "aria-label": t.find, onClick: function () { store.applySearch(); } }, t.find),
      h(Button, { kind: "ghost", "aria-label": t.clear, onClick: function () { store.clearSearch(); } }, t.clear)
    ) : null,
    h("div", { className: "wbg-tools", key: "tools" },
      h(Button, { icon: "search", iconOnly: true, "aria-label": t.searchTitle, onClick: props.onSearch }),
      h(Button, {
        icon: "settings", iconOnly: true, "aria-label": t.filter, "aria-pressed": !!(store.group || store.sort !== "updated"),
        onClick: props.onFilter,
      }),
      h(Button, { icon: "refresh", iconOnly: true, "aria-label": t.refresh, onClick: function () { store.refresh(); } }),
      h(Button, { icon: "plus", iconOnly: true, kind: "primary", "aria-label": t.create, onClick: props.onCreate })
    ),
  ];
  if (props.tools) children.splice(1, 0, props.tools);
  return h("div", { className: "wbg-head" }, children);
}

/** 名称就地编辑：Enter 保存、Esc 取消、失焦保存（Esc 后失焦不再提交）。 */
function NameEditor(props) {
  var store = props.store, t = props.t, row = props.row;
  return h("input", {
    className: "wbg-input " + (props.compact ? "wbg-rename" : "wbg-rename"),
    value: store.editName,
    maxLength: store.maxName,
    autoFocus: true,
    "aria-label": t.name,
    title: t.renameHint,
    onChange: function (event) { store.setEditName(event && event.target ? event.target.value : ""); },
    onInput: function (event) { store.setEditName(event && event.target ? event.target.value : ""); },
    onKeyDown: function (event) {
      var key = event && event.key;
      if (key === "Enter") {
        if (event.preventDefault) event.preventDefault();
        store.saveRename();
      } else if (key === "Escape" || key === "Esc") {
        if (event.preventDefault) event.preventDefault();
        store.cancelRename();
      }
    },
    onBlur: function () {
      if (String(store.editId) === String(row.id)) store.saveRename();
    },
  });
}

function ColorPalette(props) {
  var store = props.store, t = props.t, row = props.row;
  var current = palette.explicitIndex(row);
  var swatches = store.swatches.map(function (sw) {
    return h("button", {
      key: sw.key,
      className: "wbg-swatch",
      type: "button",
      "aria-label": t.color + " " + (sw.index + 1),
      "aria-pressed": current === sw.index,
      style: { "--swatch-color": sw.value },
      onClick: function () { store.setColor(row, sw.index); },
    }, null);
  });
  swatches.push(h("button", {
    key: "follow",
    className: "wbg-swatch follow",
    type: "button",
    "aria-pressed": current < 0,
    onClick: function () { store.setColor(row, ""); },
  }, t.followName));
  return h("div", { className: "wbg-palette", role: "group", "aria-label": t.color }, swatches);
}

function GroupPicker(props) {
  var store = props.store, t = props.t, row = props.row;
  var textState = React.useState("");
  var text = textState[0], setText = textState[1];
  var options = [{ name: "", label: t.ungrouped }].concat((store.groups || []).map(function (item) {
    return { name: String(item.name || ""), label: String(item.name || t.ungrouped), count: item.count };
  }));
  return h("div", { className: "wbg-gpick", role: "group", "aria-label": t.changeGroup },
    h("div", { className: "wbg-gpick-list" }, options.map(function (opt) {
      return h("button", {
        key: opt.name || "__none__",
        className: "wbg-gbadge" + (opt.name ? "" : " none"),
        type: "button",
        "aria-pressed": String(row.group || "") === opt.name,
        onClick: function () { store.setGroupOf(row, opt.name); },
      }, opt.label);
    })),
    (store.groups || []).length ? null : h("div", { className: "wbg-hint" }, t.groupEmptyHint),
    h("div", { className: "wbg-gpick-new" },
      h("input", {
        className: "wbg-input",
        value: text,
        placeholder: t.groupPlaceholder,
        "aria-label": t.newGroup,
        maxLength: 32,
        onChange: function (event) { setText(event && event.target ? event.target.value : ""); },
      }),
      h("button", {
        className: "wbg-btn",
        type: "button",
        onClick: function () { store.setGroupOf(row, text); setText(""); },
      }, t.save)
    )
  );
}

function RefsBlock(props) {
  var store = props.store, t = props.t, row = props.row;
  var slot = store.refs[String(row.id)];
  if (!slot || slot.loading) return h("div", { className: "wbg-refs" }, h("span", { className: "wbg-refs-empty" }, t.refLoading));
  if (slot.error) {
    return h("div", { className: "wbg-refs" },
      h("span", { className: "wbg-refs-empty" }, t.error + slot.error),
      h("button", { className: "wbg-refs-more", type: "button", onClick: function () { store.loadRefs(row.id, ""); } }, t.retry)
    );
  }
  if (!slot.total) return h("div", { className: "wbg-refs" }, h("span", { className: "wbg-refs-empty" }, t.refsEmpty));
  var rows = (slot.rows || []).slice(0, 3).map(function (item, index) {
    return h("div", { className: "wbg-ref", key: String(item.id || index) },
      h("span", { className: "wbg-ref-type" }, typeLabel(t, item.itemType)),
      h("span", { className: "wbg-ref-id" }, String(item.itemId || ""))
    );
  });
  var more = slot.total > 3 || (props.onViewAll && slot.total)
    ? h("button", { className: "wbg-refs-more", type: "button", onClick: function () { if (props.onViewAll) props.onViewAll(row); } }, t.viewAll + " " + slot.total + " " + t.refCount + " ›")
    : null;
  return h("div", { className: "wbg-refs" }, rows, more);
}

/** 卡片：窄档与双列档共用；三字段全部就地编辑。 */
function TagCard(props) {
  var store = props.store, t = props.t, row = props.row;
  var useLongPress = gestures.useLongPress(React, {
    onLongPress: function (info) { store.openMenu(row, info); },
  });
  var editing = String(store.editId) === String(row.id);
  var paletteOpen = String(store.paletteId) === String(row.id);
  var groupOpen = String(store.groupPickId) === String(row.id);
  var expanded = String(store.expanded) === String(row.id);
  var count = Number(row.count || 0);
  var groupText = String(row.group || "");
  return h("article", {
    className: "wbg-card",
    style: { "--tag-color": store.toneOf(row) },
    "data-tag-id": String(row.id),
    onContextMenu: function (event) { if (event.preventDefault) event.preventDefault(); store.openMenu(row, null); },
  },
    h("div", Object.assign({ className: "wbg-card-main" }, useLongPress.handlers),
      h("button", { className: "wbg-dot", type: "button", "aria-label": t.changeColor, title: t.changeColor, onClick: function () { store.openPalette(row); } }, null),
      editing
        ? h("div", { className: "wbg-name-edit" }, h(NameEditor, { store: store, t: t, row: row }))
        : h("button", { className: "wbg-name-btn", type: "button", title: t.renameHint, "aria-label": t.rename, onClick: function () { store.beginRename(row); } }, String(row.name || "")),
      h("button", {
        className: "wbg-count", type: "button",
        "aria-expanded": expanded, "aria-label": t.toggleRefs,
        onClick: function () { store.toggleRefs(row); },
      }, count + " " + t.countUnit),
      props.showGroup === false ? null : h("button", {
        className: "wbg-gbadge" + (groupText ? "" : " none"), type: "button",
        "aria-label": t.changeGroup, title: t.changeGroup,
        onClick: function () { store.openGroupPick(row); },
      }, groupText || t.ungrouped)
    ),
    paletteOpen ? h(ColorPalette, { store: store, t: t, row: row }) : null,
    groupOpen ? h(GroupPicker, { store: store, t: t, row: row }) : null,
    expanded ? h(RefsBlock, { store: store, t: t, row: row, onViewAll: props.onViewAll }) : null
  );
}

/** 表格行：宽档（含勾选与创建时间）与紧凑档（少两列）共用。 */
function TagTableRow(props) {
  var store = props.store, t = props.t, row = props.row;
  var editing = String(store.editId) === String(row.id);
  var confirmId = store.confirmId;
  var count = Number(row.count || 0);
  var groupText = String(row.group || "");
  var cells = [
    editing
      ? h("div", { className: "wbg-name", key: "name" }, h(NameEditor, { store: store, t: t, row: row }))
      : h("div", { className: "wbg-name", key: "name" },
          h("span", {
            className: "wbg-chip",
            title: t.renameHint,
            onDoubleClick: function () { store.beginRename(row); },
          }, String(row.name || ""))),
  ];
  if (props.showColor !== false) cells.push(h("span", { className: "wbg-c", key: "color" }, h("span", { className: "wbg-sdot" })));
  if (props.showGroup !== false) {
    cells.push(h("button", {
      key: "group",
      className: "wbg-gbadge" + (groupText ? "" : " none"),
      type: "button",
      "aria-label": t.changeGroup,
      onClick: function () { store.openPalette ? store.openGroupPick(row) : null; },
    }, groupText || t.ungrouped));
  }
  cells.push(h("span", { className: "wbg-c wbg-c-count", key: "count" }, String(count)));
  if (props.showTime) cells.push(h("span", { className: "wbg-time", key: "time" }, String(row.createTime || "")));
  cells.push(h("div", { className: "wbg-ops", key: "ops" },
    editing
      ? [
          h("button", { className: "wbg-btn", type: "button", key: "save", onClick: function () { store.saveRename(); } }, t.renameSave),
          h("button", { className: "wbg-btn ghost", type: "button", key: "cancel", onClick: function () { store.cancelRename(); } }, t.cancel),
        ]
      : [
          h("button", { className: "wbg-btn ghost", type: "button", key: "rename", "aria-label": t.rename, title: t.rename, onClick: function () { store.beginRename(row); } }, t.rename),
          h("button", { className: "wbg-btn danger", type: "button", key: "del", "aria-label": t.del, onClick: function () { store.requestDelete(row); } }, String(confirmId) === String(row.id) ? t.confirmDel : t.del),
        ]
  ));
  if (props.selectable) {
    cells.unshift(h("input", {
      className: "wbg-check", type: "checkbox", key: "check",
      "aria-label": String(row.name || ""),
      checked: props.checked,
      onChange: function () { if (props.onToggle) props.onToggle(row); },
    }));
  }
  var style = { "--tag-color": store.toneOf(row), "--wbg-cols": props.columns };
  return h("div", { className: props.rowClass || "wbg-trow", style: style, "data-tag-id": String(row.id) }, cells);
}

function GroupSection(props) {
  var store = props.store, t = props.t;
  var section = props.section;
  var closed = !!store.closedGroups[section.name];
  var cardsClass = props.layout === "two" ? "wbg-cards two" : "wbg-cards";
  return h("section", { className: "wbg-gsec", key: section.name || "__none__", "data-group": section.name },
    h("button", {
      className: "wbg-ghead", type: "button", "aria-expanded": !closed,
      onClick: function () { store.toggleGroup(section.name); },
    },
      h("span", { className: "wbg-chev", "aria-hidden": "true" }, "›"),
      h("span", { className: "wbg-ghead-name" }, section.label),
      h("span", { className: "wbg-ghead-count" }, String(section.rows.length))
    ),
    closed ? null : h("div", { className: cardsClass }, section.rows.map(function (row) {
      return h(TagCard, {
        key: String(row.id), store: store, t: t, row: row,
        showGroup: false, onViewAll: props.onViewAll,
      });
    }))
  );
}

function EmptyState(props) {
  var t = props.t;
  var searching = !!props.searching;
  return h("div", { className: "wbg-empty" },
    h(Icon, { name: "tags", size: 28 }),
    h("strong", null, searching ? t.noMatch : t.empty),
    h("span", null, searching ? t.noMatchHint : t.hint),
    searching
      ? h(Button, { onClick: props.onClear }, t.clear)
      : h(Button, { kind: "primary", onClick: props.onCreate }, t.create)
  );
}

/** 骨架屏走 lib/skeleton.cjs：三张占位卡，不带 spinner 与计数。 */
var Skeleton = makeSkeleton({ prefix: "wbg", text: function (lang) { return lang === "en" ? "Loading…" : "读取中…"; } });

function ErrorBar(props) {
  var t = props.t;
  return h("div", { className: "wbg-error", role: "alert" },
    h("span", null, t.error + String(props.error || "")),
    h(Button, { onClick: props.onRetry }, t.retry)
  );
}

function Toast(props) {
  if (!props.message) return null;
  return h("div", { className: "wbg-toast", role: "status", "aria-live": "polite" }, String(props.message));
}

/** 底条：新建 + 加载更多（窄档与双列档）。 */
function BottomBar(props) {
  var t = props.t, store = props.store;
  var hasMore = store.pages > 0 && store.page < store.pages;
  return h("div", { className: "wbg-bottom" },
    h(Button, { kind: "primary", icon: "plus", "aria-label": t.create, onClick: props.onCreate }, t.create),
    h("span", { className: "wbg-grow" }),
    hasMore
      ? h(Button, { className: "wbg-loadmore", disabled: store.loadingMore, onClick: function () { store.loadMore(); } }, store.loadingMore ? t.loading : t.loadMore)
      : h("span", { className: "wbg-hint" }, t.total + " " + store.total + " " + t.items)
  );
}

/** 宽档分页条。 */
function Pager(props) {
  var t = props.t, store = props.store;
  if (store.pages <= 1) return h("div", { className: "wbg-pager" }, t.total + " " + store.total + " " + t.items);
  return h("div", { className: "wbg-pager" },
    h("span", null, t.total + " " + store.total + " " + t.items),
    h("span", { className: "wbg-grow" }),
    h(Button, { disabled: store.page <= 1, onClick: function () { store.goto(store.page - 1); } }, t.prev),
    h("span", null, t.page + " " + store.page + " / " + store.pages + " " + t.pageUnit),
    h(Button, { disabled: store.page >= store.pages, onClick: function () { store.goto(store.page + 1); } }, t.next)
  );
}

module.exports = {
  typeLabel: typeLabel,
  TopBar: TopBar,
  NameEditor: NameEditor,
  ColorPalette: ColorPalette,
  GroupPicker: GroupPicker,
  RefsBlock: RefsBlock,
  TagCard: TagCard,
  TagTableRow: TagTableRow,
  GroupSection: GroupSection,
  EmptyState: EmptyState,
  Skeleton: Skeleton,
  ErrorBar: ErrorBar,
  Toast: Toast,
  BottomBar: BottomBar,
  Pager: Pager,
};
