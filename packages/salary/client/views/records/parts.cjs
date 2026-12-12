"use strict";
var NF = require("../../../../lib/number-field.cjs");
var SS = require("../../../../lib/scroll-strip.cjs");
var SB = require("../../../../lib/sticky-bar.cjs");
/**
 * 记录页的档位无关部件：按月分组表格、卡片流、工具条、顶栏、详情内容、空态与骨架。
 *
 * 这些部件不知道自己在哪个尺寸段，也不做任何宽度判断：列数、卡片列数由调用它的形态壳
 * 通过 className 决定。金额列统一右对齐并带 tabular-nums（样式在 ui/styles.cjs），
 * 各档只改像素与列数，不改金额的排版口径。
 */

/** 按月分组并按发薪月倒序；表格与卡片流共用同一份分组结果。 */
function monthGroups(items) {
  var groups = {};
  items.forEach(function (item) {
    var period = String(item.payDate).slice(0, 7);
    (groups[period] = groups[period] || []).push(item);
  });
  return { groups: groups, periods: Object.keys(groups).sort().reverse() };
}

var COLUMNS = {
  full: [
    { key: "payDate", label: "发薪日", className: "left", render: function (h, C, F, item) { return h("span", { className: "wbsal-date" }, h("b", null, String(item.payDate).slice(5)), h("span", null, F.weekday(item.payDate))); } },
    { key: "cycle", label: "结算", className: "left wbsal-c-cycle", render: function (h, C, F, item) { return h("span", null, h(C.Pill, { h: h, kind: item.cycle === "daily" ? "warn" : "ok" }, item.cycle === "daily" ? "日结" : "月结"), h("div", { className: "wbsal-muted" }, item.incomePeriod ? F.monthLabel(item.incomePeriod) : "未归属")); } },
    { key: "employmentType", label: "用工类型", className: "left wbsal-c-emp", render: function (h, C, F, item) { return h(C.Pill, { h: h, kind: item.employmentType === "regular" ? "ok" : item.employmentType === "probation" ? "warn" : "" }, F.employmentLabel(item.employmentType)); } },
    { key: "netPay", label: "实发", className: "wbsal-c-net", render: function (h, C, F, item) { return h("span", { className: "wbsal-net" }, F.money(item.netPay)); } },
    { key: "grossPay", label: "应发", className: "wbsal-opt", render: function (h, C, F, item) { return F.money(item.grossPay); } },
    { key: "social", label: "社保公积金", className: "wbsal-opt hide-md", render: function (h, C, F, item) { return F.money(F.sumValues(item, F.SOCIAL_KEYS)); } },
    { key: "incomeTax", label: "个税", className: "hide-md", render: function (h, C, F, item) { return F.money(item.incomeTax); } },
    { key: "caret", label: "", className: "", render: function (h) { return h("span", { className: "wbsal-caret" }, "›"); } },
  ],
  mid: [
    { key: "payDate", label: "发薪日", className: "left", render: function (h, C, F, item) { return h("span", { className: "wbsal-date" }, h("b", null, String(item.payDate).slice(5)), h("span", null, F.weekday(item.payDate))); } },
    { key: "cycle", label: "结算", className: "left wbsal-c-cycle", render: function (h, C, F, item) { return h("span", null, h(C.Pill, { h: h, kind: item.cycle === "daily" ? "warn" : "ok" }, item.cycle === "daily" ? "日结" : "月结"), h("div", { className: "wbsal-muted" }, item.incomePeriod ? F.monthLabel(item.incomePeriod) : "未归属")); } },
    { key: "employmentType", label: "用工类型", className: "left wbsal-c-emp", render: function (h, C, F, item) { return h(C.Pill, { h: h, kind: item.employmentType === "regular" ? "ok" : item.employmentType === "probation" ? "warn" : "" }, F.employmentLabel(item.employmentType)); } },
    { key: "netPay", label: "实发", className: "wbsal-c-net", render: function (h, C, F, item) { return h("span", { className: "wbsal-net" }, F.money(item.netPay)); } },
    { key: "grossPay", label: "应发", className: "wbsal-opt", render: function (h, C, F, item) { return F.money(item.grossPay); } },
    { key: "caret", label: "", className: "", render: function (h) { return h("span", { className: "wbsal-caret" }, "›"); } },
  ],
  short: [
    { key: "payDate", label: "发薪日", className: "left", render: function (h, C, F, item) { return h("span", { className: "wbsal-date" }, h("b", null, String(item.payDate).slice(5)), h("span", null, F.weekday(item.payDate))); } },
    { key: "netPay", label: "实发", className: "wbsal-c-net", render: function (h, C, F, item) { return h("span", { className: "wbsal-net" }, F.money(item.netPay)); } },
    { key: "grossPay", label: "应发", className: "wbsal-opt", render: function (h, C, F, item) { return F.money(item.grossPay); } },
    { key: "incomeTax", label: "个税", className: "wbsal-opt", render: function (h, C, F, item) { return F.money(item.incomeTax); } },
    { key: "caret", label: "", className: "", render: function (h) { return h("span", { className: "wbsal-caret" }, "›"); } },
  ],
};

