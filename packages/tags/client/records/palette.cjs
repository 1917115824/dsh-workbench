// 标签色的唯一事实：服务端只存调色板下标 0–7（或不存），渲染时换算成颜色。
// 8 色是标签模块既有的取色规则（桌面宽档表格一直用它），这里只是把它集中到一处，
// 不新增写死色值；未显式设色的标签按名称 hash 落到同一套色上，所以改名会让颜色跟着变，
// 这正是「跟随名称」的含义。
var PALETTE = ["#5B8FF9", "#5AD8A6", "#F6BD16", "#E8684A", "#6DC8EC", "#9270CA", "#FF9D4D", "#269A99"];

/** 名称 → 调色板下标：31 进制滚动哈希，保证同名同色。 */
function indexForName(seed) {
  var text = String(seed == null ? "" : seed);
  var n = 0;
  for (var i = 0; i < text.length; i += 1) n = (n * 31 + text.charCodeAt(i)) >>> 0;
  return n % PALETTE.length;
}

/** 显式颜色下标；非法或空返回 -1（表示跟随名称）。 */
function explicitIndex(row) {
  var raw = row && row.color;
  var text = raw == null ? "" : String(raw).trim();
  if (!/^[0-7]$/.test(text)) return -1;
  return Number(text);
}

/** 标签的最终颜色：显式下标优先，否则按名称派生。 */
function toneOf(row) {
  var i = explicitIndex(row);
  if (i < 0) i = indexForName(row && row.name);
  return PALETTE[i];
}

/** 色板：8 个色点 + 「跟随名称」一项，供就地色板与 quick-menu 共用。 */
function swatches() {
  return PALETTE.map(function (value, index) {
    return { index: index, value: value, key: String(index) };
  });
}

module.exports = {
  PALETTE: PALETTE,
  indexForName: indexForName,
  explicitIndex: explicitIndex,
  toneOf: toneOf,
  swatches: swatches,
};
