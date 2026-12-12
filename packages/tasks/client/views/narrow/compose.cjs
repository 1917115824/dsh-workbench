// 全屏新建/编辑：分步（标题 → 时间与优先级 → 归属），不用底抽屉。
//
// 为什么不塞进底部抽屉：手机上「新建任务」要打字，抽屉会被键盘顶到视口外，遮住输入框，
// 而且写到一半右滑返回会把草稿一起带走。全屏页有自己的返回栈，草稿留在屏节点上，
// 键盘弹起只是滚动区变短——这正是 11 号规范「长、深、需返回栈 → full 页」的判定。
"use strict";

var DP = require("../../../../lib/date-picker.cjs");
var STEPS = 3;

function splitTags(text) {
  return String(text || "")
    .split(/[,，\s]+/)
    .map(function (item) { return item.trim(); })
    .filter(Boolean);
}

function fromTask(task) {
  if (!task) return null;
  return {
    title: task.title || "",
    description: task.description || "",
    targetDate: task.targetDate || "",
    priority: Number(task.priority || 0),
    difficulty: Number(task.difficulty || 0),
    tagsText: (task.tags || []).map(function (tag) { return tag.name; }).join(", "),
    tagIds: (task.tags || []).map(function (tag) { return tag.id; }),
    tableId: task.tableId || "",
  };
}

