"use strict";
// 来源编辑面板的正文：把表单状态包在共享 SourceForm（views/sources.cjs 的 SourceForm）外面。
// 表单本身（字段、driver configFields、数字校验）继续复用宽档同一份实现，不在窄屏再抄一遍。
var React = require("react");
var C = require("../ui/common.cjs");
var S = require("./session.cjs");
var Legacy = require("../views/sources.cjs");

function defaults(driver) {
  var out = {};
  var fields = (driver && driver.configFields) || [];
  fields.forEach(function (f) {
    if (f.default !== undefined) out[f.name] = f.default;
    else if (f.type === "boolean") out[f.name] = false;
    else out[f.name] = "";
  });
  return out;
}

function initial(source, drivers) {
  if (source) {
    return {
      id: source.id,
      name: source.name,
      driver: source.driver,
      config: Object.assign({}, source.config),
      scheduleSec: source.scheduleSec,
      sink: source.sink,
      enabled: source.enabled,
      secretId: (source.state && source.state.secretId) || "",
    };
  }
  var d = drivers[0];
  return {
    id: "",
    name: "",
    driver: d ? d.id : "rss",
    config: defaults(d),
    scheduleSec: 900,
    sink: "message",
    enabled: true,
    secretId: "",
  };
}

function SourceEditor(props) {
  var h = props.h, api = props.api;
  var drv = S.useQuery(React, api, "connector.driverList", {});
  var sec = S.useQuery(React, api, "vault.secretList", {});
  var drivers = (drv.data && drv.data.drivers) || [];
  var secrets = (sec.data && sec.data.items) || [];
  var formS = React.useState(null);
  var busyS = React.useState(false);
  var errS = React.useState("");
  var form = formS[0];

  React.useEffect(function () {
    if (formS[0] === null && (drivers.length > 0 || !drv.loading)) formS[1](initial(props.source, drivers));
  }, [drivers.length, drv.loading]);

  function setField(k, v) {
    formS[1](function (f) {
      var n = Object.assign({}, f);
      n[k] = v;
      return n;
    });
  }

  function setConfig(k, v, type) {
    var val = v;
    if (type === "number") val = v === "" ? "" : Number(v);
    if (type === "boolean") val = Boolean(v);
    formS[1](function (f) {
      var n = Object.assign({}, f);
      n.config = Object.assign({}, f.config);
      n.config[k] = val;
      return n;
    });
  }

  function save() {
    var f = formS[0];
    if (!f || busyS[0]) return;
    if (!String(f.name || "").trim()) {
      errS[1]("请填写名称");
      return;
    }
    busyS[1](true);
    errS[1]("");
    S.saveSource(api, f).then(
      function () {
        busyS[1](false);
        if (props.onSaved) props.onSaved();
      },
      function (e) {
        busyS[1](false);
        errS[1](C.errText(e));
      },
    );
  }

  if (!form) return h("div", { className: "wbc-sheet" }, h(C.Empty, { h: h, text: "读取驱动配置…" }));
  var driver = drivers.filter(function (d) {
    return d.id === form.driver;
  })[0] || null;
  return h("div", { className: "wbc-sheet wbc-editor" }, [
    errS[0] ? h(C.Notice, { key: "e", h: h, kind: "error", text: errS[0] }) : null,
    h(Legacy.SourceForm, {
      key: "form",
      h: h,
      C: C,
      form: form,
      driver: driver,
      drivers: drivers,
      secrets: secrets,
      setField: setField,
      setConfig: setConfig,
      save: save,
      busy: busyS[0],
      onCancel: props.onCancel,
    }),
  ]);
}

module.exports = SourceEditor;
