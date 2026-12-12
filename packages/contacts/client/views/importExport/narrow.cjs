"use strict";
/**
 * 导入导出窄档：一屏一步，先选方向，再填内容，做完给结果。
 *
 * 桌面双栏不搬进来；每一步只留一个主操作，返回用顶栏的「返回」。
 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var icons = require("../../ui/icons.cjs");
var statePanel = require("../../../../lib/state-panel.cjs");
var state = require("./state.cjs");

module.exports = function ImportNarrow(props) {
  var store = state.storeFor(props.api);
  var st = store.state;
  store.useStore(React);
  function back() { store.go("pick"); }
  var body;
  if (st.step === "pick") {
    body = h("div", { className: "wbct-body" },
      h("button", { type: "button", className: "wbct-choice", onClick: function () { store.go("import"); } },
        h(icons.Icon, { name: "upload", size: 20 }),
        h("span", { className: "wbct-choice-main" }, h("strong", null, "导入 vCard"), h("span", null, "把别处的通讯录粘贴进来")),
        h(icons.Icon, { name: "chevron-right", size: 16 })),
      h("button", { type: "button", className: "wbct-choice", onClick: function () { store.go("export"); store.exportAll(); } },
        h(icons.Icon, { name: "download", size: 20 }),
        h("span", { className: "wbct-choice-main" }, h("strong", null, "导出 vCard"), h("span", null, "生成可带走的备份文本")),
        h(icons.Icon, { name: "chevron-right", size: 16 })));
  } else if (st.step === "import") {
    body = h("form", {
      className: "wbct-body",
      onSubmit: function (e) { if (e && e.preventDefault) e.preventDefault(); store.importText(); },
    },
      h("p", { className: "wbct-muted" }, "粘贴 vCard 3.0 文本；每张卡片需有 FN 与至少一个 EMAIL/TEL/URL，最多 500 条。"),
      h("textarea", { className: "wbct-input wbct-code", rows: 12, value: st.text, "aria-label": "vCard 文本", placeholder: "BEGIN:VCARD...", onChange: function (e) { store.setText(e.target.value); } }),
      st.error ? h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "导入失败", description: st.error }) : null,
      h(C.Btn, { h: h, kind: "primary", type: "submit", disabled: st.busy }, st.busy ? "导入中…" : "开始导入"),
      h(C.Btn, { h: h, onClick: back }, "返回"));
  } else if (st.step === "export") {
    body = h("div", { className: "wbct-body" },
      h("p", null, st.msg || "正在生成…"),
      st.error ? h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "导出失败", description: st.error }) : null,
      st.out ? h("textarea", { className: "wbct-input wbct-code", rows: 12, value: st.out, readOnly: true, "aria-label": "导出的 vCard" }) : null,
      h(C.Btn, { h: h, onClick: back }, "返回"));
  } else {
    body = h("div", { className: "wbct-body" },
      h(statePanel.StatePanel, { h: h, kind: "empty", prefix: "wbct", title: "导入完成", description: st.msg }),
      h(C.Btn, { h: h, kind: "primary", onClick: back }, "再导一份"));
  }
  return h("div", { className: "wbct-shell wbct-narrow", "data-variant": "narrow" },
    h("div", { className: "wbct-bar" },
      st.step !== "pick" ? h("button", { type: "button", className: "wbct-ico", "aria-label": "返回", onClick: back }, h(icons.Icon, { name: "arrow-left", size: 18 })) : null,
      h("div", { className: "wbct-bartitle" }, "导入导出")),
    h("div", { className: "wbct-scroll" }, body));
};
