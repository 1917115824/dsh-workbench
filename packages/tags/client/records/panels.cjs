// 面板内容：搜索页（full）、筛选（bottom）、新建（bottom）、移动分组（bottom）、
// 合并 / 删除确认（dialog）、完整引用列表（full）。容器与栈由 panel-host 统一管理，
// 这里只负责内容和「关闭后落回哪里」。
var React = require("react");
var h = React.createElement;
var icons = require("../ui/icons.cjs");
var Icon = icons.Icon;
var panelsMod = require("../../../lib/panel-host.cjs");
var listPager = require("../../../lib/list-pager.cjs");
var parts = require("./parts.cjs");
var palette = require("./palette.cjs");

function PanelBody(props) {
  return h("div", { className: "wbg-panel" }, props.children);
}

function SearchPanel(props) {
  var store = props.store, t = props.t, close = props.close;
  var state = React.useState(store.query || "");
  var text = state[0], setText = state[1];
  function submit() {
    store.applySearch(text);
    close();
  }
  var picks = (store.rows || []).slice(0, 6).map(function (row) {
    return h("button", {
      key: String(row.id), className: "wbg-panel-item", type: "button",
      onClick: function () { store.applySearch(String(row.name || "")); close(); },
      style: { "--tag-color": palette.toneOf(row) },
    },
      h("span", { className: "wbg-sdot" }),
      h("span", { className: "wbg-grow" }, String(row.name || "")),
      h("span", { className: "wbg-hint" }, String(row.count || 0) + " " + t.countUnit)
    );
  });
  return h("div", { className: "wbg-panel" },
    h("div", { className: "wbg-panel-search" },
      h("input", {
        className: "wbg-input", autoFocus: true, value: text,
        placeholder: t.searchPlaceholder, "aria-label": t.search,
        onChange: function (event) { setText(event && event.target ? event.target.value : ""); },
        onKeyDown: function (event) { if (event && event.key === "Enter") { if (event.preventDefault) event.preventDefault(); submit(); } },
      }),
      h("button", { className: "wbg-btn", type: "button", onClick: submit }, t.find),
      h("button", { className: "wbg-btn ghost", type: "button", onClick: function () { setText(""); store.clearSearch(); close(); } }, t.clear)
    ),
    picks.length ? h("div", { className: "wbg-panel-list" },
      h("div", { className: "wbg-panel-title" }, t.title),
      picks
    ) : h("div", { className: "wbg-panel-list" }, h("div", { className: "wbg-hint" }, t.noMatchHint))
  );
}

function FilterPanel(props) {
  var store = props.store, t = props.t, close = props.close;
  var groups = [{ name: "", label: t.allGroups, count: store.total }].concat((store.groups || []).map(function (item) {
    return { name: String(item.name || ""), label: String(item.name || t.ungrouped), count: item.count };
  }));
  var sorts = [
    { key: "updated", label: t.sortUpdated },
    { key: "name", label: t.sortName },
    { key: "count", label: t.sortCount },
  ];
  return h("div", { className: "wbg-panel" },
    h("div", { className: "wbg-panel-title" }, t.groups),
    h("div", { className: "wbg-choice" }, groups.map(function (item) {
      return h("button", {
        key: item.name || "__all__", type: "button",
        "aria-pressed": String(store.group) === item.name,
        onClick: function () { store.setGroup(item.name); },
      },
        h("span", { className: "wbg-grow" }, item.label),
        h("span", { className: "wbg-side-count" }, String(item.count || 0))
      );
    })),
    h("div", { className: "wbg-panel-title" }, t.sort),
    h("div", { className: "wbg-choice" }, sorts.map(function (item) {
      return h("button", {
        key: item.key, type: "button",
        "aria-pressed": store.sort === item.key,
        onClick: function () { store.setSort(item.key); },
      }, item.label);
    }))
  );
}

