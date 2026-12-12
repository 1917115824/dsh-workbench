// 任务统计视图：一次拉取 tasks.statsReport，区块化渲染。
var React = require("react");
var h = React.createElement;
var charts = require("../stats/charts.cjs");
// 模块级状态总线：node 测试直接 require；打包图里走渲染体内的延迟 require（views/stats/*.cjs 会反向
// require 本文件成环，esbuild 的 CJS interop 在求值期取半成品 exports 会踩空，函数体内取值才安全）。
var statsStore = null;
try { statsStore = require("../stats/store/index.cjs"); } catch (e) { /* 打包产物里可能成环，忽略 */ }
// 配置走宿主配置中心共享模块，插件不再保留自己的配置视图。
var configClient = require("../../../lib/config-client.cjs");
var recentColumns = require("../item/recent-columns.cjs");
var taskTitle = require("../stats/task-link.cjs");
var rankingName = require("../item/ranking-name.cjs");
var Heatmap = require("../stats/heatmap.cjs");
var Today = require("../stats/today.cjs");
var TimelineSection = require("../stats/timeline-section.cjs").TimelineSection;
var listState = require("../stats/list-state.cjs");
var NodeScopePicker = require("../stats/node-scope-picker.cjs");

var COPY = {
  zh: {
    title: "任务统计", range7: "近 7 天", range30: "近 30 天", range90: "近 90 天", range365: "近 1 年", rangeAll: "全部",
    secToday: "今日", secTodayNote: "服务端当日快照，不随上方时间范围变化；跟随上方任务节点范围",
    secHealth: "总体健康度", secHealthNote: "存量口径；「范围内」两项跟随时间范围",
    secActivity: "活动与趋势", secActivityNote: "事件趋势跟随时间范围，年度活动覆盖整年；两者都跟随任务节点范围",
    secDist: "分布", secDistNote: "当前存量结构，点柱形可下钻到记录页",
    secRisk: "风险", secRiskNote: "当前存量；账龄与清单同一口径",
    secRank: "排行", secRankNote: "按任务表 / 任务组 / 工作区聚合",
    refresh: "刷新", asOf: "截至", retry: "重试", loadFail: "统计服务未就绪，请升级插件后重试",
    rangeFrom: "起始日期", rangeTo: "终止日期", rangeClear: "清除自定义范围",
    rangeCustom: "自定义日期范围", rangeIncomplete: "请选择完整的起始与终止日期",
    rangeInvalid: "起始日期不能晚于终止日期",
    nodeScope: "任务节点", nodeScopeAll: "全部", nodeScopeSearch: "搜索任务组或任务表",
    nodeScopeEmpty: "没有匹配的任务节点", nodeScopeAria: "任务节点范围：作用于本页全部统计",
    nodeScopeTables: "{n} 张任务表", nodeScopeTreeFail: "节点树读取失败，已按「全部」统计",
    noDataScope: "所选任务节点下还没有任务。换一个节点，或在「记录」里创建任务",
    total: "总任务", active: "已开启", overdue: "逾期", completion: "完成率",
    dueToday: "今日到期", dueNext7: "未来 7 天到期", newInRange: "范围内新增", avgCycle: "平均完成周期",
    days: "天", current: "当前", inRange: "范围内", ofTotal: "占总量", ofActive: "占已开启",
    eventTrend: "事件趋势", eventTrendNote: "与年度活动同口径；按日 / 周 / 月分桶，目标按计划完成日期统计",
    publish: "发布", target: "目标", evShutdown: "关闭", evClaimed: "接取",
    created: "新增", done: "完成", due: "到期",
    status: "状态构成", statusNote: "当前存量",
    priority: "优先级分布", priorityNote: "当前存量；不含已关闭/已完成；点柱形查看任务",
    pickHint: "点击柱形查看对应任务",
    difficulty: "难度分布", difficultyNote: "当前存量；包含未设置", difficultyMissing: "未填难度 {n} 条", difficultyMissingLink: "查看并补齐难度",
    difficultyDimension: "难度分布口径", dimAll: "全部", dimDone: "完成", dimPublish: "发布", dimClaimed: "接取", dimShutdown: "关闭",
    difficultyNoteRange: "年度活动口径 {from} ~ {to}；包含未设置",
    aging: "逾期账龄", agingNote: "当前逾期任务",
    overdueList: "逾期清单", overdueNote: "按账龄降序",
    tables: "任务表排行", tablesNote: "按已开启 + 逾期权重",
    groups: "任务组排行", groupsNote: "一级任务组",
    workspaces: "工作区排行", workspacesNote: "存量口径；任务可挂多个工作区，各行合计可能大于任务总数",
    noWorkspaceRow: "未关联工作区", noWorkspaceNote: "正常状态：这些任务没有归属任何工作区", noWorkspacesEmpty: "还没有工作区，也没有未关联工作区的任务",
    colName: "名称", colTotal: "总数", colOpen: "已开启", colOverdue: "逾期", colDone: "已完成", colRate: "完成率",
    colTitle: "任务", colTarget: "计划完成", colAge: "逾期天数", colTable: "任务表",
    recentTasks: "最近任务", recentTasksNote: "切换维度查看最近发布 / 完成 / 关闭 / 接取的任务；接取维度也含已完成、已关闭任务的真实接取时间",
    recentTabPublish: "最近发布", recentTabDone: "最近完成", recentTabShutdown: "最近关闭", recentTabClaimed: "最近接取",
    recentPublish: "最近发布", recentPublishNote: "按发布日期倒序", noRecentPublish: "还没有发布的任务",
    recentDone: "最近完成", recentDoneNote: "按完成日期倒序", recentShutdown: "最近关闭", recentShutdownNote: "按关闭日期倒序",
    colDate: "日期", colOwner: "接取人·办结人", noRecentDone: "还没有已完成的任务", noRecentShutdown: "还没有已关闭的任务",
    noRecentClaimed: "还没有可查的接取记录（5.8.0 前完成或关闭的任务，接取时间曾被清空，可用刷新脚本按发布日期回填）",
    noOverdue: "没有逾期任务", noData: "还没有任务。在「记录」里创建后，这里会自动汇总",
    open: "已开启", claimed: "已接取", shutdown: "已关闭", restarted: "已重启",
  },
  en: {
    title: "Task stats", range7: "7 days", range30: "30 days", range90: "90 days", range365: "1 year", rangeAll: "All",
    secToday: "Today", secTodayNote: "Server-side snapshot for today; the range above does not affect it, the task node scope does",
    secHealth: "Health", secHealthNote: "Current stock; the two in-range figures follow the range above",
    secActivity: "Activity & trend", secActivityNote: "Event trend follows the range and the whole year for annual activity; both follow the task node scope",
    secDist: "Distribution", secDistNote: "Current stock; click a bar to list matching tasks",
    secRisk: "Risk", secRiskNote: "Current stock; aging and the overdue list share one scope",
    secRank: "Rankings", secRankNote: "Grouped by task table / group / workspace",
    refresh: "Refresh", asOf: "As of", retry: "Retry", loadFail: "Stats service not ready. Upgrade the plugin and retry.",
    rangeFrom: "Start date", rangeTo: "End date", rangeClear: "Clear custom range",
    rangeCustom: "Custom date range", rangeIncomplete: "Pick both start and end dates",
    rangeInvalid: "Start date must not be after end date",
    nodeScope: "Task node", nodeScopeAll: "All", nodeScopeSearch: "Search task groups or tables",
    nodeScopeEmpty: "No matching task node", nodeScopeAria: "Task node scope: applies to every figure on this page",
    nodeScopeTables: "{n} task tables", nodeScopeTreeFail: "Could not load the node tree; counting all tasks",
    noDataScope: "No tasks under the selected task node. Pick another node or create tasks in Tasks",
    total: "Tasks", active: "Active", overdue: "Overdue", completion: "Completion",
    dueToday: "Due today", dueNext7: "Due next 7d", newInRange: "New in range", avgCycle: "Avg cycle",
    days: "d", current: "Current", inRange: "In range", ofTotal: "of total", ofActive: "of active",
    eventTrend: "Event trend", eventTrendNote: "Same scope as annual activity; bucketed by day / week / month, target by planned date",
    publish: "Published", target: "Target", evShutdown: "Closed", evClaimed: "Claimed",
    created: "Created", done: "Done", due: "Due",
    status: "Status", statusNote: "Current",
    priority: "Priority", priorityNote: "Current; excludes closed/completed; click a bar to list tasks",
    pickHint: "Click a bar to list matching tasks",
    difficulty: "Difficulty", difficultyNote: "Current; includes unset", difficultyMissing: "{n} tasks without difficulty", difficultyMissingLink: "Review missing difficulty",
    difficultyDimension: "Difficulty scope", dimAll: "All", dimDone: "Done", dimPublish: "Published", dimClaimed: "Claimed", dimShutdown: "Closed",
    difficultyNoteRange: "Annual activity scope {from} ~ {to}; includes unset",
    aging: "Overdue aging", agingNote: "Current overdue",
    overdueList: "Overdue list", overdueNote: "Oldest first",
    tables: "Task tables", tablesNote: "Weighted by active + overdue",
    groups: "Task groups", groupsNote: "First-level groups",
    workspaces: "Workspaces", workspacesNote: "Current stock; a task can sit in several workspaces, so rows may add up to more than the total",
    noWorkspaceRow: "No workspace", noWorkspaceNote: "Normal state: these tasks belong to no workspace", noWorkspacesEmpty: "No workspaces and no tasks without one yet",
    colName: "Name", colTotal: "Total", colOpen: "Active", colOverdue: "Overdue", colDone: "Done", colRate: "Completion",
    colTitle: "Task", colTarget: "Target", colAge: "Days late", colTable: "Table",
    recentTasks: "Recent tasks", recentTasksNote: "Switch the dimension: recently published / completed / closed / claimed; claimed also lists finished tasks by their real claim time",
    recentTabPublish: "Published", recentTabDone: "Completed", recentTabShutdown: "Closed", recentTabClaimed: "Claimed",
    recentPublish: "Recently published", recentPublishNote: "Newest publication first", noRecentPublish: "No published tasks yet",
    recentDone: "Recently completed", recentDoneNote: "Newest completion first", recentShutdown: "Recently closed", recentShutdownNote: "Newest closure first",
    colDate: "Date", colOwner: "Claimed / closed by", noRecentDone: "No completed tasks yet", noRecentShutdown: "No closed tasks yet",
    noRecentClaimed: "No claim records yet (tasks finished before 5.8.0 lost their claim time; the refresh script can backfill it from the publish date)",
    noOverdue: "No overdue tasks", noData: "No tasks yet. Create one in Tasks and the summary appears here.",
    open: "Active", shutdown: "Closed", restarted: "Restarted",
  },
};

