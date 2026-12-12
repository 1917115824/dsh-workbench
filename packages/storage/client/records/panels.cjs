// 记录页的面板：搜索（整屏）、筛选与排序（底部）、详情（底部）、新增 / 编辑（整屏）、设置（底部）。
// 分工按设计稿 §4：轻量选择进底部面板，一次性表单与纵深屏进整屏，详情只做补充、不再重复主平面的数量操作。
var React = require("react");
var ui = require("../ui/ui.cjs");
var SB = require("../../../lib/sticky-bar.cjs");
var FC = require("../../../lib/filter-checklist.cjs");
// 位置筛选走共享下拉：原生 select 的弹出层不跟主题、深色下会闪白板。
var DS = require("../../../lib/dropdown-select.cjs");
var TagFilter = require("../ui/tagfilter.cjs");
var parts = require("./parts.cjs");
var editor = require("./editor.cjs");
// 详情备注沿用共享正文体：默认 Markdown，逐块本地切换，不写全局偏好。
var bodyLib = require("../../../lib/markdown.cjs");
var BodyMode = require("../../../lib/body-toggle.cjs")(React);
var bodyMode = require("../../../lib/body-mode.cjs");
var Body = bodyLib.createBody(React);
var bodyCopy = require("../../../lib/body-copy.cjs");

var h = ui.h;
var SORTS = ["update_time", "create_time", "name", "stock", "location"];

function Header(props) {
  return h(
    "div",
    { className: "wbi-panel-head" },
    h("h3", { className: "wbi-panel-title" }, props.title),
    props.note ? h("span", { className: "wbi-panel-note" }, props.note) : null,
  );
}

function SortText(t, key) {
  return {
    update_time: t.sortUpdate,
    create_time: t.sortCreate,
    name: t.sortName,
    stock: t.sortStock,
    location: t.sortLocation,
  }[key] || key;
}

// —— 搜索：整屏。关键词是主结构，输入框独占一行，底部贴条给「清除 / 搜索」。 ——
function SearchScreen(props) {
  var store = props.store;
  var state = store.state;
  return h(
    "div",
    { className: "wbi-panel-body wbi-search-screen" },
    h(parts.SearchInput, { store: store, className: "wbi-search-full" }),
    h("p", { className: "wbi-hint" }, state.t.searchPlaceholder),
    h(
      SB.Bar,
      { h: h, flow: "inline", style: { position: "sticky", bottom: 0 } },
      h(
        "div",
        { className: "wbi-editor-foot" },
        h(
          ui.Button,
          {
            onClick: function () {
              store.clearSearch().then(function () {
                props.close();
              });
            },
          },
          state.t.clear,
        ),
        h("span", { className: "wbi-grow" }),
        h(
          ui.Button,
          {
            kind: "wbi-primary",
            onClick: function () {
              store.applySearch(state.text).then(function () {
                props.close();
              });
            },
          },
          state.t.apply,
        ),
      ),
    ),
  );
}

// —— 筛选与排序：底部面板。位置是分段项，排序同级并列，标签沿用既有下拉。 ——
function FilterScreen(props) {
  var store = props.store;
  var state = store.state;
  var t = state.t;
  var locations = [{ id: "", name: t.allLocations }].concat(
    store.locationOptions().map(function (entry) {
      return { id: entry.name || "__empty", name: entry.name || t.noLocation, count: entry.count };
    }),
  );
  var selected = state.location ? [state.location] : [""];
  return h(
    "div",
    { className: "wbi-panel-body wbi-filter-screen" },
    h(Header, { title: t.location }),
    h(FC.FilterChecklist, {
      items: locations,
      selected: selected,
      mode: "single",
      title: t.allLocations,
      selectedText: t.selected,
      clearText: t.clear,
      searchPlaceholder: t.search,
      emptyText: t.emptyTitle,
      noMatchText: t.filteredTitle,
      onPick: function (id) {
        store.setLocation(String(id)).then(function () {
          props.close();
        });
      },
      onToggle: function () {},
    }),
    state.capabilities && state.capabilities.tags
      ? h(
          "div",
          { className: "wbi-filter-line" },
          h("span", { className: "wbi-label" }, t.tags),
          h(TagFilter, {
            api: state.api,
            lang: state.lang,
            ids: state.tagIds,
            enabled: true,
            onChange: function (ids) {
              store.setTagIds(ids);
            },
          }),
        )
      : null,
    h(Header, { title: t.sort }),
    h(
      "div",
      { className: "wbi-sort-list", role: "radiogroup", "aria-label": t.sort },
      SORTS.map(function (key) {
        var on = state.sort === key;
        return h(
          "button",
          {
            key: key,
            type: "button",
            role: "radio",
            "aria-checked": on ? "true" : "false",
            className: "wbi-sort-item",
            "data-on": on ? "1" : undefined,
            onClick: function () {
              store.setSort(key, state.order);
            },
          },
          h("span", null, SortText(t, key)),
          on ? h("span", { className: "wbi-sort-dot" }, "●") : null,
        );
      }),
    ),
    h(
      "div",
      { className: "wbi-filter-line" },
      h(
        "button",
        {
          type: "button",
          className: "wbi-order",
          onClick: function () {
            store.setSort(state.sort, state.order === "asc" ? "desc" : "asc");
          },
        },
        state.order === "asc" ? t.orderAsc + " ↑" : t.orderDesc + " ↓",
      ),
    ),
    h(
      SB.Bar,
      { h: h, flow: "inline" },
      h(
        "div",
        { className: "wbi-editor-foot" },
        h(
          ui.Button,
          {
            kind: "wbi-primary",
            onClick: function () {
              props.close();
            },
          },
          t.done,
        ),
      ),
    ),
  );
}