function CreatePanel(props) {
  var store = props.store, t = props.t, close = props.close;
  var nameS = React.useState("");
  var name = nameS[0], setName = nameS[1];
  var colorS = React.useState("");
  var color = colorS[0], setColor = colorS[1];
  var groupS = React.useState(String(store.group || ""));
  var group = groupS[0], setGroup = groupS[1];
  var errS = React.useState("");
  var err = errS[0], setErr = errS[1];
  var busyS = React.useState(false);
  var busy = busyS[0], setBusy = busyS[1];
  function submit() {
    setErr("");
    setBusy(true);
    store.create({ name: name, color: color, group: group }).then(function (r) {
      setBusy(false);
      if (r && r.ok) { close(); return; }
      setErr((r && r.error) || t.saveFailed);
    });
  }
  var swatches = store.swatches.map(function (sw) {
    return h("button", {
      key: sw.key, className: "wbg-swatch", type: "button",
      "aria-label": t.color + " " + (sw.index + 1),
      "aria-pressed": String(color) === sw.key,
      style: { "--swatch-color": sw.value },
      onClick: function () { setColor(String(sw.index)); },
    }, null);
  });
  swatches.push(h("button", {
    key: "follow", className: "wbg-swatch follow", type: "button",
    "aria-pressed": color === "",
    onClick: function () { setColor(""); },
  }, t.followName));
  return h("div", { className: "wbg-panel" },
    h("div", { className: "wbg-field" },
      h("span", { className: "wbg-label" }, t.name),
      h("input", {
        className: "wbg-input", autoFocus: true, value: name,
        maxLength: store.maxName, placeholder: t.namePlaceholder, "aria-label": t.name,
        onChange: function (event) { setName(event && event.target ? event.target.value : ""); },
        onKeyDown: function (event) { if (event && event.key === "Enter") { if (event.preventDefault) event.preventDefault(); submit(); } },
      })
    ),
    h("div", { className: "wbg-field" }, h("span", { className: "wbg-label" }, t.color), h("div", { className: "wbg-palette" }, swatches)),
    h("div", { className: "wbg-field" },
      h("span", { className: "wbg-label" }, t.group),
      h("input", {
        className: "wbg-input", value: group, maxLength: 32,
        placeholder: t.groupPlaceholder, "aria-label": t.newGroup,
        onChange: function (event) { setGroup(event && event.target ? event.target.value : ""); },
      })
    ),
    err ? h("div", { className: "wbg-formerr" }, err) : null,
    h("div", { className: "wbg-panel-foot" },
      h("button", { className: "wbg-btn primary", type: "button", disabled: busy, onClick: submit }, busy ? t.loading : t.save),
      h("button", { className: "wbg-btn ghost", type: "button", onClick: close }, t.cancel)
    )
  );
}

function MovePanel(props) {
  var store = props.store, t = props.t, close = props.close, row = props.row;
  var newS = React.useState("");
  var text = newS[0], setText = newS[1];
  var options = [{ name: "", label: t.ungrouped }].concat((store.groups || []).map(function (item) {
    return { name: String(item.name || ""), label: String(item.name || t.ungrouped), count: item.count };
  }));
  function apply(name) {
    store.moveToGroup(row, name).then(function () { close(); });
  }
  return h("div", { className: "wbg-panel" },
    h("div", { className: "wbg-hint" }, String(row && row.name || "")),
    h("div", { className: "wbg-choice" }, options.map(function (item) {
      return h("button", {
        key: item.name || "__none__", type: "button",
        "aria-pressed": String(row && row.group || "") === item.name,
        onClick: function () { apply(item.name); },
      }, h("span", { className: "wbg-grow" }, item.label), h("span", { className: "wbg-side-count" }, String(item.count || 0)));
    })),
    h("div", { className: "wbg-gpick-new" },
      h("input", {
        className: "wbg-input", value: text, maxLength: 32,
        placeholder: t.groupPlaceholder, "aria-label": t.newGroup,
        onChange: function (event) { setText(event && event.target ? event.target.value : ""); },
      }),
      h("button", { className: "wbg-btn", type: "button", onClick: function () { apply(text); } }, t.save)
    )
  );
}

