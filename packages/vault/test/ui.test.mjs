import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const h = React.createElement;
const C = require("../../lib/client-common.cjs")("wbv");

const SecretField = require("../../lib/secret-field.cjs");
const AskPassphrase = require("../client/ui/ask-passphrase.cjs");
const SecretsView = require("../client/views/secrets.cjs");
const Reveal = require("../client/ui/reveal.cjs");

const dir = path.join(process.cwd(), "packages/addons/vault/client");

/**
 * 形态壳表：宿主按 views[].display 的尺寸段裁决挂哪个壳，测试用同一张表模拟。
 * 拆壳后一个视图由多个独立文件组成（壳 + 共享状态 + 共用部件），形态断言扫整棵树。
 */
const SecretsShells = {
  wide: require("../client/views/secrets.cjs"),
  mid: require("../client/views/secrets/mid.cjs"),
  compact: require("../client/views/secrets/compact.cjs"),
  narrow: require("../client/views/secrets/narrow.cjs"),
};

function viewSrc(view) {
  const base = path.join(dir, "views");
  const files = [path.join(base, view + ".cjs")];
  const sub = path.join(base, view);
  if (fs.existsSync(sub)) {
    for (const f of fs.readdirSync(sub).sort()) if (f.endsWith(".cjs")) files.push(path.join(sub, f));
  }
  return files.map((f) => fs.readFileSync(f, "utf8")).join("\n");
}

function render(field, over) {
  return renderToStaticMarkup(
    h(field, Object.assign({
      h,
      C,
      value: "",
      onChange: () => {},
      onToggle: () => {},
      onCancel: () => {},
      onConfirm: () => {},
    }, over || {})),
  );
}

test("明文框默认 password，点击后切 text 且 aria-pressed 同步", () => {
  const hidden = render(SecretField, { value: "s3cret", placeholder: "密码" });
  assert.match(hidden, /type="password"/);
  assert.match(hidden, /aria-pressed="false"/);
  assert.match(hidden, /aria-label="显示明文"/);
  assert.match(hidden, /class="wb-secret-field"/);
  assert.match(hidden, /class="wb-eye"/);

  const shown = render(SecretField, { show: true, value: "s3cret" });
  assert.match(shown, /type="text"/);
  assert.doesNotMatch(shown, /type="password"/);
  assert.match(shown, /aria-pressed="true"/);
  assert.match(shown, /aria-label="隐藏明文"/);
});

test("多行明文走 textarea，换行原样进 DOM；单行仍是 input", () => {
  const multi = render(SecretField, { multiline: true, value: "第一行\n第二行\n\n末尾空行\n" });
  assert.match(multi, /<textarea/, "多行必须渲染 textarea，input 会吞掉换行");
  assert.doesNotMatch(multi, /<input[^>]*type="(password|text)"/);
  assert.match(multi, /第一行\n第二行\n\n末尾空行\n/, "换行与空行要逐字保留");
  assert.match(multi, /rows="6"/);
  assert.match(multi, /class="wb-eye"/, "眼睛按钮在多行下仍然可用");
  // 眼睛切换时要能找到 textarea（querySelector 必须带 textarea）
  const src = fs.readFileSync(path.join(process.cwd(), "packages/addons/lib/secret-field.cjs"), "utf8");
  assert.match(src, /querySelector\("input, textarea"\)/);

  const single = render(SecretField, { value: "p@ss" });
  assert.match(single, /<input/);
  assert.doesNotMatch(single, /<textarea/);
});

test("切换明文只改 type，value 原样保留", () => {
  const hidden = render(SecretField, { value: "p@ss<&>ok" });
  const shown = render(SecretField, { show: true, value: "p@ss<&>ok" });
  const valueOf = (html) => html.match(/value="([^"]*)"/)[1];
  assert.equal(valueOf(hidden), valueOf(shown));
  assert.match(valueOf(hidden), /p@ss/);
});

test("明文框的眼睛是 type=button，不会提交表单", () => {
  const html = render(SecretField, { value: "" });
  assert.match(html, /<button[^>]*type="button"/);
  // 点击时先 preventDefault，再切状态并回焦输入框
  const src = fs.readFileSync(path.join(process.cwd(), "packages/addons/lib/secret-field.cjs"), "utf8");
  assert.match(src, /e\.preventDefault\(\)/);
  assert.match(src, /input\.focus\(\)/);
});

test("小眼睛只有一份实现：vault 私有版本已删除，凭据页与主口令框都引用共享控件", () => {
  assert.equal(fs.existsSync(path.join(dir, "ui/secret-field.cjs")), false);
  // 凭据页的密码框在抽出的表单弹层里（views/secrets-form.cjs），扫这份而不是列表页。
  const vaultFiles = ["views/secrets-form.cjs", "views/status/parts.cjs", "ui/ask-passphrase.cjs"];
  for (const f of vaultFiles) {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    assert.match(src, /lib\/secret-field\.cjs/, `${f} 未引用共享控件`);
    assert.doesNotMatch(src, /type:\s*"password"/, `${f} 仍有裸密码框`);
  }
  // 站点侧账号实体已下线，对应的账号弹窗不应再存在
  assert.equal(fs.existsSync(path.join(process.cwd(), "packages/addons/sites/client/ui/accounts-modal.cjs")), false);
});

