// Tùy chọn: chạy thử code bằng Pyodide qua CDN. Chỉ tải khi bấm "Chạy thử"; lỗi/offline thì báo và tắt nút.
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

  return { run: run, get failed() { return failed; } };
})();
