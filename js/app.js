// Router theo hash và các trang: dashboard, đợt học, câu hỏi, thi thử, bảng bẫy, cài đặt.
(function () {
  "use strict";
  const ALL = window.QUESTIONS || [];
  const QS = ALL.filter((q) => !q.exam);            // ngân hàng câu hỏi, không gồm câu của đề soạn sẵn
  const FIXED = {};                                 // đề soạn sẵn: tên đề → id các câu theo thứ tự
  ALL.forEach((q) => { if (q.exam) (FIXED[q.exam] ||= []).push(q.id); });
  const LESSONS = window.LESSONS || [];
  const REF = window.REFERENCE || [];
  const SHORT = window.SHORT || {};                 // mục lý thuyết → bản tóm tắt (data/src/tom_tat)
  const CRASH = window.CRASH || [];                 // 4 buổi ôn gấp (data/src/cap_toc.md)
  const MUST = CRASH.flatMap((c) => c.ids);         // câu cần làm để nhắm 8 điểm
  const QBY = {};
  ALL.forEach((q) => { QBY[q.id] = q; });
  const S = () => Store.state;
  const app = document.getElementById("app");
  const E = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  function expl(t) {
    const blocks = [];
    for (const line of t.split("\n")) {
      // Dòng bắt đầu bằng "|" là một hàng của bảng theo dõi, thuộc về khối ngay trước nó
      if (line.startsWith("|") && blocks.length) { (blocks.at(-1).rows ||= []).push(line); continue; }
      const label = line.match(/^(Ý chính|Ý tưởng|Đọc code|Theo dõi[^:\n]*|Chạy thử với ví dụ|Cách làm|Từng bước|Bước \d+[^:\n]*|Vì sao[^:\n]*|⚠\s*[^:\n]+|Ghi nhớ|Cách sửa):/u);
      if (label || !blocks.length || (line && !/^\s*[-•]/.test(line) && !blocks.at(-1).kind)) {
        const name = label ? label[0] : "";
        const kind = name.startsWith("⚠") ? "trap" : /^(Ghi nhớ|Ý chính)/.test(name) ? "note" :
          name.startsWith("Bước") && name.length < 13 ? "step" : "";
        blocks.push({name, kind, lines: []});
      }
      blocks.at(-1).lines.push(line);
    }
    // `id_câu_hỏi` trong lời giải thích hiện thành liên kết mang tên câu đó
    const inline = s => E(s).replace(/`([^`\n]+)`/g, (m, c) => QBY[c] ? `<a href="#/q/${c}">${E(QBY[c].title)}</a>` : `<code>${c}</code>`);
    // Bảng kiểu markdown: hàng đầu là tiêu đề, bỏ hàng gạch |---|; trong ô viết \\| cho dấu | thật
    const cells = (row) => row.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));
    const table = (rows) => {
      const [head, ...body] = rows.filter((r) => !/^\|[\s:|-]+$/.test(r)).map(cells);
      // Ô giá trị dài (dict, list lồng nhau) được xuống dòng để bảng không tràn khung; ô ngắn thì giữ trên một dòng
      const td = (c, i) => `<td${i && c.length > 16 ? ' class="w"' : ""}>${inline(c)}</td>`;
      return `<table><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr>${body.map((r) => `<tr>${r.map(td).join("")}</tr>`).join("")}</table>`;
    };
    return '<section class="explain"><h3>Giải thích:</h3>' + blocks.map(({name, kind, lines, rows}) => {
      const head = name ? `<strong>${inline(name)}</strong>` : "";
      const body = lines.join("\n").slice(name.length);
      return `<div class="part ${kind}">${head}<span>${inline(body)}</span>${rows ? table(rows) : ""}</div>`;
    }).join("") + "</section>";
  }

  // Đề và rubric: `...` và lời gọi hàm f(...) hiện thành <code>; khớp chung một regex để không lồng <code>
  const promptHtml = text => E(text).replace(/`([^`\n]+)`|\b[A-Za-z_]\w*\([^()`\n]{0,60}\)/g, (m, c) => `<code>${c || m}</code>`);
  const hl = (code) => Highlight.toHtml(String(code || ""));
  const pct = (a, b) => (b ? Math.round((a * 100) / b) : 0);
  const fmtTime = (sec) => { sec = Math.max(0, Math.round(sec)); return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0"); };
  const fmtDate = (iso) => new Date(iso).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const TOPICS = { kieu_du_lieu: "Kiểu dữ liệu", dict_string: "Dict/string", bien: "Quản lý biến", hof: "HOF", tuan_tu: "Iterator/generator", oop: "OOP", numpy: "NumPy", pandas: "Pandas" };
  const TYPES = { trace: "Tracing", code: "Viết code", mcq: "Trắc nghiệm", fill: "Điền khuyết" };
  const MARK = { ok: "✓", bad: "✗", doing: "●", new: "○" };
  const EXAM_SEC = 90 * 60;

  let cleanups = [];   // hàm dọn dẹp khi rời trang (timer, lưu thời gian)
  let onSubmit = null; // hành động của Ctrl+Enter trên trang hiện tại

  // ---------- trạng thái câu hỏi / đợt ----------
  function status(id) {
    const a = S().answers[id], q = QBY[id];
    if (!a || !q) return "new";
    if (q.type === "code") return a.score == null ? "doing" : a.passed ? "ok" : "bad";
    return a.correct ? "ok" : "bad";
  }
  const isDone = (id) => ["ok", "bad"].includes(status(id));
  const lesson = (d) => LESSONS.find((l) => l.day === d);
  const dayQs = (d) => ((lesson(d) || {}).questionIds || []).filter((id) => QBY[id]).sort((x, y) => (QBY[x].difficulty || 1) - (QBY[y].difficulty || 1)); // dễ → khó, cùng độ khó giữ thứ tự gốc
  const dayState = (d) => S().days[d] || (S().days[d] = {});
  function dayProgress(d) { const ids = dayQs(d).filter((id) => QBY[id].core); return { total: ids.length, done: ids.filter(isDone).length }; }
  function canComplete(d) {
    if (d === 13) return S().exams.length > 0;
    const p = dayProgress(d);
    return p.total === 0 || p.done / p.total >= 0.8;
  }
  function todayDay() { for (let d = 1; d <= 14; d++) if (!(S().days[d] || {}).completed) return d; return 14; }

  function recordAnswer(id, patch) {
    const a = S().answers[id] || (S().answers[id] = { attempts: 0 });
    Object.assign(a, patch, { lastAt: new Date().toISOString() });
    Store.save();
    return a;
  }

  // ---------- khung chung ----------
  function ask(msg, yes) {
    const d = document.getElementById("dlg");
    document.getElementById("dlgMsg").textContent = msg;
    document.getElementById("dlgYes").textContent = yes || "Đồng ý";
    d.returnValue = "";
    d.showModal();
    return new Promise((r) => d.addEventListener("close", () => r(d.returnValue === "yes"), { once: true }));
  }

  function renderNav(page, arg) {
    const curDay = page === "day" ? +arg : page === "q" && QBY[arg] ? QBY[arg].day : 0;
    const today = todayDay();
    let h = `<a href="#/dashboard" class="${page === "dashboard" ? "active" : ""}"><span class="mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10 12 3l9 7v11h-7v-7h-4v7H3Z"/></svg></span>Dashboard</a>`;
    if (CRASH.length) h += `<a href="#/on4ngay" class="${page === "on4ngay" ? "active" : ""}"><span class="mark">8+</span>Ôn 4 ngày (mục tiêu 8 điểm)</a>`;
    h += `<a href="#/loigiai" class="${page === "loigiai" ? "active" : ""}"><span class="mark">✓</span>Lời giải bài của thầy</a>`;
    h += `<a href="#/slideontap" class="${page === "slideontap" ? "active" : ""}"><span class="mark">★</span>Đáp án slide ôn tập</a>`;
    h += `<a href="#/bondang" class="${page === "bondang" ? "active" : ""}"><span class="mark">4</span>4 dạng câu viết code</a>`;
    h += `<div class="sep">Lộ trình 14 đợt</div>`;
    LESSONS.forEach((l) => {
      const done = (S().days[l.day] || {}).completed;
      const cls = (curDay === l.day ? "active " : "") + (l.day === today ? "today" : "");
      h += `<a href="#/day/${l.day}" class="${cls}" title="${E(l.title)}"><span class="mark ${done ? "st-ok" : "st-new"}">${done ? "✓" : l.day}</span><span class="lbl">${E(shortTitle(l))}</span></a>`;
    });
    h += `<div class="sep">Công cụ</div>`;
    [["exam", "⏱", S().currentExam ? "Thi thử (đang làm dở)" : "Thi thử 90 phút"], ["traps", "⚠", "Bảng bẫy & tra cứu"], ["settings", "⚙", "Cài đặt"]].forEach(([p, ic, t]) => {
      h += `<a href="#/${p}" class="${page === p ? "active" : ""}"><span class="mark">${({exam:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2h6M12 6a8 8 0 1 0 .01 0M12 10v4l3 1"/></svg>',traps:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 21h20ZM12 10v4m0 3v.1"/></svg>',settings:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8ZM13 15h4v4h-4Z"/></svg>'})[p]}</span>${t}</a>`;
    });
    document.getElementById("nav").innerHTML = h;
  }
  const shortTitle = (l) => "Đợt " + l.day + ": " + l.title.replace(/^Chương \d+: /, "").split(" – ")[0];

  function applyTheme() {
    const dark = S().theme === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.getElementById("themeBtn").textContent = dark ? "Chế độ sáng" : "Chế độ tối";
  }

  // Nguồn: "Tự soạn…"/"TONG_HOP…" là tự soạn, còn lại là bài của thầy
  const isTeacher = (q) => !/^(Tự soạn|TONG_HOP)/.test(q.source || "");
  const isHard = (q) => (q.difficulty || 1) >= 3;
  const SRC = { must: "Cần cho 8 điểm", core: "Trọng tâm", all: "Tất cả", teacher: "Bài của thầy", self: "Tự soạn" };
  let srcFilter = "core";
  const bySrc = (ids, f) => ids.filter((id) => f === "all" || (f === "must" ? MUST.includes(id) : f === "core" ? QBY[id].core : (f === "teacher") === isTeacher(QBY[id])));
  const srcBadge = (q) => `<span class="tag src ${isTeacher(q) ? "src-t" : ""}" title="${E(q.source)}">${E(q.source || "")}</span>`;

  function qItem(id, showDay) {
    const q = QBY[id], st = status(id);
    return `<li><a href="#/q/${E(id)}"><span class="st-${st}" aria-label="${({ok:"Đúng",bad:"Sai",doing:"Đang làm",new:"Chưa làm"})[st]}">${MARK[st]}</span><div><b>${E(q.title || q.id)}</b><div class="meta"><span>${TYPES[q.type]}</span>${MUST.includes(id) ? '<span class="tag src-t">Cần cho 8 điểm</span>' : q.core ? '<span class="tag">Trọng tâm</span>' : ""}${srcBadge(q)}<span class="tag">${showDay ? "Đợt " + q.day : TOPICS[q.topic] || ""}</span><span class="tag" title="Độ khó">${"★".repeat(q.difficulty || 1)}</span></div></div></a></li>`;
  }

  // Danh sách câu kèm bộ lọc Tất cả / Bài của thầy / Tự soạn
  function qList(ids, showDay, emptyMsg) {
    const f = showDay && ["core", "must"].includes(srcFilter) ? "all" : srcFilter; // danh sách ôn câu sai: không có lọc Trọng tâm/Cần cho 8 điểm, kẻo giấu câu sai
    const shown = bySrc(ids, f);
    const btns = Object.keys(SRC).filter((k) => !(showDay && ["core", "must"].includes(k))).map((k) => `<button type="button" class="btn small ${f === k ? "" : "ghost"}" data-src="${k}" aria-pressed="${f === k}">${SRC[k]} (${bySrc(ids, k).length})</button>`).join("");
    return `<div class="row" role="group" aria-label="Lọc theo nguồn" style="margin-bottom:10px">${btns}</div>` +
      (shown.length ? `<ul class="qlist">${shown.map((id) => qItem(id, showDay)).join("")}</ul>` : `<p class="muted">${emptyMsg}</p>`);
  }

  function bar(v, total, thin) { return `<div class="bar${thin ? " thin" : ""}"><span style="width:${pct(v, total)}%"></span></div>`; }

  // ---------- Dashboard ----------
  function pageDashboard() {
    const days = Object.keys(S().days).filter((d) => S().days[d].completed).length;
    const ids = QS.filter((q) => q.core).map((q) => q.id); // số liệu tính trên bộ Trọng tâm; danh sách câu sai thì lấy mọi câu
    const done = ids.filter(isDone), ok = ids.filter((id) => status(id) === "ok"), bad = QS.map((q) => q.id).filter((id) => status(id) === "bad");
    const t = todayDay(), tl = lesson(t), tp = dayProgress(t);
    const groups = [["Tracing", (q) => q.type === "trace"]].concat(Object.keys(TOPICS).map((k) => [TOPICS[k], (q) => q.topic === k]));
    const topicRows = groups.map(([name, f]) => {
      const g = QS.filter((q) => q.core && f(q)), d = g.filter((q) => isDone(q.id)).length, o = g.filter((q) => status(q.id) === "ok").length;
      return `<div class="topic-row"><span>${name}</span>${bar(o, d)}<span class="muted small">${d ? pct(o, d) + "% (" + o + "/" + d + ")" : "chưa làm"} · ${g.length} câu</span></div>`;
    }).join("");
    const exams = S().exams.slice().reverse();
    app.innerHTML = `
      <h1>Dashboard</h1>
      ${CRASH.length ? `<div class="card" style="margin-bottom:16px"><div class="row"><div><b>Ôn 4 ngày, mục tiêu 8 điểm</b><div class="muted small">Đã làm ${MUST.filter(isDone).length}/${MUST.length} câu cần thiết</div></div><span class="spacer"></span><a class="btn" href="#/on4ngay">Vào ôn →</a></div>${bar(MUST.filter(isDone).length, MUST.length, true)}</div>` : ""}
      <div class="grid cols-3">
        <div class="card"><div class="muted small">Tiến độ lộ trình</div><div class="stat">${days}/14 đợt</div>${bar(days, 14)}</div>
        <div class="card"><div class="muted small">Câu trọng tâm đã làm đúng</div><div class="stat">${pct(ok.length, ids.length)}%</div>${bar(ok.length, ids.length)}
          <div class="small muted" style="margin-top:6px">Đã làm ${done.length}/${ids.length} · <span class="st-ok">${ok.length} đúng</span> · <span class="st-bad">${done.length - ok.length} sai</span></div></div>
        <div class="card"><div class="muted small">Đợt hôm nay</div><div style="font-weight:600;margin:4px 0">Đợt ${t}: ${E(tl ? tl.title : "")}</div>
          ${bar(tp.done, tp.total, true)}<div class="row" style="margin-top:10px"><span class="muted small">${tp.done}/${tp.total} câu trọng tâm</span><span class="spacer"></span><a class="btn" href="#/day/${t}">Học tiếp →</a></div></div>
      </div>
      <div class="grid cols-2" style="margin-top:16px">
        <div class="card"><h2 style="margin-top:0">Tỷ lệ đúng theo chủ đề</h2>${topicRows}</div>
        <div class="card review"><h2 style="margin-top:0">Ôn lại câu sai (${bad.length})</h2>
          ${bad.length ? qList(bad, true, "Không có câu sai nào thuộc bộ lọc này.") : `<p class="muted">Chưa có câu sai. Câu nào làm sai hoặc tự chấm chưa đạt sẽ hiện ở đây.</p>`}
        </div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="row"><h2 style="margin:0">Thi thử 90 phút</h2><span class="spacer"></span><a class="btn ghost" href="#/traps">⚠ Bảng bẫy</a><a class="btn" href="#/exam">Vào thi thử</a></div>
        ${historyTable(exams)}
      </div>`;
  }

  function historyTable(exams) {
    if (!exams.length) return `<p class="muted">Chưa thi lần nào.</p>`;
    const all = S().exams;
    return `<table class="hist"><tr><th>Ngày</th><th>Đề</th><th>Điểm</th><th>Thời gian làm</th><th></th></tr>${exams.map((x) =>
      `<tr><td>${fmtDate(x.at)}</td><td>${E(x.name || RANDOM)}</td><td><b>${E(x.score)}</b>/10</td><td>${fmtTime(x.durationSec)}</td><td><a href="#/exam/h/${all.indexOf(x)}">Xem lại</a> <button type="button" class="btn ghost small" data-redo="${all.indexOf(x)}">Làm lại</button></td></tr>`).join("")}</table>`;
  }

  // ---------- Ôn 4 ngày ----------
  function pageCrash(n) {
    const c = CRASH.find((x) => x.n === n) || CRASH.find((x) => !x.ids.every(isDone)) || CRASH[0]; // không chỉ rõ buổi: vào buổi đầu tiên còn câu chưa làm
    if (!c) return pageNotFound();
    srcFilter = "must"; // để nút Câu trước/sau đi đúng danh sách này
    const done = c.ids.filter(isDone).length;
    app.innerHTML = `<h1>Ôn 4 ngày, mục tiêu 8 điểm</h1>
      <div class="tabs">${CRASH.map((x) => `<a href="#/on4ngay/${x.n}" class="${x === c ? "active" : ""}" style="white-space:nowrap;padding-inline:12px" aria-label="Buổi ${x.n}, ngày ${E(x.date)}">${E(x.date)}${x.ids.every(isDone) ? " ✓" : ""}</a>`).join("")}</div>
      <h2>Buổi ${c.n}: ${E(c.title)}</h2>
      <div class="row"><div style="width:260px">${bar(done, c.ids.length)}</div><span class="muted small">${done}/${c.ids.length} câu · bài tập khoảng ${String(Math.round(c.estMinutes / 6) / 10).replace(".", ",")} giờ</span><span class="spacer"></span><a class="btn ghost small" href="#" id="toBt">Xuống bài tập ↓</a></div>
      <p class="muted small" style="margin-top:16px">Bấm vào từng mục để mở. Học các mục có ⭐ trước (cần cho 8 điểm), mục không có ⭐ đọc sau.</p>
      <div class="theory">${shortHtml(c.keys, true)}${c.html}</div>
      <h2 id="bt">Bài tập buổi ${c.n}: làm theo thứ tự, viết ra giấy trước</h2>
      <ul class="qlist">${c.ids.map((id) => qItem(id)).join("")}</ul>
      ${c.n === CRASH.length ? `<div class="card row" style="margin-top:16px"><a class="btn" href="#/exam">Thi thử 90 phút</a><a class="btn ghost" href="#/traps">Bảng bẫy</a><a class="btn ghost" href="#/day/14/bt">Làm lại câu sai</a></div>`
        : `<p style="margin-top:16px"><a class="btn" href="#/on4ngay/${c.n + 1}">Buổi ${c.n + 1} →</a></p>`}`;
    Highlight.apply(app);
    document.getElementById("toBt").onclick = (e) => { e.preventDefault(); document.getElementById("bt").scrollIntoView(); };
  }

  // ---------- Đợt học ----------
  // Bản tóm tắt của các mục; fold: gập từng mục "x.y" lại, tiêu đề mục thành dòng bấm để mở
  const shortHtml = (keys, fold) => keys.map((k) => fold ? SHORT[k].replace(/^<h4>(.*?)<\/h4>([^]*)$/, '<details class="fold"><summary><h4>$1</h4></summary>$2</details>') : SHORT[k]).join("\n");

  function pageDay(d, tab) {
    const l = lesson(d);
    if (!l) return pageNotFound();
    const ds = dayState(d), p = dayProgress(d), ids = dayQs(d);
    tab = tab === "bt" ? "bt" : "lt";
    let body;
    if (tab === "lt") {
      const full = !!S().fullTheory;
      const btn = (v, t) => `<button type="button" class="btn small ${full === v ? "" : "ghost"}" data-full="${+v}" aria-pressed="${full === v}">${t}</button>`;
      // Đợt 14 (bảng bẫy) chỉ có một bản
      body = `${d < 14 ? `<div class="row" role="group" aria-label="Bản lý thuyết" style="margin-bottom:10px">${btn(false, "Tóm tắt")}${btn(true, "Đầy đủ")}<span class="muted small">⭐ là phần cần cho 8 điểm</span></div>` : ""}
        <div class="theory">${full ? l.theoryHtml : shortHtml(l.keys)}</div>
        <div class="row" style="margin-top:20px"><button class="btn ${ds.theoryRead ? "ghost" : ""}" id="readBtn">${ds.theoryRead ? "✓ Đã đọc (bấm để bỏ)" : "Đã đọc"}</button>
        <a class="btn ghost" href="#/day/${d}/bt">Sang phần bài tập →</a></div>`;
    } else {
      body = ids.length ? qList(ids, false, "Đợt này không có câu nào thuộc bộ lọc này.") : "";
      if (d === 13) body += `<div class="card"><p>Đợt này là <b>thi thử 90 phút</b>: 2 câu tracing, 1 HOF, 1 OOP, 1 dict/string, 1 NumPy/Pandas. Làm ít nhất một lần thi thử để hoàn thành đợt.</p><a class="btn" href="#/exam">Vào thi thử</a></div>`;
      if (d === 14) {
        const bad = QS.filter((q) => status(q.id) === "bad").map((q) => q.id);
        body += `<div class="card"><p>Đọc lại <a href="#/traps">bảng bẫy</a> và làm lại các câu đang sai (${bad.length}).</p>${bad.length ? qList(bad, true, "Không có câu sai nào thuộc bộ lọc này.") : `<p class="muted">Không còn câu sai nào. 🎉</p>`}</div>`;
      }
    }
    const can = canComplete(d);
    const need = d === 13 ? "Cần thi thử ít nhất 1 lần." : `Cần làm ít nhất 80% số câu trọng tâm (${Math.ceil(p.total * 0.8)}/${p.total}).`;
    app.innerHTML = `
      <div class="muted small">Đợt ${d}/14${l.estMinutes ? " · bài tập trọng tâm khoảng " + (l.estMinutes < 60 ? l.estMinutes + " phút" : String(Math.round(l.estMinutes / 6) / 10).replace(".", ",") + " giờ") : ""}</div>
      <h1>${E(l.title)}</h1>
      <div class="row">${p.total ? `<div style="width:260px">${bar(p.done, p.total)}</div><span class="muted small">${p.done}/${p.total} câu trọng tâm đã làm</span>` : ""}</div>
      <div class="tabs"><a href="#/day/${d}" class="${tab === "lt" ? "active" : ""}">Lý thuyết ${ds.theoryRead ? "✓" : ""}</a><a href="#/day/${d}/bt" class="${tab === "bt" ? "active" : ""}">Bài tập (${p.done}/${p.total})</a></div>
      ${body}
      <div class="card row" style="margin-top:24px">
        ${ds.completed ? `<span class="st-ok">✓ Đã hoàn thành đợt này lúc ${fmtDate(ds.completedAt)}</span><span class="spacer"></span><button class="btn ghost small" id="undoBtn">Bỏ đánh dấu</button>`
          : `<button class="btn" id="doneBtn" ${can ? "" : "disabled"}>Hoàn thành đợt</button><span class="muted small">${can ? "Đủ điều kiện hoàn thành." : need}</span>`}
        ${d < 14 ? `<span class="spacer"></span><a class="btn ghost" href="#/day/${d + 1}">Đợt ${d + 1} →</a>` : ""}
      </div>`;
    Highlight.apply(app);
    const on = (id, f) => { const el = document.getElementById(id); if (el) el.onclick = f; };
    app.querySelectorAll("[data-full]").forEach((b) => { b.onclick = () => {
      // Hai bản dài khác nhau: đổi xong thì về lại đúng mục đang đọc (theo số mục ở tiêu đề)
      const muc = (h) => (h.textContent.match(/^\d+(\.\d+)?/) || [])[0];
      const heads = () => [...app.querySelectorAll(".theory h3, .theory h4")].filter((h) => muc(h) && h.getClientRects().length);
      const cur = heads().filter((h) => h.getBoundingClientRect().top < 100).at(-1);
      S().fullTheory = b.dataset.full === "1";
      Store.save();
      pageDay(d, tab);
      const to = cur && heads().find((h) => muc(h) === muc(cur));
      if (to) to.scrollIntoView();
      app.querySelector(`[data-full="${b.dataset.full}"]`).focus({ preventScroll: true });
    }; });
    on("readBtn", () => { ds.theoryRead = !ds.theoryRead; Store.save(); route(); });
    on("doneBtn", () => { ds.completed = true; ds.completedAt = new Date().toISOString(); Store.save(); route(); });
    on("undoBtn", () => { ds.completed = false; Store.save(); route(); });
  }

  // ---------- Trang câu hỏi ----------
  function pageQuestion(id) {
    const q = QBY[id];
    if (!q) return pageNotFound();
    let ids = bySrc(dayQs(q.day), srcFilter); // Câu trước/sau đi theo bộ lọc đang chọn
    const crash = srcFilter === "must" && CRASH.find((c) => c.ids.includes(id));
    if (crash) ids = MUST;
    if (!ids.includes(id)) ids = dayQs(q.day);
    const i = ids.indexOf(id);
    const prev = ids[i - 1], next = ids[i + 1];
    const a = S().answers[id];
    app.innerHTML = `
      <div class="row small"><a href="${crash ? `#/on4ngay/${crash.n}` : `#/day/${q.day}/bt`}">← ${crash ? `Ôn 4 ngày, buổi ${crash.n}` : `Đợt ${q.day}`}</a><span class="spacer"></span>
        ${prev ? `<a class="btn ghost small" href="#/q/${E(prev)}">← Câu trước</a>` : ""}${next ? `<a class="btn ghost small" href="#/q/${E(next)}">Câu sau →</a>` : ""}</div>
      <h1 style="margin-top:10px">${E(q.title || q.id)}</h1>
      <div class="row small" style="margin-bottom:14px"><span class="tag">${TYPES[q.type]}</span><span class="tag">${TOPICS[q.topic]}</span>
        <span class="tag">Độ khó ${"★".repeat(q.difficulty || 1)}</span><span class="tag ${isTeacher(q) ? "src-t" : ""}">${isTeacher(q) ? "Bài của thầy" : "Tự soạn"}</span><span class="muted">Nguồn: ${E(q.source || "")}</span>
        ${a ? `<span class="spacer"></span><span class="st-${status(id)}">${MARK[status(id)]} Lần trước: ${{ ok: "đúng/đạt", bad: "sai/chưa đạt", doing: "đang làm dở", new: "" }[status(id)]} · ${E(a.attempts || 0)} lần nộp</span>` : ""}</div>
      <div id="qbody"></div>`;
    const box = document.getElementById("qbody");
    ({ trace: renderTrace, code: renderCode, mcq: renderMcq, fill: renderFill })[q.type](box, q, a);
  }

  function traceResultHtml(q, res) {
    const rows = res.lines.map((ln, i) => `<div class="line ${ln.ok ? "ok" : ln.half ? "half" : "bad"}"><div>${i + 1}</div><div>${ln.got == null ? '<span class="muted">(thiếu dòng)</span>' : E(ln.got)}</div><div>${ln.exp == null ? '<span class="muted">(thừa dòng)</span>' : E(ln.exp)}</div></div>`).join("");
    return `<div class="result"><div class="line head"><div>#</div><div>Bạn gõ</div><div>Đáp án</div></div>${rows}</div>`;
  }

  function renderTrace(box, q, a) {
    box.innerHTML = `
      <div class="split">
        <div><div class="muted small">Đoạn code</div><pre translate="no"><code>${hl(q.code)}</code></pre></div>
        <div><label class="muted small" for="out">Output in ra màn hình (mỗi lệnh print một dòng; lỗi thì ghi tên lỗi ở dòng cuối)</label>
          <textarea id="out" name="out" class="out" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${E(a ? a.lastAnswer : "")}</textarea>
          <div class="row" style="margin-top:8px"><button class="btn" id="submit">Nộp (Ctrl+Enter)</button>
          ${a ? `<button class="btn ghost" id="showLast">Xem kết quả lần trước</button>` : ""}</div></div>
      </div><div id="res" aria-live="polite"></div>`;
    const out = document.getElementById("out"), res = document.getElementById("res");
    const show = (r) => {
      const nOk = r.lines.filter((l) => l.ok).length;
      res.innerHTML = `<div class="verdict ${r.correct ? "ok" : "bad"}">${r.correct ? "✓ Đúng hết!" : `✗ Chưa đúng: ${nOk}/${r.lines.length} dòng khớp`}</div>
        ${traceResultHtml(q, r)}${q.set_lines && q.set_lines.length ? `<p class="muted small">Dòng có set: chấp nhận mọi thứ tự phần tử.</p>` : ""}
        ${expl(q.explanation)}`;
    };
    onSubmit = () => {
      const r = Grader.gradeTrace(q.expected, out.value, q.set_lines);
      const prev = S().answers[q.id];
      recordAnswer(q.id, { attempts: ((prev && prev.attempts) || 0) + 1, lastAnswer: out.value, correct: r.correct });
      show(r);
      renderNav("q", q.id);
    };
    document.getElementById("submit").onclick = onSubmit;
    const sl = document.getElementById("showLast");
    if (sl) sl.onclick = () => show(Grader.gradeTrace(q.expected, a.lastAnswer, q.set_lines));
    out.focus();
  }

  function questionText(text) {
    // Có xuống dòng → coi là code; không thì là câu chữ thường
    return text.includes("\n") ? `<pre translate="no"><code>${hl(text)}</code></pre>` : `<p class="q-text" style="font-size:1.05rem">${E(text)}</p>`;
  }

  function renderMcq(box, q) {
    box.innerHTML = `${questionText(q.question)}<div class="options">${q.options.map((o, i) =>
      `<button data-i="${i}"><b>${"ABCD"[i] || i + 1}.</b> ${E(o)}</button>`).join("")}</div><div id="res" aria-live="polite"></div>`;
    box.querySelectorAll(".options button").forEach((b) => {
      b.onclick = () => {
        const i = +b.dataset.i, ok = i === q.answer, prev = S().answers[q.id];
        recordAnswer(q.id, { attempts: ((prev && prev.attempts) || 0) + 1, lastAnswer: i, correct: ok });
        box.querySelectorAll(".options button").forEach((x) => {
          x.disabled = true;
          if (+x.dataset.i === q.answer) x.classList.add("ok");
          else if (x === b) x.classList.add("bad");
        });
        document.getElementById("res").innerHTML = `<div class="verdict ${ok ? "ok" : "bad"}">${ok ? "✓ Đúng" : "✗ Sai"}</div>${expl(q.explanation)}
          <button class="btn ghost" style="margin-top:10px" id="again">Làm lại</button>`;
        document.getElementById("again").onclick = () => renderMcq(box, q);
        renderNav("q", q.id);
      };
    });
  }

  function renderFill(box, q, a) {
    box.innerHTML = `<pre translate="no"><code>${hl(q.question).replace(/____/g, '<span class="blank">____</span>')}</code></pre>
      <label class="muted small" for="fillIn">Điền vào chỗ trống ____</label>
      <div class="row"><input type="text" id="fillIn" name="fill" style="max-width:560px;font-family:var(--mono)" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" value="${E(a ? a.lastAnswer : "")}">
      <button class="btn" id="submit">Nộp (Ctrl+Enter)</button></div><div id="res" aria-live="polite"></div>`;
    const inp = document.getElementById("fillIn");
    onSubmit = () => {
      const ok = Grader.gradeFill(q.accept, inp.value), prev = S().answers[q.id];
      recordAnswer(q.id, { attempts: ((prev && prev.attempts) || 0) + 1, lastAnswer: inp.value, correct: ok });
      document.getElementById("res").innerHTML = `<div class="verdict ${ok ? "ok" : "bad"}">${ok ? "✓ Đúng" : "✗ Sai"}</div>
        <div class="small">Đáp án: <code>${E(q.accept[0])}</code>${q.accept.length > 1 ? ` <span class="muted">(hoặc: ${q.accept.slice(1, 4).map((x) => "<code>" + E(x) + "</code>").join(", ")})</span>` : ""}</div>
        ${expl(q.explanation)}`;
      renderNav("q", q.id);
    };
    document.getElementById("submit").onclick = onSubmit;
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) { e.preventDefault(); onSubmit(); } });
    inp.focus();
  }

  // Kết quả chấm tự động một câu viết code (r từ PyRunner.grade)
  function gradeHtml(q, r) {
    const code = (s) => `<code>${E(s)}</code>`, note = (s) => E(s).replace(/`([^`]+)`/g, "<code>$1</code>"), ok = r.checks.filter((c) => c[1]).length;
    return `<div class="auto">${r.checks.length ? `<p><b>Đúng ${ok}/${r.checks.length} phép kiểm.</b></p>` : ""}
      ${r.notes.map((n) => `<p class="small">• ${note(n)}</p>`).join("")}
      ${r.checks.length ? `<ul class="checks">${r.checks.map(([t, pass, info]) =>
      `<li class="${pass ? "ok" : "bad"}">${pass ? "✓" : "✗"} ${code(t)}${info ? `<div class="small">${note(info)}</div>` : ""}</li>`).join("")}</ul>` : ""}
      ${r.missing.length ? `<p class="small">Lời giải mẫu có dùng, bài làm chưa thấy: ${r.missing.slice(0, 10).map(code).join(", ")}</p>` : ""}
      ${r.checks.length ? `<details class="small"><summary>Xem code kiểm tra</summary><pre translate="no"><code>${hl(q.test_code)}</code></pre></details>` : ""}</div>`;
  }
  const rubricHtml = (q) => `<h3>Ý cần có</h3><ul>${q.rubric.map((r) => `<li>${promptHtml(r)}</li>`).join("")}</ul>`;
  const GRADING = `<p class="muted small">Đang chấm… (lần đầu phải tải Python khoảng 10–30 giây, cần mạng)</p>`;
  // Chấm một bài; bài trống thì khỏi cần tải Python. Chờ một nhịp để trang kịp vẽ dòng "Đang chấm"
  const autoGrade = (code, q) => code.trim() ? new Promise((r) => setTimeout(r, 30)).then(() => PyRunner.grade(code, q))
    : Promise.resolve({ ratio: 0, passed: 0, checks: [], notes: ["Bỏ trống."], missing: [] });

  function renderCode(box, q, a) {
    a = a || {};
    let spent = a.timeSpentSec || 0, saveT = null;
    box.innerHTML = `
      <div class="prompt">${promptHtml(q.prompt)}</div>
      <div class="row" style="margin:12px 0"><span class="timer" id="timer"></span><span class="muted small">Gợi ý: ${q.timeMinutes} phút khi viết tay</span>
        <span class="spacer"></span><span class="muted small" id="saved"></span>
        <button class="btn ghost" id="runBtn" ${!navigator.onLine || PyRunner.failed ? "hidden" : ""}>▶ Chạy thử</button>
        <button class="btn ghost" id="revealBtn">Xem lời giải</button>
        <button class="btn" id="gradeBtn">Chấm bài (Ctrl+Enter)</button></div>
      <div id="gradeRes" aria-live="polite"></div>
      <div id="codeArea"><div id="edCell"></div><div id="solCell" class="hidden"><div class="muted small">Lời giải mẫu</div><pre translate="no"><code>${hl(q.solution)}</code></pre></div></div>
      <div id="solExpl" class="hidden">${rubricHtml(q)}${q.explanation ? expl(q.explanation) : ""}</div>
      <div id="runOut"></div>`;
    const ed = Editor.create(a.code || "", {
      onChange: () => {
        document.getElementById("saved").textContent = "…";
        clearTimeout(saveT);
        saveT = setTimeout(persist, 600);
      }
    });
    document.getElementById("edCell").appendChild(ed.el);
    const timerEl = document.getElementById("timer");
    const tick = () => {
      timerEl.textContent = "⏱ " + fmtTime(spent);
      timerEl.className = "timer" + (spent > q.timeMinutes * 60 ? " over" : "");
    };
    tick();
    const iv = setInterval(() => { if (!document.hidden) { spent++; tick(); } }, 1000);
    function persist() {
      const cur = S().answers[q.id];
      if (!cur && !ed.value.trim()) return;
      recordAnswer(q.id, { code: ed.value, timeSpentSec: spent, attempts: (cur && cur.attempts) || 0 });
      document.getElementById("saved") && (document.getElementById("saved").textContent = "Đã lưu bài làm");
    }
    cleanups.push(() => { clearInterval(iv); clearTimeout(saveT); persist(); });

    const reveal = () => {
      document.getElementById("codeArea").className = "split";
      document.getElementById("solCell").classList.remove("hidden");
      document.getElementById("solExpl").classList.remove("hidden");
      document.getElementById("revealBtn").classList.add("hidden");
      persist();
    };
    const gradeBtn = document.getElementById("gradeBtn"), res = document.getElementById("gradeRes");
    const grade = () => {
      if (gradeBtn.disabled) return;
      const code = ed.value;
      if (!code.trim()) { reveal(); return; } // chưa viết gì: chỉ mở lời giải, không ghi là làm sai
      gradeBtn.disabled = true;
      res.innerHTML = GRADING;
      autoGrade(code, q).then((r) => {
        const cur = S().answers[q.id] || {}, passed = r.ratio >= 0.8;
        recordAnswer(q.id, { code, timeSpentSec: spent, score: r.ratio, passed, attempts: (cur.attempts || 0) + 1 });
        if (!res.isConnected) return; // đã sang trang khác trong lúc chấm
        res.innerHTML = `<div class="card" style="margin-bottom:14px"><b class="${passed ? "st-ok" : "st-bad"}">${Math.round(r.ratio * 100)}% → ${passed ? "Đạt" : "Chưa đạt (cần ≥ 80%)"}</b>${gradeHtml(q, r)}</div>`;
        reveal();
        renderNav("q", q.id);
      }).catch((e) => { res.innerHTML = `<p class="st-bad small">Chưa chấm được: ${E(e.message)} Kiểm tra mạng rồi bấm Chấm bài lần nữa.</p>`; })
        .finally(() => { gradeBtn.disabled = false; });
    };
    document.getElementById("revealBtn").onclick = reveal;
    gradeBtn.onclick = grade;
    onSubmit = grade;
    if (a.score != null) reveal();

    const runBtn = document.getElementById("runBtn");
    runBtn.onclick = () => {
      const out = document.getElementById("runOut");
      runBtn.disabled = true;
      out.innerHTML = `<p class="muted small">Đang chạy… (lần đầu phải tải Pyodide khoảng 10–30 giây, cần mạng)</p>`;
      PyRunner.run(ed.value + "\n\n# ---- test ----\n" + (q.test_code || "") + "\nprint('✔ Qua hết test')")
        .then((r) => { out.innerHTML = `<div class="muted small" style="margin-top:12px">Kết quả chạy bài làm + test của câu:</div><div class="runout ${r.ok ? "" : "err"}">${E(r.output || "(không in gì)")}</div>`; })
        .catch((e) => { out.innerHTML = `<p class="st-bad small">${E(e.message)}. Nút "Chạy thử" sẽ ẩn; các chức năng khác vẫn dùng bình thường.</p>`; runBtn.hidden = true; })
        .finally(() => { runBtn.disabled = false; });
    };
    ed.textarea.focus();
  }

  // ---------- Thi thử ----------
  function pickExam() {
    // Chỉ rút trong bộ Trọng tâm; bỏ câu tracing in ra 1–2 dòng (sai một dòng là mất nửa số điểm) và bài dài hơn 25 phút
    const pool = (f) => QS.filter((q) => q.core && f(q) && (q.type === "trace" ? q.expected.split("\n").length > 2 : q.timeMinutes <= 25)).map((q) => q.id);
    const used = new Set();
    let hardUsed = false;
    // Rút từng câu: tối đa 1 câu khó/đề; câu code ưu tiên bài của thầy
    const take = (ids, n, preferTeacher) => {
      const out = [];
      for (let k = 0; k < n; k++) {
        let c = ids.filter((id) => !used.has(id) && !(hardUsed && isHard(QBY[id])));
        const t = c.filter((id) => isTeacher(QBY[id]));
        if (preferTeacher && t.length) c = t;
        const id = shuffle(c)[0];
        if (!id) break;
        used.add(id);
        if (isHard(QBY[id])) hardUsed = true;
        out.push(id);
      }
      return out;
    };
    const isNP = (q) => q.topic === "numpy" || q.topic === "pandas";
    return [].concat(
      // Slide ôn tập 12: tracing ra ở list, tuple, set, dict, string và phần quản lý biến
      take(pool((q) => q.type === "trace" && (q.topic === "kieu_du_lieu" || q.topic === "dict_string")), 1),
      take(pool((q) => q.type === "trace" && q.topic === "bien"), 1),
      take(pool((q) => q.type === "code" && q.topic === "hof"), 1, true),
      take(pool((q) => q.type === "code" && q.topic === "oop"), 1, true),
      take(pool((q) => q.type === "code" && q.topic === "dict_string"), 1), // chỉ 1 bài của thầy (kẹo) nên không ưu tiên, kẻo đề nào cũng trùng
      take(pool((q) => q.type === "code" && isNP(q)), 1, true)
    );
  }
  const maxPts = (i) => (i < 2 ? 2 : 1.5);
  const round2 = (x) => Math.round(x * 100) / 100;
  const vn = (x) => String(x).replace(".", ",");
  const RANDOM = "Đề ngẫu nhiên";
  // Mức điểm một câu viết code 1,5 điểm: [điểm, tên mức, tỷ lệ thấp nhất của bộ chấm tools/cham_bai.py]
  const BANDS = [
    [1.5, "Đủ ý", 1],
    [1.25, "Gần đủ", 0.8],
    [1, "Đúng khung", 0.4],
    [0.5, "Có ý đúng", 0.1],
    [0, "Chưa có", 0]
  ];
  const bandOf = (ratio) => BANDS.findIndex((b) => ratio >= b[2]);

  // Bắt đầu một đề; đang có đề làm dở thì hỏi trước khi bỏ
  function startExam(ids, name) {
    const go = () => {
      S().currentExam = { phase: "running", startedAt: Date.now(), ids, name, answers: {}, auto: {} };
      Store.save();
      if (location.hash !== "#/exam") location.hash = "#/exam"; else { route(); window.scrollTo(0, 0); }
    };
    if (!S().currentExam) return go();
    ask("Đang có một đề làm dở. Bỏ đề đó để làm đề này?", "Bỏ đề cũ").then((y) => { if (y) go(); });
  }
  function redoExam(x) {
    const name = x.name || RANDOM;
    startExam(x.questionIds.filter((id) => QBY[id]), FIXED[name] || name.endsWith("(làm lại)") ? name : name + " (làm lại)");
  }

  function pageExam(sub, idx) {
    if (sub === "h") return examReview(S().exams[+idx], +idx);
    const ex = S().currentExam;
    if (!ex) return examIntro();
    ex.ids = ex.ids.filter((id) => QBY[id]);
    if (ex.phase === "running") return examRunning(ex);
    return examGrading(ex);
  }

  function examIntro() {
    app.innerHTML = `<h1>Thi thử 90 phút</h1>
      <div class="card"><ul>
        <li>Mỗi đề 6 câu: <b>2 câu tracing</b> (2 điểm/câu), <b>1 HOF, 1 OOP, 1 dict/string, 1 NumPy/Pandas</b> (1,5 điểm/câu), thang 10.</li>
        <li>Đề cho sẵn công thức và ví dụ kết quả. Đề nào cũng <b>làm lại được</b>, bấm “Làm lại” ở bảng lịch sử bên dưới.</li>
        <li>Đồng hồ đếm ngược 90:00, hết giờ tự nộp. Trong lúc thi <b>không xem được lời giải</b>.</li>
        <li>Tracing chấm tự động theo số dòng đúng, sai trình bày vẫn được nửa điểm của dòng. Câu viết code được web <b>chạy thử và tự chấm</b> theo 5 mức: 1,5 – 1,25 – 1 – 0,5 – 0; lỗi vặt như thiếu dấu hai chấm, quên import không bị trừ. Lúc chấm cần có mạng.</li>
        <li><b>Đề số 3 và số 4</b> bám sát bài của thầy (slide ôn tập 13–19, bài tập chương 1, 2, 4, 5, 6, TH7), chỉ đổi số liệu và ghép ý. Đề số 2 là đề tự soạn.</li>
        <li>Nên làm như thi thật: viết ra giấy trước rồi gõ lại, không chạy thử.</li></ul>
        <div class="row"><button class="btn" id="startBtn">Đề ngẫu nhiên</button>${Object.keys(FIXED).map((n) => `<button class="btn" data-fixed="${E(n)}">${E(n)}</button>`).join("")}</div></div>
      <h2>Lịch sử thi</h2>${historyTable(S().exams.slice().reverse())}`;
    document.getElementById("startBtn").onclick = () => {
      const ids = pickExam();
      if (ids.length < 6) alert("Ngân hàng câu hỏi chưa đủ để rút đề 6 câu; đề này chỉ có " + ids.length + " câu.");
      startExam(ids, RANDOM);
    };
    app.querySelectorAll("[data-fixed]").forEach((b) => { b.onclick = () => startExam(FIXED[b.dataset.fixed].slice(), b.dataset.fixed); });
  }

  function examRunning(ex) {
    const left = () => EXAM_SEC - (Date.now() - ex.startedAt) / 1000;
    if (left() <= 0) return submitExam(ex);
    let saveT = null;
    const queueSave = () => { clearTimeout(saveT); saveT = setTimeout(Store.save, 500); };
    app.innerHTML = `<div class="exam-bar row"><h1 style="margin:0">${E(ex.name || "Đang thi thử")}</h1><span class="spacer"></span><span class="timer" id="examTimer"></span><button class="btn" id="submitExam">Nộp bài</button></div>
      ${ex.ids.map((id, i) => { const q = QBY[id]; return `<div class="exam-q" id="eq${i}"><div class="row"><b>Câu ${i + 1}</b><span class="tag">${TYPES[q.type]} · ${TOPICS[q.topic]}</span><span class="muted small">${String(maxPts(i)).replace(".", ",")} điểm</span></div><div class="slot"></div></div>`; }).join("")}`;
    ex.ids.forEach((id, i) => {
      const q = QBY[id], slot = app.querySelector(`#eq${i} .slot`);
      if (q.type === "trace") {
        slot.innerHTML = `<p>Cho biết kết quả in ra màn hình:</p><div class="split"><pre translate="no"><code>${hl(q.code)}</code></pre><textarea class="out" name="out${i}" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="Output câu ${i + 1}"></textarea></div>`;
        const ta = slot.querySelector("textarea");
        ta.value = ex.answers[id] || "";
        ta.oninput = () => { ex.answers[id] = ta.value; queueSave(); };
      } else {
        slot.innerHTML = `<div class="prompt" style="margin:10px 0">${promptHtml(q.prompt)}</div>`;
        const ed = Editor.create(ex.answers[id] || "", { label: "Bài làm câu " + (i + 1), minHeight: "260px", onChange: (v) => { ex.answers[id] = v; queueSave(); } });
        slot.appendChild(ed.el);
      }
    });
    const timerEl = document.getElementById("examTimer");
    const tick = () => {
      const l = left();
      timerEl.textContent = "⏱ " + fmtTime(l);
      timerEl.className = "timer" + (l < 300 ? " danger" : l < 900 ? " over" : "");
      if (l <= 0) { clearInterval(iv); submitExam(ex); }
    };
    const iv = setInterval(tick, 1000);
    tick();
    cleanups.push(() => { clearInterval(iv); clearTimeout(saveT); Store.save(); });
    const ask2 = () => ask("Nộp bài ngay? Sau khi nộp không sửa được bài làm.", "Nộp bài").then((y) => { if (y) { clearInterval(iv); submitExam(ex); } });
    document.getElementById("submitExam").onclick = ask2;
    onSubmit = ask2;
  }

  function submitExam(ex) {
    ex.phase = "grading";
    ex.durationSec = Math.min(EXAM_SEC, Math.round((Date.now() - ex.startedAt) / 1000));
    Store.save();
    if (location.hash !== "#/exam") location.hash = "#/exam"; else route();
  }

  function traceScore(q, ans, max) {
    const r = Grader.gradeSoft(q.expected, ans || "", q.set_lines);
    // làm tròn lên 0,25; chưa đúng hết thì cao nhất là max - 0,25
    return { r, pts: r.correct ? max : Math.min(max - 0.25, Math.ceil(max * r.ratio * 4) / 4) };
  }

  function examGrading(ex) {
    ex.auto ||= {}; // đề đang chấm dở từ bản web cũ chưa có trường này
    app.innerHTML = `<h1>Chấm bài thi thử</h1><p class="muted">Web tự chấm cả đề. Câu viết code được chạy với các phép kiểm: đúng càng nhiều thì mức càng cao, chạy sai mà đúng cách làm vẫn có điểm. Đây là thang để ôn, thầy có thể chấm khác.</p>
      <div id="exStatus" aria-live="polite"></div>
      ${ex.ids.map((id, i) => `<div class="exam-q" id="eg${i}"></div>`).join("")}
      <div class="card row"><b>Tổng điểm: <span id="total"></span></b><span class="spacer"></span><button class="btn" id="finish" disabled>Lưu điểm</button></div>`;
    const pts = {}, statusEl = document.getElementById("exStatus");
    const showCode = (id, i) => {
      const r = ex.auto[id], k = bandOf(r.ratio);
      pts[id] = BANDS[k][0];
      document.getElementById("p" + i).textContent = `${BANDS[k][1]}: ${vn(pts[id])}/1,5`;
      document.getElementById("a" + i).innerHTML = gradeHtml(QBY[id], r);
    };
    const total = () => {
      const all = ex.ids.every((id) => pts[id] != null);
      document.getElementById("total").textContent = all ? vn(round2(Object.values(pts).reduce((s, x) => s + x, 0))) + "/10" : "đang chấm…";
      document.getElementById("finish").disabled = !all;
    };
    ex.ids.forEach((id, i) => {
      const q = QBY[id], el = document.getElementById("eg" + i), ans = ex.answers[id] || "";
      if (q.type === "trace") {
        const t = traceScore(q, ans, maxPts(i));
        pts[id] = t.pts;
        el.innerHTML = `<div class="row"><b>Câu ${i + 1} – ${E(q.title)}</b><span class="spacer"></span><b>${vn(t.pts)}/${vn(maxPts(i))}</b></div>
          <div class="split"><pre translate="no"><code>${hl(q.code)}</code></pre><div>${traceResultHtml(q, t.r)}</div></div>${expl(q.explanation)}`;
      } else {
        el.innerHTML = `<div class="row"><b>Câu ${i + 1} – ${E(q.title)}</b><span class="spacer"></span><b id="p${i}">chưa chấm</b></div>
          <div class="prompt" style="margin:10px 0">${promptHtml(q.prompt)}</div>
          <div class="split"><div><div class="muted small">Bài làm của bạn</div><pre translate="no"><code>${ans.trim() ? hl(ans) : "(bỏ trống)"}</code></pre></div>
          <div><div class="muted small">Lời giải mẫu</div><pre translate="no"><code>${hl(q.solution)}</code></pre></div></div>
          <h3>Kết quả chấm</h3><div id="a${i}"></div>${rubricHtml(q)}${q.explanation ? expl(q.explanation) : ""}`;
        if (ex.auto[id]) showCode(id, i);
      }
    });
    total();
    // Chấm lần lượt; chấm xong câu nào lưu câu đó, rời trang rồi quay lại thì chấm tiếp
    const gradeAll = async () => {
      statusEl.innerHTML = GRADING;
      try {
        for (const [i, id] of ex.ids.entries()) {
          if (QBY[id].type === "trace" || ex.auto[id]) continue;
          const r = await autoGrade(ex.answers[id] || "", QBY[id]);
          if (!statusEl.isConnected) return;
          ex.auto[id] = r;
          Store.save();
          showCode(id, i);
          total();
        }
        statusEl.innerHTML = `<p class="st-ok">✓ Đã chấm xong. Xem kết quả từng câu rồi bấm Lưu điểm ở cuối trang.</p>`;
      } catch (e) {
        if (!statusEl.isConnected) return;
        statusEl.innerHTML = `<div class="card row"><span class="st-bad">Chưa chấm xong: ${E(e.message)} Bài làm vẫn được giữ, kiểm tra mạng rồi bấm Chấm lại.</span><span class="spacer"></span><button class="btn ghost" id="dropEx">Bỏ đề này</button><button class="btn" id="retry">Chấm lại</button></div>`;
        document.getElementById("retry").onclick = gradeAll;
        document.getElementById("dropEx").onclick = () => ask("Bỏ đề này, không lưu điểm?", "Bỏ đề").then((y) => { if (y) { S().currentExam = null; Store.save(); route(); } });
      }
    };
    gradeAll();
    const finish = () => {
      const score = round2(Object.values(pts).reduce((s, x) => s + x, 0));
      const detail = {};
      ex.ids.forEach((id, i) => { detail[id] = { answer: ex.answers[id] || "", score: pts[id], max: maxPts(i), auto: ex.auto[id] }; });
      S().exams.push({ at: new Date().toISOString(), name: ex.name || RANDOM, score, durationSec: ex.durationSec, questionIds: ex.ids, detail });
      S().currentExam = null;
      Store.save();
      location.hash = "#/exam/h/" + (S().exams.length - 1);
    };
    // Không gán onSubmit: Ctrl+Enter thừa sau khi nộp sẽ lưu luôn điểm khi chưa kịp xem
    document.getElementById("finish").onclick = finish;
  }

  function examReview(x, idx) {
    if (!x) return pageNotFound();
    app.innerHTML = `<div class="small"><a href="#/exam">← Thi thử</a></div><h1>Kết quả thi thử: ${E(x.score)}/10</h1>
      <p class="muted">${E(x.name || RANDOM)} · ${fmtDate(x.at)} · làm trong ${fmtTime(x.durationSec)}</p>
      ${x.questionIds.map((id, i) => {
        const q = QBY[id], d = (x.detail || {})[id] || {};
        if (!q) return "";
        return `<div class="exam-q"><div class="row"><b>Câu ${i + 1} – ${E(q.title)}</b><span class="tag">${TYPES[q.type]}</span><span class="spacer"></span><b>${d.auto ? BANDS[bandOf(d.auto.ratio)][1] + ": " : ""}${E(d.score)}/${E(d.max)}</b></div>
          ${q.type === "trace" ? `<p>Đề: cho biết kết quả in ra màn hình.</p>
          <div class="split"><pre translate="no"><code>${hl(q.code)}</code></pre><div>${traceResultHtml(q, traceScore(q, d.answer, maxPts(i)).r)}</div></div>`
          : `<div class="prompt" style="margin:10px 0">${promptHtml(q.prompt)}</div>
          <div class="split"><div><div class="muted small">Bài làm của bạn</div><pre translate="no"><code>${d.answer ? hl(d.answer) : "(bỏ trống)"}</code></pre></div>
          <div><div class="muted small">Lời giải mẫu</div><pre translate="no"><code>${hl(q.solution)}</code></pre></div></div>`}
          ${d.auto ? gradeHtml(q, d.auto) : ""}${q.explanation ? expl(q.explanation) : ""}<a class="small" href="#/q/${E(id)}">Luyện lại câu này →</a></div>`;
      }).join("")}
      <div class="row"><button type="button" class="btn" data-redo="${idx}">Làm lại đề này</button><a class="btn ghost" href="#/exam">Thi đề khác</a><a class="btn ghost" href="#/dashboard">Về Dashboard</a></div>`;
  }

  // ---------- Lời giải bài của thầy ----------
  const SOL_GROUPS = [
    ["Kiểu dữ liệu cơ bản: list, tuple, set, dict, string", ["kieu_du_lieu", "dict_string"]], ["Quản lý biến", ["bien"]], ["Higher-order function", ["hof"]],
    ["OOP", ["oop"]], ["NumPy", ["numpy"]], ["Pandas", ["pandas"]], ["Đối tượng tuần tự, iterator, generator", ["tuan_tu"]]
  ];
  function solutionHtml(q) {
    const pre = (s, t) => `<div><div class="muted small">${t}</div><pre translate="no"><code>${s}</code></pre></div>`;
    const de = q.type === "trace" ? `<div class="split">${pre(hl(q.code), "Đề: đoạn code này in ra gì?")}${pre(E(q.expected), "Đáp án")}</div>`
      : q.type === "mcq" ? `${questionText(q.question)}<ul>${q.options.map((o, i) => `<li class="${i === q.answer ? "st-ok" : ""}">${"ABCD"[i] || i + 1}. ${E(o)}${i === q.answer ? " ✓" : ""}</li>`).join("")}</ul>`
      : `<div class="prompt" style="margin:10px 0">${promptHtml(q.prompt)}</div>${pre(hl(q.solution), "Lời giải")}`;
    return `${de}${q.explanation ? `<details class="fold"><summary>Giải thích từng bước</summary>${expl(q.explanation)}</details>` : ""}<a class="small" href="#/q/${E(q.id)}">Tự làm câu này →</a>`;
  }
  function pageSolutions() {
    const key = (q) => (/^Slide ôn tập/.test(q.source) ? "0 " : /^Slide/.test(q.source) ? "1 " : "2 ") + q.source; // slide ôn tập trước, rồi slide bài giảng, rồi file bài tập
    const groups = SOL_GROUPS.map(([name, topics]) => [name, QS.filter((q) => topics.includes(q.topic) && isTeacher(q)).sort((a, b) => key(a).localeCompare(key(b), "vi", { numeric: true }))]);
    app.innerHTML = `<h1>Lời giải bài của thầy</h1>
      <p class="muted">${groups.reduce((s, g) => s + g[1].length, 0)} bài lấy từ slide ôn tập, slide bài giảng và file bài tập của thầy, chia theo chủ đề. Bấm tên bài để xem đề và lời giải. Không gồm phần ngoài phạm vi thi: vẽ biểu đồ, PCA, scikit-learn, chương 7, chương 9.</p>
      <div class="row">${groups.map(([n, l], i) => `<button type="button" class="btn ghost small" data-go="${i}">${E(n.split(":")[0])} (${l.length})</button>`).join("")}</div>
      ${groups.map(([n, l], i) => `<section id="lg${i}"><div class="row"><h2>${E(n)}</h2><span class="spacer"></span><button type="button" class="btn ghost small" data-all="${i}">Mở tất cả</button></div>
        ${l.map((q) => `<details class="fold sol" data-id="${E(q.id)}"><summary>${E(q.title)} <span class="muted small">· ${E(q.source)} · ${TYPES[q.type]}</span></summary><div></div></details>`).join("")}</section>`).join("")}`;
    const fill = (d) => { const b = d.lastElementChild; if (!b.firstChild) b.innerHTML = solutionHtml(QBY[d.dataset.id]); }; // chỉ dựng khi mở, 138 bài cùng lúc thì nặng
    app.querySelectorAll(".sol").forEach((d) => { d.ontoggle = () => { if (d.open) fill(d); }; });
    app.querySelectorAll("[data-go]").forEach((b) => { b.onclick = () => document.getElementById("lg" + b.dataset.go).scrollIntoView(); });
    app.querySelectorAll("[data-all]").forEach((b) => {
      b.onclick = () => {
        const open = b.textContent === "Mở tất cả";
        document.querySelectorAll(`#lg${b.dataset.all} .sol`).forEach((d) => { if (open) fill(d); d.open = open; });
        b.textContent = open ? "Đóng tất cả" : "Mở tất cả";
      };
    });
  }

  // ---------- Đáp án 4 bài trong slide ôn tập của thầy (slide 13–16) ----------
  const KEO = [ // [ý, code, in ra]
    ["a) Tạo từ điển tên kẹo → số lượng", `L = ["doublemint,1.5,10", "mentos,0.7,20", "oreo,2.8,5", "chupachups,0.2,30"]
D = {}
for s in L:
    ls = s.split(',')        # ['doublemint', '1.5', '10']
    D[ls[0]] = int(ls[2])    # tên là key, số lượng đổi sang int
print(D)`, "{'doublemint': 10, 'mentos': 20, 'oreo': 5, 'chupachups': 30}"],
    ["b) In khóa có giá trị nhỏ nhất – cách 1: vòng lặp", `minn = 10000000
khoa = ""
for k, v in D.items():
    if v < minn:
        minn = v
        khoa = k
print(khoa)`, "oreo"],
    ["b) Cách 2: dùng min với key", `K = min(D.items(), key=lambda t: t[1])   # so theo value, ra ('oreo', 5)
print(K[0])`, "oreo"],
    ["c) Tổng tất cả các giá trị", `print(sum(D.values()))`, "65"]
  ];
  function pageReviewSlides() {
    const pre = (h, t) => `<div><div class="muted small">${t}</div><pre translate="no"><code>${h}</code></pre></div>`;
    app.innerHTML = `<h1>Đáp án slide ôn tập</h1><p class="muted">4 bài trong file ôn tập cuối kỳ của thầy (slide 13–16). Nên tự làm ra giấy trước rồi mới dò đáp án.</p>
      ${["tr_slide13", "tr_slide14", "tr_slide15"].map((id, i) => { const q = QBY[id]; return `<div class="card" style="margin-bottom:16px"><h2 style="margin-top:0">Câu ${i + 1}. Code tracing: ${E(q.title)}</h2>
        <div class="split">${pre(hl(q.code), "Đề")}${pre(E(q.expected), "Đáp án: in ra màn hình")}</div><details class="fold"><summary>Giải thích từng bước</summary>${expl(q.explanation)}</details></div>`; }).join("")}
      <div class="card"><h2 style="margin-top:0">Câu 4. Bài kẹo (slide 16)</h2>
        <div class="prompt" style="margin:10px 0">${promptHtml(`Cho list L, mỗi chuỗi có dạng "<tên loại kẹo>,<giá tiền>,<số lượng>". Tên các loại kẹo không trùng nhau.
L = ["doublemint,1.5,10", "mentos,0.7,20", "oreo,2.8,5", "chupachups,0.2,30"]
a) Tạo từ điển: khóa là tên loại kẹo (chuỗi), giá trị là số lượng hộp (số nguyên).
b) In ra khóa ứng với giá trị nhỏ nhất.
c) Tính tổng tất cả các giá trị trong từ điển của câu a.`)}</div>
        ${KEO.map(([t, c, o]) => `<h3>${E(t)}</h3>${pre(hl(c), "Lời giải")}${pre(E(o), "In ra")}`).join("")}
        <details class="fold"><summary>Giải thích từng bước (bản viết thành hàm)</summary>${expl(QBY.code_keo_abc.explanation)}</details></div>`;
  }

  // ---------- 4 dạng câu viết code (slide ôn tập 12), đề lấy từ bài của thầy ----------
  const FOUR = [ // [dạng, id các bài: bài đầu hiện sẵn, bấm nút để đổi]
    ["Higher-order function", ["code_ch2s_on_tap", "code_ch2s_temps", "code_ch2s_make_power", "code_ch2s_check_non_empty", "code_ch2s_accumulator", "code_ch2s_pipeline", "code_ch2s_apply_n"]],
    ["OOP", ["code_oop_phanso", "code_oop_shapes", "code_oop_complex", "code_oop_student", "code_ch5s_air_station"]],
    ["Ứng dụng các kiểu cơ bản list, tuple, set, dictionary, string", ["code_ch1_bao_cao_nhanh", "code_ch1_nhieu_tram", "code_keo_abc", "code_ch1_chi_so"]],
    ["Ứng dụng numpy, pandas trong xử lý dữ liệu cơ bản", ["code_ch8s_th1", "code_pd_fruit", "code_pd_animal", "code_ch6s_th1", "code_ch6s_mask_tk"]]
  ];
  function pageFour() {
    app.innerHTML = `<h1>4 dạng câu viết code</h1><p class="muted">Mỗi câu là một dạng thầy ghi trong slide ôn tập, đề lấy từ slide và file bài tập của thầy. Tự viết ra giấy trước rồi mở lời giải. Bấm "Bài khác cùng dạng" để đổi bài.</p>
      ${FOUR.map((f, i) => `<div class="card" id="four${i}" style="margin-bottom:16px"></div>`).join("")}`;
    FOUR.forEach(([name, ids], i) => {
      const el = document.getElementById("four" + i);
      const show = (k) => {
        const q = QBY[ids[k]];
        el.innerHTML = `<h2 style="margin-top:0">Câu ${i + 1}. ${E(name)}</h2>
          <div class="row"><b>${E(q.title)}</b><span class="muted small">Nguồn: ${E(q.source)} · khoảng ${q.timeMinutes} phút</span><span class="spacer"></span><button type="button" class="btn ghost small">Bài khác cùng dạng (${k + 1}/${ids.length})</button></div>
          <div class="prompt" style="margin:10px 0">${promptHtml(q.prompt)}</div>
          <details class="fold"><summary>Xem lời giải</summary><pre translate="no"><code>${hl(q.solution)}</code></pre>${expl(q.explanation)}</details>
          <a class="small" href="#/q/${E(q.id)}">Gõ bài làm và chấm →</a>`;
        el.querySelector("button").onclick = () => { show((k + 1) % ids.length); el.querySelector("button").focus(); };
      };
      show(0);
    });
  }

  // ---------- Bảng bẫy & tra cứu ----------
  function pageTraps() {
    app.innerHTML = `<h1>Bảng bẫy & tra cứu nhanh</h1>
      <input type="search" id="refSearch" name="q" placeholder="Tìm (vd: sort, axis, loc, __add__, deepcopy… gõ không dấu cũng được)" style="max-width:560px" autocomplete="off">
      <p class="muted small" id="refCount" aria-live="polite"></p>
      ${REF.map((r) => `<section class="ref-section card"><h2 style="margin-top:0">${E(r.title)}</h2>${r.html}</section>`).join("")}`;
    Highlight.apply(app);
    const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
    const inp = document.getElementById("refSearch");
    inp.oninput = () => {
      const term = fold(inp.value.trim());
      let hits = 0;
      app.querySelectorAll(".ref-section").forEach((sec) => {
        // mục con đi theo mục cha: tìm trúng một dòng của bẫy thì vẫn hiện cả "Vì sao sai" lẫn "Viết đúng"
        const items = [...sec.querySelectorAll("li, tbody tr, p")].filter((it) => !it.parentElement.closest("li"));
        let any = false;
        items.forEach((it) => {
          const m = !term || fold(it.textContent).includes(term);
          it.classList.toggle("hidden", !m);
          if (m) { any = true; hits++; }
        });
        sec.classList.toggle("hidden", !any);
      });
      document.getElementById("refCount").textContent = term ? hits + " kết quả" : "";
    };
    inp.focus();
  }

  // ---------- Cài đặt ----------
  function pageSettings() {
    const st = S();
    app.innerHTML = `<h1>Cài đặt & tiến trình</h1>
      <div class="card"><h2 style="margin-top:0">Giao diện</h2><button class="btn ghost" id="themeBtn2">${st.theme === "dark" ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}</button></div>
      <div class="card" style="margin-top:16px"><h2 style="margin-top:0">Tiến trình</h2>
        <p class="muted small">Lưu trong trình duyệt (localStorage, key <code>pyexam_progress_v1</code>). Cập nhật lần cuối: ${st.updatedAt ? fmtDate(st.updatedAt) : "chưa có"} ·
        ${Object.keys(st.answers).length} câu đã có dữ liệu · ${st.exams.length} lần thi.</p>
        <div class="row"><button class="btn" id="expBtn">⬇ Xuất JSON</button>
        <label class="btn ghost" for="impFile">⬆ Nhập JSON</label><input type="file" id="impFile" accept=".json,application/json" class="file-input">
        <button class="btn danger" id="resetBtn">Reset tiến trình</button></div><p id="msg" class="small" aria-live="polite"></p></div>
      <div class="card" style="margin-top:16px"><h2 style="margin-top:0">Hỏi AI (Groq)</h2>
        <p class="muted small">Bôi đen một đoạn bất kỳ trong bài rồi bấm "Giải thích đoạn này" để AI giải thích. Key lấy miễn phí ở <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com</a>, chỉ lưu trong trình duyệt này (không nằm trong file Xuất JSON) và chỉ gửi tới api.groq.com.</p>
        <div class="row"><input type="password" id="aiKey" placeholder="Dán key Groq (gsk_...)" autocomplete="off" spellcheck="false" aria-label="Key Groq" style="max-width:420px">
          <button class="btn" id="aiSave">Lưu và kiểm tra</button><button class="btn ghost" id="aiClear">Xoá key</button></div>
        <div class="row" style="margin-top:10px"><label for="aiModel" class="small">Model</label><select id="aiModel" style="max-width:420px"></select></div>
        <p id="aiMsg" class="small" aria-live="polite"></p></div>
      <p class="muted small" style="margin-top:16px">Ngân hàng: ${QS.length} câu (${Object.keys(TYPES).map((t) => QS.filter((q) => q.type === t).length + " " + TYPES[t].toLowerCase()).join(", ")}), trong đó ${QS.filter((q) => q.core).length} câu trọng tâm.</p>`;
    const msg = (t, ok, id) => { const m = document.getElementById(id || "msg"); m.textContent = t; m.className = "small " + (ok ? "st-ok" : "st-bad"); };
    const ai = Glossary.ai, aiKey = document.getElementById("aiKey"), aiModel = document.getElementById("aiModel");
    const fillModels = (ids, cur) => { aiModel.innerHTML = ids.map((id) => `<option${id === cur ? " selected" : ""}>${E(id)}</option>`).join(""); aiModel.disabled = !ids.length; };
    aiKey.value = ai.conf().key || "";
    fillModels(ai.conf().model ? [ai.conf().model] : [], ai.conf().model);
    document.getElementById("aiSave").onclick = () => {
      const key = aiKey.value.trim();
      if (!key) return msg("Dán key vào ô trước đã.", false, "aiMsg");
      msg("Đang kiểm tra key…", true, "aiMsg");
      ai.models(key).then((ids) => {
        const model = ai.pick(ids, ai.conf().model);
        ai.save({ key, model });
        fillModels(ids, model);
        msg("Key dùng được, đã lưu. Đang dùng model " + model + ".", true, "aiMsg");
      }, (e) => msg(e.message + " Chưa lưu key.", false, "aiMsg"));
    };
    aiModel.onchange = () => { ai.save({ key: ai.conf().key, model: aiModel.value }); msg("Đã đổi sang model " + aiModel.value + ".", true, "aiMsg"); };
    document.getElementById("aiClear").onclick = () => { ai.clear(); aiKey.value = ""; fillModels([], ""); msg("Đã xoá key khỏi trình duyệt này.", true, "aiMsg"); };
    document.getElementById("themeBtn2").onclick = toggleTheme;
    document.getElementById("expBtn").onclick = () => {
      Store.exportJSON().then(() => msg("Đã tải file tien_trinh_on_thi.json.", true), (e) => {
        const c = e && e.code;
        msg(c === "declined" ? "Đã hủy tải file." : c === "rate_limited" ? "Đang có hộp thoại lưu file, thử lại sau giây lát." : "Trang này không tải file được. Mở web trong trình duyệt trên máy tính rồi thử lại.", false);
      });
    };
    document.getElementById("impFile").onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      ask("Nhập file sẽ GHI ĐÈ toàn bộ tiến trình hiện tại. Tiếp tục?", "Ghi đè").then((y) => {
        if (!y) return;
        Store.importJSON(f).then(() => { applyTheme(); route(); msg("Đã khôi phục tiến trình từ file.", true); }).catch((err) => msg(err.message, false));
      }).finally(() => { e.target.value = ""; });
    };
    document.getElementById("resetBtn").onclick = () => ask("Xóa toàn bộ tiến trình (đợt đã học, bài làm, lịch sử thi)? Không hoàn tác được. Nên Xuất JSON trước.", "Xóa hết").then((y) => {
      if (y) { Store.reset(); route(); msg("Đã reset tiến trình.", true); }
    }).catch((err) => msg(err.message, false));
  }

  function toggleTheme() {
    S().theme = S().theme === "dark" ? "light" : "dark";
    Store.save();
    applyTheme();
    if ((location.hash || "").startsWith("#/settings")) route();
  }

  function pageNotFound() { app.innerHTML = `<h1>Không tìm thấy trang</h1><p><a href="#/dashboard">Về Dashboard</a></p>`; }

  // ---------- Router ----------
  function route() {
    cleanups.forEach((f) => f());
    cleanups = [];
    onSubmit = null;
    const [page, arg, sub] = (location.hash || "#/dashboard").replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    const p = page || "dashboard";
    renderNav(p, arg);
    if (p === "dashboard") pageDashboard();
    else if (p === "on4ngay") pageCrash(+arg);
    else if (p === "day") pageDay(+arg, sub);
    else if (p === "q") pageQuestion(arg);
    else if (p === "exam") pageExam(arg, sub);
    else if (p === "loigiai") pageSolutions();
    else if (p === "slideontap") pageReviewSlides();
    else if (p === "bondang") pageFour();
    else if (p === "traps") pageTraps();
    else if (p === "settings") pageSettings();
    else pageNotFound();
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !e.repeat && onSubmit && !document.getElementById("dlg").open) {
      e.preventDefault();
      onSubmit();
    }
  });
  document.getElementById("themeBtn").onclick = toggleTheme;
  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-src]");
    if (b) { srcFilter = b.dataset.src; route(); }
    const r = e.target.closest("[data-redo]");
    if (r) redoExam(S().exams[+r.dataset.redo]);
  });
  window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
  window.addEventListener("pagehide", () => { cleanups.forEach((f) => f()); cleanups = []; });
  // Bấm Back về trang được trình duyệt giữ nguyên (bfcache): đồng hồ đã dừng, dữ liệu có thể cũ → tải lại
  window.addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });
  applyTheme();
  route();
})();
