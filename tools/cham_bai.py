"""Bộ chấm tự động câu viết code. build_data.py nhúng nguyên file này vào data/cham_bai.js, web chạy nó bằng Pyodide.

    python tools/cham_bai.py      # tự kiểm: lời giải mẫu của mọi câu phải được 100%, bài trống 0%

Cách chấm: chạy bài làm, rồi chạy từng phép kiểm trong test_code một cách độc lập (sai phép này không kéo theo phép kia).
    điểm = tỷ lệ phép kiểm đúng + 0,6 × phần còn thiếu × độ giống cách làm mẫu (theo từ khóa, hàm, phương thức đã dùng)
Bài viết tay hay sai lỗi vặt nên chấm nới: thiếu dấu ":" thì tự thêm, quên import thì vẫn chạy, một hàm sai cú pháp
chỉ mất hàm đó, đề đã cho sẵn dữ liệu thì không cần chép lại. Gõ nhầm tên (iamg thay cho imag) thì chấm lại với tên đúng, tối đa 0,9.
"""
import ast, builtins, contextlib, difflib, io, keyword, re, sys, time

FILE = "bai_lam.py"
STEP, MAX_TIMEOUTS = 4, 3  # giây cho mỗi lệnh; quá 3 lần quá giờ thì thôi chạy tiếp


class QuaGio(BaseException):  # BaseException để "except Exception" trong bài làm không nuốt mất
    pass


def _run(stmt, env, file="kiem_tra"):
    """Chạy một lệnh (cây ast). Trả về lỗi (exception) hoặc None."""
    end = time.time() + STEP

    def trace(frame, event, arg):
        if frame.f_code.co_filename != FILE:
            return None
        if time.time() > end:
            raise QuaGio
        return trace
    old = sys.gettrace()
    sys.settrace(trace)
    try:
        exec(compile(ast.fix_missing_locations(ast.Module([stmt], [])), file, "exec"), env)  # compile cũng có thể báo lỗi, vd return ngoài hàm
    except BaseException as e:  # kể cả SystemExit trong bài làm
        return e
    finally:
        sys.settrace(old)


def _parse(src):
    try:
        return ast.parse(src).body
    except (SyntaxError, ValueError):
        return None


def _sai(src):
    """Chỗ sai cú pháp đầu tiên, nói bằng tiếng Việt."""
    try:
        ast.parse(src)
    except SyntaxError as e:
        lines = src.split("\n")
        ln = lines[min(e.lineno or 1, len(lines)) - 1].strip()[:80]
        why = next((vi for en, vi in (("never closed", "thiếu dấu đóng ngoặc"), ("unmatched", "thừa dấu đóng ngoặc"), ("does not match opening", "đóng ngoặc sai loại"),
                                      ("expected an indented block", "phải thụt vào trong so với dòng trên"), ("indent", "thụt lề lệch"),
                                      ("unterminated", "thiếu dấu nháy đóng"), ("expected ':'", "thiếu dấu hai chấm")) if en in e.msg), e.msg)
        return f": lỗi đầu tiên ở dòng `{ln}`, {why}"
    except ValueError:
        pass
    return ""


OPENER = re.compile(r"^\s*(def|class|if|elif|else|for|while|try|except|finally|with)\b")


def _add_colon(src):
    out = []
    for ln in src.split("\n"):
        code = re.sub(r"\s+#.*$", "", ln).rstrip()
        out.append(code + ":" if OPENER.match(code) and code[-1] not in ":,\\([{" and _parse(code.strip() + " pass") is None else ln)
    return "\n".join(out)


def _split(src, indent):
    """Cắt thành khối: mỗi khối bắt đầu ở dòng có đúng `indent` dấu cách; else/except/ngoặc đóng thuộc khối trước, @decorator thuộc khối sau."""
    blocks, deco = [], False
    for ln in src.split("\n"):
        start = ln.strip() and not ln.lstrip().startswith("#") and len(ln) - len(ln.lstrip()) <= indent and not re.match(r"\s*(elif|else|except|finally)\b|\s*[\])}]", ln)
        if start and not deco or not blocks:
            blocks.append([ln])
        else:
            blocks[-1].append(ln)
        if start:
            deco = ln.lstrip().startswith("@")
    return ["\n".join(b) for b in blocks]