/** 表格：列集合由 cols（"full" | "mid" | "short"）决定，行点击展开内联详情。 */
function table(h, C, F, opts) {
  var cols = COLUMNS[opts.columns] || COLUMNS.full;
  return h("div", { className: "wbsal-months" }, opts.periods.map(function (period) {
    var rows = opts.groups[period];
    var sum = rows.reduce(function (acc, item) { return acc + (Number(item.netPay) || 0); }, 0);
    return h("section", { key: period },
      h("div", { className: "wbsal-month" },
        h("div", { className: "wbsal-month-title" },
          h("strong", null, F.monthLabel(period)),
          h("span", null, "发薪月 · " + rows.length + " 笔")),
        h("div", { className: "wbsal-month-total" }, "实发合计", h("b", null, F.money(sum)))),
      h("div", { className: "wbsal-table-wrap" },
        h("table", { className: "wbsal-table" },
          h("thead", null, h("tr", null, cols.map(function (col) {
            return h("th", { key: col.key, className: col.className }, col.label);
          }))),
          h("tbody", null, rows.map(function (item) {
            var expanded = opts.openId === item.id;
            return [
              h("tr", {
                key: item.id,
                className: "wbsal-record-row" + (expanded ? " open" : ""),
                onClick: function () { opts.onToggle(item.id); },
              }, cols.map(function (col) {
                return h("td", { key: col.key, className: col.className }, col.render(h, C, F, item));
              })),
              expanded
                ? h("tr", { key: item.id + "-detail" }, h("td", { className: "wbsal-detail-cell", colSpan: cols.length }, detail(h, C, F, item, opts)))
                : null,
            ];
          })))));
  }));
}

/** 卡片流：窄档一列、紧凑档两列（.wbsal-cards-2），由壳加类名，不在这里量宽度。 */
function cards(h, C, F, opts) {
  return h("div", { className: "wbsal-cards-wrap" + (opts.className ? " " + opts.className : "") }, opts.periods.map(function (period) {
    var rows = opts.groups[period];
    var sum = rows.reduce(function (acc, item) { return acc + (Number(item.netPay) || 0); }, 0);
    return h("section", { key: period, className: "wbsal-card-section" },
      h("div", { className: "wbsal-month" },
        h("div", { className: "wbsal-month-title" },
          h("strong", null, F.monthLabel(period)),
          h("span", null, "发薪月 · " + rows.length + " 笔")),
        h("div", { className: "wbsal-month-total" }, "实发合计", h("b", null, F.money(sum)))),
      h("div", { className: "wbsal-cards" }, rows.map(function (item) {
        return h("button", {
          key: item.id,
          type: "button",
          className: "wbsal-card-item",
          onClick: function () { opts.onOpen(item); },
          "aria-label": item.payDate + " " + F.money(item.netPay) + "，查看明细",
        },
          h("span", { className: "wbsal-card-main" },
            h("span", { className: "wbsal-card-net" }, F.money(item.netPay)),
            h("span", { className: "wbsal-card-sub" }, (item.cycle === "daily" ? "日结" : "月结") + " · " + F.employmentLabel(item.employmentType))),
          h("span", { className: "wbsal-card-arrow" }, "›"));
      })));
  }));
}

