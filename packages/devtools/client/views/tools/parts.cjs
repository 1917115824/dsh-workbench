"use strict";
/**
 * 清单与工具页的共用零件：顶栏、工具清单、执行状态条、工具页骨架、执行底条、rail。
 * 零件本身不含宽度判断——单列还是两列、有没有返回按钮、工具页用页面还是面板承载，
 * 全部由各档壳自己决定后当参数传进来。
 */
var React = require("react");
var h = React.createElement;
var CL = require("../../../../lib/card-list.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");
var SP = require("../../../../lib/state-panel.cjs");
var QM = require("../../../../lib/quick-menu.cjs");
var ui = require("../../ui/icons.cjs");
var C = require("../../ui/common.cjs");
var session = require("../../ui/session.cjs");
var tools = require("./index.cjs");

var Icon = ui.Icon;

/** 图标按钮：返回、更多这类只有一个图标 + aria-label 的入口。 */
function IconBtn(props) {
  return h(
    C.Btn,
    {
      h: h,
      kind: "ghost",
      title: props.label,
      "aria-label": props.label,
      onClick: props.onClick,
    },
    h(Icon, { name: props.icon, size: 16 }),
  );
}

/** 页面骨架根：tier 只做标注，方便测试与验收截图确认落在哪一档。 */
function Root(props) {
  return h(
    "div",
    {
      className: "wbdt-root wbdt-page wb-fill" + (props.className ? " " + props.className : ""),
      "data-wb-tier": props.tier,
      "data-wb-layout": props.layout,
    },
    props.children,
  );
}

/**
 * 顶栏：清单页是「标题 + 搜索 + 更多」，工具页是「返回 + 工具名 + 更多」。
 * 两行以内，不做 sticky（页面本身不滚，内容区自己滚）。
 */
function Topbar(props) {
  var back = props.onBack
    ? h(IconBtn, { icon: "chevron-left", label: props.T.back, onClick: props.onBack })
    : null;
  var title = h(
    "div",
    { className: "wbdt-top-titles" },
    h("div", { className: "wbdt-top-title" }, props.title),
    props.sub ? h("div", { className: "wbdt-top-sub" }, props.sub) : null,
  );
  return h("header", { className: "wbdt-top" }, [back, title, h("div", { className: "wbdt-top-grow" })].concat(props.actions || []));
}

/** 工具清单：分组 + 每项一行（图标、名称、一句用途、状态点），点整行进工具页。 */
function ToolList(props) {
  var m = props.m;
  var density = props.density || "D2";
  var groups = m.groups.map(function (group) {
    return { key: group.key, title: group.title, count: group.count, items: group.items };
  });
  return h(CL.CardList, {
    h: h,
    React: React,
    density: density,
    groups: groups,
    className: "wbdt-list" + (props.cols === 2 ? " is-two" : ""),
    countLabel: m.T.listTitle,
    keyOf: function (unit) {
      return unit.id;
    },
    onItemClick: function (unit) {
      session.select(unit.id);
    },
    empty: m.T.noMatch,
    renderItem: function (unit) {
      return h(CL.Card, {
        h: h,
        density: density,
        dot: unit.id === m.toolId ? "accent" : "muted",
        className: "wbdt-tcard" + (unit.id === m.toolId ? " is-on" : ""),
        title: h(
          "span",
          { className: "wbdt-tcard-title" },
          h(Icon, { name: unit.icon, size: 15 }),
          h("span", { className: "wbdt-tcard-name" }, m.T[unit.titleKey] || unit.id),
        ),
        body: h("span", { className: "wbdt-tcard-desc" }, m.T[unit.descKey] || ""),
      });
    },
  });
}

/** 清单页：标题 + 搜索 + 分组清单。 */
function ListScreen(props) {
  var m = props.m;
  var search = h("input", {
    type: "search",
    className: "wbdt-list-search",
    value: m.query,
    placeholder: m.T.search,
    "aria-label": m.T.search,
    onChange: function (event) {
      m.setQuery(event.target.value);
    },
  });
  return h(
    "section",
    { className: "wbdt-screen wbdt-screen-list" },
    h(Topbar, {
      T: m.T,
      title: m.T.listTitle,
      sub: m.total ? m.T.listCount.replace("%s", String(m.total)) : m.T.listSub,
    }),
    h("div", { className: "wbdt-list-scroll" }, search, h(ToolList, { m: m, cols: props.cols, density: props.density })),
  );
}

