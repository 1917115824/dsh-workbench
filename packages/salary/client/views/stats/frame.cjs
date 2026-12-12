"use strict";
/**
 * 统计页外壳骨架：滚动容器、未归属提示与错误提示。
 *
 * 各档壳只负责选工具条与 KPI 列数，滚动与抽屉栈在这里统一挂载，换壳不丢抽屉。
 */
var panelHost = require("../../../../lib/panel-host.cjs");

function render(h, React, C, ctrl, opts) {
  var st = ctrl.state;
  var data = st.data.payload;
  var fresh = data && data.year === st.year && data.basis === st.basis;
  return h("div", { className: "wbsal-shell" + (opts.shellClass ? " " + opts.shellClass : "") },
    h(panelHost.PanelHost, { h: h, React: React, store: ctrl.panels },
      h("div", { className: "wbsal-page" },
        opts.toolbar,
        st.basis === "income" && fresh && data.unassignedRecords > 0
          ? h(C.Notice, { h: h, text: "全部年份共 " + data.unassignedRecords + " 笔工资未填写所属期，未计入所属月统计。" })
          : null,
        fresh ? opts.body : null,
        st.data.error ? h(C.Notice, { h: h, kind: "error", text: st.data.error }) : null)));
}

module.exports = { render: render };
