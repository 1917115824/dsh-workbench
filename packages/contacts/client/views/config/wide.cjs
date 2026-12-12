"use strict";
/** 设置页宽档：统计横向一排，说明并排两栏。 */
var React = require("react");
var h = React.createElement;
var C = require("../../ui/common.cjs");
var statePanel = require("../../../../lib/state-panel.cjs");
var state = require("./state.cjs");

module.exports = function ConfigWide(props) {
  var store = state.storeFor(props.api);
  var st = store.state;
  store.useStore(React);
  var data = st.data || {};
  return h("div", { className: "wbct-shell wbct-wide-shell", "data-variant": "wide" },
    h("div", { className: "wbct-bar" }, h("div", { className: "wbct-bartitle" }, "设置")),
    h("div", { className: "wbct-body" },
      st.loading ? h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: "加载中" }) : null,
      st.error ? h(C.Notice, { h: h, kind: "error", text: st.error }) : null,
      h("div", { className: "wbct-kpis" },
        h("div", { className: "wbct-kpi" }, h("strong", null, String(data.contacts || 0)), h("span", null, "联系人")),
        h("div", { className: "wbct-kpi" }, h("strong", null, String(data.groups || 0)), h("span", null, "分组")),
        h("div", { className: "wbct-kpi" }, h("strong", null, String(data.fields || 0)), h("span", null, "字段"))),
      h("div", { className: "wbct-wide-two" },
        h("section", { className: "wbct-section" },
          h("h3", null, "数据"),
          h("p", null, "联系人只在本机保存，不参与云同步；备份包含联系人与分组。")),
        h("section", { className: "wbct-section" },
          h("h3", null, "导入导出"),
          h("p", null, "vCard 3.0；导入按 FN 与 EMAIL/TEL/URL 识别，空姓名或空联系方式会跳过。"),
          h("p", { className: "wbct-muted" }, "CardDAV 同步不在本插件；由连接器驱动另行处理。")))));
};
