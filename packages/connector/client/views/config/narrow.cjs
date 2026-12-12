"use strict";
// 设置窄档（≤899，窄中合并档）：设置是分组折叠的清单，不是桌面的说明卡堆。
// 凭据锁定状态在这一页表达（不是整屏锁定）；「危险操作」分组里逐来源删除，
// 走共享浮层确认并写清影响。折叠展开状态按 key 持久化到 localStorage。
var C = require("../../ui/common.cjs");
var S = require("../../shared/session.cjs");
var P = require("../../shared/parts.cjs");
var PS = require("../../../../lib/panel-host.cjs");
var SF = require("../../../../lib/section-fold.cjs");

module.exports = function ConfigNarrow(props) {
  var h = props.h, React = props.React, api = props.api, lang = props.lang || "zh";
  var st = S.useQuery(React, api, "connector.status", {}, []);
  var vaultQ = S.useQuery(React, api, "vault.status", {}, []);
  var srcQ = S.useQuery(React, api, "connector.sourceList", {});
  var ps = S.panelsOf(api, "config");
  var tick = React.useState(0);
  React.useEffect(function () {
    return ps.subscribe(function () {
      tick[1](function (n) {
        return n + 1;
      });
    });
  }, [ps]);
  // 折叠件在组件内绑定当前 React（测试垫片与真宿主同一份取法）。
  var Folds = React.useMemo(function () {
    return SF.createSectionFold(React);
  }, [React]);
  var Fold = Folds.SectionFold;
  var confirmS = React.useState(null); // 待删除的来源
  var busyS = React.useState(false);
  var d = st.data || {}, vault = vaultQ.data || {};
  var sources = (srcQ.data && srcQ.data.sources) || [];

  function doDelete() {
    var src = confirmS[0];
    if (!src) return;
    busyS[1](true);
    S.deleteSource(api, src)
      .then(function () {
        S.setNotice(api, { kind: "ok", text: "已删除来源「" + (src.name || src.id) + "」" });
      })
      .catch(function (e) {
        S.setNotice(api, { kind: "error", text: "删除失败：" + String((e && e.message) || e) });
      })
      .then(function () {
        busyS[1](false);
        confirmS[1](null);
        srcQ.refresh();
      });
  }

  // 危险动作确认：共享 overlay 外壳，影响写清楚（同步停止、暂存条目保留、凭据不动）。
  var confirm = confirmS[0]
    ? h(P.ConfirmDialog, {
        h: h,
        React: React,
        C: C,
        title: "删除来源「" + (confirmS[0].name || confirmS[0].id) + "」",
        confirmLabel: "确认删除",
        busy: busyS[0],
        onCancel: function () { if (!busyS[0]) confirmS[1](null); },
        onConfirm: doDelete,
      }, [
        h("p", { key: "a", className: "wbc-sub" }, "删除后：该来源停止同步，推送入口随之失效；此操作不可撤销（软删除）。"),
        h("p", { key: "b", className: "wbc-sub" }, "本机已抓取的内容条目会保留；来源绑定的凭据仍留在保险箱，不会一起删除。"),
      ])
    : null;

  var loading = (st.loading && !st.hasData) || (srcQ.loading && !srcQ.hasData);
  var error = (st.error && !st.hasData) || (srcQ.error && !srcQ.hasData);
  var vaultText = vault.initialized
    ? (!vault.locked ? "已解锁，可绑定凭据" : "已锁定：主口令未输入")
    : "未初始化";

  function row(key, label, value) {
    return h("div", { key: key, className: "wbc-cfg-row" }, [
      h("span", { key: "l", className: "wbc-cfg-label" }, label),
      h("span", { key: "v", className: "wbc-cfg-value" }, value),
    ]);
  }

  var body;
  if (error) {
    body = h(P.ErrorState, { h: h, React: React, lang: lang, error: error, onRetry: function () { st.refresh(); srcQ.refresh(); } });
  } else if (loading) {
    body = h(P.LoadingState, { h: h, React: React, lang: lang });
  } else {
    body = h("div", null, [
      h(Fold, {
        key: "sched", id: "schedule", title: "调度", strategy: "first", index: 0,
        storageKey: "connector-config", count: Number(d.due) || 0, countLabel: "到期来源",
      }, [
        row("due", "当前到期", (Number(d.due) || 0) + " 个来源待运行"),
        row("tick", "检查频率", "宿主每 15 秒检查一次，单次最多运行 3 个到期来源"),
        row("gap", "来源间隔", "每个来源间隔最少 60 秒，最长 7 天；0 表示只手动或推送"),
        row("back", "失败退避", "按 60/120/240…秒指数退避，上限约 1 小时；连续失败写 last_error"),
      ]),
      h(Fold, {
        key: "vault", id: "vault", title: "凭据边界", strategy: "first", index: 1,
        storageKey: "connector-config", count: null,
      }, [
        row("state", "保险箱", vaultText),
        row("store", "存放", "token 只存在 vault；连接器通过 plugin 租约在内存里取用，列表与数据页都不回显明文"),
        row("go", "入口", "到「保险箱」视图创建/解锁凭据；锁定时本页凭据分区提示，不整屏阻断"),
      ]),
      h(Fold, {
        key: "hook", id: "webhook", title: "Webhook 入口", strategy: "first", index: 2,
        storageKey: "connector-config",
      }, [
        h("pre", { key: "code", className: "wbc-cfg-code" }, "POST /workbench/hooks/connector/inbound?source=<sourceId>\nHeader: x-webhook-token: <token>\nBody: {\"id\":\"可选\",\"title\":\"…\",\"body\":\"…\",\"url\":\"…\"}"),
        row("scope", "边界", "默认只允许本机回环；公网请用反向代理转到 127.0.0.1，不要直接暴露端口"),
      ]),
      h(Fold, {
        key: "drivers", id: "drivers", title: "驱动", strategy: "first", index: 3,
        storageKey: "connector-config", count: ((st.data && st.data.drivers) || []).length,
      }, ((st.data && st.data.drivers) || []).map(function (x, i) {
        return h("div", { key: x || i, className: "wbc-cfg-value" }, "· " + x);
      })),
      h(Fold, {
        key: "danger", id: "danger", title: "危险操作", strategy: "first", index: 4,
        storageKey: "connector-config", count: sources.length, countLabel: "个来源",
        className: "wbc-cfg-danger",
      }, sources.length
        ? sources.map(function (src) {
            return h("div", { key: src.id, className: "wbc-cfg-danger-row" }, [
              h("span", { key: "n", className: "wbc-cfg-danger-name" }, src.name || src.id),
              h("span", { key: "d", className: "wbc-cfg-danger-desc" }, "停止同步，不可撤销"),
              h(C.Btn, { key: "x", h: h, kind: "danger", "aria-label": "删除来源 " + (src.name || src.id), onClick: function () { confirmS[1](src); } }, "删除"),
            ]);
          })
        : [h("p", { key: "none", className: "wbc-sub" }, "还没有来源，没有可删除的对象。")]),
    ]);
  }

  var page = h("div", { className: "wbc-wrap wbc-narrow-page" }, [
    h(P.TopBar, {
      key: "bar",
      h: h,
      title: "设置",
      sub: "调度、投递与凭据边界",
      actions: [
        h(C.Btn, { key: "r", h: h, "aria-label": "刷新设置", onClick: function () { st.refresh(); vaultQ.refresh(); srcQ.refresh(); } }, "刷新"),
      ],
    }),
    h(P.NoticeBar, { key: "notice", h: h, C: C, notice: S.sessionOf(api).notice, onDismiss: function () { S.setNotice(api, null); } }),
    st.error && st.hasData ? h(C.Notice, { key: "err", h: h, kind: "error", text: st.error }) : null,
    body,
    h("div", { key: "gap", className: "wbc-narrow-gap" }),
  ]);

  return h("div", { className: "wbc-shell wbc-config-narrow" }, [
    h(PS.PanelHost, { h: h, React: React, store: ps }, page),
    confirm,
  ]);
};
