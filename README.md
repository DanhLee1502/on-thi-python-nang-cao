# Web ôn thi cuối kỳ – Lập trình Python nâng cao

Web chạy hoàn toàn trên máy, không cần server. Chỉ cần mạng khi chạy thử hoặc chấm câu viết code.

## Cách mở

Double-click `index.html`, trang sẽ mở trong Chrome, Edge hoặc Firefox.

- Tiến trình được lưu trong trình duyệt bằng localStorage, key `pyexam_progress_v1`. Đóng rồi mở lại vẫn còn. Mở web ở hai tab cùng lúc thì tab nào bị tab kia lưu đè sẽ ngừng lưu và hiện dải nhắc tải lại.
  Phải mở bằng **cùng một trình duyệt** thì mới thấy tiến trình cũ.
- Muốn chuyển sang máy hoặc trình duyệt khác: vào **Cài đặt → Xuất JSON**, sang chỗ mới thì **Nhập JSON**.
- Nút **▶ Chạy thử** và phần **chấm bài viết code** tải Pyodide từ CDN nên cần mạng. Không có mạng thì nút Chạy thử tự ẩn, chấm bài thì báo lỗi và cho chấm lại; bài làm vẫn được giữ.

Phím tắt: `Ctrl+Enter` để nộp hoặc chấm, `Esc` để đóng hộp thoại. Trong editor, `Tab` chèn 4 dấu cách, `Enter` giữ nguyên thụt lề của dòng trên.

## Bản trên mạng

Web được đăng ở **https://danhlee1502.github.io/on-thi-python-nang-cao/** (GitHub Pages, repo công khai `DanhLee1502/on-thi-python-nang-cao`, nhánh `main`, thư mục gốc). Trang có thẻ `noindex` nên Google không lập chỉ mục; chỉ người có link mới mở được.

Cập nhật sau khi sửa: build và verify như trên, rồi trong thư mục `web_on_thi` chạy `git add -A`, `git commit -m "..."`, `git push`. Khoảng 1 phút sau trang tự cập nhật.

Tiến trình trên bản mạng lưu trong trình duyệt theo tên miền, tách riêng với bản mở bằng file trên máy. Muốn chuyển thì dùng Xuất/Nhập JSON.

## Cấu trúc

```
index.html            khung trang, điều hướng bằng hash (#/dashboard, #/day/3, #/q/tr_slide13, #/exam, #/traps, #/settings)
css/style.css         giao diện sáng/tối
js/app.js             router và các trang
js/storage.js         localStorage, xuất/nhập JSON, reset
js/grader.js          chấm tracing (chuẩn hóa, set_lines) và điền khuyết
js/editor.js          editor: số dòng, Tab, giữ thụt lề, tắt gợi ý
js/highlight.js       tô màu Python
js/pyodide-runner.js  chạy thử và gọi bộ chấm
data/src/*.json       NGUỒN câu hỏi ← sửa ở đây: trace.json, code.json, mcq_fill.json (đợt 1);
                      bs_ch1_ch2.json, bs_ch3.json, bs_ch4_ch5_ch6.json, bs_ch8.json (đợt 2);
                      de_2.json, de_3.json, de_4.json (đề thi thử soạn sẵn)
data/questions.js     sinh tự động từ data/src  (đừng sửa tay)
data/lessons.js       sinh tự động từ ../TONG_HOP_ON_THI.md  (đừng sửa tay)
tools/build_data.py   sinh questions.js và lessons.js
tools/cham_bai.py     bộ chấm tự động câu viết code (build nhúng vào data/cham_bai.js)
tools/verify_questions.py  chạy thật mọi câu và so với đáp án
```

## Thêm hoặc sửa câu hỏi

