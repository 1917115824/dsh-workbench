"use strict";
// 编辑区的字段组：四档共用一份，只是摆放与暴露程度不同（宽档常显、窄档收进「更多样式」）。
//
// 每个字段都写到同一份草稿（`onPatch(field, value)`），预览区读同一份草稿，
// 所以「改字号 / 改颜色 / 关背景 → 预览跟着变」不需要任何同步代码。

var common = require("../../../lib/client-common.cjs")("wbdm");
var NF = require("../../../lib/number-field.cjs");
var SW = require("../../../lib/switch.cjs");
var DS = require("../../../lib/dropdown-select.cjs");
var storeMod = require("./store.cjs");

function Field(props) {
  return common.Field({ h: props.h, label: props.label, hint: props.hint, children: props.children });
}

/** 颜色：5 个色点，选中态用 aria-pressed（触控命中区由 CSS 的 padding 补到 40px）。 */
function ToneChips(props) {
  var h = props.h;
  var t = props.t || {};
  var value = props.value || "normal";
  return h("div", { className: "wbdm-tones", role: "group", "aria-label": t.tone || "颜色" },
    storeMod.TONES.map(function (tone) {
      var label = (t.tones && t.tones[tone]) || tone;
      return h("button", {
        key: tone,
        type: "button",
        className: "wbdm-tone-chip" + (tone === value ? " on" : ""),
        "data-tone": tone,
        "aria-pressed": tone === value ? "true" : "false",
        "aria-label": label,
        title: label,
        onClick: function () { props.onSelect(tone); },
      }, [
        h("span", { key: "dot", className: "wbdm-dot " + tone, "aria-hidden": "true" }),
        props.labels === false ? null : h("span", { key: "text", className: "wbdm-tone-text" }, label),
      ]);
    }));
}

function NumberInput(props) {
  var h = props.h;
  return h(NF.NumberField, {
    h: props.h,
    lang: props.lang,
    value: props.value === "" ? null : props.value,
    min: props.min,
    max: props.max,
    integer: props.integer !== false,
    step: props.step,
    hint: false,
    unit: props.unit,
    placeholder: props.t.followGlobal,
    ariaLabel: props.label,
    className: props.className,
    onCommit: function (next) { props.onPatch(props.field, next === null || next === undefined ? "" : String(next)); },
  });
}

function SelectInput(props) {
  var h = props.h;
  return h(DS.Select, {
    h: props.h,
    value: props.value,
    options: props.options,
    placeholder: props.t.followGlobal,
    className: props.className,
    onChange: function (event) {
      var raw = event && event.target ? event.target.value : event;
      props.onPatch(props.field, raw === undefined || raw === null ? "" : String(raw));
    },
  });
}

/** 样式条：高频三件事（颜色 / 字号 / 背景）就地，其余进「更多样式」。 */
function StyleStrip(props) {
  var h = props.h;
  var t = props.t || {};
  var draft = props.draft || {};
  return h("div", { className: "wbdm-strip" }, [
    h(ToneChips, { key: "tone", h: h, t: t, value: draft.tone, labels: props.toneLabels, onSelect: function (tone) { props.onPatch("tone", tone); } }),
    h("div", { key: "num", className: "wbdm-strip-num" }, [
      h("span", { key: "l", className: "wbdm-strip-label" }, t.fontSize || "字号"),
      h(NumberInput, {
        key: "f", h: h, t: t, lang: props.lang, field: "fontSize", value: draft.fontSize,
        min: storeMod.LIMITS.fontSize.min, max: storeMod.LIMITS.fontSize.max, unit: t.unitPx,
        label: t.fontSize, onPatch: props.onPatch, className: "wbdm-num-sm",
      }),
    ]),
    props.speed
      ? h("div", { key: "speed", className: "wbdm-strip-num" }, [
        h("span", { key: "l", className: "wbdm-strip-label" }, t.speed || "速度"),
        h(NumberInput, {
          key: "s", h: h, t: t, lang: props.lang, field: "speed", value: draft.speed,
          min: storeMod.LIMITS.speed.min, max: storeMod.LIMITS.speed.max, unit: t.unitSpeed,
          label: t.speed, onPatch: props.onPatch, className: "wbdm-num-sm",
        }),
      ])
      : null,
    h("div", { key: "card", className: "wbdm-strip-card" }, [
      h("span", { key: "l", className: "wbdm-strip-label" }, draft.card === false ? (t.cardOff || "纯文字") : (t.cardOn || "卡片")),
      h(SW.Switch, {
        key: "s",
        h: h,
        checked: draft.card !== false,
        ariaLabel: t.card || "背景",
        onChange: function (next) { props.onPatch("card", next); },
      }),
    ]),
    props.onMore
      ? h("button", { key: "more", type: "button", className: "wbdm-btn ghost wbdm-strip-more", onClick: props.onMore }, t.moreStyle || "更多样式")
      : null,
  ]);
}

