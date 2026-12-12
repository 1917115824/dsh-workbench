// 统计页「任务节点」全局范围选择器：树形结构 + 可搜索 + 键盘可操作。
// 默认「全部」= 根节点，此时统计口径与旧版本完全一致（不向服务端传 nodeId）。
"use strict";
var React = require("react");
var h = React.createElement;
// 图标与任务树抽屉保持一致：组用 folder、表用 table、根用 folder-tree，全部走本插件图标表。
var Icon = require("../ui/icons.cjs").Icon;

function walk(nodes, depth, prefix, out) {
  (nodes || []).forEach(function (n) {
    var name = String(n.name || "");
    var path = prefix.concat(name);
    var type = String(n.type) === "1" ? "1" : "0";
    out.push({ id: String(n.id), name: name, type: type, depth: depth, path: path.join(" / ") });
    if (type !== "1") walk(n.children, depth + 1, path, out);
  });
  return out;
}

function flatten(tree, allLabel) {
  // taskNodes.tree 的首元素就是根节点（id=1「全部任务组」），它和「全部」是同一个范围：
  // 只保留一条合成项，否则列表里会出现两个同义选项、并且都打勾。
  var nodes = tree || [];
  var prefix = [];
  if (nodes.length && String(nodes[0].id) === "1") {
    prefix = [String(nodes[0].name || "")];
    // 只用根节点的子节点：直接 slice 会把整棵子树丢掉。
    nodes = [].concat(nodes[0].children || []);
  }
  return [{ id: "1", name: allLabel, type: "root", depth: 0, path: allLabel }].concat(walk(nodes, 0, prefix, []));
}

function match(row, keyword) {
  if (!keyword) return true;
  return row.path.toLowerCase().indexOf(keyword) >= 0 || row.name.toLowerCase().indexOf(keyword) >= 0;
}

/** 搜索过滤：命中名称或完整路径，保证「搜索组名也能找到组下的表」。 */
function filterRows(rows, query) {
  var keyword = String(query || "").trim().toLowerCase();
  return (rows || []).filter(function (row) { return match(row, keyword); });
}

/** 方向键移动选中项：从当前选中/首个开始循环，返回下一个 id（无候选时返回空串）。 */
function moveActive(shown, activeId, currentId, delta) {
  if (!shown || !shown.length) return "";
  var at = -1;
  shown.forEach(function (row, i) { if (row.id === activeId) at = i; });
  if (at < 0) shown.forEach(function (row, i) { if (row.id === currentId) at = i; });
  var base = at < 0 ? (delta > 0 ? -1 : 0) : at;
  return shown[(base + delta + shown.length) % shown.length].id;
}

module.exports = function NodeScopePicker(props) {
  var labels = props.labels || {};
  var rows = React.useMemo(function () { return flatten(props.tree, labels.all || "全部"); }, [props.tree, labels.all]);
  var openPair = React.useState(false);
  var open = openPair[0], setOpen = openPair[1];
  var queryPair = React.useState("");
  var query = queryPair[0], setQuery = queryPair[1];
  var activePair = React.useState("");
  var active = activePair[0], setActive = activePair[1];
  var box = React.useRef(null), input = React.useRef(null), list = React.useRef(null), uid = React.useId();
  var current = rows.find(function (r) { return r.id === (props.value || "1"); }) || rows[0];
  // active 只在用户按过方向键后才有值；未按键时不额外高亮，避免和打勾的当前选中混淆。
  var focusId = active || "";
  var shown = filterRows(rows, query);

  function optionId(row) { return uid + "-node-" + row.id; }

  React.useEffect(function () {
    if (!open) return undefined;
    if (input.current && input.current.focus) input.current.focus();
    function onDown(e) {
      if (box.current && !box.current.contains(e.target)) { setOpen(false); setQuery(""); }
    }
    document.addEventListener("mousedown", onDown);
    return function () { document.removeEventListener("mousedown", onDown); };
  }, [open]);

  React.useEffect(function () {
    if (!open || !list.current) return;
    var id = optionId({ id: active || current.id });
    var node = list.current.ownerDocument.getElementById(id);
    if (node && node.scrollIntoView) node.scrollIntoView({ block: "nearest" });
  }, [open, active, query]);

  function pick(row) {
    setOpen(false);
    setQuery("");
    setActive("");
    if (props.onChange && row.id !== (props.value || "1")) props.onChange(row.id);
  }

  function key(e) {
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); setQuery(""); return; }
    if (!open || (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Enter")) return;
    if (e.key === "Enter") {
      var hit = shown.find(function (r) { return r.id === (active || current.id); }) || shown[0];
      if (hit) { e.preventDefault(); pick(hit); }
      return;
    }
    e.preventDefault();
    // 用函数式更新：连续快速按键（按住方向键）时不会读到上一帧的旧 active 而原地打转。
    var delta = e.key === "ArrowDown" ? 1 : -1;
    setActive(function (prev) { return moveActive(shown, prev, current.id, delta) || prev; });
  }

  var trigger = h("button", {
    type: "button", className: "wbt-nsp-trigger" + (open ? " on" : ""),
    "aria-haspopup": "listbox", "aria-expanded": open,
    "aria-label": (labels.trigger || "任务节点") + "：" + current.path,
    title: current.path,
    onClick: function () { setOpen(!open); if (open) setQuery(""); },
  },
    h("span", { className: "wbt-nsp-trigger-label" }, labels.trigger || "任务节点"),
    h("span", { className: "wbt-nsp-trigger-value" }, current.name),
    h("span", { className: "wbt-nsp-caret", "aria-hidden": true }, "▾"));

  if (!open) return h("div", { className: "wbt-nsp" }, trigger);

  return h("div", { className: "wbt-nsp", ref: box, onKeyDown: key },
    trigger,
    h("div", { className: "wbt-nsp-pop" },
      h("input", {
        ref: input, className: "wbt-nsp-search", type: "text", value: query,
        placeholder: labels.search || "搜索任务组或任务表",
        "aria-label": labels.search || "搜索任务组或任务表",
        onChange: function (e) { setQuery(e.target.value); setActive(""); },
      }),
      h("div", {
        ref: list, className: "wbt-nsp-list", role: "listbox",
        "aria-label": labels.trigger || "任务节点", tabIndex: 0,
        "aria-activedescendant": shown.length && active ? optionId({ id: active }) : undefined,
      }, shown.map(function (row) {
        var selected = row.id === (props.value || "1");
        var isActive = !!active && row.id === active;
        return h("div", {
          key: row.id, id: optionId(row), role: "option",
          "aria-selected": selected, title: row.path,
          className: "wbt-nsp-row" + (row.type === "1" ? " table" : "") + (row.type === "0" ? " group" : "") +
            (selected ? " on" : "") + (isActive ? " keyboard" : ""),
          style: { paddingLeft: 8 + row.depth * 14 + "px" },
          onClick: function () { pick(row); },
        },
          h("span", { className: "wbt-nsp-ic", "aria-hidden": true },
            h(Icon, { name: row.type === "1" ? "table" : row.type === "0" ? "folder" : "tree", size: 13 })),
          h("span", { className: "wbt-nsp-name" }, row.name),
          selected ? h("span", { className: "wbt-nsp-check" }, h(Icon, { name: "check", size: 13 })) : null);
      }), !shown.length ? h("div", { className: "wbt-nsp-empty", role: "status" }, labels.empty || "没有匹配的任务节点") : null)));
};
module.exports.flatten = flatten;
module.exports.filterRows = filterRows;
module.exports.moveActive = moveActive;
