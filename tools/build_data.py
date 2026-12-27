"""Sinh data/questions.js và data/lessons.js.

    python tools/build_data.py

- data/questions.js  ← gộp data/src/*.json (nguồn câu hỏi, sửa ở đây)
- data/lessons.js    ← lý thuyết 14 đợt + trang tra cứu, chép từ ../TONG_HOP_ON_THI.md (không sửa file .md);
                       bản tóm tắt từ data/src/tom_tat/*.md, các buổi ôn gấp từ data/src/cap_toc.md
- data/cham_bai.js   ← bộ chấm tự động câu viết code, từ tools/cham_bai.py
- data/glossary.js   ← từ điển popup, từ data/src/glossary/*.md (định dạng: xem tools/check_gl.py)
"""
import glob, json, os, re
from markdown_it import MarkdownIt  # CommonMark: hiểu list/code lồng trong blockquote "💡 Giải thích" (python-markdown thì không)
from check_gl import parse  # tools/check_gl.py: đọc file từ điển

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MD = os.path.join(os.path.dirname(ROOT), "TONG_HOP_ON_THI.md")

# Đợt → (tiêu đề, topics, các mục lấy từ TONG_HOP_ON_THI.md). Theo mục 11 của tài liệu.
DAYS = {
    1: ("Chương 1: kiểu dữ liệu và method của str/list/tuple/set/dict", ["kieu_du_lieu"], ["1", "1.1", "1.2", "1.3"]),
    2: ("Chương 1: unpacking, *args/**kwargs, bài \"kẹo\"", ["dict_string"], ["1.4", "1.5", "8"]),
    3: ("Chương 4: quản lý biến (1)", ["bien"], ["4", "4.1", "4.2", "4.3", "4.4"]),
    4: ("Chương 4: quản lý biến (2) – LEGB, truyền đối số", ["bien"], ["4.5", "4.6", "4.7", "4.8"]),
    5: ("Chương 2: lambda, map/filter/sorted, callback", ["hof"], ["2", "2.1", "2.2"]),
    6: ("Chương 2: closure, decorator", ["hof"], ["2.3", "2.4"]),
    7: ("Chương 3: iterable, zip/any/all, iterator, generator", ["tuan_tu"], ["3", "3.1", "3.2", "3.3", "3.4"]),
    8: ("Chương 5: class, __init__, __str__, kế thừa, super()", ["oop"], ["5", "5.1", "5.2"]),
    9: ("Chương 5: nạp chồng toán tử", ["oop"], ["5.3"]),
    10: ("Chương 5: tổng hợp – quản lý nhân viên", ["oop"], ["5.4"]),
    11: ("Chương 6: NumPy", ["numpy"], ["6", "6.1", "6.2", "6.3", "6.4", "6.5", "6.6", "6.7"]),
    12: ("Chương 8: Pandas", ["pandas"], ["7", "7.1", "7.2", "7.3", "7.4", "7.5"]),
    13: ("Tổng ôn – thi thử 90 phút", [], ["0", "9"]),
    14: ("Nhẹ nhàng – bảng bẫy, làm lại câu sai", [], ["10"]),
}
# Bộ "Trọng tâm" (cờ core trong questions.js): mọi câu tracing và điền khuyết, trừ NOT_CORE,
# cộng các bài viết code trong CORE_CODE. Trắc nghiệm không thuộc bộ này (đề thi là tự luận).
# Lý do chọn: bỏ bài trùng nhau, bài tổng hợp quá dài (trừ bài OOP của TH5 và bài ôn tập slide chương 2), bài ngoài slide ôn tập 4–10.
CORE_CODE = set("""
code_keo_abc code_keo_dictcomp code_keo_loc code_keo_sapxep code_keo_tongtien code_dem_tan_suat code_tu_nhieu_nhat
code_ch4_sua_default code_ch4_sua_global
code_ch2s_temps code_ch2_sort_stations code_ch2_filter_valid code_ch2_custom_filter code_ch2_apply_n code_ch2s_pipeline
code_ch2s_make_power code_ch2_counter code_log_call code_ch2s_check_non_empty code_ch2s_on_tap
code_ch3s_zip3 code_ch3_any_all code_ch3s_chuoi_so code_ch3s_even_numbers code_ch3s_mul3 code_ch3s_pm25_gen
code_oop_hcn code_oop_shape_square code_oop_student code_oop_shapes code_oop_complex code_oop_phanso code_oop_employee
code_np_tao_mang code_np_index code_np_organize code_np_stats
code_pd_series_phone code_pd_series_sort code_pd_animal code_pd_fruit code_ch8s_th1 code_pm_b7
""".split())
NOT_CORE = {"tr_ch5s_abstract", "tr_ch5s_classmethod", "tr_ch5s_property"}  # ngoài slide ôn tập 8

