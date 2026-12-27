// Chấm câu tracing và câu điền khuyết. Chuẩn hóa giống tools/verify_questions.py, thêm phần nới dấu cách trong ngoặc (looseSpace).
window.Grader = (function () {
  function normLines(text) {
    var lines = String(text || "").normalize("NFC").replace(/\r\n?/g, "\n").split("\n").map(function (ln) {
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

  // [0,1] = [0, 1]: bỏ dấu cách sau "," ":" khi ở trong ngoặc và ngoài chuỗi; chỉ dùng để so, không để hiển thị
  function looseSpace(line) {
    var out = "", depth = 0, quote = "";
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (quote) { if (c === quote) quote = ""; }
      else if (depth && (c === "'" || c === '"')) quote = c;
      else if ("[({".indexOf(c) >= 0) depth++;
      else if ("])}".indexOf(c) >= 0) depth = Math.max(0, depth - 1);
      else if (depth && c === " " && /[,:]/.test(line[i - 1])) continue;
      out += c;
    }
    return out;
  }

  // Đáp án chỉ ghi tên lỗi thì viết thêm nội dung lỗi vẫn đúng: "KeyError: 1" = "KeyError"
  function errName(exp, got) {
    return /^\w+(Error|Exception)$/.test(exp) && got.indexOf(exp + ":") === 0 ? exp : got;
  }

  // → { correct, lines: [{ got, exp, ok }] } — so từng dòng theo vị trí
  function gradeTrace(expected, actual, setLines) {
    var e = normLines(expected), a = normLines(actual), sl = setLines || [];
    var n = Math.max(e.length, a.length), lines = [], correct = true;
    for (var i = 0; i < n; i++) {
      var exp = i < e.length ? e[i] : null, got = i < a.length ? a[i] : null, ok;
      if (exp === null || got === null) ok = false;
      else if (sl.indexOf(i) >= 0) ok = looseSpace(normSetLine(exp)) === looseSpace(normSetLine(got));
      else ok = looseSpace(exp) === looseSpace(errName(exp, got));
      if (!ok) correct = false;
      lines.push({ exp: exp, got: got, ok: ok });
    }
    return { correct: correct && e.length > 0, lines: lines };
  }

  // Bỏ khác biệt về trình bày: hoa/thường, dấu nháy, dấu phẩy, dấu cách. "[1 2]" ~ "[1, 2]", nhưng "[12]" thì khác
  function plain(line) {
    return line.toLowerCase().replace(/['"]/g, "").replace(/[\s,]+/g, " ").replace(/([\[({:]) | (?=[\])}:])/g, "$1").trim();
  }

  // Chấm nới tay cho thi thử: thiếu/thừa một dòng không làm các dòng sau bị sai theo; dòng chỉ sai trình bày được nửa điểm.
  // → { ratio: 0..1 theo số dòng của đáp án, correct, lines: [{ got, exp, ok, half }] }
  function gradeSoft(expected, actual, setLines) {
    var e = normLines(expected), a = normLines(actual), strict = gradeTrace(expected, actual, setLines);
    var pt = function (i, j) {
      if (gradeTrace(e[i], a[j], (setLines || []).indexOf(i) >= 0 ? [0] : []).correct || e[i] === a[j]) return 1;
      return plain(e[i]) === plain(a[j]) ? 0.5 : 0;
    };
    // best[i][j]: điểm cao nhất khi ghép e[i..] với a[j..], giữ đúng thứ tự
    var best = [], i, j;
    for (i = e.length; i >= 0; i--) {
      best[i] = [];
      for (j = a.length; j >= 0; j--) {
        best[i][j] = i === e.length || j === a.length ? 0 : Math.max(best[i + 1][j], best[i][j + 1], best[i + 1][j + 1] + pt(i, j));
      }
    }
    var lines = [];
    for (i = 0, j = 0; i < e.length || j < a.length;) {
      var both = i < e.length && j < a.length, p = both ? pt(i, j) : 0;
      if (both && best[i][j] === best[i + 1][j + 1] + p) { lines.push({ exp: e[i++], got: a[j++], ok: p === 1, half: p === 0.5 }); }
      else if (j >= a.length || (i < e.length && best[i][j] === best[i + 1][j])) lines.push({ exp: e[i++], got: null, ok: false });
      else lines.push({ exp: null, got: a[j++], ok: false });
    }
    return { ratio: e.length ? best[0][0] / e.length : 0, correct: strict.correct, lines: lines };
  }

  // Giữ một dấu cách giữa hai từ ("returnself" là sai cú pháp), bỏ các dấu cách còn lại
  function normFill(s) {
    return String(s || "").replace(/\s+/g, " ").trim().replace(/ ?([^\p{L}\p{N}_ ]) ?/gu, "$1")
      // chỉ đổi cặp nháy đơn khớp nhau, để "Weight' (nháy lệch) vẫn sai
      .replace(/"[^"]*"|'([^'"]*)'/g, function (m, inner) { return inner === undefined ? m : '"' + inner + '"'; })
      // tên biến lambda là tự đặt: đổi về "\0", ký tự không ai gõ được
      .replace(/\blambda ([\p{L}_][\p{L}\p{N}_]*):(.*)/u, function (_, name, body) {
        return "lambda \0:" + body.replace(/[\p{L}\p{N}_]+/gu, function (w) { return w === name ? "\0" : w; });
      });
  }

  function gradeFill(accept, answer) {
    var a = normFill(answer);
    return a !== "" && (accept || []).some(function (x) { return normFill(x) === a; });
  }

  return { normLines: normLines, normSetLine: normSetLine, gradeTrace: gradeTrace, gradeSoft: gradeSoft, gradeFill: gradeFill };
})();

// Tự kiểm tra nhanh các quy tắc chấm (chỉ log ra console khi sai)
(function () {
  var G = window.Grader;
  var r1 = G.gradeTrace("{1, 2, 10}\n[set(), {1, 2, 10}]", "{1, 10, 2}\n[set(), {10, 2, 1}]\n\n", [0, 1]);
  var r2 = G.gradeTrace("[2, 1]\n[3, 1]", "  [2,  1]  \r\n[3, 2]", []);
  console.assert(r1.correct, "grader: set_lines");
  console.assert(!r2.correct && r2.lines[0].ok && !r2.lines[1].ok, "grader: từng dòng");
  console.assert(G.gradeTrace("[  0   1 100]", "[0 1 100]", []).correct, "grader: numpy");
  console.assert(G.gradeTrace("Lỗi: số".normalize("NFC"), "Lỗi: số".normalize("NFD"), []).correct, "grader: dấu tổ hợp");
  [["[0, 1, 0]", "[0,1,0]"], ["{'a': 1}", "{'a':1}"], ["(1, 2)", "(1,2)"], ["[[1, 2], [3]]", "[[1,2],[3]]"]].forEach(function (p) {
    var r = G.gradeTrace(p[0], p[1], []);
    console.assert(r.correct && r.lines[0].exp === p[0] && r.lines[0].got === p[1], "grader: dấu cách trong ngoặc " + p[1]);
  });
  console.assert(G.gradeTrace("KeyError", "KeyError: 1", []).correct && !G.gradeTrace("KeyError", "IndexError: 1", []).correct, "grader: tên lỗi");
  console.assert(G.gradeTrace("{1, 2} [3, 4]", "{2,1} [3,4]", [0]).correct, "grader: set_lines thiếu dấu cách");
  [["a, b", "a,b"], ["Tổng: 5", "Tổng:5"], ["[1, 2, 3]", "[1 2 3]"], ["[1, 2]", "[12]"], ["['a, b']", "['a,b']"]].forEach(function (p) {
    console.assert(!G.gradeTrace(p[0], p[1], []).correct, "grader: phải sai " + p[1]);
  });
  // [đáp án, bài làm, tỷ lệ điểm mong đợi] khi chấm nới tay
  [["1\n2\n3\n4", "1\n3\n4", 0.75], ["1\n2", "9\n1\n2", 1], ["['a', 'b']", "[a, b]", 0.5], ["[1, 2]", "[12]", 0], ["True\n5", "true\n5", 0.75], ["1\n2", "", 0], ["1\n2", "2\n1", 0.5], ["{1, 2}", "{2, 1}", 1]].forEach(function (p) {
    console.assert(G.gradeSoft(p[0], p[1], p[0][0] === "{" ? [0] : []).ratio === p[2], "grader: nới tay " + p[1]);
  });
  [["nonlocal count", " nonlocal   count "], ["lambda w: len(w)", "lambda a : len( a )"], ['return f"{self.name}"', "return f'{self.name}'"], ["return (self)", "return(self)"]].forEach(function (p) {
    console.assert(G.gradeFill([p[0]], p[1]), "grader: fill " + p[1]);
  });
  [["nonlocal count", "nonlocalcount"], ["return self", "returnself"], ["yield i", "yieldi"], ["lambda w: len(w)", "lambda a: len(b)"], ['df["A"]', "df[\"A']"]].forEach(function (p) {
    console.assert(!G.gradeFill([p[0]], p[1]), "grader: fill phải sai " + p[1]);
  });
})();