/**
 * 执行状态条：执行中用骨架、失败用错误态，都用共享 state-panel 表达，
 * 单元自己的行内提示在窄档里收起（单元收到 bar 时不再重复画一份）。
 */
function StatusStrip(props) {
  var m = props.m;
  var st = m.status;
  if (!st) return null;
  var failed = st.state === "error";
  return h(
    "div",
    { className: "wbdt-status" },
    h(SP.StatePanel, {
      h: h,
      React: React,
      prefix: "wbdt",
      lang: m.lang,
      kind: failed ? "error" : "skeleton",
      label: failed ? m.T.runFail : m.T.running,
      title: failed ? st.title || m.T.runFail : m.T.running,
      description: failed ? st.description || "" : "",
      onRetry: failed && m.canRun ? m.run : undefined,
      retryLabel: m.T.retry,
    }),
  );
}

/** 工具页主体：把选中的单元挂进工具页，单元自己管内部滚动。 */
function UnitHost(props) {
  var m = props.m;
  var Unit = props.unit ? props.unit.component : m.tool.component;
  return h(
    "div",
    { className: "wbdt-tool-holder" },
    h(Unit, {
      h: h,
      React: React,
      lang: m.lang,
      active: true,
      stacked: props.stacked !== false,
      bar: !!props.bar,
      toolId: props.toolId || m.toolId,
      onStatus: function (status) {
        session.setStatus(m.toolId, status);
      },
    }),
  );
}

/** 执行条：只为「按一下才算」的工具出现，按钮调单元注册上来的执行入口。
 * placement="top" 时贴顶（紧凑档，平板竖屏离底边远），默认贴底（最窄档，手机上拇指够得到）。 */
function RunBar(props) {
  var m = props.m;
  if (!m.canRun) return null;
  if (props.placement === "top") {
    return h(
      "div",
      { className: "wbdt-runbar-top" },
      h("div", { className: "wbdt-runbar-hint" }, m.T.run),
      h(
        C.Btn,
        {
          h: h,
          kind: "primary",
          onClick: m.run,
        },
        m.runLabel,
      ),
    );
  }
  return h(SB.StickyBar, {
    h: h,
    React: React,
    actions: [
      {
        key: "run",
        label: m.runLabel,
        primary: true,
        onClick: m.run,
      },
    ],
  });
}

/**
 * 工具页：顶栏（返回 / 工具名 / 更多）+ 状态条 + 单元 + 执行底条。
 * 「更多」里只有两个入口：回到清单、关于这些工具；不塞清空之类的破坏性动作，
 * 因为单元自己的工具栏已经管着输入与结果。
 */
function ToolScreen(props) {
  var m = props.m;
  var menuPair = React.useState(null);
  var aboutPair = React.useState(false);
  var scrollRef = React.useRef ? React.useRef(null) : { current: null };
  var scrollKey = "scroll." + m.toolId;

  function openMenu(event) {
    var node = event && event.currentTarget;
    var rect = node && node.getBoundingClientRect ? node.getBoundingClientRect() : null;
    menuPair[1](rect ? { x: rect.right, y: rect.bottom } : { x: 16, y: 56 });
  }

  var items = [];
  if (props.onBack) {
    items.push({
      key: "list",
      label: m.T.backToList,
      onSelect: function () {
        menuPair[1](null);
        props.onBack();
      },
    });
  }
  items.push({
    key: "about",
    label: m.T.about,
    onSelect: function () {
      menuPair[1](null);
      aboutPair[1](true);
    },
  });

  var actions = props.actions || [
    h(IconBtn, { icon: "more-horizontal", label: m.T.more, onClick: openMenu }),
  ];

  return h(
    "section",
    { className: "wbdt-screen wbdt-screen-tool" },
    h(Topbar, {
      T: m.T,
      title: m.T[m.tool.titleKey] || m.tool.id,
      sub: props.showSub === false ? "" : m.T[m.tool.descKey] || "",
      onBack: props.onBack,
      actions: actions,
    }),
    aboutPair[0]
      ? h(
        "div",
        { className: "wbdt-about" },
        h("div", { className: "wbdt-about-text" }, m.T.aboutText),
        h(
          C.Btn,
          {
            h: h,
            kind: "ghost",
            onClick: function () {
              aboutPair[1](false);
            },
          },
          m.T.back,
        ),
      )
      : null,
    h(StatusStrip, { m: m }),
    h(
      "div",
      {
        className: "wbdt-tool-scroll",
        ref: function (node) {
          scrollRef.current = node;
          if (node) node.scrollTop = session.read(scrollKey, 0);
        },
        onScroll: function (event) {
          session.write(scrollKey, event.target.scrollTop);
        },
      },
      h(UnitHost, { m: m, stacked: props.stacked, bar: props.bar }),
    ),
    props.bar ? h(RunBar, { m: m, placement: props.barPlacement }) : null,
    menuPair[0]
      ? h(QM.QuickMenu, {
        h: h,
        React: React,
        x: menuPair[0].x,
        y: menuPair[0].y,
        items: items,
        onClose: function () {
          menuPair[1](null);
        },
      })
      : null,
  );
}