1. Mở file phù hợp trong `data/src/` và thêm một object vào mảng JSON. Thêm tracing vào `trace.json`, bài viết code vào `code.json`, trắc nghiệm và điền khuyết vào `mcq_fill.json`.
2. Mọi câu đều có các trường chung:
   - `id`: không trùng, theo dạng `tr_…`, `code_…`, `mcq_…`, `fill_…`;
   - `type`: `trace`, `code`, `mcq` hoặc `fill`;
   - `topic`: một trong `kieu_du_lieu`, `dict_string`, `bien`, `hof`, `tuan_tu`, `oop`, `numpy`, `pandas`;
   - `day`: 1–14, câu sẽ nằm ở đợt này;
   - `title`, `difficulty` (1–3; **3 = câu khó**, thi thử chỉ rút tối đa 1 câu khó/đề), `source` (bắt đầu bằng "Tự soạn" hoặc "TONG_HOP" thì tính là tự soạn, còn lại là bài của thầy), `explanation` (giải thích chi tiết; viết `` `code` `` để hiện thành code). Câu trọng tâm viết theo khuôn: dòng `Ý chính:` → `Theo dõi từng lệnh:` (câu tracing) hoặc `Cách làm:` + `Chạy thử với ví dụ:` (bài code), ngay sau là một bảng kiểu markdown (`| a | b |`, dấu `|` trong ô viết `\|`) → `⚠ Dễ sai:` → `Ghi nhớ:`. Với câu tracing, cột cuối của bảng đặt tên `In ra`; `verify_questions.py` so các ô `` `...` `` trong cột đó với `expected` theo đúng thứ tự.

   Các trường riêng của từng loại:

   ```js
   // trace: để expected = "" rồi chạy --fill, công cụ sẽ chạy Python thật và điền vào
   { "type": "trace", "code": "a = [1]\nb = a\nb.append(2)\nprint(a)", "expected": "", "set_lines": [] }
   // set_lines: chỉ số (từ 0) các dòng output có in set → chấm không phân biệt thứ tự phần tử

   // code: test_code chạy SAU solution; dùng assert để kiểm tra
   { "type": "code", "prompt": "Đề bài…", "solution": "def f(): …", "timeMinutes": 10,
     "rubric": ["Có return", "…"], "test_code": "assert f() == 1" }

   // mcq: answer là chỉ số (từ 0) của đáp án đúng
   { "type": "mcq", "question": "…", "options": ["A", "B", "C", "D"], "answer": 1 }

   // fill: question có đúng một ô ____ ; khi chấm sẽ bỏ hết khoảng trắng
   { "type": "fill", "question": "def f():\n    ____\n    count += 1", "accept": ["nonlocal count"] }
   ```

   Nếu code in ra lỗi, ví dụ `UnboundLocalError`, thì `expected` gồm các dòng in ra trước khi lỗi, cộng thêm một dòng tên lỗi.
3. Build lại và kiểm tra, chạy trong thư mục `web_on_thi`:

   ```
   python -X utf8 tools/verify_questions.py --fill               # điền expected còn trống, build lại, rồi kiểm tra
   python -X utf8 tools/verify_questions.py --fill --only bs_ch3.json   # chỉ điền + kiểm tra câu của 1 file nguồn
   python -X utf8 tools/build_data.py                            # chỉ build lại (cũng sinh lại lessons.js)
   python -X utf8 tools/verify_questions.py                      # chỉ kiểm tra
   ```

   `verify_questions.py` kiểm tra cấu trúc từng câu, chạy code của mọi câu `trace` rồi so với `expected` theo cùng quy tắc với web, và chạy `solution + test_code` của mọi câu `code`. Kết quả phải là **PASS 100%**. Cần Python 3 có cài `numpy`, `pandas` và `markdown-it-py` (`pip install markdown-it-py`). `build_data.py` dùng markdown-it theo chuẩn CommonMark, để danh sách và khối code nằm trong khung "💡 Giải thích" của `TONG_HOP_ON_THI.md` hiện đúng.

## Quy tắc chấm tracing

- Bỏ khoảng trắng ở đầu và cuối mỗi dòng.
- Gộp nhiều dấu cách thành một; bỏ khoảng trắng đệm sau `[` và trước `]`, kiểu NumPy in.
- Bỏ các dòng trống ở cuối. Coi `\r\n` như `\n`.
- Với dòng nằm trong `set_lines`, so tập phần tử: `{1, 2, 10}` và `{1, 10, 2}` đều tính đúng.
- So từng dòng một: dòng đúng tô xanh, dòng sai tô đỏ.

## Thi thử

