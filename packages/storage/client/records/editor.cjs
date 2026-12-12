// 新增 / 编辑一张物品卡：整屏一屏填完，底部贴条保存。
// 只在 full 面板里使用；字段少、顺序按「先救急、再细节」排：名称 → 数量 → 位置 → 其余。
var React = require("react");
var ui = require("../ui/ui.cjs");
var NF = require("../../../lib/number-field.cjs");
var SB = require("../../../lib/sticky-bar.cjs");
var TagFilter = require("../ui/tagfilter.cjs");

var h = ui.h;

function splitLines(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map(function (line) {
      return line.trim();
    })
    .filter(Boolean);
}

function linesOf(list) {
  return (Array.isArray(list) ? list : []).join("\n");
}

function Field(props) {
  return h(
    "label",
    { className: "wbi-field" },
    h("span", { className: "wbi-label" }, props.label),
    props.children,
    props.hint ? h("span", { className: "wbi-hint" }, props.hint) : null,
  );
}

function Editor(props) {
  var store = props.store;
  var state = store.state;
  var st = state.t;
  var row = props.row || null;
  var lang = state.lang;
  var tagsOn = !!(state.capabilities && state.capabilities.tags);

  var nameS = React.useState(row ? String(row.name || "") : "");
  var stockS = React.useState(row && row.stock != null ? String(row.stock) : "");
  var locationS = React.useState(row ? String(row.location || "") : "");
  var brandS = React.useState(row ? String(row.brand || "") : "");
  var unitS = React.useState(row ? String(row.unit || "") : "");
  var remarkS = React.useState(row ? String(row.remark || "") : "");
  var imagesS = React.useState(row ? linesOf(row.imgList) : "");
  var tagIdsS = React.useState(row && Array.isArray(row.tagIds) ? row.tagIds.slice() : []);
  var errS = React.useState("");
  var busyS = React.useState(false);

  function save() {
    var name = nameS[0].trim();
    if (!name) {
      errS[1](st.needName);
      return;
    }
    if (busyS[0]) return;
    busyS[1](true);
    errS[1]("");
    var values = {
      name: name,
      stock: stockS[0] === "" ? "" : String(stockS[0]).trim(),
      location: locationS[0].trim(),
      brand: brandS[0].trim(),
      unit: unitS[0].trim(),
      remark: remarkS[0].trim(),
      imgList: splitLines(imagesS[0]),
    };
    if (tagsOn && props.withTags !== false) values.tagIds = tagIdsS[0];
    store.saveItem(row ? row.id : null, values).then(function (reply) {
      busyS[1](false);
      if (reply.ok) {
        if (props.close) props.close();
        return;
      }
      errS[1](String(reply.error || st.saveFailed));
    });
  }

  return h(
    "div",
    { className: "wbi-editor", "data-wbi-editor": props.mode || (row ? "edit" : "create") },
    h(
      "div",
      { className: "wbi-editor-body" },
      h(
        Field,
        { label: st.name },
        h("input", {
          className: "wbi-input",
          type: "text",
          value: nameS[0],
          placeholder: st.namePh,
          "aria-label": st.name,
          onChange: function (event) {
            nameS[1](event.target.value);
            if (errS[0]) errS[1]("");
          },
        }),
      ),
      h(
        Field,
        { label: st.quantityLabel, hint: st.quantityHint },
        h(NF.NumberField, {
          h: h,
          lang: lang,
          value: stockS[0],
          min: 0,
          integer: true,
          allowEmpty: true,
          wide: true,
          placeholder: st.stockEmpty,
          ariaLabel: st.quantityLabel,
          onCommit: function (next) {
            stockS[1](next === null ? "" : String(next));
          },
          onDraft: function (raw) {
            stockS[1](String(raw));
          },
        }),
      ),
      h(
        Field,
        { label: st.location },
        h("input", {
          className: "wbi-input",
          type: "text",
          list: "wbi-location-options",
          value: locationS[0],
          placeholder: st.locationPh,
          "aria-label": st.location,
          onChange: function (event) {
            locationS[1](event.target.value);
          },
        }),
        h(
          "datalist",
          { id: "wbi-location-options" },
          state.locations.map(function (entry) {
            return entry.name ? h("option", { key: entry.name, value: entry.name }) : null;
          }),
        ),
      ),
      h(
        "div",
        { className: "wbi-pair" },
        h(
          Field,
          { label: st.brand },
          h("input", {
            className: "wbi-input",
            type: "text",
            value: brandS[0],
            "aria-label": st.brand,
            onChange: function (event) {
              brandS[1](event.target.value);
            },
          }),
        ),
        h(
          Field,
          { label: st.unitLabel },
          h("input", {
            className: "wbi-input",
            type: "text",
            value: unitS[0],
            "aria-label": st.unitLabel,
            onChange: function (event) {
              unitS[1](event.target.value);
            },
          }),
        ),
      ),
      h(
        Field,
        { label: st.remark },
        h("textarea", {
          className: "wbi-input wbi-textarea",
          rows: 3,
          value: remarkS[0],
          placeholder: st.remarkPh,
          "aria-label": st.remark,
          onChange: function (event) {
            remarkS[1](event.target.value);
          },
        }),
      ),
      h(
        Field,
        { label: st.imagesLabel, hint: st.imagesHint },
        h("textarea", {
          className: "wbi-input wbi-textarea",
          rows: 2,
          value: imagesS[0],
          "aria-label": st.imagesLabel,
          onChange: function (event) {
            imagesS[1](event.target.value);
          },
        }),
      ),
      tagsOn
        ? h(
            "div",
            { className: "wbi-field" },
            h("span", { className: "wbi-label" }, st.tags),
            h(TagFilter, {
              api: state.api,
              lang: lang,
              ids: tagIdsS[0],
              enabled: true,
              onChange: function (ids) {
                tagIdsS[1](ids);
              },
            }),
          )
        : null,
      errS[0] ? h("div", { className: "wbi-error", role: "alert" }, errS[0]) : null,
    ),
    h(SB.Bar, {
      h: h,
      flow: "inline",
      style: { position: "sticky", bottom: 0 },
    }, h(
      "div",
      { className: "wbi-editor-foot" },
      h(
        ui.Button,
        {
          onClick: function () {
            if (props.close) props.close();
          },
        },
        st.cancel,
      ),
      h("span", { className: "wbi-grow" }),
      h(
        ui.Button,
        {
          kind: "wbi-primary",
          disabled: busyS[0],
          onClick: save,
        },
        busyS[0] ? st.saving : st.save,
      ),
    )),
  );
}

module.exports = { Editor: Editor };