function MergeDialog(props) {
  var store = props.store, t = props.t, close = props.close, row = props.row;
  var targetS = React.useState("");
  var target = targetS[0], setTarget = targetS[1];
  var errS = React.useState("");
  var err = errS[0], setErr = errS[1];
  var options = (store.rows || []).filter(function (item) { return String(item.id) !== String(row.id); });
  return h("div", { className: "wbg-panel" },
    h("div", { className: "wbg-panel-title" }, t.mergeTitle),
    h("div", { className: "wbg-warn" }, t.mergeWarn),
    h("div", { className: "wbg-field" },
      h("span", { className: "wbg-label" }, t.mergeSource),
      h("div", null, String(row.name || "") + " · " + String(row.count || 0) + " " + t.refCount)
    ),
    h("div", { className: "wbg-field" },
      h("span", { className: "wbg-label" }, t.mergeTarget),
      h("div", { className: "wbg-choice" }, options.length ? options.map(function (item) {
        return h("button", {
          key: String(item.id), type: "button",
          "aria-pressed": String(target) === String(item.id),
          onClick: function () { setTarget(String(item.id)); setErr(""); },
        },
          h("span", { className: "wbg-sdot", style: { "--tag-color": palette.toneOf(item) } }),
          h("span", { className: "wbg-grow" }, String(item.name || "")),
          h("span", { className: "wbg-side-count" }, String(item.count || 0) + " " + t.refCount)
        );
      }) : h("div", { className: "wbg-hint" }, t.noTarget))
    ),
    err ? h("div", { className: "wbg-formerr" }, err) : null,
    h("div", { className: "wbg-panel-foot" },
      h("button", {
        className: "wbg-btn primary", type: "button", disabled: !target,
        onClick: function () {
          if (!target) { setErr(t.noTarget); return; }
          store.merge(row, target).then(function () { close(); });
        },
      }, t.confirmMerge),
      h("button", { className: "wbg-btn ghost", type: "button", onClick: close }, t.cancel)
    )
  );
}

function DeleteDialog(props) {
  var store = props.store, t = props.t, close = props.close, row = props.row;
  var busyS = React.useState(false);
  var busy = busyS[0], setBusy = busyS[1];
  return h("div", { className: "wbg-panel" },
    h("div", { className: "wbg-panel-title" }, t.del + " · " + String(row && row.name || "")),
    h("div", { className: "wbg-warn" }, t.deleteWarn),
    h("div", { className: "wbg-hint" }, String(row && row.count || 0) + " " + t.refCount),
    h("div", { className: "wbg-panel-foot" },
      h("button", {
        className: "wbg-btn danger", type: "button", disabled: busy,
        onClick: function () {
          setBusy(true);
          store.remove(row).then(function () { close(); });
        },
      }, t.confirmDel),
      h("button", { className: "wbg-btn ghost", type: "button", onClick: close }, t.cancel)
    )
  );
}

/** 完整引用列表：只在这里 push 整屏（类型筛选 + 分页）。 */
function RefsPanel(props) {
  var store = props.store, t = props.t, row = props.row;
  var state = React.useState({ page: 1, itemType: "", rows: [], total: 0, pages: 0, counts: [], loading: true, error: "" });
  var view = state[0], setView = state[1];
  function load(page, itemType) {
    setView(Object.assign({}, view, { loading: true, error: "" }));
    store.fetchRefs(row.id, { pageNumber: page, pageSize: 20, itemType: itemType }).then(function (data) {
      setView({
        page: page, itemType: itemType,
        rows: Array.isArray(data.records) ? data.records : [],
        total: Number(data.total || 0),
        pages: Number(data.pages || 0),
        counts: Array.isArray(data.counts) ? data.counts : [],
        loading: false,
        error: data.error || "",
      });
    });
  }
  React.useEffect(function () { load(1, ""); }, []);
  var filters = [{ key: "", label: t.refTypeAll, count: view.total }].concat((view.counts || []).map(function (item) {
    return { key: String(item.itemType || ""), label: parts.typeLabel(t, item.itemType), count: item.count };
  }));
  var rows = (view.rows || []).map(function (item) {
    return h("div", { className: "wbg-panel-item", key: String(item.id) },
      h("span", { className: "wbg-ref-type" }, parts.typeLabel(t, item.itemType)),
      h("span", { className: "wbg-grow" }, String(item.itemId || "")),
      h("span", { className: "wbg-hint" }, String(item.createTime || ""))
    );
  });
  return h("div", { className: "wbg-panel" },
    h("div", { className: "wbg-gpick-list" }, filters.map(function (item) {
      return h("button", {
        key: item.key || "__all__",
        className: "wbg-gbadge" + (view.itemType === item.key ? "" : " none"),
        type: "button", "aria-pressed": view.itemType === item.key,
        onClick: function () { load(1, item.key); },
      }, item.label + " " + item.count);
    })),
    view.loading
      ? h("div", { className: "wbg-hint" }, t.refLoading)
      : view.error
        ? h("div", { className: "wbg-error" }, t.error + view.error)
        : rows.length
          ? h("div", { className: "wbg-panel-list" }, rows)
          : h("div", { className: "wbg-empty" }, h("strong", null, t.noRefsOfType)),
    view.pages > 1 ? h(listPager.ListPager, {
      page: view.page, pageSize: 20, total: view.total, label: t.references,
      onChange: function (page) { load(page, view.itemType); },
    }) : null
  );
}