var RANGES = ["7d", "30d", "90d", "365d", "all"];

// 清单卡片的入参：缺键 → 能力降级提示；键存在但为空 → 真正的空态。
function listProps(data, key, lang, rest) {
  var st = listState.listState(data, key);
  return Object.assign({ rows: st.rows, missing: st.missing, missingText: listState.missingText(lang, key) }, rest);
}

// 优先级 0（已关闭/已完成）不画；难度未设置保留并提供补齐入口。
function visibleBins(list) {
  return (list || []).filter(function (b) { return !b.hidden; });
}

// 柱形点击→任务列表：单值桶直接映射成区间上下限，未设置桶走 difficultyMissing。
// 传空参数让 task-filter-model.navigation 走「全局范围」分支，顺带清掉表/组/关键词/标签/日期。
function priorityPicker(onNavigate) {
  if (typeof onNavigate !== "function") return null;
  return function (bin) {
    var n = Number(bin && bin.key);
    if (!Number.isInteger(n) || n < 1 || n > 10) return;
    onNavigate("tasks", { priorityMin: n, priorityMax: n });
  };
}

// 维度页签下的柱形跳转要带上同一事件区间，否则跳过去看到的数字会对不上。
function difficultyPicker(onNavigate, dimension, range) {
  if (typeof onNavigate !== "function") return null;
  return function (bin) {
    var key = bin && bin.key;
    if (key === "unset") { onNavigate("tasks", { difficultyMissing: true }); return; }
    var n = Number(key);
    if (!(n >= 0.5 && n <= 5)) return;
    if (!dimension || dimension === "all") {
      onNavigate("tasks", { difficultyMin: n, difficultyMax: n });
      return;
    }
    var params = { filterRoot: true, difficultyMin: n, difficultyMax: n };
    if (range && range.from && range.to) {
      params[dimension + "From"] = range.from;
      params[dimension + "To"] = range.to;
    }
    onNavigate("tasks", params);
  };
}

