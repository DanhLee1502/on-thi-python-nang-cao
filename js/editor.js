// Biến <textarea> thành editor đơn giản: số dòng, Tab = 4 dấu cách, Enter giữ thụt lề, tắt mọi gợi ý.
window.Editor = (function () {
  function insert(ta, text) {
    ta.focus();
    // execCommand giữ được Ctrl+Z; nếu trình duyệt không hỗ trợ thì chèn trực tiếp
    if (!document.execCommand || !document.execCommand("insertText", false, text)) {
      ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end");
      ta.dispatchEvent(new Event("input"));
    }
  }

  function create(value, opts) {
    opts = opts || {};
    var wrap = document.createElement("div");
    wrap.className = "editor";
    var gutter = document.createElement("div");
    gutter.className = "gutter";
    var ta = document.createElement("textarea");
    ["spellcheck", "autocomplete", "autocorrect", "autocapitalize"].forEach(function (a) {
      ta.setAttribute(a, a === "spellcheck" ? "false" : "off");
    });
    ta.setAttribute("aria-label", opts.label || "Ô viết code");
    ta.wrap = "off";
    ta.name = opts.name || "code";
    ta.value = value || "";
    if (opts.minHeight) ta.style.minHeight = opts.minHeight;
    wrap.appendChild(gutter);
    wrap.appendChild(ta);
    var hint = document.createElement("small");
    hint.className = "editor-hint";
    var shortcut = (opts.label || "").match(/\d+$/);
    hint.accessKey = shortcut ? "jklmno"[Number(shortcut[0]) - 1] : "j";
    hint.textContent = "Tab để thụt lề · Alt+" + hint.accessKey.toUpperCase() + " để rời ô code (Chrome trên Windows)";
    hint.tabIndex = 0;

    wrap.appendChild(hint);

    function renumber() {
      var n = ta.value.split("\n").length, s = "";
      for (var i = 1; i <= n; i++) s += i + "\n";
      gutter.textContent = s;
      gutter.scrollTop = ta.scrollTop;
    }

    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !e.ctrlKey && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        var end = ta.selectionEnd;
        if (ta.selectionStart === end) return insert(ta, "    ");
        // đang bôi đen: thụt lề các dòng đó, không thay chúng bằng 4 dấu cách
        var start = ta.value.slice(0, ta.selectionStart).lastIndexOf("\n") + 1;
        var block = ta.value.slice(start, end).replace(/^(?=.)/gm, "    ");
        ta.setSelectionRange(start, end);
        insert(ta, block);
        ta.setSelectionRange(start, start + block.length);
      } else if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !e.isComposing) {
        var before = ta.value.slice(0, ta.selectionStart);
        var indent = before.slice(before.lastIndexOf("\n") + 1).match(/^[ \t]*/)[0];
        e.preventDefault();
        insert(ta, "\n" + indent);
      }
    });
    ta.addEventListener("input", function () {
      renumber();
      if (opts.onChange) opts.onChange(ta.value);
    });
    ta.addEventListener("scroll", function () { gutter.scrollTop = ta.scrollTop; });
    renumber();
    return { el: wrap, textarea: ta, get value() { return ta.value; } };
  }

  return { create: create };
})();