Mỗi đề 6 câu: 2 câu tracing (2 điểm/câu), cùng 1 HOF, 1 OOP, 1 dict/string và 1 NumPy/Pandas (1,5 điểm/câu), tổng thang 10. Thời gian 90 phút, hết giờ thì tự nộp. Có hai loại đề:
- **Đề ngẫu nhiên**: rút trong **bộ Trọng tâm**. Tracing gồm 1 câu kiểu dữ liệu/dict/string và 1 câu quản lý biến (đúng slide ôn tập 12), chỉ lấy câu in ra từ 3 dòng. Câu code ưu tiên **bài của thầy**, không lấy bài dài hơn 25 phút; mỗi đề **tối đa 1 câu khó** (`difficulty: 3`).
- **Đề soạn sẵn**: các câu có trường `"exam": "<tên đề>"` trong `data/src` (hiện có "Đề số 2" tự soạn; "Đề số 3" và "Đề số 4" đổi số liệu từ bài của thầy, gốc ghi ở `source`), xếp theo thứ tự trong file. Các câu này không thuộc ngân hàng: không hiện trong danh sách, không vào đề ngẫu nhiên. Thêm đề mới thì thêm một file như vậy, đủ 6 câu theo thứ tự trên, `day` để 13.

Đề phải tự đủ dữ kiện: cho sẵn công thức và ví dụ kết quả, như slide 16 của thầy.

Cách chấm điểm (`Grader.gradeSoft` và `BANDS` trong `js/app.js`):
- Câu tracing: ghép dòng theo thứ tự nên thiếu hoặc thừa một dòng không làm sai các dòng sau; dòng chỉ sai trình bày (dấu nháy, dấu phẩy, hoa/thường) được nửa điểm của dòng; tổng làm tròn lên 0,25. Trang luyện từng câu vẫn chấm chặt như cũ.
- Câu code (cả ở trang luyện từng câu): chấm tự động bằng `tools/cham_bai.py`, người dùng không tick gì. Bộ chấm chạy từng `assert` trong `test_code` độc lập, cộng thêm điểm cách làm khi chạy sai, rồi xếp vào 5 mức 1,5 – 1,25 – 1 – 0,5 – 0. `rubric` chỉ để đọc.
- Sau khi sửa bộ chấm hoặc `test_code`: build rồi chạy `python tools/cham_bai.py` (lời giải mẫu phải 100%, bài trống 0%).

Lịch sử các lần thi hiện ở Dashboard và trang Thi thử, có nút **Làm lại** đúng đề đó.

## Bộ Trọng tâm

Thêm ngày 17/12/2026 vì 256 câu là quá nhiều so với thời gian ôn. Bộ Trọng tâm có **151 câu**: 43 bài viết code (khoảng 8 giờ theo `timeMinutes`, so với 21 giờ của cả 101 bài), 92 câu tracing và 16 câu điền khuyết. Trắc nghiệm không thuộc bộ này vì đề thi là tự luận.

- Bộ lọc ở mỗi đợt mặc định là **Trọng tâm**; bấm **Tất cả** để thấy mọi câu (câu trọng tâm có nhãn riêng).
- Tiến độ đợt, điều kiện "Hoàn thành đợt" (80%), số liệu Dashboard và đề thi thử đều tính trên bộ Trọng tâm.
- Câu ngoài bộ vẫn làm được và vẫn lưu kết quả; câu sai nào cũng hiện ở "Ôn lại câu sai" (danh sách này không có lọc Trọng tâm).

Dòng "bài tập trọng tâm khoảng … giờ" ở đầu mỗi đợt là ước lượng: bài code tính theo `timeMinutes`, mỗi câu tracing 3 phút, mỗi câu điền khuyết 1 phút; chưa tính thời gian đọc lý thuyết.

Danh sách nằm ở đầu `tools/build_data.py`: `CORE_CODE` (id các bài viết code được chọn) và `NOT_CORE` (câu tracing bị loại). Sửa hai tập đó rồi build lại; không thêm trường `core` vào `data/src`.

Cách chọn bài viết code, dựa trên slide ôn tập của thầy (đề 90 phút, 5 dạng câu, bài mẫu "kẹo"):
- bỏ bài trùng ý với bài đã giữ (ví dụ `apply_n_times` có ở cả slide lẫn bài tập chương 2);
- bỏ bài tổng hợp dài 20–30 phút, lớn hơn nhiều so với một câu thi khoảng 15 phút; riêng các bài OOP của TH5 và bài ôn tập slide chương 2 vẫn giữ dù dài 18–35 phút;
- bỏ nội dung không có trong slide ôn tập 4–10: docstring, `zip_longest`, `deque`, `@property`, `@classmethod`, `@abstractmethod`, pivot/melt, merge, SF Salaries (cần file CSV).

