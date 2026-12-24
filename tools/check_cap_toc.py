"""Chạy thật mọi khối code trong data/src/cap_toc.md, so output với các chú thích "# → ...".

    python -X utf8 tools/check_cap_toc.py
"""
import os, re, subprocess, sys

P = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data", "src", "cap_toc.md")
bad = n = 0
for code in re.findall(r"```python\n(.*?)```", open(P, encoding="utf-8").read(), re.S):
    exp = [e.rstrip() for e in re.findall(r"# → (.*)", code)]
    r = subprocess.run([sys.executable, "-X", "utf8", "-c", code], capture_output=True, text=True, encoding="utf-8")
    got = r.stdout.splitlines()
    n += 1
    if r.returncode or got != exp:
        bad += 1
        print("KHÁC:", code.splitlines()[:2], r.stderr[-300:])
        print("  chạy thật:", got, "\n  file ghi: ", exp)
print(f"{n} khối, {bad} lỗi")
sys.exit(bool(bad))
