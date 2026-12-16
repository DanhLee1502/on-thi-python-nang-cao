// Chấm câu tracing và câu điền khuyết. Quy tắc chuẩn hóa giống tools/verify_questions.py.
window.Grader = (function () {
  function normLines(text) {
    var lines = String(text || "").replace(/\r\n?/g, "\n").split("\n").map(function (ln) {
      // gộp khoảng trắng; bỏ khoảng trắng đệm sau "[" và trước "]" (NumPy in "[  0   1 100]")
      return ln.replace(/[ \t]+/g, " ").replace(/\[\s+/g, "[").replace(/\s+\]/g, "]").trim();
    });
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
    return lines;
  }

  // {3, 1, 2} → {1, 2, 3}: dòng có set thì so tập phần tử, không quan tâm thứ tự
  function normSetLine(line) {
    return line.replace(/\{([^{}]*)\}/g, function (_, inner) {
      var items = inner.split(",").map(function (s) { return s.trim(); }).filter(Boolean).sort();
      return "{" + items.join(", ") + "}";
    });
  }

  // → { correct, lines: [{ got, exp, ok }] } — so từng dòng theo vị trí
  function gradeTrace(expected, actual, setLines) {
    var e = normLines(expected), a = normLines(actual), sl = setLines || [];
    var n = Math.max(e.length, a.length), lines = [], correct = true;
    for (var i = 0; i < n; i++) {
      var exp = i < e.length ? e[i] : null, got = i < a.length ? a[i] : null, ok;
      if (exp === null || got === null) ok = false;
      else if (sl.indexOf(i) >= 0) ok = normSetLine(exp) === normSetLine(got);
      else ok = exp === got;
      if (!ok) correct = false;
      lines.push({ exp: exp, got: got, ok: ok });
    }
    return { correct: correct && e.length > 0, lines: lines };
  }

  // Bỏ mọi khoảng trắng rồi so với danh sách đáp án chấp nhận
  function gradeFill(accept, answer) {
    var squash = function (s) { return String(s || "").replace(/\s+/g, ""); };
    var a = squash(answer);
    return a !== "" && (accept || []).some(function (x) { return squash(x) === a; });
  }

  return { normLines: normLines, normSetLine: normSetLine, gradeTrace: gradeTrace, gradeFill: gradeFill };
})();

// Tự kiểm tra nhanh các quy tắc chấm (chỉ log ra console khi sai)
(function () {
  var G = window.Grader;
  var r1 = G.gradeTrace("{1, 2, 10}\n[set(), {1, 2, 10}]", "{1, 10, 2}\n[set(), {10, 2, 1}]\n\n", [0, 1]);
  var r2 = G.gradeTrace("[2, 1]\n[3, 1]", "  [2,  1]  \r\n[3, 2]", []);
  console.assert(r1.correct, "grader: set_lines");
  console.assert(!r2.correct && r2.lines[0].ok && !r2.lines[1].ok, "grader: từng dòng");
  console.assert(G.gradeTrace("[  0   1 100]", "[0 1 100]", []).correct, "grader: numpy");
  console.assert(G.gradeFill(["nonlocal count"], " nonlocal   count "), "grader: fill");
})();
