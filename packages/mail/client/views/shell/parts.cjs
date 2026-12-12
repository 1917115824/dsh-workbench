"use strict";

/**
 * 消息页各形态壳共用的部件：列表头、行、分页、详情、左栏、抽屉、窄档顶栏。
 *
 * 这里只放与尺寸段无关的实现——壳按自己的结构挑选与组合，档与档之间的差异体现在壳自己的
 * 类名规则里，而不是在本文件里再写一遍 `if (宽度)`。状态与动作全部来自 messages-session.cjs。
 */

var C = require("../../ui/common.cjs");
var Attachments = require("../../ui/attachments.cjs");
var ReplyTools = require("../../ui/reply-tools.cjs");
var MailHtml = require("../../ui/mail-html.cjs");
var iconLabel = require("../../../../lib/icon-label.cjs");
var SW = require("../../../../lib/switch.cjs");
var messageRows = require("../message-rows.cjs");
var detailPane = require("../detail-pane.cjs");
var detailTools = require("../detail-tools.cjs");
var Reader = require("../reader-context.cjs");
var Rail = require("../mail-rail.cjs");
var Conv = require("./conversation.cjs");
var QM = require("../../../../lib/quick-menu.cjs");
var Session = require("./session.cjs");
// 抽屉与整屏面板都挂在共享面板栈上（后进先出、遮罩、焦点归还、滚动锁）。
var PS = require("../../../../lib/panel-host.cjs");
var prefsApi = require("../prefs.cjs");
var ML = require("../../ui/icons.cjs");
var GLYPHS = ML.ICONS;

var Folder = GLYPHS["folder"];
var InboxIcon = GLYPHS["inbox"];
var Refresh = GLYPHS["refresh-cw"];
var Download = GLYPHS["download"];
var Search = GLYPHS["search"];
var Mail = GLYPHS["mail"];
var MailOpen = GLYPHS["mail-open"];
var Move = GLYPHS["folder-input"];
var Trash = GLYPHS["trash-2"];

function button(m, text, click, disabled, kind, Icon) {
  return m.h(C.Btn, { h: m.h, onClick: click, disabled: disabled, kind: kind }, Icon ? iconLabel(m.h, Icon, text) : text);
}

function notices(m) {
  var h = m.h;
  return [
    h(C.Notice, { h: h, key: "e1", kind: "error", text: m.errors }),
    h(C.Notice, { h: h, key: "e2", kind: m.notice && m.notice.kind, text: m.notice && m.notice.text }),
  ];
}

function attachScroll(m) {
  // 回调 ref：列表滚动容器就是恢复位置时要写 scrollTop 的那个节点。
  return function (node) {
    m.st.listBody = node;
  };
}

function headIcon(m) {
  return m.server ? Search : m.folder && m.folder !== "INBOX" ? Folder : m.folder || m.unified ? InboxIcon : Mail;
}

function headTitle(m) {
  return m.server ? "服务器搜索 · " + m.folder : m.folder || (m.unified ? "统一收件箱" : "全部邮件");
}

function countText(m) {
  if (m.result.error || m.result.loading) return null;
  var unread = m.items.filter(Session.isUnread).length;
  var truncated = m.server && m.server.data && m.server.data.truncated ? " · 仅显示最近 50 封" : "";
  return (m.server ? "显示 " : "本页 ") + m.items.length + " 封 · " + unread + " 未读" + truncated;
}

/**
 * 列表头。`tools` 决定右侧是否挂批量工具与刷新：宽档与中档有自己的工具区，
 * 紧凑档与窄档把它们收进「⋯」抽屉，不在这里再出现一份。
 */
function paneHead(m, opts) {
  var h = m.h;
  opts = opts || {};
  return h(
    "div",
    { className: "wbml-pane-head" },
    h(
      "div",
      { className: "wbml-pane-title" },
      h("strong", null, iconLabel(h, headIcon(m), headTitle(m))),
      h("span", { className: "wbml-muted" }, countText(m)),
    ),
    opts.tools
      ? h(
          "div",
          { className: "wbml-pane-tools" },
          !m.current ? m.bulk.tools : null,
          button(m, "刷新本地列表", function () {
            m.actions.reset();
          }, undefined, undefined, Refresh),
        )
      : null,
  );
}

