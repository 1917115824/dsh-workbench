"use strict";

/**
 * 账户窄档（≤519px）：账户卡 + 默认账户标记，连接参数折叠。
 *
 * 与宽档共用同一份取数/自检/删除逻辑（accounts.cjs 的 useAccounts），这里只换排布：
 * 顶栏一个「添加」，卡片竖排，测试结果留在卡片内，编辑表单整屏替换列表。
 */

var Accounts = require("../accounts.cjs");
var AccountCard = require("../../ui/account-card.cjs");

module.exports = function AccountsNarrow(props) {
  var a = Accounts.useAccounts(props);
  var h = a.h;
  var C = a.C;
  var lang = a.lang;
  return h(
    "div",
    { className: "wbml-shell wbml-shell-accounts-narrow", "data-wb-layout": "narrow" },
    h("div", { className: "wbmlc-screen wbmlc-accounts" },
      a.editing
        ? h("div", { className: "wbmlc-bar" }, [
            h("button", {
              key: "back",
              className: "wbmlc-icon",
              "aria-label": "返回账户列表",
              onClick: a.close,
            }, "‹"),
            h("strong", { className: "wbmlc-title", key: "t" }, a.editing.id ? "编辑账户" : "添加账户"),
          ])
        : h("div", { className: "wbmlc-bar" }, [
            h("strong", { className: "wbmlc-title", key: "t" }, "邮箱账户"),
            h("button", {
              key: "add",
              className: "wbmlc-textbtn",
              onClick: function () { a.setOpen({}); },
            }, "添加"),
          ]),
      h("div", { className: "wbmlc-body wbmlc-accounts-body" },
        a.msg ? h(C.Notice, { h: h, text: a.msg.text, kind: a.msg.kind }) : null,
        a.editing
          ? h(require("../../ui/account-form.cjs"), {
              h: h,
              React: a.React,
              api: a.api,
              C: C,
              lang: lang,
              SecretField: require("../../../../lib/secret-field.cjs"),
              providers: a.providers,
              account: a.editing.id ? a.editing : null,
              onCancel: a.close,
              onSaved: function () {
                a.close();
                a.refresh();
              },
            })
          : a.loading
            ? h(C.Empty, { h: h, text: "加载中…" })
            : a.items.length === 0
              ? h(C.Empty, { h: h, text: "还没有账户，点右上角「添加」。" })
              : h("div", { className: "wbml-accounts-list" },
                  a.items.map(function (account, index) {
                    return h(AccountCard, {
                      key: account.id,
                      h: h,
                      C: C,
                      React: a.React,
                      lang: lang,
                      compact: true,
                      isDefault: index === 0,
                      account: account,
                      accountSetName: a.setName[account.accountSetId] || "",
                      test: a.test[account.id] || null,
                      busy: a.busy === account.id,
                      onEdit: function () { a.setOpen(account); },
                      onTest: function () { a.testAccount(account); },
                      onDelete: function () { a.removeAccount(account); },
                    });
                  })),
      ),
    ),
  );
};
