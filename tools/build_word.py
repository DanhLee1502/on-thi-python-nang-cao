"""Gộp mọi kiến thức (bản tóm tắt) và bài viết code trọng tâm thành 1 file Word + 1 file PDF, đặt ở thư mục Ôn thi cuối kỳ.

    python -X utf8 tools/build_word.py          bản đầy đủ (cần Microsoft Word để cập nhật mục lục và xuất PDF)
    python -X utf8 tools/build_word.py nhanh    bản ôn nhanh, từ data/src/on_nhanh.md
"""
import glob, itertools, os, re, sys
import build_data as b
from docx import Document
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from pygments.lexers import PythonLexer
from pygments.token import Token

OUT = os.path.join(os.path.dirname(b.ROOT), "TONG_HOP_KIEN_THUC_PYTHON")
NAVY, RED, STAR = RGBColor(0x1F, 0x3A, 0x5F), RGBColor(0xB0, 0x2A, 0x1E), RGBColor(0xD9, 0x8E, 0x04)
CODE_COLORS = [(Token.Comment, "1B7A3D"), (Token.Keyword, "1F4FBF"), (Token.Operator.Word, "1F4FBF"),
               (Token.Literal.String, "A0401C"), (Token.Name.Decorator, "7A3E9D"), (Token.Literal.Number, "7A3E9D")]
WIDTH = 17.5  # cm, bề ngang phần chữ (A4 trừ lề 1,75 cm mỗi bên)


def el(tag, **attrs):
    e = OxmlElement(tag)
    for k, v in attrs.items():
        e.set(qn("w:" + k), str(v))
    return e


def set_font(style, name, size, color=None, bold=None):
    f = style.font
    f.name, f.size, f.bold, f.italic = name, Pt(size), bold, False
    if color is not None:
        f.color.rgb = color
    rf = style.element.get_or_add_rPr().get_or_add_rFonts()
    for a in list(rf.attrib):
        del rf.attrib[a]
    for a in ("ascii", "hAnsi", "eastAsia", "cs"):
        rf.set(qn("w:" + a), name)


def setup():
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    s.left_margin = s.right_margin = Cm(1.75)
    s.top_margin = s.bottom_margin = Cm(1.8)
    st = d.styles
    set_font(st["Normal"], "Calibri", 11)
    st["Normal"].element.get_or_add_rPr().append(el("w:lang", val="vi-VN"))
    st["Normal"].paragraph_format.space_after = Pt(4)
    st["Normal"].paragraph_format.line_spacing = 1.08
    for name, size, before, after in (("Title", 24, 0, 4), ("Heading 1", 19, 0, 8), ("Heading 2", 14.5, 16, 5), ("Heading 3", 12, 11, 3)):
        set_font(st[name], "Calibri", size, NAVY, True)
        pf = st[name].paragraph_format
        pf.space_before, pf.space_after, pf.keep_with_next = Pt(before), Pt(after), True
    st["Heading 1"].paragraph_format.page_break_before = True
    for name in ("List Bullet", "List Bullet 2", "List Number"):
        st[name].paragraph_format.space_after = Pt(2)
    c = st.add_style("Code", WD_STYLE_TYPE.PARAGRAPH)
    c.base_style = st["Normal"]
    set_font(c, "Consolas", 9)
    c.element.get_or_add_rPr().append(el("w:noProof"))
    c.paragraph_format.space_before, c.paragraph_format.space_after = Pt(4), Pt(8)
    c.paragraph_format.line_spacing = 1.0
    c.paragraph_format.left_indent = Cm(0.25)
    ppr = c.element.get_or_add_pPr()
    bd = el("w:pBdr")
    bd.append(el("w:left", val="single", sz=18, space=6, color="8FB3DE"))
    ppr.insert_element_before(bd, "w:shd", "w:tabs", "w:spacing", "w:ind", "w:jc")
    ppr.insert_element_before(el("w:shd", val="clear", color="auto", fill="F4F6F9"), "w:tabs", "w:spacing", "w:ind", "w:jc")
    p = s.footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    field(p, "PAGE")
    cp = d.core_properties
    cp.title, cp.author, cp.comments = "Tổng hợp kiến thức Python nâng cao", "", ""
    return d


def field(p, code, placeholder="1"):
    for kind in ("begin", None, "separate", "text", "end"):
        r = p.add_run()
        if kind is None:
            t = el("w:instrText")
            t.set(qn("xml:space"), "preserve")
            t.text = code
            r._r.append(t)
        elif kind == "text":
            r.text = placeholder
        else:
            r._r.append(el("w:fldChar", fldCharType=kind))