function emptyText(m) {
  if (m.server) return "服务器没有匹配的邮件";
  if (!m.accounts.length) return "还没有账户";
  return m.q || m.unseen ? "未找到符合条件的本地邮件" : "没有本地邮件";
}

/** 列表内容：加载中 / 错误 / 空态 / 行。行结构由 rowLayout 交给 message-rows 决定。 */
function listRows(m, opts) {
  var h = m.h;
  var result = m.result;
  if (result.loading) return h("div", { className: "wbml-state" }, "加载中…");
  if (result.error) return h(C.Notice, { h: h, kind: "error", text: result.error });
  if (opts.rowLayout === "conv" || opts.rowLayout === "conv-compact") {
    return h("div", {
      className: "wbml-conv-scroll",
      ref: attachScroll(m),
      onScroll: m.actions.rememberScroll,
    },
      !m.items.length ? h(C.Empty, { h: h, text: emptyText(m) }) : null,
      h(Conv.ConversationList, { m: m, h: h, React: m.React, preview: opts.rowLayout === "conv-compact" }),
    );
  }
  return h(
    m.React.Fragment,
    null,
    !m.items.length ? h(C.Empty, { h: h, text: emptyText(m) }) : null,
    h(
      "div",
      {
        className: "wbml-list" + (opts.rowLayout === "wide" ? " wbml-rows-wide" : ""),
        ref: attachScroll(m),
        onScroll: m.actions.rememberScroll,
      },
      messageRows(h, m.items, {
        current: m.current,
        wrapRow: m.bulk.wrapRow,
        showSource: !m.accountId,
        lang: m.lang,
        narrow: opts.rowLayout === "slim",
        attachmentUpdates: m.attachmentUpdates,
        open: m.actions.open,
        sender: Session.sender,
        senderDetail: Session.senderDetail,
        isUnread: Session.isUnread,
      }),
    ),
  );
}

function paging(m) {
  if (m.server) return null;
  var h = m.h;
  var data = m.result.data || {};
  return h(
    "div",
    { className: "wbml-paging" },
    button(m, "上一页", function () {
      m.actions.changePage(m.tokens.slice(0, -1));
    }, !m.tokens.length),
    h("span", null, "第 " + m.page + " 页"),
    button(m, "下一页", function () {
      m.actions.changePage(m.tokens.concat(data.nextCursor));
    }, !data.hasMore),
  );
}

/**
 * 列表栏：宽档/中档的中间列，也是紧凑/窄档列表屏的主体。
 * head 取 "full"（带工具）、"count"（只有标题与计数）或 "none"（计数进顶栏）。
 */
function listSection(m, opts) {
  var h = m.h;
  opts = opts || {};
  var head = opts.head === "none" ? null : paneHead(m, { tools: opts.head === "full" });
  return h(
    "section",
    { className: "wbml-pane wbml-listpane", ref: opts.paneRef, tabIndex: -1 },
    head,
    opts.toolbar && !m.current ? m.bulk.toolbar : null,
    h(
      "div",
      { className: "wbml-state-box" },
      listRows(m, opts),
      opts.paging ? paging(m) : null,
    ),
  );
}

