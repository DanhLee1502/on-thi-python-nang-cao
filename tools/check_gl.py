"""Kiểm định dạng file từ điển.  python -X utf8 check_gl.py <file.md> [file2.md ...]
Nhiều file thì kiểm cả chuỗi trùng giữa các file."""
import re, sys
def parse(path):
    out, cur = [], None
    for ln, line in enumerate(open(path, encoding="utf-8").read().replace("\r\n", "\n").split("\n"), 1):
        if line.startswith("## "):
            cur = {"title": line[3:].strip(), "code": [], "text": [], "muc": "", "body": [], "ln": ln, "head": True, "file": path}
            out.append(cur); continue
        if cur is None: continue
        if cur["head"]:
            m = re.match(r"^(code|text|muc):\s*(.*)$", line)
            if m:
                k, v = m.groups()
                if k == "code": cur["code"] += re.findall(r"`([^`]+)`", v)
                elif k == "text": cur["text"] += [x.strip() for x in v.split(";") if x.strip()]
                else: cur["muc"] = v.strip()
                continue
            cur["head"] = False
        cur["body"].append(line)
    return out
if __name__ == "__main__":
    bad, seen, n = 0, {}, 0
    for p in sys.argv[1:]:
        for e in parse(p):
            n += 1
            where = f"{p.replace(chr(92), '/').split('/')[-1]}:{e['ln']} {e['title'][:40]}"
            def err(msg):
                global bad; bad += 1; print("LỖI", where, "-", msg)
            if not e["code"] and not e["text"]: err("không có code: hay text:")
            body = "\n".join(e["body"]).strip("\n")
            if e["body"] and e["body"][0].strip(): err("thiếu dòng trống giữa khai báo và thân mục")
            if len(body) < 120: err("thân mục quá ngắn")
            if len(e["body"]) > 45: err(f"thân mục dài {len(e['body'])} dòng (tối đa khoảng 40)")
            if re.search(r"^#{1,6} ", body, flags=re.M) and not re.search(r"```[\s\S]*?^#", body, flags=re.M): err("có tiêu đề # trong thân mục")
            if "—" in body or "\t" in body: err("có gạch ngang dài hoặc tab")
            for t in e["code"]:
                if t in ("(", ")", "[", "]", "{", "}", ":", ",", "."): err(f"chuỗi code không hợp lệ: {t}")
            for kind in ("code", "text"):
                for t in e[kind]:
                    key = (kind, t if kind == "code" else t.lower())
                    if key in seen: err(f"chuỗi {kind} trùng: {t!r} (đã có ở {seen[key]})")
                    else: seen[key] = where
    print(f"{n} mục, {bad} lỗi"); sys.exit(1 if bad else 0)
