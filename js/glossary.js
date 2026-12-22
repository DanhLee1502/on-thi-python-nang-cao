// Từ điển popup: bấm vào từ/code được đánh dấu để xem giải thích soạn sẵn (data/glossary.js);
// bôi đen một đoạn rồi bấm "Giải thích đoạn này" để hỏi AI qua Groq bằng key của người dùng (lưu ở localStorage riêng).
// Phần thuần (matcher, aiHtml, pick) test bằng: node tools/test_glossary.js
window.Glossary = (function () {
  "use strict";
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // ---------- Khớp chuỗi (quy tắc: tools/check_gl.py + DINH_DANG) ----------
  const W = "[\\p{L}\\p{N}\\p{M}_]"; // chữ (cả tiếng Việt), số, _
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  // kind "code": đúng từng ký tự; "text": không phân biệt hoa thường, nguyên từ. Trả về hàm s → [{i, j, id}].
  // Gộp mọi chuỗi thành một regex xếp dài trước: ở mỗi vị trí, nhánh dài nhất khớp được sẽ thắng.
  function matcher(entries, kind) {
    const map = new Map();
    entries.forEach((e) => (e[kind] || []).forEach((t) => map.set(kind === "code" ? t : t.toLowerCase(), e.id)));
    if (!map.size) return () => [];
    const alts = [...map.keys()].sort((a, b) => b.length - a.length).map((t) => {
      let p = reEsc(t);
      if (kind === "text") return `(?<!${W})${p.replace(/ /g, "\\s+")}(?!${W})`;
      if (/^[\p{L}\p{N}_]/u.test(t)) p = "(?<![\\p{L}\\p{N}\\p{M}_.])" + p; // sum: không khớp a.sum, total_sum
      if (/[\p{L}\p{N}_]$/u.test(t)) p += `(?!${W})`;                      // .sort: không khớp .sorted
      return p;
    });
    const re = new RegExp(alts.join("|"), kind === "code" ? "gu" : "giu");
    return (s) => [...s.matchAll(re)]
      .map((m) => ({ i: m.index, j: m.index + m[0].length, id: map.get(kind === "code" ? m[0] : m[0].toLowerCase().replace(/\s+/g, " ")) }))
      .filter((h) => h.id != null);
  }

  // ---------- Câu trả lời AI → HTML: escape TRƯỚC, rồi mới đổi ```khối```, `code`, **đậm**, gạch đầu dòng ----------
  function lines(t) {
    const keep = [];
    t = esc(t).replace(/`([^`\n]+)`/g, (m, c) => "\u0001" + (keep.push("<code>" + c + "</code>") - 1) + "\u0002")
      .replace(/^#{1,6}\s+(.*)$/gm, "**$1**").replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>")
      .replace(/(?<![*\w])\*([^*\s][^*\n]*?)\*(?![*\w])/g, "<i>$1</i>"); // *nghiêng*; không đụng "2 * 3" hay "*args và **kwargs"
    let out = "", list = false, para = [];
    const flush = () => { if (para.length) out += "<p>" + para.join("<br>") + "</p>"; para = []; };
    for (const ln of t.split("\n")) {
      const b = /^\s*[-*•]\s+(.*)$/.exec(ln);
      if (b) { flush(); if (!list) { out += "<ul>"; list = true; } out += "<li>" + b[1] + "</li>"; continue; }
      if (list) { out += "</ul>"; list = false; }
      if (ln.trim()) para.push(ln.trim()); else flush();
    }
    flush();
    if (list) out += "</ul>";
    return out.replace(/\u0001(\d+)\u0002/g, (m, i) => keep[i]);
  }
  function aiHtml(s) {
    s = String(s).replace(/```(?=\S)([^`\n]*\S)```/g, "`$1`"); // ```x``` gọn trong một dòng: coi như `x`
    const parts = s.split(/```([\w+-]*)[^\n]*\n([\s\S]*?)(?:```|$)/); // [chữ, ngôn ngữ, code, chữ, ...]
    let out = "";
    for (let k = 0; k < parts.length; k += 3) {
      out += lines(parts[k]);
      if (k + 2 < parts.length) out += `<pre><code${/^(text|output)$/i.test(parts[k + 1]) ? ' class="language-text"' : ""}>${esc(parts[k + 2].replace(/\n$/, ""))}</code></pre>`;
    }
    return out;
  }

  // ---------- Groq ----------
  const AI_KEY = "pyexam_ai_v1"; // tách khỏi pyexam_progress_v1: Xuất JSON không mang key, Reset không xoá key
  const conf = () => { try { return JSON.parse(localStorage.getItem(AI_KEY)) || {}; } catch (e) { return {}; } };
  const save = (c) => localStorage.setItem(AI_KEY, JSON.stringify(c));
  const clear = () => localStorage.removeItem(AI_KEY);
  // Tên model của Groq đổi theo thời gian: ưu tiên model văn bản lớn, không ghi cứng một tên
  function pick(ids, cur) {
    if (ids.includes(cur)) return cur;
    return ["openai/gpt-oss-120b", "llama-3.3-70b-versatile"].find((x) => ids.includes(x)) || ids.find((x) => /70b|120b/.test(x)) || ids[0];
  }
  function httpMsg(st, j) {
    const detail = j && j.error && j.error.message ? ` (Groq: ${j.error.message})` : "";
    if (st === 401) return "Key Groq sai hoặc đã bị thu hồi.";
    if (st === 429) return "Đã hết hạn mức miễn phí của Groq trong lúc này. Đợi khoảng một phút rồi thử lại.";
    if (st === 404 || st === 400) return 'Model đang chọn có thể đã ngừng, hoặc Groq từ chối yêu cầu. Vào Cài đặt bấm "Lưu và kiểm tra" để chọn lại model.' + detail;
    return `Groq đang lỗi (mã ${st}). Thử lại sau.` + detail;
  }
  function groq(path, key, body) {
    const signal = AbortSignal.timeout ? AbortSignal.timeout(30000) : undefined;
    return fetch("https://api.groq.com/openai/v1/" + path, {
      method: body ? "POST" : "GET", signal, body: body && JSON.stringify(body),
      headers: body ? { Authorization: "Bearer " + key, "Content-Type": "application/json" } : { Authorization: "Bearer " + key },
    }).then(
      (r) => (r.ok ? r.json() : r.json().catch(() => ({})).then((j) => { throw new Error(httpMsg(r.status, j)); })),
      (e) => { throw new Error(e && e.name === "TimeoutError" ? "Groq không trả lời sau 30 giây. Thử lại sau." : "Không kết nối được tới Groq. Kiểm tra mạng rồi thử lại."); });
  }
  const models = (key) => groq("models", key).then((j) => {
    const ids = (j.data || []).filter((m) => m.active !== false).map((m) => m.id).filter((id) => !/whisper|tts|guard|embed/i.test(id)).sort();
    if (!ids.length) throw new Error("Groq không trả về model văn bản nào.");
    return ids;
  });
  const SYS = `Bạn là gia sư môn Lập trình Python nâng cao, kèm một sinh viên học lực trung bình sắp thi viết tay trên giấy (không có máy).
Sinh viên bôi đen một đoạn trên trang ôn thi và hỏi đoạn đó nghĩa là gì. Chỉ giải thích đúng đoạn được hỏi; văn bản xung quanh chỉ để biết đang nói về ví dụ nào. Theo thứ tự:
1. Nó là gì.
2. Quy tắc Python áp dụng ở đây và vì sao Python làm vậy.
3. Áp quy tắc vào đúng các giá trị trong đoạn đó, từng bước.
4. Một biến thể ngắn "nếu đổi ... thì sao".
Nói rõ phần nào là tên tự đặt (đổi tên khác vẫn chạy) và phần nào là cú pháp hay tên bắt buộc của Python.
Viết tiếng Việt đời thường, ngắn gọn, dưới khoảng 200 từ; code đặt trong dấu backtick. Không chắc thì nói là không chắc. Không bịa output: chỉ nêu kết quả in ra khi chắc chắn.`;
  function ask(snippet, ctx, note) {
    const c = conf();
    const user = (note ? note + "\n\n" : "") + `Đoạn mình hỏi:\n"""\n${snippet}\n"""\n\nVăn bản xung quanh trên trang (đoạn hỏi nằm giữa [[ và ]]):\n"""\n${ctx}\n"""`;
    const body = { model: c.model, messages: [{ role: "system", content: SYS }, { role: "user", content: user }], temperature: 0.2, max_tokens: 900 };
    if (/gpt-oss/.test(c.model)) body.reasoning_effort = "low"; // model suy luận: để phần nghĩ không ăn hết 900 token
    return groq("chat/completions", c.key, body).then((j) => {
      const ch = j.choices && j.choices[0], t = ch && ch.message && ch.message.content;
      if (!t || !t.trim()) throw new Error(ch && ch.finish_reason === "length" ? "AI dùng hết giới hạn độ dài mà chưa trả lời. Thử bôi đen đoạn ngắn hơn hoặc đổi model trong Cài đặt." : "AI không trả về nội dung. Thử lại.");
      return t;
    });
  }

  const api = { matcher, aiHtml, ai: { conf, save, clear, pick, models } };
  if (typeof document === "undefined") return api; // chạy trong node để test

  // ---------- Đánh dấu trong trang ----------
  const GL = window.GLOSSARY || [];
  const app = document.getElementById("app");
  const findCode = matcher(GL, "code"), findText = matcher(GL, "text");
  const SEL = ".theory, .explain, .prompt, .ref-section, .exam-q, pre code";
  const SKIP = "textarea, input, select, button, a, label, summary, .gl, code.language-text"; // language-text: khối kết quả chạy, không phải code
  const inExam = () => { const ex = Store.state.currentExam; return !!ex && ex.phase === "running" && /^#\/exam\/?$/.test(location.hash); };

  function textNodes(root, prose) {
    const out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      const p = n.parentElement;
      if (/\S/.test(n.data) && !p.closest(SKIP) && !(prose && p.closest("code"))) out.push(n);
    }
    return out;
  }
  // Khớp trên chuỗi nối của cả nhóm text node (code bị tô màu tách thành nhiều node: "a." + "sum"), rồi bọc từng mảnh
  function wrap(nodes, find, skipId) {
    const hits = find(nodes.map((n) => n.data).join("")).filter((h) => h.id !== skipId);
    let off = 0;
    nodes.forEach((n) => {
      const a = off, d = n.data;
      off += d.length;
      const hs = hits.filter((h) => h.j > a && h.i < off);
      if (!hs.length) return;
      const f = document.createDocumentFragment();
      let last = 0;
      hs.forEach((h) => {
        const i = Math.max(h.i - a, last), j = Math.min(h.j - a, d.length), s = document.createElement("span");
        s.dataset.g = h.id; s.setAttribute("role", "button"); s.tabIndex = 0;
        s.textContent = d.slice(i, j);
        s.className = /[\p{L}\p{N}_]/u.test(s.textContent) ? "gl" : "gl gl-op"; // ký hiệu (=, +, *...): bấm được nhưng không gạch chân
        f.append(d.slice(last, i), s);
        last = j;
      });
      f.append(d.slice(last));
      n.replaceWith(f);
    });
  }
  function mark(root, skipId) {
    (root.matches("code") ? [root] : root.querySelectorAll("code")).forEach((c) => {
      if (c.dataset.gl || c.closest(SKIP)) return;
      c.dataset.gl = "1";
      wrap(textNodes(c), findCode, skipId);
    });
    textNodes(root, true).forEach((n) => wrap([n], findText, skipId));
  }
  function markAll() {
    if (inExam() || !GL.length) return;
    const roots = [...app.querySelectorAll(SEL)];
    roots.filter((r) => !roots.some((o) => o !== r && o.contains(r))).forEach((r) => mark(r));
  }
  // Chỉ chạy khi có phần tử mới (đổi trang, hiện lời giải); bỏ qua đồng hồ/số dòng editor chỉ đổi chữ.
  // Ngắt observer trong lúc tự sửa DOM để không tự kích hoạt lại.
  const obs = new MutationObserver((ms) => {
    if (!ms.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1))) return;
    obs.disconnect();
    markAll();
    obs.observe(app, { childList: true, subtree: true });
  });
  obs.observe(app, { childList: true, subtree: true });

  // ---------- Popup ----------
  const pop = document.createElement("div");
  pop.className = "gl-pop"; pop.hidden = true; pop.tabIndex = -1; pop.setAttribute("role", "dialog");
  pop.innerHTML = '<div class="gl-head"><b></b><button type="button" class="gl-x" aria-label="Đóng">×</button></div><div class="gl-body" aria-live="polite"></div><div class="gl-foot"></div>';
  const [titleEl, xBtn] = pop.firstChild.children, bodyEl = pop.children[1], footEl = pop.children[2];
  const askBtn = document.createElement("button");
  askBtn.type = "button"; askBtn.className = "btn small gl-ask"; askBtn.hidden = true; askBtn.textContent = "Giải thích đoạn này";
  document.body.append(pop, askBtn);

  let opener = null, anchor = null, cur = null, sel = null, seq = 0, pendingMuc = null;
  const zoom = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1; // css: html { zoom: 1.1 }
  const anchorOf = (r) => { const z = zoom(); return { x: (r.left + scrollX) / z, top: (r.top + scrollY) / z, bottom: (r.bottom + scrollY) / z }; };
  function place() {
    const z = zoom(), vw = innerWidth / z, vh = innerHeight / z, sx = scrollX / z, sy = scrollY / z;
    pop.style.width = Math.min(460, vw - 16) + "px";
    pop.style.maxHeight = Math.round(vh * 0.7) + "px";
    pop.hidden = false;
    const w = pop.offsetWidth, h = pop.offsetHeight;
    const below = anchor.bottom + 6, above = anchor.top - h - 6;
    let top = below + h <= sy + vh - 8 || anchor.top - sy < sy + vh - anchor.bottom ? below : above;
    top = Math.max(sy + 8, Math.min(top, sy + vh - h - 8));
    pop.style.left = Math.max(sx + 8, Math.min(anchor.x, sx + vw - w - 8)) + "px";
    pop.style.top = top + "px";
  }
  function show(label, a) { // a: điểm neo mới (toạ độ trang); không có thì giữ chỗ cũ
    pop.setAttribute("aria-label", label);
    if (a) anchor = a;
    bodyEl.scrollTop = 0;
    place();
    pop.focus({ preventScroll: true });
  }
  function close(back) {
    if (pop.hidden) return;
    pop.hidden = true;
    seq++; // câu trả lời AI về muộn sẽ bị bỏ
    if (back && opener && opener.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  }

  // Văn bản quanh một vùng (khoảng 1500 ký tự mỗi phía) trong khối nội dung gần nhất, để AI biết đang nói ví dụ nào
  function around(r) {
    const n = r.startContainer, el = n.nodeType === 1 ? n : n.parentElement;
    // .prompt: chỉ gửi đề bài, vì Range lấy cả lời giải mẫu đang ẩn trong trang
    const block = el.closest(".theory, .prompt, .exam-q, .ref-section, .gl-body") || app;
    const a = document.createRange(), b = document.createRange();
    a.selectNodeContents(block); a.setEnd(r.startContainer, r.startOffset);
    b.selectNodeContents(block); b.setStart(r.endContainer, r.endOffset);
    const sq = (s) => s.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n");
    return sq(a.toString()).slice(-1500) + "[[" + r.toString() + "]]" + sq(b.toString()).slice(0, 1500);
  }

  function openEntry(trigger) {
    const e = GL[+trigger.dataset.g];
    if (!e) return;
    const fresh = !pop.contains(trigger); // bấm từ trong popup: thay nội dung, giữ vị trí và chỗ trả focus
    if (fresh) opener = trigger;
    const r = document.createRange();
    r.selectNodeContents(trigger);
    cur = { term: trigger.textContent, ctx: around(r), title: e.title.replace(/<[^>]+>/g, "") };
    seq++;
    titleEl.innerHTML = e.title;
    bodyEl.innerHTML = e.html;
    Highlight.apply(bodyEl);
    mark(bodyEl, e.id);
    footEl.innerHTML = (e.day ? `<a href="#/day/${e.day}" data-muc="${esc(e.muc)}">Xem lý thuyết mục ${esc(e.muc)} (Đợt ${e.day})</a>` : "") +
      (inExam() ? "" : '<button type="button" class="btn ghost small" data-ai>Hỏi AI thêm về chỗ này</button>');
    show("Giải thích: " + trigger.textContent, fresh && anchorOf(trigger.getBoundingClientRect()));
  }

  function openAI(snippet, ctx, note, a) {
    const my = ++seq, c = conf();
    titleEl.textContent = "Hỏi AI: " + (snippet.length > 60 ? snippet.slice(0, 57) + "…" : snippet).replace(/\s+/g, " ");
    footEl.innerHTML = "";
    if (!c.key || !c.model) {
      bodyEl.innerHTML = '<p>Chưa có key Groq nên chưa hỏi AI được. Vào <a href="#/settings">Cài đặt</a>, dán key (lấy miễn phí ở console.groq.com) rồi bấm "Lưu và kiểm tra".</p>';
      return show("Hỏi AI", a);
    }
    bodyEl.innerHTML = '<p class="muted">Đang hỏi AI…</p>';
    show("AI giải thích đoạn đã chọn", a);
    ask(snippet, ctx, note).then((t) => {
      if (my !== seq) return;
      bodyEl.innerHTML = aiHtml(t) + '<p class="muted small gl-note">AI trả lời, có thể sai. Chạy thử code để kiểm tra.</p>';
      Highlight.apply(bodyEl);
      place();
    }, (err) => {
      if (my !== seq) return;
      bodyEl.innerHTML = `<p class="st-bad">${esc(err.message)}</p><p class="small"><a href="#/settings">Mở Cài đặt</a></p>`;
      place();
    });
  }

  function scrollMuc(muc) {
    const re = new RegExp("^" + muc.replace(/\./g, "\\.") + "\\.?\\s");
    const h = [...app.querySelectorAll(".theory h3, .theory h4")].find((x) => re.test(x.textContent.trim()));
    if (!h) return;
    const d = h.closest("details");
    if (d) d.open = true;
    h.scrollIntoView({ block: "start" });
  }

  // ---------- Sự kiện ----------
  document.addEventListener("click", (e) => {
    const g = e.target.closest(".gl");
    if (g) { if (getSelection().isCollapsed) openEntry(g); return; } // đang kéo bôi đen thì không mở
    if (e.target === xBtn) return close(true);
    if (e.target.closest("[data-ai]")) return openAI(cur.term, cur.ctx, `Mình đã đọc giải thích ngắn trong từ điển về "${cur.title}" nhưng muốn hiểu kỹ hơn chỗ này.`);
    const m = e.target.closest("[data-muc]");
    if (m) {
      e.preventDefault();
      close(false);
      if (location.hash === m.getAttribute("href")) scrollMuc(m.dataset.muc);
      else { pendingMuc = m.dataset.muc; location.hash = m.getAttribute("href"); }
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !pop.hidden) { e.preventDefault(); close(true); }
    else if ((e.key === "Enter" || e.key === " ") && !e.ctrlKey && e.target.classList && e.target.classList.contains("gl")) { e.preventDefault(); openEntry(e.target); }
  });
  document.addEventListener("pointerdown", (e) => {
    if (!pop.hidden && !pop.contains(e.target) && !e.target.closest(".gl, .gl-ask")) close(false);
  });
  window.addEventListener("hashchange", () => {
    close(false);
    askBtn.hidden = true;
    // chạy sau route() và scrollTo(0, 0) của app.js
    if (pendingMuc) { const m = pendingMuc; pendingMuc = null; setTimeout(() => scrollMuc(m), 0); }
  });

  let selT = null;
  document.addEventListener("selectionchange", () => { clearTimeout(selT); selT = setTimeout(checkSel, 250); });
  function checkSel() {
    const s = getSelection(), t = s.toString().trim(), r = s.rangeCount ? s.getRangeAt(0) : null;
    const c = r && r.commonAncestorContainer, el = c && (c.nodeType === 1 ? c : c.parentElement);
    const act = document.activeElement;
    if (!r || s.isCollapsed || t.length < 3 || t.length > 1500 || inExam() || !el || !app.contains(el) ||
        !(el.closest(SEL) || el.querySelector(SEL)) || (act && act.matches("textarea, input, select"))) { askBtn.hidden = true; return; }
    const rs = r.getClientRects(), a = anchorOf(rs[rs.length - 1] || r.getBoundingClientRect()), z = zoom();
    sel = { text: t, ctx: around(r), anchor: a };
    askBtn.hidden = false;
    const vw = innerWidth / z, sx = scrollX / z;
    askBtn.style.left = Math.max(sx + 8, Math.min(a.x, sx + vw - askBtn.offsetWidth - 8)) + "px";
    askBtn.style.top = a.bottom + 8 + "px";
  }
  askBtn.addEventListener("pointerdown", (e) => e.preventDefault()); // giữ vùng bôi đen khi bấm
  askBtn.addEventListener("click", () => {
    askBtn.hidden = true;
    opener = null;
    openAI(sel.text, sel.ctx, "", sel.anchor);
  });

  return api;
})();
