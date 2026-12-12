"use strict";
// 内容紧凑档（520–759）：两列内容卡，字段与面板和窄档一致，只换列数。
var frame = require("./frame.cjs");

module.exports = function ItemsCompact(props) {
  return frame(props, "two");
};
