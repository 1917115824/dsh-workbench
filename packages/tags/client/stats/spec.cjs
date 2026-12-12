// 标签统计页四档形态口径（宽 → 窄）：只描述壳层差异，像素细节留给样式表。
// wide 是唯一保留「左 Top 榜 + 右统计」两栏的尺寸段；mid/compact/narrow 都是单列流。
"use strict";

var SPEC = {
  wide: {
    key: "wide",
    shellClass: "wbg-stats-wide",
    layout: "two",
    kpiClass: "wbg-kpis wbg-kpis-4",
    histHeight: 0,
    trendHeight: 0,
    donutLegendBottom: false,
    staleCols: ["name", "count", "lastUsedAt"],
    recentCols: ["name", "count", "lastUsedAt"],
  },
  mid: {
    key: "mid",
    shellClass: "wbg-stats-mid",
    layout: "flow",
    kpiClass: "wbg-kpis wbg-kpis-4",
    histHeight: 0,
    trendHeight: 0,
    donutLegendBottom: false,
    staleCols: ["name", "count", "lastUsedAt"],
    recentCols: ["name", "count", "lastUsedAt"],
  },
  compact: {
    key: "compact",
    shellClass: "wbg-stats-compact",
    layout: "flow",
    kpiClass: "wbg-kpis wbg-kpis-2",
    histHeight: 120,
    trendHeight: 180,
    donutLegendBottom: true,
    // ≤759 只留「名称 + 至多 2 个数值列」；近期新增按 69 §3.4 留名称 + 使用数。
    staleCols: ["name", "count"],
    recentCols: ["name", "count"],
  },
  narrow: {
    key: "narrow",
    shellClass: "wbg-stats-narrow",
    layout: "flow",
    kpiClass: "wbg-kpis wbg-kpis-2",
    histHeight: 120,
    trendHeight: 140,
    donutLegendBottom: true,
    // ≤519：沉睡标签按 69 §4.3 线框留「标签名 + 闲置天数」，近期新增留「标签名 + 使用数」。
    staleCols: ["name", "idleDays"],
    recentCols: ["name", "count"],
  },
};

module.exports = { SPEC: SPEC };