function openPanel(store, spec) {
  store.openPanel(Object.assign({ id: spec.id || "wb-tags-panel" }, spec));
}

function openSearch(store, t) {
  openPanel(store, {
    id: "wb-tags-search", kind: "full", title: t.searchTitle, hideBase: true,
    render: function (ctx) { return h(SearchPanel, { store: store, t: t, close: ctx.close }); },
  });
}

function openFilter(store, t) {
  openPanel(store, {
    id: "wb-tags-filter", kind: "bottom", title: t.filter,
    footer: h("div", { className: "wbg-panel-foot" },
      h("button", { className: "wbg-btn ghost", type: "button", onClick: function () { store.setGroup(""); store.setSort("updated"); } }, t.reset),
      h("button", { className: "wbg-btn primary", type: "button", onClick: function () { store.closePanel(); } }, t.done)
    ),
    render: function (ctx) { return h(FilterPanel, { store: store, t: t, close: ctx.close }); },
  });
}

function openCreate(store, t) {
  openPanel(store, {
    id: "wb-tags-create", kind: "bottom", title: t.create,
    render: function (ctx) { return h(CreatePanel, { store: store, t: t, close: ctx.close }); },
  });
}

function openMove(store, t, row) {
  openPanel(store, {
    id: "wb-tags-move", kind: "bottom", title: t.moveGroup,
    render: function (ctx) { return h(MovePanel, { store: store, t: t, close: ctx.close, row: row }); },
  });
}

function openRefs(store, t, row) {
  openPanel(store, {
    id: "wb-tags-refs", kind: "full", title: t.references + " · " + String(row.name || ""), hideBase: true,
    render: function () { return h(RefsPanel, { store: store, t: t, row: row }); },
  });
}

function openMerge(store, t, row) {
  openPanel(store, {
    id: "wb-tags-merge", kind: "dialog", title: t.mergeTitle,
    render: function (ctx) { return h(MergeDialog, { store: store, t: t, close: ctx.close, row: row }); },
  });
}

function openDelete(store, t, row) {
  openPanel(store, {
    id: "wb-tags-delete", kind: "dialog", title: t.del,
    render: function (ctx) { return h(DeleteDialog, { store: store, t: t, close: ctx.close, row: row }); },
  });
}

module.exports = {
  SearchPanel: SearchPanel,
  FilterPanel: FilterPanel,
  CreatePanel: CreatePanel,
  MovePanel: MovePanel,
  MergeDialog: MergeDialog,
  DeleteDialog: DeleteDialog,
  RefsPanel: RefsPanel,
  openSearch: openSearch,
  openFilter: openFilter,
  openCreate: openCreate,
  openMove: openMove,
  openRefs: openRefs,
  openMerge: openMerge,
  openDelete: openDelete,
  createStore: panelsMod.createStore,
};
