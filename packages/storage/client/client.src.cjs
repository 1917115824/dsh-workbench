// Browser entry; generated output is lib/client.js.
var host = window.__WB_HOST__;
if (host) {
  var styleId = "wb-addon-storage-style";
  if (!document.getElementById(styleId)) {
    var style = document.createElement("style");
    style.id = styleId;
    style.textContent = require("./ui/styles.cjs");
    document.head.appendChild(style);
  }
  var h = require("react").createElement, icons = require("./ui/icons.cjs"), Icon = icons.Icon, GLYPHS = icons.ICONS;
  function tabIcon(name) { return function StorageTabIcon() { return h(Icon, { name: name, size: 14 }); }; }

  // 每个尺寸段一个独立壳：宽档兜底，其余按 maxWidth 从宽到窄声明（最窄档必须写最后）。
  var StatsWide = require("./views/stats/wide.cjs").StatsWide;
  var StatsMid = require("./views/stats/mid.cjs").StatsMid;
  var StatsNarrow = require("./views/stats/narrow.cjs").StatsNarrow;
  var RecordsWide = require("./views/records/wide.cjs").RecordsWide;
  var RecordsTable = require("./views/records/table.cjs").RecordsTable;
  var RecordsMid = require("./views/records/mid.cjs").RecordsMid;
  var RecordsNarrow = require("./views/records/narrow.cjs").RecordsNarrow;

  host.registerAddon({
    id: "wb-addon-storage",
    version: __ADDON_VERSION__,
    icon: GLYPHS["stock"],
    views: [
      {
        id: "stats",
        icon: tabIcon("chart"),
        title: { zh: "统计", en: "Statistics" },
        component: StatsWide,
        display: [
          { id: "mid", when: { maxWidth: 759 }, component: StatsMid },
          { id: "narrow", when: { maxWidth: 519 }, component: StatsNarrow },
        ],
      },
      {
        id: "storage",
        icon: tabIcon("list"),
        title: { zh: "记录", en: "Records" },
        component: RecordsWide,
        display: [
          { id: "table", when: { maxWidth: 899 }, component: RecordsTable },
          { id: "mid", when: { maxWidth: 759 }, component: RecordsMid },
          { id: "narrow", when: { maxWidth: 519 }, component: RecordsNarrow },
        ],
      },
    ],
  });
} else console.error("[wb-addon-storage] Missing workbench host");
module.exports = { name: "dsh-workbench-storage", inject: [], apply: function () {} };