Hai tiêu chí đầu là nhận định khi soạn, thầy không nói được bỏ. Muốn ôn sát chữ thầy hơn thì thêm id vào `CORE_CODE`.

## Đợt 2

Bổ sung 94 câu theo `../BAN_GIAO_BO_SUNG.md` mục 2, lấy đề từ `../PHU_LUC_BAI_TAP.md`. Tổng hiện có **256 câu**: 101 code, 95 tracing, 44 trắc nghiệm, 16 điền khuyết. `verify_questions.py` PASS 256/256. 162 câu cũ giữ nguyên `id`, tiến trình đã lưu không bị ảnh hưởng.

| Chương | File nguồn | Câu mới |
|---|---|---|
| 1 – Giới thiệu (slide) | `bs_ch1_ch2.json` | 4 code, 1 trace |
| 2 – HOF (slide + bài tập 1–4, 10, 11, 19, 20) | `bs_ch1_ch2.json` | 16 code, 4 trace |
| 3 – Tuần tự (slide + bài tập 1–3, 5–7, 9, 12, 13, 15–17) | `bs_ch3.json` | 20 code, 6 trace, 1 mcq |
| 4 – Quản lý biến (slide) | `bs_ch4_ch5_ch6.json` | 3 code, 2 trace |
| 5 – OOP (slide) | `bs_ch4_ch5_ch6.json` | 1 code, 5 trace, 3 mcq |
| 6 – NumPy (slide + bài tập 1, 7, 8) | `bs_ch4_ch5_ch6.json` | 4 code, 3 trace, 1 mcq |
| 8 – Pandas (slide, PM2.5 bài 1–10, SF Salaries) | `bs_ch8.json` | 12 code, 7 trace, 1 mcq |

Thêm trên web: bộ lọc **Trọng tâm / Tất cả / Bài của thầy / Tự soạn** ở trang mỗi đợt và "Ôn lại câu sai", nhãn nguồn trên mỗi thẻ câu hỏi.

**Bài chưa làm:** không có — mọi dòng trong bảng mục 2 đều đã có câu. Phần vẽ (matplotlib) của "Bài tập pandas 2" được bỏ theo phạm vi thi.

**Chỗ lệch giữa đề và chạy thật (đã ghi trong `explanation` của câu):**
- PM2.5 bài 1: đề ghi 3 giá trị PM2.5 không hợp lệ, chạy thật ra 2 (`-999` và `"NA"`).
- Chương 1 slide 154: `round(29.625, 2)` ra `29.62` (số thực nhị phân), không phải 29.63.
- SF Salaries "Chief": `str.contains("chief", case=False)` ra 627; cách tách theo dấu cách của notebook gốc ra 477.
- Bài tập chương 3 – Bài 1: đề không nói rõ "chênh lệch" tính thế nào; lời giải dùng tổng 6 giờ đầu trừ tổng 6 giờ cuối (ghi rõ trong đề).
- SF Salaries: lời giải đọc `Salaries.csv`; `test_code` dùng mẫu 11 dòng trích từ file thật, đáp án số trên file đầy đủ ghi trong `explanation`.

## Giao diện

