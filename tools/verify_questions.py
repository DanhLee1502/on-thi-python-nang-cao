"""Kiểm tra toàn bộ câu hỏi: chạy code thật bằng Python 3 và so với đáp án.

Cách dùng (chạy trong thư mục web_on_thi):
    python tools/verify_questions.py            # kiểm tra data/questions.js
    python tools/verify_questions.py --fill     # điền "expected" còn trống trong data/src/*.json, build lại rồi kiểm tra
    python tools/verify_questions.py --fill --only trace.json   # chỉ điền + kiểm tra câu của 1 file nguồn

Chuẩn hóa như js/grader.js nhưng so chặt hơn: js/grader.js còn bỏ qua dấu cách thiếu sau "," ":" trong ngoặc,
ở đây thì không, vì đáp án phải đúng y như Python in ra.
"""
import json, os, re, subprocess, sys, tempfile, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(ROOT, "data", "src")
QJS = os.path.join(ROOT, "data", "questions.js")
TYPES = {"trace", "code", "mcq", "fill"}
TOPICS = {"kieu_du_lieu", "dict_string", "bien", "hof", "tuan_tu", "oop", "numpy", "pandas"}

# Chạy code trong tiến trình con; nếu có exception thì in tên lỗi ở dòng cuối (mục 7, quy tắc 2)
RUNNER = r'''
import sys
sys.stdout.reconfigure(encoding="utf-8")  # -I bỏ qua PYTHONIOENCODING nên phải tự đặt
src = open(sys.argv[1], encoding="utf-8").read()
try:
    exec(compile(src, "<q>", "exec"), {"__name__": "__main__"})
except BaseException as e:
    sys.stdout.flush()
    print(type(e).__name__)
'''


def run_py(code, timeout=60):
    """Trả về stdout (gồm cả dòng tên lỗi nếu có)."""
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, "q.py")
        r = os.path.join(d, "runner.py")
        open(f, "w", encoding="utf-8").write(code)
        open(r, "w", encoding="utf-8").write(RUNNER)
        env = dict(os.environ, PYTHONIOENCODING="utf-8", MPLBACKEND="Agg")
        p = subprocess.run([sys.executable, "-I", r, f], capture_output=True, text=True,
                           encoding="utf-8", errors="replace", timeout=timeout, env=env, cwd=d)
        return p.stdout