/** 双栏壳的左侧工具 rail：分组 + 图标 + 名称 + 一句用途。 */
function Rail(props) {
  var m = props.m;
  var list = m.groups.length
    ? m.groups.map(function (group) {
      return h(
        "div",
        { className: "wbdt-rail-group-wrap", key: group.key },
        h("div", { className: "wbdt-rail-group" }, group.title),
        group.items.map(function (unit) {
          return h(
            "button",
            {
              key: unit.id,
              type: "button",
              className: "wbdt-rail-item" + (unit.id === m.toolId ? " is-on" : ""),
              "aria-current": unit.id === m.toolId ? "true" : undefined,
              onClick: function () {
                session.select(unit.id);
              },
            },
            h("span", { className: "wbdt-rail-glyph" }, h(Icon, { name: unit.icon, size: 15 })),
            h(
              "span",
              { className: "wbdt-rail-body" },
              h("span", { className: "wbdt-rail-name" }, m.T[unit.titleKey] || unit.id),
              h("span", { className: "wbdt-rail-desc" }, m.T[unit.descKey] || ""),
            ),
          );
        }),
      );
    })
    : [h("div", { className: "wbdt-rail-empty", key: "empty" }, m.T.noMatch)];

  return h(
    "aside",
    { className: "wbdt-rail" },
    h(
      "div",
      { className: "wbdt-rail-head" },
      h("h2", { className: "wbdt-rail-title" }, m.T.addonTitle),
      h("p", { className: "wbdt-rail-sub" }, m.T.addonSub),
    ),
    h(
      "div",
      { className: "wbdt-rail-search" },
      h("input", {
        type: "search",
        value: m.query,
        placeholder: m.T.search,
        "aria-label": m.T.search,
        onChange: function (event) {
          m.setQuery(event.target.value);
        },
      }),
    ),
    h("div", { className: "wbdt-rail-list" }, list),
  );
}

/** 双栏壳的主区：标题 + 常驻过的单元（隐藏的不卸载，保住输入与结果）。 */
function MainArea(props) {
  var m = props.m;
  var ids = Object.keys(m.visited || {});
  if (ids.indexOf(m.toolId) < 0) ids = ids.concat([m.toolId]);
  var panels = ids.map(function (id) {
    var unit = tools.unitById(id);
    if (!unit) return null;
    return h(
      "div",
      {
        key: id,
        className: "wbdt-unit",
        hidden: id !== m.toolId,
        "aria-label": m.T[unit.titleKey] || id,
      },
      h(UnitHost, { m: m, unit: unit, toolId: id, stacked: props.stacked, bar: false }),
    );
  });
  return h(
    "main",
    { className: "wbdt-main" },
    h(
      "header",
      { className: "wbdt-main-head" },
      h("h1", { className: "wbdt-main-title" }, m.T[m.tool.titleKey] || m.tool.id),
      h("span", { className: "wbdt-main-desc" }, m.T[m.tool.descKey] || ""),
    ),
    h(StatusStrip, { m: m }),
    h("div", { className: "wbdt-units" }, panels),
  );
}

module.exports = {
  Icon: Icon,
  IconBtn: IconBtn,
  Root: Root,
  Topbar: Topbar,
  ToolList: ToolList,
  ListScreen: ListScreen,
  StatusStrip: StatusStrip,
  UnitHost: UnitHost,
  RunBar: RunBar,
  ToolScreen: ToolScreen,
  MainArea: MainArea,
  QM: QM,
  Rail: Rail,
  CL: CL,
  SB: SB,
  SP: SP,
};