/** 正文：HTML 优先按原信渲染，纯文本走 <pre>；下载中/失败各有自己的提示。 */
function bodyNode(m) {
  var h = m.h;
  var current = m.current;
  var state = m.bodyState;
  var data = m.bodyData;
  var picked = prefsApi.readBody(m.prefs, data, current);
  var html = picked.html;
  var files = picked.files;
  var hasText = picked.hasText;
  if (state.loading && !html && !hasText) return h("div", { className: "wbml-state" }, "正文下载中…");
  if (state.error && !html && !hasText) {
    return h(
      "div",
      { className: "wbml-body-fail" },
      "正文下载失败：" + state.error,
      // 失败多半是服务器声明的分段尺寸与真实字节不一致，重新同步会整段重抓并重新解析结构。
      button(m, "重新同步", function () {
        m.actions.loadBody(current, true, m.st.selected);
      }),
    );
  }
  return h(
    "div",
    { className: "wbml-body-wrap" },
    html
      ? h(MailHtml, {
          h: h,
          React: m.React,
          api: m.api,
          html: html,
          attachments: data.attachments || current.attachments || [],
          title: current.subject,
          mailId: current.id,
          remoteDefault: m.prefs["images.remote"] !== false,
          mailTheme: m.prefs["display.mailTheme"],
        })
      : h("pre", { className: "wbml-body" }, data.body || current.body || "此邮件无文字正文"),
    h(Attachments, {
      h: h,
      React: m.React,
      api: m.api,
      localOnly: current.uid <= 0 || !current.uidValidity,
      items: files,
    }),
    data.truncated || current.bodyTruncated ? h("p", { className: "wbml-body-note" }, "正文较长，已截断显示。") : null,
    current.uid > 0
      ? button(m, "重新下载正文", function () {
          m.actions.loadBody(current, true, ++m.st.selected);
        })
      : null,
  );
}

/** 详情面板：阅读导航 + 动作条 + 正文 + 回复/转发。compact 时交给屏自己管返回与翻页。 */
function detailNode(m, opts) {
  var h = m.h;
  var current = m.current;
  if (!current) return null;
  opts = opts || {};
  var compact = !!opts.compact;
  return detailPane(
    h,
    {
      current: current,
      compact: compact,
      // 中档的详情顶替列表列，阅读栏里「展开阅读」没有可展开的第三栏，壳显式关掉它。
      expandable: opts.expandable !== false,
      accountLabel: Reader.accountLabel(m.accounts, current),
      time: C.fmtTime(current.dateAt, m.lang),
      back: m.actions.back,
      expanded: m.expanded,
      toggle: m.actions.toggleExpanded,
      previous: m.previous && !m.busy ? function () { m.actions.open(m.previous, true); } : null,
      next: m.next && !m.busy ? function () { m.actions.open(m.next, true); } : null,
    },
    current.uid > 0
      ? detailTools({
          h: h,
          button: function (text, click, disabled, kind, Icon) { return button(m, text, click, disabled, kind, Icon); },
          current: current,
          unread: Session.isUnread(current),
          busy: m.busy,
          target: m.target,
          setTarget: function (v) { m.actions.set("target", v); },
          folders: m.folders,
          mutate: m.actions.mutate,
          selected: m.st.selected,
          lang: m.lang,
          senderDetail: Session.senderDetail,
          Slot: m.Slot,
          Mail: Mail,
          MailOpen: MailOpen,
          Move: Move,
          Trash: Trash,
        })
      : null,
    h(
      "div",
      { className: "wbml-detail-content", key: current.id },
      bodyNode(m),
      h(
        ReplyTools,
        Object.assign({}, m.props, {
          key: current.id,
          // 面板栈只给屏式壳：点「回复」把写信当成一层整屏面板推上去，返回时回到原文。
          panels: compact ? m.panels : null,
          message: current,
          body: m.bodyData.body || current.body || "",
          bodyReady: !!m.bodyState.data,
          originalAttachments: m.bodyData.attachments || current.attachments || [],
        }),
      ),
    ),
  );
}