module.exports = function createCompose(deps) {
  var React = deps.React;
  var h = React.createElement;
  var Icon = deps.Icon;
  var L = deps.txt;
  var todayISO = deps.todayISO;
  var addDays = deps.addDays;

  /** 优先级与难度都是 0–3 的枚举，用一排大按钮而不是数字输入框（触屏不弹键盘）。 */
  function PickRow(props) {
    return h(
      "div",
      { className: "wbn-pick", role: "radiogroup", "aria-label": props.label },
      h("span", { className: "wbn-pick-label" }, props.label),
      h(
        "div",
        { className: "wbn-pick-items" },
        props.items.map(function (item) {
          var active = String(props.value) === String(item.value);
          return h(
            "button",
            {
              key: String(item.value),
              type: "button",
              className: "wbn-pick-item" + (active ? " is-active" : ""),
              role: "radio",
              "aria-checked": active ? "true" : "false",
              onClick: function () { props.onChange(item.value); },
            },
            item.label
          );
        })
      )
    );
  }

  function ComposeScreen(props) {
    var lang = props.lang;
    var t = L(lang);
    var initial = props.draft || fromTask(props.task) || {
      title: "",
      description: "",
      targetDate: todayISO(),
      priority: 1,
      difficulty: 0,
      tagsText: "",
      tagIds: [],
      tableId: (props.tables[0] && props.tables[0].id) || "",
    };
    var stepState = React.useState(1);
    var step = stepState[0];
    var setStep = stepState[1];
    var formState = React.useState(initial);
    var form = formState[0];
    var setForm = formState[1];
    var errState = React.useState("");
    var error = errState[0];
    var setError = errState[1];
    var busyState = React.useState(false);
    var busy = busyState[0];
    var setBusy = busyState[1];
    var mode = props.mode || "create";

    function set(key, value) {
      setForm(Object.assign({}, form, (function () {
        var patch = {};
        patch[key] = value;
        return patch;
      })()));
      if (error) setError("");
    }

    function check(stepNo) {
      if (stepNo >= 1 && !String(form.title || "").trim()) return t.needTitle;
      if (stepNo >= 3 && mode === "create" && !form.tableId) return t.needTable;
      return "";
    }

    function goto(next) {
      var message = check(step);
      if (message) return setError(message);
      setStep(next);
      props.onDraft(form); // 切步把草稿存进屏节点，切档/退屏回来还在
    }

    function submit() {
      var message = check(1) || check(3);
      if (message) return setError(message);
      setBusy(true);
      var args = {
        title: String(form.title).trim(),
        description: String(form.description || ""),
        targetDate: form.targetDate || "",
        priority: Number(form.priority || 0),
        difficulty: Number(form.difficulty || 0),
      };
      var call;
      if (mode === "edit" && props.task) {
        call = props.api.call("tasks.update", Object.assign({ id: props.task.id }, args, form.tableId ? { tableId: form.tableId } : {}));
      } else {
        args.tags = splitTags(form.tagsText);
        args.status = "0";
        args.publishDate = todayISO();
        args.tableId = form.tableId;
        call = props.api.call("tasks.create", args);
      }
      Promise.resolve(call).then(
        function () {
          setBusy(false);
          props.onSaved(mode === "edit" ? t.savedToast : t.doneToast);
        },
        function (error2) {
          setBusy(false);
          setError((error2 && error2.message) || String(error2 || "error"));
        }
      );
    }

    var steps = [t.step1, t.step2, t.step3];

    return h(
      "div",
      { className: "wbn-screen wbn-compose", "data-wb-screen": "compose" },
      h(
        "header",
        { className: "wbn-topbar" },
        h(
          "button",
          { type: "button", className: "wbn-icon", "aria-label": t.back, onClick: props.onCancel },
          h(Icon, { name: "left", size: 16 })
        ),
        h(
          "div",
          { className: "wbn-topbar-title" },
          h("strong", null, mode === "edit" ? t.edit : t.newTask),
          h("span", { className: "wbn-step" }, step + "/" + STEPS + " · " + steps[step - 1])
        ),
        h("span", { className: "wbn-icon" })
      ),
      h(
        "div",
        { className: "wbn-body wbn-form" },
        step === 1
          ? h(
              "label",
              { className: "wbn-field" },
              h("span", null, t.titleLabel),
              h("input", {
                className: "wbn-input",
                value: form.title,
                placeholder: t.titlePh,
                "aria-label": t.titleLabel,
                onChange: function (event) { set("title", event.target.value); },
              }),
              h("textarea", {
                className: "wbn-input wbn-textarea",
                value: form.description,
                placeholder: t.descPh,
                "aria-label": t.descLabel,
                rows: 4,
                onChange: function (event) { set("description", event.target.value); },
              })
            )
          : null,
        step === 2
          ? h(
              "div",
              { className: "wbn-fields" },
              h(
                "div",
                { className: "wbn-quick-dates" },
                [
                  { label: t.dueToday, value: todayISO() },
                  { label: t.dueTomorrow, value: addDays(1) },
                  { label: t.dueWeekEnd, value: addDays(7) },
                  { label: t.clearDate, value: "" },
                ].map(function (item) {
                  return h(
                    "button",
                    {
                      key: item.label,
                      type: "button",
                      className: "wbn-chip" + (form.targetDate === item.value ? " is-active" : ""),
                      onClick: function () { set("targetDate", item.value); },
                    },
                    item.label
                  );
                })
              ),
              h(DP.DatePicker, {
                React: React, h: h, prefix: "wbt", lang: lang,
                label: t.dateLabel, value: form.targetDate,
                onChange: function (next) { set("targetDate", next); },
              }),
              h(PickRow, {
                label: t.priority, value: form.priority,
                items: [{ value: 0, label: "P0" }, { value: 1, label: "P1" }, { value: 2, label: "P2" }, { value: 3, label: "P3" }],
                onChange: function (value) { set("priority", Number(value)); },
              }),
              h(PickRow, {
                label: t.difficulty, value: form.difficulty,
                items: [0, 1, 2, 3].map(function (value) { return { value: value, label: String(value) }; }).concat([{ value: 4, label: "4" }, { value: 5, label: "5" }]),
                onChange: function (value) { set("difficulty", Number(value)); },
              }),
              h(
                "label",
                { className: "wbn-field" },
                h("span", null, t.tags),
                h("input", {
                  className: "wbn-input", value: form.tagsText, placeholder: "a, b",
                  "aria-label": t.tags,
                  onChange: function (event) { set("tagsText", event.target.value); },
                })
              )
            )
          : null,
        step === 3
          ? h(
              "div",
              { className: "wbn-fields" },
              h("p", { className: "wbn-hint" }, t.belong),
              props.tables.length
                ? h(
                    "div",
                    { className: "wbn-tables", role: "radiogroup", "aria-label": t.table },
                    props.tables.map(function (table) {
                      var active = form.tableId === table.id;
                      return h(
                        "button",
                        {
                          key: table.id,
                          type: "button",
                          className: "wbn-table" + (active ? " is-active" : ""),
                          role: "radio",
                          "aria-checked": active ? "true" : "false",
                          onClick: function () { set("tableId", table.id); },
                        },
                        h(Icon, { name: "table", size: 14 }),
                        h("span", { className: "wbn-table-name" }, table.path || table.name || table.id)
                      );
                    })
                  )
                : h("p", { className: "wbn-hint" }, t.emptyTree)
            )
          : null,
        error ? h("p", { className: "wbn-error", role: "alert" }, error) : null
      ),
      h(
        "footer",
        { className: "wbn-actions", "data-wb-region": "compose-actions" },
        step > 1
          ? h(
              "button",
              { type: "button", className: "wbn-btn", onClick: function () { goto(step - 1); } },
              t.prev
            )
          : h(
              "button",
              { type: "button", className: "wbn-btn", onClick: props.onCancel },
              t.cancel
            ),
        step < STEPS
          ? h(
              "button",
              {
                type: "button",
                className: "wbn-btn is-primary",
                "data-wb-action": "compose-next",
                onClick: function () { goto(step + 1); },
              },
              t.next
            )
          : h(
              "button",
              {
                type: "button",
                className: "wbn-btn is-primary",
                "data-wb-action": "compose-save",
                disabled: busy ? "disabled" : null,
                onClick: submit,
              },
              busy ? t.loading : t.submit
            )
      )
    );
  }

  return { ComposeScreen: ComposeScreen };
};
