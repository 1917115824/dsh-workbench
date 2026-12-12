// 只负责渲染筛选面板；状态与请求仍归 TasksView 所有。
var Icon = require("../ui/icons.cjs").Icon;
var model = require("./task-filter-model.cjs"), DateFilter = require("../ui/date-filter.cjs").DateFilter;
var WorkspaceFilter = require("../ui/workspacefilter.cjs");
var NF = require("../../../lib/number-field.cjs");
var disclosure = require("../../../lib/disclosure.cjs");
// 组件只建一次：每次渲染都 createDisclosure 会换掉元素类型，<details> 会被当成新节点重挂，
// 展开态在每次筛选变化时被重置。
var disclosureCache = null;
function folds(React) {
  if (!disclosureCache) disclosureCache = disclosure.createDisclosure(React);
  return disclosureCache;
}
module.exports = function renderFilterPanel(React, p) {
  var h = React.createElement, en = p.lang === "en", value = p.value;
  var D = folds(React);
  var title = en ? "Filters" : "筛选";
  var labels = en ? {publish:"Publication range",done:"Completion range",shutdown:"Closure range",claimed:"Claim range",target:"Target range"} : {publish:"发布时间范围",done:"完成时间范围",shutdown:"关闭时间范围",claimed:"接取时间范围",target:"目标日期范围"};
  var options = [["all",en?"All":"全部"],["0",en?"Opened":"已开启"],["2",en?"Completed":"已完成"],["1",en?"Closed":"已关闭"],["3",en?"Restarted":"已重启"],["4",en?"Claimed":"已接取"]];
  // 快捷预设只是筛选值的组合；激活态从当前值推导，手动改任何条件都会自动熄灭。
  // 名字表挂在导出函数上：窄屏 chips 行复用同一份，避免两处各写一套翻译后走样。
  var presetNames = module.exports.presetNames(p.lang);
  var activePreset = model.activePreset(value);
  var unitId = p.id + "-unit";
  var units = en ? {priority:"0–10, higher is more urgent", difficulty:"0–5 in half steps, higher is harder"} : {priority:"0–10，越大越紧急", difficulty:"0–5，半档递增，越大越难"};
  function change(next) { p.onChange(next); }
  function pickPreset(id) {
    p.onHint("");
    if (p.onMissingChange) p.onMissingChange(false);
    change(id === activePreset ? model.empty() : model.presetValue(id));
  }
  function setRange(key, input) {
    var result = model.range(value,key,input);
    if (!result) { p.onHint(en ? "Enter a valid date" : "请输入有效日期"); return; }
    var hints = [];
    if (result.swapped || input.swapped) hints.push(en ? "Start was after end; dates swapped" : "起始晚于终止，已交换");
    if (result.autoSelected) hints.push(en ? "Corresponding status selected automatically" : "已自动勾选对应状态");
    p.onHint(hints.join(" · ")); change(result.value);
  }
  // next 是共享控件提交的数值（null 表示留空）；留空表示清除该端点，沿用原语义。
  function setLimit(key, end, next) {
    var text = next === null || next === undefined ? "" : String(next);
    var result = model.limit(value,key,end,text);
    if (!result) { p.onHint(en ? (key === "difficulty" ? "Difficulty takes 0.5 steps from 0 to 5" : "Priority takes whole numbers 0–10") : (key === "difficulty" ? "难度仅接受 0–5 之间的半档数值" : "优先级仅接受 0–10 的整数")); return; }
    var hints = [];
    if (result.swapped) hints.push(en ? "Start was above end; values swapped" : "起始大于终止，已交换");
    if (result.clearsMissing && p.difficultyMissing) hints.push(en ? "Cleared “difficulty unset only”" : "已取消「仅未填难度」");
    p.onHint(hints.join(" · "));
    if (result.clearsMissing && p.onMissingChange) p.onMissingChange(false);
    change(result.value);
  }
  function limitRow(key, label) {
    var box = value[key], spec = model.limits[key];
    function field(end) {
      var labelText = en ? (end === "min" ? "Minimum " : "Maximum ") + label : (end === "min" ? "最低" : "最高") + label;
      // 范围与步长已由行首的说明文字承担；非法输入只在本行红字提示，不提交、不改写。
      return h(NF.NumberField,{h:h,lang:p.lang,value:box[end],min:spec.min,max:spec.max,step:spec.step,
        integer:spec.step === 1,allowEmpty:true,hint:false,className:"wbt-limit-field",
        ariaLabel:labelText,placeholder:String(end === "min" ? spec.min : spec.max),
        onCommit:function(next){setLimit(key,end,next);}});
    }
    function clear() {
      p.onHint("");
      change(Object.assign({},value,(function(){var next={};next[key]={min:String(spec.min),max:String(spec.max)};return next;})()));
    }
    return h("div",{className:"wbt-limit-row",key:key},
      h("div",{className:"wbt-limit-head"},
        h("strong",null,label),
        h("span",{className:"wbt-limit-unit",id:unitId+"-"+key},units[key])),
      h("div",{className:"wbt-limit-fields",role:"group","aria-label":label,"aria-describedby":unitId+"-"+key},field("min"),h("span",{className:"wbt-limit-join","aria-hidden":true},en?"to":"至"),field("max"),
        h("button",{type:"button",className:"wbt-btn ghost wbt-limit-clear","aria-label":(en?"Reset ":"重置")+label,title:(en?"Reset ":"重置")+label,onClick:clear},"×")));
  }
  return h("aside", {className:"wbt-filter-panel" + (p.open ? " expanded" : ""),"aria-label":title},
    h("button",{type:"button",className:"wbt-btn wbt-filter-toggle","aria-label":title,title:title,"aria-expanded":p.open,"aria-controls":p.id,onClick:p.onToggle}, h(Icon,{name:"filter"})),
    h("div",{className:"wbt-filter-content",id:p.id},
      h("section",{className:"wbt-filter-group wbt-presets",role:"group","aria-label":en?"Quick filters":"快捷筛选"},
        h("strong",null,en?"Quick filters":"快捷筛选"),
        h("div",{className:"wbt-preset-list"},model.presets.map(function(id){
          var on = id === activePreset;
          return h("button",{key:id,type:"button",className:"wbt-btn wbt-preset"+(on?" active":""),"aria-pressed":on,"data-preset":id,onClick:function(){pickPreset(id);}},presetNames[id]);
        }))),
      h("fieldset",{className:"wbt-filter-group wbt-status-grid"},h("legend",null,en?"Status (match any)":"状态"),options.map(function(option){
        var key = option[0], checked = key === "all" ? model.all(value) : value.statuses.indexOf(key) >= 0;
        return h("label",{key:key,className:"wbt-check"},h("input",{type:"checkbox",checked:checked,"data-status":key,onChange:function(){change(model.toggle(value,key));p.onHint("");}}),option[1]);
      })),
      p.search,
      // 工作区与标签同为下拉多选；「未关联工作区」收在菜单里，互斥由 model.toggle* 保证。
      p.api ? h("div",{className:"wbt-filter-group wbt-ws-group"},h(WorkspaceFilter,{api:p.api,t:p.t,Icon:p.Icon,ids:value.workspaceIds,
        noWorkspace:value.noWorkspace===true,onToggle:function(id){change(model.toggleWorkspace(value,id));},
        onToggleNoWorkspace:function(){change(model.toggleNoWorkspace(value));},
        onClear:function(){change(Object.assign({},value,{workspaceIds:[],noWorkspace:false}));}})) : (p.workspaces || null),
      h("div",{className:"wbt-filter-group"},p.tags,p.missing),
      h("section",{className:"wbt-filter-group wbt-limit-group",role:"group","aria-label":en?"Priority and difficulty":"优先级与难度"},
        limitRow("priority", en ? "Priority" : "优先级"),
        limitRow("difficulty", en ? "Difficulty" : "难度")),
      h("section",{className:"wbt-filter-group wbt-target-group","aria-label":labels.target},
        h("strong",null,labels.target),
        h(DateFilter,{lang:p.lang,kind:"target",value:value.target,onChange:function(next){setRange("target",next);}})),
      // 发布时间/完成/关闭/接取四组默认折叠：它们很少同时用，全展开会把「状态 + 标签」
      // 挤出首屏（窄屏整屏 sheet 里尤其明显）。已经填过的组保持展开，别把生效条件藏起来。
      model.groups.map(function(key){
        var filled = !!(value[key] && (value[key].from || value[key].to));
        return h(D.Disclosure,{key:key,className:"wbt-filter-group wbt-filter-fold","data-filter-group":key,
          title:labels[key],defaultOpen:filled},
          h(DateFilter,{lang:p.lang,kind:key,value:value[key],onChange:function(next){setRange(key,next);}}));
      }),
      (value.done.from || value.done.to) && (value.shutdown.from || value.shutdown.to) ? h("div",{className:"wbt-mhint",role:"status"},en?"Completion and closure ranges require different statuses; their intersection is empty.":"完成与关闭范围要求不同状态，同时填写时交集为空。") : null,
      p.hint ? h("div",{className:"wbt-mhint",role:"status"},p.hint) : null));
};

/** 快捷预设的中英文名字表：宽档侧栏与窄屏 chips 行共用。 */
module.exports.presetNames = function (lang) {
  return lang === "en"
    ? {urgent:"Urgent (P8–10)",hard:"Hard (D4–5)",overdue:"Overdue",dueToday:"Due today",recentDone:"Done in 7 days",claimed:"Claimed"}
    : {urgent:"紧急任务 P8–10",hard:"高难度 D4–5",overdue:"已逾期",dueToday:"今日到期",recentDone:"近 7 天完成",claimed:"已接取"};
};