Bản thiết kế lại lần 3 (16/12/2026). Phong cách theo trang Hostinger AI Website Builder và LadiPage: tím chàm kèm gradient, thẻ dạng kính mờ nhẹ đặt trên nền có hai mảng màu rất nhạt, bo góc nhẹ (thẻ 10px, nút 8px). Toàn giao diện phóng 110% (`html { zoom: 1.1 }`). Nền chế độ sáng là xám xanh dịu (#E7E9F3) chứ không trắng tinh, để bớt chói. Ảnh chụp 8 màn hình × sáng/tối ở `BAN_GIAO_THIET_KE/anh_thiet_ke_v3/`.

**Font:** chữ thường dùng Be Vietnam Pro (4 độ đậm 400/500/600/700), code dùng JetBrains Mono. Cả hai nằm sẵn trong `fonts/` (subset latin, latin-ext, vietnamese) nên chạy offline qua file://. Giấy phép SIL OFL 1.1, xem `fonts/OFL-BeVietnamPro.txt` và `fonts/OFL-JetBrainsMono.txt`. Nếu font không tải được thì trình duyệt dùng Segoe UI → Arial / Consolas.

**Cỡ chữ** (đã tính phóng 110%): thân bài khoảng 18px; nhãn, nút, chữ phụ 15–17px. Chữ nhỏ nhất khoảng 14px, chỉ dùng cho tiêu đề nhóm viết hoa trong sidebar và nhãn trên thẻ số liệu. Chữ phụ đậm 500 để không bị mảnh.

**Màu:** biến CSS trong `:root` (sáng) và `[data-theme="dark"]` (tối). Tỷ lệ tương phản tính theo WCAG; chữ phải ≥ 4,5:1, viền ô nhập ≥ 3:1. Thẻ kính trong suốt nên màu nền thật nằm giữa "thẻ" và "nền trang" trong bảng.

| Cặp màu | Sáng | Tối |
|---|---|---|
| Chữ / thẻ | #14152B / #F3F4F9 16,31:1 | #F3F3FB / #1A1B37 15,15:1 |
| Chữ / nền trang | #14152B / #E7E9F3 14,80:1 | #F3F3FB / #11122A 16,63:1 |
| Chữ phụ / nền trang | #535772 / #E7E9F3 5,83:1 | #B5B7D2 / #11122A 9,33:1 |
| Màu nhấn / thẻ | #673DE6 / #F3F4F9 5,65:1 | #A99EFF / #1A1B37 7,18:1 |
| Chữ trên nút chính, đầu gradient | #FFFFFF / #673DE6 6,20:1 | #11122A / #8B6CFF 4,97:1 |
| Chữ trên nút chính, cuối gradient | #FFFFFF / #2238D6 8,06:1 | #11122A / #5A74FF 4,70:1 |
| Viền ô nhập / thẻ | #767A94 / #F3F4F9 3,84:1 | #7A7DA3 / #1A1B37 4,21:1 |
| Đúng | #17633A / #E3F1E7 6,25:1 | #7FD3A1 / #18302A 7,85:1 |
| Sai | #A52A31 / #FAE6E3 5,88:1 | #F3A2A2 / #3A2427 7,18:1 |
| Cảnh báo | #744600 / #FBEFD2 7,02:1 | #F0C878 / #352D1D 8,57:1 |
| Chú thích code / nền code | #5B6068 / #EEF0F7 5,56:1 | #9AA3AE / #14152F 6,98:1 |

**Thay đổi:**
- `css/style.css`: lớp nền ở đầu file, phía dưới là các khối ghi đè theo từng lần chỉnh (ghi chú "Demo v3 → v5d"); khối sau thắng khối trước.
- `fonts/`: thêm Be Vietnam Pro, bỏ IBM Plex Sans (không còn dùng).
- `index.html`: màu `theme-color` theo nền mới.
- `js/app.js`, chỉ sửa thuộc tính, không đổi logic:
  - thêm `aria-live="polite"` cho vùng kết quả chấm, kết quả rubric, số kết quả tìm kiếm và thông báo cài đặt;
  - thêm `translate="no"` cho khối code, để Google Dịch không dịch code.
- Không sửa `data/` hay `tools/`. Hợp đồng DOM, phím tắt và key localStorage `pyexam_progress_v1` giữ nguyên.
- Đã kiểm tra:
  - `python -X utf8 tools/verify_questions.py` ra PASS 256/256;
  - console không có lỗi khi mở qua file://;
  - chấm tracing: thừa dấu cách vẫn đúng, sai 1 dòng chỉ tô đỏ dòng đó;
  - editor: số dòng khớp code (cùng font, cỡ chữ và line-height);
  - rubric, trắc nghiệm, điền khuyết, thi thử 6 câu và đồng hồ 90:00 hoạt động;
  - chế độ tối được lưu lại;
  - ở 1440×900 và 1366×768 không có cuộn ngang, không có chữ tràn.
- Có tôn trọng `prefers-reduced-motion`.
- Bản trước lần 3 (CSS, `index.html`, `js/app.js`, font Plex) được lưu ở `BAN_GIAO_THIET_KE/sao_luu_giao_dien_lan2/`. Muốn quay về thì chép các file đó đè lại chỗ cũ. Bản trước lần 2 vẫn ở `BAN_GIAO_THIET_KE/style_cu_truoc_thiet_ke_lai_lan2.css`.

Khi trình duyệt báo offline lúc mở câu viết code, nút Chạy thử được ẩn. Tính năng tùy chọn này vẫn cần Pyodide từ CDN khi có mạng.
