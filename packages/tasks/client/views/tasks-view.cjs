// 宽档（桌面）外壳：不声明宽档变体，宿主回落到 views[].component 就挂这里。
//
// 桌面端保持改造前的结构：左侧筛选常驻，右侧列表 + 分页一次看全。这里只剩
// 「取配置 → 调同一份状态 → 交宽档布局」三步，不再按变体 id 分叉挑壳。
module.exports = function createTasksView(deps) {
  var kit = require("./shells/shell-base.cjs")(deps);
  var WideLayout = require("./layouts/tasks-wide-layout.cjs")(deps);

  function WideBody(props) {
    var model = kit.stateFor(props, { compact: false });
    return WideLayout({ model: model, h: kit.h });
  }

  return kit.gate(WideBody);
};
