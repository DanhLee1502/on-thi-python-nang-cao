// Tô màu cú pháp Python tự viết (không cần mạng).
window.Highlight = (function () {
  var KW = ("False None True and as assert async await break class continue def del elif else except finally for from " +
    "global if import in is lambda nonlocal not or pass raise return try while with yield").split(" ");
  var BI = ("print len range list dict set tuple str int float bool sum min max sorted reversed enumerate zip map filter " +
    "any all iter next isinstance type super abs round open input self object frozenset id hasattr getattr").split(" ");
  var TOKEN = new RegExp([
    "(#[^\\n]*)",                                                                                  // 1 comment
    "((?:[rRbBuUfF]{1,2})?(?:\"\"\"[\\s\\S]*?\"\"\"|'''[\\s\\S]*?'''|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'))", // 2 chuỗi
    "(@[A-Za-z_][\\w.]*)",                                                                         // 3 decorator
    "\\b(\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?)\\b",                                                 // 4 số
    "\\b([A-Za-z_]\\w*)\\b"                                                                        // 5 tên
  ].join("|"), "g");

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function toHtml(code) {
    var out = "", last = 0, prev = "", m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(code))) {
      out += esc(code.slice(last, m.index));
      var t = esc(m[0]), cls = null;
      if (m[1]) cls = "com";
      else if (m[2]) cls = "str";
      else if (m[3]) cls = "dec";
      else if (m[4]) cls = "num";
      else if (KW.indexOf(m[5]) >= 0) cls = "kw";
      else if (prev === "def" || prev === "class") cls = "fn";
      else if (BI.indexOf(m[5]) >= 0) cls = "bi";
      out += cls ? '<span class="hl-' + cls + '">' + t + "</span>" : t;
      if (m[5]) prev = m[5];
      last = TOKEN.lastIndex;
    }
    return out + esc(code.slice(last));
  }

  // Tô màu mọi <pre><code> trong một phần tử
  function apply(root) {
    // khối "Kết quả khi chạy" (language-text) là output, không tô màu
    root.querySelectorAll("pre code:not(.language-text)").forEach(function (el) {
      if (!el.dataset.hl) { el.innerHTML = toHtml(el.textContent); el.dataset.hl = "1"; }
    });
  }

  return { toHtml: toHtml, apply: apply, esc: esc };
})();
