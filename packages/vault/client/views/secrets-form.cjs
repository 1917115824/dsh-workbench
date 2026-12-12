"use strict";
/**
 * 凭据页的新增/编辑表单弹层（分步：基本信息 → 明文与备注）。
 *
 * 从 views/secrets.cjs 抽出来单独一份，是为了把「表单字段与校验」和「列表怎么渲染」分开：
 * 列表在窄档是卡片、宽档是表格，表单两档完全一样，不该跟着列表一起变胖。
 */
var C = require("../ui/common.cjs");
var P = require("../ui/page.cjs");
var K = require("../ui/kinds.cjs");
var FormDialog = require("../ui/dialog.cjs").FormDialog;
var SecretField = require("../../../lib/secret-field.cjs");
var Switch = require("../../../lib/switch.cjs").Switch;

/**
 * @param ctx.h / ctx.React
 * @param ctx.formS / ctx.showSecretS / ctx.fillS / ctx.busyS / ctx.msgS  视图里的状态槽
 * @param ctx.save / ctx.closeForm  保存与关闭回调
 */
function renderSecretForm(ctx) {
  var h = ctx.h;
  var React = ctx.React;
  var formS = ctx.formS;
  var showSecretS = ctx.showSecretS;
  var fillS = ctx.fillS;
  var busyS = ctx.busyS;
  var msgS = ctx.msgS;
  var save = ctx.save;
  var closeForm = ctx.closeForm;
  return h(FormDialog, {
    h: h,
    React: React,
    title: formS[0].id ? "编辑凭据" : "新增凭据",
    titleId: "wbv-secret-form-title",
    icon: formS[0].id ? "pencil" : "plus",
    bodyClassName: "wbv-modal-body",
    steps: [
      {
        key: "basic", label: "基本信息", hint: "名称与类型",
        render: function (hh) {
          return hh("div", { className: "wbctl-form" },
            hh(C.Field, { h: hh, label: "名称" },
              hh(P.Input, {
                h: hh,
                value: formS[0].name,
                placeholder: "如 工作邮箱 / GitHub",
                onChange: function (e) { formS[1](Object.assign({}, formS[0], { name: e.target.value })); },
              })),
            hh(C.Field, { h: hh, label: "类型（可多选）", hint: "至少一个；同一条凭据可同时是账号与密码" },
              K.kindChecks(hh, formS[0].kinds, function (kind) {
                var next = K.toggleKind(formS[0].kinds, kind);
                // 勾上「文本」默认切成多行（整段文本多数是多行）；取消时收回，避免残留标记
                formS[1](Object.assign({}, formS[0], {
                  kinds: next,
                  multiline: next.indexOf("text") >= 0,
                }));
              })));
        },
        validate: function () {
          if (!formS[0].name.trim()) return "名称不能为空";
          return (formS[0].kinds || []).length ? "" : "类型至少要选一个";
        },
      },
      {
        key: "secret", label: "明文与备注", hint: "必填",
        render: function (hh) {
          return hh("div", { className: "wbctl-form" },
            (formS[0].kinds || []).indexOf("text") >= 0
              ? hh("div", { className: "full" },
                  hh(C.Field, { h: hh, label: "内容格式", hint: "多行会原样保存换行与空行，适合备用码、说明、路由信息" },
                    hh(Switch, {
                      h: hh,
                      checked: formS[0].multiline === true,
                      label: formS[0].multiline ? "多行" : "单行",
                      onChange: function () {
                        formS[1](Object.assign({}, formS[0], { multiline: formS[0].multiline !== true }));
                      },
                    })))
              : null,
            hh("div", { className: "full" },
              hh(C.Field, {
                h: hh,
                label: "明文",
                hint: formS[0].id
                  ? "已回填当前明文（默认遮蔽，点右侧眼睛查看）；保存后覆盖原值"
                  : "明文只在本机加密保存，不会进日志",
              },
                hh(SecretField, {
                  h: hh,
                  show: showSecretS[0],
                  value: formS[0].secret,
                  multiline: formS[0].multiline === true,
                  placeholder: formS[0].id
                    ? (fillS[0] ? "正在读取当前明文…" : "当前明文")
                    : (formS[0].multiline ? "整段文本，可换行" : "密码 / 手机号 / 证件号 / token"),
                  onChange: function (v) { formS[1](Object.assign({}, formS[0], { secret: v })); },
                  onToggle: function () { showSecretS[1](!showSecretS[0]); },
                }))),
            hh("div", { className: "full" },
              hh(C.Field, { h: hh, label: "备注", hint: "非敏感信息（用户名、URL、过期提醒）" },
                hh(P.Input, {
                  h: hh,
                  value: formS[0].note || "",
                  placeholder: "例如：用户名、URL、过期提醒",
                  onChange: function (e) { formS[1](Object.assign({}, formS[0], { note: e.target.value })); },
                }))));
        },
        validate: function () {
          if (fillS[0]) return "正在读取当前明文，请稍候";
          return formS[0].secret ? "" : "请填写明文";
        },
      },
    ],
    submitting: busyS[0] || fillS[0],
    error: msgS[0],
    onClose: busyS[0] ? null : closeForm,
    onSubmit: function () { save(false); },
    submitText: "保存",
    cancelText: "取消",
    nextText: "下一步",
    backText: "上一步",
  });
}

module.exports = { renderSecretForm: renderSecretForm };
