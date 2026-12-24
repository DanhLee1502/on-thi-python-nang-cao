// Router theo hash và các trang: dashboard, đợt học, câu hỏi, thi thử, bảng bẫy, cài đặt.
(function () {
  "use strict";
  const QS = window.QUESTIONS || [];
  const LESSONS = window.LESSONS || [];
  const REF = window.REFERENCE || [];
  const CRASH = window.CRASH || [];                 // 4 buổi ôn gấp (data/src/cap_toc.md)
  const MUST = CRASH.flatMap((c) => c.ids);         // câu cần làm để nhắm 8 điểm
  const QBY = {};
  QS.forEach((q) => { QBY[q.id] = q; });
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
    return `<table class="hist"><tr><th>Ngày</th><th>Điểm</th><th>Thời gian làm</th><th></th></tr>${exams.map((x) =>
      `<tr><td>${fmtDate(x.at)}</td><td><b>${E(x.score)}</b>/10</td><td>${fmtTime(x.durationSec)}</td><td><a href="#/exam/h/${all.indexOf(x)}">Xem lại</a></td></tr>`).join("")}</table>`;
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
      <div class="theory" style="margin-top:16px">${c.html}</div>
      <h2 id="bt">Bài tập buổi ${c.n}: làm theo thứ tự, viết ra giấy trước</h2>
      <ul class="qlist">${c.ids.map((id) => qItem(id)).join("")}</ul>
      ${c.n === CRASH.length ? `<div class="card row" style="margin-top:16px"><a class="btn" href="#/exam">Thi thử 90 phút</a><a class="btn ghost" href="#/traps">Bảng bẫy</a><a class="btn ghost" href="#/day/14/bt">Làm lại câu sai</a></div>`
        : `<p style="margin-top:16px"><a class="btn" href="#/on4ngay/${c.n + 1}">Buổi ${c.n + 1} →</a></p>`}`;
    Highlight.apply(app);
    document.getElementById("toBt").onclick = (e) => { e.preventDefault(); document.getElementById("bt").scrollIntoView(); };
  }

  // ---------- Đợt học ----------
  // Đọc nhanh: gói phần giải thích dài vào <details>. Chỉ xét con trực tiếp của .theory để không đụng details.spoiler.
  function foldTheory(root) {
    const text = (el) => el.textContent.trim();
    // Các nhãn này nằm sau "Nếu đổi thì sao?" nhưng mở đầu bảng tra cứu, ví dụ mới hay quy tắc cần nhớ, không phải biến thể → để hiện
    const stop = (el) => el.matches("h3, h4, details") || /^(⚠|Ý chính|Bảng |Ví dụ thứ |Đã có sẵn một list|Một bẫy hay gặp|Một hệ quả hay bị hỏi|Ghi nhớ chung|Pipeline thật sự)/.test(text(el));
    for (let el = root.firstElementChild; el; el = el.nextElementSibling) {
      const t = text(el);
      let head = el, last = el;
      if (el.matches("blockquote") && t.startsWith("💡 Giải thích")) head = el.firstElementChild;
      else if (el.matches("p") && /^Theo dõi /.test(t) && el.nextElementSibling?.matches("table, ul, ol")) last = el.nextElementSibling;
      else if (el.matches("p, h4") && /^Nếu đổi .*thì sao\?/.test(t)) while (last.nextElementSibling && !stop(last.nextElementSibling)) last = last.nextElementSibling;
      else continue;
      // Dời chính nhãn lên summary (không chép) để chữ không bị lặp; câu dẫn sau nhãn ở lại trong phần thân
      const label = head.matches("p") && head.querySelector("strong");
      if (label && text(label) !== text(head)) head = label;
      const d = document.createElement("details"), s = document.createElement("summary"), r = document.createRange();
      r.setStartBefore(el);
      r.setEndAfter(last);
      d.className = "fold";
      r.surroundContents(d);
      s.append(head);
      d.prepend(s);
      el = d;
    }
  }

  function pageDay(d, tab) {
    const l = lesson(d);
    if (!l) return pageNotFound();
    const ds = dayState(d), p = dayProgress(d), ids = dayQs(d);
    tab = tab === "bt" ? "bt" : "lt";
    let body;
    if (tab === "lt") {
      // Đợt 13, 14 không có phần nào để gói
      body = `${d < 13 ? `<div class="row" style="margin-bottom:10px"><button type="button" class="btn small ${S().quick ? "" : "ghost"}" id="quickBtn" aria-pressed="${!!S().quick}">Đọc nhanh</button></div>` : ""}
        <div class="theory">${l.theoryHtml}</div>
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
    const theory = app.querySelector(".theory");
    if (theory && S().quick) foldTheory(theory);
    const on = (id, f) => { const el = document.getElementById(id); if (el) el.onclick = f; };
    on("quickBtn", (e) => {
      // Gói/mở không thêm bớt các khối này nên thứ tự giữ nguyên: neo theo khối đang ở mép trên màn hình
      const blocks = () => [...theory.querySelectorAll("h3, h4, p, pre, li, tr")];
      const box = (el) => (el.closest("details:not([open])") || el).getBoundingClientRect(); // khối đang gập thì lấy khung của <details>
      const old = blocks(), i = old.findIndex((el) => box(el).bottom > 0), y = i < 0 ? 0 : box(old[i]).top;
      const opened = [...theory.querySelectorAll("details.spoiler")].map((d) => d.open);
      const q = S().quick = !S().quick;
      Store.save();
      e.currentTarget.classList.toggle("ghost", !q);
      e.currentTarget.setAttribute("aria-pressed", q);
      theory.innerHTML = l.theoryHtml;
      Highlight.apply(theory);
      if (q) foldTheory(theory);
      theory.querySelectorAll("details.spoiler").forEach((d, k) => { d.open = opened[k]; });
      if (i >= 0) window.scrollBy(0, box(blocks()[i]).top - y);
    });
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
    const rows = res.lines.map((ln, i) => `<div class="line ${ln.ok ? "ok" : "bad"}"><div>${i + 1}</div><div>${ln.got == null ? '<span class="muted">(thiếu dòng)</span>' : E(ln.got)}</div><div>${ln.exp == null ? '<span class="muted">(thừa dòng)</span>' : E(ln.exp)}</div></div>`).join("");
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

  function rubricHtml(q, checked, name) {
    return `<div class="rubric">${q.rubric.map((r, i) => `<label><input type="checkbox" data-r="${i}" name="${name}" ${checked.includes(i) ? "checked" : ""}><span>${promptHtml(r)}</span></label>`).join("")}</div>`;
  }
  const readRubric = (root) => [...root.querySelectorAll(".rubric input")].filter((x) => x.checked).map((x) => +x.dataset.r);

  function renderCode(box, q, a) {
    a = a || {};
    let spent = a.timeSpentSec || 0, revealed = false, saveT = null;
    box.innerHTML = `
      <div class="prompt">${promptHtml(q.prompt)}</div>
      <div class="row" style="margin:12px 0"><span class="timer" id="timer"></span><span class="muted small">Gợi ý: ${q.timeMinutes} phút khi viết tay</span>
        <span class="spacer"></span><span class="muted small" id="saved"></span>
        <button class="btn ghost" id="runBtn" ${!navigator.onLine || PyRunner.failed ? "hidden" : ""}>▶ Chạy thử</button>
        <button class="btn" id="revealBtn">Xem lời giải (Ctrl+Enter)</button></div>
      <div id="codeArea"><div id="edCell"></div><div id="solCell" class="hidden"><div class="muted small">Lời giải mẫu</div><pre translate="no"><code>${hl(q.solution)}</code></pre></div></div>
      <div id="solExpl" class="hidden">${q.explanation ? expl(q.explanation) : ""}</div>
      <div id="runOut"></div>
      <div id="grade" class="card hidden" style="margin-top:14px"><h2 style="margin-top:0">Tự chấm theo rubric</h2>
        ${rubricHtml(q, a.rubricChecked || [], "rb")}
        <div class="row" style="margin-top:8px"><button class="btn" id="gradeBtn">Chấm điểm</button><span id="gradeRes" aria-live="polite"></span></div></div>`;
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
      revealed = true;
      document.getElementById("codeArea").className = "split";
      document.getElementById("solCell").classList.remove("hidden");
      document.getElementById("solExpl").classList.remove("hidden");
      document.getElementById("grade").classList.remove("hidden");
      document.getElementById("revealBtn").classList.add("hidden");
      persist();
    };
    const grade = () => {
      const checked = readRubric(box), score = Math.round((checked.length / q.rubric.length) * 100) / 100;
      const cur = S().answers[q.id] || {};
      recordAnswer(q.id, { code: ed.value, timeSpentSec: spent, rubricChecked: checked, score, passed: score >= 0.8, attempts: (cur.attempts || 0) + 1 });
      document.getElementById("gradeRes").innerHTML = `<b class="${score >= 0.8 ? "st-ok" : "st-bad"}">${checked.length}/${q.rubric.length} mục = ${Math.round(score * 100)}% → ${score >= 0.8 ? "Đạt" : "Chưa đạt (cần ≥ 80%)"}</b>`;
      renderNav("q", q.id);
    };
    document.getElementById("revealBtn").onclick = reveal;
    document.getElementById("gradeBtn").onclick = grade;
    onSubmit = () => (revealed ? grade() : reveal());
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
    const pool = (f) => QS.filter((q) => q.core && f(q)).map((q) => q.id); // chỉ rút trong bộ Trọng tâm
    const used = new Set();
    let hardUsed = false;
    // Rút từng câu: tối đa 1 câu khó/đề; câu code (và NumPy/Pandas) ưu tiên bài của thầy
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
      take(pool((q) => q.type === "trace" && !isNP(q)), 2),
      take(pool((q) => q.type === "code" && q.topic === "hof"), 1, true),
      take(pool((q) => q.type === "code" && q.topic === "oop"), 1, true),
      take(pool((q) => q.type === "code" && q.topic === "dict_string"), 1), // chỉ 1 bài của thầy (kẹo) nên không ưu tiên, kẻo đề nào cũng trùng
      take(pool((q) => (q.type === "code" || q.type === "trace") && isNP(q)), 1, true)
    );
  }
  const maxPts = (i) => (i < 2 ? 2 : 1.5); // theo vị trí trong đề: ô NumPy/Pandas có thể là câu tracing nhưng vẫn 1,5 điểm
  const round2 = (x) => Math.round(x * 100) / 100;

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
        <li>6 câu rút ngẫu nhiên: <b>2 câu tracing</b> (2 điểm/câu), <b>1 HOF, 1 OOP, 1 dict/string, 1 NumPy/Pandas</b> (1,5 điểm/câu) → thang 10. Chỉ rút trong bộ <b>Trọng tâm</b>; câu code ưu tiên bài của thầy, mỗi đề tối đa 1 câu khó.</li>
        <li>Đồng hồ đếm ngược 90:00, hết giờ tự nộp. Trong lúc thi <b>không xem được lời giải</b>.</li>
        <li>Nộp bài: tracing chấm tự động (điểm theo số dòng đúng); câu viết code tự chấm theo rubric.</li>
        <li>Nên làm như thi thật: viết ra giấy trước rồi gõ lại, không chạy thử.</li></ul>
        <button class="btn" id="startBtn">Bắt đầu thi</button></div>
      <h2>Lịch sử thi</h2>${historyTable(S().exams.slice().reverse())}`;
    document.getElementById("startBtn").onclick = () => {
      const ids = pickExam();
      if (ids.length < 6) alert("Ngân hàng câu hỏi chưa đủ để rút đề 6 câu; đề này chỉ có " + ids.length + " câu.");
      S().currentExam = { phase: "running", startedAt: Date.now(), ids, answers: {}, rubric: {} };
      Store.save();
      route();
    };
  }

  function examRunning(ex) {
    const left = () => EXAM_SEC - (Date.now() - ex.startedAt) / 1000;
    if (left() <= 0) return submitExam(ex);
    let saveT = null;
    const queueSave = () => { clearTimeout(saveT); saveT = setTimeout(Store.save, 500); };
    app.innerHTML = `<div class="exam-bar row"><h1 style="margin:0">Đang thi thử</h1><span class="spacer"></span><span class="timer" id="examTimer"></span><button class="btn" id="submitExam">Nộp bài</button></div>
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
    const r = Grader.gradeTrace(q.expected, ans || "", q.set_lines);
    const n = r.lines.length, ok = r.lines.filter((l) => l.ok).length;
    return { r, pts: r.correct ? max : round2(Math.round((n ? (max * ok) / n : 0) * 4) / 4) };
  }

  function examGrading(ex) {
    app.innerHTML = `<h1>Chấm bài thi thử</h1><p class="muted">Câu tracing đã chấm tự động. Với câu viết code, so bài làm với lời giải mẫu rồi tick các mục rubric bạn làm đúng.</p>
      ${ex.ids.map((id, i) => `<div class="exam-q" id="eg${i}"></div>`).join("")}
      <div class="card row"><b>Tổng điểm: <span id="total"></span>/10</b><span class="spacer"></span><button class="btn" id="finish">Hoàn tất & lưu điểm</button></div>`;
    const pts = {};
    const total = () => { document.getElementById("total").textContent = round2(Object.values(pts).reduce((s, x) => s + x, 0)); };
    ex.ids.forEach((id, i) => {
      const q = QBY[id], el = document.getElementById("eg" + i), ans = ex.answers[id] || "";
      if (q.type === "trace") {
        const t = traceScore(q, ans, maxPts(i));
        pts[id] = t.pts;
        el.innerHTML = `<div class="row"><b>Câu ${i + 1} – ${E(q.title)}</b><span class="spacer"></span><b>${t.pts}/${maxPts(i)}</b></div>
          <div class="split"><pre translate="no"><code>${hl(q.code)}</code></pre><div>${traceResultHtml(q, t.r)}</div></div>${expl(q.explanation)}`;
      } else {
        const checked = ex.rubric[id] || [];
        el.innerHTML = `<div class="row"><b>Câu ${i + 1} – ${E(q.title)}</b><span class="spacer"></span><b id="p${i}"></b></div>
          <div class="prompt" style="margin:10px 0">${promptHtml(q.prompt)}</div>
          <div class="split"><div><div class="muted small">Bài làm của bạn</div><pre translate="no"><code>${ans.trim() ? hl(ans) : "(bỏ trống)"}</code></pre></div>
          <div><div class="muted small">Lời giải mẫu</div><pre translate="no"><code>${hl(q.solution)}</code></pre></div></div>${q.explanation ? expl(q.explanation) : ""}${rubricHtml(q, checked, "eg" + i)}`;
        const upd = () => {
          const c = readRubric(el);
          ex.rubric[id] = c;
          pts[id] = round2((1.5 * c.length) / q.rubric.length);
          document.getElementById("p" + i).textContent = pts[id] + "/1.5";
          total();
        };
        el.querySelectorAll(".rubric input").forEach((x) => { x.onchange = () => { upd(); Store.save(); }; });
        upd();
      }
    });
    total();
    const finish = () => {
      const score = round2(Object.values(pts).reduce((s, x) => s + x, 0));
      const detail = {};
      ex.ids.forEach((id, i) => { detail[id] = { answer: ex.answers[id] || "", score: pts[id], max: maxPts(i), rubricChecked: ex.rubric[id] }; });
      S().exams.push({ at: new Date().toISOString(), score, durationSec: ex.durationSec, questionIds: ex.ids, detail });
      S().currentExam = null;
      Store.save();
      location.hash = "#/exam/h/" + (S().exams.length - 1);
    };
    // Không gán onSubmit: Ctrl+Enter thừa sau khi nộp sẽ lưu luôn điểm khi chưa tick rubric
    document.getElementById("finish").onclick = finish;
  }

  function examReview(x, idx) {
    if (!x) return pageNotFound();
    app.innerHTML = `<div class="small"><a href="#/exam">← Thi thử</a></div><h1>Kết quả thi thử: ${E(x.score)}/10</h1>
      <p class="muted">${fmtDate(x.at)} · làm trong ${fmtTime(x.durationSec)}</p>
      ${x.questionIds.map((id, i) => {
        const q = QBY[id], d = (x.detail || {})[id] || {};
        if (!q) return "";
        return `<div class="exam-q"><div class="row"><b>Câu ${i + 1} – ${E(q.title)}</b><span class="tag">${TYPES[q.type]}</span><span class="spacer"></span><b>${E(d.score)}/${E(d.max)}</b></div>
          <div class="split"><div><div class="muted small">Bài làm</div><pre translate="no"><code>${d.answer ? hl(d.answer) : "(bỏ trống)"}</code></pre></div>
          <div><div class="muted small">${q.type === "trace" ? "Đáp án" : "Lời giải mẫu"}</div><pre translate="no"><code>${q.type === "trace" ? E(q.expected) : hl(q.solution)}</code></pre></div></div>
          ${q.explanation ? expl(q.explanation) : ""}<a class="small" href="#/q/${E(id)}">Luyện lại câu này →</a></div>`;
      }).join("")}
      <div class="row"><a class="btn" href="#/exam">Thi lần nữa</a><a class="btn ghost" href="#/dashboard">Về Dashboard</a></div>`;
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
  });
  window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
  window.addEventListener("pagehide", () => { cleanups.forEach((f) => f()); cleanups = []; });
  // Bấm Back về trang được trình duyệt giữ nguyên (bfcache): đồng hồ đã dừng, dữ liệu có thể cũ → tải lại
  window.addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });
  applyTheme();
  route();
})();
