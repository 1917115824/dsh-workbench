// 统计页面板：口径说明进底面板（一个面板，不再往主平面塞第二排备注）。
var React = require("react");
var ui = require("../ui/ui.cjs");
var parts = require("./parts.cjs");

var h = ui.h;

function AboutScreen(props) {
  var state = props.store.state;
  var t = state.t;
  return h(
    "div",
    { className: "wbs-panel" },
    h("p", { className: "wbs-panel-text" }, t.aboutText),
    h(
      "div",
      { className: "wbs-panel-line" },
      h("span", { className: "wbi-label" }, t.thresholdNote),
      h("b", null, state.threshold ? String(state.threshold) : t.thresholdOff),
    ),
    h(
      "div",
      { className: "wbs-panel-line" },
      h("span", { className: "wbi-label" }, t.locations),
      h("b", null, parts.numText((state.data && state.data.locations || []).length, state.lang)),
    ),
  );
}

function openAbout(panels, store) {
  var t = store.state.t;
  panels.push({
    id: "wbs-about",
    kind: "bottom",
    title: t.aboutTitle,
    height: "large",
    render: function (api) {
      return h(AboutScreen, { store: store });
    },
  });
}

module.exports = { openAbout: openAbout, AboutScreen: AboutScreen };