// —— 详情：底部面板只做补充。数量仍可就地改，其余字段只读，编辑进整屏。 ——
function DetailScreen(props) {
  var store = props.store;
  var row = store.row(props.id);
  var state = store.state;
  var t = state.t;
  // 正文模式只在挂载时读一次全局偏好；此后逐块本地切换，不跟随全局事件。
  var remarkMode = React.useState(bodyMode.get());
  var remarkState = remarkMode[0];
  if (!row) {
    return h("div", { className: "wbi-panel-body" }, h(parts.StateBlock, { store: store, kind: "empty" }));
  }
  return h(
    "div",
    { className: "wbi-panel-body wbi-detail" },
    h(
      "div",
      { className: "wbi-detail-qty" },
      h("span", { className: "wbi-label" }, t.quantity),
      h(parts.Quantity, { store: store, row: row, size: "lg" }),
      store.isLow(row) ? h("span", { className: "wbi-low" }, t.lowStock) : null,
    ),
    h(
      "label",
      { className: "wbi-detail-line" },
      h("span", { className: "wbi-label" }, t.location),
      h(
        DS.Select,
        {
          className: "wbi-input",
          value: state.locations.some(function (entry) {
            return entry.name === (row.location || "");
          })
            ? row.location || ""
            : "",
          onChange: function (event) {
            store.saveLocation(row, event.target.value);
          },
        },
        h("option", { value: "" }, t.noLocation),
        state.locations.map(function (entry) {
          return entry.name ? h("option", { key: entry.name, value: entry.name }, entry.name) : null;
        }),
      ),
    ),
    h(Header, { title: t.remark }),
    row.remark
      ? h("div", { className: "wbi-detail-remark" },
          h(BodyMode, { label: t.remark, mode: remarkState, onChange: remarkMode[1], t: bodyCopy[state.lang === "en" ? "en" : "zh"], Icon: ui.Icon }),
          h(Body, { text: row.remark, mode: remarkState }))
      : h("p", { className: "wbi-detail-text" }, t.noRemark),
    h(Header, { title: t.images }),
    row.imgList && row.imgList.length
      ? h(
          "div",
          { className: "wbi-detail-images" },
          row.imgList.map(function (url, index) {
            var safe = ui.safeImage(url);
            return safe
              ? h("img", { key: index, src: safe, alt: "", loading: "lazy" })
              : h("span", { key: index, className: "wbi-detail-broken" }, t.noImages);
          }),
        )
      : h("p", { className: "wbi-detail-text" }, t.noImages),
    h(
      "p",
      { className: "wbi-detail-time" },
      t.created + " " + (row.createTime || "—") + " · " + t.updated + " " + (row.updateTime || "—"),
    ),
    h(
      "div",
      { className: "wbi-detail-foot" },
      h(
        ui.Button,
        {
          icon: "pencil",
          onClick: function () {
            props.close();
            openEdit(store, row);
          },
        },
        t.edit,
      ),
      h(
        ui.Button,
        {
          icon: "trash",
          className: "wbi-danger",
          onClick: function () {
            props.close();
            store.askDelete(row);
          },
        },
        t.del,
      ),
    ),
  );
}

