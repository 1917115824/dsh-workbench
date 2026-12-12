import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const xml = require("../client/units/xml/xml.cjs");

test("XML 格式化：缩进、自闭合、属性与 XML 声明", () => {
  const source = '<?xml version="1.0" encoding="UTF-8"?><root><a id="1">hi</a><b/></root>';
  const out = xml.format(source);
  assert.equal(out.ok, true);
  assert.equal(
    out.text,
    '<?xml version="1.0" encoding="UTF-8"?>\n<root>\n  <a id="1">hi</a>\n  <b/>\n</root>',
  );
});

test("XML 格式化：压缩模式去掉标签之间的空白", () => {
  const out = xml.format("<root>\n  <a>1</a>\n  <b>2</b>\n</root>", { minify: true });
  assert.equal(out.ok, true);
  assert.equal(out.text, "<root><a>1</a><b>2</b></root>");
});

test("XML 格式化：标签不匹配报出行列", () => {
  const out = xml.format("<a><b></a>");
  assert.equal(out.ok, false);
  assert.ok(out.error.message.includes("不匹配"));
  assert.equal(out.error.line, 1);
  assert.ok(out.error.column > 1);
});

test("XML 格式化：保留注释与 CDATA 内容", () => {
  const out = xml.format("<r><!-- note --><s><![CDATA[a < b]]></s></r>");
  assert.equal(out.ok, true);
  assert.ok(out.text.includes("<!-- note -->"));
  assert.ok(out.text.includes("<![CDATA[a < b]]>"));
});

test("XML → JSON：属性 @、文本 #text、重复标签合并数组、空元素为 null", () => {
  const out = xml.xmlToJson('<root><item id="1">a</item><item id="2">b</item><empty/></root>');
  assert.equal(out.ok, true);
  const value = JSON.parse(out.value);
  assert.deepEqual(value, {
    root: {
      item: [
        { "@id": "1", "#text": "a" },
        { "@id": "2", "#text": "b" },
      ],
      empty: null,
    },
  });
});

test("JSON → XML：往返后结构一致", () => {
  const original = { root: { item: [{ "@id": "1", "#text": "a" }], empty: null } };
  const out = xml.jsonToXml(original);
  assert.equal(out.ok, true);
  assert.equal(out.value, '<root>\n  <item id="1">a</item>\n  <empty/>\n</root>');
});

test("JSON → XML：顶层必须是单键对象", () => {
  const out = xml.jsonToXml({ a: {}, b: {} });
  assert.equal(out.ok, false);
  assert.ok(out.error.message.includes("根元素名"));
});

test("XML 实体：解码命名实体与数字实体", () => {
  assert.equal(xml.decodeEntities("&lt;a&gt; &amp; &#65; &#x42; &quot;q&quot;"), '<a> & A B "q"');
  assert.equal(xml.escapeText("<a & b>"), "&lt;a &amp; b&gt;");
  assert.equal(xml.escapeAttr('"x" & y'), "&quot;x&quot; &amp; y");
});