/** 左栏：账户/范围/文件夹/同步/搜索/未读。宽档放在布局里，其余档整块推进抽屉。 */
function railNode(m, extra) {
  var h = m.h;
  extra = extra || {};
  var pairs = m.pairs;
  return Rail({
    h: h,
    C: C,
    ML: ML,
    iconLabel: iconLabel,
    SW: SW,
    button: function (text, click, disabled, kind, Icon) { return button(m, text, click, disabled, kind, Icon); },
    accountId: pairs.accountId,
    accs: m.accounts,
    canSync: m.canSync,
    unified: pairs.unified,
    reset: m.actions.reset,
    folders: m.folders,
    folder: pairs.folder,
    changeFolder: function (v) { m.actions.set("folder", v); },
    names: m.names,
    busy: pairs.busy,
    sync: m.actions.sync,
    canRemote: m.canRemote,
    remote: pairs.remote,
    localOnly: m.localOnly,
    search: pairs.search,
    q: pairs.q,
    unseen: pairs.unseen,
    clearServer: m.actions.clearServer,
    close: m.actions.close,
    searchServer: m.actions.searchServer,
    // 共享左栏里 server 也是成对形状（[值, setter]）：读 server[0] 决定要不要给「返回本地列表」。
    server: [m.server, null],
    Folder: Folder,
    Search: Search,
    Download: Download,
    onApplied: extra.onApplied,
    focusSearch: !!extra.focusSearch,
  });
}

// 抽屉入口：文件夹/未读/账号/排序/服务器搜索全在左栏这一份实现里，
// 屏式壳把它整块推进面板栈，顶栏只留一个入口和两个图标。
function openFolders(m, focusSearch) {
  m.panels.push({
    id: "mail-folders",
    kind: "bottom",
    title: "文件夹与筛选",
    render: function (ctx) {
      return m.h("div", { className: "wbmlc-sheet" }, railNode(m, {
        onApplied: function () { if (ctx && ctx.close) ctx.close(); },
        focusSearch: focusSearch,
      }));
    },
  });
}

function menuSheet(m) {
  var h = m.h;
  var bulk = m.bulk;
  var rows = [];
  if (bulk.toolbar) rows.push(h("div", { className: "wbmlc-menu-block", key: "bulk" }, bulk.toolbar));
  if (bulk.selecting) {
    // 批量工具条里已经带了「退出选择」，这里只补批量动作，不重复确认条。
    if (bulk.tools) rows.push(h("div", { className: "wbmlc-menu-list", key: "tools" }, bulk.tools));
  } else {
    rows.push(h("div", { className: "wbmlc-menu-list", key: "more" }, [
      h(C.Btn, {
        key: "pick",
        h: h,
        onClick: function () {
          m.panels.pop("mail-menu");
          bulk.toggleSelect();
        },
      }, iconLabel(h, GLYPHS["square-check"], "选择邮件")),
      h(C.Btn, {
        key: "refresh",
        h: h,
        onClick: function () {
          m.panels.pop("mail-menu");
          m.actions.reset();
        },
      }, iconLabel(h, Refresh, "刷新本地列表")),
    ]));
  }
  return h("div", { className: "wbmlc-sheet wbmlc-menu" }, rows);
}

// 「⋯」抽屉：普通态放选择/刷新这类低频入口，选择态放批量动作与确认/失败报告。
function openMenu(m) {
  m.panels.push({
    id: "mail-menu",
    kind: "bottom",
    title: m.bulk.selecting ? "批量操作" : "更多",
    render: function () {
      return menuSheet(m);
    },
  });
}

/**
 * 屏式壳的顶栏：永远一行，左侧一个入口（当前文件夹），右侧一个搜索图标和一个「⋯」。
 * 筛选与批量动作一律进抽屉，主平面不靠缩小字号硬挤。选择模式同样一行。
 */