var CFG_FALLBACK = { "stats.range": "30d", "stats.top": 10, "stats.showKpi": true, "stats.recentPublishLimit": 10, "stats.recentDoneLimit": 10, "stats.recentShutdownLimit": 10, "stats.recentClaimedLimit": 10 };

function TasksStatsView(props) {
  // cfg 在入口取一次并透传：body 不再自挂 useConfig，保证「先 ready 再挂载 body」——
  // 否则 body 首帧会多占一个 hook 槽位，测试垫片里后续 useState 全部错位。
  var lang = props.lang === "en" ? "en" : "zh";
  var cfg = configClient.useConfig(props.api, "tasks", CFG_FALLBACK);
  if (!cfg.ready) {
    return h("div", { style: { padding: "48px", textAlign: "center", fontSize: "12.5px", opacity: .6 } }, lang === "en" ? "Loading…" : "载入中…");
  }
  // 形态变体是「一个尺寸段一个独立壳」：按宿主下发的 props.variant 分发到四壳之一，
  // 不读宽度、不量容器。取数与筛选状态在 stats/store.cjs 的模块级总线里，切壳重挂不重发请求。
  // node 测试沙箱没有 document、也不会真加载薄壳文件（require 被桩顶替），退化直渲宽档 body。
  // props.React 是渲染型测试垫片的显式注入标记：带它说明调用方要的是「就地展开渲染」，同样退化。
  // props.React 由 withProps 注册助手注入宿主共享表里的 react（宿主加载插件时已把组件挂进
  // reconciler 上下文）；沙箱里没有宿主、注入的是 null 或脚本垫片——两种情况都判「就地展开渲染」
  // 兼容路径，body 退回本模块顶层 require("react")。
  var injectedReact = props.React && typeof props.React.useState === "function" ? props.React : null;
  if (typeof document === "undefined" || !injectedReact) {
    return TasksStatsBody(Object.assign({}, props, { React: injectedReact || React, cfg: cfg.values, shellOpts: {} }));
  }
  // 真宿主浏览器：按 variant 挂对应薄壳（props.variant 缺失回落 wide——老宿主也走这条）。
  var Shell = props.variant === "narrow" ? require("./stats/narrow-shell.cjs")
    : props.variant === "compact" ? require("./stats/compact-shell.cjs")
      : props.variant === "mid" ? require("./stats/mid-shell.cjs")
        : require("./stats/wide-shell.cjs");
  return h(Shell, props);
}

