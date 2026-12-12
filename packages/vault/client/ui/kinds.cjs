"use strict";
/**
 * 凭据类型口径：后端八种（packages/addons/vault/lib/domain/secret-input.js 的 KINDS），
 * 0.6.0 起一条凭据可同时有多种类型。旧缓存里可能只有单值 kind，展示与编辑时统一走 kindsOf 兜底；
 * 0.8.2 起 API Key 并入 Token，读到旧值 api_key 一律按 token 展示（与后端迁移同一口径）。
 */
var Icons = require("./icons.cjs");

var KIND_LABEL = {
  password: "密码",
  account: "账号",
  phone: "手机号",
  id_card: "身份证号",
  token: "Token | Key",
  app_password: "授权码",
  text: "文本",
  other: "其它",
};

/** 一类一图：八种类型各自的语义图标，胶囊与筛选清单共用。 */
var KIND_ICON = {
  password: "key-round",
  account: "user-round",
  phone: "smartphone",
  id_card: "id-card",
  token: "ticket",
  app_password: "book-key",
  text: "align-left",
  other: "tag",
};

var CREATABLE_KINDS = ["password", "account", "phone", "id_card", "token", "app_password", "text", "other"];

/** 旧值 → 现值：老库/旧缓存里的 api_key 归一到 token，与后端 migrateV10 同一口径。 */
var KIND_ALIAS = { api_key: "token" };

function normalizeKind(kind) {
  var value = String(kind == null ? "" : kind);
  return KIND_ALIAS[value] || value;
}

function kindsOf(row) {
  var list = [];
  if (row && Array.isArray(row.kinds) && row.kinds.length) list = row.kinds.slice();
  else if (row && row.kind) list = [row.kind];
  var seen = [];
  list.forEach(function (kind) {
    var value = normalizeKind(kind);
    if (value && seen.indexOf(value) < 0) seen.push(value);
  });
  return seen;
}

/**
 * 类型 → { id, label } 数组，是一值一标签与「一类一色」的唯一口径。
 * 没有类型时给「其它」，保证单元格不会空白。
 */
function kindEntries(list) {
  var arr = Array.isArray(list) ? list : (list ? [list] : []);
  var seen = {};
  var out = [];
  arr.forEach(function (kind) {
    var id = normalizeKind(kind);
    if (!id || seen[id]) return;
    seen[id] = true;
    out.push({ id: id, label: KIND_LABEL[id] || id });
  });
  if (!out.length) return [{ id: "other", label: KIND_LABEL.other }];
  return out;
}

/** 类型 → 标签数组；颜色与 id 走 kindEntries。 */
function kindLabels(list) {
  return kindEntries(list).map(function (entry) { return entry.label; });
}

/** 拼接文本只用于 title / aria-label / 纯文本摘要，不得再拿去渲染胶囊。 */
function kindsText(list) {
  return kindLabels(list).join(" / ");
}

/**
 * 一值一标签渲染：每种类型一颗 pill，外层复用「所属凭据集」那套 .wbv-chips 容器
 * （flex + wrap，窄屏不会把标签截断）。凭据库列表与凭据集详情共用这一处，别再各写 map。
 * 颜色由 k-<类型> 类决定（styles.cjs 里用主题 token 混出八种色相），类型越多越容易区分。
 */
function kindPills(hh, kinds) {
  return hh("div", { className: "wbv-chips" }, kindEntries(kinds).map(function (entry) {
    // 走图标工厂的 Icon（接收档位名）；直接把 glyph 组件塞进 h 会绕过尺寸档位。
    return hh("span", { key: entry.id, className: "wbv-pill k-" + entry.id, title: entry.label },
      hh(Icons.Icon, { name: KIND_ICON[entry.id] || KIND_ICON.other, size: "inline", "aria-hidden": true }),
      hh("span", { className: "wbv-pill-text" }, entry.label));
  }));
}

/**
 * 类型多选的命中口径：凭据的任一类型被勾选即命中（与后端 kind 筛选的 EXISTS 口径一致）；
 * 没有任何类型行的凭据按「其它」展示，所以只在勾了其它时命中。
 */
function matchesKinds(row, picked) {
  var want = picked || [];
  if (!want.length) return false;
  var kinds = kindsOf(row);
  if (!kinds.length) return want.indexOf("other") >= 0;
  return kinds.some(function (kind) { return want.indexOf(kind) >= 0; });
}

function toggleKind(list, kind) {
  var arr = (list || []).slice();
  var at = arr.indexOf(kind);
  if (at >= 0) arr.splice(at, 1);
  else arr.push(kind);
  return arr;
}

/** 多选类型：原生 checkbox 清单（多选清单沿用 checkbox，符合共享控件约定）。 */
function kindChecks(hh, selected, onToggle, label) {
  var picked = selected || [];
  return hh("div", { className: "wbv-check-list", role: "group", "aria-label": label || "凭据类型（可多选）" }, CREATABLE_KINDS.map(function (kind) {
    return hh("label", { key: kind, className: "wbv-check" },
      hh("input", {
        type: "checkbox",
        checked: picked.indexOf(kind) >= 0,
        onChange: function () { onToggle(kind); },
      }),
      hh("span", { className: "wbv-check-text" },
        hh(Icons.Icon, { name: KIND_ICON[kind] || KIND_ICON.other, size: "inline", "aria-hidden": true }),
        hh("span", null, KIND_LABEL[kind] || kind)));
  }));
}

module.exports = {
  KIND_LABEL: KIND_LABEL,
  KIND_ICON: KIND_ICON,
  CREATABLE_KINDS: CREATABLE_KINDS,
  KIND_ALIAS: KIND_ALIAS,
  kindsOf: kindsOf,
  kindEntries: kindEntries,
  kindLabels: kindLabels,
  kindsText: kindsText,
  kindPills: kindPills,
  matchesKinds: matchesKinds,
  toggleKind: toggleKind,
  kindChecks: kindChecks,
};