def doc_bai(src):
    """→ (các lệnh cấp ngoài cùng, ghi chú). Sai cú pháp thì sửa lỗi vặt, không sửa được thì chỉ bỏ khối sai."""
    src = src.replace("\r\n", "\n").replace("\t", "    ").translate(str.maketrans("“”‘’", "\"\"''")).replace("\u00a0", " ")
    body = _parse(src)
    if body is not None:
        return body, []
    body, notes = [], []
    for b in _split(src, 0):
        got = _parse(b)
        name = b.strip().split("\n")[0][:60]
        if got is None:
            b = _add_colon(b)
            got = _parse(b)
            if got is not None:
                notes.append(f"Thiếu dấu hai chấm trong phần `{name}` (không trừ điểm).")
        if got is None and re.match(r"\s*class\b", b):  # giữ các phương thức viết đúng của class
            head, _, rest = b.partition("\n")
            ind = min((len(x) - len(x.lstrip()) for x in rest.split("\n") if x.strip()), default=0)
            good = [m for m in _split(rest, ind) if _parse(head + "\n" + m)]
            if ind and good:
                got = _parse(head + "\n" + "\n".join(good))
                if got:
                    notes.append(f"Có phương thức sai cú pháp trong `{name}`, chỉ bỏ phương thức đó.")
        if got is None:
            notes.append(f"Sai cú pháp, không chạy được phần `{name}`{_sai(b)}.")
        body += got or []
    return body, notes


def _squeeze(s):
    return re.sub(r"\s", "", s).replace('"', "'")


def _given(q, tree):
    """Dữ liệu đề đã cho nguyên văn (vd L = [...]): chép từ lời giải những phép gán có mặt trong đề."""
    de = _squeeze(q["prompt"])
    return [s for s in tree.body if isinstance(s, ast.Assign) and isinstance(s.targets[0], ast.Name)
            and _squeeze(ast.unparse(s)) in de]


def _tokens(src):
    # bỏ chuỗi và chú thích rồi lấy các từ; không cần đúng cú pháp
    src = re.sub(r"#[^\n]*", "", re.sub(r"('''|\"\"\").*?\1|\"[^\"\n]*\"|'[^'\n]*'", lambda m: " " + " ".join(re.findall(r"\{([^{}]*)\}", m.group())) + " ", src, flags=re.S))
    return set(re.findall(r"[^\W\d]\w*", src))


def _features(tree):
    """Dấu hiệu của cách làm mẫu: từ khóa, tên hàm/class phải viết, hàm có sẵn và phương thức được gọi. Tên tự đặt thì không tính."""
    out = {n.name for n in tree.body if isinstance(n, (ast.FunctionDef, ast.ClassDef))}
    for n in ast.walk(tree):
        if isinstance(n, ast.ClassDef):
            out |= {m.name for m in n.body if isinstance(m, ast.FunctionDef)}
        elif isinstance(n, ast.Call):
            if isinstance(n.func, ast.Name) and hasattr(builtins, n.func.id):
                out.add(n.func.id)
            out |= {k.arg for k in n.keywords if k.arg}
        elif isinstance(n, ast.Attribute):
            out.add(n.attr)
    src = ast.unparse(tree)
    return (out | {t for t in _tokens(src) if keyword.iskeyword(t)}) - {"print", "import", "from", "as", "None", "True", "False"}


def _checks(tree):
    """test_code → các bước (lệnh chuẩn bị hoặc phép kiểm). assert a and b tách thành hai phép."""
    for s in tree.body:
        if isinstance(s, ast.Assert):
            t = s.test
            for v in t.values if isinstance(t, ast.BoolOp) and isinstance(t.op, ast.And) else [t]:
                yield True, ast.copy_location(ast.Assert(v, None), s)
        else:
            yield any(isinstance(n, ast.Assert) for n in ast.walk(s)) and not isinstance(s, ast.FunctionDef), s