# Mục chứa lời giải bài tập của đợt → gói trong <details> để không lộ đáp án
SPOILER = {"8", "4.8", "9"}


_MD = MarkdownIt("commonmark", {"html": True}).enable("table")


def md_to_html(text):
    # Ô bảng có nội dung dài (dict, list lồng nhau) mang class "w" để CSS cho phép xuống dòng; ô ngắn giữ trên một dòng
    return re.sub(r"<td>((?:(?!</td>).)*)</td>",
                  lambda m: ('<td class="w">' if len(re.sub(r"<[^>]+>", "", m.group(1))) > 16 else "<td>") + m.group(1) + "</td>",
                  _MD.render(text), flags=re.S)


def split_sections(md):
    """{'1.3': '...markdown...', '4': '...'} — mỗi mục là phần từ heading đó tới heading kế tiếp."""
    secs, key, buf = {}, None, []
    for line in md.splitlines():
        m = re.match(r"^(##|###) (\d+(?:\.\d+)?)\.? ", line)
        if m:
            if key:
                secs[key] = "\n".join(buf)
            key, buf = m.group(2), [line]
        elif line.startswith("## ") and key:  # heading không đánh số → kết thúc mục trước
            secs[key] = "\n".join(buf)
            key, buf = None, []
        elif key:
            buf.append(line)
    if key:
        secs[key] = "\n".join(buf)
    return {k: v.rstrip().rstrip("-").rstrip() for k, v in secs.items()}


def demote(md):
    # ## → h3, ### → h4, #### → h5 cho hợp khung trang
    return re.sub(r"^(#{2,4}) ", lambda m: "#" + m.group(1) + " ", md, flags=re.M)


def first_table(md):
    out = []
    for ln in md.splitlines():
        if ln.startswith("|"):
            out.append(ln)
        elif out:
            break
    return "\n".join(out)


def build_crash(questions):
    """Trang "Ôn 4 ngày": mỗi "# Buổi n | ngày | tiêu đề" trong cap_toc.md, "muc: 1 1.1 …" (mục lý thuyết), "cau: id id …", còn lại là phần dặn thêm."""
    by_id, out = {q["id"]: q for q in questions}, []
    md = open(os.path.join(ROOT, "data", "src", "cap_toc.md"), encoding="utf-8").read()
    for n, date, title, muc, cau, body in re.findall(r"^# Buổi (\d) \| (\S+) \| ([^\n]+)\nmuc: ([^\n]+)\ncau: ([^\n]+)\n(.*?)(?=^# Buổi |\Z)", md, flags=re.M | re.S):
        ids = cau.split()
        missing = set(ids) - by_id.keys()
        assert not missing, f"id trong cap_toc.md không có trong data/src: {missing}"
        # Bài tracing tính 4 phút: gồm cả viết kết quả ra giấy
        out.append({"n": int(n), "date": date, "title": title, "keys": muc.split(), "ids": ids, "html": md_to_html(body),
                    "estMinutes": sum(by_id[i]["timeMinutes"] if by_id[i]["type"] == "code" else 4 for i in ids)})
    return out


def section_html(key, md):
    html = md_to_html(demote(md))
    if key in SPOILER:
        html = f'<details class="spoiler"><summary>Mục {key}: bài mẫu có lời giải – tự làm phần Bài tập trước rồi mới mở</summary>{html}</details>'
    return html


