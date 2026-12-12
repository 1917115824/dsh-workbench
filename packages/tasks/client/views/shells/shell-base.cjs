// 各尺寸段外壳的公共骨架：取配置、调同一份状态 hook、把配置交给本档的布局。
//
// 拆壳之后每个尺寸段各有独立组件（宿主只挂命中那一个），但「配置未就绪显示载入中」
// 与「状态从模块级缓存续上」这两件事对所有档都一样，放在这里只写一遍。
module.exports = function createShellBase(deps) {
  var React = deps.React;
  var h = React.createElement;
  var COPY = deps.COPY;
  var configClient = deps.configClient;
  var CFG_FALLBACK = deps.CFG_FALLBACK;
  var useTasksState = require("../layouts/tasks-state.cjs");

  /** 本档的状态模型：同一个 api + 视图参数共用一份模块级缓存，换档不重发请求。 */
  function stateFor(props, opts) {
    var lang = props.lang === "en" ? "en" : "zh";
    return useTasksState({
      React: React, api: props.api, cfg: props.cfg || {}, viewParams: props.viewParams,
      lang: lang, t: COPY[lang], allTables: deps.allTables, treeWalk: deps.treeWalk,
      cx: deps.cx, Icon: deps.Icon, TreeNode: deps.TreeNode, TagFilter: deps.TagFilter,
      injectCss: deps.injectCss, compact: !!(opts && opts.compact),
    });
  }

  /**
   * 配置闸门：配置没到就只显示「载入中…」，到了再挂本档的壳。
   * 返回的是外层组件——先渲染成元素，测试与宿主都按「外层 → 壳」两段走。
   */
  function gate(Body) {
    return function ShellGate(props) {
      var lang = props.lang === "en" ? "en" : "zh";
      var cfg = configClient.useConfig(props.api, "tasks", CFG_FALLBACK);
      if (!cfg || !cfg.ready) {
        return h("div", { style: { padding: "48px", textAlign: "center", fontSize: "12.5px", opacity: .6 } }, lang === "en" ? "Loading…" : "载入中…");
      }
      return h(Body, Object.assign({}, props, { cfg: cfg.values }));
    };
  }

  return { React: React, h: h, stateFor: stateFor, gate: gate };
};
