"use strict";
/** 设置页窄档：统计数字先摆成三张卡，说明分块读，不做桌面两栏。 */
var React = require("react");
var h = React.createElement;
var statePanel = require("../../../../lib/state-panel.cjs");
var state = require("./state.cjs");

module.exports = function ConfigNarrow(props) {
  var store = state.storeFor(props.api);
  var st = store.state;
  store.useStore(React);
  var data = st.data || {};
  var body;
  if (st.loading) body = h(statePanel.StatePanel, { h: h, kind: "skeleton", prefix: "wbct", label: "加载中" });
  else if (st.error) body = h(statePanel.StatePanel, { h: h, kind: "error", prefix: "wbct", title: "加载失败", description: st.error, onRetry: store.load });
  else {
    body = h("div", { className: "wbct-body" },
      h("div", { className: "wbct-kpis" },
        kpi("联系人", data.contacts || 0),
        kpi("分组", data.groups || 0),
        kpi("字段", data.fields || 0)),
      h("section", { className: "wbct-section" },
        h("h3", null, "数据"),
        h("p", null, "联系人只在本机保存，不参与云同步；备份包含联系人与分组。")),
      h("section", { className: "wbct-section" },
        h("h3", null, "导入导出"),
        h("p", null, "vCard 3.0；导入按 FN 与 EMAIL/TEL/URL 识别，空姓名或空联系方式会跳过。"),
        h("p", { className: "wbct-muted" }, "CardDAV 同步不在本插件；由连接器驱动另行处理。")));
  }
  return h("div", { className: "wbct-shell wbct-narrow", "data-variant": "narrow" },
    h("div", { className: "wbct-bar" }, h("div", { className: "wbct-bartitle" }, "设置")),
    h("div", { className: "wbct-scroll" }, body));
};

function kpi(label, value) {
  return h("div", { className: "wbct-kpi", key: label },
    h("strong", null, String(value)),
    h("span", null, label));
}