def text(p, s, bold=None, italic=None, color=None):
    for part in re.split(r"(⭐)", s):
        if part == "⭐":
            r = p.add_run("★")
            r.font.name, r.font.color.rgb, r.bold = "Segoe UI Symbol", STAR, False
        elif part:
            r = p.add_run(part)
            r.bold, r.italic = bold, italic
            if color is not None:
                r.font.color.rgb = color


def code_span(p, s, bold=None):
    heading = p.style.name.startswith("Heading")
    r = p.add_run(s)
    r.font.name, r.bold = "Consolas", bold
    r.font.size = Pt(p.style.font.size.pt - 1 if heading else 9.5)
    rpr = r._r.get_or_add_rPr()
    rpr.append(el("w:noProof"))
    if not heading:
        rpr.append(el("w:shd", val="clear", color="auto", fill="EEF1F5"))


def inline(p, tok, bold=None):
    kids, color = tok.children, None
    # "Dễ sai:" đứng đầu đoạn: tô đỏ để lướt là thấy
    if "".join(k.content for k in kids[:3]).startswith("Dễ sai"):
        color = RED
        p.paragraph_format.keep_with_next = True
    b_, i_ = bold, None
    for k in kids:
        if k.type == "text":
            text(p, k.content, b_, i_, color if b_ else None)
        elif k.type == "code_inline":
            code_span(p, k.content, b_)
        elif k.type in ("strong_open", "strong_close"):
            b_ = True if k.type == "strong_open" else bold
        elif k.type in ("em_open", "em_close"):
            i_ = True if k.type == "em_open" else None
        elif k.type == "softbreak":
            p.add_run(" ")
        elif k.type == "hardbreak":
            p.add_run().add_break()
        else:
            raise SystemExit(f"chưa hỗ trợ: {k.type} {k.content!r}")


def code_block(d, src, indent=0):
    src = src.rstrip("\n").expandtabs(4)
    p = d.add_paragraph(style="Code")
    if indent:
        p.paragraph_format.left_indent = Cm(0.25 + indent)
    p.paragraph_format.keep_together = src.count("\n") < 26  # khối dài hơn nửa trang thì cho ngắt trang
    for tt, val in PythonLexer(stripnl=False, ensurenl=False).get_tokens(src):
        color = next((c for t, c in CODE_COLORS if tt in t), None)
        for i, piece in enumerate(val.split("\n")):
            if i:
                p.add_run().add_break()
            if piece:
                r = p.add_run(piece)
                if color:
                    r.font.color.rgb = RGBColor.from_string(color)
                if tt in Token.Comment and "→" in piece:
                    r.bold = True


def new_number_list(d):
    """Danh sách đánh số mới bắt đầu lại từ 1."""
    numbering = d.part.numbering_part.element
    base = d.styles["List Number"].element.pPr.numPr.numId.val
    num = numbering.add_num(next(n for n in numbering.num_lst if n.numId == base).abstractNumId.val)
    num.add_lvlOverride(0).add_startOverride(1)
    return num.numId


def table(d, toks):
    rows = []
    for t in toks:
        if t.type == "tr_open":
            rows.append([])
        elif t.type == "inline":
            rows[-1].append(t)
    ncol = len(rows[0])
    longest = [min(max(len(r[c].content) for r in rows), 55) + 4 for c in range(ncol)]
    word = [max(len(w) for r in rows for w in r[c].content.split() or [""]) for c in range(ncol)]
    need = [max(l, w + 3, 7) for l, w in zip(longest, word)]
    widths = [WIDTH * n / sum(need) for n in need]
    tb = d.add_table(rows=len(rows), cols=ncol, style="Table Grid")
    tb.autofit = False
    borders = el("w:tblBorders")
    for side in ("top", "left", "bottom", "right", "insideH", "insideV"):
        borders.append(el("w:" + side, val="single", sz=4, space=0, color="C3CBD6"))
    tb._tbl.tblPr.append(borders)
    for g, w in zip(tb._tbl.tblGrid.gridCol_lst, widths):
        g.w = Cm(w)
    for ri, row in enumerate(rows):
        trpr = tb.rows[ri]._tr.get_or_add_trPr()
        trpr.append(el("w:cantSplit"))
        if ri == 0:
            trpr.append(el("w:tblHeader"))
        for ci, tok in enumerate(row):
            cell = tb.cell(ri, ci)
            cell.width = Cm(widths[ci])
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.keep_with_next = ri < len(rows) - 1 and (ri == 0 or len(rows) <= 10)
            inline(p, tok, bold=True if ri == 0 else None)
            if ri == 0:
                cell._tc.get_or_add_tcPr().append(el("w:shd", val="clear", color="auto", fill="DCE7F5"))
    d.add_paragraph().paragraph_format.space_after = Pt(2)


