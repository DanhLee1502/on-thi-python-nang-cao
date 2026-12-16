// Tùy chọn: chạy thử code bằng Pyodide qua CDN. Chỉ tải khi bấm "Chạy thử"; lỗi/offline thì báo và tắt nút.
window.PyRunner = (function () {
  var URL_BASE = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/";
  var loading = null, failed = false;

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
      var out = [];
      py.setStdout({ batched: function (s) { out.push(s); } });
      py.setStderr({ batched: function (s) { out.push(s); } });
      return py.loadPackagesFromImports(code).then(function () {
        try {
          py.runPython(code, { globals: py.globals.get("dict")() });
          return { ok: true, output: out.join("\n") };
        } catch (e) {
          var msg = String(e.message || e).trim().split("\n");
          return { ok: false, output: out.join("\n") + (out.length ? "\n" : "") + msg[msg.length - 1] };
        }
      });
    });
  }

  return { run: run, get failed() { return failed; } };
})();
