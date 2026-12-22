// Test phần thuần của js/glossary.js (khớp chuỗi, đổi câu trả lời AI sang HTML, chọn model).  node tools/test_glossary.js
const assert = require("assert");
global.window = {};
require("../js/glossary.js");
const G = window.Glossary;

const E = [
  { id: 0, code: ["sum"], text: [] },
  { id: 1, code: [".sort"], text: ["closure"] },
  { id: 2, code: ["*"], text: [] },
  { id: 3, code: ["**"], text: [] },
  { id: 4, code: ["**kwargs"], text: ["sửa tại chỗ"] },
  { id: 5, code: ["key="], text: ["shallow copy"] },
  { id: 6, code: ["sorted", "np.array"], text: [] },
];
const code = G.matcher(E, "code"), text = G.matcher(E, "text");
const hits = (f, s) => f(s).map((h) => s.slice(h.i, h.j) + "#" + h.id);

// ranh giới tên, không khớp sau dấu chấm
assert.deepStrictEqual(hits(code, "sum(x)"), ["sum#0"]);
assert.deepStrictEqual(hits(code, "a.sum()"), []);
assert.deepStrictEqual(hits(code, "total_sum"), []);
assert.deepStrictEqual(hits(code, "summary = sum"), ["sum#0"]);
assert.deepStrictEqual(hits(code, "tổng_sum + sum"), ["sum#0"]); // chữ tiếng Việt trong tên cũng là ranh giới
// method có dấu chấm đầu
assert.deepStrictEqual(hits(code, "L.sort()"), [".sort#1"]);
assert.deepStrictEqual(hits(code, "L.sorted() + df.sort_values()"), []);
// chuỗi dài thắng
assert.deepStrictEqual(hits(code, "def f(*a, **kwargs): g(**d) * 2"), ["*#2", "**kwargs#4", "**#3", "*#2"]);
assert.deepStrictEqual(hits(code, "**kwargsX"), ["**#3"]); // **kwargs không khớp khi dính chữ phía sau
// tham số theo tên
assert.deepStrictEqual(hits(code, "sorted(x, key=len)"), ["sorted#6", "key=#5"]);
assert.deepStrictEqual(hits(code, "mykey=1"), []);
assert.deepStrictEqual(hits(code, "a = np.array([1])"), ["np.array#6"]);
assert.deepStrictEqual(hits(code, "x.np.array"), []);
// code phân biệt hoa thường
assert.deepStrictEqual(hits(code, "SUM(x) Sorted"), []);
// text: không phân biệt hoa thường, nguyên từ, không khớp giữa từ
assert.deepStrictEqual(hits(text, "Closure là gì? closures thì không, preclosure cũng không."), ["Closure#1"]);
assert.deepStrictEqual(hits(text, "Đây là Shallow  Copy (shallow\ncopy)"), ["Shallow  Copy#5", "shallow\ncopy#5"]);
assert.deepStrictEqual(hits(text, "append SỬA TẠI CHỖ list; sửa tại chỗa"), ["SỬA TẠI CHỖ#4"]);
assert.deepStrictEqual(hits(text, "sum(x)"), []); // chuỗi code không khớp trong văn bản
assert.deepStrictEqual(G.matcher([], "code")("sum"), []);
const sym = G.matcher([{ id: 7, code: ["[::-1]", "+=", "//", "=", "==", "|", "@"], text: [] }], "code");
assert.deepStrictEqual(hits(sym, "s[::-1]; a += 7 // 2; a == b; c = d | e @ f"), ["[::-1]#7", "+=#7", "//#7", "==#7", "=#7", "|#7", "@#7"]);

// câu trả lời AI: escape trước rồi mới đổi định dạng
const h = G.aiHtml('Xem <script>alert(1)</script> và <img src=x onerror="alert(2)">\n**Quy tắc:** dùng `a<b`\n- một\n- hai\n```python\nprint("<b>")\n```\nhết');
assert.ok(!/<script|<img/i.test(h), h);
assert.ok(h.includes("&lt;script&gt;alert(1)&lt;/script&gt;"), h);
assert.ok(h.includes("&lt;img src=x onerror=\"alert(2)\"&gt;"), h);
assert.ok(h.includes("<b>Quy tắc:</b>") && h.includes("<code>a&lt;b</code>"), h);
assert.ok(h.includes("<ul><li>một</li><li>hai</li></ul>"), h);
assert.ok(h.includes('<pre><code>print("&lt;b&gt;")</code></pre>'), h);
assert.ok(!G.aiHtml("`**x**` và **y**").includes("<b>x</b>"), "đậm không chạy vào trong code");
assert.ok(G.aiHtml("quy tắc *unpacking* (mở gói)").includes("<i>unpacking</i>"), "*nghiêng*");
assert.ok(!G.aiHtml("2 * 3 * 4, *args và **kwargs, a*b*c").includes("<i>"), "dấu * của phép nhân và *args không thành nghiêng");
assert.ok(!/<(?!\/?(p|br|b|code|pre|ul|li)\b)/.test(G.aiHtml("<svg onload=x> ```\n<iframe>\n``` <a href=y>")), "chỉ còn thẻ do hàm tự tạo");
assert.strictEqual(G.aiHtml("gọi ```print(a)``` rồi\n```py\nx\n``` và ```\ny\n```"),
  "<p>gọi <code>print(a)</code> rồi</p><pre><code>x</code></pre><p>và</p><pre><code>y</code></pre>", "khối ``` trong một dòng không nuốt phần sau");

// chọn model
const pick = G.ai.pick;
assert.strictEqual(pick(["a", "llama-3.3-70b-versatile", "openai/gpt-oss-120b"]), "openai/gpt-oss-120b");
assert.strictEqual(pick(["a", "llama-3.3-70b-versatile"]), "llama-3.3-70b-versatile");
assert.strictEqual(pick(["a", "qwen-70b-x"]), "qwen-70b-x");
assert.strictEqual(pick(["b", "a"]), "b");
assert.strictEqual(pick(["a", "openai/gpt-oss-120b"], "a"), "a"); // đã chọn thì giữ

console.log("test_glossary: PASS");