/** 其余 7 个字段：宽/中档常显，窄档放进「更多样式」底面板。 */
function MoreFields(props) {
  var h = props.h;
  var t = props.t || {};
  var draft = props.draft || {};
  return h("div", { className: "wbdm-fields" + (props.columns === 2 ? " is-two" : "") }, [
    h(Field, { key: "speed", h: h, label: t.speed || "速度" },
      h(NumberInput, {
        h: h, t: t, lang: props.lang, field: "speed", value: draft.speed,
        min: storeMod.LIMITS.speed.min, max: storeMod.LIMITS.speed.max, unit: t.unitSpeed,
        label: t.speed, onPatch: props.onPatch,
      })),
    h(Field, { key: "opacity", h: h, label: t.opacity || "不透明度" },
      h(NumberInput, {
        h: h, t: t, lang: props.lang, field: "opacity", value: draft.opacity,
        min: storeMod.LIMITS.opacity.min, max: storeMod.LIMITS.opacity.max, step: 0.05, integer: false,
        label: t.opacity, onPatch: props.onPatch,
      })),
    h(Field, { key: "weight", h: h, label: t.weight || "字重" },
      h(SelectInput, {
        h: h, t: t, field: "fontWeight", value: draft.fontWeight, onPatch: props.onPatch,
        options: [{ value: "", label: t.followGlobal }].concat(storeMod.WEIGHTS.map(function (w) {
          return { value: String(w), label: (t.weights && t.weights[w]) || String(w) };
        })),
      })),
    h(Field, { key: "family", h: h, label: t.family || "字体" },
      h(SelectInput, {
        h: h, t: t, field: "fontFamily", value: draft.fontFamily, onPatch: props.onPatch,
        options: storeMod.FAMILIES.map(function (key) {
          return { value: key, label: (t.families && t.families[key]) || key || t.followGlobal };
        }),
      })),
    h(Field, { key: "band", h: h, label: t.band || "泳道区域", hint: t.bandHint },
      h(SelectInput, {
        h: h, t: t, field: "band", value: draft.band, onPatch: props.onPatch,
        options: storeMod.BANDS.map(function (key) {
          return { value: key, label: (t.bands && t.bands[key]) || key || t.followGlobal };
        }),
      })),
    h(Field, { key: "prefix", h: h, label: t.prefix || "前缀", hint: t.prefixHint },
      h("input", {
        className: "wbdm-input",
        type: "text",
        maxLength: 8,
        value: draft.prefix || "",
        placeholder: t.prefixHint,
        onChange: function (event) { props.onPatch("prefix", event.target.value); },
      })),
    h(Field, { key: "chance", h: h, label: t.chance || "出现权重", hint: t.chanceHint },
      h(NumberInput, {
        h: h, t: t, lang: props.lang, field: "chance", value: draft.chance,
        min: storeMod.LIMITS.chance.min, max: storeMod.LIMITS.chance.max,
        label: t.chance, onPatch: props.onPatch,
      })),
  ]);
}

/** 内容输入：宽/中档放在右侧编辑栏；窄档的文本入口是屏底发送条，这里只在宽档出现。 */
function ContentField(props) {
  var h = props.h;
  var t = props.t || {};
  var draft = props.draft || {};
  var len = String(draft.body || "").length;
  return h(Field, { h: h, label: t.sectionContent || "内容", hint: t.charLimit },
    h("div", { className: "wbdm-content" }, [
      h("textarea", {
        key: "ta",
        className: "wbdm-textarea",
        value: draft.body || "",
        maxLength: storeMod.MAX_BODY,
        rows: props.rows || 2,
        placeholder: t.addPlaceholder,
        "aria-label": t.sectionContent || "内容",
        onChange: function (event) { props.onPatch("body", event.target.value); },
      }),
      h("span", { key: "n", className: "wbdm-counter" }, len + "/" + storeMod.MAX_BODY),
    ]));
}

module.exports = {
  Field: Field,
  ToneChips: ToneChips,
  NumberInput: NumberInput,
  SelectInput: SelectInput,
  StyleStrip: StyleStrip,
  MoreFields: MoreFields,
  ContentField: ContentField,
};