function bar(m, opts) {
  var h = m.h;
  opts = opts || {};
  if (m.bulk.selecting) {
    return h("div", { className: "wbmlc-bar is-selecting" }, [
      h("button", {
        key: "exit",
        className: "wbmlc-icon",
        "aria-label": "退出选择",
        onClick: m.bulk.toggleSelect,
      }, "×"),
      h("strong", { className: "wbmlc-title", key: "count" },
        "已选 " + m.bulk.count + " 封" + (m.bulk.offPage ? "（" + m.bulk.offPage + " 封在其他页）" : "")),
      h("button", {
        key: "more",
        className: "wbmlc-icon",
        "aria-label": "批量操作",
        onClick: function () { openMenu(m); },
      }, "⋯"),
    ]);
  }
  var label = m.server ? "服务器搜索" : m.folder || (m.unified ? "统一收件箱" : "全部邮件");
  if (opts.count && !m.result.loading && !m.result.error) label += " · " + m.items.length + " 封";
  return h("div", { className: "wbmlc-bar" }, [
    h("button", {
      key: "folders",
      className: "wbmlc-folder",
      title: "文件夹与筛选",
      "aria-label": "文件夹与筛选",
      onClick: function () { openFolders(m, false); },
    }, iconLabel(h, m.folder && m.folder !== "INBOX" ? Folder : InboxIcon, label, { short: true })),
    h("button", {
      key: "search",
      className: "wbmlc-icon",
      "aria-label": "搜索邮件",
      title: "搜索邮件",
      onClick: function () { openFolders(m, true); },
    }, h(Search, { size: 18, "aria-hidden": true })),
    h("button", {
      key: "more",
      className: "wbmlc-icon",
      "aria-label": "更多操作",
      title: "更多",
      onClick: function () { openMenu(m); },
    }, "⋯"),
  ]);
}

/** 列表屏：顶栏 + 内容 + 屏底动作条（只有分页，批量确认进了「⋯」抽屉）。 */
function listScreen(m, opts) {
  var h = m.h;
  opts = opts || {};
  var pager = paging(m);
  return h("div", { className: "wbmlc-screen", key: "list", "data-wb-layout": opts.layout }, [
    notices(m),
    bar(m, { count: opts.countInBar }),
    h("div", {
      className: "wbmlc-body",
      key: "body",
      ref: function (node) {
        m.st.listBody = node;
        m.st.pane = node;
      },
      onScroll: m.actions.rememberScroll,
    }, listSection(m, { head: opts.head, rowLayout: opts.rowLayout })),
    pager ? h("div", { className: "wbmlc-foot", key: "foot" }, pager) : null,
  ]);
}

/** 详情屏：返回 + 标题 + 正文 + 屏底翻页；阅读导航整条不渲染（返回与翻页已各就各位）。 */
function detailScreen(m, opts) {
  var h = m.h;
  opts = opts || {};
  var current = m.current;
  if (!current) return null;
  var prev = m.previous && !m.busy ? function () { m.actions.open(m.previous, true); } : null;
  var next = m.next && !m.busy ? function () { m.actions.open(m.next, true); } : null;
  return h("div", { className: "wbmlc-screen is-detail", key: "detail", "data-wb-layout": opts.layout }, [
    h("div", { className: "wbmlc-bar", key: "bar" }, [
      opts.back === false ? null : h("button", {
        key: "back",
        className: "wbmlc-icon",
        "aria-label": "返回列表",
        onClick: m.actions.back,
      }, h(GLYPHS["arrow-left"], { size: 18, "aria-hidden": true })),
      h("strong", { className: "wbmlc-title", key: "t" }, current.subject || "无主题"),
    ]),
    h("div", { className: "wbmlc-body", key: "body" }, h("div", { className: "wbml-state-box" }, detailNode(m, { compact: true }))),
    prev || next
      ? h("div", { className: "wbmlc-foot", key: "foot" }, [
          button(m, "上一封", prev),
          button(m, "下一封", next),
        ])
      : null,
  ]);
}