/** 宽/中/矮壳共用的一行工具条：年份、结算、用工、笔数、记账。 */
function wideToolbar(h, C, F, DS, opts) {
  var filter = opts.filter;
  function set(key, value) {
    var patch = {};
    patch[key] = value;
    opts.onFilter(patch);
  }
  return h("div", { className: "wbsal-toolbar" },
    h("div", { className: "wbsal-year" }, h(C.Field, { h: h, label: "年份" }, h(DS.Select, { className: "wbsal-input", value: filter.year, onChange: function (e) { set("year", e.target.value); } },
      opts.yearOptions.map(function (value) { return h("option", { key: value || "all", value: value }, value ? value + " 年" : "全部年份"); })))),
    h("div", { className: "wbsal-filter-field" }, h(C.Field, { h: h, label: "结算方式" }, h(DS.Select, { className: "wbsal-input", value: filter.cycle, onChange: function (e) { set("cycle", e.target.value); } },
      h("option", { value: "" }, "全部"), h("option", { value: "monthly" }, "月结"), h("option", { value: "daily" }, "日结")))),
    h("div", { className: "wbsal-filter-field" }, h(C.Field, { h: h, label: "用工类型" }, h(DS.Select, { className: "wbsal-input", value: filter.employmentType, onChange: function (e) { set("employmentType", e.target.value); } },
      h("option", { value: "" }, "全部"), F.EMPLOYMENT_TYPES.slice(1).map(function (t) { return h("option", { key: t.value, value: t.value }, t.label); })))),
    h("div", { className: "wbsal-toolbar-end" },
      h("span", { className: "wbsal-toolbar-count" }, "共 ", h("b", null, opts.total), " 笔"),
      h(C.Btn, { h: h, kind: "primary", onClick: opts.onCreate }, opts.createLabel || "记一笔")));
}

/** 紧凑/窄壳的顶栏：标题 + 年度按钮 + 更多；其余控件全部收进抽屉。 */
function topbar(h, C, opts) {
  return h("div", { className: "wbsal-topbar" },
    h("div", { className: "wbsal-topbar-title" }, opts.title),
    h(C.Btn, {
      h: h,
      className: "wbsal-topbar-year",
      onClick: opts.onYear,
      "aria-label": opts.yearAria || "选择年份",
    }, (opts.yearLabel || "全部年份") + " ▾"),
    h(C.Btn, {
      h: h,
      className: "wbsal-topbar-more",
      onClick: opts.onMore,
      "aria-label": "更多操作",
    }, "⋯"));
}

/** 详情内容：字段分组 + 汇总 + 元信息 + 编辑/删除；表格展开与抽屉共用。 */
function detail(h, C, F, item, opts) {
  var blocks = F.GROUPS.map(function (group) {
    return h("div", { key: group.id, className: "wbsal-detail-block" },
      h("div", { className: "wbsal-group-title" }, group.title),
      h("div", { className: "wbsal-fields" }, group.keys.map(function (key) {
        return h("div", { key: key }, h("span", null, F.LABELS[key]), h("b", null, F.money(item[key])));
      })));
  });
  blocks.push(h("div", { key: "sum", className: "wbsal-detail-block" },
    h("div", { className: "wbsal-group-title" }, "汇总"),
    h("div", { className: "wbsal-fields" },
      h("div", { className: "wbsal-field-sum" }, h("span", null, "应发税前"), h("b", null, F.money(item.grossPay))),
      h("div", { className: "wbsal-field-sum" }, h("span", null, "社保公积金"), h("b", null, F.money(F.sumValues(item, F.SOCIAL_KEYS)))),
      h("div", { className: "wbsal-field-sum" }, h("span", null, "个税+税后"), h("b", null, F.money(F.sumValues(item, F.TAX_KEYS)))),
      h("div", { className: "wbsal-field-sum" }, h("span", null, "实发工资"), h("b", null, F.money(item.netPay))))));
  return h("div", { className: "wbsal-detail" + (opts && opts.detailClass ? " " + opts.detailClass : "") },
    blocks,
    h("div", { className: "wbsal-detail-foot" },
      h("div", { className: "wbsal-muted" },
        "用工类型：" + F.employmentLabel(item.employmentType) + " · 结算方式：" + (item.cycle === "daily" ? "日结" : "月结") + " · 工资所属期：" + (item.incomePeriod ? F.monthLabel(item.incomePeriod) : "未归属") + " · " +
        (item.note ? "备注：" + item.note + " · " : "") + "更新于 " + C.fmtTime(item.updatedAt, opts && opts.lang)),
      h("div", { className: "wbsal-detail-actions" },
        h(C.Btn, { h: h, onClick: function () { opts.onEdit(item); } }, "编辑"),
        opts.confirmId === item.id
          ? h("span", { className: "wbsal-confirm" },
            h("span", { className: "wbsal-danger" }, "确认删除？"),
            h(C.Btn, { h: h, kind: "danger", onClick: function () { opts.onRemove(item.id); } }, "删除"),
            h(C.Btn, { h: h, kind: "ghost", onClick: function () { opts.onCancelConfirm(); } }, "取消"))
          : h(C.Btn, { h: h, kind: "danger", onClick: function () { opts.onConfirm(item.id); } }, "删除"))));
}