def norm_lines(text):
    text = unicodedata.normalize("NFC", text).replace("\r\n", "\n").replace("\r", "\n")
    # gộp khoảng trắng; bỏ khoảng trắng đệm sau "[" và trước "]" (NumPy in "[  0   1 100]")
    lines = [re.sub(r"\s+\]", "]", re.sub(r"\[\s+", "[", re.sub(r"[ \t]+", " ", ln))).strip() for ln in text.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return lines


def norm_set_line(line):
    # {3, 1, 2} -> {1, 2, 3}: so tập phần tử, không quan tâm thứ tự
    def fix(m):
        items = sorted(x.strip() for x in m.group(1).split(",") if x.strip())
        return "{" + ", ".join(items) + "}"
    return re.sub(r"\{([^{}]*)\}", fix, line)


def same_output(actual, expected, set_lines):
    a, e = norm_lines(actual), norm_lines(expected)
    if len(a) != len(e):
        return False
    for i, (x, y) in enumerate(zip(a, e)):
        if i in set_lines:
            x, y = norm_set_line(x), norm_set_line(y)
        if x != y:
            return False
    return True


def looks_like_set(line):
    # có {...} khác rỗng mà bên trong không có ':' → nhiều khả năng là set
    return any(m.strip() and ":" not in m for m in re.findall(r"\{([^{}]*)\}", line))


def load_questions():
    txt = open(QJS, encoding="utf-8").read()
    body = txt[txt.index("=") + 1:].strip().rstrip(";")
    return json.loads(body)


def check_schema(q, ids):
    errs = []
    for k in ("id", "type", "topic", "day", "title", "source", "difficulty"):
        if k not in q:
            errs.append(f"thiếu trường {k}")
    if q.get("id") in ids:
        errs.append("id bị trùng")
    if q.get("type") not in TYPES:
        errs.append(f"type lạ: {q.get('type')}")
    if q.get("topic") not in TOPICS:
        errs.append(f"topic lạ: {q.get('topic')}")
    if not isinstance(q.get("day"), int) or not 1 <= q["day"] <= 14:
        errs.append("day phải là số 1..14")
    t = q.get("type")
    need = {"trace": ["code", "expected", "explanation"],
            "code": ["prompt", "solution", "rubric", "test_code", "timeMinutes", "explanation"],
            "mcq": ["question", "options", "explanation"],
            "fill": ["question", "accept", "explanation"]}.get(t, [])
    for k in need:
        if q.get(k) in (None, "", []):
            errs.append(f"thiếu {k}")
    if t == "mcq" and not (isinstance(q.get("answer"), int) and 0 <= q["answer"] < len(q.get("options", []))):
        errs.append("answer ngoài phạm vi options")
    if t == "fill" and "____" not in q.get("question", ""):
        errs.append("question của fill phải có ô trống ____")
    return errs


def expl_tables(text):
    """Các bảng (kiểu markdown) trong explanation → list bảng, mỗi bảng là list hàng, mỗi hàng là list ô."""
    tables, cur = [], None
    for ln in text.split("\n"):
        if ln.startswith("|"):
            if re.fullmatch(r"\|[\s:|-]+", ln):
                continue
            row = [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", ln.strip().strip("|"))]
            if cur is None:
                cur = []
                tables.append(cur)
            cur.append(row)
        else:
            cur = None
    return tables


def check_expl(q):
    """Bảng trong explanation: đủ cột; với câu tracing, cột "In ra" phải khớp đáp án theo đúng thứ tự."""
    errs, printed, has_out = [], [], False
    for tb in expl_tables(q.get("explanation", "")):
        for r in tb[1:]:
            if len(r) != len(tb[0]):
                errs.append(f"bảng giải thích: hàng có {len(r)} ô, tiêu đề có {len(tb[0])} ô: {r}")
        if tb[0][-1] == "In ra":
            has_out = True
            for r in tb[1:]:
                c = r[-1]
                if c == "(dòng trống)":
                    printed.append("")
                elif len(c) > 1 and c[0] == c[-1] == "`":
                    printed.append(c[1:-1])
    if q.get("type") == "trace" and has_out:
        nz = lambda ls: [norm_set_line(x) for x in norm_lines("\n".join(ls))]
        got, exp = nz(printed), nz(q["expected"].split("\n"))
        if q.get("topic") in ("numpy", "pandas"):  # in mảng/bảng nhiều dòng: chỉ cần các ô có ghi khớp theo thứ tự
            it = iter(exp)
            if not all(g in it for g in got):
                errs.append(f"cột In ra không khớp thứ tự đáp án: {got} so với {exp}")
        elif got != exp:
            errs.append(f"cột In ra khác đáp án: {got} so với {exp}")
    return errs


def verify(only_ids=None):
    qs = load_questions()
    if only_ids is not None:
        qs = [q for q in qs if q.get("id") in only_ids]
    ids, fails, counts = set(), 0, {}
    for q in qs:
        counts[q.get("type")] = counts.get(q.get("type"), 0) + 1
        errs = check_schema(q, ids)
        ids.add(q.get("id"))
        errs += check_expl(q)
        if q.get("type") == "trace" and not errs:
            out = run_py(q["code"])
            sl = set(q.get("set_lines", []))
            if not same_output(out, q["expected"], sl):
                errs.append("OUTPUT KHÁC ĐÁP ÁN\n      chạy thật: " + repr(out) + "\n      expected : " + repr(q["expected"]))
            for i, ln in enumerate(norm_lines(q["expected"])):
                if looks_like_set(ln) and i not in sl:
                    errs.append(f"dòng {i} có vẻ là set nhưng không nằm trong set_lines: {ln}")
        if q.get("type") == "code" and not errs:
            out = run_py(q["solution"] + "\n\n" + q["test_code"] + "\nprint('__TEST_OK__')")
            if "__TEST_OK__" not in out:
                last = out.strip().splitlines()[-1] if out.strip() else "không có output"
                errs.append("solution + test_code KHÔNG chạy qua: " + last)
        if errs:
            fails += 1
            print(f"✗ {q.get('id')}:")
            for e in errs:
                print("    -", e)
        else:
            print(f"✓ {q['id']}")
    total = len(qs)
    print(f"\nTổng {total} câu: " + ", ".join(f"{k}={v}" for k, v in sorted(counts.items(), key=str)))
    print(f"PASS {total - fails}/{total} ({(total - fails) * 100 // max(total, 1)}%)")
    return fails == 0


def fill_expected(only=None):
    for name in sorted(os.listdir(SRC_DIR)):
        if not name.endswith(".json") or (only and name != only):
            continue
        path = os.path.join(SRC_DIR, name)
        qs = json.load(open(path, encoding="utf-8"))
        changed = 0
        for q in qs:
            if q.get("type") == "trace" and not q.get("expected"):
                q["expected"] = "\n".join(norm_lines(run_py(q["code"])))
                changed += 1
        if changed:
            json.dump(qs, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
            print(f"{name}: điền {changed} expected")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")  # console Windows (cp1252) không in được ✓
    only = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None
    only_ids = {q["id"] for q in json.load(open(os.path.join(SRC_DIR, only), encoding="utf-8"))} if only else None
    if "--fill" in sys.argv:
        fill_expected(only)
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import build_data
        build_data.build_lessons(build_data.build_questions())  # cả lessons.js: danh sách câu của mỗi đợt nằm ở đó
        build_data.build_glossary()
        build_data.stamp_index()  # đổi mã ?v= để trình duyệt tải data mới
    sys.exit(0 if verify(only_ids) else 1)