def _show(v):
    try:
        r = repr(v)
    except BaseException:
        return "?"
    return r if len(r) <= 160 else r[:157] + "..."


def _loi(e):
    if isinstance(e, QuaGio):
        return "chạy quá lâu, có thể bị lặp vô hạn"
    if isinstance(e, NameError) and getattr(e, "name", None):
        return f"chưa có tên `{e.name}`"
    return f"{type(e).__name__}: {str(e)[:160]}".rstrip(": ")


def _label(s):
    if isinstance(s, ast.Assert):
        return ast.unparse(s.test)
    if isinstance(s, ast.Try) and s.handlers and s.handlers[0].type:
        return f"{ast.unparse(s.body[0])}  → phải báo {ast.unparse(s.handlers[0].type)}"
    return ast.unparse(s)


def _test(q, stmts, given, imports):
    """Chạy các lệnh của bài làm rồi các phép kiểm. → (list [nhãn, đúng?, chi tiết], lỗi khi chạy bài làm)"""
    def khong_nhap(*a):
        raise EOFError("bài chấm tự động không có input()")
    env = {"__name__": "__main__", "input": khong_nhap}
    late, run_err, out, hong = 0, [], [], {}  # hong: tên → lệnh chuẩn bị bị lỗi, nên tên đó không có
    with contextlib.redirect_stdout(io.StringIO()):
        for s in imports + given + stmts:
            if late >= MAX_TIMEOUTS:
                break
            mine = s not in imports and s not in given
            e = _run(s, env, FILE)
            late += isinstance(e, QuaGio)
            if e is not None and mine:
                run_err.append(f"Dòng `{ast.unparse(s).split(chr(10))[0][:80]}` báo lỗi: {_loi(e)}")
        for is_check, s in _checks(ast.parse(q["test_code"])):
            e = QuaGio() if late >= MAX_TIMEOUTS else _run(s, env)
            late += isinstance(e, QuaGio)
            goc = hong.get(getattr(e, "name", None)) if isinstance(e, NameError) else None
            if not is_check:
                if e is not None:
                    dong = ast.unparse(s).split("\n")[0][:80]
                    if not goc and not any(r.endswith(_loi(e)) for r in run_err):  # cùng một lỗi thì báo một lần
                        run_err.append(f"Khi chấm, dòng `{dong}` báo lỗi: {_loi(e)}")
                    hong.update({n.id: goc or dong for n in ast.walk(s) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)})
                continue
            info = ""
            if e is not None:
                info = f"chưa kiểm được vì dòng `{goc}` bị lỗi" if goc else _loi(e) if not isinstance(e, AssertionError) else ""
                t = s.test if isinstance(s, ast.Assert) else None
                if isinstance(t, ast.Compare) and len(t.ops) == 1:
                    if isinstance(e, AssertionError):
                        box = {}
                        env["__luu"] = box
                        get = ast.parse("__luu['v'] = 0").body[0]
                        get.value = t.comparators[0] if isinstance(t.left, ast.Constant) else t.left  # 'lớn' in buf.getvalue()
                        if _run(get, env) is None:
                            v = box["v"]
                            info = "bài làm ra " + _show(v) + (", có thể quên `return`" if v is None else "")
                    # Câu a sai thì câu b, c vẫn được chấm trên kết quả đúng của câu a
                    if isinstance(t.left, ast.Name) and isinstance(t.ops[0], ast.Eq):
                        with contextlib.suppress(ValueError):
                            env[t.left.id] = ast.literal_eval(t.comparators[0])
            out.append([_label(s), e is None, info])
    return out, run_err


