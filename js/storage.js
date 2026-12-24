// Đọc/ghi tiến trình trong localStorage (1 key duy nhất), xuất/nhập JSON, reset.
window.Store = (function () {
  var KEY = "pyexam_progress_v1";
  var state;

  function blank() {
    return { version: 1, updatedAt: null, theme: "light", fullTheory: false, days: {}, answers: {}, exams: [], currentExam: null };
  }

  function isValid(o) {
    return !!o && typeof o === "object" && o.version === 1 &&
      !!o.days && typeof o.days === "object" && !Array.isArray(o.days) &&
      !!o.answers && typeof o.answers === "object" && !Array.isArray(o.answers) &&
      Array.isArray(o.exams);
  }

  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY));
      state = isValid(o) ? Object.assign(blank(), o) : blank();
    } catch (e) {
      state = blank();
    }
  }

  // Tab khác vừa lưu thì dữ liệu trong tab này đã cũ: ngừng ghi (kẻo đè mất tiến trình mới) và nhắc tải lại.
  // Không tự reload: lúc reload tab này lại lưu, tab kia nhận sự kiện rồi reload, cứ thế qua lại.
  var stale = false, STALE_MSG = "Tab này đã ngừng lưu vì tiến trình vừa được lưu ở tab khác. Tải lại trang rồi làm lại.";
  window.addEventListener("storage", function (e) {
    if (e.key !== KEY || stale) return;
    stale = true;
    var b = document.createElement("button");
    b.textContent = "Tiến trình vừa được lưu ở một tab khác. Tab này đã ngừng lưu – bấm vào đây để tải lại.";
    b.style.cssText = "position:fixed;top:0;left:0;right:0;z-index:99;padding:12px;border:0;font:inherit;font-weight:600;cursor:pointer;background:var(--warn-bg);color:var(--warn)";
    b.onclick = function () { location.reload(); };
    document.body.appendChild(b);
  });

  function save() {
    if (stale) return;
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      alert("Không lưu được tiến trình: " + e.message);
    }
  }

  // Trả về Promise. Trên claude.ai (khung sandbox chặn tải trực tiếp) dùng capability "downloads";
  // mở bằng file:// thì tải bằng thẻ <a download> như cũ.
  function exportJSON() {
    var name = "tien_trinh_on_thi.json", json = JSON.stringify(state, null, 2);
    if (window.claude && window.claude.use) {
      return window.claude.use("downloads").then(function (d) {
        if (!d) throw { code: "unavailable" };
        return d.save({ filename: name, data: json });
      });
    }
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    return Promise.resolve();
  }

  // Trả về Promise; chỉ ghi đè khi file đúng cấu trúc
  function importJSON(file) {
    if (stale) return Promise.reject(new Error(STALE_MSG));
    return file.text().then(function (txt) {
      var o;
      try { o = JSON.parse(txt); } catch (e) { throw new Error("File không phải JSON hợp lệ."); }
      if (!isValid(o)) throw new Error("File không đúng cấu trúc tiến trình (cần version 1, days, answers, exams).");
      state = Object.assign(blank(), o);
      save();
    });
  }

  function reset() {
    if (stale) throw new Error(STALE_MSG);
    var theme = state.theme, full = state.fullTheory;
    state = blank();
    state.theme = theme;
    state.fullTheory = full;
    save();
  }

  load();
  return {
    get state() { return state; },
    save: save, exportJSON: exportJSON, importJSON: importJSON, reset: reset
  };
})();
