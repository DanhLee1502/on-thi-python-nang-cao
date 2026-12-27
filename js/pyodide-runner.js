// Chạy thử và chấm tự động bằng Pyodide qua CDN. Chỉ tải khi cần; "Chạy thử" gặp lỗi/offline thì báo và tắt nút, chấm thì cho thử lại.
window.PyRunner = (function () {
  var URL_BASE = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/";
  var loading = null, failed = false;
  // Code chạy ngay trên luồng của trang nên vòng lặp vô hạn sẽ treo tab: quá 20 giây thì ném TimeoutError.
  // shortcut: không ngắt được một lệnh C chạy lâu (vd 10**10**9), cần thì chuyển sang Web Worker
  var GUARD = [
    "def _guard():",
    "    import sys, time",
    "    end = time.time() + 20",
    "    def t(f, e, a):",
    "        if f.f_code.co_filename != 'bai_lam.py': return None",
    "        if time.time() > end: raise TimeoutError('chạy quá 20 giây, có thể bị lặp vô hạn')",
    "        return t",
    "    sys.settrace(t)",
    "_guard()"
  ].join("\n");

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("Không tải được Pyodide (đang offline?)")); };
      document.head.appendChild(s);
    });
  }

  function get() {
    if (failed) return Promise.reject(new Error("Pyodide không dùng được trên máy này."));
    if (!loading) {
      loading = loadScript(URL_BASE + "pyodide.js")
        .then(function () { return window.loadPyodide({ indexURL: URL_BASE }); })
        .catch(function (e) { failed = true; throw e; });
    }
    return loading;
  }

  // → Promise<{ ok, output }>
  function run(code) {
    return get().then(function (py) {
      return py.loadPackagesFromImports(code).then(function () {
        // gắn stdout ngay trước khi chạy: hai lần bấm chờ tải cùng lúc không in lẫn vào nhau
        var out = [], err = null;
        py.setStdout({ batched: function (s) { out.push(s); } });
        py.setStderr({ batched: function (s) { out.push(s); } });
        try {
          // import pandas lần đầu mất tới 10 giây: làm trước khi tính giờ
          if (/pandas/.test(code)) py.runPython("try:\n    import pandas\nexcept ImportError:\n    pass");
          py.runPython(GUARD);
          py.runPython(code, { globals: py.toPy({ __name__: "__main__" }), filename: "bai_lam.py" });
        } catch (e) {
          err = String(e.message || e).trim().split("\n").pop();
        }
        // fsync đẩy nốt phần in chưa xuống dòng, kẻo nó lẫn sang lần chạy sau
        py.runPython("import os, sys\nsys.settrace(None)\nsys.stdout.flush()\nos.fsync(1)");
        if (err !== null) out.push(err);
        return { ok: err === null, output: out.join("\n") };
      });
    });
  }

  // Chấm bằng tools/cham_bai.py → Promise<{ ratio, passed, checks, notes, missing }>
  var grader = null;
  function grade(code, q) {
    if (failed) { failed = false; loading = null; } // lần trước mất mạng: thử tải lại
    return get().then(function (py) {
      // chỉ xét lời giải và test: bài làm có thể sai cú pháp, khi đó Pyodide không đọc được import nào
      var need = q.solution + "\n" + q.test_code;
      return py.loadPackagesFromImports(need).then(function () {
        // import lần đầu mất nhiều giây: làm trước để không bị tính vào giới hạn thời gian chạy
        ["numpy", "pandas"].forEach(function (m) { if (need.indexOf("import " + m) >= 0) py.runPython("import " + m); });
        if (!grader) {
          grader = py.toPy({ __name__: "cham_bai" });
          py.runPython(window.CHAM_BAI, { globals: grader });
        }
        grader.set("vao", JSON.stringify([code, { prompt: q.prompt, solution: q.solution, test_code: q.test_code }]));
        return JSON.parse(py.runPython("import json\njson.dumps(cham(*json.loads(vao)), ensure_ascii=False)", { globals: grader }));
      });
    });
  }

  return { run: run, grade: grade, get failed() { return failed; } };
})();
