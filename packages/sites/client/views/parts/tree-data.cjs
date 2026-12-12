// 目录树的取数与展开状态：主体文件只拿一份结果去渲染，不再自己管 kids/expanded 两张表。
// 树数据按节点懒加载（展开时才拉子节点），刷新时把已加载过的节点全部重拉一遍。
"use strict";

var React = require("react");
var useState = React.useState;
var useRef = React.useRef;
var kit = require("../../shared/kit.cjs");
var text = kit.text;
var errText = kit.errText;
var callApi = kit.callApi;

function useTree(d) {
  var api = d.api;
  var lang = d.lang;
  var [kids, setKids] = useState({});
  var kidsRef = useRef({});
  var [expanded, setExpanded] = useState({});

  function refreshTree() {
    return callApi(api, "siteNodes.children", { id: 0 }).then(function (root) {
      var map = { "0": root || [] };
      var ids = Object.keys(kidsRef.current).filter(function (id) { return id !== "0"; });
      return Promise.all(ids.map(function (id) {
        return callApi(api, "siteNodes.children", { id: id }).then(function (rows) {
          map[id] = rows || [];
        }).catch(function () {});
      })).then(function () {
        kidsRef.current = map;
        setKids(map);
      });
    }).catch(function (e) {
      d.showToast(text(lang, "loadFail", { msg: errText(e) }), "err");
    });
  }

  function loadChildren(id) {
    return callApi(api, "siteNodes.children", { id: id }).then(function (rows) {
      var map = Object.assign({}, kidsRef.current);
      map[id] = rows || [];
      kidsRef.current = map;
      setKids(map);
    });
  }

  function toggleNode(node) {
    var open = !!expanded[node.id];
    if (!open && !Object.prototype.hasOwnProperty.call(kidsRef.current, node.id)) {
      loadChildren(node.id).catch(function (e) { d.showToast(errText(e), "err"); });
    }
    setExpanded(function (prev) {
      var next = Object.assign({}, prev);
      if (open) delete next[node.id];
      else next[node.id] = true;
      return next;
    });
  }

  function expandNode(id) {
    setExpanded(function (prev) {
      var next = Object.assign({}, prev);
      next[String(id)] = true;
      return next;
    });
  }

  return {
    kids: kids, kidsRef: kidsRef, expanded: expanded, setExpanded: setExpanded,
    refreshTree: refreshTree, loadChildren: loadChildren,
    toggleNode: toggleNode, expandNode: expandNode,
  };
}

module.exports = { useTree: useTree };