function TasksStatsBody(props) {
  // 渲染型测试脚本注入 props.React 垫片；真宿主与老调用路径回落到模块顶 require("react")。
  // hooks 一律走 R；require("react") 只在宿主运行时可用，脚本桩环境顶替不掉时会拿到 null。
  var R = props.React || (React && React.useState ? React : globalThis.React);
  var lang = props.lang === "en" ? "en" : "zh";
  var t = COPY[lang];
  var api = props.api;
  var cfg = props.cfg || {};
  var cfgRange = RANGES.indexOf(cfg["stats.range"]) >= 0 ? cfg["stats.range"] : "30d";
  var cfgTop = Math.floor(Number(cfg["stats.top"]));
  if (!(cfgTop >= 5)) cfgTop = 10;
  if (cfgTop > 20) cfgTop = 20;
  var cfgSections = Array.isArray(cfg["stats.sections"]) ? cfg["stats.sections"] : null;
  function sectionOn(key) { return !cfgSections || cfgSections.indexOf(key) >= 0; }
  // makeCharts 首次调用即把 charts.css（含新壳级结构类 .wbt-stats-mid/compact/narrow）注入
  // #wbt-charts-css，无需再手动引 stylesFor。
  var ch = charts.makeCharts("wbt");
  // 取数与筛选状态订阅自模块级总线（stats/store/index.cjs）：四壳共享，切壳重挂不重置、不重发请求。
  var store = statsStore || require("../stats/store/index.cjs");
  // 只有一条状态路径：筛选状态与取数结果都在总线里，壳重挂零请求，测试用 store.reset() 隔离。
  var st = store.useSnapshot(R, store.bus);
  var range = st.range;
  // 难度分布口径：默认「全部」= 现有存量口径，切换只重取一次 statsReport。
  var dimension = st.dimension;
  // 「最近任务」卡的维度切换：只换行数据与空态，不写配置、不持久化。
  var recentType = st.recentType;
  var data = st.data;
  var err = st.error;
  var loading = st.loading;
  // 「任务节点」是作用于整页的全局范围：空串表示根节点「全部」，此时不传 nodeId，口径与旧版本完全一致。
  var nodeId = st.nodeId;
  var tree = st.tree;
  var treeFail = st.treeFail;
  var custom = st.custom;
  var todayD = new Date();
  var todayDay = todayD.getFullYear() + "-" + String(todayD.getMonth() + 1).padStart(2, "0") + "-" + String(todayD.getDate()).padStart(2, "0");
  var customFrom = custom && custom.from ? custom.from : "";
  var customTo = custom && custom.to ? custom.to : "";
  var customOk = !!(customFrom && customTo && customFrom <= customTo);
  var customHint = "";
  if (!customOk && (customFrom || customTo)) {
    customHint = customFrom && customTo ? t.rangeInvalid : t.rangeIncomplete;
  }

  function cfgLimit(key) {
    var n = Number(cfg[key]);
    if (!Number.isFinite(n)) return 10;
    return Math.max(1, Math.min(50, Math.floor(n)));
  }

  // cfg 派生参数每次现算：store 只持有用户可改的筛选，cfg 变化靠 extra 带进请求。
  function loadExtra() {
    return {
      top: cfgTop,
      recentPublishLimit: cfgLimit("stats.recentPublishLimit"),
      recentDoneLimit: cfgLimit("stats.recentDoneLimit"),
      recentShutdownLimit: cfgLimit("stats.recentShutdownLimit"),
      recentClaimedLimit: cfgLimit("stats.recentClaimedLimit"),
    };
  }
  function load(silent) { return store.load(api, loadExtra(), silent); }

  // 首次挂载取一次；后续切换（range/dimension/nodeId/custom）由 setter 直接触发重取。
  R.useEffect(function () {
    if (props.active === false) return;
    store.ensure(api, Object.assign({ range: cfgRange }, loadExtra()));
  }, [api]);
  R.useEffect(function () {
    if (st.loaded && props.active !== false) store.refresh(api, loadExtra());
  }, [dimension, nodeId, range, custom]);

  // 节点树只取一次；失败时降级成只有「全部」的选择器，不阻塞时间范围与其它统计。
  R.useEffect(function () {
    if (props.active === false || tree) return undefined;
    var alive = true;
    Promise.resolve()
      .then(function () { return api.call("taskNodes.tree", {}); })
      .then(function (r) {
        if (!alive) return;
        var payload = r && r.result !== undefined ? r.result : r;
        var nodes = payload && Array.isArray(payload.tree) ? payload.tree : Array.isArray(payload) ? payload : [];
        store.set({ tree: nodes, treeFail: false });
      })
      .catch(function () { if (alive) store.set({ tree: [], treeFail: true }); });
    return function () { alive = false; };
  }, [api, props.active, tree]);

  R.useEffect(function () {
    if (props.active === false || !api || typeof api.subscribe !== "function") return undefined;
    var timer = null;
    var pending = false;
    var off = api.subscribe(function (payload) {
      var ev = payload && payload.event;
      if (ev !== "tasks-changed" && ev !== "task-nodes-changed") return;
      if (typeof document !== "undefined" && document.visibilityState && document.visibilityState !== "visible") {
        pending = true;
        return;
      }
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { load(true); }, 800);
    });
    function onVisible() {
      if (typeof document !== "undefined" && document.visibilityState === "visible" && pending) {
        pending = false;
        load(true);
      }
    }
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisible);
    return function () {
      if (timer) clearTimeout(timer);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisible);
      if (typeof off === "function") off();
    };
  }, [api, props.active]);

  var options = RANGES.map(function (key) {
    return { key: key, label: t["range" + (key === "all" ? "All" : key.replace("d", ""))] };
  });
  // 壳注入的结构差异白名单（见 views/stats/*.cjs）：body 里只按声明开关，不读宽度。
  var opts = props.shellOpts || {};
  // 窄档逐项展开：口径说明留在折叠头，正文进来才渲染图表；今日与健康度不折（首屏结论）。
  // 折叠面板只在窄档需要：require 放进分支，宽档渲染不加载共享件（也免得别的测试桩被牵连）。
  var Disclosure = null;
  function part(key, title, note, body) {
    if (!opts.foldSections) return h(ch.Section, { key: key, title: title, note: note }, body);
    if (!Disclosure) Disclosure = require("../../../lib/disclosure.cjs").createDisclosure(React).Disclosure;
    return h(Disclosure, { key: key, title: title, meta: note, stacked: true, className: "wbt-fold", attrs: { "data-section": key } },
      h(ch.Section, { bare: true }, body));
  }

  // 页面按「先结论后明细」分区：今日 → 健康度 → 活动 → 分布 → 风险 → 排行 → 明细。
  // 分区只承担视觉与读屏层级，区块开关仍是卡片粒度的 stats.sections。
  var children = [];
  var totals = data ? data.totals || {} : {};
  var rates = data ? data.rates || {} : {};
  var b = data ? data.breakdowns || {} : {};

  if (!data && loading) children.push(h(ch.Skeleton, { key: "sk" }));
  if (!data && !loading && err) {
    children.push(h(ch.Card, { key: "err", span: 12 }, h(ch.Empty, { text: t.loadFail })));
  }

  // ① 今日：服务端当日快照，独立于存量与上方时间范围；存量归零时也照常显示。
  if (data) {
    children.push(h(ch.Section, { key: "today", title: t.secToday, note: t.secTodayNote },
      data.today ? h(Today, { today: data.today, lang: lang }) : null));
  }

  if (data && totals.total === 0) {
    children.push(h(ch.Card, { key: "empty", span: 12 }, h(ch.Empty, { text: nodeId ? t.noDataScope : t.noData })));
  }

  if (data && totals.total > 0) {
    // ② 健康度：4 张核心指标给足字号，4 张次级指标收一行，避免 8 张 KPI 抢同一层视觉重量。
    if (cfg["stats.showKpi"] !== false) {
      children.push(h(ch.Section, { key: "health", title: t.secHealth, note: t.secHealthNote }, [
        h("div", { key: "kpiMain", className: "wbt-kpis wbt-kpis-main" },
          h(ch.Kpi, { label: t.total, value: totals.total, hint: t.current, size: "lg", lang: lang }),
          h(ch.Kpi, { label: t.active, value: totals.active, hint: t.ofTotal + " " + ch.pct(totals.total ? totals.active / totals.total : 0), size: "lg", lang: lang }),
          h(ch.Kpi, { label: t.overdue, value: totals.overdue, hint: t.ofActive + " " + ch.pct(rates.overdue), tone: totals.overdue > 0 ? "danger" : "", size: "lg", lang: lang }),
          h(ch.Kpi, { label: t.completion, value: ch.pct(rates.completion), hint: totals.done + " / " + totals.total, tone: "ok", size: "lg", lang: lang }),
        ),
        h("div", { key: "kpiSub", className: "wbt-kpis wbt-kpis-sub" },
          h(ch.Kpi, { label: t.dueToday, value: totals.dueToday, hint: t.current, tone: totals.dueToday > 0 ? "warn" : "", size: "sm", lang: lang }),
          h(ch.Kpi, { label: t.dueNext7, value: totals.dueNext7, hint: t.current, size: "sm", lang: lang }),
          h(ch.Kpi, { label: t.newInRange, value: totals.newInRange, hint: t.inRange, size: "sm", lang: lang }),
          h(ch.Kpi, { label: t.avgCycle, value: rates.avgCycleDays === null || rates.avgCycleDays === undefined ? "—" : rates.avgCycleDays, unit: t.days, hint: t.inRange, size: "sm", lang: lang }),
        ),
      ]));
    }

    // ③ 活动与趋势：事件趋势跟随时间范围；年度活动热力图按整年，两者同口径同配色。
    var activity = [];
    if (sectionOn("eventTrend")) {
      activity.push(h(ch.Card, { key: "eventTrend", span: 12, title: t.eventTrend, note: t.eventTrendNote },
        h(ch.Trend, {
          data: data.eventTrend || [], lang: lang,
          // 顺序按用户要求：发布 → 目标 → 接取 → 关闭 → 完成；
          // 颜色跟着含义走不跟着位置走（换序不换色），否则读者要重新认一遍颜色。
          series: [
            { key: "publish", label: t.publish, color: ch.colors[0] },
            { key: "target", label: t.target, color: ch.colors[5] },
            { key: "claimed", label: t.evClaimed, color: ch.colors[2] },
            { key: "shutdown", label: t.evShutdown, color: ch.colors[3] },
            { key: "done", label: t.done, color: ch.colors[1] },
          ],
        })));
    }
    activity.push(h(Heatmap, { key: "heatmap", api: api, lang: lang, active: props.active, nodeId: nodeId, onNavigate: props.onNavigate }));
    children.push(part("activity", t.secActivity, t.secActivityNote, activity));

    // ④ 分布：状态 / 优先级 / 难度三张结构图等宽一行。
    var dist = [];
    if (sectionOn("status")) {
      var statusData = (b.status || []).filter(function (s) { return Object.prototype.hasOwnProperty.call(ch.statusColors, s.key); }).map(function (s) {
        return { key: s.key, label: String(s.key) === "0" ? t.open : String(s.key) === "1" ? t.shutdown : String(s.key) === "4" ? t.claimed : t.colDone, count: s.count, color: ch.statusColors[s.key] };
      });
      var statusTotal = statusData.reduce(function (sum, s) { return sum + Number(s.count || 0); }, 0);
      dist.push(h(ch.Card, { key: "status", span: 4, title: t.status, note: t.statusNote },
        h(ch.Donut, {
          legendBottom: !!opts.donutLegendBottom,
          data: statusData,
          total: statusTotal, lang: lang, centerLabel: t.total,
          aria: t.total + " " + statusTotal + "; " + statusData.map(function (s) { return s.label + " " + s.count; }).join("; "),
        })));
    }
    if (sectionOn("priority")) {
      dist.push(h(ch.Card, { key: "priority", span: 4, title: t.priority, note: t.priorityNote },
        h(ch.Histogram, { data: visibleBins(b.priority), lang: lang, height: opts.histHeight, color: ch.colors[0], onSelect: priorityPicker(props.onNavigate), selectHint: lang === "en" ? "click to list" : "点击查看任务" })));
    }
    if (sectionOn("difficulty")) {
      var missingBin = (b.difficulty || []).find(function (bin) { return bin.key === "unset"; });
      var dims = [["all", t.dimAll], ["done", t.dimDone], ["publish", t.dimPublish], ["claimed", t.dimClaimed], ["shutdown", t.dimShutdown]];
      var rangeBox = data.range || {};
      var diffNote = dimension === "all" ? t.difficultyNote
        : t.difficultyNoteRange.replace("{from}", String(rangeBox.from || "")).replace("{to}", String(rangeBox.to || ""));
      dist.push(h(ch.Card, { key: "difficulty", span: 4, title: t.difficulty, note: diffNote },
        h("div", { className: "wbt-dims", role: "tablist", "aria-label": t.difficultyDimension },
          dims.map(function (item) {
            return h("button", {
              key: item[0], type: "button", role: "tab", className: "wbt-dims-tab",
              "aria-selected": dimension === item[0],
              onClick: function () { store.setDimension(api, item[0], loadExtra()); },
            }, item[1]);
          })),
        h(ch.Histogram, { height: opts.histHeight, data: (b.difficulty || []).map(function (bin) { return bin.key === "unset" ? Object.assign({}, bin, { label: lang === "en" ? "Unset" : "未设置" }) : bin; }), lang: lang, color: ch.colors[4], onSelect: difficultyPicker(props.onNavigate, dimension, dims.length ? (data.range || null) : null), selectHint: lang === "en" ? "click to list" : "点击查看任务" }),
        h("p", null, t.difficultyMissing.replace("{n}", String(missingBin ? missingBin.count : 0)), " ",
          typeof props.onNavigate === "function" ? h("button", { type: "button", className: "wbt-btn ghost", onClick: function () { props.onNavigate("tasks", { difficultyMissing: true }); } }, t.difficultyMissingLink) : null)));
    }
    children.push(part("distribution", t.secDist, t.secDistNote, dist));

    // ⑤ 风险：逾期账龄与逾期清单并排，方便一眼对上「多老了」和「是哪些」。
    var risk = [];
    if (sectionOn("aging")) {
      risk.push(h(ch.Card, { key: "aging", span: 6, title: t.aging, note: t.agingNote },
        h(ch.Histogram, { data: data.aging || [], lang: lang, height: opts.histHeight, color: ch.colors[2] })));
    }
    if (sectionOn("overdue")) {
      risk.push(h(ch.Card, { key: "overdue", span: 6, title: t.overdueList, note: t.overdueNote },
        h(ch.DataTable, listProps(data, "overdue", lang, {
          lang: lang, empty: t.noOverdue,
          columns: [
            { key: "title", label: t.colTitle, render: taskTitle(lang, props.onNavigate) },
            { key: "targetDate", label: t.colTarget },
            { key: "daysOverdue", label: t.colAge, num: true },
            { key: "tableTitle", label: t.colTable },
          ],
        }))));
    }
    children.push(part("risk", t.secRisk, t.secRiskNote, risk));

    // ⑥ 排行：任务表与任务组并排，工作区整行（一行一句口径说明，窄屏也不挤）。
    var rank = [];
    if (sectionOn("tables")) {
      rank.push(h(ch.Card, { key: "tables", span: 6, title: t.tables, note: t.tablesNote },
        h(ch.DataTable, {
          rows: (data.rankings && data.rankings.tables) || [], lang: lang,
          columns: [
            rankingName(t, lang, props.onNavigate, "table"),
            { key: "total", label: t.colTotal, num: true, className: "wbt-c-total" },
            { key: "open", label: t.colOpen, num: true, className: "wbt-c-open" },
            { key: "overdue", label: t.colOverdue, num: true },
            { key: "completion", label: t.colRate, num: true, render: function (r) { return ch.pct(r.completion); } },
          ],
        })));
    }
    if (sectionOn("groups")) {
      rank.push(h(ch.Card, { key: "groups", span: 6, title: t.groups, note: t.groupsNote },
        h(ch.DataTable, {
          rows: (data.rankings && data.rankings.groups) || [], lang: lang,
          columns: [
            rankingName(t, lang, props.onNavigate, "group"),
            { key: "total", label: t.colTotal, num: true, className: "wbt-c-total" },
            { key: "open", label: t.colOpen, num: true, className: "wbt-c-open" },
            { key: "overdue", label: t.colOverdue, num: true },
            { key: "completion", label: t.colRate, num: true, render: function (r) { return ch.pct(r.completion); } },
          ],
        })));
    }
    if (sectionOn("workspaces")) {
      var wsRows = ((data.rankings && data.rankings.workspaces) || []).slice();
      var noneRow = data.rankings && data.rankings.noWorkspace;
      if (noneRow && (wsRows.length || noneRow.total > 0)) {
        wsRows.push(Object.assign({}, noneRow, { title: t.noWorkspaceRow }));
      }
      rank.push(h(ch.Card, { key: "workspaces", span: 12, title: t.workspaces, note: t.workspacesNote },
        h(ch.DataTable, {
          rows: wsRows, lang: lang, empty: t.noWorkspacesEmpty,
          columns: [
            rankingName(t, lang, props.onNavigate, "workspace"),
            // 窄屏按列裁剪：≤600px 只留「名称 / 逾期 / 完成率」，总数与已开启收进 逾期 的语义里。
            { key: "total", label: t.colTotal, num: true, className: "wbt-c-total" },
            { key: "open", label: t.colOpen, num: true, className: "wbt-c-open" },
            { key: "overdue", label: t.colOverdue, num: true },
            { key: "completion", label: t.colRate, num: true, render: function (r) { return ch.pct(r.completion); } },
          ],
        })));
    }
    children.push(part("rank", t.secRank, t.secRankNote, rank));

    // ⑦ 时间线：区块自带卡片标题，不再套一层分区标题，避免同一句话出现两次。
    if (sectionOn("timeline")) {
      children.push(h(TimelineSection, { key: "timeline", api: api, lang: lang, active: props.active, ch: ch }));
    }

    // ⑧ 明细：最近任务四维度共用一张整行卡。
    if (sectionOn("recent")) {
      var recentTabs = [
        ["publish", t.recentTabPublish, "recentPublish", t.noRecentPublish],
        ["done", t.recentTabDone, "recentDone", t.noRecentDone],
        ["shutdown", t.recentTabShutdown, "recentShutdown", t.noRecentShutdown],
        ["claimed", t.recentTabClaimed, "recentClaimed", t.noRecentClaimed],
      ];
      var recentTab = recentTabs[0];
      recentTabs.forEach(function (item) { if (item[0] === recentType) recentTab = item; });
      var recentCols = recentColumns(t, lang, props.onNavigate, { owner: recentTab[0] === "claimed" });
      children.push(h(ch.Card, { key: "recent", span: 12, title: t.recentTasks, note: t.recentTasksNote },
        h("div", { className: "wbt-dims", role: "tablist", "aria-label": t.recentTasks },
          recentTabs.map(function (item) {
            return h("button", {
              key: item[0], type: "button", role: "tab", className: "wbt-dims-tab",
              "aria-selected": recentType === item[0],
              onClick: function () { store.setRecentType(item[0]); },
            }, item[1]);
          })),
        h(ch.DataTable, listProps(data, recentTab[2], lang, { lang: lang, empty: recentTab[3], columns: recentCols }))));
    }
  }

  if (data) children.push(h(ch.Warnings, { key: "warn", items: data.warnings || [] }));

  function statsToolbar() {
    var picker = h(ch.DateRangePicker, {
      lang: lang, options: options, value: customFrom || customTo ? null : range,
      onChange: function (key) { store.setRange(api, key, loadExtra()); },
      custom: { from: customFrom, to: customTo },
      onCustomChange: function (next) { var c = { from: next.from || "", to: next.to || "" }; store.setCustom(api, c, loadExtra()); },
      onCustomClear: function () { store.setCustom(api, null, loadExtra()); },
      customHint: customHint, today: todayDay,
      fromLabel: t.rangeFrom, toLabel: t.rangeTo, clearLabel: t.rangeClear, customAria: t.rangeCustom,
    });
    function nodePicker() {
      return h(NodeScopePicker, {
      tree: tree || [], value: nodeId, onChange: function (value) { store.setNodeId(api, value, loadExtra()); },
      labels: {
        trigger: t.nodeScope, all: t.nodeScopeAll, search: t.nodeScopeSearch,
        empty: t.nodeScopeEmpty, aria: t.nodeScopeAria,
      },
      });
    }
    if (opts.toolbarMode === "panel") {
      // narrow 壳：范围与节点选择收进底部面板（面板里纵向排），顶栏只留刷新一行。
      return h("div", { className: "wbt-stats-bar" },
        h("button", { type: "button", className: "wbt-ghost", disabled: !!loading, onClick: function () { load(false); } }, t.refresh),
        h("span", { className: "wbt-muted" }, data && data.generatedAt ? t.asOf + " " + ch.timeText(data.generatedAt) : ""),
        h("button", { type: "button", className: "wbt-btn", onClick: function () { opts.openFilters({ picker: picker, nodePicker: nodePicker() }); } }, t.rangeCustom));
    }
    return h(ch.RangeSwitch, {
      options: options, value: customFrom || customTo ? null : range,
      onChange: function (key) { store.setRange(api, key, loadExtra()); },
      custom: { from: customFrom, to: customTo },
      onCustomChange: function (next) { var c = { from: next.from || "", to: next.to || "" }; store.setCustom(api, c, loadExtra()); },
      onCustomClear: function () { store.setCustom(api, null, loadExtra()); },
      customHint: customHint, today: todayDay,
      fromLabel: t.rangeFrom, toLabel: t.rangeTo, clearLabel: t.rangeClear, customAria: t.rangeCustom,
      onRefresh: function () { load(false); },
      loading: loading, generatedAt: data && data.generatedAt, refreshLabel: t.refresh, timeLabel: t.asOf,
      right: opts.inlineNodePicker === false ? null : nodePicker(),
    });
  }

  return h("div", { className: "wbt-stats" + (opts.shellClass ? " " + opts.shellClass : ""), "data-wb-layout": opts.layoutTag || "wide" },
    opts.toolbarHidden ? null : statsToolbar(),
    data && data.scope && !data.scope.isRoot
      ? h("div", { className: "wbt-nsp-scope", role: "status" },
        t.nodeScope + "：" + (data.scope.nodePath || data.scope.nodeTitle) + " · " +
          t.nodeScopeTables.replace("{n}", String(data.scope.tableCount)))
      : null,
    treeFail ? h("div", { className: "wbt-nsp-scope", role: "status" }, t.nodeScopeTreeFail) : null,
    err && data ? h(ch.ErrorBar, { message: err, onRetry: function () { load(false); }, retryLabel: t.retry }) : null,
    h("div", { className: "wbt-sgrid" }, children),
  );
}

module.exports = { TasksStatsView: TasksStatsView, TasksStatsBody: TasksStatsBody, COPY: COPY, RANGES: RANGES };