def build_lessons(questions):
    secs = split_sections(open(MD, encoding="utf-8").read())
    short = {}
    for p in sorted(glob.glob(os.path.join(ROOT, "data", "src", "tom_tat", "*.md"))):
        short |= split_sections(open(p, encoding="utf-8").read())
    # Mục 0 (cách làm bài) và 10 (bảng bẫy) vốn đã ngắn; mọi mục khác phải có bản tóm tắt
    assert short.keys() == secs.keys() - {"0", "10", "11"}, f"tom_tat thiếu/thừa mục: {short.keys() ^ (secs.keys() - {'0', '10', '11'})}"
    lessons = []
    for day, (title, topics, keys) in DAYS.items():
        core = [q for q in questions if q["day"] == day and q["core"]]
        # Ước lượng thời gian làm bài tập trọng tâm: bài code theo timeMinutes, tracing 3 phút, điền khuyết 1 phút
        est = sum(q["timeMinutes"] if q["type"] == "code" else 3 if q["type"] == "trace" else 1 for q in core)
        lessons.append({
            "day": day, "title": title, "topics": topics, "estMinutes": est,
            "keys": keys, "theoryHtml": "\n".join(section_html(k, secs[k]) for k in keys),
            "questionIds": [q["id"] for q in questions if q["day"] == day and "exam" not in q],
        })
    ref = [
        ("15 bẫy hay gặp", md_to_html(secs["10"].split("\n", 1)[1])),
        ("Kiểu dữ liệu", md_to_html(first_table(secs["1.3"]))),
        ("Immutable và mutable", md_to_html(first_table(secs["4.3"]))),
        ("Alias – shallow copy – deep copy", md_to_html(first_table(secs["4.4"]))),
        ("*args và **kwargs", md_to_html(first_table(secs["1.5"]))),
        ("Magic methods (nạp chồng toán tử)", md_to_html(first_table(secs["5.3"]))),
        ("[], .loc, .iloc trong Pandas", md_to_html(first_table(secs["7.3"]))),
        ("Iterable – iterator – generator", md_to_html(first_table(secs["3.1"]))),
    ]
    crash = build_crash(questions)
    assert sorted(k for c in crash for k in c["keys"]) == sorted(short), "các buổi trong cap_toc.md phải gồm đủ mọi mục tóm tắt, mỗi mục một lần"
    short_html = {k: section_html(k, short.get(k) or secs[k]) for keys in (v[2] for v in DAYS.values()) for k in keys}
    js = ("// File sinh tự động bởi tools/build_data.py từ TONG_HOP_ON_THI.md, data/src/tom_tat/ và data/src/cap_toc.md – đừng sửa tay\n"
          "window.LESSONS = " + json.dumps(lessons, ensure_ascii=False, indent=1) + ";\n"
          "window.SHORT = " + json.dumps(short_html, ensure_ascii=False, indent=1) + ";\n"
          "window.REFERENCE = " + json.dumps([{"title": t, "html": h} for t, h in ref], ensure_ascii=False, indent=1) + ";\n"
          "window.CRASH = " + json.dumps(crash, ensure_ascii=False, indent=1) + ";\n")
    open(os.path.join(ROOT, "data", "lessons.js"), "w", encoding="utf-8").write(js)
    print(f"lessons.js: {len(lessons)} đợt, {len(ref)} mục tra cứu, ôn 4 ngày: {[(c["n"], len(c["ids"]), c["estMinutes"]) for c in crash]} (buổi, số câu, phút)")


def load_src():
    qs = []
    for path in sorted(glob.glob(os.path.join(ROOT, "data", "src", "*.json"))):
        qs += json.load(open(path, encoding="utf-8"))
    qs.sort(key=lambda q: q.get("day", 99))  # sort ổn định: giữ thứ tự trong file cho cùng đợt
    return qs


