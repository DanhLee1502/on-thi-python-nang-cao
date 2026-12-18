"""Chạy mọi khối ```python đứng ngay trước "**Kết quả khi chạy:**" + khối ```text, so output thật với khối text.
   python -X utf8 check_md.py <file.md> [-v]
Các khối python đứng trước trong cùng chương (## N.) được chạy trước (không in) để khối sau dùng lại biến.
Cũng kiểm bảng markdown: mọi hàng cùng số ô với hàng tiêu đề."""
import re, subprocess, sys, os, tempfile
p = sys.argv[1]; L = open(p, encoding="utf-8").read().split("\n")
bad = n = 0; i = 0; prior = []
def cells(r): return len(re.split(r"(?<!\\)\|", r.strip().strip("|")))
while i < len(L):
    if L[i].startswith("|") and (i == 0 or not L[i-1].startswith("|")):
        j = i; w = cells(L[i])
        while j < len(L) and L[j].startswith("|"):
            if cells(L[j]) != w: bad += 1; print(f"BẢNG lệch số ô, dòng {j+1}: {L[j][:80]}")
            j += 1
        i = j; continue
    if L[i].startswith("## "): prior = []
    if L[i].strip() == "```python":
        j = i + 1
        while L[j].strip() != "```": j += 1
        code = "\n".join(L[i+1:j]); k = j + 1
        while k < len(L) and not L[k].strip(): k += 1
        if k < len(L) and L[k].strip().startswith("**Kết quả khi chạy"):
            k += 1
            while not L[k].strip(): k += 1
            if L[k].strip().startswith("```"):
                m = k + 1
                while L[m].strip() != "```": m += 1
                exp = [x.rstrip() for x in L[k+1:m]]; n += 1
                prog = "import io,contextlib\nG={'__name__':'__main__'}\nfor s in %r:\n    try:\n        with contextlib.redirect_stdout(io.StringIO()): exec(s,G)\n    except BaseException: pass\nexec(%r,G)\n" % (prior, code)
                r = subprocess.run([sys.executable, "-X", "utf8", "-c", prog], capture_output=True, text=True, encoding="utf-8", cwd=tempfile.gettempdir(), timeout=120)
                got = [x.rstrip() for x in r.stdout.rstrip("\n").split("\n")]
                if r.returncode != 0:
                    err = r.stderr.strip().split("\n")[-1]
                    got = [x for x in got if x] + [err]
                    ok = [x for x in exp if x.strip()][-1:] == [err] or err.split(":")[0] in " ".join(exp[-2:])
                    ok = ok and got[:-1] == [x for x in exp if x][:len(got)-1]
                else: ok = got == exp
                if not ok:
                    bad += 1; print(f"KHÁC, khối python dòng {i+1}:\n  chạy thật: {got}\n  file ghi:  {exp}")
                elif "-v" in sys.argv: print("ok dòng", i+1)
                j = m
        prior.append(code)
        i = j + 1; continue
    i += 1
print(f"{n} khối có kết quả, {bad} lỗi")
sys.exit(1 if bad else 0)
