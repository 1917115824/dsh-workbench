"use strict";
var DS = require("../../../lib/dropdown-select.cjs");
/**
 * 邮件左栏（账户 / 范围 / 文件夹 / 同步 / 搜索 / 未读）。
 *
 * 宽档把它放在左栏，窄档把它整块放进底部 sheet——只留一份，避免两套筛选器慢慢走形。
 * `c` 是调用方传进来的上下文：React 元素工厂、共享控件与本次渲染用到的状态与动作。
 */
module.exports = function MailRail(c) {
  var h = c.h;
  var C = c.C;
  var ML = c.ML;
  var iconLabel = c.iconLabel;
  var SW = c.SW;
  var button = c.button;
  var accountId = c.accountId;
  var accs = c.accs;
  var canSync = c.canSync;
  var unified = c.unified;
  var reset = c.reset;
  var folders = c.folders;
  var folder = c.folder;
  var changeFolder = c.changeFolder;
  var names = c.names;
  var busy = c.busy;
  var sync = c.sync;
  var canRemote = c.canRemote;
  var remote = c.remote;
  var localOnly = c.localOnly;
  var search = c.search;
  var q = c.q;
  var unseen = c.unseen;
  var clearServer = c.clearServer;
  var close = c.close;
  var searchServer = c.searchServer;
  var server = c.server;
  var Folder = c.Folder;
  var Download = c.Download;
  var Search = c.Search;
  // 窄档抽屉上下文：onApplied 表示「筛选已生效，请把抽屉收起」，focusSearch 让搜索入口
  // 点开抽屉时焦点直接落在输入框（顶栏不再常驻输入框）。宽档两者都不传，行为不变。
  var onApplied = c.onApplied;
  var focusSearch = !!c.focusSearch;
  function applied() {
    if (onApplied) onApplied();
  }
  function pickFolder(value) {
    changeFolder(value);
    applied();
  }

  return h(
  "aside",
  { className: "wbml-rail" },
  h(
    "div",
    { className: "wbml-rail-card" },
    h(
      C.Field,
      { h: h, label: "收件账户" },
      h(
        DS.Select,
        {
          className: "wbml-input",
          value: accountId[0],
          onChange: function (e) {
            accountId[1](e.target.value);
            applied();
          },
        },
        h("option", { value: "" }, "全部账户"),
        accs.map(function (a) {
          return h("option", { key: a.id, value: a.id }, a.name);
        }),
      ),
    ),
    !canSync && h(C.Field, { h: h, label: "邮件范围" }, h(DS.Select, {
      className: "wbml-input", value: unified[0] ? "inbox" : "all",
      onChange: function (e) { unified[1](e.target.value === "inbox"); reset(); applied(); },
    }, h("option", { value: "inbox" }, "统一收件箱"), h("option", { value: "all" }, "全部邮件"))),
    canSync && h(require("./folder-shortcuts.cjs"), {
      h, folders, accountId: accountId[0], selected: folder[0], onChange: pickFolder,
    }),
    canSync && h(
      C.Field,
      { h: h, label: iconLabel(h, Folder, "文件夹") },
      h(
        DS.Select,
        {
          className: "wbml-input",
          value: folder[0],
          disabled: !canSync,
          onChange: function (e) {
            pickFolder(e.target.value);
          },
        },
        !canSync ? h("option", { value: "" }, "全部文件夹") : null,
        names.map(function (n) {
          return h("option", { key: n, value: n }, n);
        }),
      ),
    ),
    h(
      "div",
      { className: "wbml-body-tools" },
      button(
        "更新文件夹",
        function () {
          sync(false, true);
        },
        !canSync || busy[0],
        undefined,
        Folder,
      ),
      button(
        "同步最新邮件",
        function () {
          sync(false, false);
        },
        !canRemote || busy[0],
        "primary",
        Download,
      ),
    ),
    canRemote && remote[0]
      ? button(
          remote[0].nextBeforeUid ? "从服务器加载更早邮件" : "已到服务器最早邮件",
          function () {
            sync(true, false);
          },
          !remote[0].nextBeforeUid || busy[0],
        )
      : null,
    localOnly
      ? h("small", { className: "wbml-muted" }, "此文件夹仅保留本地副本")
      : !canSync
        ? h("small", { className: "wbml-muted" }, "选择具体账户后可同步")
        : null,
    h(
      "form",
      {
        className: "wbml-search",
        onSubmit: function (e) {
          e.preventDefault();
          q[1](search[0].trim());
          reset();
          applied();
        },
      },
      h(
        C.Field,
        { h: h, label: "搜索本地副本", hint: "仅匹配已下载信头的主题和发件地址" },
        h("input", {
          className: "wbml-input",
          type: "search",
          "data-autofocus": focusSearch ? "" : undefined,
          value: search[0],
          onChange: function (e) {
            clearServer();
            close();
            search[1](e.target.value);
          },
        }),
      ),
      h(C.Btn, { h: h, type: "submit" }, iconLabel(h, Search, "搜索", { short: true })),
      h(C.Btn, { h: h, title: "在服务器搜索", "aria-label": "在服务器搜索", disabled: !canRemote || !folder[0] || !search[0].trim() || !!server[0]?.loading, onClick: searchServer }, ML.label("server", "在服务器搜索")),
      server[0] && h(C.Btn, { h: h, title: "返回本地列表", "aria-label": "返回本地列表", onClick: function () { clearServer(); close(); } }, ML.label("arrow-left", "返回", { short: true })),
    ),
    h(SW.Switch, {
      h: h,
      checked: unseen[0],
      label: "未读",
      onChange: function (next) {
        unseen[1](next);
        reset();
        applied();
      },
    }),
  ),
);
};