def build_questions():
    qs = load_src()
    missing = (CORE_CODE | NOT_CORE) - {q["id"] for q in qs}
    assert not missing, f"id trong CORE_CODE/NOT_CORE không có trong data/src: {missing}"
    for q in qs:
        # Câu của đề soạn sẵn (có trường exam) không vào ngân hàng: không lộ trước trong danh sách, không bị rút vào đề ngẫu nhiên
        q["core"] = "exam" not in q and (q["id"] in CORE_CODE or (q["type"] in ("trace", "fill") and q["id"] not in NOT_CORE))
    js = ("// File sinh tự động bởi tools/build_data.py từ data/src/*.json – sửa ở data/src rồi build lại\n"
          "window.QUESTIONS = " + json.dumps(qs, ensure_ascii=False, indent=1) + ";\n")
    open(os.path.join(ROOT, "data", "questions.js"), "w", encoding="utf-8").write(js)
    print(f"questions.js: {len(qs)} câu, {sum(q['core'] for q in qs)} trọng tâm")
    return qs


def build_glossary():
    entries = [e for p in sorted(glob.glob(os.path.join(ROOT, "data", "src", "glossary", "*.md"))) for e in parse(p)]
    sec_day = {k: d for d, (_, _, keys) in DAYS.items() for k in keys}  # mục lý thuyết → đợt, để popup dẫn "Xem lý thuyết mục X.Y"
    seen, out = {}, []
    for i, e in enumerate(entries):
        where = f"{os.path.basename(e['file'])}:{e['ln']} \"{e['title']}\""
        text = [" ".join(t.split()) for t in e["text"]]
        for kind, terms in (("code", e["code"]), ("text", text)):
            for t in terms:
                k = (kind, t if kind == "code" else t.lower())
                if k in seen:
                    raise SystemExit(f"LỖI từ điển: chuỗi {kind} {t!r} có ở cả {seen[k]} và {where}")
                seen[k] = where
        muc = e["muc"].rstrip(".")
        if muc not in sec_day:  # mục không nằm trong đợt nào (vd 6.7 Matplotlib): popup không có dòng "Xem lý thuyết"
            muc = ""
        out.append({"id": i, "title": _MD.renderInline(e["title"]), "code": e["code"], "text": text,
                    "muc": muc, "day": sec_day.get(muc), "html": md_to_html("\n".join(e["body"]).strip("\n"))})
    js = ("// File sinh tự động bởi tools/build_data.py từ data/src/glossary/*.md – sửa ở đó rồi build lại\n"
          "window.GLOSSARY = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
    open(os.path.join(ROOT, "data", "glossary.js"), "w", encoding="utf-8").write(js)
    print(f"glossary.js: {len(out)} mục")


def build_grader():
    """Nhúng bộ chấm tools/cham_bai.py vào data/cham_bai.js (mở web bằng file:// thì không fetch được file .py)."""
    src = open(os.path.join(ROOT, "tools", "cham_bai.py"), encoding="utf-8").read()
    open(os.path.join(ROOT, "data", "cham_bai.js"), "w", encoding="utf-8").write(
        "// File sinh tự động bởi tools/build_data.py từ tools/cham_bai.py – đừng sửa tay\nwindow.CHAM_BAI = " + json.dumps(src, ensure_ascii=False) + ";\n")


def stamp_index():
    """Gắn ?v=<hash nội dung> vào css/js/data trong index.html: file nào đổi thì trình duyệt tải lại, không cần Ctrl+F5."""
    import hashlib
    p = os.path.join(ROOT, "index.html")
    html = open(p, encoding="utf-8", newline="").read()
    def ver(m):
        h = hashlib.md5(open(os.path.join(ROOT, m.group(2)), "rb").read().replace(b"\r\n", b"\n")).hexdigest()[:8]
        return f'{m.group(1)}"{m.group(2)}?v={h}"'
    new = re.sub(r'((?:src|href)=)"((?:css|js|data)/[\w./-]+)(?:\?v=\w+)?"', ver, html)
    if new != html:
        open(p, "w", encoding="utf-8", newline="").write(new)
    print("index.html: đã gắn mã phiên bản cho", len(re.findall(r"\?v=\w+", new)), "file")


if __name__ == "__main__":
    build_lessons(build_questions())
    build_glossary()
    build_grader()
    stamp_index()