function skeleton(h) {
  return h("div", { className: "wbsal-skeleton", role: "status", "aria-busy": "true" },
    [0, 1, 2].map(function (index) { return h("div", { key: index, className: "wbsal-skeleton-row" }); }),
    h("span", { className: "wbsal-sr-only" }, "加载中…"));
}

function errorBlock(h, C, error, onRetry) {
  return h("div", { className: "wbsal-error" },
    h(C.Notice, { h: h, kind: "error", text: error }),
    h(C.Btn, { h: h, onClick: onRetry }, "重试"));
}

function emptyBlock(h, C, icons, opts) {
  return h("div", { className: "wbsal-empty" },
    h("div", null, opts.hasFilter ? "这个筛选条件下没有记录" : "还没有工资记录，先记一笔"),
    h("div", { className: "wbsal-empty-actions" },
      opts.hasFilter
        ? h(C.Btn, { h: h, onClick: opts.onClear }, "清除筛选")
        : null,
      h(C.Btn, { h: h, kind: "primary", onClick: opts.onCreate }, icons.label("plus", "记账", { short: true }))));
}


/** 月份键：YYYY-MM-DD 或 YYYY-MM 一律取前 7 位。 */
function monthKeyOf(value) {
  return String(value || "").slice(0, 7);
}

/** 一组记录里最近的发薪月；没有记录时返回空串。 */
function latestMonthKey(items) {
  var latest = "";
  (items || []).forEach(function (item) {
    var key = monthKeyOf(item.payDate);
    if (key > latest) latest = key;
  });
  return latest;
}

/** 某一年的 12 个月汇总：收入 = 应发，支出 = 社保 + 个税 + 税后扣除，结余 = 实发。 */
function monthRows(items, year, F) {
  var rows = [];
  var index = {};
  for (var m = 1; m <= 12; m += 1) {
    var key = String(year) + "-" + (m < 10 ? "0" + m : String(m));
    var row = { key: key, label: m + "月", count: 0, gross: 0, deduct: 0, net: 0 };
    rows.push(row);
    index[key] = row;
  }
  (items || []).forEach(function (item) {
    var row = index[monthKeyOf(item.payDate)];
    if (!row) return;
    row.count += 1;
    row.gross += F.num(item.grossPay);
    row.deduct += deductOf(item, F);
    row.net += F.num(item.netPay);
  });
  rows.forEach(function (row) {
    row.gross = Math.round(row.gross * 100) / 100;
    row.deduct = Math.round(row.deduct * 100) / 100;
    row.net = Math.round(row.net * 100) / 100;
  });
  return rows;
}

/** 支出的成分口径：社保四项 + 个税 + 税后扣除。 */
function deductOf(item, F) {
  return F.sumValues(item, F.SOCIAL_KEYS.concat(F.TAX_KEYS));
}

/** 一个月的三数合计。 */
function summaryOf(items, F) {
  var sum = { count: 0, gross: 0, deduct: 0, net: 0 };
  (items || []).forEach(function (item) {
    sum.count += 1;
    sum.gross += F.num(item.grossPay);
    sum.deduct += deductOf(item, F);
    sum.net += F.num(item.netPay);
  });
  sum.gross = Math.round(sum.gross * 100) / 100;
  sum.deduct = Math.round(sum.deduct * 100) / 100;
  sum.net = Math.round(sum.net * 100) / 100;
  return sum;
}

/** 按发薪日分组，日期倒序；日分组头与卡片共用。 */
function dayGroups(items) {
  var map = {};
  var order = [];
  (items || []).forEach(function (item) {
    var date = String(item.payDate);
    if (!map[date]) {
      map[date] = [];
      order.push(date);
    }
    map[date].push(item);
  });
  order.sort().reverse();
  return order.map(function (date) { return { date: date, items: map[date] }; });
}

