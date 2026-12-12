// 平板档壳（760–899 与粗指针平板）：三栏。左目录、中列表、右详情，一次全看见。
//
// 合并了原来的 mid（760–899）与 org-compact（粗指针平板）：两档都放得下三栏，
// 唯一的差别是命中区与 hover，那属于密度令牌与 pointer:coarse 样式，不足以再撑一个壳。
module.exports = function createPadShell(deps) {
  var kit = require("./shell-base.cjs")(deps);
  var Flow = require("../narrow/three-pane.cjs")(deps);

  function PadBody(props) {
    var model = kit.stateFor(props, { compact: true });
    return kit.h(Flow, { model: model, lang: props.lang });
  }

  return kit.gate(PadBody);
};