def _go_nham(code, q, need):
    """Tên viết gần giống một tên bắt buộc: {"iamg": "imag"}. Tên có thật (iloc, sort...) là chọn sai chứ không phải gõ nhầm."""
    that = set(keyword.kwlist) | set(dir(builtins))
    for t in (str, list, dict, set, tuple, int, float):
        that |= set(dir(t))
    np, pd = sys.modules.get("numpy"), sys.modules.get("pandas")
    for t in ([np, np.ndarray] if np else []) + ([pd, pd.DataFrame, pd.Series] if pd else []):
        that |= set(dir(t))
    mau = _tokens(q["solution"])
    dich = sorted(mau & (need | _tokens(q["test_code"])))
    out = {}
    for w in _tokens(code) - mau - that:
        # đủ chữ mà đảo chỗ (reserve ~ reverse), hoặc sai vài chữ
        gan = [d for d in dich if sorted(d) == sorted(w)] or difflib.get_close_matches(w, dich, 1, 0.75) if len(w) > 3 else []
        if gan:
            out[w] = gan[0]
    return out


def cham(code, q, sua=True):
    """→ {ratio: 0..1, checks: [[nhãn, đúng?, chi tiết]], notes: [...], missing: [...]}"""
    tree = ast.parse(q["solution"])
    given = _given(q, tree)
    imports = [s for s in tree.body if isinstance(s, (ast.Import, ast.ImportFrom))]
    stmts, notes = doc_bai(code)
    # Phép kiểm mà bài trống cũng qua (vd dữ liệu gốc không bị đổi) thì không tính điểm
    free = [ok for _, ok, _ in _test(q, [], given, imports)[0]]
    checks, run_err = _test(q, stmts, given, imports)
    checks = [c for c, f in zip(checks, free) if not f]
    passed = sum(ok for _, ok, _ in checks) / len(checks)
    have = _tokens(code)
    mine = [s for s in tree.body if s not in given and s not in imports]
    need = _features(ast.Module(mine, []))
    short = len(need) < 3  # bài chỉ toàn A[1:4, 1:3]: không có từ khóa nào, tính theo tên biến phải gán
    if short:
        need |= {s.targets[0].id for s in mine if isinstance(s, ast.Assign) and isinstance(s.targets[0], ast.Name)}
    alike = len(need & have) / len(need)
    ratio = passed + (1 - passed) * 0.6 * alike
    if alike < 0.2 and not short:  # vd chép thẳng kết quả của đề vào biến
        ratio = min(ratio, 0.5)
        if passed == 1:
            notes.append("Kết quả đúng nhưng bài gần như không có cách làm (chép kết quả?), nên chỉ được khoảng một nửa số điểm.")
    names = {a.asname or a.name for s in imports for a in s.names}
    quen = sorted(n for n in names & have if not re.search(rf"\bimport\b[^\n]*\b{n}\b", code))
    if quen:
        notes.append("Quên import: " + ", ".join(quen) + " (không trừ điểm).")
    nham = _go_nham(code, q, need) if sua and passed < 1 else {}
    if nham:
        r = cham(re.sub(r"[^\W\d]\w*", lambda m: nham.get(m.group(), m.group()), code), q, False)
        if r["passed"] > passed:
            notes.insert(0, "Có vẻ gõ nhầm tên: " + ", ".join(f"`{a}` → `{b}`" for a, b in sorted(nham.items()))
                         + f". Sửa lại thì đúng {sum(c[1] for c in r['checks'])}/{len(checks)} phép kiểm, nên chỉ trừ nhẹ.")
            ratio = max(ratio, min(0.9, r["ratio"]))
    return {"ratio": round(ratio, 3), "passed": round(passed, 3), "checks": checks, "notes": notes + run_err[:5],
            "missing": sorted(need - have) if passed < 1 else []}