/** 月份条：左右箭头 + 横滑（scroll-strip）；只承担切月，不是主结构。 */
function monthStrip(h, React, C, F, opts) {
  var hostRef = React.useRef ? React.useRef(null) : { current: null };
  // 选中月滚进视野中间：月份条有 12 格，不居中就看不出当前在哪个月。
  React.useEffect(function () {
    var host = hostRef.current;
    if (!host || !host.querySelector) return;
    var active = host.querySelector("[data-active='1']");
    if (!active) return;
    // 等一帧再滚：首帧的 clientWidth 还是 0，直接算 scrollLeft 会落空。
    var next = typeof requestAnimationFrame === "function"
      ? requestAnimationFrame
      : function (fn) { fn(); };
    next(function () {
      var inner = host.querySelector(".wbstrip-inner");
      if (!inner) return;
      var left = active.offsetLeft - (inner.clientWidth - active.offsetWidth) / 2;
      if (typeof inner.scrollLeft === "number") inner.scrollLeft = Math.max(0, left);
    });
  }, [opts.month]);
  return h("div", { className: "wbsal-v2-months" },
    h("button", {
      type: "button", className: "wbsal-v2-step", onClick: function () { opts.onStep(-1); }, "aria-label": "上一月",
    }, "‹"),
    h("div", { className: "wbsal-v2-months-strip", ref: hostRef },
      h(SS.ScrollStrip, { h: h, React: React, label: "按发薪月切换" },
        (opts.months || []).map(function (row) {
          var active = row.key === opts.month;
          return h("button", {
            key: row.key,
            type: "button",
            className: "wbstrip-chip wbsal-v2-month" + (active ? " is-active" : "") + (row.count ? "" : " is-empty"),
            "data-month": row.key,
            "data-active": active ? "1" : undefined,
            "aria-pressed": active ? "true" : "false",
            onClick: function () { opts.onPick(row.key); },
          }, row.label, row.count ? h("em", { className: "wbsal-v2-month-n" }, String(row.count)) : null);
        }))),
    h("button", {
      type: "button", className: "wbsal-v2-step", onClick: function () { opts.onStep(1); }, "aria-label": "下一月",
    }, "›"));
}

/** 当月三数：收入 / 支出 / 结余，金额右对齐等宽数字。 */
function summaryBar(h, C, F, opts) {
  var sum = opts.summary || { gross: 0, deduct: 0, net: 0 };
  function cell(kind, label, value) {
    return h("div", { className: "wbsal-v2-sum-cell wbsal-v2-sum-" + kind, "data-kind": kind },
      h("span", { className: "wbsal-v2-sum-label" }, label),
      h("b", { className: "wbsal-v2-sum-value" }, F.money(value)));
  }
  return h("div", { className: "wbsal-v2-sum", role: "group", "aria-label": (opts.monthLabel || "") + "金额汇总" },
    cell("gross", "收入", sum.gross),
    cell("deduct", "支出", sum.deduct),
    cell("net", "结余", sum.net));
}

/** 窄/紧凑档的一行顶栏：标题 + 年份 + 筛选（带角标）+ 记一笔。 */
function v2Topbar(h, C, opts) {
  return h("div", { className: "wbsal-v2-top" },
    h("div", { className: "wbsal-v2-top-main" },
      h("h2", { className: "wbsal-v2-title" }, opts.title || "工资记录"),
      h("button", {
        type: "button", className: "wbsal-v2-year", onClick: opts.onYear, "aria-label": "选择年份",
      }, (opts.yearLabel || "全部年份") + " ▾")),
    h("div", { className: "wbsal-v2-top-actions" },
      h("button", {
        type: "button",
        className: "wbsal-v2-filter" + (opts.filterCount ? " is-on" : ""),
        onClick: opts.onFilter,
        "aria-label": opts.filterCount ? "筛选，已生效 " + opts.filterCount + " 项" : "筛选",
        "aria-expanded": opts.filterOpen ? "true" : "false",
      }, "筛选", opts.filterCount ? h("span", { className: "wbsal-v2-filter-n" }, String(opts.filterCount)) : null),
      opts.onCreate
        ? h(C.Btn, { h: h, kind: "primary", className: "wbsal-v2-create", onClick: opts.onCreate }, "记一笔")
        : null));
}

