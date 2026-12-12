"use strict";
/**
 * 窄屏新增 / 编辑凭据的分步整屏表单（类型 → 字段 → 归属分组）。
 *
 * 为什么不用弹窗：≤519 时对话框一压键盘就没地方了，第二三步的字段会被键盘盖住；
 * 整屏表单是「一屏一件事」的自然延伸——顶栏退出、中间滚动、底部固定保存条。
 * 草稿（form）与当前步（step）都在壳之上：转屏、换档、点生成密码回填都不会丢。
 *
 * 键盘不遮输入靠结构而不是靠探高：外壳是 100% 高的 flex 列，正文 `flex:1;overflow:auto`，
 * 保存条在文档流底部。软键盘弹出时可视区变矮，正文被压缩、聚焦字段自动滚进可见区，
 * 条子始终贴着可视底边——不用 `window.innerHeight` 之类的宽度/高度自量。
 */
var C = require("../../ui/common.cjs");
var N = require("../../ui/notice.cjs");
var P = require("../../ui/page.cjs");
var K = require("../../ui/kinds.cjs");
var GLYPHS = require("../../ui/icons.cjs").ICONS;
var iconLabel = require("../../../../lib/icon-label.cjs");
var SecretField = require("../../../../lib/secret-field.cjs");
var Stepper = require("../../../../lib/stepper.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");
var Switch = require("../../../../lib/switch.cjs");
var Generate = require("./generate.cjs");

var STEPS = [
  { key: "kind", label: "类型", hint: "先用类型决定后两步填什么" },
  { key: "fields", label: "字段", hint: "名称与明文必填" },
  { key: "owner", label: "归属分组", hint: "可以跳过", optional: true },
];

function toggleKind(M, f, kind) {
  var kinds = (f.kinds || []).slice();
  var i = kinds.indexOf(kind);
  if (i >= 0) kinds.splice(i, 1);
  else kinds.push(kind);
  // 多行标记只对「文本」生效：取消文本类型时一并清掉，免得其它类型被误标成多行。
  M.patchForm({ kinds: kinds, multiline: kinds.indexOf("text") >= 0 ? f.multiline : false });
}

function stepKind(M, f) {
  var h = M.h;
  return h("div", { className: "wbv-step" },
    h("h3", { className: "wbv-section-title" }, "这条凭据是什么"),
    h("p", { className: "wbv-hint" }, "可多选：站点账号通常是「账号 + 密码」；API key 与 token 只选对应类型。"),
    K.kindChecks(h, f.kinds, function (kind) { toggleKind(M, f, kind); }));
}

function stepFields(M, f) {
  var h = M.h;
  var texts = (f.kinds || []).indexOf("text") >= 0;
  return h("div", { className: "wbv-step" },
    h(C.Field, { h: h, label: "名称", hint: "1–100 字，同名会提示冲突" },
      h(P.Input, {
        h: h,
        value: f.name,
        placeholder: "例如：家庭 NAS / 公司 VPN",
        onChange: function (e) { M.patchForm({ name: e.target.value }); },
      })),
    texts ? h(C.Field, { h: h, label: "内容格式", hint: "多行会原样保存换行与空行" },
      h(Switch, {
        h: h,
        checked: f.multiline === true,
        label: f.multiline ? "多行" : "单行",
        onChange: function () { M.patchForm({ multiline: f.multiline !== true }); },
      })) : null,
    h(C.Field, {
      h: h,
      label: "明文",
      hint: f.id
        ? "已回填当前明文（默认遮蔽，点眼睛查看）；保存后覆盖原值"
        : "只在本机加密保存，不会进日志，也不会被审计记录",
    },
      h(SecretField, {
        h: h,
        show: M.snap.showSecret,
        value: f.secret,
        multiline: f.multiline === true,
        placeholder: f.id
          ? (M.snap.filling ? "正在读取当前明文…" : "当前明文")
          : (f.multiline ? "整段文本，可换行" : "密码 / 手机号 / 证件号 / token"),
        onChange: function (v) { M.patchForm({ secret: v }); },
        onToggle: function () { M.showSecretS[1](!M.snap.showSecret); },
      })),
    h("div", { className: "wbv-step-actions" },
      h(C.Btn, {
        h: h,
        onClick: function () {
          Generate.openSheet(M, function (text) { M.patchForm({ secret: text }); });
        },
      }, iconLabel(h, GLYPHS["wand-sparkles"], "生成密码", { short: true }))),
    h(C.Field, { h: h, label: "备注", hint: "非敏感信息（用户名、URL、过期提醒）" },
      h(P.Input, {
        h: h,
        value: f.note || "",
        placeholder: "例如：用户名、URL、过期提醒",
        onChange: function (e) { M.patchForm({ note: e.target.value }); },
      })));
}

