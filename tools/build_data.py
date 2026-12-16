"""Sinh data/questions.js và data/lessons.js.

    python tools/build_data.py

- data/questions.js  ← gộp data/src/*.json (nguồn câu hỏi, sửa ở đây)
- data/lessons.js    ← lý thuyết 14 đợt + trang tra cứu, chép từ ../TONG_HOP_ON_THI.md (không sửa file .md)
"""
import glob, json, os, re
from markdown_it import MarkdownIt  # CommonMark: hiểu list/code lồng trong blockquote "💡 Giải thích" (python-markdown thì không)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MD = os.path.join(os.path.dirname(ROOT), "TONG_HOP_ON_THI.md")

# Đợt → (tiêu đề, topics, các mục lấy từ TONG_HOP_ON_THI.md). Theo mục 11 của tài liệu.
DAYS = {
    1: ("Chương 1: kiểu dữ liệu và method của str/list/tuple/set/dict", ["kieu_du_lieu"], ["1", "1.1", "1.2", "1.3"]),
    2: ("Chương 1: unpacking, *args/**kwargs, bài \"kẹo\"", ["dict_string"], ["1.4", "1.5", "8"]),
    3: ("Chương 4: quản lý biến (1)", ["bien"], ["4", "4.1", "4.2", "4.3", "4.4"]),
    4: ("Chương 4: quản lý biến (2) – LEGB, truyền đối số", ["bien"], ["4.5", "4.6", "4.7"]),
    5: ("Chương 2: lambda, map/filter/sorted, callback", ["hof"], ["2", "2.1", "2.2"]),
    6: ("Chương 2: closure, decorator", ["hof"], ["2.3", "2.4"]),
    7: ("Chương 3: iterable, zip/any/all, iterator, generator", ["tuan_tu"], ["3", "3.1", "3.2", "3.3", "3.4"]),
    8: ("Chương 5: class, __init__, __str__, kế thừa, super()", ["oop"], ["5", "5.1", "5.2"]),
    9: ("Chương 5: nạp chồng toán tử", ["oop"], ["5.3"]),
    10: ("Chương 5: tổng hợp – quản lý nhân viên", ["oop"], ["5.4"]),
    11: ("Chương 6: NumPy", ["numpy"], ["6", "6.1", "6.2", "6.3", "6.4", "6.5", "6.6"]),
    12: ("Chương 8: Pandas", ["pandas"], ["7", "7.1", "7.2", "7.3", "7.4", "7.5"]),
    13: ("Tổng ôn – thi thử 90 phút", [], ["0"]),
    14: ("Nhẹ nhàng – bảng bẫy, làm lại câu sai", [], ["10"]),
}
# Mục chứa lời giải bài tập của đợt → gói trong <details> để không lộ đáp án
SPOILER = {"8"}


_MD = MarkdownIt("commonmark", {"html": True}).enable("table")


def md_to_html(text):
    return _MD.render(text)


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
    # ## → h3, ### → h4 cho hợp khung trang
    return re.sub(r"^(#{2,3}) ", lambda m: "#" + m.group(1) + " ", md, flags=re.M)


def first_table(md):
    out = []
    for ln in md.splitlines():
        if ln.startswith("|"):
            out.append(ln)
        elif out:
            break
    return "\n".join(out)


def build_lessons(questions):
    secs = split_sections(open(MD, encoding="utf-8").read())
    lessons = []
    for day, (title, topics, keys) in DAYS.items():
        parts = []
        for k in keys:
            html = md_to_html(demote(secs[k]))
            if k in SPOILER:
                html = f'<details class="spoiler"><summary>Bài mẫu có lời giải – tự làm phần Bài tập trước rồi mới mở</summary>{html}</details>'
            parts.append(html)
        lessons.append({
            "day": day, "title": title, "topics": topics, "estMinutes": 150,
            "theoryHtml": "\n".join(parts),
            "questionIds": [q["id"] for q in questions if q["day"] == day],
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
    js = ("// File sinh tự động bởi tools/build_data.py từ TONG_HOP_ON_THI.md – đừng sửa tay\n"
          "window.LESSONS = " + json.dumps(lessons, ensure_ascii=False, indent=1) + ";\n"
          "window.REFERENCE = " + json.dumps([{"title": t, "html": h} for t, h in ref], ensure_ascii=False, indent=1) + ";\n")
    open(os.path.join(ROOT, "data", "lessons.js"), "w", encoding="utf-8").write(js)
    print(f"lessons.js: {len(lessons)} đợt, {len(ref)} mục tra cứu")


def load_src():
    qs = []
    for path in sorted(glob.glob(os.path.join(ROOT, "data", "src", "*.json"))):
        qs += json.load(open(path, encoding="utf-8"))
    qs.sort(key=lambda q: q.get("day", 99))  # sort ổn định: giữ thứ tự trong file cho cùng đợt
    return qs


def build_questions():
    qs = load_src()
    js = ("// File sinh tự động bởi tools/build_data.py từ data/src/*.json – sửa ở data/src rồi build lại\n"
          "window.QUESTIONS = " + json.dumps(qs, ensure_ascii=False, indent=1) + ";\n")
    open(os.path.join(ROOT, "data", "questions.js"), "w", encoding="utf-8").write(js)
    print(f"questions.js: {len(qs)} câu")
    return qs


if __name__ == "__main__":
    build_lessons(build_questions())