/**
 * 卡片展开区：日期 / 结算 / 用工 / 所属期 + 备注全文 + 实发直编 + 编辑/删除。
 * 就地展开，不弹层、不 push；应发只读（改它会与社保口径错位，走「编辑明细」）。
 */
function recordBody(h, C, F, item, opts) {
  var facts = [
    ["发薪日期", item.payDate],
    ["结算方式", item.cycle === "daily" ? "日结" : "月结"],
    ["用工类型", F.employmentLabel(item.employmentType)],
    ["工资所属期", item.incomePeriod ? F.monthLabel(item.incomePeriod) : "未归属"],
  ];
  return h("div", { className: "wbsal-v2-bill-body" },
    h("dl", { className: "wbsal-v2-facts" }, facts.map(function (pair) {
      return h("div", { key: pair[0], className: "wbsal-v2-fact" },
        h("dt", null, pair[0]),
        h("dd", null, pair[1]));
    })),
    item.note ? h("p", { className: "wbsal-v2-note-full" }, "备注：" + item.note) : null,
    h("div", { className: "wbsal-v2-edit" },
      h("span", { className: "wbsal-v2-edit-label" }, "实发金额"),
      h(NF.NumberField, {
        h: h,
        lang: opts.lang,
        value: F.fmtAmount(item.netPay),
        min: 0,
        step: 0.01,
        allowEmpty: false,
        unit: "元",
        wide: true,
        className: "wbsal-v2-edit-field",
        ariaLabel: "实发金额，按回车或移开焦点保存",
        hint: "非法金额会红字提示且不提交；应发与社保明细用「编辑明细」",
        onCommit: function (raw) { opts.onAmount(item.id, raw); },
        disabled: !!opts.saving,
      })),
    h("div", { className: "wbsal-v2-bill-actions" },
      h(C.Btn, { h: h, onClick: function () { opts.onEdit(item); } }, "编辑明细"),
      opts.confirmId === item.id
        ? h("span", { className: "wbsal-v2-confirm" },
          h("span", { className: "wbsal-danger" }, "确认删除？"),
          h(C.Btn, { h: h, kind: "danger", onClick: function () { opts.onRemove(item.id); } }, "删除"),
          h(C.Btn, { h: h, kind: "ghost", onClick: function () { opts.onCancelConfirm(); } }, "取消"))
        : h(C.Btn, { h: h, kind: "danger", onClick: function () { opts.onConfirm(item.id); } }, "删除")));
}

/** 账单卡：金额右对齐大字 + 类型图标 + 备注一行截断；点卡头就地展开。 */
function billCard(h, C, F, item, opts) {
  var expanded = opts.openId === item.id;
  // 没有备注时只用用工类型兜一行：两字在 320 宽也放得下，横滑截断留给真备注。
  var note = item.note ? item.note : F.employmentLabel(item.employmentType);
  return h("article", { className: "wbsal-v2-bill" + (expanded ? " is-open" : "") },
    h("button", {
      type: "button",
      className: "wbsal-v2-bill-head",
      onClick: function () { opts.onToggle(item.id); },
      "aria-expanded": expanded ? "true" : "false",
      "aria-label": item.payDate + " 实发 " + F.money(item.netPay) + " 元，点开看明细",
    },
      h("span", { className: "wbsal-v2-bill-icon" },
        h(opts.icons.Icon, { name: item.cycle === "daily" ? "calendar-days" : "wallet", size: 16 })),
      h("span", { className: "wbsal-v2-bill-note" }, note),
      h("span", { className: "wbsal-v2-bill-amount" }, F.money(item.netPay)),
      h("span", { className: "wbsal-v2-bill-caret", "aria-hidden": "true" }, expanded ? "▴" : "▾")),
    expanded ? recordBody(h, C, F, item, opts) : null);
}

/** 账单流：按日分组，组头是「10月15日 · 周三」。 */
function bills(h, C, F, opts) {
  return h("div", { className: "wbsal-v2-bills" + (opts.className ? " " + opts.className : "") }, (opts.days || []).map(function (day) {
    var month = monthKeyOf(day.date);
    var dateLabel = F.monthLabel(month).replace(/^\d+年/, "") + Number(day.date.slice(8)) + "日";
    return h("section", { key: day.date, className: "wbsal-v2-day" },
      h("div", { className: "wbsal-v2-day-head" },
        h("span", { className: "wbsal-v2-day-date" }, dateLabel),
        h("span", { className: "wbsal-v2-day-week" }, F.weekday(day.date))),
      h("div", { className: "wbsal-v2-day-bills" }, day.items.map(function (item) {
        return billCard(h, C, F, item, opts);
      })));
  }));
}

