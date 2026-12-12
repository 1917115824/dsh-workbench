// 窄档壳（≤519px）：单任务流。手机竖屏与最小窗口只挂这一个壳。
//
// 壳只做三件事：取配置闸门、取状态、把状态交给本档版式。版式在 views/narrow/single.cjs，
// 屏栈/面板栈/长按菜单在 views/narrow/flow-kit.cjs，这里不读宽度、不量容器。
module.exports = function createNarrowShell(deps) {
  var kit = require("./shell-base.cjs")(deps);
  var Flow = require("../narrow/single.cjs")(deps);

  function NarrowBody(props) {
    var model = kit.stateFor(props, { compact: true });
    return kit.h(Flow, { model: model, lang: props.lang });
  }

  return kit.gate(NarrowBody);
};
