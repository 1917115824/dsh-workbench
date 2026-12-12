// 短屏壳（maxHeight≤560）：横屏手机、矮窗口。结构与单任务流一致，只在头区与行高上压缩，
// 额外把分段铺进自适应列网格（列数由 CSS auto-fill 决定，壳里不读宽度）。
module.exports = function createShortShell(deps) {
  var kit = require("./shell-base.cjs")(deps);
  var Flow = require("../narrow/short.cjs")(deps);

  function ShortBody(props) {
    var model = kit.stateFor(props, { compact: true });
    return kit.h(Flow, { model: model, lang: props.lang });
  }

  return kit.gate(ShortBody);
};