/** 表格行：760–899 与矮屏用，四/五列，行点开就地展开。 */
function v2Table(h, C, F, opts) {
  var items = opts.items || [];
  return h("div", { className: "wbsal-table-wrap wbsal-v2-table-wrap" },
    h("table", { className: "wbsal-table wbsal-v2-table" },
      h("thead", null, h("tr", null,
        h("th", { className: "left" }, "发薪日"),
        h("th", { className: "left" }, "结算"),
        h("th", { className: "left wbsal-v2-col-emp" }, "用工"),
        h("th", { className: "wbsal-c-net" }, "实发"),
        h("th", { className: "left wbsal-v2-col-note" }, "备注"))),
      h("tbody", null, items.map(function (item) {
        var expanded = opts.openId === item.id;
        return [
          h("tr", {
            key: item.id,
            className: "wbsal-record-row" + (expanded ? " open" : ""),
            onClick: function () { opts.onToggle(item.id); },
          },
            h("td", { className: "left" }, h("span", { className: "wbsal-date" },
              h("b", null, String(item.payDate).slice(5)), h("span", null, F.weekday(item.payDate)))),
            h("td", { className: "left" }, h(C.Pill, { h: h, kind: item.cycle === "daily" ? "warn" : "ok" }, item.cycle === "daily" ? "日结" : "月结")),
            h("td", { className: "left wbsal-v2-col-emp" }, F.employmentLabel(item.employmentType)),
            h("td", { className: "wbsal-c-net" }, h("span", { className: "wbsal-net" }, F.money(item.netPay))),
            h("td", { className: "left wbsal-v2-col-note" }, item.note || "")),
          expanded
            ? h("tr", { key: item.id + "-body" },
              h("td", { className: "wbsal-detail-cell", colSpan: 5 }, recordBody(h, C, F, item, opts)))
            : null,
        ];
      }))));
}

/**
 * 快捷记一笔底条：金额优先（数字键盘）+ 月结/日结分段 + 保存。
 * flow = "fixed"（窄档，贴在视口底）| "inline"（紧凑档，跟在内容流里）。
 */
function quickAdd(h, React, C, F, opts) {
  return h(SB.StickyBar, { h: h, React: React, flow: opts.flow || "fixed", tone: "accent", label: "快捷记一笔" },
    h("div", { className: "wbsal-v2-quick" },
      h(NF.NumberField, {
        h: h,
        lang: opts.lang,
        value: opts.amount,
        min: 0,
        step: 0.01,
        allowEmpty: true,
        wide: true,
        unit: "元",
        className: "wbsal-v2-quick-amount",
        ariaLabel: "到账金额",
        hint: opts.hint || "记到账金额；明细之后再补",
        onDraft: function (raw) { opts.onDraft(raw); },
      }),
      h("div", { className: "wbsal-v2-seg", role: "group", "aria-label": "结算方式" },
        [["monthly", "月结"], ["daily", "日结"]].map(function (option) {
          var on = (opts.cycle || "monthly") === option[0];
          return h("button", {
            key: option[0],
            type: "button",
            "aria-pressed": on ? "true" : "false",
            className: on ? "on" : "",
            onClick: function () { opts.onCycle(option[0]); },
          }, option[1]);
        })),
      h(C.Btn, { h: h, kind: "primary", className: "wbsal-v2-quick-save", onClick: opts.onSubmit, disabled: !!opts.saving }, opts.saving ? "保存中…" : "记一笔")));
}

module.exports = {
  COLUMNS: COLUMNS,
  monthGroups: monthGroups,
  table: table,
  cards: cards,
  wideToolbar: wideToolbar,
  topbar: topbar,
  detail: detail,
  skeleton: skeleton,
  errorBlock: errorBlock,
  emptyBlock: emptyBlock,
  monthKeyOf: monthKeyOf,
  latestMonthKey: latestMonthKey,
  monthRows: monthRows,
  summaryOf: summaryOf,
  dayGroups: dayGroups,
  monthStrip: monthStrip,
  summaryBar: summaryBar,
  v2Topbar: v2Topbar,
  recordBody: recordBody,
  bills: bills,
  v2Table: v2Table,
  quickAdd: quickAdd,
};