if __name__ == "__main__":
    import json, os, tempfile
    from concurrent.futures import ProcessPoolExecutor
    sys.stdout.reconfigure(encoding="utf-8")
    txt = open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data", "questions.js"), encoding="utf-8").read()
    qs = [q for q in json.loads(txt[txt.index("=") + 1:].strip().rstrip(";")) if q["type"] == "code"]
    os.chdir(tempfile.mkdtemp())  # có bài ghi file .csv ra thư mục hiện tại
    by = {q["id"]: q for q in qs}
    bad = 0
    with ProcessPoolExecutor(4) as ex:
        full, empty = ex.map(cham, [q["solution"] for q in qs], qs), ex.map(cham, [""] * len(qs), qs)
        for q, a, b in zip(qs, full, empty):
            if a["ratio"] != 1 or b["ratio"] != 0 or not a["checks"] or a["notes"]:
                bad += 1
                print("✗", q["id"], a["ratio"], b["ratio"], a["notes"], [c for c in a["checks"] if not c[1]])
    print(f"Lời giải mẫu 100%, bài trống 0%: {len(qs) - bad}/{len(qs)} câu")

    # Bài viết tay có lỗi: [id, bài làm, tỷ lệ thấp nhất, cao nhất]
    power = "def make_power(power)\n    def inner(x):\n        return x ** power\n    return inner\n"
    keo = by["code_keo_abc"]["solution"]
    ps = by["code_oop_phanso"]["solution"]
    for ten, id, code, lo, hi in [
        ("thiếu dấu hai chấm", "code_ch2s_make_power", power, 1, 1),
        ("quên return hàm con", "code_ch2s_make_power", "def make_power(power):\n    def inner(x):\n        return x ** power\n", 0.4, 0.69),
        ("print thay cho return", "code_keo_loc", "def loc_so_luong(D, n):\n    for k, v in D.items():\n        if v > n:\n            print(k)\n", 0.2, 0.69),
        ("câu a sai, b và c đúng", "code_keo_abc", keo.replace("int(ls[2])", "ls[2]"), 0.7, 0.94),
        ("quên import math", "code_oop_phanso", ps.replace("import math", ""), 1, 1),
        ("một phương thức sai cú pháp", "code_oop_phanso", ps.replace("return PHANSO(self.mau, self.tu)", "return PHANSO(self.mau, self.tu"), 0.7, 0.99),
        ("lặp vô hạn", "code_ch2_apply_n", "def apply_n_times(func, value, n):\n    while True:\n        value = func(value)\n    return value\n", 0.1, 0.5),
        ("chép kết quả", "code_ch2s_temps", "f_list = [82.4, 87.8, 95.0, 84.2, 98.6, 91.4]\nnong = [35, 37, 33]\ngiam_dan = [37, 35, 33, 31, 29, 28]", 0.4, 0.5),
        ("viết cách khác", "code_dem_tan_suat", "def dem_tan_suat(s):\n    ds = s.lower().split()\n    return {w: ds.count(w) for w in ds}\n", 1, 1),
        ("return ngoài hàm", "code_keo_loc", by["code_keo_loc"]["solution"] + "\nreturn res", 1, 1),
        ("gõ nhầm tên thuộc tính", "code_oop_complex", by["code_oop_complex"]["solution"].replace("imag=0", "iamg=0"), 0.9, 0.9),
        ("gõ nhầm reverse", "code_keo_sapxep", by["code_keo_sapxep"]["solution"].replace("reverse", "reserve"), 0.9, 0.9),
        ("dùng nhầm hàm có thật không phải gõ nhầm", "code_keo_sapxep", by["code_keo_sapxep"]["solution"].replace("float(", "round("), 0.3, 0.69),
        ("sai cú pháp vẫn chỉ ra dòng", "code_keo_sapxep", by["code_keo_sapxep"]["solution"].replace("[1])", "[1]"), 0.4, 0.69),
        ("không phải code", "code_oop_phanso", "em chưa kịp làm (((", 0, 0.1),
        ("lạc đề", "code_oop_phanso", "x = 5\nprint(x)", 0, 0.1),
    ]:
        r = cham(code, by[id])
        ok = lo <= r["ratio"] <= hi
        bad += not ok
        print("✓" if ok else "✗", ten, r["ratio"], r["notes"], [c for c in r["checks"] if not c[1]][:2])
    sys.exit(bad > 0)