def markdown(d, md):
    toks, i, lists, first = b._MD.parse(md), 0, [], False
    while i < len(toks):
        t = toks[i]
        if t.type == "heading_open":
            inline(d.add_paragraph(style=f"Heading {int(t.tag[1]) - 1}"), toks[i + 1])  # ## → Heading 1
            i += 2
        elif t.type in ("bullet_list_open", "ordered_list_open"):
            lists.append(new_number_list(d) if t.type[0] == "o" else None)
        elif t.type in ("bullet_list_close", "ordered_list_close"):
            lists.pop()
        elif t.type == "list_item_open":
            first = True
        elif t.type == "inline":
            if lists and first:
                p = d.add_paragraph(style="List Number" if lists[-1] else "List Bullet" if len(lists) == 1 else "List Bullet 2")
                if lists[-1]:
                    p._p.get_or_add_pPr().get_or_add_numPr().get_or_add_numId().val = lists[-1]
            else:
                p = d.add_paragraph()
                if lists:
                    p.paragraph_format.left_indent = Cm(0.63 * len(lists))
                if t.content.endswith(":"):
                    p.paragraph_format.keep_with_next = True
            inline(p, t)
            first = False
        elif t.type == "fence":
            code_block(d, t.content, 0.63 * len(lists))
        elif t.type == "table_open":
            end = next(j for j in range(i, len(toks)) if toks[j].type == "table_close")
            table(d, toks[i:end])
            i = end
        elif t.type not in ("paragraph_open", "paragraph_close", "list_item_close", "hr"):
            raise SystemExit(f"chưa hỗ trợ: {t.type}")
        i += 1


# Dòng code nằm trong đề bài: lệnh gán, import/def/class/@, dòng thụt lề hoặc ngoặc đóng của lệnh nhiều dòng
CODE_LINE = re.compile(r"^(?!.*\.$)(?:\s+(?!- )\S|[A-Za-z_][\w.]*(?:\[[^\]]*\])? = \S|import |from \w+ import|def |class \w+.*:$|@\w|[)\]}]+$)")


def plain(d, s, label):
    """Đề bài / ý chính: chữ thường, chỉ hiểu `code`, gạch đầu dòng và dòng code (không qua Markdown để giữ nguyên __init__)."""
    for is_code, grp in itertools.groupby((ln for ln in s.split("\n") if ln.strip()), lambda ln: bool(CODE_LINE.match(ln))):
        if is_code:
            code_block(d, "\n".join(grp))
            continue
        for line in grp:
            m = re.match(r"^\s*- (.*)", line)
            p = d.add_paragraph(style="List Bullet" if m else None)
            p.paragraph_format.space_after = Pt(2)
            if label:
                text(p, label + " ", bold=True)
                label = None
            for j, part in enumerate(re.split(r"`([^`]+)`", m.group(1) if m else line)):
                code_span(p, part) if j % 2 else text(p, part)


def traps(md):
    """15 bẫy: giữ câu nêu bẫy và dòng "Viết đúng"; phần vì sao đã có trong các mục 1–7."""
    out = re.findall(r"^\d+\. (.+)\n(?: +- Vì sao[^\n]*\n)? +- (Viết đúng: [^\n]+)", md, flags=re.M)
    assert len(out) == 15, f"tách được {len(out)}/15 bẫy"
    return "## 10. 15 bẫy hay gặp – đọc lại trước khi vào phòng thi\n\n" + "\n".join(
        f"{n}. {a}\n    - {v.replace('Viết đúng:', '**Viết đúng:**')}" for n, (a, v) in enumerate(out, 1))


GROUPS = [("kieu_du_lieu dict_string", "Bài \"kẹo\", dict và chuỗi (mục 1, 8)"), ("hof", "Hàm bậc cao, closure, decorator (mục 2)"),
          ("tuan_tu", "Iterable, iterator, generator (mục 3)"), ("bien", "Quản lý biến (mục 4)"), ("oop", "OOP (mục 5)"),
          ("numpy", "NumPy (mục 6)"), ("pandas", "Pandas (mục 7)")]