/** 选择态的顶栏：退出、已选、全选、归档、删除；常驻 chip 不再占第二行。 */
function narrowBar(m) {
  var h = m.h;
  if (m.bulk.selecting) {
    return h("div", { className: "wbmlc-bar is-selecting" }, [
      h("button", {
        key: "exit",
        className: "wbmlc-icon",
        "aria-label": "退出选择",
        onClick: m.bulk.toggleSelect,
      }, "×"),
      h("strong", { className: "wbmlc-title", key: "count" }, "已选 " + m.bulk.count + " 封"),
      h("div", { className: "wbmlc-bulk-actions", key: "acts" }, [
        h("button", { key: "all", className: "wbmlc-textbtn", onClick: m.bulk.togglePage }, "全选"),
        h("button", {
          key: "archive",
          className: "wbmlc-textbtn",
          disabled: !m.bulk.archiveBox,
          title: m.bulk.archiveBox ? "移到 " + m.bulk.archiveBox : "没有可识别的归档文件夹",
          onClick: m.bulk.archiveSelected,
        }, "归档"),
        h("button", { key: "trash", className: "wbmlc-textbtn is-danger", onClick: m.bulk.trashSelected }, "删除"),
      ]),
    ]);
  }
  var label = m.server ? "服务器搜索" : m.folder || (m.unified ? "统一收件箱" : "全部邮件");
  return h("div", { className: "wbmlc-bar" }, [
    h("button", {
      key: "folders",
      className: "wbmlc-folder",
      title: "文件夹与筛选",
      "aria-label": "文件夹与筛选",
      onClick: function () { openFolders(m, false); },
    }, iconLabel(h, m.folder && m.folder !== "INBOX" ? Folder : InboxIcon, label, { short: true })),
    h("button", {
      key: "search",
      className: "wbmlc-icon",
      "aria-label": "搜索邮件",
      title: "搜索邮件",
      onClick: function () { openFolders(m, true); },
    }, h(Search, { size: 18, "aria-hidden": true })),
    h("button", {
      key: "more",
      className: "wbmlc-icon",
      "aria-label": "更多操作",
      title: "更多",
      onClick: function () { openMenu(m); },
    }, "⋯"),
  ]);
}

/** 详情页的「⋯」：移动/已读/星标/归档；不重复底栏的回复与转发。 */
function detailMenuItems(m) {
  var current = m.current;
  var h = m.h;
  var items = [];
  items.push({
    key: "read",
    label: Session.isUnread(current) ? "标为已读" : "标为未读",
    icon: function () { return h(GLYPHS.mail, { size: 16 }); },
    onSelect: function () { m.actions.markRead(current, Session.isUnread(current)); },
  });
  items.push({
    key: "star",
    label: Conv.flaggedOf(current) ? "取消星标" : "星标",
    icon: function () { return h(GLYPHS.star, { size: 16 }); },
    onSelect: function () { m.actions.star(current, !Conv.flaggedOf(current)); },
  });
  if (m.archiveBox) {
    items.push({
      key: "archive",
      label: "归档",
      icon: function () { return h(GLYPHS["folder-input"], { size: 16 }); },
      onSelect: function () { m.actions.archive(current); },
    });
  }
  items.push({
    key: "move",
    label: "移动到文件夹…",
    icon: function () { return h(GLYPHS.folder, { size: 16 }); },
    onSelect: function () { openFolders(m, false); },
  });
  return items;
}

/** 详情正文：只有阅读内容，不再塞第二套回复按钮（底栏负责主操作）。 */
function detailBody(m) {
  var h = m.h;
  var current = m.current;
  if (!current) return null;
  return detailPane(
    h,
    {
      current: current,
      compact: true,
      expandable: false,
      accountLabel: Reader.accountLabel(m.accounts, current),
      time: C.fmtTime(current.dateAt, m.lang),
      back: m.actions.back,
      expanded: m.expanded,
      toggle: m.actions.toggleExpanded,
      previous: null,
      next: null,
    },
    null,
    h("div", { className: "wbml-detail-content", key: current.id }, bodyNode(m)),
  );
}

