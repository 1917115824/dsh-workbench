// 窄中档壳（520–759px）：双层列表。分组卡 + 行内摘要，详情仍整屏压栈。
//
// 与 ≤519 的真差异：不用第二栏（每栏不到 260 宽，标题必折行），而是把宽度花在
// 「一行多说一句」与「每个分组就地新建」上。版式在 views/narrow/two-tier.cjs。
module.exports = function createCompactShell(deps) {
  var kit = require("./shell-base.cjs")(deps);
  var Flow = require("../narrow/two-tier.cjs")(deps);

  function CompactBody(props) {
    var model = kit.stateFor(props, { compact: true });
    return kit.h(Flow, { model: model, lang: props.lang });
  }

  return kit.gate(CompactBody);
};
