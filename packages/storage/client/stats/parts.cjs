// 统计页共享件：KPI 组、位置分布、最近更新、整屏状态。三档只改摆法，不改这几块的职责。
var React = require("react");
var ui = require("../ui/ui.cjs");
var SP = require("../../../lib/state-panel.cjs");
var chartsLib = require("../../../lib/stats-charts.cjs");

var h = ui.h;
// 共享图表要带插件的 lucide 图标表，KPI 卡才有图标；icoSize 14 与插件装饰图标口径一致。
var charts = chartsLib.primitives("wbst", { icons: require("../ui/icons.cjs").ICONS, icoSize: 14 });

function numText(value, lang) {
  if (value === null || value === undefined) return "—";
  try {
    return new Intl.NumberFormat(lang === "en" ? "en-US" : "zh-CN").format(Number(value));
  } catch (error) {
    return String(value);
  }
}

/** 顶栏图标按钮：40×40 命中区，带 aria-label。 */
function IconButton(props) {
  return h(
    ui.Button,
    {
      icon: props.icon,
      iconOnly: true,
      className: "wbi-iconbtn",
      "aria-label": props.label,
      title: props.label,
      onClick: props.onClick,
    },
    props.label,
  );
}

/** KPI 组：计数型，口径一句写在页脚/面板里，不在这里堆解释。 */
function KpiGroup(props) {
  var state = props.store.state;
  var t = state.t;
  var data = state.data || {};
  var items = [
    { key: "total", label: t.total, value: data.total, icon: "box", tone: "" },
    { key: "counted", label: t.countedStock, value: data.countedStock, icon: "stock", tone: "" },
    { key: "low", label: t.lowStock, value: data.lowStock, icon: "stock", tone: Number(data.lowStock) > 0 ? "warn" : "" },
    { key: "tagged", label: t.tagged, value: data.tagged, icon: "tag", tone: "" },
    { key: "images", label: t.withImages, value: data.withImages, icon: "image", tone: "" },
    { key: "brands", label: t.brands, value: data.brands, icon: "brand", tone: "" },
  ];
  if (props.compact) items = items.slice(0, 4);
  return h(
    "div",
    { className: "wbs-kpis" + (props.columns === 2 ? " is-two" : ""), "data-wbi-kpis": props.columns === 2 ? "2" : "3" },
    items.map(function (item) {
      return h(charts.Kpi, {
        key: item.key,
        label: item.label,
        value: item.value,
        // 共享 Kpi 的 ico() 只认图标表里的字符串键，别传函数。
        icon: item.icon,
        tone: item.tone,
        lang: state.lang,
      });
    }),
  );
}

/** 位置分布：按位置计数，单列条形；空时说明为什么空。 */
function LocationsCard(props) {
  var state = props.store.state;
  var t = state.t;
  var rows = (state.data && state.data.locations) || [];
  var data = rows.map(function (row, index) {
    return { key: "loc-" + index, label: row.name || props.noLocationText, value: row.count };
  });
  return h(
    charts.Card,
    { title: t.locations, note: rows.length ? t.over + rows.length : "" },
    data.length
      ? h(charts.BarList, { data: data, lang: state.lang, format: function (v) { return numText(v, state.lang); } })
      : h("p", { className: "wbs-empty-note" }, t.noLocations),
  );
}

/** 最近更新：只给「哪件、数量、什么时候」，点进去看详情。 */
function RecentCard(props) {
  var state = props.store.state;
  var t = state.t;
  var rows = (state.data && state.data.recent) || [];
  return h(
    charts.Card,
    { title: t.recent },
    rows.length
      ? h(
          "ul",
          { className: "wbs-recent" },
          rows.map(function (row) {
            return h(
              "li",
              { key: String(row.id) },
              h("span", { className: "wbs-recent-name" }, String(row.name || "")),
              h("span", { className: "wbs-recent-qty" }, row.stock === "" || row.stock === null || row.stock === undefined ? "—" : String(row.stock)),
              h("span", { className: "wbs-recent-time" }, String(row.updateTime || row.createTime || "").slice(5, 16)),
            );
          }),
        )
      : h("p", { className: "wbs-empty-note" }, t.emptyText),
  );
}

function StateBlock(props) {
  var state = props.store.state;
  var t = state.t;
  var kind = props.kind;
  var copy = {
    skeleton: {},
    empty: { title: t.empty, description: t.emptyText },
    error: { title: t.errorTitle, description: t.errorText, actionLabel: t.retry, onAction: props.onRetry },
    offline: { title: t.offlineTitle, description: t.offlineText, actionLabel: t.retry, onAction: props.onRetry },
  }[kind] || {};
  return h(SP.StatePanel, {
    h: h,
    lang: state.lang,
    kind: kind,
    prefix: "wbi",
    title: copy.title,
    description: copy.description,
    actionLabel: copy.actionLabel,
    onAction: copy.onAction,
    onRetry: copy.onAction,
    retryLabel: copy.actionLabel,
    className: "wbi-state",
  });
}

function ThresholdChip(props) {
  var state = props.store.state;
  var t = state.t;
  var off = !state.threshold;
  return h(
    "span",
    { className: "wbs-chip", "data-off": off ? "1" : undefined },
    t.thresholdNote + " " + (off ? t.thresholdOff : String(state.threshold)),
  );
}

module.exports = {
  charts: charts,
  IconButton: IconButton,
  KpiGroup: KpiGroup,
  LocationsCard: LocationsCard,
  RecentCard: RecentCard,
  StateBlock: StateBlock,
  ThresholdChip: ThresholdChip,
  numText: numText,
};