def build():
    d = setup()
    secs = b.split_sections(open(b.MD, encoding="utf-8").read())
    short = {}
    for path in sorted(glob.glob(os.path.join(b.ROOT, "data", "src", "tom_tat", "*.md"))):
        short |= b.split_sections(open(path, encoding="utf-8").read())
    assert short.keys() == secs.keys() - {"0", "10", "11"}, "tom_tat thiếu/thừa mục"
    qs = b.load_src()
    core = [q for q in qs if q["id"] in b.CORE_CODE]
    must = {i for c in b.build_crash(qs) for i in c["ids"]}

    d.add_paragraph("Tổng hợp kiến thức Python nâng cao", style="Title")
    p = d.add_paragraph()
    text(p, "Ôn thi cuối kỳ 28/12/2026: tự luận, đề đóng, 90 phút, viết code tay. "
            "Mục có dấu ⭐ là phần cần cho 8 điểm, học trước. Trong code, phần sau ")
    code_span(p, "# →")
    text(p, " là kết quả in ra.")
    text(d.add_paragraph(), "Mục lục", bold=True, color=NAVY)
    field(d.add_paragraph(), 'TOC \\o "1-2" \\h \\z \\u', "Bấm chuột phải → Update Field để hiện mục lục")

    markdown(d, secs["0"].replace("Bạn phải **viết code tay**", "Phải **viết code tay**"))
    for k in sorted(short, key=lambda k: [int(x) for x in k.split(".")]):
        markdown(d, short[k])
    markdown(d, traps(secs["10"]))
    cap_toc = open(os.path.join(b.ROOT, "data", "src", "cap_toc.md"), encoding="utf-8").read()
    markdown(d, cap_toc[cap_toc.index("### Trước khi vào phòng thi"):])

    text(d.add_paragraph(style="Heading 1"), f"11. {len(core)} bài viết code có lời giải")
    text(d.add_paragraph(), "Che phần lời giải, viết tay ra giấy trước rồi mới so. Bài có ⭐ làm trước.")
    done = 0
    for topics, name in GROUPS:
        text(d.add_paragraph(style="Heading 2"), name)
        for q in (q for q in core if q["topic"] in topics.split()):
            done += 1
            p = d.add_paragraph(style="Heading 3")
            text(p, f"Bài {done}. {q['title']}" + (" ⭐" if q["id"] in must else ""))
            p = d.add_paragraph()
            p.paragraph_format.keep_with_next = True
            text(p, q["source"], italic=True, color=RGBColor(0x5C, 0x66, 0x72))
            plain(d, q["prompt"], "Đề:")
            plain(d, re.sub(r"^Ý chính:\s*", "", q["explanation"]).split("\n")[0], "Ý chính:")
            code_block(d, q["solution"])
    assert done == len(core), f"mới đưa vào {done}/{len(core)} bài"
    d.save(OUT + ".docx")
    print(f"{len(short)} mục tóm tắt, 15 bẫy, {done} bài code")


def build_quick(out):
    d = setup()
    h1 = d.styles["Heading 1"].paragraph_format  # bản ngắn: các phần nối tiếp nhau, không sang trang mới
    h1.page_break_before, h1.space_before = False, Pt(16)
    d.styles["Heading 1"].font.size = Pt(16)
    d.styles["Heading 2"].font.size, d.styles["Heading 2"].paragraph_format.space_before = Pt(12.5), Pt(10)
    d.core_properties.title = "Python nâng cao: ôn nhanh trước giờ thi"
    d.add_paragraph("Python nâng cao: ôn nhanh trước giờ thi", style="Title")
    p = d.add_paragraph()
    text(p, "Trong code, phần sau ")
    code_span(p, "# →")
    text(p, " là kết quả in ra. Che phần đó, tự đoán, rồi mới so.")
    markdown(d, open(os.path.join(b.ROOT, "data", "src", "on_nhanh.md"), encoding="utf-8").read())
    d.save(out + ".docx")


def export(out):
    import win32com.client
    w = win32com.client.DispatchEx("Word.Application")  # phiên Word riêng, không đụng cửa sổ Word đang mở
    try:
        w.Visible, w.DisplayAlerts = False, 0
        doc = w.Documents.Open(out + ".docx")
        if doc.TablesOfContents.Count:
            doc.TablesOfContents(1).Update()
        doc.Save()
        doc.ExportAsFixedFormat(out + ".pdf", 17, CreateBookmarks=1)
        print("số trang:", doc.ComputeStatistics(2))
        doc.Close(False)
    finally:
        w.Quit()


if __name__ == "__main__":
    if sys.argv[1:] == ["nhanh"]:
        out = os.path.join(os.path.dirname(OUT), "ON_NHANH_PYTHON")
        build_quick(out)
        export(out)
    else:
        build()
        export(OUT)