test("主口令弹层有输入框、取消与确认，且不依赖 window.prompt", () => {
  const html = render(AskPassphrase, {
    title: "查看凭据明文",
    hint: "B 模式需要主口令",
    value: "p",
    busy: false,
  });
  assert.match(html, /type="password"/);
  assert.match(html, /取消/);
  assert.match(html, /确认/);
  const ask = fs.readFileSync(path.join(dir, "ui/ask-passphrase.cjs"), "utf8");
  assert.doesNotMatch(ask, /window\.prompt\(/);
});

test("vault 客户端不再使用 window.prompt（桌面端不支持，会静默失效）", () => {
  const files = [];
  const walk = (d) => {
    for (const name of fs.readdirSync(d)) {
      const full = path.join(d, name);
      if (fs.statSync(full).isDirectory()) walk(full);
      else if (name.endsWith(".cjs")) files.push(full);
    }
  };
  walk(path.join(dir, "views"));
  walk(path.join(dir, "ui"));
  for (const file of files) {
    const src = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(src, /window\.prompt\(/, `${path.relative(dir, file)} 仍有 window.prompt`);
  }
});

test("备注合并：新数据读 note，旧数据回退「用户名 · URL」", () => {
  const noteOf = SecretsView.noteOf;
  assert.equal(noteOf({ username: "neo", url: "https://a.b" }), "neo · https://a.b");
  assert.equal(noteOf({ note: "工作邮箱", username: "neo" }), "工作邮箱");
  assert.equal(noteOf({}), "");
  assert.equal(noteOf(null), "");
});

test("保存路径只写 meta.note，不再写 username/url", () => {
  const src = viewSrc("secrets");
  assert.doesNotMatch(src, /username:\s*f\.username/);
  assert.doesNotMatch(src, /url:\s*f\.url/);
  assert.match(src, /meta\.note = note/);
  assert.match(src, /label: "备注"/);
  assert.doesNotMatch(src, /备注用户名|备注 URL/);
});

// 备注合并成单字段后 meta.username 不再写入，行内复制用户名永远弹「没有填用户名」，
// 用户已确认删除（2026-12-10 反馈）。旧数据里的 username 仍必须能在备注位看到。
// 一个用例只挂一次视图：贴片按组件路径记 hook 槽位，同一用例里连挂两份会串帧。
const OLD_ROW = {
  id: "sec_1",
  name: "it",
  kinds: ["password"],
  meta: JSON.stringify({ username: "neo", url: "https://a.b" }),
  updatedAt: 1,
};
function oldMetaApi(row) {
  return {
    call(action) {
      if (action === "vault.secretList") return Promise.resolve({ ok: true, result: { items: [row] } });
      if (action === "vault.status") return Promise.resolve({ ok: true, result: { locked: false } });
      return Promise.resolve({ ok: true, result: { items: [] } });
    },
  };
}

for (const variant of ["narrow", "compact", "mid"]) {
  test("凭据行不再有「复制用户名」（" + variant + "）：只剩复制密码与更多，旧数据走备注", async () => {
    const view = mountSecrets(oldMetaApi(OLD_ROW), variant);
    view.paint(); await flush(); view.paint(); await flush();
    const tree = view.paint();

    assert.doesNotMatch(texts(tree), /复制用户名/, variant + " 仍有「复制用户名」入口");
    assert.equal(byClass(tree, "wbv-sec-user").length, 0, variant + " 仍在单独渲染用户名一行");
    const labels = walk(tree, []).map(function (n) { return String((n.props && n.props["aria-label"]) || ""); });
    assert.equal(labels.filter(function (l) { return l === "复制用户名"; }).length, 0, variant + " 的行内动作里还有复制用户名");
    assert.equal(labels.filter(function (l) { return l === "复制密码"; }).length, 1, variant + " 要留复制密码");
    assert.equal(labels.filter(function (l) { return l === "更多操作"; }).length, 1, variant + " 要留更多操作");
    // 旧数据回退：meta.username 与 meta.url 由 noteOf 拼进「备注」，不因删按钮而消失。
    assert.match(texts(tree), /neo · https:\/\/a\.b/, variant + " 旧数据的用户名没有退到备注里");
  });
}

test("凭据详情屏不再有「用户名」字段：旧数据只在备注里出现", async () => {
  const view = mountSecrets(oldMetaApi(OLD_ROW), "narrow");
  view.paint(); await flush(); view.paint(); await flush();
  rowButton(view.paint()).props.onClick();
  await flush();
  const detail = view.paint();
  assert.doesNotMatch(texts(detail), /用户名/, "详情屏仍有用户名字段");
  assert.match(texts(detail), /备注/);
  assert.match(texts(detail), /neo · https:\/\/a\.b/, "详情屏备注要能看到旧数据的用户名");
});

test("凭据弹窗不再兼任凭据集归属：两步、无勾选、保存不碰挂载", () => {
  // 表单弹层单独一份（views/secrets-form.cjs）：两步校验的断言要扫这两个文件。
  const src = viewSrc("secrets")
    + fs.readFileSync(path.join(dir, "views/secrets-form.cjs"), "utf8")
    + fs.readFileSync(path.join(dir, "views/secrets-dialogs.cjs"), "utf8");
  // 凭据集归属只在凭据集页完成（vault.setAttachSecret / setDetachSecret 由凭据集页与详情页调用）
  assert.doesNotMatch(src, /所属凭据集（可多选）/, "弹窗里不再有凭据集勾选");
  assert.doesNotMatch(src, /wbv-check-list/, "勾选清单的渲染一并删掉");
  assert.doesNotMatch(src, /toggleSet|syncSets|rowSetIds/, "凭据集同步链路整段删净");
  assert.doesNotMatch(src, /vault\.setAttachSecret|vault\.setDetachSecret/, "保存不再读写凭据集挂载");
  // 窄屏 v2：新增/编辑改走「类型 → 字段 → 归属分组」分步表单，归属凭据集在里面选。
  assert.match(src, /payload\.setId/, "新增可在分步表单里选归属凭据集");
  assert.doesNotMatch(src, /vault\.setAttachSecret|vault\.setDetachSecret/, "保存仍不碰凭据集挂载");
  // 备注并入第 2 步，弹窗回归两步；空壳的「凭据集与备注」步不存在
  assert.doesNotMatch(src, /凭据集与备注/);
  assert.match(src, /label: "明文与备注"/);
  const steps = src.match(/key: "(?:basic|secret|meta)"/g) || [];
  assert.equal(steps.length, 2, "凭据弹窗只剩两步");
  // 所属凭据集仍可查看，但不再占列表列：改成操作列按钮 + 只读弹窗（2026-12-06 用户反馈行高被撑爆）。
  assert.match(src, /"aria-label": "查看所属凭据集"/);
  assert.match(src, /setIndex\[id\]/);
});

test("凭据集页：左栏按每页 10 条分页，搜索回第 1 页，删除后页码收敛", () => {
  const src = viewSrc("sets");
  assert.match(src, /var SET_PAGE_SIZE = 10;/, "每页 10 条");
  assert.match(src, /ListPager\.clampPage\(M\.snap\.page, M\.items\.length, M\.pageSize\)/, "渲染前收敛页码");
  assert.match(src, /ListPager\.pageSlice\(M\.items, page, M\.pageSize\)/, "只渲染当前页切片");
  assert.match(src, /function setQ\(v\) \{ set\(\{ q: v, page: 1 \}\); \}/, "搜索变化回第 1 页");
  assert.match(src, /pageCount\(M\.items\.length, M\.pageSize\) <= 1/, "只有一页时不显示分页条");
  assert.doesNotMatch(src, /items\.map\(function \(set\)/, "不再全量渲染左栏");
});

test("凭据集组页：建组走弹窗，顶部不再有内联建组表单", () => {
  const src = viewSrc("groups")
    + fs.readFileSync(path.join(dir, "views/groups-form.cjs"), "utf8");
  assert.doesNotMatch(src, /新凭据集组名称/);
  assert.doesNotMatch(src, /wbv-card wbv-row/);
  // 弹层外壳改成共享 overlay（ui/dialog.cjs），不再手拼遮罩 + 弹窗容器
  assert.doesNotMatch(src, /className: "wbv-modal"/);
  assert.doesNotMatch(src, /className: "wbv-modal-box"/);
  assert.match(src, /require\("\.\.\/ui\/dialog\.cjs"\)/);
  assert.match(src, /h\(Dialog, \{/);
  assert.match(src, /label: "凭据集（可多选）"/);
  assert.match(src, /kind: "primary", onClick: M\.openCreate/);
});

test("凭据集组页：凭据集选择器复用共享清单，搜索走后端、本地每页 20 条", () => {
  const src = viewSrc("groups")
    + fs.readFileSync(path.join(dir, "views/groups-form.cjs"), "utf8");
  assert.match(src, /require\("\.\.\/\.\.\/\.\.\/lib\/filter-checklist\.cjs"\)/);
  assert.match(src, /h\(FilterChecklist, \{/);
  assert.match(src, /title: "全部凭据集"/);
  assert.match(src, /searchPlaceholder: "搜索凭据集名、账号或描述"/);
  assert.match(src, /"vault\.setList", pickQ \? \{ q: pickQ \} : \{\}/);
  assert.match(src, /var PICK_PAGE = 20;/);
  assert.match(src, /slice\(0, pickS\[0\]\.page \* PICK_PAGE\)/);
  assert.match(src, /onClear: pickClear/);
  // 已选跨搜索保留：搜索与页码只动 pickS，不重置 createS.setIds
  assert.match(src, /function pickQuery\(v\)/);
  assert.doesNotMatch(src, /pickQuery[\s\S]{0,200}setIds: \[\]/);
});

test("凭据集组页：创建时先 groupCreate 再逐个 groupAttachSet，Esc 可关、创建中不可关", () => {
  const src = viewSrc("groups")
    + fs.readFileSync(path.join(dir, "views/groups-form.cjs"), "utf8");
  assert.match(src, /vault\.groupCreate/);
  assert.match(src, /vault\.groupAttachSet/);
  // Esc 不再由视图自写 window 监听，改由共享 overlay 的 closeOnEscape 收口
  assert.doesNotMatch(src, /e\.key === "Escape"/);
  assert.doesNotMatch(src, /window\.addEventListener\("keydown"/);
  assert.match(src, /closeOnEscape: !formS\[0\]\.busy/);
  // 创建中不可关：共享模型里关闭动作对 busy 直接返回，Esc/遮罩的开关由表单传 closeOnEscape 收口。
  assert.match(src, /if \(f && f\.busy\) return;/);
  assert.match(src, /个凭据集挂载失败/);
});

test("凭据集组页：详情只读预览凭据集，改挂载走「编辑」面板且只对差异发请求", () => {
  const src = viewSrc("groups")
    + fs.readFileSync(path.join(dir, "views/groups-form.cjs"), "utf8");
  // 右栏不再直写库：checkbox 与 toggleSet 整段删掉，挂载凭据集按名称排序只读渲染
  assert.doesNotMatch(src, /toggleSet/, "详情里不再有直写库的勾选");
  assert.doesNotMatch(src, /type: "checkbox"[\s\S]{0,200}vault\.groupAttachSet/);
  assert.match(src, /还没挂凭据集/, "空组要提示去「编辑」里挂凭据集");
  assert.match(src, /String\(a\.name\)\.localeCompare\(String\(b\.name\), "zh-Hans-CN"\)/);
  // 卡片头「编辑」在「关联对象」之前，回填名称/描述/已挂凭据集
  // 抽屉 footer 与宽档卡片用的是同一组 key，两处都必须「编辑」在「关联对象」之前。
  const editIdx = src.indexOf('key: "edit"');
  const subjectsIdx = src.indexOf('key: "subjects"');
  assert.ok(editIdx > 0 && subjectsIdx > editIdx, "「编辑」按钮要在「关联对象」之前");
  assert.match(src, /setIds: setsOfGroup\(row\)\.map\(function \(s\) \{ return s\.id; \}\)/);
  // 编辑提交：名称/描述都没改不发 groupUpdate，凭据集只发差异
  assert.match(src, /var update = renamed \|\| redescribed/);
  assert.match(src, /filter\(function \(id\) \{ return attached\.indexOf\(id\) < 0; \}\)/);
  assert.match(src, /filter\(function \(id\) \{ return \(f\.setIds \|\| \[\]\)\.indexOf\(id\) < 0; \}\)/);
  assert.match(src, /vault\.groupUpdate/);
  // 新建与编辑共用同一份表单，不复制第二套字段
  const formTitles = src.match(/title: formS\[0\]\.mode === "edit"/g) || [];
  assert.equal(formTitles.length, 1, "只有一个表单弹窗");
  assert.equal((src.match(/label: "凭据集组名称"/g) || []).length, 1, "名称字段只写一份");
});

test("凭据集页：不再选凭据集类型/填账号；凭据弹窗的类型多选保留在凭据页", () => {
  const sets = fs.readFileSync(path.join(dir, "views/sets.cjs"), "utf8");
  assert.doesNotMatch(sets, /凭据集类型/, "凭据集不再区分类型");
  assert.doesNotMatch(sets, /accountText|draftS\[0\]\.account/, "凭据集不再有账号字段");
  // 凭据集弹窗第三步（新建凭据）已移除，类型多选只剩凭据页一份，别在凭据集页复活。
  assert.doesNotMatch(sets, /K\.kindChecks/, "凭据集弹窗不再有类型多选");
  assert.doesNotMatch(sets, /kinds: \["password"\]/, "不再有新建凭据的默认类型");

  const secrets = viewSrc("secrets")
    + fs.readFileSync(path.join(dir, "views/secrets-form.cjs"), "utf8");
  assert.match(secrets, /类型（可多选）/);
  assert.match(secrets, /K\.kindChecks/);
  assert.match(secrets, /类型至少要选一个/);
  assert.match(secrets, /kinds: K\.kindsOf\(row\)/);
});

test("凭据页：类型筛选改多选默认全选，命中口径是任一类型", () => {
  const K = require("../client/ui/kinds.cjs");
  const phone = { kinds: ["account", "phone"] };
  assert.equal(K.matchesKinds(phone, ["account"]), true, "勾账号应命中手机号类凭据");
  assert.equal(K.matchesKinds(phone, ["phone", "id_card"]), true, "并集里任一命中即可");
  assert.equal(K.matchesKinds(phone, ["password"]), false);
  assert.equal(K.matchesKinds(phone, []), false, "取消全部勾选不返回全部");
  assert.equal(K.matchesKinds({}, ["other"]), true, "没有类型行的凭据按「其它」命中");
  assert.equal(K.matchesKinds({}, ["account"]), false);

  const secrets = viewSrc("secrets");
  // 旧实现的坑：onChange 里 setTimeout(load) 读到的仍是上一轮的 kind 状态。
  assert.doesNotMatch(secrets, /setTimeout\(load/, "筛选不得再用晚一拍的 setTimeout 刷新");
  assert.match(secrets, /selectAll: true/, "类型筛选要能一键全选");
  assert.match(secrets, /K\.CREATABLE_KINDS\.slice\(\)/, "默认全选");
  assert.match(secrets, /K\.matchesKinds/, "命中口径走共享谓词");
  assert.match(secrets, /vault\.secretList", \{ q: now\(\)\.q \}/, "类型不再作为请求参数：客户端过滤即时生效");
  // 0.7.40 起计数从工具条尾部挪到页头，文案带上量词，口径仍是「可见行数」。
  assert.match(secrets, /M\.rows\.length \+ " 条凭据"/, "计数与实际可见行一致");
  assert.match(secrets, /未选择类型/, "全部取消要给出空态而不是静默显示全部");
});

test("凭据集页：弹窗只剩两步，只关联已有凭据，新建凭据入口不在弹窗里", () => {
  const src = viewSrc("sets");
  assert.match(src, /FormDialog/, "凭据集弹窗改用分步外壳");
  assert.match(src, /"基本信息"/);
  assert.match(src, /"关联凭据"/);
  assert.doesNotMatch(src, /"新建凭据"/, "第三步已移除");
  assert.doesNotMatch(src, /新凭据名称/, "弹窗里不再有新建凭据字段");
  assert.doesNotMatch(src, /SecretField/, "明文输入随第三步一起移除");
  assert.doesNotMatch(src, /wbv-kindgrid/, "类型网格不复存在");
  assert.doesNotMatch(src, /addNewSecret|newSecrets|加入待建清单/, "新建凭据的草稿与入口删净");
  assert.match(src, /if \(secrets\.length\) body\.secrets = secrets/, "数组为空时不传 secrets");
  assert.match(src, /secrets\.push\(\{ id: id, note: String\(notes\[id\] \|\| ""\) \}\)/, "只提交已有凭据的 id 与关联备注");
  const actions = fs.readFileSync(path.join(dir, "../lib/domain/actions-sets.js"), "utf8");
  assert.match(actions, /vault\.writeSecretToSet/);
  assert.match(actions, /secrets: SECRETS_INPUT/, "后端内联新建能力与 schema 不动");
});

test("弹层统一走共享 overlay：视图里不再手拼遮罩，外壳只保留一份", () => {
  const overlay = fs.readFileSync(path.join(process.cwd(), "packages/addons/lib/overlay.cjs"), "utf8");
  assert.match(overlay, /e\.key === "Escape"/);
  assert.match(overlay, /querySelectorAll\(focusableSelector\)/);

  const dialog = fs.readFileSync(path.join(dir, "ui/dialog.cjs"), "utf8");
  assert.match(dialog, /lib\/overlay\.cjs/);
  assert.match(dialog, /maskClass: "wbv-modal"/);
  assert.match(dialog, /dialogClass: "wbv-modal-box"/);

  for (const f of ["views/secrets.cjs", "views/sets.cjs", "views/groups.cjs", "views/status.cjs", "ui/ask-passphrase.cjs"]) {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    assert.doesNotMatch(src, /className: "wbv-modal"/, `${f} 仍在手拼遮罩`);
    assert.doesNotMatch(src, /className: "wbv-modal-box"/, `${f} 仍在手拼弹窗容器`);
    assert.doesNotMatch(src, /stopPropagation\(\)/, `${f} 仍靠阻止冒泡实现「点遮罩不关闭」`);
  }
});

test("危险操作不再用 window.confirm，改应用内二次确认", () => {
  for (const f of ["views/secrets.cjs", "views/sets.cjs", "views/groups.cjs"]) {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    assert.doesNotMatch(src, /window\.confirm\(/, `${f} 仍在用 window.confirm`);
  }
  // 弹层外壳集中在 views/secrets-dialogs.cjs，扫描时把两个文件拼起来看。
  const secrets = viewSrc("secrets") +
    fs.readFileSync(path.join(dir, "views/secrets-dialogs.cjs"), "utf8");
  assert.match(secrets, /ConfirmDialog/);
  assert.match(secrets, /"vault\.secretDelete"/);
});

test("样式只用主题 token：var() 之外不出现写死颜色", () => {
  const src = fs.readFileSync(path.join(dir, "ui/styles.cjs"), "utf8");
  const withoutVars = src.replace(/var\([^)]*\)/g, "");
  assert.doesNotMatch(withoutVars, /#[0-9a-fA-F]{3,8}\b/, "styles.cjs 在 var() 之外出现了写死颜色");
  assert.doesNotMatch(withoutVars, /\b(?:rgba?|hsla?)\(/, "styles.cjs 在 var() 之外出现了字面色值");
  // 主按钮前景色必须是主题 token：曾误用未定义的 --wb-on-accent，深色下会退回继承色
  assert.doesNotMatch(src, /--wb-on-accent/);
  assert.match(src, /--dsw-alias-label-primary-inverted/);
});

test("共享 call：服务端 ok:false 必须 reject，不能当成功返回", async () => {
  const locked = { call: () => Promise.resolve({ ok: false, error: "保险箱已锁定，请先解锁" }) };
  await assert.rejects(() => C.call(locked, "vault.secretCreate", {}), /保险箱已锁定/);

  const bad = { call: () => Promise.reject(new Error("网络异常")) };
  await assert.rejects(() => C.call(bad, "vault.secretList", {}), /网络异常/);

  // 业务结果里自带的 ok 字段在 result 里，不能被当成失败
  const okApi = { call: () => Promise.resolve({ ok: true, result: { id: "sec_1", ok: true, setId: null } }) };
  assert.deepEqual(await C.call(okApi, "vault.secretCreate", {}), { id: "sec_1", ok: true, setId: null });
});

test("凭据页：create 参数不含 id，保存成功后无条件刷新列表", () => {
  const src = viewSrc("secrets");
  // 回归：曾经把 id/secret 写成 undefined 参与 payload，schema 是 additionalProperties:false
  assert.doesNotMatch(src, /id: f\.id \|\| undefined/);
  assert.doesNotMatch(src, /secret: f\.secret \|\| undefined/);
  assert.match(src, /if \(f\.id\) payload\.id = f\.id;/);
  // 明文恒带：编辑面板里显示的就是当前值，留空不再有「不轮换」语义。
  assert.match(src, /payload\.secret = f\.secret;/);
  assert.match(src, /vault\.secretReveal/, "编辑时回填当前明文");
  // 保存只写凭据本身：不再有凭据集挂载链路，成功即关闭弹窗并刷新列表
  assert.doesNotMatch(src, /syncSets|rowSetIds|toggleSet/);
  assert.doesNotMatch(src, /vault\.setAttachSecret|vault\.setDetachSecret/);
  assert.match(src, /form: Parts\.emptyForm\(\) \}\);\s*load\(\);/);
});

test("凭据页：锁定态有提示和解锁入口，失败时保留弹窗", () => {
  const src = viewSrc("secrets");
  assert.match(src, /保险箱已锁定，请先解锁再保存/);
  assert.match(src, /var status = now\(\)\.status;/);
  assert.match(src, /status && status\.locked/);
  assert.match(src, /"解锁"/);
  assert.match(src, /C\.call\(api, "vault\.unlock"/);
  assert.match(src, /if \(isLockedText\(text\)\) askUnlock\(/);
  // 失败分支不能关弹窗（editingS 保持 true），且要和后端对齐状态
  assert.match(src, /var text = C\.errText\(e\);\s*set\(\{ msg: text \}\);\s*\/\/ 失败也要刷新/);
  assert.match(src, /if \(isLockedText\(text\)\) askUnlock\("保险箱已锁定，输入主口令后会自动继续保存。"\);/);
});

/**
 * 极简 hook 宿主：按「组件在树里的路径」分配槽位，让视图函数能被反复调用（重绘）。
 * 分步弹窗把弹窗树拆成多个组件（外壳 + 步骤条 + 页脚），全局序号会随弹窗开合漂移，
 * 所以这里像 React 一样按组件实例隔离状态：同一路径的组件共享槽位，不同路径互不干扰。
 */
function mountSecrets(api, variant) {
  const frames = new Map();
  let frame = null;
  let epoch = 0;
  function frameOf(key) {
    let f = frames.get(key);
    if (!f) { f = { slots: [], effects: [], idx: 0 }; frames.set(key, f); }
    f.epoch = epoch;
    return f;
  }
  // 0.3.9 起视图的 effect 带依赖（guard.ready / guard.locked），假 React 必须像真 React 一样
  // 在依赖变化时重跑，否则解锁守卫永远停在「读取中」。
  function depsChanged(slot, deps) {
    if (!slot) return true;
    if (!deps) return !!slot.first;
    if (!slot.deps || slot.deps.length !== deps.length) return true;
    return deps.some(function (d, k) { return d !== slot.deps[k]; });
  }
  const FakeReact = {
    useState(init) {
      const f = frame;
      const i = f.idx;
      f.idx += 1;
      if (!(i in f.slots)) f.slots[i] = typeof init === "function" ? init() : init;
      return [f.slots[i], function (v) { f.slots[i] = typeof v === "function" ? v(f.slots[i]) : v; }, i];
    },
    useRef(init) {
      const f = frame;
      const i = f.idx;
      f.idx += 1;
      if (!(i in f.slots) || !f.slots[i] || typeof f.slots[i] !== "object" || !("current" in f.slots[i])) {
        f.slots[i] = { current: init };
      }
      return f.slots[i];
    },
    useEffect(fn, deps) {
      const f = frame;
      const i = f.idx;
      f.idx += 1;
      if (!depsChanged(f.effects[i], deps)) return;
      if (f.effects[i] && typeof f.effects[i].cleanup === "function") f.effects[i].cleanup();
      f.effects[i] = { deps: deps ? deps.slice() : null, first: false, cleanup: fn() };
    },
    useMemo(fn) { return fn(); },
    useCallback(fn) { return fn; },
  };
  // 展开组件函数：每层按路径建帧，宿主元素的 children 递归展开，测试拿到的就是纯元素树。
  function expand(node, path) {
    if (!node || typeof node !== "object") return node;
    if (Array.isArray(node)) return node.map(function (n, i) { return expand(n, path + "[" + i + "]"); });
    if (typeof node.type === "function") {
      const key = path + "|" + (node.type.displayName || node.type.name || "anon");
      const prev = frame;
      const f = frameOf(key);
      f.idx = 0;
      frame = f;
      let out;
      try { out = node.type(node.props); } finally { frame = prev; }
      return expand(out, key);
    }
    if (!node.props || node.props.children === undefined) return node;
    return { type: node.type, props: Object.assign({}, node.props, { children: expand(node.props.children, path + "/kids") }) };
  }
  function paint() {
    epoch += 1;
    const prev = frame;
    const f = frameOf("root");
    f.idx = 0;
    frame = f;
    let tree;
    const View = SecretsShells[variant] || SecretsShells.wide;
    try { tree = View({ h, api, lang: "zh", variant: variant, React: FakeReact }); } finally { frame = prev; }
    const out = expand(tree, "root");
    // 真 React 里弹窗关闭就是卸载、状态清零；这一轮没出现的组件帧直接丢掉，模拟卸载。
    for (const [key, slot] of frames) if (slot.epoch !== epoch) frames.delete(key);
    return out;
  }
  return { paint };
}

function walk(node, out) {
  if (!node || typeof node !== "object") return out;
  if (Array.isArray(node)) {
    node.forEach(function (n) { walk(n, out); });
    return out;
  }
  if (typeof node.type === "function") return walk(node.type(node.props), out);
  out.push(node);
  if (node.props && node.props.children !== undefined) walk(node.props.children, out);
  return out;
}

function texts(tree) {
  return walk(tree, []).map(function (n) {
    const c = n.props && n.props.children;
    return typeof c === "string" ? c : "";
  }).join(" | ");
}

function button(tree, label) {
  const hit = walk(tree, []).filter(function (n) {
    return n.type === "button" && (n.props.children === label || texts(n.props.children).split(" | ").filter(Boolean).join("") === label);
  });
  return hit[hit.length - 1] || null;
}

/** 按 aria-label 找按钮：字段内的「点按显示」按钮没有可见文案，只能靠标签定位。 */
function buttonByLabel(tree, label) {
  return walk(tree, []).find(function (n) { return n.type === "button" && n.props["aria-label"] === label; }) || null;
}

function fieldInput(tree, i) {
  return walk(tree, []).filter(function (n) { return n.type === "input"; })[i];
}

// 分步弹窗：按 placeholder / type 定位输入框，不依赖字段在整棵树里的绝对序号。
function inputBy(tree, match) {
  return walk(tree, []).filter(function (n) {
    if (n.type !== "input") return false;
    if (match.type && n.props.type !== match.type) return false;
    if (match.placeholder && String(n.props.placeholder || "").indexOf(match.placeholder) < 0) return false;
    return true;
  })[0];
}

async function flush() {
  for (let i = 0; i < 12; i += 1) await Promise.resolve();
}

test("保存成功后弹窗关闭、列表出现新凭据；失败时保留弹窗并显示错误原文", async () => {
  const calls = [];
  let created = null;
  const api = {
    call(action, args) {
      calls.push({ action: action, args: args });
      if (action === "vault.secretCreate") {
        if (created) return Promise.resolve({ ok: false, error: "保险箱已锁定，请先解锁" });
        created = { id: "sec_1", name: args.name, kinds: args.kinds, meta: JSON.stringify(args.meta || {}), setIds: [] };
        return Promise.resolve({ ok: true, result: { id: "sec_1", ok: true, setId: null } });
      }
      if (action === "vault.secretList") {
        return Promise.resolve({ ok: true, result: { items: created ? [created] : [] } });
      }
      if (action === "vault.status") return Promise.resolve({ ok: true, result: { locked: false, passphraseHint: "a1b2c3d4" } });
      return Promise.resolve({ ok: true, result: { items: [] } });
    },
  };

  const view = mountSecrets(api);
  let tree = view.paint();
  // 解锁守卫要等 vault.status 落地并重渲染，然后才发 vault.secretList。
  await flush();
  tree = view.paint();
  await flush();
  tree = view.paint();
  assert.match(texts(tree), /还没有凭据/);

  button(tree, "新增凭据").props.onClick();
  tree = view.paint();
  // 弹窗只剩两步：第 1 步名称 → 第 2 步明文与备注 → 保存
  inputBy(tree, { placeholder: "工作邮箱" }).props.onChange({ target: { value: "ID_CARD" } });
  tree = view.paint();
  button(tree, "下一步").props.onClick();
  tree = view.paint();
  assert.match(texts(tree), /明文与备注/);
  inputBy(tree, { type: "password" }).props.onChange({ target: { value: "123456789012345678" } });
  tree = view.paint();
  button(tree, "保存").props.onClick();

  await flush();
  tree = view.paint();

  const create = calls.filter(function (c) { return c.action === "vault.secretCreate"; })[0];
  assert.ok(create, "应该真的调用了 secretCreate");
  assert.equal("id" in create.args, false, "create 参数不能带 id 键");
  assert.equal(create.args.name, "ID_CARD");
  assert.deepEqual(create.args.kinds, ["password"]);
  // 成功：弹窗关闭 + 列表里出现这条
  assert.doesNotMatch(texts(tree), /保存中…/);
  assert.match(texts(tree), /ID_CARD/);
  assert.doesNotMatch(texts(tree), /还没有凭据/);

  // 失败：保留弹窗、显示服务端原文、并弹出解锁框
  button(tree, "新增凭据").props.onClick();
  tree = view.paint();
  inputBy(tree, { placeholder: "工作邮箱" }).props.onChange({ target: { value: "ID_CARD2" } });
  tree = view.paint();
  button(tree, "下一步").props.onClick();
  tree = view.paint();
  inputBy(tree, { type: "password" }).props.onChange({ target: { value: "123456789012345678" } });
  tree = view.paint();
  button(tree, "保存").props.onClick();
  await flush();
  tree = view.paint();
  assert.match(texts(tree), /保险箱已锁定，请先解锁/);
  assert.match(texts(tree), /解锁保险箱/);
});

// ── 站点「凭据集组」插槽贡献 ───────────────────────────────────────────────
// 站点只放落点（kit.Slot 包一层宿主 Slot，宿主没提供时降级为空），入口与弹窗由保险箱贡献；这里锁住两件事：
// 组件只认 kind=site（装在邮件等落点上要渲染成 null），以及关联只写 vault.bind/unbind。
const SlotBindSiteGroups = require("../client/views/slot-bind-site-groups.cjs")({
  React: React,
  h: h,
  injectCss: () => {},
});

function renderSlot(props) {
  return renderToStaticMarkup(h(SlotBindSiteGroups, Object.assign({ h, lang: "zh" }, props)));
}

test("站点插槽贡献：只认 kind=site，别的条目渲染成空", () => {
  assert.equal(renderSlot({ item: { kind: "mail.message", id: "m1", title: "邮件" } }), "");
  assert.equal(renderSlot({ item: null }), "");
  const html = renderSlot({ item: { kind: "site", id: "s1", title: "站点 A" } });
  assert.match(html, /凭据集组/);
  // 常态下不预渲染弹窗，点开才加载凭据集组
  assert.doesNotMatch(html, /勾选即关联/);
});

test("站点插槽贡献：关联只走 vault.bind / vault.unbind，只读列表走 groupList 与 bindingsOf", () => {
  const src = fs.readFileSync(path.join(dir, "views/slot-bind-site-groups.cjs"), "utf8");
  assert.match(src, /var KIND = "site";/);
  assert.match(src, /"vault\.groupList"/);
  assert.match(src, /"vault\.bindingsOf", \{ subjectType: KIND, subjectId: item\.id \}/);
  assert.match(src, /"vault\.bind", \{ subjectType: KIND, subjectId: item\.id, groupId: id \}/);
  assert.match(src, /"vault\.unbind", \{ subjectType: KIND, subjectId: item\.id, groupId: id \}/);
  // 不自己写库、不重复拼一套遮罩
  assert.doesNotMatch(src, /(INSERT|UPDATE|DELETE)\s+(INTO|FROM)?\s*vault_binding/i);
  assert.doesNotMatch(src, /className: "wbv-modal"/);
  assert.match(src, /require\("\.\.\/ui\/dialog\.cjs"\)/);
});

test("站点插槽贡献：清单改用共享 filter-checklist，可搜索、按行禁用、无自定义色不画点", () => {
  const src = fs.readFileSync(path.join(dir, "views/slot-bind-site-groups.cjs"), "utf8");
  // 老的内联标签云 DOM 与样式名不能再出现
  assert.doesNotMatch(src, /wbv-check-list|wbv-check"|wbv-dot/);
  assert.match(src, /require\("\.\.\/\.\.\/\.\.\/lib\/filter-checklist\.cjs"\)/);
  // 勾选即写库，所以关掉「清空」（那等于一键解绑）
  assert.match(src, /hideClear: true/);
  assert.match(src, /disabledIds: busyS\[0\] \? \[busyS\[0\]\] : \[\]/);
  assert.match(src, /searchPlaceholder: en \? "Search group name" : "搜索凭据集组名"/);
  assert.match(src, /selectedSuffix: en \? " groups" : " 个凭据集组"/);
  // 色点只在凭据集组确实带自定义颜色时传入
  assert.match(src, /dot: group\.color \? String\(group\.color\) : ""/);
  assert.match(src, /meta: \(group\.secretCount \|\| 0\) \+/);
  // 三态：加载、空态、无匹配都走共享组件或共享空态
  assert.match(src, /emptyText: en \? "No groups" : "还没有凭据集组"/);
  assert.match(src, /noMatchText: en \? "No matching groups" : "没有匹配的凭据集组"/);
  assert.match(src, /Page\.EmptyState/);
});

test("站点插槽贡献：保险箱声明贡献、站点声明落点，两边成对", () => {
  const vaultClient = fs.readFileSync(path.join(dir, "client.src.cjs"), "utf8");
  assert.match(
    vaultClient,
    /slots: \[\{ slot: "item\.actions", id: "vault\.bind-site-groups", order: 90, component: slotBindSiteGroups \}\]/,
  );
  const vaultLib = fs.readFileSync(path.join(process.cwd(), "packages/addons/vault/lib/index.js"), "utf8");
  assert.match(vaultLib, /slots: \["item\.actions"\]/);

  // 站点客户端按行数规范拆成入口 + kit + views，插槽贡献搬到了 views/sites-body.cjs：断言扫整个目录。
  // 插槽落点会随站点页的拆分在 client 目录里搬家，所以扫整个目录，不列死文件名。
  const sitesClientDir = path.join(process.cwd(), "packages/addons/sites/client");
  const sitesClient = fs.readdirSync(sitesClientDir, { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".cjs"))
    .map((f) => fs.readFileSync(path.join(sitesClientDir, f), "utf8"))
    .join("\n");
  assert.match(sitesClient, /h\(Slot, \{\s*slot: "item\.actions",\s*item: \{ kind: "site", id: s\.id, title: s\.siteName \}/);
  // 站点不再有自己那套只读弹窗与按钮
  assert.doesNotMatch(sitesClient, /VaultGroupsModal/);
  assert.equal(fs.existsSync(path.join(process.cwd(), "packages/addons/sites/client/ui/vault-groups-modal.cjs")), false);
  const sitesLib = fs.readFileSync(path.join(process.cwd(), "packages/addons/sites/lib/index.js"), "utf8");
  assert.match(sitesLib, /slotHosts: \["item\.actions"\]/);
  assert.match(sitesLib, /registerSiteSubject\(\)/);
});

test("明文弹层抽成共享模块：凭据页与凭据集详情页 require 同一份", () => {
  const secrets = viewSrc("secrets");
  const sets = viewSrc("sets");
  const reveal = fs.readFileSync(path.join(dir, "ui/reveal.cjs"), "utf8");

  assert.match(secrets, /require\("\.\.\/\.\.\/ui\/reveal\.cjs"\)/, "凭据页引用共享模块");
  assert.match(sets, /require\("\.\.\/\.\.\/ui\/reveal\.cjs"\)/, "凭据集详情页引用共享模块");
  assert.match(reveal, /vault\.secretReveal/, "共享模块负责取明文");
  assert.match(reveal, /凭据明文 · /, "弹层标题只写一份");

  // 弹层实现不许再各自内联：两页都不再自己渲染 .wbv-secret 与 revealS 状态。
  assert.doesNotMatch(secrets, /revealS/, "凭据页不再持有明文状态");
  assert.doesNotMatch(secrets, /className: "wbv-secret"/, "凭据页不再内联明文弹层");
  assert.doesNotMatch(secrets, /wbv-secret-form-title[\s\S]*reveal/, "明文弹层标题不再写在凭据页");
  assert.doesNotMatch(secrets, /h\(Dialog, \{\s*\n?\s*h: h,\s*\n?\s*React: React,\s*\n?\s*title: "凭据明文/, "凭据页不再内联 Dialog 明文弹层");
  assert.doesNotMatch(sets, /revealS/, "凭据集页不自己管明文状态");
  assert.doesNotMatch(sets, /wbv-secret/, "凭据集页不自己渲染明文区");

  // 凭据集详情改成一条一行，每行只有一枚只读的小眼睛（操作列的位置在卡片行右侧）。
  assert.match(sets, /actions: \[/, "详情行带操作区");
  assert.match(sets, /title: "查看明文"/, "详情行有查看明文入口");
  assert.match(sets, /aria-label": "查看明文"/, "图标按钮带可读名称");
  assert.match(sets, /M\.reveal\.show\(s\)/, "点击按行取明文");
});

test("共享明文模块：明文只活在组件 state 里，关闭即清空", () => {
  const reveal = fs.readFileSync(path.join(dir, "ui/reveal.cjs"), "utf8");
  // 不允许把明文写到模块级变量、window、localStorage 或 console。
  assert.doesNotMatch(reveal, /^(var|let)\s+\w*secret\w*\s*=\s*(?!React)/m, "明文不得存模块级变量");
  assert.doesNotMatch(reveal, /localStorage|sessionStorage|window\./);
  assert.doesNotMatch(reveal, /console\.[a-z]+\(/);
  assert.match(reveal, /function closeReveal/, "有关闭入口");
  assert.match(reveal, /revealS\[1\]\(null\)/, "关闭时清空明文 state");
  assert.match(Reveal.name, /useReveal/, "导出的是工厂函数");
});

test("编辑凭据：回填当前明文、清空被拦下、关闭即清除", async () => {
  const calls = [];
  const row = { id: "sec_1", name: "工作邮箱", kinds: ["password"], meta: "{}", updatedAt: 1700000000000 };
  const api = {
    call(action, args) {
      calls.push({ action: action, args: args });
      if (action === "vault.secretList") return Promise.resolve({ ok: true, result: { items: [row] } });
      if (action === "vault.status") return Promise.resolve({ ok: true, result: { locked: false } });
      if (action === "vault.secretReveal") return Promise.resolve({ ok: true, result: { secret: "p@ss" } });
      return Promise.resolve({ ok: true, result: { items: [] } });
    },
  };

  // 编辑面板从窄档整行卡片进（宽档是表格行上的动作列），这里只测回填与校验。
  const view = mountSecrets(api, "compact");
  let tree = view.paint();
  await flush();
  tree = view.paint();
  await flush();
  tree = view.paint();

  rowButton(tree).props.onClick();
  await flush();
  tree = view.paint();
  button(tree, "编辑").props.onClick();
  await flush(); // 回填是异步的
  tree = view.paint();
  const revealCall = calls.filter(function (c) { return c.action === "vault.secretReveal"; }).pop();
  assert.deepEqual(revealCall.args, { id: "sec_1" }, "打开编辑就按 id 取当前明文");
  assert.doesNotMatch(texts(tree), /留空不轮换|不修改请留空/, "不再有留空不轮换的文案");

  button(tree, "下一步").props.onClick();
  tree = view.paint();
  const pass = inputBy(tree, { type: "password" });
  assert.equal(pass.props.value, "p@ss", "第 2 步明文已回填");
  assert.match(texts(tree), /已回填当前明文/, "提示说明已回填");

  // 清空后保存：必须被拦下，且不发 secretUpdate。
  pass.props.onChange({ target: { value: "" } });
  tree = view.paint();
  button(tree, "保存").props.onClick();
  await flush();
  tree = view.paint();
  assert.equal(calls.filter(function (c) { return c.action === "vault.secretUpdate"; }).length, 0, "空明文不得提交");
  assert.match(texts(tree), /请填写明文/, "提示要填写明文");

  // 只改备注：明文仍写回原值，保存后重新打开还是同一明文。
  inputBy(tree, { type: "password" }).props.onChange({ target: { value: "p@ss" } });
  tree = view.paint();
  button(tree, "保存").props.onClick();
  await flush();
  const update = calls.filter(function (c) { return c.action === "vault.secretUpdate"; }).pop();
  assert.ok(update, "应调用 vault.secretUpdate");
  assert.equal(update.args.secret, "p@ss", "明文写回原值");
});

test("编辑凭据：取明文被锁时拉主口令，取消则关掉面板", async () => {
  const calls = [];
  const row = { id: "sec_1", name: "工作邮箱", kinds: ["password"], meta: "{}", updatedAt: 1700000000000 };
  const api = {
    call(action, args) {
      calls.push({ action: action, args: args });
      if (action === "vault.secretList") return Promise.resolve({ ok: true, result: { items: [row] } });
      if (action === "vault.status") return Promise.resolve({ ok: true, result: { locked: false } });
      if (action === "vault.secretReveal") return Promise.reject(new Error("保险箱已锁定，请先解锁"));
      return Promise.resolve({ ok: true, result: { items: [] } });
    },
  };
  const view = mountSecrets(api, "compact");
  view.paint(); await flush(); view.paint(); await flush();
  let tree = view.paint();

  rowButton(tree).props.onClick();
  await flush();
  tree = view.paint();
  button(tree, "编辑").props.onClick();
  await flush();
  tree = view.paint();
  assert.match(texts(tree), /自动回填当前明文/, "锁定错误要弹出主口令框并说明会自动回填");

  button(tree, "取消").props.onClick();
  tree = view.paint();
  await flush();
  tree = view.paint();
  assert.doesNotMatch(texts(tree), /明文与备注/, "取消解锁应关闭编辑面板");
  assert.equal(calls.filter(function (c) { return c.action === "vault.secretUpdate"; }).length, 0, "取消后不得提交");
});

test("凭据类型一值一标签：多类型拆成多颗 pill，斜线拼接只留给 title", () => {
  const K = require("../client/ui/kinds.cjs");

  // 单类型视觉不变：仍然只有一颗 pill。
  assert.deepEqual(K.kindLabels(["password"]), ["密码"]);
  const one = renderToStaticMarkup(K.kindPills(h, ["password"]));
  // 只数胶囊本体（class 以 wbv-pill 结尾），胶囊内的 .wbv-pill-text 文字层不算一颗。
  assert.equal((one.match(/class="wbv-pill k-/g) || []).length, 1);
  assert.doesNotMatch(one, /密码 \//, "单类型不得出现分隔符");

  // 多类型：每种类型一颗 pill，容器复用 .wbv-chips（flex + wrap，窄屏不截断）。
  const many = renderToStaticMarkup(K.kindPills(h, ["password", "account"]));
  assert.equal((many.match(/class="wbv-pill k-/g) || []).length, 2);
  assert.match(many, /class="wbv-chips"/);
  assert.match(many, />密码</);
  assert.match(many, />账号</);
  assert.doesNotMatch(many, /密码 \/ 账号/, "列表里不得再出现斜线拼接的合成标签");

  // 拼接文本仍在：用于 title / aria-label，读屏一次能念全。
  assert.equal(K.kindsText(["password", "account"]), "密码 / 账号");
  assert.equal(K.kindsText([]), "其它", "没有类型时兜底为「其它」");
});

test("凭据类型一类一色：每种类型带自己的 k-<类型> 类，颜色全部由主题 token 混出", () => {
  const K = require("../client/ui/kinds.cjs");

  // 每条 pill 都带类型 id，样式按 id 分色；未知类型也能退到「其它」的类名。
  assert.deepEqual(K.kindEntries(["password", "account"]), [
    { id: "password", label: "密码" },
    { id: "account", label: "账号" },
  ]);
  assert.deepEqual(K.kindEntries([]), [{ id: "other", label: "其它" }]);
  assert.deepEqual(K.kindEntries(["id_card"]), [{ id: "id_card", label: "身份证号" }]);
  const html = renderToStaticMarkup(K.kindPills(h, K.CREATABLE_KINDS));
  for (const kind of K.CREATABLE_KINDS) {
    assert.match(html, new RegExp('class="wbv-pill k-' + kind + '"'), "缺 " + kind + " 的专属色类");
  }
  const classes = new Set((html.match(/class="wbv-pill k-([a-z_]+)"/g) || []));
  assert.equal(classes.size, K.CREATABLE_KINDS.length, "八种类型的类名必须互不相同");

  // 样式侧：八种类型各一个色相变量，且只用主题 token（不许出现写死色值）。
  const styles = fs.readFileSync(new URL("../client/ui/styles.cjs", import.meta.url), "utf8");
  for (const kind of K.CREATABLE_KINDS) {
    assert.match(styles, new RegExp("\\.wb-root \\.wbv-pill\\.k-" + kind + "\\{--wb-kind:"), "缺少 k-" + kind + " 的色相定义");
  }
  // 必须挂在 .wb-root 下：宿主对 .wbv-pill 有同特异度的通用外观规则且后注入，不加限定就会被盖成灰白。
  assert.match(styles, /\.wb-root \.wbv-pill\[class\*=' k-'\]\{background:color-mix\(in srgb,var\(--wb-kind/, "类型底色必须用 .wb-root 提升特异度");
  const kindStart = styles.indexOf(".wb-root .wbv-pill.k-password");
  const kindBlock = styles.slice(kindStart, kindStart + 4000);
  assert.doesNotMatch(kindBlock, /#[0-9a-fA-F]{3,6}\b/, "类型胶囊颜色不得写死十六进制色值");
});

test("凭据集页：关联备注能在弹窗里逐条填，详情表有「本凭据集备注」列", () => {
  const src = viewSrc("sets");
  // 详情由五列表格改成一条一行：备注仍在行内展示，空值给占位。
  assert.match(src, /note: s\.note \? s\.note : "未填备注"/, "行内仍有本凭据集备注与占位");
  assert.match(src, /未填备注/, "空备注要有占位，不能留空白歧义");
  assert.match(src, /function setNote\(id, value\)/, "弹窗里要能逐条改备注");
  assert.match(src, /note: String\(notes\[id\] \|\| ""\)/, "备注要随关联一起提交");
  assert.match(src, /var notes = \{\};/, "编辑时要回填已有备注");
  assert.doesNotMatch(src, /wbv-colorrow|wbv-colorchip/, "凭据集颜色输入已下线，不要再出现");
});

test("凭据集组页：左右分栏，明文件走操作列小眼睛弹层，与凭据页同一份", () => {
  const src = viewSrc("groups");

  // 分栏骨架复用凭据集页的 .wbv-split / .wbv-list（<=900px 自动单列），不再用整页表格。
  assert.match(src, /className: "wbv-split"/, "凭据集组页要用左右分栏");
  assert.match(src, /className: "wbv-list"/, "左栏是凭据集组列表");
  assert.match(src, /function renderGroupSets\(M, active\)/, "右栏要按凭据集分段展示组内凭据");
  assert.match(src, /className: "wbv-item"/, "左栏条目用 .wbv-item 按钮，不再退回整页表格");
  assert.doesNotMatch(src, /columns: \[\{ key: "name", label: "凭据集组" \}/, "凭据集组列表不再是表格列");

  // 明文：与凭据页/凭据集页共用 Reveal，操作列一枚眼睛按钮，不再占一整列输入框。
  assert.match(src, /var Reveal = require\("\.\.\/\.\.\/ui\/reveal\.cjs"\)/, "要复用共享明文弹层");
  assert.doesNotMatch(src, /SecretField|wbv-reveal-cell/, "行内明文输入框已下线");
  assert.doesNotMatch(src, /\{ key: "plain", label: "明文" \}/, "详情表不再有明文列");
  assert.match(src, /className: "wbv-cards"/, "组内凭据一条一行，不再压表格列");
  assert.match(src, /M\.reveal\.show\(sec\)/, "点小眼睛才取明文");
  assert.match(src, /reveal\.view/, "弹层要挂在视图根部");
  const closes = (src.match(/reveal\.close\(\);/g) || []).length;
  assert.ok(closes >= 4, "切组、刷新、锁定、删组都要关闭明文弹层，当前只有 " + closes + " 处");

  // 左栏分页：与凭据集页共用 list-pager，每页 20 个凭据集组，且分页条对过滤结果收敛。
  assert.match(src, /var ListPager = require\("\.\.\/\.\.\/\.\.\/\.\.\/lib\/list-pager\.cjs"\)/);
  assert.match(src, /var GROUP_PAGE_SIZE = 20;/);
  assert.match(src, /ListPager\.pageSlice\(M\.rows, page\(M\), M\.pageSize\)/);
  assert.match(src, /ListPager\.pageCount\(M\.rows\.length, M\.pageSize\) <= 1/, "只有多页才出分页条");

  // 左栏：顶部按组名过滤 + 列表体独立滚动 + 分页条固定在外层底部（分页不随列表滚走）。
  assert.match(src, /"aria-label": "按名称过滤凭据集组"/, "左栏要能按组名过滤");
  assert.match(src, /className: "wbv-list-body"/, "列表体单独滚动，左栏下方不会留白");
  assert.doesNotMatch(src, /wbv-chips/, "挂载凭据集胶囊与下方明细表重复，整块删除");
  assert.match(src, /filterGroups\(snap\.rows, keyword\)/, "过滤走纯函数，便于单测");
  // 组件靠 props.h 渲染：漏了它会直接白屏（0.7.37 的真实事故），这里锁死。
  assert.match(src, /h\(ListPager, \{\s*h: h,/, "渲染 ListPager 必须把 h 传进去");

  // 「关联对象」仍可查，但改成弹层按钮，不再占表格一列。
  assert.match(src, /vault\.subjectsOf/, "关联对象查询要保留");
  assert.match(src, /关联对象/, "凭据集组详情里要有查看关联对象的入口");
  assert.doesNotMatch(src, /window\.prompt\(/, "桌面端 webview 不支持 window.prompt，不要调用它");
});

test("凭据库：所属凭据集从列表列改成操作按钮 + 只读弹窗", () => {
  const src = viewSrc("secrets") +
    fs.readFileSync(new URL("../client/views/secrets-dialogs.cjs", import.meta.url), "utf8");

  // 列表不再有「所属凭据集」列，也不再渲染凭据集胶囊。
  assert.doesNotMatch(src, /label: "所属凭据集"/, "所属凭据集不能再占一列");
  assert.doesNotMatch(src, /className: "wbv-c-sets"/, "所属凭据集单元格要整列删掉");
  assert.doesNotMatch(src, /chips\.length \?/, "原来的胶囊渲染分支要删干净");

  // 操作列新增凭据集按钮，带无障碍名称；点开只读弹窗。
  assert.match(src, /"aria-label": "查看所属凭据集"/, "凭据集按钮要有明确的读屏名称");
  assert.match(src, /iconLabel\(h, Folders, "所属凭据集"\)/, "按钮文案是「所属凭据集」");
  assert.match(src, /var Dialog = require\("\.\.\/ui\/dialog\.cjs"\)\.Dialog/, "弹窗外壳复用共享 Dialog");
  assert.match(src, /function renderSetsOf\(ctx\)/, "弹窗内容单独渲染");
  assert.match(src, /localeCompare\(String\(b\.name\), "zh-Hans-CN"\)/, "凭据集名按中文名称排序");
  assert.match(src, /未加入任何凭据集/, "没有凭据集时要有空态");
  assert.match(src, /secretCount/, "弹窗里要带每个凭据集的条数");

  // 窄屏样式不再隐藏一个不存在的列。
  const styles = fs.readFileSync(new URL("../client/ui/styles.cjs", import.meta.url), "utf8");
  assert.doesNotMatch(styles, /\.wbv-c-sets/, "窄屏规则里不该再残留 .wbv-c-sets");
});

test("图标体系四档：14/16/20/28 只在 ui/icons.cjs 定义，别名缺省走兜底", () => {
  const icons = require("../client/ui/icons.cjs");
  assert.ok(Object.keys(icons.ICONS).length >= 30, "语义图标至少 30 个");
  assert.deepEqual(icons.SIZES, { inline: 14, card: 16, section: 20, empty: 28 }, "四档尺寸只在这里定义");

  const inline = renderToStaticMarkup(h(icons.Icon, { name: "key-round", size: "inline" }));
  assert.match(inline, /width="14"/, "行内档 14");
  const card = renderToStaticMarkup(h(icons.Icon, { name: "folder", size: "card" }));
  assert.match(card, /width="16"/, "卡片标题档 16");
  const section = renderToStaticMarkup(h(icons.Icon, { name: "layers", size: "section" }));
  assert.match(section, /width="20"/, "区块标题档 20");
  const empty = renderToStaticMarkup(h(icons.Icon, { name: "tag", size: "empty" }));
  assert.match(empty, /width="28"/, "空态档 28");

  // 非法档位回落行内档，不出现第五种尺寸；未知别名回落兜底，不渲染成空白。
  assert.match(renderToStaticMarkup(h(icons.Icon, { name: "layers", size: "huge" })), /width="14"/);
  assert.match(renderToStaticMarkup(h(icons.Icon, { name: "not-exist" })), /lucide-shield[^"]*wbv-svg/, "缺别名时用兜底图标");

  // 视图里不写死像素：vault 客户端只允许传档位名或 SIZES 里的值。
  const dir = new URL("../client/", import.meta.url);
  for (const rel of ["views/secrets.cjs", "views/secrets-form.cjs", "views/sets.cjs", "views/groups.cjs", "views/status.cjs", "views/config.cjs", "ui/page.cjs", "ui/dialog.cjs", "ui/notice.cjs", "ui/kinds.cjs"]) {
    const src = fs.readFileSync(new URL(rel, dir), "utf8");
    assert.doesNotMatch(src, /size: \d/, rel + " 里出现了写死的图标像素");
  }
});

test("类型胶囊一类一图：每颗 pill 有图标与文字两层，八类映射齐全", () => {
  const K = require("../client/ui/kinds.cjs");
  const icons = require("../client/ui/icons.cjs");
  assert.equal(typeof K.KIND_ICON, "object", "类型到图标别名的映射要导出");
  for (const kind of K.CREATABLE_KINDS) {
    assert.ok(K.KIND_ICON[kind], "缺 " + kind + " 的图标别名");
    assert.ok(icons.ICONS[K.KIND_ICON[kind]], "图标别名必须在图标表里：" + K.KIND_ICON[kind]);
  }
  const html = renderToStaticMarkup(K.kindPills(h, ["token", "password"]));
  const pills = html.match(/<span class="wbv-pill k-[a-z_]+"[\s\S]*?<\/span><\/span>/g) || [];
  assert.equal(pills.length, 2, "两种类型两颗胶囊");
  for (const pill of pills) {
    assert.match(pill, /<svg/, "胶囊要有类型图标");
    assert.match(pill, /class="wbv-pill-text"/, "文字要单独一层，便于图标与文字对齐");
    assert.match(pill, /width="14"/, "胶囊图标走行内档");
  }
  // 勾选清单同样一类一图，但保留原生 checkbox。
  const checks = renderToStaticMarkup(h("div", null, K.kindChecks(h, ["password"], function () {}, "inline")));
  assert.match(checks, /type="checkbox"/);
  assert.match(checks, /wbv-check-text/);
});

test("页头不重复标签页名：只留计数/状态/操作", () => {
  const dir = new URL("../client/views/", import.meta.url);
  const tabs = {
    "status.cjs": ["凭据保险箱"],
    "secrets.cjs": ["凭据库"],
    "sets.cjs": ["凭据集"],
    "groups.cjs": ["凭据集组"],
    "config.cjs": ["保险箱设置"],
  };
  for (const [file, titles] of Object.entries(tabs)) {
    // 拆壳后页头可能挪进 views/<name>/parts.cjs，所以按整棵树扫，不只看入口文件。
    const src = file === "config.cjs" ? fs.readFileSync(new URL(file, dir), "utf8") : viewSrc(file.replace(/\.cjs$/, ""));
    for (const title of titles) {
      assert.doesNotMatch(src, new RegExp('title: "' + title + '"'), file + " 仍把标签页名写成页头大标题：" + title);
    }
    assert.match(src, /h\(P\.PageHead/, file + " 仍要有页头（计数/状态/操作）");
  }
  // 三张列表页把条数挪进页头，工具条尾部不再重复。
  assert.match(viewSrc("secrets"), /count: M\.snap\.loading \? "" : M\.rows\.length \+ " 条凭据"/);
  assert.match(viewSrc("sets"), /count: M\.snap\.loading \? "" : M\.items\.length \+ " 个凭据集"/);
  assert.match(viewSrc("groups"), /M\.rows\.length \+ " \/ " \+ M\.snap\.rows\.length \+ " 个凭据集组"/, "过滤时计数写成 匹配 \/ 总数，避免被误读成只剩这么多");
});

test("提示条四态带语义图标，样式复用主题 token", () => {
  const N = require("../client/ui/notice.cjs");
  assert.deepEqual(N.NOTICE_GLYPH, {
    info: "info",
    ok: "circle-check",
    warn: "triangle-alert",
    error: "circle-alert",
  });
  const warn = renderToStaticMarkup(h(N.Notice, { h: h, kind: "warn", text: "旧版数据" }));
  assert.match(warn, /class="wbv-notice warn"/);
  assert.match(warn, /<svg/);
  assert.match(warn, /role="status"/);
  const error = renderToStaticMarkup(h(N.Notice, { h: h, kind: "error", text: "解锁失败" }));
  assert.match(error, /role="alert"/, "错误提示要能被读屏立刻播报");
  assert.equal(renderToStaticMarkup(h(N.Notice, { h: h, kind: "info", text: "" })), "", "没有文案就不占位");

  const styles = fs.readFileSync(new URL("../client/ui/styles.cjs", import.meta.url), "utf8");
  assert.match(styles, /--wbv-gap-page:14px/, "间距刻度要收成变量");
  assert.match(styles, /\.wbv-count\{/, "页头计数要有独立样式");
  assert.match(styles, /\.wbv-section-title\{/, "卡内分区标题要能带图标");
  assert.match(styles, /\.wbv-item:hover\{/, "列表项要有 hover 反馈");
  assert.match(styles, /\.wbv-item:focus-visible\{/, "列表项要有键盘焦点环");
  assert.match(styles, /\.wbv-item:disabled\{/, "不可用的列表项要有禁用态");
});

/** 安全测试用的最小 document：面板栈会注册 keydown / visibilitychange，并读 body 做滚动锁。 */
function installFakeDocument() {
  const listeners = new Map();
  const doc = {
    hidden: false,
    activeElement: null,
    documentElement: {},
    body: {
      style: {},
      attrs: {},
      setAttribute(name, value) { this.attrs[name] = value; },
      removeAttribute(name) { delete this.attrs[name]; },
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
      const list = listeners.get(type) || [];
      const at = list.indexOf(fn);
      if (at >= 0) list.splice(at, 1);
    },
    querySelector() { return null; },
    emit(type) { (listeners.get(type) || []).slice().forEach((fn) => fn({ type: type })); },
  };
  const prev = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", { value: doc, configurable: true, writable: true });
  return {
    doc: doc,
    restore() {
      if (prev) Object.defineProperty(globalThis, "document", prev);
      else delete globalThis.document;
    },
  };
}

function installClipboard(writeText) {
  const prev = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  Object.defineProperty(globalThis, "navigator", {
    value: { clipboard: { writeText: writeText } },
    configurable: true,
    writable: true,
  });
  return {
    restore() {
      if (prev) Object.defineProperty(globalThis, "navigator", prev);
      else delete globalThis.navigator;
    },
  };
}

/** 列表里的可点整行：宽/中档是表格行按钮，窄屏 v2 是 role=button 的整行卡片。 */
function rowButton(tree) {
  return walk(tree, []).filter(function (n) {
    var cls = String(n.props.className || "").split(/\s+/);
    if (n.type === "button" && cls.indexOf("wbv-card-btn") >= 0) return true;
    return n.props.role === "button" && cls.indexOf("wbv-sec") >= 0;
  })[0] || null;
}

/** 挂一个解锁态、有一条凭据的凭据页，供三条安全行为测试共用。 */
async function mountRevealable() {
  const row = { id: "sec_1", name: "工作邮箱", kinds: ["password"], meta: "{}", updatedAt: 1700000000000 };
  const api = {
    call(action) {
      if (action === "vault.secretList") return Promise.resolve({ ok: true, result: { items: [row] } });
      if (action === "vault.status") return Promise.resolve({ ok: true, result: { locked: false } });
      if (action === "vault.secretReveal") return Promise.resolve({ ok: true, result: { secret: "p@ss" } });
      return Promise.resolve({ ok: true, result: { items: [] } });
    },
  };
  const view = mountSecrets(api, "compact");
  view.paint();
  await flush();
  view.paint();
  await flush();
  let tree = view.paint();
  // 两栏档：点行只是选中，详情常驻右栏；再点字段内的「点按显示」开明文抽屉。
  rowButton(tree).props.onClick();
  await flush();
  tree = view.paint();
  buttonByLabel(tree, "查看明文").props.onClick();
  await flush();
  return { view: view, row: row };
}

test("明文 30 秒自动隐藏：倒计时逐秒可见，到点收回并提示", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
  const { view } = await mountRevealable();
  let tree = view.paint();
  assert.match(texts(tree), /p@ss/, "弹层里先看得到明文");
  assert.match(texts(tree), /明文将在 30 秒后自动隐藏/, "倒计时一开始是 30 秒");

  t.mock.timers.tick(1000);
  tree = view.paint();
  assert.match(texts(tree), /明文将在 29 秒后自动隐藏/, "倒计时每秒刷新");

  t.mock.timers.tick(29000);
  tree = view.paint();
  assert.doesNotMatch(texts(tree), /p@ss/, "30 秒到点必须收回明文");
  assert.match(texts(tree), /明文已自动隐藏/, "收回后要留一句提示");

  // 再点开一次，仍然从 30 秒重新计：自动隐藏不是一次性的。
  rowButton(tree).props.onClick();
  await flush();
  tree = view.paint();
  buttonByLabel(tree, "查看明文").props.onClick();
  await flush();
  tree = view.paint();
  assert.match(texts(tree), /明文将在 30 秒后自动隐藏/, "重新打开重新计满 30 秒");
});

test("切到后台立即收回明文，不等倒计时", async () => {
  const fake = installFakeDocument();
  try {
    const { view } = await mountRevealable();
    let tree = view.paint();
    assert.match(texts(tree), /p@ss/, "打开时看得到明文");

    fake.doc.hidden = true;
    fake.doc.emit("visibilitychange");
    await flush();
    tree = view.paint();
    assert.doesNotMatch(texts(tree), /p@ss/, "切后台必须立即收回明文");
    assert.match(texts(tree), /切换到后台，明文已收回/, "要说明为什么收回了");
  } finally {
    fake.restore();
  }
});

test("复制写剪贴板，「清空剪贴板」写空串", async () => {
  const written = [];
  const clip = installClipboard(function (text) {
    written.push(text);
    return Promise.resolve();
  });
  try {
    const { view } = await mountRevealable();
    let tree = view.paint();
    button(tree, "复制").props.onClick();
    await flush();
    tree = view.paint();
    assert.deepEqual(written, ["p@ss"], "复制要真的写入明文");
    assert.match(texts(tree), /已复制/, "复制成功要有提示");

    button(tree, "清空剪贴板").props.onClick();
    await flush();
    tree = view.paint();
    assert.equal(written[written.length - 1], "", "清空按钮要写空串");
    assert.match(texts(tree), /剪贴板已清空/, "清空成功要有提示");
  } finally {
    clip.restore();
  }
});

/** 按 class 取元素（窄档断言用）。 */
function byClass(tree, cls) {
  return walk(tree, []).filter(function (n) {
    return String(n.props && n.props.className || "").split(/\s+/).indexOf(cls) >= 0;
  });
}

test("锁定态：独立整屏锁页，不压面板栈也不给关闭入口", async () => {
  const api = {
    call(action) {
      if (action === "vault.status") return Promise.resolve({ ok: true, result: { locked: true, initialized: true } });
      return Promise.resolve({ ok: true, result: { items: [] } });
    },
  };
  const view = mountSecrets(api, "compact");
  view.paint(); await flush(); view.paint(); await flush();
  const tree = view.paint();

  assert.equal(byClass(tree, "wbv-lock-screen").length, 1, "锁定态是独立整屏锁页");
  assert.equal(byClass(tree, "wbv-lock-shape").length, 1, "锁形占位在最上层");
  assert.equal(byClass(tree, "wbpanel").length, 0, "锁页不压面板栈，Esc/遮罩关不掉");
  assert.match(texts(tree), /保险箱已锁定/);
});

test("窄档：主平面一条一行，点整行换详情屏，不并排、不压缩表格", async () => {
  const rows = [
    { id: "sec_1", name: "工作邮箱", kinds: ["password"], meta: "{}", updatedAt: 1 },
    { id: "sec_2", name: "GitHub", kinds: ["token"], meta: "{}", updatedAt: 2 },
  ];
  const api = {
    call(action) {
      if (action === "vault.secretList") return Promise.resolve({ ok: true, result: { items: rows } });
      if (action === "vault.status") return Promise.resolve({ ok: true, result: { locked: false } });
      return Promise.resolve({ ok: true, result: { items: [] } });
    },
  };
  const view = mountSecrets(api, "narrow");
  view.paint(); await flush(); view.paint(); await flush();
  let tree = view.paint();

  // 主平面：没有两栏容器、没有表格、没有横向滚动条
  assert.equal(byClass(tree, "wbv-panes").length, 0, "窄档不得出现并排两栏");
  assert.equal(byClass(tree, "wbv-table-wrap").length, 0, "窄档不得把表格压成窄条");
  assert.equal(byClass(tree, "wbv-card-row").length, 2, "两条凭据各一行");
  assert.equal(byClass(tree, "wbpanel").length, 0, "点行之前没有抽屉");

  // 点整行换详情屏：整屏 push、带返回键、密码默认遮蔽
  rowButton(tree).props.onClick();
  await flush();
  tree = view.paint();
  assert.equal(byClass(tree, "wbpanel").length, 0, "详情是换屏，不再压面板栈");
  assert.equal(byClass(tree, "wbv-screen-head").length, 1, "详情屏带返回键");
  assert.equal(byClass(tree, "wbv-pass").length, 1, "密码区默认遮蔽");
  // 底部动作行不再有「查看明文」：取明文只剩字段内那一处（见后一条用例）。
  assert.ok(button(tree, "复制密码") && button(tree, "删除"), "动作都在详情屏底部");
});

test("凭据详情页只剩一处取明文入口：字段内的「点按显示」", () => {
  // 原先底部动作行还有一颗 iconLabel 包的眼睛按钮：文字被视觉隐藏，屏幕上是无文案的
  // 青色方块，与字段内入口重复。这里数渲染结果里的入口标记，不再断言源码字符串。
  const Screen = require("../client/views/secrets/screen.cjs");
  const hits = [];
  const model = {
    h,
    React,
    lang: "zh",
    snap: {
      activeRow: { id: "s1", name: "样例账号", kind: "account", url: "", note: "", setIds: [], lastUsedAt: 0 },
      sets: [],
    },
    revealRow() { hits.push("reveal"); },
    startEdit() {},
    remove() {},
    closeDetail() {},
  };
  const html = renderToStaticMarkup(Screen.renderDetailPane(model, {}));
  assert.equal((html.match(/data-reveal-entry=/g) || []).length, 1, "详情页可触发明文弹层的入口恰好一个");
  assert.equal((html.match(/aria-label="查看明文"/g) || []).length, 1, "保留的入口带可读标签");
  assert.match(html, /点按显示/, "入口有可见文案，不靠 aria-label 猜");
  assert.match(html, /复制密码/, "底部动作行仍在，主操作换成有文字的「复制密码」");
  // 底部那颗眼睛按钮删掉后，动作行里不该再有第 2 个空文案的主按钮。
  assert.doesNotMatch(html, /wbv-sec-actions[\s\S]*?查看明细|wbv-sec-actions[\s\S]*?eye/i, "动作行不再有眼睛图标");
});