/** 详情屏：顶栏返回 / 发件人 / 主操作（星标）/「⋯」，底栏回复与转发固定可达。 */
function DetailScreen(props) {
  var m = props.m;
  var opts = props.opts || {};
  var h = m.h;
  var React = m.React;
  var menuState = React.useState(null);
  var menu = menuState[0], setMenu = menuState[1];
  var current = m.current;
  if (!current) return null;
  var layout = opts.layout || "narrow";
  var closeMenu = function () { setMenu(null); };
  return h("div", { className: "wbmlc-screen is-detail wbmlc-detail-" + layout, "data-wb-layout": layout }, [
    h("div", { className: "wbmlc-bar", key: "bar" }, [
      h("button", {
        key: "back",
        className: "wbmlc-icon",
        "aria-label": "返回列表",
        onClick: m.actions.back,
      }, h(GLYPHS["arrow-left"], { size: 18, "aria-hidden": true })),
      h("strong", { className: "wbmlc-title wbmlc-detail-sender", key: "t" }, Session.sender(current)),
      h("button", {
        key: "star",
        className: "wbmlc-icon" + (Conv.flaggedOf(current) ? " is-on" : ""),
        "aria-label": Conv.flaggedOf(current) ? "取消星标" : "星标",
        "aria-pressed": Conv.flaggedOf(current) ? "true" : "false",
        onClick: function () { m.actions.star(current, !Conv.flaggedOf(current)); },
      }, GLYPHS.star ? h(GLYPHS.star, { size: 18 }) : "★"),
      h("button", {
        key: "more",
        className: "wbmlc-icon",
        "aria-label": "更多操作",
        onClick: function (event) {
          var r = event.currentTarget.getBoundingClientRect();
          setMenu({ x: r.right - 8, y: r.bottom + 8 });
        },
      }, "⋯"),
    ]),
    h("div", { className: "wbmlc-detail-scroll", key: "body" },
      h("div", { className: "wbml-state-box" }, detailBody(m))),
    h("div", { className: "wbmlc-detail-actions", key: "foot" }, [
      h("button", { key: "reply", className: "wbmlc-reply", onClick: function () { openCompose(m, "reply"); } }, "回复"),
      h("button", { key: "forward", className: "wbmlc-reply is-quiet", onClick: function () { openCompose(m, "forward"); } }, "转发"),
    ]),
    menu
      ? h(QM.QuickMenu, {
        h: h,
        React: React,
        x: menu.x,
        y: menu.y,
        width: 190,
        label: "邮件操作",
        items: detailMenuItems(m).map(function (item) {
          return Object.assign({}, item, {
            onSelect: function () { closeMenu(); item.onSelect(); },
          });
        }),
        onClose: closeMenu,
      })
      : null,
  ]);
}

function detailScreen(m, opts) {
  return m.h(DetailScreen, { m: m, opts: opts || {} });
}

/** 把写信做成整屏面板：正文占满、发送固定在底栏；返回后回到原文。 */
function openCompose(m, mode) {
  var CM = require("../../ui/compose-model.cjs");
  var d = CM.initial(mode, m.current, m.bodyData, m.accounts);
  var store = ReplyTools.createFooterStore();
  var id = "mail-compose-" + mode;
  m.panels.push({
    id: id,
    kind: "full",
    title: CM.labels[mode] || "写信",
    render: function () {
      return m.h("div", { className: "wbmlc-compose-screen" },
        ReplyTools.Editor({
          h: m.h,
          React: m.React,
          api: m.api,
          draftKey: d.key,
          key: d.key,
          initial: d,
          accounts: m.accounts,
          footerStore: store,
          hideActions: true,
          onSent: function () {
            m.panels.pop(id);
            m.st.notice = { kind: "ok", text: "已发送" };
            m.actions.refreshList();
          },
        }));
    },
    footer: function () {
      return ReplyTools.ComposeFooter({ h: m.h, React: m.React, store: store });
    },
  });
}

/** 屏式壳统一外观：整棵树挂在面板栈里，抽屉与整屏面板都在这一层。 */
function screenShell(m, screen) {
  return m.h(PS.PanelHost, { h: m.h, React: m.React, store: m.panels }, screen);
}

module.exports = {
  screenShell: screenShell,
  button: button,
  notices: notices,
  paneHead: paneHead,
  listRows: listRows,
  listSection: listSection,
  paging: paging,
  bodyNode: bodyNode,
  detailNode: detailNode,
  detailBody: detailBody,
  railNode: railNode,
  openFolders: openFolders,
  openMenu: openMenu,
  menuSheet: menuSheet,
  bar: bar,
  narrowBar: narrowBar,
  openCompose: openCompose,
  detailMenuItems: detailMenuItems,
  listScreen: listScreen,
  detailScreen: detailScreen,
};
