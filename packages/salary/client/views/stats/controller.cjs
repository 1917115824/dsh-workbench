"use strict";
/**
 * 统计页控制器：把模块级 store 包成壳只需要读取的接口。
 *
 * 四个形态壳共用同一个 store，换壳重挂不会重置年份/口径与图表开关；
 * 月份号与行下标之间的换算也只在这里做一次，壳内不再自己算。
 */
var storeLib = require("../store.cjs");
var store = require("./store.cjs");

function useStats(React, props, opts) {
  var snapshot = storeLib.useSnapshot(React, store.bus);
  var api = props.api;
  var narrow = !!(opts && opts.narrow);

  React.useEffect(function () {
    store.ensure(api, props);
  }, [api]);

  React.useEffect(function () {
    if (narrow) store.autoNarrowLines(props);
  }, [narrow, api]);

  var payload = snapshot.data.payload;
  var recordedMonths = ((payload && payload.monthly) || []).filter(function (bucket) {
    return bucket.records > 0;
  });

  function monthIndexOf(value) {
    if (typeof value !== "number") return null;
    for (var i = 0; i < recordedMonths.length; i += 1) {
      if (recordedMonths[i].month === value) return i;
    }
    return null;
  }

  function monthOfIndex(index) {
    if (index === null || index === undefined || !recordedMonths[index]) return null;
    return recordedMonths[index].month;
  }

  // 年度/季度/同比的 rows 各不相同，各存各的下标；月度与社保存月份号，避免换口径后错位。
  function hoverBind(which) {
    if (which === "month") {
      return {
        hover: monthIndexOf(snapshot.hover),
        onHover: function (index) { store.setHover(monthOfIndex(index), "month"); },
      };
    }
    var key = which === "year" ? "yearHover" : which === "quarter" ? "quarterHover" : "yoyHover";
    return {
      hover: snapshot[key],
      onHover: function (index) { store.setHover(index, which); },
    };
  }

  var actions = {
    refresh: store.refresh,
    setYear: store.setYear,
    setBasis: store.setBasis,
    setAmount: store.setAmount,
    setMetric: store.setMetric,
    toggle: store.toggle,
    setHover: store.setHover,
    autoNarrowLines: store.autoNarrowLines,
  };

  return {
    state: snapshot,
    actions: actions,
    panels: store.panels,
    recordedMonths: recordedMonths,
    monthIndexOf: monthIndexOf,
    monthOfIndex: monthOfIndex,
    hoverBind: hoverBind,
  };
}

module.exports = { useStats: useStats };
