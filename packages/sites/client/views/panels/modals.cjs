// 站点客户端的三类弹窗：新建/编辑站点（分步表单）、目录编辑、删除确认。
// 分步表单的字段与校验在 client/views/form-steps.cjs，这里只负责套共享弹窗外壳；
// 窄档不弹这些窗，改走整屏面板（client/views/form-panel.cjs）。
// 文末的 Overlays 把三类弹窗与轻提示一起挂载，主体文件只用一个节点。
"use strict";

var React = require("react");
var h = React.createElement;
var useState = React.useState;
var useEffect = React.useEffect;
var useMemo = React.useMemo;
var kit = require("../../shared/kit.cjs");
var Icon = kit.Icon;
var text = kit.text;
var errText = kit.errText;
var callApi = kit.callApi;
var Modal = kit.Modal;
var SiteFormDialog = kit.SiteFormDialog;
var createFormModel = require("../panels/form-steps.cjs").createFormModel;

function SiteFormModal(props) {
  // 表单模型只建一次：props 变化不该把用户已经填好的字段冲掉。
  var model = useMemo(function () { return createFormModel(props); }, []);
  var st = useState(0);
  var bump = st[1];
  useEffect(function () {
    return model.subscribe(function () { bump(function (n) { return n + 1; }); });
  }, []);
  function close() {
    model.destroy();
    props.onClose();
  }
  return h(SiteFormDialog, {
    title: model.title,
    mode: model.mode,
    cancelLabel: text(model.lang, "cancel"),
    steps: model.steps,
    submitting: model.saving,
    error: model.error,
    onClose: close,
    onSubmit: function () { model.save(); },
    submitText: text(model.lang, "save"),
    cancelText: text(model.lang, "cancel"),
    nextText: text(model.lang, "nextStep"),
    backText: text(model.lang, "back"),
    stepsLabel: model.title,
  });
}


function DirModal(props) {
  var api = props.api;
  var lang = props.lang || "zh";
  var dlg = props.dlg;
  var [name, setName] = useState(dlg.name || "");
  var [error, setError] = useState("");
  var [saving, setSaving] = useState(false);
  var isDelete = dlg.mode === "delete";
  var title = isDelete ? text(lang, "removeDirTitle") : dlg.mode === "rename" ? text(lang, "renameTitle") : text(lang, "addDir");

  function submit() {
    if (!isDelete && !String(name).trim()) {
      setError(text(lang, "requiredName"));
      return;
    }
    setSaving(true);
    setError("");
    var p;
    if (isDelete) p = callApi(api, "siteNodes.delete", { id: dlg.id });
    else if (dlg.mode === "rename") p = callApi(api, "siteNodes.rename", { id: dlg.id, name: String(name).trim() });
    else p = callApi(api, "siteNodes.create", { parentId: dlg.parentId || "0", name: String(name).trim() });
    p.then(function () {
      setSaving(false);
      props.onDone();
    }).catch(function (e) {
      setSaving(false);
      setError(errText(e));
    });
  }

  return h(Modal, { small: true, "aria-label": title, onClose: saving ? null : props.onClose },
    h("div", { className: "wbs-modal-title" },
      h(Icon, { name: isDelete ? "trash" : dlg.mode === "rename" ? "edit" : "folder-plus", size: 15 }),
      title,
      h("button", { type: "button", className: "wbs-mini wbs-modal-x", title: text(lang, "cancel"), onClick: props.onClose }, h(Icon, { name: "x", size: 15 })),
    ),
    isDelete
      ? h("div", { className: "wbs-modal-sub" }, text(lang, "removeDirText", { name: dlg.name || "" }))
      : h("div", null,
        h("label", { className: "wbs-label" }, text(lang, "dirName")),
        h("input", {
          className: "wbs-input",
          value: name,
          autoFocus: true,
          placeholder: "未命名",
          onChange: function (e) { setName(e.target.value); },
          onKeyDown: function (e) { if (e.key === "Enter") submit(); },
        }),
      ),
    h("div", { className: "wbs-formfoot" },
      h("div", { className: "wbs-formerr" }, error || ""),
      h("button", { className: "wbs-btn", disabled: saving, onClick: props.onClose }, text(lang, "cancel")),
      h("button", { className: "wbs-btn primary" + (isDelete ? " danger" : ""), disabled: saving, onClick: submit },
        h(Icon, { name: isDelete ? "trash" : dlg.mode === "rename" ? "check" : "plus", size: 13 }),
        saving ? "…" : isDelete ? text(lang, "confirm") : dlg.mode === "rename" ? text(lang, "save") : text(lang, "create")),
    ),
  );
}


function DeleteSiteModal(props) {
  var api = props.api;
  var lang = props.lang || "zh";
  var site = props.site;
  var [saving, setSaving] = useState(false);
  var [error, setError] = useState("");

  function submit() {
    setSaving(true);
    setError("");
    callApi(api, "sites.delete", { id: site.id }).then(function () {
      setSaving(false);
      props.onDone();
    }).catch(function (e) {
      setSaving(false);
      setError(errText(e));
    });
  }

  return h(Modal, { small: true, "aria-label": text(lang, "deleteTitle"), onClose: saving ? null : props.onClose },
    h("div", { className: "wbs-modal-title" },
      h(Icon, { name: "trash", size: 15 }),
      text(lang, "deleteTitle"),
      h("button", { type: "button", className: "wbs-mini wbs-modal-x", title: text(lang, "cancel"), onClick: props.onClose }, h(Icon, { name: "x", size: 15 })),
    ),
    h("div", { className: "wbs-modal-sub" }, text(lang, "deleteText", { name: site.siteName })),
    error ? h("div", { className: "wbs-error" }, error) : null,
    h("div", { className: "wbs-formfoot" },
      h("div", { className: "wbs-grow" }),
      h("button", { className: "wbs-btn", disabled: saving, onClick: props.onClose }, text(lang, "cancel")),
      h("button", { className: "wbs-btn danger", disabled: saving, onClick: submit }, h(Icon, { name: "trash", size: 13 }), saving ? "…" : text(lang, "confirm")),
    ),
  );
}


// 三类弹窗与轻提示统一挂载：主体文件里只写一个 h(modals.Overlays, {...})。
function Overlays(p) {
  var api = p.api;
  var lang = p.lang;
  return h(React.Fragment, null,
    p.editing ? h(modals.SiteFormModal, {
      api: api,
      lang: lang,
      mode: p.editing.mode,
      site: p.editing.site,
      current: p.current,
      tagOn: p.tagOn,
      onClose: p.onCloseForm,
      onSaved: p.onSaved,
    }) : null,
    p.dirDlg ? h(modals.DirModal, {
      api: api,
      lang: lang,
      dlg: p.dirDlg,
      onClose: p.onCloseDir,
      onDone: p.onDirDone,
    }) : null,
    p.deleting ? h(modals.DeleteSiteModal, {
      api: api,
      lang: lang,
      site: p.deleting,
      onClose: p.onCloseDelete,
      onDone: p.onSiteDeleted,
    }) : null,
    p.toast ? h("div", { className: "wbs-toast" + (p.toast.kind === "err" ? " err" : "") }, p.toast.msg) : null,
  );
}


module.exports = {
  SiteFormModal: SiteFormModal,
  DirModal: DirModal,
  DeleteSiteModal: DeleteSiteModal,
  Overlays: Overlays,
};
