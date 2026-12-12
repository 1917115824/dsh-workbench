// 新建/编辑站点的字段、校验与保存：居中弹窗（宽档）与整屏面板（窄档）共用这一份，
// 两处只在「壳」上不同（overlay 与 panel-host），字段与 payload 不再各写一遍。
//
// 表单模型是一份普通对象（不用 hook 存状态）：窄档整屏面板的正文与底栏是两个
// 独立的渲染槽（panel 的 render 与 footer），只有把状态放到 React 之外，两边才看得到
// 同一份数据；组件侧统一用 useWatch 订阅重绘。
"use strict";

var React = require("react");
var h = React.createElement;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var errText = kit.errText;
var callApi = kit.callApi;
var flattenTree = kit.flattenTree;
var pickFirstError = kit.pickFirstError;

function str(v) { return String(v === undefined || v === null ? "" : v); }

function createFormModel(props) {
  var api = props.api;
  var lang = props.lang || "zh";
  var mode = props.mode === "edit" ? "edit" : "create";
  var site = props.site || null;
  var current = props.current || { id: "0", path: [] };
  var tagOn = !!props.tagOn;
  var listeners = [];
  var timer = null;

  var m = {
    api: api,
    lang: lang,
    mode: mode,
    site: site,
    tagOn: tagOn,
    title: mode === "edit" ? text(lang, "editTitle") : text(lang, "createTitle"),
    name: site ? str(site.siteName) : "",
    desc: site ? str(site.description) : "",
    links: site && site.siteLinks && site.siteLinks.length
      ? site.siteLinks.map(function (l) { return { description: str(l.description), link: str(l.link) }; })
      : [{ description: "", link: "" }],
    defaultIdx: (function () {
      if (site && site.siteLinks) {
        var i = site.siteLinks.findIndex(function (l) { return l.isDefault; });
        if (i >= 0) return i;
      }
      return 0;
    })(),
    dirTree: [],
    dirIds: site && site.dirs && site.dirs.length
      ? site.dirs.map(function (d) { return str(d.id); })
      : (current.id !== "0" ? [str(current.id)] : []),
    tags: site && site.tags ? site.tags.slice() : [],
    tagQuery: "",
    tagResults: [],
    error: "",
    saving: false,
    idx: 0,
    maxVisited: 0,
  };

  m.flatDirs = [];

  m.subscribe = function (fn) {
    listeners.push(fn);
    return function () { listeners = listeners.filter(function (x) { return x !== fn; }); };
  };
  m.emit = function () {
    listeners.slice().forEach(function (fn) { try { fn(); } catch (e) { /* 订阅方自己抛错不该拖垮表单 */ } });
  };

  // 每一步都带 field：校验失败时整屏面板据此 scrollIntoView + focus 到出错字段。
  m.steps = [
    {
      key: "basic", label: text(lang, "step1"), field: "site-name",
      render: function (hh) {
        return hh("div", { className: "wbctl-form" },
          hh("div", { className: "wbs-field" },
            hh("label", { className: "wbs-label" }, text(lang, "siteName")),
            hh("input", {
              className: "wbs-input",
              "data-field": "site-name",
              value: m.name,
              placeholder: text(lang, "siteNamePh"),
              onChange: function (e) { m.name = e.target.value; m.emit(); },
            })),
          hh("div", { className: "wbs-field" },
            hh("label", { className: "wbs-label" }, text(lang, "desc")),
            hh("textarea", {
              className: "wbs-textarea",
              rows: 2,
              value: m.desc,
              placeholder: text(lang, "descPh"),
              onChange: function (e) { m.desc = e.target.value; m.emit(); },
            })),
          hh("div", { className: "wbs-field full" },
            hh("label", { className: "wbs-label" }, text(lang, "linkList")),
            m.links.map(function (l, i) {
              return hh("div", { className: "wbs-linkrow", key: i },
                hh("input", {
                  className: "wbs-input",
                  "data-field": "link-desc-" + i,
                  value: l.description,
                  placeholder: text(lang, "linkDesc"),
                  onChange: function (e) { m.links[i].description = e.target.value; m.emit(); },
                }),
                hh("input", {
                  className: "wbs-input",
                  "data-field": "link-url-" + i,
                  value: l.link,
                  placeholder: text(lang, "linkUrl"),
                  onChange: function (e) { m.links[i].link = e.target.value; m.emit(); },
                }),
                hh("label", { className: "wbs-radio", title: text(lang, "setDefault") },
                  hh("input", {
                    type: "radio",
                    name: "wbs-default-link",
                    checked: m.defaultIdx === i,
                    onChange: function () { m.defaultIdx = i; m.emit(); },
                  }),
                  text(lang, "default"),
                ),
                hh("button", { type: "button", className: "wbs-mini", title: text(lang, "removeLink"), onClick: function () { m.removeLink(i); } }, hh(Icon, { name: "x", size: 13 })),
              );
            }),
            hh("button", { type: "button", className: "wbs-btn sm", onClick: function () { m.addLink(); } }, hh(Icon, { name: "plus", size: 13 }), text(lang, "addLink")),
          ));
      },
      validate: function () { return str(m.name).trim() ? "" : text(lang, "requiredName"); },
    },
    {
      key: "dirs", label: text(lang, "step2"), field: "dir-list",
      render: function (hh) {
        return hh("div", { className: "wbs-field" },
          hh("div", { className: "wbs-label" }, text(lang, "chooseDirs")),
          !m.flatDirs.length ? hh("div", { className: "wbs-note" }, text(lang, "noDirs")) : hh("div", { className: "wbs-dirlist", "data-field": "dir-list" },
            m.flatDirs.map(function (item) {
              var id = str(item.node.id);
              return hh("label", { key: id, className: "wbs-dircheck", style: { paddingLeft: 6 + item.depth * 16 } },
                hh("input", { type: "checkbox", checked: m.dirIds.indexOf(id) >= 0, onChange: function () { m.toggleDir(id); } }),
                hh("span", null, item.node.name),
              );
            }),
          ),
          hh("div", { className: "wbs-note", style: { marginTop: 8 } }, "站点可同时挂在多个目录下；列表只显示直接挂在该目录的站点，不含子目录。"),
        );
      },
      validate: function () { return m.dirIds.length ? "" : text(lang, "requiredDirs"); },
    },
    tagOn ? {
      key: "tags", label: text(lang, "step3"), optional: true, field: "tag-search",
      render: function (hh) {
        return hh("div", { className: "wbs-field" },
          hh("div", { className: "wbs-label" }, text(lang, "chooseTags")),
          m.tags.length ? hh("div", { className: "wbs-chips" }, m.tags.map(function (t) {
            return hh("span", { className: "wbs-chip", key: t.id }, t.name,
              hh("button", { type: "button", onClick: function () { m.toggleTag(t); }, title: text(lang, "remove") }, hh(Icon, { name: "x", size: 12 })));
          })) : hh("div", { className: "wbs-note" }, "暂未选择标签"),
          hh("div", { className: "wbs-tagsearch", style: { marginTop: 10 } },
            hh("input", {
              className: "wbs-input",
              "data-field": "tag-search",
              value: m.tagQuery,
              placeholder: text(lang, "tagSearch"),
              onChange: function (e) { m.setTagQuery(e.target.value); },
            }),
          ),
          hh("div", { className: "wbs-tagresults" }, m.tagResults.length ? m.tagResults.map(function (t) {
            var on = m.tags.some(function (x) { return x.id === t.id; });
            return hh("button", { key: t.id, type: "button", className: "wbs-tagresult" + (on ? " on" : ""), onClick: function () { m.toggleTag(t); } },
              hh(Icon, { name: on ? "check" : "plus", size: 12 }),
              hh("span", null, t.name),
            );
          }) : hh("div", { className: "wbs-note", style: { padding: 6 } }, text(lang, "noTags"))),
          hh("div", { className: "wbs-note", style: { marginTop: 8 } }, "标签由标签子插件提供，可多选。"),
        );
      },
      validate: function () { return ""; },
    } : null,
  ].filter(Boolean);

  m.toggleDir = function (id) {
    if (m.dirIds.indexOf(id) >= 0) m.dirIds = m.dirIds.filter(function (x) { return x !== id; });
    else m.dirIds = m.dirIds.concat([id]);
    m.emit();
  };
  m.toggleTag = function (tag) {
    if (m.tags.some(function (x) { return x.id === tag.id; })) m.tags = m.tags.filter(function (x) { return x.id !== tag.id; });
    else m.tags = m.tags.concat([tag]);
    m.emit();
  };
  m.addLink = function () { m.links = m.links.concat([{ description: "", link: "" }]); m.emit(); };
  m.removeLink = function (index) {
    var next = m.links.filter(function (_, i) { return i !== index; });
    m.links = next.length ? next : [{ description: "", link: "" }];
    if (m.defaultIdx === index) m.defaultIdx = 0;
    else if (m.defaultIdx > index) m.defaultIdx = m.defaultIdx - 1;
    m.emit();
  };
  m.setTagQuery = function (v) {
    m.tagQuery = v;
    m.emit();
    if (timer) clearTimeout(timer);
    if (!tagOn) return;
    timer = setTimeout(function () {
      timer = null;
      callApi(api, "siteTags.search", { text: m.tagQuery, pageSize: 50 }).then(function (r) {
        m.tagResults = (r && r.records) || [];
        m.emit();
      }).catch(function () { m.tagResults = []; m.emit(); });
    }, 220);
  };

  // 未保存判定：与打开时那份快照逐字段比；排序后比较，拖动顺序不算改动。
  function snapshot() {
    return JSON.stringify({
      n: m.name,
      d: m.desc,
      l: m.links.map(function (l) { return [str(l.description), str(l.link)]; }),
      def: m.defaultIdx,
      dirs: m.dirIds.slice().sort(),
      tags: m.tags.map(function (t) { return str(t.id); }).sort(),
    });
  }
  var initial = snapshot();
  m.dirty = function () { return snapshot() !== initial; };

  m.payload = function () {
    var siteLinks = m.links.filter(function (l) {
      return str(l.link).trim() || str(l.description).trim();
    }).map(function (l, i) {
      return { description: str(l.description).trim(), link: str(l.link).trim(), isDefault: i === m.defaultIdx };
    });
    var body = {
      siteName: str(m.name).trim(),
      description: str(m.desc).trim(),
      siteLinks: siteLinks,
      dirIds: m.dirIds,
    };
    if (tagOn) body.tagIds = m.tags.map(function (t) { return t.id; });
    return body;
  };

  m.firstError = function () { return pickFirstError(m.steps); };

  m.goTo = function (i) {
    var max = Math.max(m.maxVisited, i);
    m.idx = Math.max(0, Math.min(m.steps.length - 1, i));
    m.maxVisited = Math.max(0, Math.min(m.steps.length - 1, max));
    m.emit();
  };

  // 下一步/保存：先校验当前步，出错就把首错文案留下来（整屏面板再据此定位字段）。
  m.next = function () {
    var step = m.steps[m.idx];
    var bad = step && step.validate ? step.validate() : "";
    if (bad) { m.error = bad; m.emit(); return; }
    m.error = "";
    if (m.idx < m.steps.length - 1) { m.goTo(m.idx + 1); return; }
    m.save();
  };

  m.save = function () {
    var bad = m.firstError();
    if (bad) {
      m.idx = bad.index;
      m.maxVisited = Math.max(m.maxVisited, bad.index);
      m.error = bad.message;
      m.emit();
      if (props.onLocate) props.onLocate(bad);
      return Promise.resolve(false);
    }
    m.saving = true;
    m.error = "";
    m.emit();
    var body = m.payload();
    var p = mode === "edit" && site
      ? callApi(api, "sites.update", Object.assign({ id: site.id }, body))
      : callApi(api, "sites.create", body);
    return p.then(function () {
      m.saving = false;
      m.emit();
      if (props.onSaved) props.onSaved();
      return true;
    }).catch(function (e) {
      m.saving = false;
      m.error = errText(e);
      m.emit();
      return false;
    });
  };

  m.destroy = function () {
    if (timer) clearTimeout(timer);
    listeners = [];
  };

  // 目录树与标签首屏：两个面板共用同一份数据来源。
  callApi(api, "siteNodes.tree").then(function (rows) {
    m.dirTree = rows || [];
    m.flatDirs = flattenTree(m.dirTree, 0);
    m.emit();
  }).catch(function (e) {
    m.error = errText(e);
    m.emit();
  });
  if (tagOn) m.setTagQuery("");

  return m;
}

// 订阅模型变化：正文与底栏各订阅一次，改一个字段两边同时刷新。
function useWatch(model) {
  var st = React.useState(0);
  var bump = st[1];
  React.useEffect(function () {
    return model.subscribe(function () { bump(function (n) { return n + 1; }); });
  }, []);
  return model;
}

module.exports = { createFormModel: createFormModel, useWatch: useWatch };