/** 归属分组：直接选一个集合或一个分组（分组会落到它的默认集合），也可以都不选。 */
function stepOwner(M, f) {
  var h = M.h;
  if (f.id) {
    return h("div", { className: "wbv-step" },
      h("h3", { className: "wbv-section-title" }, "归属分组"),
      h(N.Notice, { h: h, kind: "info", text: "编辑已有凭据不改归属：想换集合，请到「凭据集」页调整，避免这里误把已挂的集合换掉。" }));
  }
  var sets = M.snap.sets || [];
  function choice(id, label, count, value) {
    return h("label", { key: id || "none", className: "wbv-choice-row" },
      h("input", {
        type: "radio",
        name: "wbv-owner",
        checked: value === id,
        onChange: function () { M.patchForm({ setId: id, groupId: "" }); },
      }),
      h("span", { className: "wbv-choice-text" }, label),
      count === null ? null : h("span", { className: "wbv-chip" }, String(count)));
  }
  return h("div", { className: "wbv-step" },
    h("h3", { className: "wbv-section-title" }, "放到哪个凭据集"),
    h("p", { className: "wbv-hint" }, "跳过也行：之后可以在「凭据集」页把它挂上去。"),
    sets.length ? h("div", { className: "wbv-choice-list" },
      choice("", "先不归属", null, f.setId)) : null,
    sets.length ? sets.map(function (s) {
      return choice(s.id, s.name, Number(s.secretCount || 0), f.setId);
    }) : h(P.EmptyState, {
      h: h,
      icon: GLYPHS.folder,
      title: "还没有凭据集",
      hint: "先保存，之后在「凭据集」页新建一个集合再挂进来。",
    }));
}

function validate(M, step) {
  var f = M.snap.form;
  if (step === 0) return (f.kinds || []).length ? "" : "至少要选一个类型";
  if (step === 1) {
    if (!f.name.trim()) return "名称不能为空";
    if (M.snap.filling) return "正在读取当前明文，请稍候";
    return f.secret ? "" : "请填写明文";
  }
  return "";
}

function renderFormScreen(M) {
  var h = M.h;
  var f = M.snap.form;
  var step = Math.max(0, Math.min(STEPS.length - 1, M.snap.step || 0));
  var last = step === STEPS.length - 1;
  var err = validate(M, step);
  function next() {
    if (err) { M.msgS[1](err); return; }
    if (last) { M.save(false); return; }
    M.setStep(step + 1);
  }
  return h("div", { className: "wbv wbv-form-screen" },
    h("div", { className: "wbv-screen-head" },
      h(C.Btn, { h: h, kind: "ghost", onClick: function () { M.closeForm(); } }, "取消"),
      h("span", { className: "wbv-screen-title" }, f.id ? "编辑凭据" : "新增凭据")),
    h("div", { className: "wbv-form-steps" },
      h(Stepper.Steps, {
        h: h,
        steps: STEPS,
        current: step,
        maxVisited: step,
        onJump: function (i) { M.setStep(i); },
        disabled: M.snap.busy,
        invalid: err ? { [step]: true } : null,
      })),
    h("div", Object.assign({ className: "wbv-form-body" }, M.scroll),
      step === 0 ? stepKind(M, f) : step === 1 ? stepFields(M, f) : stepOwner(M, f),
      M.snap.msg ? h(N.Notice, { h: h, kind: "error", text: M.snap.msg }) : null,
      h("div", { style: SB.spacerStyle(8) })),
    h(SB.StickyBar, {
      h: h,
      flow: "inline",
      tone: "accent",
      label: "表单操作",
      note: err || (last ? "保存后回到列表" : ""),
    },
    h(C.Btn, {
      h: h,
      onClick: function () { if (step > 0) M.setStep(step - 1); else M.closeForm(); },
    }, step > 0 ? "上一步" : "取消"),
    h(C.Btn, {
      h: h,
      kind: "primary",
      disabled: M.snap.busy || M.snap.filling,
      "data-autofocus": "",
      onClick: next,
    }, M.snap.busy ? "保存中…" : last ? "保存" : "下一步")));
}

module.exports = { renderFormScreen: renderFormScreen, STEPS: STEPS, validate: validate };