// —— 设置：底部面板。低库存阈值是全局口径，改完立即写配置。 ——
function SettingsScreen(props) {
  var store = props.store;
  var state = store.state;
  var t = state.t;
  var NF = require("../../../lib/number-field.cjs");
  return h(
    "div",
    { className: "wbi-panel-body wbi-settings" },
    h(
      "div",
      { className: "wbi-field" },
      h("span", { className: "wbi-label" }, t.threshold),
      h(NF.NumberField, {
        h: h,
        lang: state.lang,
        value: String(state.threshold),
        min: 0,
        max: 99,
        integer: true,
        hint: false,
        ariaLabel: t.threshold,
        onCommit: function (next) {
          store.setThreshold(next === null ? 0 : next);
        },
      }),
      h("span", { className: "wbi-hint" }, t.thresholdHint),
    ),
    h(Header, { title: t.sort }),
    h(
      "div",
      { className: "wbi-sort-list", role: "radiogroup", "aria-label": t.sort },
      SORTS.map(function (key) {
        var on = state.sort === key;
        return h(
          "button",
          {
            key: key,
            type: "button",
            role: "radio",
            "aria-checked": on ? "true" : "false",
            className: "wbi-sort-item",
            "data-on": on ? "1" : undefined,
            onClick: function () {
              store.setSort(key, state.order);
            },
          },
          SortText(t, key),
        );
      }),
    ),
    h(
      SB.Bar,
      { h: h, flow: "inline" },
      h(
        "div",
        { className: "wbi-editor-foot" },
        h(
          ui.Button,
          {
            kind: "wbi-primary",
            onClick: function () {
              props.close();
            },
          },
          t.done,
        ),
      ),
    ),
  );
}

/** 面板栈的两种入口：外壳传公共 store（panelStore），store 的 panelsApi 传内部 state（panels）。 */
function stackOf(store) {
  return store.panelStore || store.panels;
}

function openSearch(store) {
  stackOf(store).push({
    id: "wbi-search",
    kind: "full",
    title: store.state.t.searchTitle,
    dismissible: true,
    render: function (ctx) {
      return h(SearchScreen, { store: store, close: ctx.close });
    },
  });
}

function openFilter(store) {
  stackOf(store).push({
    id: "wbi-filter",
    kind: "bottom",
    height: "large",
    title: store.state.t.filterTitle,
    subtitle: store.state.total ? store.state.total + " " + store.state.t.count : undefined,
    render: function (ctx) {
      return h(FilterScreen, { store: store, close: ctx.close });
    },
  });
}

function openDetail(store, row) {
  if (!row) return;
  stackOf(store).push({
    id: "wbi-detail",
    kind: "bottom",
    height: "large",
    title: row.name || store.state.t.detailTitle,
    subtitle: row.location || undefined,
    dismissible: true,
    render: function (ctx) {
      return h(DetailScreen, { store: store, id: row.id, close: ctx.close });
    },
  });
}

function openCreate(store) {
  stackOf(store).push({
    id: "wbi-create",
    kind: "full",
    title: store.state.t.newTitle,
    dismissible: true,
    render: function (ctx) {
      return h(editor.Editor, { store: store, row: null, mode: "create", close: ctx.close });
    },
  });
}

function openEdit(store, row) {
  stackOf(store).push({
    id: "wbi-edit",
    kind: "full",
    title: store.state.t.editTitle,
    dismissible: true,
    render: function (ctx) {
      return h(editor.Editor, { store: store, row: row, mode: "edit", close: ctx.close });
    },
  });
}

function openAbout(store) {
  stackOf(store).push({
    id: "wbi-about",
    kind: "bottom",
    title: store.state.t.settings,
    dismissible: true,
    render: function (ctx) {
      return h(SettingsScreen, { store: store, close: ctx.close });
    },
  });
}

module.exports = {
  openSearch: openSearch,
  openFilter: openFilter,
  openDetail: openDetail,
  openCreate: openCreate,
  openEdit: openEdit,
  openAbout: openAbout,
  SORTS: SORTS,
  SortText: SortText,
  SearchScreen: SearchScreen,
  FilterScreen: FilterScreen,
  DetailScreen: DetailScreen,
  SettingsScreen: SettingsScreen,
};
