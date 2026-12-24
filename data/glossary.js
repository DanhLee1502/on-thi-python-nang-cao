// File sinh tự động bởi tools/build_data.py từ data/src/glossary/*.md – sửa ở đó rồi build lại
window.GLOSSARY = [
 {
  "id": 0,
  "title": "<code>if</code>: chạy một khối lệnh khi điều kiện đúng",
  "code": [
   "if"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>if</code> hỏi Python &quot;điều kiện này có đúng không&quot;. Đúng thì chạy khối thụt lề bên dưới, sai thì bỏ qua khối đó.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\">đầu dòng <code>if x &gt; 0:</code></td>\n<td class=\"w\">câu lệnh rẽ nhánh</td>\n</tr>\n<tr>\n<td><code>a if đk else b</code></td>\n<td class=\"w\">chọn một trong hai giá trị (toán tử 3 ngôi)</td>\n</tr>\n<tr>\n<td class=\"w\"><code>[x for x in L if x &gt; 0]</code></td>\n<td class=\"w\">bộ lọc: chỉ giữ phần tử thỏa điều kiện</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Điều kiện không cần là <code>True</code>/<code>False</code>. Python tự xét giá trị đó là đúng hay sai: <code>0</code>, <code>&quot;&quot;</code>, <code>[]</code>, <code>None</code> là sai (falsy), còn lại là đúng.</li>\n<li>Cuối dòng <code>if</code> bắt buộc có <code>:</code>. Các dòng thuộc khối phải thụt vào bằng nhau.</li>\n<li>Nhiều <code>if</code> rời nhau thì Python xét từng cái, có thể chạy nhiều khối. Chuỗi <code>if/elif</code> thì dừng ở nhánh đúng đầu tiên.</li>\n</ul>\n<pre><code class=\"language-python\">x = 15\nif x &gt; 10:\n    print(&quot;lớn&quot;)\nif x &gt; 5:              # if rời: vẫn được xét\n    print(&quot;vừa&quot;)\nL = []\nif L:                  # list rỗng là sai\n    print(&quot;có phần tử&quot;)\nprint(&quot;hết&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">lớn\nvừa\nhết\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>if x = 5:</code> (một dấu bằng): lỗi <code>SyntaxError</code>. So sánh phải dùng <code>==</code>.</li>\n<li>Dùng hai <code>if</code> rời khi ý là &quot;chỉ một nhánh&quot;: cả hai khối cùng chạy như ví dụ trên. Dùng <code>elif</code>.</li>\n</ul>\n"
 },
 {
  "id": 1,
  "title": "<code>elif</code>: &quot;nếu không thì xét tiếp điều kiện này&quot;",
  "code": [
   "elif"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>elif</code> là viết tắt của &quot;else if&quot;. Nó chỉ được xét khi mọi điều kiện phía trên nó đều sai.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python xét <code>if</code>, rồi từng <code>elif</code> từ trên xuống. Gặp điều kiện đúng đầu tiên thì chạy khối đó và bỏ qua toàn bộ phần còn lại, kể cả <code>else</code>.</li>\n<li>Vì vậy thứ tự các nhánh quyết định kết quả: tới được một <code>elif</code> nghĩa là các điều kiện trên đã sai.</li>\n<li><code>elif</code> phải đứng ngay sau một khối <code>if</code> hoặc <code>elif</code>, thẳng cột với <code>if</code>. Có bao nhiêu <code>elif</code> cũng được.</li>\n</ul>\n<pre><code class=\"language-python\">d = 9\nif d &gt;= 8:\n    print(&quot;Giỏi&quot;)\nelif d &gt;= 6.5:    # cũng đúng nhưng không được xét\n    print(&quot;Khá&quot;)\nif d &gt;= 6.5:            # đổi thứ tự hai điều kiện\n    print(&quot;Khá&quot;)\nelif d &gt;= 8:\n    print(&quot;Giỏi&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">Giỏi\nKhá\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đặt điều kiện rộng (<code>d &gt;= 6.5</code>) trước điều kiện hẹp (<code>d &gt;= 8</code>): nhánh hẹp không bao giờ chạy.</li>\n<li>Viết <code>else if</code> như C/Java: Python báo <code>SyntaxError</code>, phải viết <code>elif</code>.</li>\n</ul>\n"
 },
 {
  "id": 2,
  "title": "<code>else</code>: nhánh chạy khi các điều kiện trên đều sai",
  "code": [
   "else"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>else</code> không có điều kiện. Nó là &quot;trường hợp còn lại&quot;.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>sau <code>if</code> / <code>elif</code></td>\n<td class=\"w\">chạy khi mọi điều kiện phía trên đều sai</td>\n</tr>\n<tr>\n<td><code>a if đk else b</code></td>\n<td class=\"w\">giá trị lấy khi điều kiện sai</td>\n</tr>\n<tr>\n<td>sau <code>for</code> / <code>while</code></td>\n<td class=\"w\">chạy khi vòng lặp chạy hết, không bị <code>break</code></td>\n</tr>\n<tr>\n<td>sau <code>try</code> / <code>except</code></td>\n<td class=\"w\">chạy khi khối <code>try</code> không có lỗi</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>else</code> luôn kết thúc bằng <code>:</code> và không kèm điều kiện nào.</li>\n<li><code>else</code> của vòng lặp: Python nhớ vòng lặp có bị <code>break</code> không. Không bị <code>break</code> thì chạy <code>else</code>, bị <code>break</code> thì bỏ qua.</li>\n</ul>\n<pre><code class=\"language-python\">for x in [1, 3, 5]:\n    if x % 2 == 0:\n        print(&quot;có số chẵn&quot;, x)\n        break\nelse:\n    print(&quot;không có số chẵn&quot;)\nn = 4\nprint(&quot;chẵn&quot; if n % 2 == 0 else &quot;lẻ&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">không có số chẵn\nchẵn\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>else x &gt; 5:</code>: lỗi <code>SyntaxError</code>. Cần điều kiện thì dùng <code>elif</code>.</li>\n<li>Tưởng <code>else</code> của <code>for</code> chạy &quot;khi vòng lặp không chạy lần nào&quot;. Nó chạy khi vòng lặp không bị <code>break</code>. Đổi list ở trên thành <code>[1, 4]</code> thì in <code>có số chẵn 4</code> và không in dòng <code>else</code>.</li>\n</ul>\n"
 },
 {
  "id": 3,
  "title": "Toán tử 3 ngôi: chọn một trong hai giá trị trên một dòng",
  "code": [],
  "text": [
   "toán tử 3 ngôi",
   "toán tử ba ngôi",
   "biểu thức điều kiện"
  ],
  "muc": "1.2",
  "day": 1,
  "html": "<p>Dạng <code>A if điều_kiện else B</code> là một <code>if/else</code> viết gọn thành một giá trị.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python tính <code>điều_kiện</code> trước. Đúng thì tính và trả về <code>A</code>, sai thì tính và trả về <code>B</code>. Vế không được chọn không được tính.</li>\n<li>Bắt buộc có <code>else</code>. Kết quả là một giá trị nên gán được, in được, đặt trong comprehension được.</li>\n<li>Đọc từ giữa ra: &quot;lấy <code>A</code> nếu đúng, không thì lấy <code>B</code>&quot;.</li>\n</ul>\n<pre><code class=\"language-python\">pm25 = 40\nlabel = &quot;High&quot; if pm25 &gt; 35 else &quot;Normal&quot;\nprint(label)\npm25 = 35                        # đổi dữ liệu: đúng ở biên\nprint(&quot;High&quot; if pm25 &gt; 35 else &quot;Normal&quot;)\nL = [3, -1, 4]\nprint([x if x &gt; 0 else 0 for x in L])\nprint([x for x in L if x &gt; 0])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">High\nNormal\n[3, 0, 4]\n[3, 4]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>&quot;High&quot; if pm25 &gt; 35</code> mà thiếu <code>else</code>: lỗi <code>SyntaxError</code>.</li>\n<li>Trong comprehension, <code>if ... else</code> đứng trước <code>for</code> là đổi giá trị (giữ đủ 3 phần tử). <code>if</code> đứng sau <code>for</code> là lọc (bỏ phần tử). Hai chỗ đặt cho hai kết quả khác nhau như hai dòng cuối.</li>\n</ul>\n"
 },
 {
  "id": 4,
  "title": "<code>for</code>: lặp qua từng phần tử của một dãy",
  "code": [
   "for"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>for x in dãy:</code> lấy lần lượt từng phần tử của <code>dãy</code>, gán vào tên <code>x</code>, rồi chạy khối bên dưới một lần cho mỗi phần tử.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\">đầu dòng <code>for x in L:</code></td>\n<td>vòng lặp</td>\n</tr>\n<tr>\n<td><code>[... for x in L]</code></td>\n<td class=\"w\">phần lặp của comprehension</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>x</code> là tên tự đặt. Mỗi lượt Python gán lại <code>x</code> bằng phần tử kế tiếp. Duyệt chuỗi được từng ký tự, duyệt dict được từng key.</li>\n<li><code>for a, b in dãy:</code> thì mỗi phần tử được mở ra (unpack) vào <code>a</code> và <code>b</code> theo vị trí.</li>\n<li>Hết vòng lặp, tên <code>x</code> vẫn còn và giữ giá trị của lượt cuối.</li>\n</ul>\n<pre><code class=\"language-python\">for ch in &quot;abc&quot;:\n    print(ch, end=&quot; &quot;)\nprint()\nD = {&quot;x&quot;: 1, &quot;y&quot;: 2}\nfor k in D:\n    print(k, D[k])\nfor i in range(3):\n    pass\nprint(&quot;i sau vòng lặp:&quot;, i)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">a b c\nx 1\ny 2\ni sau vòng lặp: 2\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gán <code>x = x * 2</code> trong thân vòng lặp rồi tưởng list đổi theo. <code>x</code> chỉ là tên tạm, list giữ nguyên. Muốn đổi thì tạo list mới hoặc gán <code>L[i] = ...</code>.</li>\n<li>Thêm hay xóa phần tử của chính list đang duyệt: vòng lặp bỏ sót phần tử. Duyệt trên bản sao <code>L[:]</code> hoặc tạo list mới.</li>\n</ul>\n"
 },
 {
  "id": 5,
  "title": "<code>while</code>: lặp chừng nào điều kiện còn đúng",
  "code": [
   "while"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>while điều_kiện:</code> kiểm tra điều kiện, đúng thì chạy thân một lượt, rồi quay lại kiểm tra tiếp.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Điều kiện được kiểm tra trước mỗi lượt. Sai ngay từ đầu thì thân không chạy lần nào.</li>\n<li>Trong thân phải có lệnh làm điều kiện tới lúc sai (như <code>n += 1</code>), nếu không vòng lặp chạy mãi.</li>\n<li>Dùng <code>while</code> khi không biết trước số lượt. Biết trước số lượt hoặc duyệt một dãy thì dùng <code>for</code>.</li>\n</ul>\n<pre><code class=\"language-python\">n = 0\nwhile n &lt; 3:\n    n += 1\n    print(&quot;lượt&quot;, n)\nprint(&quot;sau vòng:&quot;, n)\nk = 10\nwhile k &lt; 3:              # sai ngay từ đầu\n    print(&quot;không bao giờ in&quot;)\nprint(&quot;k =&quot;, k)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">lượt 1\nlượt 2\nlượt 3\nsau vòng: 3\nk = 10\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>n += 1</code>: điều kiện luôn đúng, chương trình treo.</li>\n<li>Đếm sai số lượt: <code>n</code> dừng ở <code>3</code> vì lúc <code>n</code> là <code>3</code> thì <code>3 &lt; 3</code> sai. Lượt cuối in <code>lượt 3</code> vì <code>n += 1</code> chạy trước <code>print</code>.</li>\n</ul>\n"
 },
 {
  "id": 6,
  "title": "<code>break</code>: thoát hẳn vòng lặp",
  "code": [
   "break"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>break</code> dừng vòng lặp ngay lập tức. Các lệnh còn lại của lượt đó và mọi lượt sau đều không chạy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>break</code> chỉ thoát vòng lặp gần nhất chứa nó. Ở vòng lặp lồng nhau, vòng ngoài vẫn chạy tiếp.</li>\n<li>Vòng lặp bị <code>break</code> thì phần <code>else</code> của vòng lặp (nếu có) bị bỏ qua.</li>\n<li><code>break</code> chỉ dùng được trong <code>for</code> hoặc <code>while</code>.</li>\n</ul>\n<pre><code class=\"language-python\">for i in range(3):\n    for j in range(3):\n        if j == 1:\n            break              # chỉ thoát vòng j\n        print(i, j)\nprint(&quot;xong&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">0 0\n1 0\n2 0\nxong\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>break</code> thoát cả hai vòng. Ở ví dụ, vòng <code>i</code> vẫn chạy đủ 3 lượt, chỉ vòng <code>j</code> dừng ở <code>j == 1</code>.</li>\n<li>Nhầm <code>break</code> với <code>continue</code>: <code>continue</code> chỉ bỏ một lượt.</li>\n</ul>\n"
 },
 {
  "id": 7,
  "title": "<code>continue</code>: bỏ phần còn lại của lượt này, sang lượt kế",
  "code": [
   "continue"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>continue</code> nhảy ngay về đầu vòng lặp để xét phần tử kế tiếp. Vòng lặp không dừng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Các lệnh đứng sau <code>continue</code> trong lượt đó bị bỏ qua.</li>\n<li>Với <code>for</code>, lượt kế lấy phần tử tiếp theo. Với <code>while</code>, Python quay lại kiểm tra điều kiện.</li>\n<li>Hay dùng để &quot;bỏ qua dữ liệu xấu&quot;: gặp giá trị không hợp lệ thì <code>continue</code>.</li>\n</ul>\n<pre><code class=\"language-python\">tong = 0\nfor x in [5, -2, 7, -1]:\n    if x &lt; 0:\n        continue           # bỏ số âm, xét số tiếp\n    tong += x\nprint(tong)\ntong = 0\nfor x in [5, -2, 7, -1]:\n    if x &lt; 0:\n        break              # đổi thành break: dừng hẳn ở -2\n    tong += x\nprint(tong)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">12\n5\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Trong <code>while</code>, đặt <code>continue</code> trước lệnh tăng biến đếm (<code>n += 1</code>): lệnh tăng bị bỏ qua, vòng lặp chạy mãi.</li>\n</ul>\n"
 },
 {
  "id": 8,
  "title": "<code>in</code>: &quot;có nằm trong không&quot; và một phần của <code>for</code>",
  "code": [
   "in",
   "not in"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>in</code> có hai vai trò, tùy chỗ đứng.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>for x in dãy:</code></td>\n<td class=\"w\">lấy lần lượt từng phần tử (cú pháp của <code>for</code>)</td>\n</tr>\n<tr>\n<td class=\"w\"><code>x in L</code>, <code>x in t</code>, <code>x in S</code></td>\n<td class=\"w\"><code>True</code> nếu có phần tử bằng <code>x</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>&quot;ab&quot; in &quot;cabd&quot;</code></td>\n<td class=\"w\"><code>True</code> nếu là chuỗi con liền nhau</td>\n</tr>\n<tr>\n<td><code>k in D</code></td>\n<td class=\"w\">chỉ kiểm tra key, không kiểm tra value</td>\n</tr>\n<tr>\n<td><code>x not in L</code></td>\n<td class=\"w\">ngược lại của <code>x in L</code></td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phép <code>in</code> trả về <code>True</code> hoặc <code>False</code>, so từng phần tử bằng <code>==</code>.</li>\n<li>Với dict, muốn kiểm tra value thì viết <code>x in D.values()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(3 in [1, 2, 3], &quot;ac&quot; in &quot;abc&quot;, &quot;bc&quot; in &quot;abc&quot;)\nD = {&quot;oreo&quot;: 5}\nprint(&quot;oreo&quot; in D, 5 in D, 5 in D.values())\nprint(2 not in {1, 2})\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True False True\nTrue False True\nFalse\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>5 in D</code> tìm trong value: nó tìm trong key nên ra <code>False</code>.</li>\n<li>Tưởng <code>&quot;ac&quot; in &quot;abc&quot;</code> là <code>True</code>: chuỗi con phải liền nhau.</li>\n</ul>\n"
 },
 {
  "id": 9,
  "title": "<code>not</code>: đảo đúng thành sai, sai thành đúng",
  "code": [
   "not"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>not x</code> trả về <code>True</code> nếu <code>x</code> được coi là sai, và <code>False</code> nếu <code>x</code> được coi là đúng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>not</code> luôn trả về đúng <code>True</code> hoặc <code>False</code>, khác với <code>and</code>, <code>or</code> (trả về một trong hai vế).</li>\n<li><code>not</code> được tính sau phép so sánh: <code>not a == b</code> nghĩa là <code>not (a == b)</code>.</li>\n<li><code>not in</code> và <code>is not</code> là toán tử riêng, đọc liền: <code>x not in L</code>, <code>x is not None</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(not 0, not &quot;&quot;, not [1], not None)\nL = []\nif not L:\n    print(&quot;list rỗng&quot;)\nprint(not 1 == 2)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True True False True\nlist rỗng\nTrue\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>!x</code> như C/Java: lỗi <code>SyntaxError</code>. Python dùng chữ <code>not</code>.</li>\n<li>Với mảng NumPy phải dùng <code>~</code> thay cho <code>not</code>.</li>\n</ul>\n"
 },
 {
  "id": 10,
  "title": "<code>and</code>: đúng khi cả hai vế đúng",
  "code": [
   "and"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>x and y</code> dùng để ghép hai điều kiện: cả hai đúng thì kết quả mới đúng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python xét <code>x</code> trước. <code>x</code> sai thì trả về luôn <code>x</code>, không tính <code>y</code>. <code>x</code> đúng thì trả về <code>y</code>.</li>\n<li>Vì vậy kết quả là một trong hai vế, không luôn là <code>True</code>/<code>False</code>: <code>2 and 5</code> ra <code>5</code>, <code>0 and 5</code> ra <code>0</code>.</li>\n<li>Thứ tự ưu tiên: <code>not</code> trước, rồi <code>and</code>, rồi <code>or</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(True and False, 3 &gt; 1 and 2 &gt; 1)\nprint(2 and 5, 0 and 5, [] and 5)\nx = 0\nprint(x != 0 and 10 / x &gt; 1)   # vế sau không chạy\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">False True\n5 0 []\nFalse\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>0 and 5</code> ra <code>False</code>. <code>and</code> trả về chính vế làm nó dừng, ở đây là <code>0</code>.</li>\n<li>Dùng <code>and</code> với mảng NumPy hoặc cột pandas: lỗi <code>ValueError</code>. Phải dùng <code>&amp;</code> và đặt ngoặc quanh từng điều kiện.</li>\n</ul>\n"
 },
 {
  "id": 11,
  "title": "<code>or</code>: đúng khi ít nhất một vế đúng",
  "code": [
   "or"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>x or y</code> đúng khi <code>x</code> đúng hoặc <code>y</code> đúng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python xét <code>x</code> trước. <code>x</code> đúng thì trả về luôn <code>x</code>, không tính <code>y</code>. <code>x</code> sai thì trả về <code>y</code>.</li>\n<li>Hay dùng để đặt giá trị dự phòng: <code>ten or &quot;Ẩn danh&quot;</code> lấy <code>&quot;Ẩn danh&quot;</code> khi <code>ten</code> rỗng.</li>\n<li>Mỗi vế là một điều kiện riêng. <code>x == 1 or 2</code> nghĩa là <code>(x == 1) or 2</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(0 or 5, &quot;&quot; or &quot;mặc định&quot;, 3 or 5)\nten = &quot;&quot;\nprint(ten or &quot;Ẩn danh&quot;)\nprint(True or 1 / 0)          # vế sau không chạy\nx = 5\nprint(x == 1 or 2)            # bẫy: là (x == 1) or 2\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">5 mặc định 3\nẨn danh\nTrue\n2\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>if x == 1 or 2:</code> để hỏi &quot;x là 1 hoặc 2&quot;. Vế <code>2</code> luôn đúng nên <code>if</code> luôn chạy. Viết đúng: <code>x == 1 or x == 2</code>, hoặc <code>x in (1, 2)</code>.</li>\n</ul>\n"
 },
 {
  "id": 12,
  "title": "Short-circuit: <code>and</code>/<code>or</code> dừng sớm, bỏ qua vế sau",
  "code": [],
  "text": [
   "short-circuit",
   "đánh giá tắt"
  ],
  "muc": "1.1",
  "day": 1,
  "html": "<p>Short-circuit (đánh giá tắt) là việc <code>and</code>, <code>or</code> ngừng tính ngay khi đã biết kết quả, không chạy vế sau.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>and</code> dừng ở vế sai đầu tiên. <code>or</code> dừng ở vế đúng đầu tiên. Kết quả là chính giá trị ở chỗ dừng.</li>\n<li>Không dừng sớm được thì kết quả là vế cuối cùng.</li>\n<li>Dùng để chặn lỗi: đặt điều kiện an toàn đứng trước, như <code>x != 0 and 10 / x &gt; 1</code>.</li>\n</ul>\n<pre><code class=\"language-python\">def f(v):\n    print(&quot;tính&quot;, v)\n    return v\nprint(f(0) and f(1))\nprint(f(2) or f(3))\nprint(f(0) or f(4))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">tính 0\n0\ntính 2\n2\ntính 0\ntính 4\n4\n</code></pre>\n<p>Dòng <code>tính 1</code> và <code>tính 3</code> không xuất hiện: hai lần gọi đó bị bỏ qua.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đảo thứ tự thành <code>10 / x &gt; 1 and x != 0</code>: vế chia chạy trước, <code>x = 0</code> thì lỗi <code>ZeroDivisionError</code>.</li>\n</ul>\n"
 },
 {
  "id": 13,
  "title": "Truthy / falsy: giá trị được coi là đúng hay sai",
  "code": [],
  "text": [
   "truthy",
   "falsy"
  ],
  "muc": "1.1",
  "day": 1,
  "html": "<p>Ở chỗ cần điều kiện (<code>if</code>, <code>while</code>, <code>and</code>, <code>or</code>, <code>not</code>, <code>bool()</code>), Python coi mọi giá trị là &quot;đúng&quot; (truthy) hoặc &quot;sai&quot; (falsy).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Falsy chỉ gồm: <code>False</code>, <code>None</code>, số không (<code>0</code>, <code>0.0</code>), và mọi thứ rỗng (<code>&quot;&quot;</code>, <code>[]</code>, <code>()</code>, <code>{}</code>, <code>set()</code>, <code>range(0)</code>).</li>\n<li>Mọi giá trị khác là truthy, kể cả <code>-1</code>, <code>&quot;0&quot;</code>, <code>&quot; &quot;</code>, <code>[0]</code>.</li>\n<li>Lý do dễ nhớ: &quot;rỗng hoặc bằng không thì là sai&quot;.</li>\n</ul>\n<pre><code class=\"language-python\">for v in [0, -1, &quot;&quot;, &quot;0&quot;, &quot; &quot;, [], [0], None]:\n    print(repr(v), bool(v))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">0 False\n-1 True\n'' False\n'0' True\n' ' True\n[] False\n[0] True\nNone False\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng chuỗi <code>&quot;0&quot;</code> hay <code>&quot;False&quot;</code> là sai: chuỗi có ký tự nào thì là đúng.</li>\n<li>Viết <code>if L == True:</code> để hỏi list có phần tử không: <code>[1] == True</code> là <code>False</code>. Viết <code>if L:</code>.</li>\n</ul>\n"
 },
 {
  "id": 14,
  "title": "<code>def</code>: định nghĩa (tạo) một hàm",
  "code": [
   "def",
   "->"
  ],
  "text": [],
  "muc": "",
  "day": null,
  "html": "<p><code>def tên(tham_số):</code> tạo ra một hàm. Thân hàm chưa chạy lúc này, chỉ chạy mỗi khi bạn gọi <code>tên(...)</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bắt buộc: chữ <code>def</code>, cặp ngoặc <code>()</code> và dấu <code>:</code>, thân thụt lề. Tên hàm và tên tham số là tên tự đặt.</li>\n<li>Gọi hàm thì tham số nhận giá trị của đối số theo vị trí, rồi thân chạy từ trên xuống.</li>\n<li>Hàm không có <code>return</code> thì trả về <code>None</code>.</li>\n<li><code>-&gt; int</code> hay <code>x: int</code> chỉ là ghi chú kiểu cho người đọc. Python không kiểm tra.</li>\n</ul>\n<pre><code class=\"language-python\">def chao(ten):\n    print(&quot;Xin chào&quot;, ten)\nprint(&quot;trước khi gọi&quot;)\nkq = chao(&quot;An&quot;)\nprint(kq)\ndef binh_phuong(x: int) -&gt; int:\n    return x * x\nprint(binh_phuong(2.5))       # ghi int nhưng vẫn nhận 2.5\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">trước khi gọi\nXin chào An\nNone\n6.25\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi hàm ở dòng nằm trên dòng <code>def</code>: lỗi <code>NameError</code>, vì lúc đó hàm chưa được tạo.</li>\n<li>Quên ngoặc: <code>chao</code> là chính cái hàm, <code>chao(&quot;An&quot;)</code> mới là gọi hàm.</li>\n</ul>\n"
 },
 {
  "id": 15,
  "title": "<code>return</code>: kết thúc hàm và trả giá trị về chỗ gọi",
  "code": [
   "return"
  ],
  "text": [],
  "muc": "",
  "day": null,
  "html": "<p><code>return giá_trị</code> dừng hàm ngay lập tức và đưa <code>giá_trị</code> về chỗ đã gọi hàm.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mọi dòng sau <code>return</code> trong lần gọi đó không chạy. <code>return</code> trong vòng lặp cũng thoát luôn cả hàm.</li>\n<li><code>return a, b</code> trả về một tuple <code>(a, b)</code>. Bên ngoài có thể mở ra: <code>q, r = f()</code>.</li>\n<li>Không có <code>return</code>, hoặc <code>return</code> trống, thì hàm trả về <code>None</code>.</li>\n<li><code>print</code> chỉ hiện chữ ra màn hình. <code>return</code> mới đưa giá trị ra để gán hay tính tiếp.</li>\n</ul>\n<pre><code class=\"language-python\">def kiem_tra(n):\n    if n &lt; 0:\n        return &quot;âm&quot;\n    return &quot;không âm&quot;\ndef chia(a, b):\n    return a // b, a % b\nprint(kiem_tra(-3), kiem_tra(0))\nprint(chia(7, 2))\nq, r = chia(7, 2)\nprint(q, r)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">âm không âm\n(3, 1)\n3 1\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Hàm chỉ <code>print</code> kết quả mà không <code>return</code>: <code>x = f()</code> thì <code>x</code> là <code>None</code>.</li>\n<li>Đặt <code>return</code> trong thân <code>for</code> ngay lượt đầu: hàm thoát sau phần tử đầu tiên, các phần tử sau không được xét.</li>\n</ul>\n"
 },
 {
  "id": 16,
  "title": "<code>pass</code>: lệnh không làm gì",
  "code": [
   "pass"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>pass</code> là một lệnh trống. Dùng khi cú pháp bắt buộc phải có một khối lệnh mà bạn chưa muốn viết gì.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Sau <code>if</code>, <code>for</code>, <code>while</code>, <code>def</code>, <code>class</code>... phải có ít nhất một lệnh thụt lề. Chưa có gì để viết thì đặt <code>pass</code>.</li>\n<li><code>pass</code> không nhảy, không thoát. Chương trình chạy tiếp lệnh ngay sau nó.</li>\n<li>Hàm chỉ có <code>pass</code> trả về <code>None</code>.</li>\n</ul>\n<pre><code class=\"language-python\">for i in range(3):\n    if i == 1:\n        pass                # không làm gì, vẫn chạy print\n    print(i)\ndef chua_viet():\n    pass\nprint(chua_viet())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">0\n1\n2\nNone\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>pass</code> với <code>continue</code>. Đổi <code>pass</code> thành <code>continue</code> ở trên thì số <code>1</code> không được in.</li>\n<li>Để khối trống, không có lệnh nào: lỗi <code>IndentationError</code>.</li>\n</ul>\n"
 },
 {
  "id": 17,
  "title": "<code>import</code>, <code>from</code>, <code>as</code>: nạp module và đặt tên",
  "code": [
   "import",
   "from",
   "as"
  ],
  "text": [],
  "muc": "",
  "day": null,
  "html": "<p><code>import</code> nạp một module (một bộ hàm viết sẵn) để dùng trong chương trình.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>import math</code></td>\n<td class=\"w\">gọi qua tên module: <code>math.sqrt(4)</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>import numpy as np</code></td>\n<td class=\"w\">nạp rồi gọi bằng tên ngắn <code>np</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>from math import sqrt</code></td>\n<td class=\"w\">lấy riêng <code>sqrt</code>, gọi thẳng <code>sqrt(4)</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>except ValueError as e</code></td>\n<td class=\"w\"><code>e</code> là tên đặt cho lỗi vừa bắt</td>\n</tr>\n<tr>\n<td class=\"w\"><code>with open(...) as f</code></td>\n<td class=\"w\"><code>f</code> là tên đặt cho thứ vừa mở</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tên sau <code>as</code> là tên tự đặt (<code>np</code>, <code>pd</code> chỉ là quy ước). Sau đó phải gọi bằng đúng tên đó.</li>\n<li><code>from M import x</code> chỉ đưa tên <code>x</code> vào, không đưa tên <code>M</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import math\nfrom math import sqrt\nimport math as m\nprint(math.sqrt(16), sqrt(16), m.pi &gt; 3)\ntry:\n    print(pi)\nexcept NameError as e:\n    print(&quot;NameError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">4.0 4.0 True\nNameError: name 'pi' is not defined\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>import numpy as np</code> rồi gọi <code>numpy.array(...)</code>: lỗi <code>NameError</code>, vì tên được đặt là <code>np</code>.</li>\n<li>Dùng <code>pi</code> trong khi chỉ <code>import math</code>: phải viết <code>math.pi</code>.</li>\n</ul>\n"
 },
 {
  "id": 18,
  "title": "<code>True</code>, <code>False</code>: hai giá trị đúng và sai",
  "code": [
   "True",
   "False"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>True</code> và <code>False</code> là hai giá trị của kiểu <code>bool</code>. Phép so sánh luôn trả về một trong hai.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Viết hoa chữ đầu. <code>true</code>, <code>false</code> là tên không tồn tại.</li>\n<li><code>bool</code> là một loại số nguyên: <code>True</code> bằng <code>1</code>, <code>False</code> bằng <code>0</code>. Vì vậy <code>sum</code> của một list điều kiện chính là số điều kiện đúng.</li>\n</ul>\n<pre><code class=\"language-python\">print(3 &gt; 2, type(True))\nprint(True + True, True == 1)\nprint(sum([5 &gt; 3, 2 &gt; 3, 4 &gt; 3]))\ntry:\n    print(true)\nexcept NameError as e:\n    print(&quot;NameError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True &lt;class 'bool'&gt;\n2 True\n2\nNameError: name 'true' is not defined\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>&quot;True&quot;</code> có nháy: đó là chuỗi, không phải giá trị đúng/sai. <code>&quot;False&quot;</code> vẫn là truthy.</li>\n</ul>\n"
 },
 {
  "id": 19,
  "title": "<code>None</code>: giá trị &quot;không có gì&quot;",
  "code": [
   "None",
   "NoneType"
  ],
  "text": [],
  "muc": "",
  "day": null,
  "html": "<p><code>None</code> là giá trị đặc biệt nghĩa là &quot;không có giá trị&quot;. Kiểu của nó là <code>NoneType</code>, và chỉ có đúng một <code>None</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hàm không <code>return</code> trả về <code>None</code>. Các method sửa tại chỗ như <code>L.sort()</code>, <code>L.append(x)</code>, <code>D.update(...)</code> cũng trả về <code>None</code>.</li>\n<li><code>None</code> là falsy. Kiểm tra bằng <code>x is None</code> (khuyên dùng) hoặc <code>x == None</code>.</li>\n<li><code>print(None)</code> in chữ <code>None</code>.</li>\n</ul>\n<pre><code class=\"language-python\">L = [3, 1]\nkq = L.sort()\nprint(kq, L)\nprint(type(kq).__name__, kq is None)\ntry:\n    kq.append(5)\nexcept AttributeError as e:\n    print(&quot;AttributeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">None [1, 3]\nNoneType True\nAttributeError: 'NoneType' object has no attribute 'append'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>L = L.sort()</code>: <code>L</code> thành <code>None</code>, lệnh sau dùng <code>L</code> thì lỗi <code>AttributeError</code> như trên.</li>\n</ul>\n"
 },
 {
  "id": 20,
  "title": "<code>assert</code>: tự kiểm tra, sai thì dừng chương trình",
  "code": [
   "assert",
   "AssertionError"
  ],
  "text": [],
  "muc": "",
  "day": null,
  "html": "<p><code>assert điều_kiện, &quot;thông báo&quot;</code> nghĩa là &quot;tôi chắc chắn điều kiện này đúng&quot;. Đúng thì không có gì xảy ra. Sai thì Python báo lỗi <code>AssertionError</code> kèm thông báo.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>assert</code> là lệnh, không phải hàm. Phần <code>, &quot;thông báo&quot;</code> có thể bỏ.</li>\n<li>Hay dùng trong bài tập để tự kiểm tra kết quả: <code>assert f(2) == 4</code>.</li>\n<li><code>assert (x == 1)</code> vẫn đúng ý. Nhưng <code>assert (x == 1, &quot;msg&quot;)</code> là assert một tuple, mà tuple có phần tử luôn truthy, nên không bao giờ báo lỗi.</li>\n</ul>\n<pre><code class=\"language-python\">def chia(a, b):\n    assert b != 0, &quot;b phải khác 0&quot;\n    return a / b\nprint(chia(6, 3))\ntry:\n    chia(1, 0)\nexcept AssertionError as e:\n    print(&quot;AssertionError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">2.0\nAssertionError: b phải khác 0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Bọc cả điều kiện và thông báo trong một cặp ngoặc: kiểm tra không còn tác dụng (xem quy tắc 3).</li>\n</ul>\n"
 },
 {
  "id": 21,
  "title": "<code>del</code>: xóa phần tử, cặp key, hoặc tên",
  "code": [
   "del"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>del</code> là lệnh xóa. Nó không trả về giá trị nào.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>del L[i]</code></td>\n<td class=\"w\">xóa phần tử ở vị trí <code>i</code>, phía sau dồn lên</td>\n</tr>\n<tr>\n<td><code>del L[a:b]</code></td>\n<td>xóa cả một đoạn</td>\n</tr>\n<tr>\n<td><code>del D[key]</code></td>\n<td class=\"w\">xóa cặp có key đó; key không có thì <code>KeyError</code></td>\n</tr>\n<tr>\n<td><code>del x</code></td>\n<td class=\"w\">xóa tên <code>x</code>; object vẫn còn nếu tên khác đang trỏ tới</td>\n</tr>\n</tbody>\n</table>\n<pre><code class=\"language-python\">L = [10, 20, 30, 40]\ndel L[1]\nprint(L)\ndel L[0:2]\nprint(L)\nD = {&quot;a&quot;: 1, &quot;b&quot;: 2}\ndel D[&quot;a&quot;]\nprint(D)\nx = [1]\ny = x\ndel x                    # chỉ xóa tên x\nprint(y)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[10, 30, 40]\n[40]\n{'b': 2}\n[1]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>del L[1]</code> (xóa theo vị trí) với <code>L.remove(1)</code> (xóa giá trị 1).</li>\n<li>Viết <code>v = del D[&quot;a&quot;]</code>: lỗi <code>SyntaxError</code>. Cần lấy value khi xóa thì dùng <code>D.pop(&quot;a&quot;)</code>.</li>\n</ul>\n"
 },
 {
  "id": 22,
  "title": "<code>...</code>: dấu ba chấm, chỗ lược bớt",
  "code": [
   "..."
  ],
  "text": [],
  "muc": "",
  "day": null,
  "html": "<p>Trong tài liệu và đề, <code>...</code> thường nghĩa là &quot;phần lược bớt&quot; hoặc &quot;chỗ bạn tự điền&quot;, ví dụ <code>float(input(...))</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bản thân Python cũng hiểu <code>...</code>: đó là một giá trị tên là <code>Ellipsis</code>. Vì vậy <code>...</code> đặt làm thân hàm vẫn chạy, giống <code>pass</code>.</li>\n<li>Khi đọc đề, thay <code>...</code> bằng nội dung thật. Chép nguyên <code>...</code> vào bài thì code vẫn chạy nhưng không làm đúng việc cần làm.</li>\n</ul>\n<pre><code class=\"language-python\">def sau_nay():\n    ...\nprint(sau_nay())\nprint(...)\nx = ...\nprint(x is Ellipsis)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">None\nEllipsis\nTrue\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thấy <code>...</code> trong khối kết quả của tài liệu: đó là chỗ người viết bỏ bớt dòng, không phải Python in ra.</li>\n</ul>\n"
 },
 {
  "id": 23,
  "title": "Thụt lề: cách Python biết lệnh nào thuộc khối nào",
  "code": [
   "IndentationError"
  ],
  "text": [
   "thụt lề",
   "khối lệnh"
  ],
  "muc": "1.2",
  "day": 1,
  "html": "<p>Python không dùng <code>{ }</code> để gom lệnh. Nó nhìn khoảng trắng đầu dòng (thụt lề) để biết lệnh nào nằm trong <code>if</code>, <code>for</code>, <code>def</code>...</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dòng kết thúc bằng <code>:</code> mở ra một khối. Các dòng thuộc khối phải thụt vào bằng nhau, quy ước 4 dấu cách.</li>\n<li>Dòng đầu tiên thụt ít lại (thẳng cột với dòng có <code>:</code>) là đã ra khỏi khối.</li>\n<li>Thụt lệch, hoặc sau <code>:</code> không có dòng thụt nào: lỗi <code>IndentationError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">tong = 0\nfor x in [1, 2, 3]:\n    tong += x\n    print(&quot;trong:&quot;, tong)     # thụt: chạy mỗi lượt\nprint(&quot;ngoài:&quot;, tong)         # không thụt: chạy một lần\ntry:\n    exec(&quot;if True:\\nprint('x')&quot;)\nexcept IndentationError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">trong: 1\ntrong: 3\ntrong: 6\nngoài: 6\nIndentationError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thụt <code>print</code> vào trong <code>for</code> khi chỉ muốn in kết quả cuối: in ra nhiều dòng thay vì một dòng.</li>\n<li><code>return</code> thụt nhầm vào trong vòng lặp: hàm thoát ngay lượt đầu.</li>\n</ul>\n"
 },
 {
  "id": 24,
  "title": "<code>=</code>: gán, dán một tên lên một giá trị",
  "code": [
   "="
  ],
  "text": [],
  "muc": "4.1",
  "day": 3,
  "html": "<p>Một dấu <code>=</code> là phép gán: tính vế phải, rồi dán tên ở vế trái lên kết quả đó.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>x = 5</code></td>\n<td class=\"w\">gán: tên <code>x</code> trỏ tới giá trị <code>5</code></td>\n</tr>\n<tr>\n<td><code>a, b = 1, 2</code></td>\n<td class=\"w\">gán nhiều tên một lúc (unpacking)</td>\n</tr>\n<tr>\n<td class=\"w\"><code>f(sep=&quot;-&quot;)</code>, <code>sorted(L, key=len)</code></td>\n<td class=\"w\">truyền đối số theo tên</td>\n</tr>\n<tr>\n<td><code>def f(n=0):</code></td>\n<td class=\"w\">giá trị mặc định của tham số</td>\n</tr>\n<tr>\n<td><code>x == 5</code> (hai dấu)</td>\n<td class=\"w\">so sánh, không phải gán</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Vế phải được tính xong trước, rồi mới gán. Nên <code>x = x + 1</code> hợp lệ: dùng <code>x</code> cũ để tính, rồi <code>x</code> trỏ sang kết quả mới.</li>\n<li><code>=</code> không sao chép. <code>b = a</code> chỉ cho <code>b</code> trỏ cùng object với <code>a</code>.</li>\n</ul>\n<pre><code class=\"language-python\">x = 5\nx = x + 1\nprint(x)\na = [1, 2]\nb = a                # không copy\nb.append(3)\nprint(a)\na, b = 1, 2\na, b = b, a          # vế phải thành (2, 1) trước\nprint(a, b)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">6\n[1, 2, 3]\n2 1\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>if x = 5:</code> hoặc <code>5 = x</code>: lỗi <code>SyntaxError</code>.</li>\n<li>Tưởng <code>b = a</code> tạo bản sao list: sửa qua <code>b</code> thì <code>a</code> cũng đổi.</li>\n</ul>\n"
 },
 {
  "id": 25,
  "title": "<code>==</code>: so sánh hai giá trị có bằng nhau không",
  "code": [
   "=="
  ],
  "text": [],
  "muc": "4.2",
  "day": 3,
  "html": "<p><code>a == b</code> trả về <code>True</code> nếu hai giá trị bằng nhau, <code>False</code> nếu khác.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>So giá trị, không so kiểu số: <code>3 == 3.0</code> là <code>True</code>. Nhưng chuỗi và số luôn khác nhau: <code>&quot;1&quot; == 1</code> là <code>False</code> (không báo lỗi).</li>\n<li>List, tuple so từng phần tử theo thứ tự. Set và dict không quan tâm thứ tự.</li>\n<li><code>==</code> hỏi &quot;giá trị có bằng không&quot;. <code>is</code> hỏi &quot;có phải cùng một object không&quot;.</li>\n<li>Số thực có sai số nhỏ: <code>0.1 + 0.2 == 0.3</code> là <code>False</code>. Làm tròn trước khi so.</li>\n</ul>\n<pre><code class=\"language-python\">print(3 == 3.0, &quot;1&quot; == 1)\nprint([1, 2] == [1, 2], [1, 2] == [2, 1])\nprint({1, 2} == {2, 1})\nprint(0.1 + 0.2 == 0.3, round(0.1 + 0.2, 2) == 0.3)\na = [1]\nb = [1]\nprint(a == b, a is b)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True False\nTrue False\nTrue\nFalse True\nTrue False\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So <code>input()</code> với số: <code>input()</code> trả về chuỗi nên <code>input() == 5</code> luôn <code>False</code>. Đổi bằng <code>int(...)</code> trước.</li>\n</ul>\n"
 },
 {
  "id": 26,
  "title": "<code>!=</code>: khác nhau",
  "code": [
   "!="
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>a != b</code> là <code>True</code> khi hai giá trị khác nhau. Nó luôn ngược với <code>a == b</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>So theo giá trị giống <code>==</code>: <code>3 != 3.0</code> là <code>False</code> vì <code>3 == 3.0</code>.</li>\n<li><code>x != 5</code> cùng nghĩa với <code>not x == 5</code>.</li>\n<li>Ghép nhiều điều kiện &quot;khác&quot; thì dùng <code>and</code>. <code>x != 1 or x != 2</code> luôn đúng với mọi <code>x</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(3 != 4, 3 != 3.0, &quot;a&quot; != &quot;A&quot;)\nx = 5\nprint(not x == 5, x != 5)\nfor x in [1, 2, 3]:\n    print(x, x != 1 or x != 2, x != 1 and x != 2)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True False True\nFalse False\n1 True False\n2 True False\n3 True True\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>x != 1 or x != 2</code> khi ý là &quot;x không phải 1 cũng không phải 2&quot;. Cột giữa luôn <code>True</code>. Viết <code>and</code>, hoặc <code>x not in (1, 2)</code>.</li>\n</ul>\n"
 },
 {
  "id": 27,
  "title": "<code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>: so sánh lớn nhỏ",
  "code": [
   "<",
   ">",
   "<=",
   ">="
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p>Các phép so sánh lớn nhỏ trả về <code>True</code> hoặc <code>False</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Viết nối được: <code>0 &lt; x &lt; 10</code> nghĩa là <code>0 &lt; x and x &lt; 10</code>.</li>\n<li>Chuỗi so từng ký tự từ trái sang theo mã ký tự: chữ hoa đứng trước chữ thường, và <code>&quot;10&quot; &lt; &quot;9&quot;</code> vì <code>&quot;1&quot;</code> đứng trước <code>&quot;9&quot;</code>.</li>\n<li>List, tuple so phần tử đầu trước. Bằng nhau mới so phần tử kế.</li>\n<li>Số với chuỗi không so được: lỗi <code>TypeError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">x = 5\nprint(0 &lt; x &lt; 10, 1 &lt; x &gt; 3)\nprint(&quot;apple&quot; &lt; &quot;banana&quot;, &quot;Z&quot; &lt; &quot;a&quot;, &quot;10&quot; &lt; &quot;9&quot;)\nprint([1, 5] &lt; [2, 0], (1, 2) &lt; (1, 3))\ntry:\n    print(3 &lt; &quot;4&quot;)\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True True\nTrue True True\nTrue True\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So số đọc từ file hoặc <code>input()</code> khi còn là chuỗi: <code>&quot;10&quot; &lt; &quot;9&quot;</code> ra <code>True</code>. Đổi <code>int</code>/<code>float</code> trước khi so.</li>\n<li>Viết <code>=&lt;</code> hoặc <code>=&gt;</code>: lỗi cú pháp. Dấu <code>=</code> luôn đứng sau.</li>\n</ul>\n"
 },
 {
  "id": 28,
  "title": "<code>+=</code>: tính rồi gán lại vào chính tên đó",
  "code": [
   "+=",
   "-=",
   "*=",
   "/=",
   "//=",
   "%="
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>x += 1</code> là cách viết gọn của <code>x = x + 1</code>. Tương tự <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Với số và chuỗi: tính giá trị mới rồi gán lại tên. Object cũ không bị sửa.</li>\n<li>Với list: <code>L += [x]</code> sửa ngay list đang có (giống <code>L.extend([x])</code>). Mọi tên cùng trỏ list đó đều thấy thay đổi.</li>\n<li><code>L = L + [x]</code> thì khác: tạo list mới rồi dán tên <code>L</code> sang. Tên khác vẫn trỏ list cũ.</li>\n<li>Tên phải có giá trị từ trước. <code>n += 1</code> khi chưa có <code>n</code> thì lỗi <code>NameError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">n = 10\nn -= 3\nn *= 2\nprint(n)\nA = [1, 2]\nB = A\nB += [3]\nprint(A)\nA = [1, 2]\nB = A\nB = B + [3]\nprint(A, B)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">14\n[1, 2, 3]\n[1, 2] [1, 2, 3]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đếm bằng <code>D[k] += 1</code> khi <code>k</code> chưa có trong dict: lỗi <code>KeyError</code>. Dùng <code>D[k] = D.get(k, 0) + 1</code>.</li>\n<li><code>L += 5</code> lỗi <code>TypeError</code>: vế phải phải là thứ duyệt được, như <code>[5]</code>.</li>\n</ul>\n"
 },
 {
  "id": 29,
  "title": "<code>**</code>: lũy thừa, hoặc mở dict",
  "code": [
   "**"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>a ** b</code></td>\n<td class=\"w\">lũy thừa: <code>2 ** 3</code> là <code>8</code></td>\n</tr>\n<tr>\n<td><code>def f(**kwargs)</code></td>\n<td class=\"w\">gom các đối số theo tên thành dict (xem <code>**kwargs</code>)</td>\n</tr>\n<tr>\n<td><code>f(**d)</code></td>\n<td class=\"w\">mở dict <code>d</code> thành các đối số theo tên</td>\n</tr>\n<tr>\n<td><code>{**d1, **d2}</code></td>\n<td class=\"w\">mở hai dict, gộp thành dict mới; key trùng thì dict viết sau thắng</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc (lũy thừa):</strong></p>\n<ul>\n<li>Tính từ phải sang trái: <code>2 ** 3 ** 2</code> là <code>2 ** 9</code>.</li>\n<li><code>**</code> tính trước dấu trừ đứng đầu: <code>-2 ** 2</code> là <code>-(2 ** 2)</code>.</li>\n<li>Số mũ âm hoặc số mũ thực ra số thực: <code>2 ** -1</code> là <code>0.5</code>, <code>9 ** 0.5</code> là căn bậc hai.</li>\n</ul>\n<pre><code class=\"language-python\">print(2 ** 10, 2 ** -1, 9 ** 0.5)\nprint(-2 ** 2, (-2) ** 2, 2 ** 3 ** 2)\nd1 = {&quot;a&quot;: 1, &quot;b&quot;: 2}\nd2 = {&quot;b&quot;: 9}\nprint({**d1, **d2})\ndef f(a, b):\n    return a - b\nprint(f(**{&quot;b&quot;: 1, &quot;a&quot;: 5}))   # thành f(b=1, a=5)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1024 0.5 3.0\n-4 4 512\n{'a': 1, 'b': 9}\n4\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>^</code> để tính lũy thừa: <code>2 ^ 3</code> là <code>1</code>, không phải <code>8</code>.</li>\n<li>Tính <code>-2 ** 2</code> ra <code>4</code>. Muốn bình phương số âm phải có ngoặc: <code>(-2) ** 2</code>.</li>\n</ul>\n"
 },
 {
  "id": 30,
  "title": "<code>//</code>: chia lấy phần nguyên, làm tròn xuống",
  "code": [
   "//"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>a // b</code> chia <code>a</code> cho <code>b</code> rồi làm tròn xuống số nguyên gần nhất (về phía số nhỏ hơn trên trục số).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Số dương: giống bỏ phần thập phân, <code>7 // 2</code> là <code>3</code>.</li>\n<li>Số âm: làm tròn xuống chứ không cắt. <code>-7 / 2</code> là <code>-3.5</code>, xuống thành <code>-4</code>.</li>\n<li>Hai vế là <code>int</code> thì ra <code>int</code>. Có một vế <code>float</code> thì ra <code>float</code>: <code>7.0 // 2</code> là <code>3.0</code>.</li>\n<li>Luôn có <code>a == b * (a // b) + a % b</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(7 // 2, -7 // 2, 7 // -2)\nprint(7.0 // 2, 7.5 // 2)\nprint(int(-7 / 2))               # muốn cắt bỏ thì dùng int\ntry:\n    print(5 // 0)\nexcept ZeroDivisionError as e:\n    print(&quot;ZeroDivisionError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">3 -4 -4\n3.0 3.0\n-3\nZeroDivisionError: integer division or modulo by zero\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>-7 // 2</code> là <code>-3</code>. Đúng là <code>-4</code>.</li>\n</ul>\n"
 },
 {
  "id": 31,
  "title": "<code>%</code>: chia lấy dư",
  "code": [
   "%"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>a % b</code> là phần dư khi chia <code>a</code> cho <code>b</code>. <code>7 % 3</code> là <code>1</code> vì 7 = 3 × 2 + 1.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python tính bằng công thức <code>a - b * (a // b)</code>. Vì <code>//</code> làm tròn xuống, kết quả luôn cùng dấu với <code>b</code> (hoặc bằng 0).</li>\n<li>Mẹo hay dùng: <code>n % 2 == 0</code> là <code>n</code> chẵn; <code>n % 10</code> là chữ số cuối; <code>i % k == 0</code> là <code>i</code> chia hết cho <code>k</code>.</li>\n<li>Dùng được với số thực: <code>5.5 % 2</code> là <code>1.5</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(7 % 3, -7 % 3, 7 % -3)\nprint(10 % 2 == 0, 7 % 2 == 0)\nprint(1234 % 10, 1234 // 10)\nprint(5.5 % 2)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 2 -2\nTrue False\n4 123\n1.5\n</code></pre>\n<p><code>-7 % 3</code>: <code>-7 // 3</code> là <code>-3</code>, nên <code>-7 - 3 * (-3)</code> = <code>2</code>.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>-7 % 3</code> là <code>-1</code>. Với số chia dương, phần dư luôn từ <code>0</code> tới <code>b - 1</code>.</li>\n</ul>\n"
 },
 {
  "id": 32,
  "title": "<code>/</code>: chia ra số thực",
  "code": [
   "/"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>a / b</code> là phép chia thường. Kết quả luôn là số thực (<code>float</code>), kể cả khi chia hết.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>6 / 2</code> là <code>3.0</code>, không phải <code>3</code>.</li>\n<li>Cần số nguyên thì dùng <code>//</code> (làm tròn xuống) hoặc <code>int(a / b)</code> (cắt bỏ phần thập phân).</li>\n<li>Chia cho <code>0</code> thì lỗi <code>ZeroDivisionError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(7 / 2, 6 / 2, type(6 / 2).__name__)\nprint(1 / 3, round(10 / 3, 2))\nL = [10, 20, 30, 40]\ntry:\n    print(L[len(L) / 2])\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, &quot;chỉ số là float&quot;)\nprint(L[len(L) // 2])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">3.5 3.0 float\n0.3333333333333333 3.33\nTypeError: chỉ số là float\n30\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>6 / 2</code> là <code>3</code> trong bài tracing.</li>\n<li>Dùng kết quả của <code>/</code> làm chỉ số list: lỗi <code>TypeError</code> như trên. Dùng <code>//</code>.</li>\n</ul>\n"
 },
 {
  "id": 33,
  "title": "<code>+</code>: cộng số, nối chuỗi, nối list",
  "code": [
   "+"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>số <code>+</code> số</td>\n<td>cộng</td>\n</tr>\n<tr>\n<td>chuỗi <code>+</code> chuỗi</td>\n<td class=\"w\">nối thành chuỗi mới</td>\n</tr>\n<tr>\n<td class=\"w\">list <code>+</code> list, tuple <code>+</code> tuple</td>\n<td class=\"w\">nối thành list/tuple mới</td>\n</tr>\n<tr>\n<td><code>+x</code> đứng đầu</td>\n<td class=\"w\">dấu dương, giữ nguyên giá trị</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hai vế phải hợp kiểu: số với số, chuỗi với chuỗi, list với list. Chuỗi với số thì lỗi <code>TypeError</code>.</li>\n<li>Luôn tạo object mới. Hai vế cũ không đổi.</li>\n</ul>\n<pre><code class=\"language-python\">print(1 + 2.5, &quot;ab&quot; + &quot;cd&quot;)\nL = [1, 2]\nM = L + [3]\nprint(L, M)\nprint((1,) + (2,))\ntry:\n    print(&quot;Tuổi: &quot; + 20)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\nprint(&quot;Tuổi: &quot; + str(20))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">3.5 abcd\n[1, 2] [1, 2, 3]\n(1, 2)\nTypeError: can only concatenate str (not &quot;int&quot;) to str\nTuổi: 20\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>L + [3]</code> sửa <code>L</code>. Muốn sửa <code>L</code> thì <code>L.append(3)</code> hoặc <code>L += [3]</code>.</li>\n<li>Viết <code>L + 3</code>: lỗi <code>TypeError</code>. Phải bọc thành list <code>[3]</code>.</li>\n</ul>\n"
 },
 {
  "id": 34,
  "title": "<code>-</code>: trừ, đổi dấu, hiệu hai set",
  "code": [
   "-"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>số <code>-</code> số</td>\n<td>trừ</td>\n</tr>\n<tr>\n<td><code>-x</code> đứng đầu</td>\n<td class=\"w\">đổi dấu; <code>-2 ** 2</code> là <code>-(2 ** 2)</code></td>\n</tr>\n<tr>\n<td>set <code>-</code> set</td>\n<td class=\"w\">hiệu: phần tử có ở set trái mà không có ở set phải</td>\n</tr>\n<tr>\n<td class=\"w\"><code>L[-1]</code>, <code>range(5, 0, -1)</code></td>\n<td class=\"w\">số âm: chỉ số đếm từ cuối, bước đếm lùi</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hiệu set không đổi chỗ được: <code>A - B</code> khác <code>B - A</code>.</li>\n<li>List không trừ được cho nhau. Muốn bỏ phần tử thì dùng comprehension.</li>\n</ul>\n<pre><code class=\"language-python\">A = {1, 2, 3, 4}\nB = {3, 4, 5}\nprint(A - B, B - A)\nprint(10 - 3, -2 ** 2)\ntry:\n    print([1, 2, 3] - [2])\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, &quot;list không trừ được&quot;)\nprint([x for x in [1, 2, 3] if x not in [2]])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{1, 2} {5}\n7 -4\nTypeError: list không trừ được\n[1, 3]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>A - B</code> thành các phần tử khác nhau của cả hai set. Đó là <code>A ^ B</code>.</li>\n</ul>\n"
 },
 {
  "id": 35,
  "title": "<code>^</code>: hiệu đối xứng của set, hoặc XOR số nguyên",
  "code": [
   "^",
   ".symmetric_difference"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>set <code>^</code> set</td>\n<td class=\"w\">hiệu đối xứng: phần tử có ở đúng một trong hai set</td>\n</tr>\n<tr>\n<td class=\"w\">số nguyên <code>^</code> số nguyên</td>\n<td class=\"w\">XOR theo từng bit, không phải lũy thừa</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>A ^ B</code> giống <code>A.symmetric_difference(B)</code>: lấy phần chỉ có ở <code>A</code> cộng phần chỉ có ở <code>B</code>, bỏ phần chung. Tạo set mới.</li>\n<li>Với số: viết hai số ở dạng nhị phân, bit nào khác nhau thì ra 1. <code>3</code> là <code>11</code>, <code>2</code> là <code>10</code>, nên <code>3 ^ 2</code> là <code>01</code>, tức <code>1</code>.</li>\n<li>Lũy thừa trong Python là <code>**</code>.</li>\n</ul>\n<pre><code class=\"language-python\">A = {1, 2, 3, 4}\nB = {3, 4, 5}\nprint(A ^ B, A.symmetric_difference(B))\nprint(3 ^ 2, 3 ** 2)\nprint(4 ^ 2, 4 ** 2)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{1, 2, 5} {1, 2, 5}\n1 9\n6 16\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết công thức <code>r ^ 2</code> cho bình phương: chương trình chạy, không báo lỗi, nhưng kết quả sai. Viết <code>r ** 2</code>.</li>\n</ul>\n"
 },
 {
  "id": 36,
  "title": "<code>print()</code>: in ra màn hình",
  "code": [
   "print"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>print(a, b, ...)</code> in các giá trị ra màn hình trên một dòng rồi xuống dòng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Giữa các đối số, <code>print</code> chèn <code>sep</code> (mặc định một dấu cách). Sau đối số cuối, nó in <code>end</code> (mặc định xuống dòng).</li>\n<li>Chuỗi đứng riêng được in không có dấu nháy. Chuỗi nằm trong list, tuple, dict thì in kèm nháy: <code>['b']</code>.</li>\n<li><code>print</code> trả về <code>None</code>. Nó chỉ hiện chữ, không đưa giá trị ra để tính tiếp.</li>\n<li><code>print()</code> không đối số in một dòng trống.</li>\n</ul>\n<pre><code class=\"language-python\">print(&quot;a&quot;, 1, [2, &quot;b&quot;])\nprint(&quot;x&quot;, &quot;y&quot;, sep=&quot;&quot;, end=&quot;!\\n&quot;)\nprint()\nkq = print(&quot;hi&quot;)\nprint(kq)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">a 1 [2, 'b']\nxy!\n\nhi\nNone\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>print(&quot;Tổng: &quot; + 5)</code>: lỗi <code>TypeError</code>. Dùng dấu phẩy <code>print(&quot;Tổng:&quot;, 5)</code> hoặc f-string.</li>\n<li>Dùng <code>print</code> trong hàm thay cho <code>return</code>: kết quả hiện ra nhưng gán vào biến thì được <code>None</code>.</li>\n</ul>\n"
 },
 {
  "id": 37,
  "title": "<code>sep=</code>: chuỗi xen giữa các giá trị khi <code>print</code>",
  "code": [
   "sep="
  ],
  "text": [],
  "muc": "1.4",
  "day": 2,
  "html": "<p><code>sep=</code> là tham số của <code>print</code>, quyết định in gì giữa hai đối số liền nhau. Mặc định là một dấu cách <code>&quot; &quot;</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phải viết theo tên <code>sep=...</code>. Không có tên thì <code>print</code> coi đó là một giá trị cần in.</li>\n<li><code>sep</code> chỉ đứng giữa các đối số, không đứng sau đối số cuối.</li>\n<li>Chỉ có một đối số thì <code>sep</code> không có tác dụng. Muốn xen vào giữa các phần tử list thì mở list bằng <code>*</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(1, 2, 3, sep=&quot;-&quot;)\nprint(&quot;a&quot;, &quot;b&quot;, sep=&quot;&quot;)\nprint([1, 2, 3], sep=&quot;-&quot;)\nprint(*[1, 2, 3], sep=&quot;, &quot;)\nprint(1, 2, &quot;-&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1-2-3\nab\n[1, 2, 3]\n1, 2, 3\n1 2 -\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>sep=</code> như dòng cuối: dấu <code>-</code> bị in ra như một giá trị.</li>\n<li>Nhầm <code>sep</code> với <code>end</code>: <code>sep</code> ở giữa, <code>end</code> ở cuối dòng.</li>\n</ul>\n"
 },
 {
  "id": 38,
  "title": "<code>end=</code>: chuỗi in ở cuối, thay cho xuống dòng",
  "code": [
   "end="
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>end=</code> là tham số của <code>print</code>, quyết định in gì sau đối số cuối. Mặc định là <code>&quot;\\n&quot;</code> (xuống dòng).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>end=&quot; &quot;</code> thì in một dấu cách thay vì xuống dòng, nên lần <code>print</code> sau tiếp tục trên cùng dòng.</li>\n<li><code>end=&quot;&quot;</code> thì không in thêm gì.</li>\n<li>Hết vòng lặp thường cần một <code>print()</code> để xuống dòng.</li>\n</ul>\n<pre><code class=\"language-python\">for i in range(3):\n    print(i, end=&quot; &quot;)\nprint(&quot;|&quot;)\nprint(&quot;a&quot;, end=&quot;&quot;)\nprint(&quot;b&quot;)\nprint(&quot;c&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">0 1 2 |\nab\nc\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên rằng sau số <code>2</code> vẫn có một dấu cách (từ <code>end=&quot; &quot;</code>), nên <code>|</code> cách số <code>2</code> một khoảng.</li>\n<li>Quên <code>print()</code> sau vòng lặp: dòng in kế tiếp dính vào cuối dòng các số.</li>\n</ul>\n"
 },
 {
  "id": 39,
  "title": "<code>len()</code>: số phần tử",
  "code": [
   "len"
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>len(x)</code> trả về số phần tử của <code>x</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chuỗi: số ký tự, tính cả dấu cách. List, tuple, set: số phần tử. Dict: số cặp key-value.</li>\n<li>Chỉ đếm lớp ngoài: <code>[1, [2, 3]]</code> có 2 phần tử.</li>\n<li>Chỉ số hợp lệ đi từ <code>0</code> tới <code>len(x) - 1</code>.</li>\n<li>Số không có độ dài: <code>len(123)</code> lỗi <code>TypeError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(len(&quot;a b&quot;), len([1, [2, 3]]), len({&quot;x&quot;: 1, &quot;y&quot;: 2}))\nprint(len(&quot;&quot;), len({1, 1, 2}))\nL = [10, 20, 30]\nprint(L[len(L) - 1])\ntry:\n    len(123)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">3 2 2\n0 2\n30\nTypeError: object of type 'int' has no len()\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>L[len(L)]</code> để lấy phần tử cuối: lỗi <code>IndexError</code>. Dùng <code>L[len(L) - 1]</code> hoặc <code>L[-1]</code>.</li>\n<li>Muốn đếm chữ số của số thì đổi sang chuỗi trước: <code>len(str(123))</code>.</li>\n</ul>\n"
 },
 {
  "id": 40,
  "title": "<code>range()</code>: dãy số nguyên để lặp",
  "code": [
   "range"
  ],
  "text": [],
  "muc": "1.2",
  "day": 1,
  "html": "<p><code>range(start, stop, step)</code> sinh các số từ <code>start</code>, mỗi lần cộng <code>step</code>, dừng trước <code>stop</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>range(5)</code> là <code>0, 1, 2, 3, 4</code>: <code>start</code> mặc định <code>0</code>, <code>step</code> mặc định <code>1</code>, không bao giờ gồm <code>stop</code>.</li>\n<li>Bước dương thì dừng khi số mới <code>&gt;= stop</code>. Bước âm thì dừng khi số mới <code>&lt;= stop</code>.</li>\n<li>Lý do không gồm <code>stop</code>: <code>range(n)</code> có đúng <code>n</code> số, và <code>range(len(L))</code> cho đúng các chỉ số của <code>L</code>.</li>\n<li><code>range</code> sinh số dần dần, không phải list. Muốn thấy các số thì bọc <code>list(...)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(list(range(5)), list(range(2, 8, 2)))\nprint(list(range(10, 0, -3)), list(range(5, 0)))\nprint(range(3))\nprint(len(range(1, 10)))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[0, 1, 2, 3, 4] [2, 4, 6]\n[10, 7, 4, 1] []\nrange(0, 3)\n9\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>range(5, 0)</code> để đếm lùi: ra dãy rỗng. Phải có bước âm <code>range(5, 0, -1)</code>.</li>\n<li>Muốn gồm <code>n</code> mà viết <code>range(1, n)</code>: thiếu số <code>n</code>. Viết <code>range(1, n + 1)</code>.</li>\n</ul>\n"
 },
 {
  "id": 41,
  "title": "<code>type()</code>: cho biết kiểu của giá trị",
  "code": [
   "type"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>type(x)</code> trả về kiểu (lớp) của <code>x</code>. In ra có dạng <code>&lt;class 'int'&gt;</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>type(x).__name__</code> lấy riêng tên kiểu, như <code>'int'</code>.</li>\n<li><code>(5)</code> là số <code>5</code>; chính dấu phẩy mới tạo tuple: <code>(5,)</code>. <code>{}</code> là dict rỗng.</li>\n<li><code>type(x) == int</code> chỉ đúng khi kiểu khớp chính xác. <code>isinstance(x, int)</code> đúng cả với lớp con (ví dụ <code>bool</code> là lớp con của <code>int</code>).</li>\n</ul>\n<pre><code class=\"language-python\">print(type(5), type(5.0), type(&quot;5&quot;))\nprint(type((5)), type((5,)), type({}))\nprint(type(True) == int, isinstance(True, int))\nprint(type([1]).__name__, type([1]) == &quot;list&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">&lt;class 'int'&gt; &lt;class 'float'&gt; &lt;class 'str'&gt;\n&lt;class 'int'&gt; &lt;class 'tuple'&gt; &lt;class 'dict'&gt;\nFalse True\nlist False\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So <code>type(x) == &quot;list&quot;</code> (có nháy): luôn <code>False</code>, vì <code>type</code> trả về lớp chứ không trả về chuỗi. Viết <code>type(x) == list</code>.</li>\n</ul>\n"
 },
 {
  "id": 42,
  "title": "<code>int</code>: số nguyên, và đổi sang số nguyên",
  "code": [
   "int"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>int(&quot;12&quot;)</code></td>\n<td class=\"w\">đổi chuỗi chữ số thành số nguyên</td>\n</tr>\n<tr>\n<td><code>int(3.9)</code></td>\n<td class=\"w\">bỏ phần thập phân (cắt về phía 0)</td>\n</tr>\n<tr>\n<td class=\"w\"><code>isinstance(x, int)</code>, <code>dtype=int</code></td>\n<td class=\"w\">tên kiểu số nguyên</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>int</code> không làm tròn, chỉ cắt: <code>int(3.9)</code> là <code>3</code>, <code>int(-3.9)</code> là <code>-3</code> (khác <code>-3.9 // 1</code> là <code>-4.0</code>).</li>\n<li>Chuỗi phải là số nguyên: <code>int(&quot; 7 &quot;)</code> được (bỏ khoảng trắng hai đầu), <code>int(&quot;3.5&quot;)</code> lỗi <code>ValueError</code>.</li>\n<li>Chuỗi số thực thì đổi qua <code>float</code> trước: <code>int(float(&quot;3.5&quot;))</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(int(&quot;12&quot;) + 1, int(&quot; 7 &quot;), int(3.9), int(-3.9))\nprint(int(float(&quot;3.5&quot;)), int(True))\ntry:\n    int(&quot;3.5&quot;)\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">13 7 3 -3\n3 1\nValueError: invalid literal for int() with base 10: '3.5'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>int(x)</code> để làm tròn: <code>int(2.99)</code> là <code>2</code>. Muốn làm tròn thì dùng <code>round(x)</code>.</li>\n</ul>\n"
 },
 {
  "id": 43,
  "title": "<code>float</code>: số thực, và đổi sang số thực",
  "code": [
   "float"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>float(x)</code> đổi <code>x</code> thành số thực. <code>float</code> cũng là tên kiểu số thực (số có phần thập phân).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhận số hoặc chuỗi số: <code>float(&quot;3.5&quot;)</code>, <code>float(&quot; 2.8&quot;)</code> (bỏ khoảng trắng hai đầu), <code>float(3)</code> ra <code>3.0</code>.</li>\n<li><code>float(&quot;nan&quot;)</code> tạo giá trị &quot;không phải số&quot; <code>nan</code>, hay gặp khi xử lý dữ liệu thiếu.</li>\n<li>Chuỗi có ký tự lạ (chữ, dấu phẩy thập phân) thì lỗi <code>ValueError</code>.</li>\n<li>Số thực lưu xấp xỉ nên có sai số nhỏ ở chữ số cuối.</li>\n</ul>\n<pre><code class=\"language-python\">print(float(&quot;3.5&quot;) * 2, float(&quot; 2.8&quot;), float(3))\nprint(float(&quot;nan&quot;), float(&quot;1e3&quot;))\ntry:\n    float(&quot;12,5&quot;)\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\nprint(0.1 + 0.2)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">7.0 2.8 3.0\nnan 1000.0\nValueError: could not convert string to float: '12,5'\n0.30000000000000004\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dữ liệu dùng dấu phẩy thập phân <code>&quot;12,5&quot;</code>: đổi trước bằng <code>.replace(&quot;,&quot;, &quot;.&quot;)</code>.</li>\n</ul>\n"
 },
 {
  "id": 44,
  "title": "<code>str</code>: chuỗi, và đổi sang chuỗi",
  "code": [
   "str"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>str(12)</code></td>\n<td class=\"w\">đổi giá trị thành chuỗi <code>'12'</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>isinstance(x, str)</code></td>\n<td>tên kiểu chuỗi</td>\n</tr>\n<tr>\n<td class=\"w\"><code>s.upper()</code>, <code>s.split()</code>...</td>\n<td class=\"w\">method của chuỗi (xem từng method)</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chuỗi không sửa tại chỗ được (immutable). Mọi method của chuỗi trả về chuỗi mới.</li>\n<li><code>str(...)</code> hay dùng để nối số vào chuỗi: <code>&quot;Tuổi: &quot; + str(20)</code>.</li>\n<li>Muốn &quot;đổi&quot; một ký tự thì ghép chuỗi mới từ các phần cũ.</li>\n</ul>\n<pre><code class=\"language-python\">print(&quot;Tuổi: &quot; + str(20), str(3.0), str([1, 2]))\nprint(len(str(12345)))\ns = &quot;Python&quot;\ntry:\n    s[0] = &quot;J&quot;\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\nprint(&quot;J&quot; + s[1:])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">Tuổi: 20 3.0 [1, 2]\n5\nTypeError: 'str' object does not support item assignment\nJython\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đặt tên biến là <code>str</code> (<code>str = &quot;abc&quot;</code>): từ đó gọi <code>str(5)</code> bị lỗi <code>TypeError</code>, vì tên <code>str</code> đã trỏ sang chuỗi.</li>\n</ul>\n"
 },
 {
  "id": 45,
  "title": "<code>bool()</code>: đổi giá trị thành <code>True</code>/<code>False</code>",
  "code": [
   "bool"
  ],
  "text": [],
  "muc": "1.1",
  "day": 1,
  "html": "<p><code>bool(x)</code> cho biết Python coi <code>x</code> là đúng hay sai, theo quy tắc truthy/falsy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Ra <code>False</code> khi <code>x</code> là <code>False</code>, <code>None</code>, số <code>0</code>, hoặc rỗng (<code>&quot;&quot;</code>, <code>[]</code>, <code>()</code>, <code>{}</code>, <code>set()</code>).</li>\n<li>Mọi giá trị khác ra <code>True</code>, kể cả <code>-1</code>, <code>&quot;False&quot;</code>, <code>[0]</code>, <code>&quot; &quot;</code>.</li>\n<li><code>bool</code> cũng là tên kiểu của <code>True</code>/<code>False</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(bool(0), bool(0.0), bool(&quot;&quot;), bool([]), bool(None))\nprint(bool(-1), bool(&quot;False&quot;), bool([0]), bool(&quot; &quot;))\nprint(sum([bool(v) for v in [0, 3, &quot;&quot;, &quot;a&quot;]]))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">False False False False False\nTrue True True True\n2\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>bool(input())</code> để đọc &quot;đúng/sai&quot; từ bàn phím: gõ <code>False</code> vẫn ra <code>True</code>, vì đó là chuỗi khác rỗng.</li>\n</ul>\n"
 },
 {
  "id": 46,
  "title": "<code>list</code>: kiểu list, và tạo list từ dãy khác",
  "code": [
   "list"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>[1, 2]</code></td>\n<td class=\"w\">viết list trực tiếp</td>\n</tr>\n<tr>\n<td><code>list(x)</code></td>\n<td class=\"w\">tạo list mới từ một thứ duyệt được</td>\n</tr>\n<tr>\n<td class=\"w\"><code>isinstance(x, list)</code></td>\n<td>tên kiểu list</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>list(...)</code> duyệt hết đối số và gom từng phần tử: chuỗi ra list ký tự, dict ra list key, <code>range</code>/<code>map</code>/<code>filter</code> ra list số đã tính.</li>\n<li>Luôn tạo list mới, nên <code>list(A)</code> là một bản sao nông của <code>A</code>.</li>\n<li>Đối số phải duyệt được. <code>list(5)</code> lỗi <code>TypeError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(list(&quot;abc&quot;), list(range(3)))\nprint(list({&quot;x&quot;: 1, &quot;y&quot;: 2}), list((1, 2)))\nA = [1, 2]\nB = list(A)\nB.append(3)\nprint(A, B)\ntry:\n    list(5)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['a', 'b', 'c'] [0, 1, 2]\n['x', 'y'] [1, 2]\n[1, 2] [1, 2, 3]\nTypeError: 'int' object is not iterable\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đặt tên biến là <code>list</code>: sau đó gọi <code>list(...)</code> lỗi <code>TypeError: 'list' object is not callable</code>. Đặt tên khác như <code>L</code>, <code>ds</code>.</li>\n</ul>\n"
 },
 {
  "id": 47,
  "title": "<code>tuple</code>: dãy có thứ tự, không sửa được",
  "code": [
   "tuple"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p>Tuple giống list nhưng tạo xong thì không đổi phần tử được. <code>tuple(x)</code> tạo tuple từ một dãy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chính dấu phẩy tạo ra tuple, ngoặc tròn chỉ để nhóm: <code>1, 2, 3</code> là tuple, <code>(5)</code> là số 5, <code>(5,)</code> mới là tuple một phần tử.</li>\n<li>Chỉ có hai method: <code>.count(x)</code> và <code>.index(x)</code>. Lấy chỉ số và slicing vẫn dùng được.</li>\n<li>Không sửa được nên làm key của dict được. <code>return a, b</code> trả về một tuple.</li>\n</ul>\n<pre><code class=\"language-python\">t = 1, 2, 3\nprint(t, type((5)).__name__, type((5,)).__name__)\nprint(tuple([4, 5]), tuple(&quot;ab&quot;))\ntry:\n    t[0] = 9\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">(1, 2, 3) int tuple\n(4, 5) ('a', 'b')\nTypeError: 'tuple' object does not support item assignment\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>t + (4)</code> để thêm phần tử: lỗi <code>TypeError</code>, vì <code>(4)</code> là số. Viết <code>t + (4,)</code>.</li>\n</ul>\n"
 },
 {
  "id": 48,
  "title": "<code>set</code>: tập hợp không trùng, không thứ tự",
  "code": [
   "set"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p>Set giống tập hợp trong toán: mỗi giá trị chỉ có một lần, không có vị trí. <code>set(x)</code> tạo set từ một dãy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>set(L)</code> bỏ các phần tử trùng. Set rỗng phải viết <code>set()</code>, vì <code>{}</code> là dict rỗng.</li>\n<li>Không có chỉ số: <code>S[0]</code> lỗi <code>TypeError</code>. Muốn lấy theo vị trí thì đổi sang list: <code>sorted(S)[0]</code>.</li>\n<li>Phần tử phải không sửa được (số, chuỗi, tuple). List không làm phần tử set được.</li>\n</ul>\n<pre><code class=\"language-python\">S = set([3, 1, 3, 2, 1])\nprint(S, len(S))\nprint(type({}).__name__, type(set()).__name__)\nprint(set(&quot;hello&quot;) == {&quot;h&quot;, &quot;e&quot;, &quot;l&quot;, &quot;o&quot;})\ntry:\n    S[0]\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{1, 2, 3} 3\ndict set\nTrue\nTypeError: 'set' object is not subscriptable\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>list(set(L))</code> để bỏ trùng rồi tưởng giữ thứ tự cũ: thứ tự có thể đổi. Với chuỗi, thứ tự in còn khác nhau giữa các lần chạy.</li>\n</ul>\n"
 },
 {
  "id": 49,
  "title": "<code>dict</code>: bảng tra key → value",
  "code": [
   "dict"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p>Dict lưu các cặp <code>key: value</code>, tra value bằng key. <code>dict(...)</code> tạo dict từ các cặp.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Key không trùng. Viết hai lần cùng một key thì value sau ghi đè value trước.</li>\n<li>Key phải không sửa được (số, chuỗi, tuple). List làm key thì lỗi <code>TypeError</code>.</li>\n<li>Dict nhớ thứ tự thêm key. Ghi đè value thì key giữ chỗ cũ.</li>\n<li>Cách tạo hay gặp: <code>dict(a=1)</code>, <code>dict([(&quot;k&quot;, 0)])</code>, <code>dict(zip(keys, values))</code>.</li>\n</ul>\n<pre><code class=\"language-python\">D = {&quot;a&quot;: 1, &quot;a&quot;: 2, &quot;b&quot;: 3}\nprint(D)\nprint(dict(x=1, y=2), dict([(&quot;k&quot;, 0)]))\nprint(dict(zip([&quot;An&quot;, &quot;Bình&quot;], [8, 7])))\ntry:\n    {[1, 2]: &quot;x&quot;}\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{'a': 2, 'b': 3}\n{'x': 1, 'y': 2} {'k': 0}\n{'An': 8, 'Bình': 7}\nTypeError: unhashable type: 'list'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Lấy <code>D[&quot;z&quot;]</code> khi không có key <code>&quot;z&quot;</code>: lỗi <code>KeyError</code>. Không chắc thì dùng <code>D.get(&quot;z&quot;, 0)</code>.</li>\n</ul>\n"
 },
 {
  "id": 50,
  "title": "<code>input()</code>: đọc một dòng người dùng gõ vào",
  "code": [
   "input"
  ],
  "text": [],
  "muc": "",
  "day": null,
  "html": "<p><code>input(&quot;lời nhắc&quot;)</code> in lời nhắc, đợi người dùng gõ rồi nhấn Enter, và trả về đúng dòng đó dưới dạng chuỗi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Luôn trả về <code>str</code>, kể cả khi gõ số. Muốn tính toán thì ép kiểu: <code>int(input())</code>, <code>float(input())</code>.</li>\n<li>Không tính ký tự Enter ở cuối.</li>\n<li>Gõ chữ mà ép <code>int</code> thì lỗi <code>ValueError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import io, sys\nsys.stdin = io.StringIO(&quot;5\\n5\\n&quot;)   # giả lập gõ 5 hai lần\na = input()\nprint(a + a, type(a).__name__)\nb = int(input())\nprint(b + b)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">55 str\n10\n</code></pre>\n<p>Hai dòng đầu chỉ để chạy thử không cần bàn phím. Trong bài thi bạn không viết hai dòng đó.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So hoặc cộng thẳng kết quả <code>input()</code> với số: <code>&quot;5&quot; + &quot;5&quot;</code> ra <code>&quot;55&quot;</code>, <code>&quot;5&quot; &gt; 3</code> lỗi <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 51,
  "title": "<code>round()</code>: làm tròn số",
  "code": [
   "round"
  ],
  "text": [],
  "muc": "5.2",
  "day": 8,
  "html": "<p><code>round(x)</code> làm tròn về số nguyên gần nhất. <code>round(x, n)</code> làm tròn tới <code>n</code> chữ số sau dấu chấm.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Số nằm đúng chính giữa (<code>.5</code>) thì làm tròn về số chẵn: <code>round(2.5)</code> là <code>2</code>, <code>round(3.5)</code> là <code>4</code>.</li>\n<li><code>round(x)</code> ra <code>int</code>. <code>round(x, n)</code> giữ kiểu của <code>x</code>: <code>round(6, 2)</code> là <code>6</code>, <code>round(6.0, 2)</code> là <code>6.0</code>.</li>\n<li>Không thêm số <code>0</code> vào cuối: <code>round(2.5, 2)</code> in <code>2.5</code>, không in <code>2.50</code>.</li>\n<li>Số thực lưu xấp xỉ: <code>2.675</code> thật ra hơi nhỏ hơn, nên <code>round(2.675, 2)</code> là <code>2.67</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(round(3.7), round(2.5), round(3.5), round(-2.5))\nprint(round(3.14159, 2), round(6, 2), round(6.0, 2))\nprint(round(2.675, 2), round(1234, -2))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">4 2 4 -2\n3.14 6 6.0\n2.67 1200\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>round(2.5)</code> là <code>3</code>.</li>\n<li>Cần in luôn đủ 2 chữ số thì dùng f-string <code>f&quot;{x:.2f}&quot;</code>, không dùng <code>round</code>.</li>\n</ul>\n"
 },
 {
  "id": 52,
  "title": "<code>abs()</code>: giá trị tuyệt đối",
  "code": [
   "abs"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>abs(x)</code> trả về khoảng cách từ <code>x</code> tới <code>0</code>, tức bỏ dấu âm.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Giữ kiểu số: <code>abs(-5)</code> là <code>5</code>, <code>abs(-0.5)</code> là <code>0.5</code>.</li>\n<li>Với số phức, <code>abs</code> trả về độ lớn: <code>abs(3 + 4j)</code> là <code>5.0</code>.</li>\n<li>Hay dùng làm <code>key=abs</code> để so theo độ lớn mà vẫn giữ dấu của phần tử gốc.</li>\n</ul>\n<pre><code class=\"language-python\">print(abs(-5), abs(3.2), abs(-0.5))\nprint(abs(3 - 8))\nprint(abs(3 + 4j))\nprint(max([3, -10, 7], key=abs))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">5 3.2 0.5\n5\n5.0\n-10\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>max([3, -10, 7], key=abs)</code> là <code>10</code>. <code>key=</code> chỉ dùng để so, kết quả là phần tử gốc <code>-10</code>.</li>\n</ul>\n"
 },
 {
  "id": 53,
  "title": "<code>repr()</code>: chuỗi &quot;dạng code&quot; của giá trị",
  "code": [
   "repr"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>repr(x)</code> trả về chuỗi viết <code>x</code> giống như khi gõ trong code. Chuỗi thì có dấu nháy, nên thấy rõ dấu cách và ký tự ẩn.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>print(x)</code> dùng dạng đọc cho người (<code>str</code>). <code>repr(x)</code> dùng dạng code.</li>\n<li>Khi in một list, Python dùng <code>repr</code> cho từng phần tử. Đó là lý do chuỗi trong list có nháy.</li>\n<li>Với số, hai dạng giống nhau.</li>\n</ul>\n<pre><code class=\"language-python\">s = &quot;a b &quot;\nprint(s, &quot;|&quot;)\nprint(repr(s), &quot;|&quot;)\nprint(str(5) == repr(5), repr(&quot;5&quot;))\nprint([&quot;x&quot;, 1])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">a b  |\n'a b ' |\nTrue '5'\n['x', 1]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi kết quả <code>print(&quot;x&quot;)</code> là <code>'x'</code> có nháy: <code>print</code> chuỗi đứng riêng thì không có nháy.</li>\n</ul>\n"
 },
 {
  "id": 54,
  "title": "<code>math</code>: module các hàm toán có sẵn",
  "code": [
   "math"
  ],
  "text": [],
  "muc": "",
  "day": null,
  "html": "<p><code>math</code> là module có sẵn của Python, chứa các hàm toán. Phải <code>import math</code> trước khi dùng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Gọi qua tên module: <code>math.sqrt(x)</code> (căn bậc hai, luôn ra số thực), <code>math.pi</code>, <code>math.floor</code> (làm tròn xuống), <code>math.ceil</code> (làm tròn lên), <code>math.gcd</code> (ước chung lớn nhất).</li>\n<li><code>math</code> làm việc với từng số. Với cả mảng thì dùng hàm của NumPy như <code>np.sqrt</code>.</li>\n<li>Giá trị không hợp lệ (căn số âm) thì lỗi <code>ValueError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import math\nprint(math.sqrt(16), math.pi)\nprint(math.floor(-2.5), math.ceil(2.1), math.gcd(12, 18))\ntry:\n    math.sqrt(-1)\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">4.0 3.141592653589793\n-3 3 6\nValueError: math domain error\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>import math</code>: lỗi <code>NameError: name 'math' is not defined</code>.</li>\n</ul>\n"
 },
 {
  "id": 55,
  "title": "f-string: chuỗi có chèn giá trị",
  "code": [
   "f\"",
   "f'"
  ],
  "text": [
   "f-string"
  ],
  "muc": "",
  "day": null,
  "html": "<p>Chuỗi có chữ <code>f</code> đứng ngay trước dấu nháy là f-string. Phần nằm trong <code>{ }</code> là biểu thức: Python tính nó rồi chèn kết quả vào chuỗi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trong <code>{ }</code> viết được tên biến, phép tính, lời gọi hàm: <code>f&quot;{a + b}&quot;</code>.</li>\n<li>Sau dấu <code>:</code> là cách trình bày: <code>{x:.2f}</code> hiện 2 chữ số thập phân (có làm tròn), <code>{x:&gt;5}</code> canh phải trong 5 ô, <code>{x:&lt;5}</code> canh trái.</li>\n<li>Muốn in dấu ngoặc nhọn thật thì viết đôi: <code>{{</code> và <code>}}</code>.</li>\n<li>Thiếu chữ <code>f</code> thì <code>{ten}</code> được in nguyên văn.</li>\n</ul>\n<pre><code class=\"language-python\">ten, diem = &quot;An&quot;, 8.256\nprint(f&quot;{ten} được {diem:.2f} điểm&quot;)\nprint(f&quot;Tổng: {2 + 3}, {[1, 2]}&quot;)\nprint(&quot;{ten}&quot;)\nprint(f&quot;{7:&gt;3}|{'ab':&lt;4}|{{x}}&quot;)\nprint(diem)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">An được 8.26 điểm\nTổng: 5, [1, 2]\n{ten}\n  7|ab  |{x}\n8.256\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>:.2f</code> làm tròn luôn biến. Nó chỉ đổi cách hiện; <code>diem</code> vẫn là <code>8.256</code>.</li>\n<li>Dùng cùng loại nháy bên trong và bên ngoài, như <code>f&quot;{D[&quot;a&quot;]}&quot;</code>: bản Python cũ báo lỗi. Dùng nháy khác loại: <code>f&quot;{D['a']}&quot;</code>.</li>\n</ul>\n"
 },
 {
  "id": 56,
  "title": "Slicing: cắt lấy một đoạn <code>x[a:b:c]</code>",
  "code": [],
  "text": [
   "slicing",
   "cắt lát",
   "lát cắt"
  ],
  "muc": "1.3",
  "day": 1,
  "html": "<p>Slicing lấy một đoạn của chuỗi, list hoặc tuple: <code>x[a:b:c]</code> bắt đầu ở chỉ số <code>a</code>, mỗi lần nhảy <code>c</code>, dừng trước chỉ số <code>b</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không gồm <code>b</code>, nên <code>x[a:b]</code> có <code>b - a</code> phần tử.</li>\n<li>Bỏ trống <code>a</code>: từ đầu (hoặc từ cuối nếu <code>c</code> âm). Bỏ trống <code>b</code>: tới hết (hoặc tới đầu nếu <code>c</code> âm). Bỏ trống <code>c</code>: bước 1.</li>\n<li><code>a</code>, <code>b</code> vượt quá độ dài thì không lỗi, chỉ lấy tới hết. Lấy một chỉ số đơn vượt quá thì lỗi <code>IndexError</code>.</li>\n<li>Kết quả là object mới. Slicing list tạo bản sao (khác NumPy: slicing mảng là view).</li>\n</ul>\n<pre><code class=\"language-python\">t = &quot;Python&quot;\nprint(t[1:4], t[:2], t[-3:], t[::2])\nprint(t[1:100], t[4:1], t[4:1:-1])\nL = [0, 1, 2, 3, 4, 5]\nprint(L[1:5:2], L[::-2])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">yth Py hon Pto\nython  oht\n[1, 3] [5, 3, 1]\n</code></pre>\n<p><code>t[4:1]</code> rỗng vì bước mặc định <code>+1</code> mà <code>4</code> đã nằm sau <code>1</code>. Thêm bước <code>-1</code> thì đi lùi: chỉ số 4, 3, 2.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>t[1:4]</code> gồm chỉ số 4. Nó lấy 1, 2, 3.</li>\n</ul>\n"
 },
 {
  "id": 57,
  "title": "<code>[::-1]</code>: đảo ngược chuỗi hoặc list",
  "code": [
   "[::-1]"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>x[::-1]</code> là slicing với bước <code>-1</code>, cho ra bản đảo ngược của <code>x</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bỏ trống <code>a</code> và <code>b</code> với bước âm: bắt đầu từ phần tử cuối, đi lùi tới hết phần tử đầu.</li>\n<li>Tạo object mới. <code>x</code> gốc không đổi (khác <code>L.reverse()</code> sửa tại chỗ).</li>\n<li>Dùng được cho chuỗi, list, tuple. Hay dùng để kiểm tra chuỗi đối xứng.</li>\n</ul>\n<pre><code class=\"language-python\">s = &quot;abc&quot;\nL = [1, 2, 3]\nR = L[::-1]\nprint(s[::-1], R, L)\nprint(&quot;radar&quot; == &quot;radar&quot;[::-1])\nprint(L[::-2], L[-1:0:-1])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">cba [3, 2, 1] [1, 2, 3]\nTrue\n[3, 1] [3, 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>L[-1:0:-1]</code> để đảo cả list: thiếu phần tử đầu, vì dừng trước chỉ số <code>0</code>. Bỏ trống thì mới tới hết: <code>L[::-1]</code>.</li>\n</ul>\n"
 },
 {
  "id": 58,
  "title": "<code>[:]</code>: lấy toàn bộ, tạo bản sao list",
  "code": [
   "[:]"
  ],
  "text": [],
  "muc": "4.4",
  "day": 3,
  "html": "<p><code>L[:]</code> là slicing từ đầu tới cuối. Với list, kết quả là một list mới có cùng các phần tử.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>B = L[:]</code> cho <code>B</code> là list khác, nên <code>B.append(...)</code> không làm đổi <code>L</code>.</li>\n<li>Đây là bản sao nông (shallow copy): chỉ lớp ngoài là mới. List con bên trong vẫn dùng chung.</li>\n<li>Đứng bên trái dấu <code>=</code> thì khác: <code>L[:] = [...]</code> thay toàn bộ nội dung của chính list <code>L</code>, không tạo list mới.</li>\n</ul>\n<pre><code class=\"language-python\">A = [1, 2, [3]]\nB = A[:]\nB.append(4)\nprint(A, B)\nB[2].append(9)       # list con dùng chung\nprint(A)\nC = A\nA[:] = [0]           # sửa tại chỗ: C cũng thấy\nprint(A, C)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2, [3]] [1, 2, [3], 4]\n[1, 2, [3, 9]]\n[0] [0]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>A[:]</code> tách hẳn list lồng nhau. Muốn tách hẳn thì dùng <code>copy.deepcopy(A)</code>.</li>\n</ul>\n"
 },
 {
  "id": 59,
  "title": "<code>[-1]</code>: chỉ số âm, đếm từ cuối",
  "code": [
   "[-1]"
  ],
  "text": [
   "chỉ số âm"
  ],
  "muc": "1.3",
  "day": 1,
  "html": "<p>Chỉ số âm đếm từ cuối: <code>[-1]</code> là phần tử cuối, <code>[-2]</code> là phần tử kế cuối.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>x[-k]</code> chính là <code>x[len(x) - k]</code>.</li>\n<li>Hợp lệ từ <code>-1</code> tới <code>-len(x)</code>. Âm hơn nữa thì lỗi <code>IndexError</code>.</li>\n<li>Dùng được trong slicing: <code>x[-2:]</code> là 2 phần tử cuối, <code>x[:-1]</code> là bỏ phần tử cuối.</li>\n</ul>\n<pre><code class=\"language-python\">L = [10, 20, 30, 40]\nprint(L[-1], L[-2], L[len(L) - 1])\nprint(&quot;Python&quot;[-1], L[-2:], L[:-1])\ntry:\n    print(L[-5])\nexcept IndexError as e:\n    print(&quot;IndexError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">40 30 40\nn [30, 40] [10, 20, 30]\nIndexError: list index out of range\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng chỉ số âm bắt đầu từ <code>-0</code>. <code>L[-0]</code> chính là <code>L[0]</code>, phần tử đầu.</li>\n</ul>\n"
 },
 {
  "id": 60,
  "title": "List comprehension: tạo list bằng một dòng",
  "code": [],
  "text": [
   "list comprehension",
   "comprehension"
  ],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>[biểu_thức for x in dãy if điều_kiện]</code> là cách viết gọn của vòng lặp <code>for</code> có <code>append</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Thứ tự Python chạy: lấy từng <code>x</code> trong <code>dãy</code>; xét <code>if</code> trước; chỉ khi đúng mới tính <code>biểu_thức</code> và thêm vào list.</li>\n<li><code>x</code> là tên tự đặt. Phần <code>if</code> có thể bỏ.</li>\n<li>Có <code>if ... else</code> đứng trước <code>for</code> là đổi giá trị từng phần tử, không bỏ phần tử nào.</li>\n<li>Hai <code>for</code> liền nhau chạy như hai vòng lồng: <code>for</code> viết trước là vòng ngoài.</li>\n</ul>\n<pre><code class=\"language-python\">print([x * x for x in range(5)])\nprint([x for x in range(10) if x % 3 == 0])\nprint([x if x &gt; 0 else 0 for x in [3, -1, 2]])\nprint([(i, j) for i in range(2) for j in &quot;ab&quot;])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[0, 1, 4, 9, 16]\n[0, 3, 6, 9]\n[3, 0, 2]\n[(0, 'a'), (0, 'b'), (1, 'a'), (1, 'b')]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>[x for x in L if x &gt; 0 else 0]</code>: lỗi <code>SyntaxError</code>. Có <code>else</code> thì cả cụm phải đứng trước <code>for</code>.</li>\n</ul>\n"
 },
 {
  "id": 61,
  "title": "Dict và set comprehension",
  "code": [],
  "text": [
   "dict comprehension",
   "set comprehension"
  ],
  "muc": "1.3",
  "day": 1,
  "html": "<p>Giống list comprehension nhưng dùng ngoặc nhọn. <code>{k: v for ...}</code> tạo dict, <code>{x for ...}</code> tạo set.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Có dấu <code>:</code> giữa hai biểu thức thì ra dict, không có thì ra set.</li>\n<li>Dict: key trùng thì value tính sau ghi đè value trước. Set: giá trị trùng chỉ giữ một.</li>\n<li>Duyệt dict có lọc thì dùng <code>.items()</code> để có cả key và value.</li>\n<li><code>(x for ...)</code> với ngoặc tròn là generator expression, không phải tuple.</li>\n</ul>\n<pre><code class=\"language-python\">print({x: x * x for x in range(4)})\nnames = [&quot;An&quot;, &quot;Bình&quot;, &quot;An&quot;]\nprint({n: len(n) for n in names})\nprint({len(n) for n in names})\nD = {&quot;a&quot;: 1, &quot;b&quot;: 5}\nprint({k: v for k, v in D.items() if v &gt; 2})\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{0: 0, 1: 1, 2: 4, 3: 9}\n{'An': 2, 'Bình': 4}\n{2, 4}\n{'b': 5}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>{}</code> rỗng để có set rỗng: đó là dict. Set rỗng là <code>set()</code>.</li>\n</ul>\n"
 },
 {
  "id": 62,
  "title": "Hashable: dùng được làm key dict hay phần tử set",
  "code": [
   "unhashable"
  ],
  "text": [
   "hashable",
   "unhashable",
   "hash"
  ],
  "muc": "1.3",
  "day": 1,
  "html": "<p>Dict và set tìm rất nhanh nhờ tính từ mỗi giá trị một con số cố định gọi là hash. Giá trị tính được hash cố định gọi là hashable.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hashable: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>None</code>, tuple chỉ chứa thứ hashable.</li>\n<li>Không hashable: <code>list</code>, <code>dict</code>, <code>set</code> (vì sửa được, hash sẽ đổi theo nội dung).</li>\n<li>Dùng thứ không hashable làm key dict hay phần tử set thì lỗi <code>TypeError: unhashable type</code>.</li>\n<li>Tuple chứa list cũng không hashable.</li>\n</ul>\n<pre><code class=\"language-python\">D = {(10, 20): &quot;A&quot;, &quot;x&quot;: 1, 5: &quot;năm&quot;}\nprint(D[(10, 20)])\nfor k in [[1, 2], {1}, (1, [2])]:\n    try:\n        {k: 0}\n    except TypeError as e:\n        print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">A\nTypeError: unhashable type: 'list'\nTypeError: unhashable type: 'set'\nTypeError: unhashable type: 'list'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng list làm key, như tọa độ <code>[10, 20]</code>. Đổi sang tuple <code>(10, 20)</code>.</li>\n</ul>\n"
 },
 {
  "id": 63,
  "title": "<code>dict_keys</code>, <code>dict_values</code>, <code>dict_items</code>: view của dict",
  "code": [
   "dict_keys",
   "dict_values",
   "dict_items"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>D.keys()</code>, <code>D.values()</code>, <code>D.items()</code> không trả về list mà trả về một view: khung nhìn thẳng vào dict. Vì vậy in ra có chữ <code>dict_keys([...])</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>View tự cập nhật: dict đổi thì view thấy ngay, không cần gọi lại.</li>\n<li>Duyệt được, dùng <code>in</code>, <code>len</code> được. Nhưng không lấy chỉ số được: <code>D.keys()[0]</code> lỗi <code>TypeError</code>.</li>\n<li>Cần list thì bọc <code>list(...)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">D = {&quot;x&quot;: 1}\nk = D.keys()\nD[&quot;y&quot;] = 2\nprint(k)\nprint(list(k)[0], len(k))\ntry:\n    k[0]\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">dict_keys(['x', 'y'])\nx 2\nTypeError: 'dict_keys' object is not subscriptable\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi kết quả <code>print(D.keys())</code> là <code>['x', 'y']</code>. Python in kèm chữ <code>dict_keys(...)</code>.</li>\n</ul>\n"
 },
 {
  "id": 64,
  "title": "<code>\\n</code>: ký tự xuống dòng trong chuỗi",
  "code": [
   "\\n",
   "\\t"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>\\n</code> viết trong chuỗi là một ký tự duy nhất: ký tự xuống dòng. <code>\\t</code> là ký tự tab.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dấu <code>\\</code> báo rằng ký tự đi sau có nghĩa đặc biệt. <code>&quot;\\n&quot;</code> dài 1, không phải 2.</li>\n<li><code>print</code> gặp <code>\\n</code> thì xuống dòng. <code>repr</code> thì hiện nguyên <code>\\n</code> để bạn thấy.</li>\n<li>Dòng đọc từ file thường có <code>\\n</code> ở cuối. <code>.strip()</code> xóa nó. <code>.split(&quot;\\n&quot;)</code> cắt chuỗi thành từng dòng.</li>\n</ul>\n<pre><code class=\"language-python\">s = &quot;a\\nb&quot;\nprint(s)\nprint(len(s), repr(s))\nprint(len(&quot;x\\ty&quot;))\nprint(&quot;dòng\\n&quot;.strip() + &quot;|&quot;)\nprint(&quot;1\\n2\\n3&quot;.split(&quot;\\n&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">a\nb\n3 'a\\nb'\n3\ndòng|\n['1', '2', '3']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So <code>line == &quot;abc&quot;</code> với dòng đọc từ file: thực ra <code>line</code> là <code>&quot;abc\\n&quot;</code>, nên ra <code>False</code>. Gọi <code>.strip()</code> trước.</li>\n</ul>\n"
 },
 {
  "id": 65,
  "title": "<code>.split()</code>: cắt chuỗi thành list",
  "code": [
   ".split"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>s.split(sep)</code> cắt chuỗi <code>s</code> tại mỗi chỗ có <code>sep</code> và trả về list các mẩu chuỗi. Chuỗi <code>s</code> không đổi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Có truyền <code>sep</code>: cắt đúng tại từng chỗ có <code>sep</code>, không bỏ gì. Hai <code>sep</code> liền nhau sinh ra chuỗi rỗng <code>''</code> ở giữa.</li>\n<li>Không truyền gì (<code>split()</code>): cắt theo khoảng trắng, mọi đoạn khoảng trắng liền nhau tính là một chỗ cắt, khoảng trắng hai đầu bị bỏ.</li>\n<li>Đối số thứ hai giới hạn số lần cắt: <code>split(&quot;-&quot;, 1)</code> chỉ cắt một lần.</li>\n<li>Các mẩu luôn là chuỗi. Muốn tính toán thì đổi bằng <code>int(...)</code>, <code>float(...)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(&quot;oreo,2.8,5&quot;.split(&quot;,&quot;))\nprint(&quot;  Python  is fun &quot;.split())\nprint(&quot;a,,b&quot;.split(&quot;,&quot;), &quot;a  b&quot;.split(&quot; &quot;))\nprint(&quot;a-b-c&quot;.split(&quot;-&quot;, 1))\nten, gia = &quot;oreo,2.8&quot;.split(&quot;,&quot;)\nprint(ten, float(gia) * 2)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['oreo', '2.8', '5']\n['Python', 'is', 'fun']\n['a', '', 'b'] ['a', '', 'b']\n['a', 'b-c']\noreo 5.6\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng mẩu vừa cắt để tính mà quên đổi kiểu: <code>&quot;2.8&quot; * 2</code> ra <code>&quot;2.82.8&quot;</code>.</li>\n<li>Mở ra số tên không khớp số mẩu: <code>a, b = &quot;x,y,z&quot;.split(&quot;,&quot;)</code> lỗi <code>ValueError</code>.</li>\n</ul>\n"
 },
 {
  "id": 66,
  "title": "<code>.join()</code>: nối list chuỗi thành một chuỗi",
  "code": [
   ".join"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>sep.join(dãy)</code> nối các chuỗi trong <code>dãy</code>, xen <code>sep</code> vào giữa. Đây là phép ngược của <code>split</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chuỗi nối (<code>sep</code>) đứng trước dấu chấm, dãy nằm trong ngoặc: <code>&quot;-&quot;.join(L)</code>.</li>\n<li>Mọi phần tử phải là chuỗi. Có số thì đổi bằng <code>str</code> trước.</li>\n<li><code>&quot;&quot;.join(...)</code> nối liền, không xen gì.</li>\n<li>Trả về chuỗi mới.</li>\n</ul>\n<pre><code class=\"language-python\">print(&quot;-&quot;.join([&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]), &quot;&quot;.join([&quot;x&quot;, &quot;y&quot;]))\nprint(&quot;, &quot;.join(&quot;abc&quot;))\nnums = [1, 2, 3]\nprint(&quot;+&quot;.join(str(n) for n in nums))\ntry:\n    &quot;-&quot;.join(nums)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">a-b-c xy\na, b, c\n1+2+3\nTypeError: sequence item 0: expected str instance, int found\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết ngược <code>[&quot;a&quot;, &quot;b&quot;].join(&quot;-&quot;)</code>: lỗi <code>AttributeError</code>, vì list không có method <code>join</code>.</li>\n</ul>\n"
 },
 {
  "id": 67,
  "title": "<code>.strip()</code>: xóa khoảng trắng ở hai đầu chuỗi",
  "code": [
   ".strip",
   ".lstrip",
   ".rstrip"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>s.strip()</code> trả về chuỗi mới đã bỏ khoảng trắng (dấu cách, <code>\\n</code>, tab) ở hai đầu. Khoảng trắng ở giữa giữ nguyên.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>lstrip()</code> chỉ xóa bên trái, <code>rstrip()</code> chỉ xóa bên phải.</li>\n<li>Có đối số thì xóa các ký tự đó: <code>&quot;xyabcyx&quot;.strip(&quot;xy&quot;)</code> xóa mọi <code>x</code>, <code>y</code> ở hai đầu, theo thứ tự nào cũng được, tới khi gặp ký tự khác.</li>\n<li>Đối số là một nhóm ký tự, không phải chuỗi con.</li>\n<li>Chuỗi gốc không đổi. Muốn giữ kết quả phải gán: <code>s = s.strip()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">s = &quot;  Hello  World \\n&quot;\nprint(&quot;[&quot; + s.strip() + &quot;]&quot;)\nt = &quot;  ab  &quot;\nprint(&quot;[&quot; + t.lstrip() + &quot;]&quot;, &quot;[&quot; + t.rstrip() + &quot;]&quot;)\nprint(&quot;xyabcyx&quot;.strip(&quot;xy&quot;), &quot;abcba&quot;.strip(&quot;ab&quot;))\ns.strip()\nprint(len(s))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[Hello  World]\n[ab  ] [  ab]\nabc c\n16\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>s.strip()</code> mà không gán lại rồi tưởng <code>s</code> đã sạch: <code>len(s)</code> vẫn là <code>16</code>.</li>\n</ul>\n"
 },
 {
  "id": 68,
  "title": "<code>.replace()</code>: thay chuỗi con",
  "code": [
   ".replace"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>s.replace(cũ, mới)</code> trả về chuỗi mới, trong đó mọi chỗ có <code>cũ</code> được thay bằng <code>mới</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Thay tất cả các chỗ, từ trái sang. Đối số thứ ba giới hạn số lần thay: <code>replace(&quot;a&quot;, &quot;o&quot;, 1)</code> chỉ thay chỗ đầu tiên.</li>\n<li>Phân biệt hoa thường. Không tìm thấy thì trả về chuỗi y như cũ, không lỗi.</li>\n<li>Thay bằng <code>&quot;&quot;</code> là xóa.</li>\n<li>Chuỗi gốc không đổi.</li>\n</ul>\n<pre><code class=\"language-python\">s = &quot;banana&quot;\nprint(s.replace(&quot;a&quot;, &quot;o&quot;), s.replace(&quot;a&quot;, &quot;o&quot;, 1))\nprint(s.replace(&quot;A&quot;, &quot;o&quot;), s.replace(&quot;an&quot;, &quot;&quot;))\nprint(&quot;12,5&quot;.replace(&quot;,&quot;, &quot;.&quot;), s)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">bonono bonana\nbanana ba\n12.5 banana\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>s.replace(...)</code> mà không gán lại: <code>s</code> vẫn là chuỗi cũ như dòng cuối.</li>\n</ul>\n"
 },
 {
  "id": 69,
  "title": "<code>.upper()</code>, <code>.lower()</code>: đổi chữ hoa, chữ thường",
  "code": [
   ".upper",
   ".lower"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>s.upper()</code> trả về chuỗi mới toàn chữ hoa. <code>s.lower()</code> trả về chuỗi mới toàn chữ thường.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chỉ đổi chữ cái, kể cả chữ có dấu tiếng Việt. Số, dấu cách giữ nguyên.</li>\n<li>Chuỗi gốc không đổi.</li>\n<li>Hay dùng để so sánh không phân biệt hoa thường: đưa cả hai về <code>lower()</code> rồi so.</li>\n</ul>\n<pre><code class=\"language-python\">s = &quot;Hà Nội 2026&quot;\nprint(s.upper(), s.lower())\nprint(s)\nten = &quot;AN&quot;\nprint(ten == &quot;an&quot;, ten.lower() == &quot;an&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">HÀ NỘI 2026 hà nội 2026\nHà Nội 2026\nFalse True\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên ngoặc: <code>s.upper</code> là chính cái method, chưa được gọi. Phải viết <code>s.upper()</code>.</li>\n</ul>\n"
 },
 {
  "id": 70,
  "title": "<code>.find()</code>: tìm vị trí chuỗi con",
  "code": [
   ".find"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>s.find(x)</code> trả về chỉ số đầu tiên mà <code>x</code> xuất hiện trong <code>s</code>. Không có thì trả về <code>-1</code>, không báo lỗi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đếm từ <code>0</code>. Tìm chuỗi con thì trả về chỉ số của ký tự đầu chuỗi con.</li>\n<li>Đối số thứ hai là chỗ bắt đầu tìm: <code>s.find(&quot;a&quot;, 2)</code>.</li>\n<li><code>s.index(x)</code> làm cùng việc nhưng không tìm thấy thì lỗi <code>ValueError</code>.</li>\n<li>Chỉ cần biết có hay không thì dùng <code>x in s</code>.</li>\n</ul>\n<pre><code class=\"language-python\">s = &quot;banana&quot;\nprint(s.find(&quot;n&quot;), s.find(&quot;na&quot;), s.find(&quot;x&quot;))\nprint(s.find(&quot;a&quot;, 2))\nprint(s.find(&quot;b&quot;), bool(s.find(&quot;b&quot;)))\nprint(&quot;n&quot; in s)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">2 2 -1\n3\n0 False\nTrue\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>if s.find(&quot;b&quot;):</code> để hỏi &quot;có <code>b</code> không&quot;. <code>b</code> ở chỉ số <code>0</code> nên điều kiện sai, còn không tìm thấy (<code>-1</code>) lại là đúng. Viết <code>if &quot;b&quot; in s:</code>.</li>\n</ul>\n"
 },
 {
  "id": 71,
  "title": "<code>.count()</code>: đếm số lần xuất hiện",
  "code": [
   ".count("
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>s.count(&quot;a&quot;)</code> (chuỗi)</td>\n<td class=\"w\">số lần chuỗi con xuất hiện, không chồng lên nhau</td>\n</tr>\n<tr>\n<td class=\"w\"><code>L.count(x)</code>, <code>t.count(x)</code></td>\n<td class=\"w\">số phần tử bằng <code>x</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.count()</code> (pandas)</td>\n<td class=\"w\">số ô không thiếu (không <code>NaN</code>) ở mỗi cột</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>So bằng <code>==</code>: <code>1</code>, <code>1.0</code> và <code>True</code> đều bằng <code>1</code>.</li>\n<li>Chỉ đếm lớp ngoài: phần tử <code>[1]</code> không bằng <code>1</code>.</li>\n<li>Phân biệt hoa thường với chuỗi. Không sửa gì, chỉ trả về số.</li>\n</ul>\n<pre><code class=\"language-python\">print(&quot;banana&quot;.count(&quot;a&quot;), &quot;banana&quot;.count(&quot;ana&quot;))\nprint([1, 2, 1, [1]].count(1), (1, 1.0, True).count(1))\nprint(&quot;Banana&quot;.count(&quot;b&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">3 1\n2 3\n0\n</code></pre>\n<p><code>&quot;banana&quot;.count(&quot;ana&quot;)</code> là <code>1</code>: sau khi đếm <code>ana</code> ở chỉ số 1, Python tìm tiếp từ chỉ số 4, nên <code>ana</code> ở chỉ số 3 không được đếm.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>count(L, 1)</code> hay <code>L.count()</code> thiếu đối số: lỗi <code>NameError</code> / <code>TypeError</code>. Đúng là <code>L.count(1)</code>.</li>\n</ul>\n"
 },
 {
  "id": 72,
  "title": "<code>.index()</code>: vị trí đầu tiên của một giá trị",
  "code": [
   ".index("
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>s.index(&quot;n&quot;)</code> (chuỗi)</td>\n<td class=\"w\">chỉ số đầu tiên của chuỗi con</td>\n</tr>\n<tr>\n<td class=\"w\"><code>L.index(x)</code>, <code>t.index(x)</code></td>\n<td class=\"w\">chỉ số đầu tiên của phần tử bằng <code>x</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.index</code> (pandas, không ngoặc)</td>\n<td class=\"w\">nhãn các hàng, xem mục pandas</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chỉ trả về vị trí đầu tiên, kể cả khi giá trị lặp lại.</li>\n<li>Đối số thứ hai là chỗ bắt đầu tìm: <code>L.index(5, 2)</code>.</li>\n<li>Không tìm thấy thì lỗi <code>ValueError</code> (khác <code>find</code> của chuỗi trả <code>-1</code>).</li>\n</ul>\n<pre><code class=\"language-python\">L = [3, 5, 1, 5]\nprint(L.index(5), &quot;banana&quot;.index(&quot;n&quot;))\nprint(L.index(5, 2))\ntry:\n    L.index(9)\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 2\n3\nValueError: 9 is not in list\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>L.index(x)</code> trong vòng lặp để lấy vị trí của <code>x</code> đang duyệt: phần tử trùng giá trị luôn ra vị trí đầu. Dùng <code>enumerate</code>.</li>\n</ul>\n"
 },
 {
  "id": 73,
  "title": "<code>.startswith()</code>, <code>.endswith()</code>: kiểm tra đầu, đuôi chuỗi",
  "code": [
   ".startswith",
   ".endswith"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>s.startswith(x)</code> trả về <code>True</code> nếu <code>s</code> bắt đầu bằng <code>x</code>. <code>s.endswith(x)</code> hỏi <code>s</code> có kết thúc bằng <code>x</code> không.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trả về <code>True</code>/<code>False</code>. Phân biệt hoa thường.</li>\n<li>Truyền một tuple để hỏi &quot;bắt đầu (kết thúc) bằng một trong mấy chuỗi này không&quot;.</li>\n<li><code>s.startswith(&quot;ab&quot;)</code> cùng nghĩa với <code>s[:2] == &quot;ab&quot;</code>, nhưng không phải tự đếm độ dài.</li>\n</ul>\n<pre><code class=\"language-python\">f = &quot;baocao.csv&quot;\nprint(f.startswith(&quot;bao&quot;), f.endswith(&quot;.csv&quot;))\nprint(f.startswith(&quot;Bao&quot;), f.endswith((&quot;txt&quot;, &quot;csv&quot;)))\nprint(f[:3] == &quot;bao&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True True\nFalse True\nTrue\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>startwith</code> (thiếu <code>s</code>): lỗi <code>AttributeError</code>. Tên đúng là <code>startswith</code>, <code>endswith</code>.</li>\n</ul>\n"
 },
 {
  "id": 74,
  "title": "<code>.isdigit()</code>: chuỗi có toàn chữ số không",
  "code": [
   ".isdigit"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>s.isdigit()</code> trả về <code>True</code> nếu <code>s</code> không rỗng và mọi ký tự đều là chữ số <code>0</code> tới <code>9</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dấu chấm, dấu trừ, dấu cách không phải chữ số: <code>&quot;12.5&quot;</code>, <code>&quot;-5&quot;</code>, <code>&quot; 7&quot;</code> đều ra <code>False</code>.</li>\n<li>Chuỗi rỗng ra <code>False</code>.</li>\n<li>Hay dùng để kiểm tra trước khi <code>int(...)</code>, tránh lỗi <code>ValueError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">for s in [&quot;123&quot;, &quot;12.5&quot;, &quot;-5&quot;, &quot;&quot;, &quot; 7&quot;]:\n    print(repr(s), s.isdigit())\nprint([int(x) for x in &quot;a1b22&quot;.split(&quot;b&quot;) if x.isdigit()])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">'123' True\n'12.5' False\n'-5' False\n'' False\n' 7' False\n[22]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>isdigit()</code> để lọc số thực hay số âm: bị loại oan. Cách chắc hơn là <code>try: float(s)</code> và bắt <code>ValueError</code>.</li>\n</ul>\n"
 },
 {
  "id": 75,
  "title": "<code>.isalpha()</code>: chuỗi có toàn chữ cái không",
  "code": [
   ".isalpha",
   ".isalnum"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>s.isalpha()</code> trả về <code>True</code> nếu <code>s</code> không rỗng và mọi ký tự đều là chữ cái (kể cả chữ có dấu). <code>s.isalnum()</code> cho phép cả chữ cái lẫn chữ số.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dấu cách không phải chữ cái: <code>&quot;Nguyen An&quot;.isalpha()</code> là <code>False</code>.</li>\n<li>Chuỗi rỗng ra <code>False</code>.</li>\n<li>Gọi trên từng ký tự để đếm hoặc lọc chữ cái.</li>\n</ul>\n<pre><code class=\"language-python\">print(&quot;abc&quot;.isalpha(), &quot;Hà&quot;.isalpha(), &quot;ab1&quot;.isalpha())\nprint(&quot;Nguyen An&quot;.isalpha(), &quot;ab1&quot;.isalnum())\nprint(&quot;&quot;.isalpha())\nprint(sum(1 for c in &quot;a1b2!&quot; if c.isalpha()))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True True False\nFalse True\nFalse\n2\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Kiểm tra họ tên có dấu cách bằng <code>isalpha()</code>: luôn <code>False</code>. Bỏ dấu cách trước: <code>ten.replace(&quot; &quot;, &quot;&quot;).isalpha()</code>.</li>\n</ul>\n"
 },
 {
  "id": 76,
  "title": "<code>.append()</code>: thêm một phần tử vào cuối list",
  "code": [
   ".append"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>L.append(x)</code> gắn <code>x</code> vào cuối list <code>L</code>, sửa ngay trên <code>L</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mỗi lần thêm đúng một phần tử. <code>x</code> là list thì cả list đó thành một phần tử (list lồng).</li>\n<li>Sửa tại chỗ và trả về <code>None</code>.</li>\n<li>Mọi tên cùng trỏ list đó đều thấy thay đổi.</li>\n</ul>\n<pre><code class=\"language-python\">L = [1, 2]\nL.append(3)\nL.append([4, 5])\nprint(L, len(L))\nkq = L.append(6)\nprint(kq)\nA = [1]\nB = A\nB.append(2)\nprint(A)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2, 3, [4, 5]] 4\nNone\n[1, 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>L = L.append(x)</code>: <code>L</code> thành <code>None</code>.</li>\n<li>Muốn thêm nhiều phần tử rời mà dùng <code>append(list)</code>: dùng <code>extend</code>.</li>\n</ul>\n"
 },
 {
  "id": 77,
  "title": "<code>.extend()</code>: thêm từng phần tử của một dãy vào cuối list",
  "code": [
   ".extend"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>L.extend(dãy)</code> duyệt <code>dãy</code> và thêm từng phần tử vào cuối <code>L</code>. Giống <code>L += dãy</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đối số phải duyệt được: list, tuple, chuỗi, <code>range</code>... Chuỗi thì thêm từng ký tự.</li>\n<li>Sửa tại chỗ và trả về <code>None</code>.</li>\n<li>Khác <code>append</code>: <code>extend([4, 5])</code> thêm 2 phần tử, <code>append([4, 5])</code> thêm 1 phần tử là cả list.</li>\n</ul>\n<pre><code class=\"language-python\">L = [1, 2]\nL.extend([3, 4])\nprint(L)\nL.extend(&quot;ab&quot;)\nprint(L)\ntry:\n    L.extend(5)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2, 3, 4]\n[1, 2, 3, 4, 'a', 'b']\nTypeError: 'int' object is not iterable\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li><code>L.extend(&quot;ab&quot;)</code> tưởng thêm một chuỗi <code>&quot;ab&quot;</code>: thực ra thêm hai ký tự <code>'a'</code>, <code>'b'</code>. Muốn thêm cả chuỗi thì <code>append(&quot;ab&quot;)</code>.</li>\n</ul>\n"
 },
 {
  "id": 78,
  "title": "<code>.insert()</code>: chèn phần tử vào một vị trí",
  "code": [
   ".insert"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>L.insert(i, x)</code> chèn <code>x</code> vào trước phần tử đang ở chỉ số <code>i</code>. Các phần tử từ <code>i</code> trở đi lùi lại một chỗ.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Vị trí đứng trước, giá trị đứng sau: <code>insert(vị_trí, giá_trị)</code>.</li>\n<li><code>i</code> lớn hơn độ dài thì chèn vào cuối, không lỗi. <code>insert(0, x)</code> chèn vào đầu.</li>\n<li><code>i</code> âm đếm từ cuối: <code>insert(-1, x)</code> chèn trước phần tử cuối, không phải sau.</li>\n<li>Sửa tại chỗ và trả về <code>None</code>.</li>\n</ul>\n<pre><code class=\"language-python\">L = [&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]\nL.insert(1, &quot;X&quot;)\nprint(L)\nL.insert(0, &quot;đầu&quot;)\nL.insert(100, &quot;cuối&quot;)\nprint(L)\nL.insert(-1, &quot;?&quot;)\nprint(L)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['a', 'X', 'b', 'c']\n['đầu', 'a', 'X', 'b', 'c', 'cuối']\n['đầu', 'a', 'X', 'b', 'c', '?', 'cuối']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đảo thứ tự đối số <code>L.insert(&quot;X&quot;, 1)</code>: lỗi <code>TypeError</code>, vì vị trí phải là số nguyên.</li>\n</ul>\n"
 },
 {
  "id": 79,
  "title": "<code>.pop()</code>: lấy ra và xóa",
  "code": [
   ".pop"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>pop</code> xóa một phần tử và trả về chính phần tử đó.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>L.pop()</code></td>\n<td class=\"w\">xóa và trả về phần tử cuối</td>\n</tr>\n<tr>\n<td><code>L.pop(i)</code></td>\n<td class=\"w\">xóa và trả về phần tử ở chỉ số <code>i</code></td>\n</tr>\n<tr>\n<td><code>D.pop(key)</code></td>\n<td class=\"w\">xóa cặp có key đó, trả về value; key không có thì <code>KeyError</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>D.pop(key, mặc_định)</code></td>\n<td class=\"w\">key không có thì trả về mặc định, không lỗi</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Với list, <code>pop</code> nhận vị trí. <code>remove</code> mới nhận giá trị.</li>\n<li>List rỗng mà <code>pop()</code> thì lỗi <code>IndexError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">L = [10, 20, 30]\nx = L.pop()\ny = L.pop(0)\nprint(x, y, L)\nD = {&quot;a&quot;: 1}\nprint(D.pop(&quot;a&quot;), D, D.pop(&quot;z&quot;, 0))\ntry:\n    [].pop()\nexcept IndexError as e:\n    print(&quot;IndexError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">30 10 [20]\n1 {} 0\nIndexError: pop from empty list\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>L.pop(20)</code> để xóa giá trị 20: Python hiểu 20 là chỉ số, lỗi <code>IndexError</code>. Dùng <code>L.remove(20)</code>.</li>\n</ul>\n"
 },
 {
  "id": 80,
  "title": "<code>.remove()</code>: xóa theo giá trị",
  "code": [
   ".remove"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>L.remove(x)</code> (list)</td>\n<td class=\"w\">xóa phần tử bằng <code>x</code> đầu tiên; không có thì <code>ValueError</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>S.remove(x)</code> (set)</td>\n<td class=\"w\">xóa <code>x</code>; không có thì <code>KeyError</code></td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhận giá trị, không nhận vị trí. Tìm từ trái sang, gặp cái đầu tiên thì xóa và dừng.</li>\n<li>Các phần tử trùng phía sau được giữ lại.</li>\n<li>Sửa tại chỗ và trả về <code>None</code>.</li>\n</ul>\n<pre><code class=\"language-python\">L = [1, 2, 1, 3]\nL.remove(1)\nprint(L)\ntry:\n    L.remove(9)\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\nS = {1, 2}\nS.remove(2)\nprint(S)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2, 1, 3]\nValueError: list.remove(x): x not in list\n{1}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>remove</code> xóa mọi số <code>1</code>. Muốn xóa hết thì tạo list mới: <code>[x for x in L if x != 1]</code>.</li>\n<li>Với set mà không chắc phần tử có hay không thì dùng <code>discard</code>.</li>\n</ul>\n"
 },
 {
  "id": 81,
  "title": "<code>.sort()</code>: sắp xếp list tại chỗ",
  "code": [
   ".sort"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>L.sort()</code> sắp xếp chính list <code>L</code> theo thứ tự tăng dần. Nó không tạo list mới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trả về <code>None</code>. Muốn có list mới và giữ <code>L</code> thì dùng <code>sorted(L)</code>.</li>\n<li><code>reverse=True</code> sắp giảm dần. <code>key=hàm</code> sắp theo kết quả của hàm cho từng phần tử.</li>\n<li>Chuỗi so theo mã ký tự: chữ hoa đứng trước chữ thường.</li>\n<li>Phần tử không so được với nhau (số và chuỗi) thì lỗi <code>TypeError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">L = [3, 1, 2]\nkq = L.sort()\nprint(L, kq)\nL.sort(reverse=True)\nprint(L)\nW = [&quot;bb&quot;, &quot;a&quot;, &quot;Ccc&quot;]\nW.sort()\nprint(W)\nW.sort(key=len)\nprint(W)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2, 3] None\n[3, 2, 1]\n['Ccc', 'a', 'bb']\n['a', 'bb', 'Ccc']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>L = L.sort()</code>: <code>L</code> thành <code>None</code>.</li>\n<li>Gọi <code>.sort()</code> trên tuple hay chuỗi: lỗi <code>AttributeError</code>. Dùng <code>sorted(...)</code>.</li>\n</ul>\n"
 },
 {
  "id": 82,
  "title": "<code>.reverse()</code>: đảo ngược list tại chỗ",
  "code": [
   ".reverse"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>L.reverse()</code> đảo ngược thứ tự các phần tử của chính <code>L</code>. Nó không sắp xếp.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Sửa tại chỗ và trả về <code>None</code>.</li>\n<li>Đảo thứ tự đang có: phần tử cuối thành đầu. Không so lớn nhỏ gì cả.</li>\n<li>Muốn bản đảo ngược mới mà giữ list gốc thì dùng <code>L[::-1]</code>.</li>\n</ul>\n<pre><code class=\"language-python\">L = [3, 1, 2]\nL.reverse()\nprint(L)\nM = [3, 1, 2]\nR = M[::-1]\nprint(M, R)\nprint(L.reverse())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2, 1, 3]\n[3, 1, 2] [2, 1, 3]\nNone\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>reverse()</code> sắp giảm dần: <code>[3, 1, 2]</code> đảo thành <code>[2, 1, 3]</code>, không phải <code>[3, 2, 1]</code>. Sắp giảm dần là <code>L.sort(reverse=True)</code>.</li>\n</ul>\n"
 },
 {
  "id": 83,
  "title": "<code>.clear()</code>: xóa sạch nội dung",
  "code": [
   ".clear"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>x.clear()</code> xóa hết phần tử của list, set hoặc dict, ngay trên object đó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Sửa tại chỗ, trả về <code>None</code>. Object vẫn là object cũ, chỉ rỗng đi.</li>\n<li>Mọi tên cùng trỏ object đó đều thấy nó rỗng.</li>\n<li>Khác <code>x = []</code>: phép gán tạo list mới cho riêng tên <code>x</code>, object cũ không đổi.</li>\n</ul>\n<pre><code class=\"language-python\">A = [1, 2]\nB = A\nA.clear()\nprint(A, B)\nC = [1, 2]\nD = C\nC = []\nprint(C, D)\nS = {1, 2}\nS.clear()\nprint(S)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[] []\n[] [1, 2]\nset()\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Trong hàm, gán <code>L = []</code> để làm rỗng list truyền vào: bên ngoài không đổi. Dùng <code>L.clear()</code>.</li>\n</ul>\n"
 },
 {
  "id": 84,
  "title": "<code>.add()</code>: thêm một phần tử vào set",
  "code": [
   ".add("
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>S.add(x)</code> (set)</td>\n<td class=\"w\">thêm <code>x</code>; đã có thì set không đổi</td>\n</tr>\n<tr>\n<td class=\"w\"><code>s.add(other, fill_value=0)</code> (pandas)</td>\n<td class=\"w\">phép cộng Series/DataFrame, xem mục pandas</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mỗi lần thêm đúng một phần tử. Set không chứa trùng nên thêm giá trị đã có thì không có gì xảy ra.</li>\n<li>Phần tử phải hashable: tuple được, list không được.</li>\n<li>Sửa tại chỗ và trả về <code>None</code>.</li>\n</ul>\n<pre><code class=\"language-python\">S = {1, 2}\nS.add(3)\nS.add(2)\nprint(S)\nS.add((4, 5))\nprint(len(S))\ntry:\n    S.add([6])\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{1, 2, 3}\n4\nTypeError: unhashable type: 'list'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>.add</code> trên list: lỗi <code>AttributeError</code>. List dùng <code>.append</code>.</li>\n</ul>\n"
 },
 {
  "id": 85,
  "title": "<code>.discard()</code>: xóa khỏi set, không lỗi nếu không có",
  "code": [
   ".discard"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>S.discard(x)</code> xóa <code>x</code> khỏi set <code>S</code>. Nếu <code>x</code> không có trong set thì im lặng, không báo lỗi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Khác <code>S.remove(x)</code> duy nhất ở chỗ: không có <code>x</code> thì <code>remove</code> lỗi <code>KeyError</code>, <code>discard</code> bỏ qua.</li>\n<li>Sửa tại chỗ và trả về <code>None</code>.</li>\n<li>Chỉ có ở set. List không có <code>discard</code>.</li>\n</ul>\n<pre><code class=\"language-python\">S = {1, 2, 3}\nS.discard(2)\nS.discard(99)\nprint(S)\ntry:\n    S.remove(99)\nexcept KeyError as e:\n    print(&quot;KeyError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{1, 3}\nKeyError: 99\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>S.discard(99)</code> gây lỗi: không, chỉ <code>remove</code> mới lỗi.</li>\n</ul>\n"
 },
 {
  "id": 86,
  "title": "<code>.union()</code>: hợp hai set",
  "code": [
   ".union"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>A.union(B)</code> trả về set mới gồm mọi phần tử có ở <code>A</code> hoặc <code>B</code>. Giống <code>A | B</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tạo set mới. <code>A</code> và <code>B</code> không đổi.</li>\n<li><code>union</code> nhận cả list, tuple, và nhiều đối số. Còn <code>A | B</code> bắt buộc hai vế đều là set.</li>\n<li>Phần tử chung chỉ giữ một lần.</li>\n</ul>\n<pre><code class=\"language-python\">A = {1, 2}\nB = {2, 3}\nprint(A.union(B), A | B, A)\nprint(A.union([3, 4], (5,)))\ntry:\n    A | [3]\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{1, 2, 3} {1, 2, 3} {1, 2}\n{1, 2, 3, 4, 5}\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>A.union(B)</code> rồi tưởng <code>A</code> đã thêm phần tử. Muốn sửa <code>A</code> thì <code>A = A.union(B)</code> hoặc <code>A.update(B)</code>.</li>\n</ul>\n"
 },
 {
  "id": 87,
  "title": "<code>.intersection()</code>: giao hai set",
  "code": [
   ".intersection"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>A.intersection(B)</code> trả về set mới gồm các phần tử có ở cả <code>A</code> và <code>B</code>. Giống <code>A &amp; B</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tạo set mới, <code>A</code> không đổi.</li>\n<li>Nhận được list, tuple. Hay dùng để tìm phần chung của hai list: <code>set(L1).intersection(L2)</code>.</li>\n<li>Không có phần chung thì ra <code>set()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">A = {1, 2, 3, 4}\nB = {3, 4, 5}\nprint(A.intersection(B), A &amp; B)\nprint(A.intersection([4, 9]), A)\nL1 = [&quot;An&quot;, &quot;Bình&quot;]\nL2 = [&quot;Bình&quot;, &quot;Chi&quot;]\nprint(set(L1).intersection(L2))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{3, 4} {3, 4}\n{4} {1, 2, 3, 4}\n{'Bình'}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>.intersection</code> trên list: lỗi <code>AttributeError</code>. Đổi sang set trước.</li>\n</ul>\n"
 },
 {
  "id": 88,
  "title": "<code>.difference()</code>: hiệu hai set",
  "code": [
   ".difference"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>A.difference(B)</code> trả về set mới gồm phần tử có ở <code>A</code> mà không có ở <code>B</code>. Giống <code>A - B</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Thứ tự quan trọng: <code>A.difference(B)</code> khác <code>B.difference(A)</code>.</li>\n<li>Tạo set mới, <code>A</code> không đổi.</li>\n<li>Nhận được nhiều đối số, bỏ phần tử của tất cả.</li>\n</ul>\n<pre><code class=\"language-python\">A = {1, 2, 3, 4}\nB = {3, 4, 5}\nprint(A.difference(B), B.difference(A))\nprint(A - B, A)\nprint(A.difference([1], [2]))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{1, 2} {5}\n{1, 2} {1, 2, 3, 4}\n{3, 4}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm với hiệu đối xứng: phần tử <code>5</code> chỉ có ở <code>B</code> không nằm trong <code>A.difference(B)</code>. Lấy phần khác nhau của cả hai thì dùng <code>A ^ B</code>.</li>\n</ul>\n"
 },
 {
  "id": 89,
  "title": "<code>.keys()</code>: các key của dict",
  "code": [
   ".keys"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>D.keys()</code> trả về view chứa các key của dict, theo thứ tự thêm vào.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>In ra dạng <code>dict_keys([...])</code>. Không lấy chỉ số được; cần list thì <code>list(D.keys())</code>.</li>\n<li>Duyệt thẳng <code>for k in D:</code> cũng ra các key, nên thường không cần <code>.keys()</code>.</li>\n<li><code>k in D</code> và <code>k in D.keys()</code> cho cùng kết quả.</li>\n</ul>\n<pre><code class=\"language-python\">D = {&quot;oreo&quot;: 5, &quot;kitkat&quot;: 7}\nprint(D.keys())\nprint(list(D.keys()), &quot;oreo&quot; in D.keys())\nfor k in D:\n    print(k)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">dict_keys(['oreo', 'kitkat'])\n['oreo', 'kitkat'] True\noreo\nkitkat\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>D.keys()[0]</code> để lấy key đầu: lỗi <code>TypeError</code>. Viết <code>list(D)[0]</code>.</li>\n</ul>\n"
 },
 {
  "id": 90,
  "title": "<code>.values()</code>: các value của dict",
  "code": [
   ".values("
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>D.values()</code> trả về view chứa các value của dict, theo thứ tự key.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dùng được với <code>sum</code>, <code>max</code>, <code>min</code>, <code>in</code>, <code>list</code>.</li>\n<li>Chỉ có value, mất thông tin key nào. Cần cả hai thì dùng <code>.items()</code>.</li>\n<li><code>x in D</code> hỏi key; muốn hỏi value thì <code>x in D.values()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">D = {&quot;oreo&quot;: 5, &quot;kitkat&quot;: 7, &quot;mentos&quot;: 5}\nprint(D.values())\nprint(sum(D.values()), max(D.values()))\nprint(5 in D, 5 in D.values())\nprint(list(D.values()).count(5))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">dict_values([5, 7, 5])\n17 7\nFalse True\n2\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>max(D.values())</code> khi đề hỏi &quot;key nào lớn nhất&quot;: chỉ ra số <code>7</code>. Muốn key thì <code>max(D, key=D.get)</code>.</li>\n</ul>\n"
 },
 {
  "id": 91,
  "title": "<code>.items()</code>: các cặp (key, value) của dict",
  "code": [
   ".items("
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>D.items()</code> trả về view chứa các tuple <code>(key, value)</code>. Dùng khi cần cả key lẫn value.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hay gặp nhất: <code>for k, v in D.items():</code>. Mỗi lượt Python lấy một cặp rồi mở ra: phần tử thứ nhất vào <code>k</code>, thứ hai vào <code>v</code>. <code>k</code>, <code>v</code> là tên tự đặt.</li>\n<li>Sắp xếp hay tìm max theo value: <code>key=lambda kv: kv[1]</code>, vì <code>kv[1]</code> là value của cặp.</li>\n</ul>\n<pre><code class=\"language-python\">D = {&quot;oreo&quot;: 5, &quot;kitkat&quot;: 7}\nprint(D.items())\nfor ten, sl in D.items():\n    print(ten, sl)\nprint(max(D.items(), key=lambda kv: kv[1]))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">dict_items([('oreo', 5), ('kitkat', 7)])\noreo 5\nkitkat 7\n('kitkat', 7)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>for k, v in D:</code> (thiếu <code>.items()</code>): Python mở từng key. Key <code>'oreo'</code> có 4 ký tự nên lỗi <code>ValueError: too many values to unpack</code>.</li>\n</ul>\n"
 },
 {
  "id": 92,
  "title": "<code>.get()</code>: lấy value, không lỗi nếu thiếu key",
  "code": [
   ".get"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>D.get(key, mặc_định)</code> trả về value của <code>key</code>. Không có <code>key</code> thì trả về <code>mặc_định</code> (bỏ trống thì là <code>None</code>), không báo lỗi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Khác <code>D[key]</code>: thiếu key thì <code>D[key]</code> lỗi <code>KeyError</code>, còn <code>get</code> trả mặc định.</li>\n<li><code>get</code> chỉ đọc, không thêm key vào dict.</li>\n<li>Mẫu đếm tần suất: <code>freq[x] = freq.get(x, 0) + 1</code>. Vế phải tính trước, rồi mới gán.</li>\n<li><code>key=D.get</code> (không ngoặc) đưa chính method <code>get</code> cho <code>max</code>/<code>sorted</code> để chúng tự gọi với từng key.</li>\n</ul>\n<pre><code class=\"language-python\">D = {&quot;a&quot;: 3}\nprint(D.get(&quot;a&quot;), D.get(&quot;z&quot;), D.get(&quot;z&quot;, 0))\nprint(D)\nfreq = {}\nfor ch in &quot;banana&quot;:\n    freq[ch] = freq.get(ch, 0) + 1\nprint(freq, max(freq, key=freq.get))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">3 None 0\n{'a': 3}\n{'b': 1, 'a': 3, 'n': 2} a\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>key=freq.get()</code> (có ngoặc): Python gọi <code>get</code> ngay mà không có key nào, lỗi <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 93,
  "title": "<code>.update()</code>: gộp thêm vào dict (hoặc set)",
  "code": [
   ".update"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>D.update(D2)</code> đưa mọi cặp của <code>D2</code> vào <code>D</code>, sửa ngay trên <code>D</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Key đã có: value bị ghi đè, key giữ chỗ cũ. Key mới: thêm vào cuối.</li>\n<li>Nhận cả dạng <code>D.update(b=2)</code>.</li>\n<li>Với set, <code>S.update(dãy)</code> thêm mọi phần tử của dãy.</li>\n<li>Sửa tại chỗ và trả về <code>None</code>.</li>\n</ul>\n<pre><code class=\"language-python\">D = {&quot;oreo&quot;: 5, &quot;kitkat&quot;: 7}\nD.update({&quot;a&quot;: 1, &quot;oreo&quot;: 6})\nprint(D)\nD.update(b=2)\nprint(D)\nS = {1}\nS.update([2, 3])\nprint(S)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{'oreo': 6, 'kitkat': 7, 'a': 1}\n{'oreo': 6, 'kitkat': 7, 'a': 1, 'b': 2}\n{1, 2, 3}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>D = D.update(D2)</code>: <code>D</code> thành <code>None</code>.</li>\n</ul>\n"
 },
 {
  "id": 94,
  "title": "<code>.setdefault()</code>: lấy value, thiếu thì thêm mặc định",
  "code": [
   ".setdefault"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>D.setdefault(key, mặc_định)</code> trả về value của <code>key</code>. Nếu chưa có <code>key</code>, nó gán <code>D[key] = mặc_định</code> trước rồi trả về giá trị đó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Key đã có: không sửa gì, trả về value cũ.</li>\n<li>Key chưa có: thêm key vào dict. Đây là chỗ khác <code>get</code> (chỉ đọc).</li>\n<li>Hay dùng để gom nhóm: <code>D.setdefault(k, []).append(x)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">D = {&quot;a&quot;: 1}\nprint(D.setdefault(&quot;a&quot;, 99), D.setdefault(&quot;b&quot;, 0))\nprint(D)\nnhom = {}\nfor ten in [&quot;An&quot;, &quot;Bình&quot;, &quot;Anh&quot;]:\n    nhom.setdefault(ten[0], []).append(ten)\nprint(nhom)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 0\n{'a': 1, 'b': 0}\n{'A': ['An', 'Anh'], 'B': ['Bình']}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>setdefault(&quot;a&quot;, 99)</code> ghi đè value thành <code>99</code>. Key đã có thì value giữ nguyên.</li>\n</ul>\n"
 },
 {
  "id": 95,
  "title": "<code>*</code>: dấu sao, nghĩa tuỳ chỗ đứng",
  "code": [
   "*"
  ],
  "text": [],
  "muc": "1.4",
  "day": 2,
  "html": "<p>Dấu <code>*</code> làm việc khác nhau tuỳ nó đứng ở đâu. Nhìn chỗ đứng trước, rồi mới đọc nghĩa.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\">giữa hai giá trị: <code>3 * 2</code>, <code>[0] * 3</code></td>\n<td class=\"w\">nhân số; lặp lại list hay chuỗi</td>\n</tr>\n<tr>\n<td class=\"w\">bên trái <code>=</code>: <code>first, *rest = L</code></td>\n<td class=\"w\">gom phần còn lại thành list</td>\n</tr>\n<tr>\n<td class=\"w\">khi gọi hàm: <code>print(*L)</code></td>\n<td class=\"w\">mở dãy thành các đối số rời</td>\n</tr>\n<tr>\n<td class=\"w\">trong <code>def</code>: <code>def f(*args)</code></td>\n<td class=\"w\">gom đối số vị trí thừa thành tuple</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc khi <code>*</code> đứng bên trái <code>=</code>:</strong></p>\n<ul>\n<li>Python không đọc nghĩa của tên. Vị trí so với dấu <code>*</code> mới quyết định biến nhận gì.</li>\n<li>Biến không có <code>*</code> đứng trước <code>*</code>: lấy từ đầu dãy, mỗi biến một phần tử. Biến đứng sau <code>*</code>: lấy từ cuối dãy.</li>\n<li>Biến có <code>*</code> gom các phần tử còn lại ở giữa thành list (có thể là <code>[]</code>). Mỗi vế trái chỉ được một dấu <code>*</code>.</li>\n</ul>\n<pre><code class=\"language-python\">second, *rest = [1, 2, 3, 4]\nprint(second, rest)\n*head, last = [1, 2, 3, 4]\nprint(head, last)\n_, second, *rest = [1, 2, 3, 4]\nprint(second, rest)\nprint(*[1, 2, 3], [0] * 3)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 [2, 3, 4]\n[1, 2, 3] 4\n2 [3, 4]\n1 2 3 [0, 0, 0]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng đặt tên <code>second</code> thì lấy phần tử thứ hai. Nó đứng đầu nên vẫn lấy <code>1</code>. Muốn lấy phần tử thứ hai phải có một biến đứng trước nó: <code>_, second, *rest</code>.</li>\n<li>Viết hai dấu sao <code>*a, *b = L</code>: lỗi <code>SyntaxError: multiple starred expressions in assignment</code>.</li>\n</ul>\n"
 },
 {
  "id": 96,
  "title": "Unpacking: gán nhiều biến từ một dãy",
  "code": [],
  "text": [
   "unpacking",
   "unpack",
   "mở gói"
  ],
  "muc": "1.4",
  "day": 2,
  "html": "<p>Unpacking (mở gói) là lấy từng phần tử của một dãy rồi gán vào nhiều biến chỉ bằng một lệnh.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python tính xong vế phải trước, rồi mới gán cho vế trái.</li>\n<li>Không có <code>*</code>: phần tử thứ 1 vào biến thứ 1, phần tử thứ 2 vào biến thứ 2... Số biến phải bằng số phần tử.</li>\n<li>Đếm lệch thì báo <code>ValueError</code> ngay, trước khi gán, nên không biến nào bị đổi.</li>\n<li>Vế phải là thứ gì duyệt được cũng mở được: list, tuple, chuỗi (ra từng ký tự), dict (ra các key).</li>\n</ul>\n<pre><code class=\"language-python\">c, b, a = [1, 2, 3]\nprint(a, b, c)\nh1, h2 = &quot;hi&quot;\nk1, k2 = {&quot;oreo&quot;: 5, &quot;kitkat&quot;: 7}\nprint(h1, h2, k1, k2)\na = 0\ntry:\n    a, b = [1, 2, 3]\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\nprint(a)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">3 2 1\nh i oreo kitkat\nValueError: too many values to unpack (expected 2)\n0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thiếu phần tử: <code>a, b, c = [1, 2]</code> báo <code>ValueError: not enough values to unpack</code>.</li>\n<li>Tưởng mở dict ra cặp key-value. Mở dict chỉ ra key; muốn cặp thì mở <code>D.items()</code>.</li>\n</ul>\n"
 },
 {
  "id": 97,
  "title": "<code>a, b = b, a</code>: hoán đổi hai biến không cần biến tạm",
  "code": [],
  "text": [
   "hoán đổi",
   "swap"
  ],
  "muc": "1.4",
  "day": 2,
  "html": "<p>Lệnh <code>a, b = b, a</code> đổi chỗ giá trị của <code>a</code> và <code>b</code> trong một dòng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bước 1: Python đọc hết vế phải với giá trị hiện tại, gói thành một tuple tạm, ví dụ <code>(2, 1)</code>.</li>\n<li>Bước 2: mới gán theo vị trí: <code>a</code> lấy phần tử đầu, <code>b</code> lấy phần tử sau.</li>\n<li>Vì vế phải đã tính xong, việc gán <code>a</code> không làm đổi giá trị <code>b</code> sẽ nhận.</li>\n</ul>\n<pre><code class=\"language-python\">a, b = 1, 2\na, b = b, a\nprint(a, b)\na, b = 1, 2\na, b = b, a + b\nprint(a, b)\na, b = 1, 2\na = b\nb = a\nprint(a, b)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">2 1\n2 3\n2 2\n</code></pre>\n<p>Dòng <code>a, b = b, a + b</code>: vế phải tính bằng <code>a = 1</code>, <code>b = 2</code> thành <code>(2, 3)</code>, rồi mới gán. Tách thành <code>a = b</code> rồi <code>b = a</code> thì <code>a</code> đã thành <code>2</code> trước khi <code>b</code> đọc nó, nên mất giá trị <code>1</code>.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tính <code>a, b = b, a + b</code> như hai lệnh rời (<code>a + b</code> dùng <code>a</code> mới): ra <code>2 4</code>, sai. Đúng là <code>2 3</code>.</li>\n</ul>\n"
 },
 {
  "id": 98,
  "title": "Unpack lồng nhau: khớp từng tầng ngoặc",
  "code": [],
  "text": [
   "unpack lồng nhau",
   "unpacking lồng nhau"
  ],
  "muc": "1.4",
  "day": 2,
  "html": "<p>Vế trái có ngoặc bên trong thì Python mở từng tầng: tầng ngoài trước, tầng trong sau.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tầng ngoài: đếm số chỗ ở vế trái, ghép theo vị trí với vế phải. Một chỗ có ngoặc <code>(q, r)</code> nhận nguyên một phần tử.</li>\n<li>Tầng trong: phần tử đó lại được mở tiếp vào <code>q</code>, <code>r</code> theo đúng quy tắc unpacking.</li>\n<li>Không có ngoặc thì không mở tầng trong: biến nhận nguyên cả tuple (dòng thứ hai bên dưới).</li>\n</ul>\n<pre><code class=\"language-python\">p, (q, r) = 1, (2, 3)\nprint(p, q, r)\np, q = 1, (2, 3)\nprint(p, q)\nD = {&quot;oreo&quot;: 5, &quot;kitkat&quot;: 7}\nfor i, (k, v) in enumerate(D.items()):\n    print(i, k, v)\ntry:\n    for i, k, v in enumerate(D.items()):\n        pass\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 2 3\n1 (2, 3)\n0 oreo 5\n1 kitkat 7\nValueError: not enough values to unpack (expected 3, got 2)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>for i, k, v in enumerate(...)</code>: mỗi lượt chỉ có 2 phần tử ở tầng ngoài là <code>(0, ('oreo', 5))</code>, nên lỗi <code>ValueError</code>.</li>\n<li>Mở một số ở tầng trong: <code>p, (q, r) = 1, 2</code> lỗi <code>TypeError: cannot unpack non-iterable int object</code>.</li>\n</ul>\n"
 },
 {
  "id": 99,
  "title": "<code>{**d1, **d2}</code>: gộp dict thành dict mới",
  "code": [
   "{**"
  ],
  "text": [
   "gộp dict"
  ],
  "muc": "1.4",
  "day": 2,
  "html": "<p><code>{**d1, **d2}</code> tạo một dict mới chứa các cặp của <code>d1</code> rồi các cặp của <code>d2</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python tạo dict rỗng, chép lần lượt từng cặp của <code>d1</code>, rồi từng cặp của <code>d2</code>.</li>\n<li>Key trùng thì giá trị viết sau ghi đè. Key đó vẫn giữ chỗ cũ trong thứ tự.</li>\n<li><code>d1</code>, <code>d2</code> không bị đổi.</li>\n<li>Khi gọi hàm, <code>f(**D)</code> mở dict thành các đối số có tên: <code>f(**{&quot;a&quot;: 1})</code> giống <code>f(a=1)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">d1 = {&quot;a&quot;: 1, &quot;b&quot;: 0}\nd2 = {&quot;b&quot;: 2, &quot;c&quot;: 3}\nprint({**d1, **d2})\nprint({**d2, **d1})\nprint({**d1, &quot;b&quot;: 9}, d1)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{'a': 1, 'b': 2, 'c': 3}\n{'b': 0, 'c': 3, 'a': 1}\n{'a': 1, 'b': 9} {'a': 1, 'b': 0}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đảo thứ tự <code>{**d2, **d1}</code> mà quên rằng dict viết sau thắng: <code>'b'</code> thành <code>0</code> chứ không phải <code>2</code>.</li>\n<li>Tưởng <code>'b'</code> dời xuống cuối khi bị ghi đè. Nó vẫn đứng ở chỗ được thêm lần đầu.</li>\n</ul>\n"
 },
 {
  "id": 100,
  "title": "Hàm trả về nhiều giá trị: thật ra là một tuple",
  "code": [],
  "text": [
   "trả về nhiều giá trị"
  ],
  "muc": "1.4",
  "day": 2,
  "html": "<p><code>return a, b</code> không trả về hai thứ. Nó trả về một tuple <code>(a, b)</code>, và nơi gọi thường mở gói tuple đó ra hai biến.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dấu phẩy tạo tuple: <code>return lo, hi</code> giống <code>return (lo, hi)</code>.</li>\n<li>Gán cho một biến thì biến đó nhận cả tuple.</li>\n<li>Gán cho hai biến thì unpacking: số biến phải bằng số phần tử trong tuple.</li>\n</ul>\n<pre><code class=\"language-python\">def min_max(L):\n    return min(L), max(L)\n\nkq = min_max([4, 1, 9])\nprint(kq, type(kq).__name__)\nlo, hi = min_max([4, 1, 9])\nprint(lo, hi)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">(1, 9) tuple\n1 9\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>lo, hi, x = min_max(...)</code>: tuple chỉ có 2 phần tử nên lỗi <code>ValueError</code>.</li>\n<li>Tưởng <code>print(kq)</code> in <code>1 9</code>. Nó in cả tuple <code>(1, 9)</code>.</li>\n</ul>\n"
 },
 {
  "id": 101,
  "title": "<code>_</code>: tên biến cho giá trị không dùng tới",
  "code": [
   "_"
  ],
  "text": [],
  "muc": "1.4",
  "day": 2,
  "html": "<p><code>_</code> là một tên biến bình thường. Người ta quy ước đặt <code>_</code> cho giá trị bắt buộc phải nhận nhưng không dùng tới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>_</code> không phải từ khoá. Python vẫn gán giá trị vào nó như mọi biến khác.</li>\n<li><code>for _ in range(3)</code>: lặp 3 lần, không cần biến đếm.</li>\n<li><code>_, second, *rest = L</code>: <code>_</code> chiếm chỗ phần tử đầu, để <code>second</code> lấy phần tử thứ hai.</li>\n<li>Dùng <code>_</code> nhiều lần trong một lệnh thì nó giữ giá trị gán sau cùng.</li>\n</ul>\n<pre><code class=\"language-python\">for _ in range(3):\n    print(&quot;hi&quot;, end=&quot; &quot;)\nprint()\n_, b = (10, 20)\nprint(_, b)\n_, _, c = [1, 2, 3]\nprint(_, c)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">hi hi hi \n10 20\n2 3\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>_</code> vứt bỏ giá trị. Giá trị vẫn nằm trong <code>_</code>, chỉ là bạn không dùng.</li>\n</ul>\n"
 },
 {
  "id": 102,
  "title": "<code>first</code>, <code>rest</code>, <code>head</code>, <code>last</code>: chỉ là tên tự đặt",
  "code": [
   "first",
   "rest",
   "head",
   "last",
   "second"
  ],
  "text": [],
  "muc": "1.4",
  "day": 2,
  "html": "<p>Các tên này không có nghĩa đặc biệt với Python. Đổi thành <code>x</code>, <code>y</code> thì kết quả y hệt.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trong unpacking, vị trí của biến và dấu <code>*</code> quyết định biến nhận gì, không phải tên.</li>\n<li><code>first, *rest = L</code>: <code>first</code> đứng trước <code>*</code> nên lấy phần tử đầu, vì nó ở vị trí đầu chứ không phải vì tên là &quot;first&quot;.</li>\n<li><code>*head, last = L</code>: <code>last</code> đứng sau <code>*</code> nên lấy phần tử cuối. <code>*head</code> gom phần còn lại thành list.</li>\n</ul>\n<pre><code class=\"language-python\">first, *rest = [1, 2, 3, 4]\nsecond, *rest = [1, 2, 3, 4]\nprint(first, second)\n*last, first = [1, 2, 3, 4]\nprint(last, first)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 1\n[1, 2, 3] 4\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đổi <code>first</code> thành <code>second</code> rồi tưởng lấy phần tử thứ hai. Vẫn là <code>1</code>.</li>\n<li>Đặt <code>*last</code> mà tưởng nó là phần tử cuối. Có <code>*</code> thì luôn là list gom phần còn lại.</li>\n</ul>\n"
 },
 {
  "id": 103,
  "title": "<code>*args</code>: gom đối số vị trí thừa thành tuple",
  "code": [
   "*args",
   "args"
  ],
  "text": [],
  "muc": "1.5",
  "day": 2,
  "html": "<p>Trong <code>def</code>, tham số có một dấu <code>*</code> gom mọi đối số vị trí (không kèm tên) còn thừa thành một tuple.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đối số vị trí điền lần lượt vào các tham số thường trước. Phần thừa mới vào <code>args</code>.</li>\n<li><code>args</code> luôn là tuple, kể cả khi rỗng <code>()</code> hay chỉ có một phần tử <code>(2,)</code>.</li>\n<li>Tên <code>args</code> là quy ước, tự đặt được (<code>*values</code>). Dấu <code>*</code> mới là phần bắt buộc.</li>\n<li>Đã có list mà muốn đưa vào thì gọi kèm <code>*</code>: <code>f(*L)</code> mở list thành đối số rời.</li>\n</ul>\n<pre><code class=\"language-python\">def f(a, *args):\n    print(a, args)\n\nf(1, 2, 3)\nf(1)\nnums = [10, 20]\nf(0, *nums)\nf(0, nums)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 (2, 3)\n1 ()\n0 (10, 20)\n0 ([10, 20],)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>args</code> là list <code>[2, 3]</code>. Nó là tuple <code>(2, 3)</code>.</li>\n<li>Quên <code>*</code> khi gọi <code>f(0, nums)</code>: cả list thành một phần tử, <code>args = ([10, 20],)</code>.</li>\n</ul>\n"
 },
 {
  "id": 104,
  "title": "<code>**kwargs</code>: gom đối số có tên thừa thành dict",
  "code": [
   "**kwargs",
   "kwargs",
   "**kw"
  ],
  "text": [],
  "muc": "1.5",
  "day": 2,
  "html": "<p>Trong <code>def</code>, tham số có hai dấu <code>*</code> gom mọi đối số có tên (<code>tên=giá_trị</code>) không trùng tham số nào thành một dict.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Key là tên đối số dạng chuỗi, value là giá trị. Giữ đúng thứ tự bạn truyền.</li>\n<li>Tên trùng một tham số thường thì điền vào tham số đó, không vào <code>kwargs</code>.</li>\n<li><code>**kwargs</code> phải đứng cuối danh sách tham số. Tên <code>kwargs</code> tự đặt được.</li>\n<li>Khi gọi, <code>f(**D)</code> mở dict <code>D</code> thành các đối số có tên.</li>\n</ul>\n<pre><code class=\"language-python\">def show(a, **kwargs):\n    print(a, kwargs)\n\nshow(1, x=4, y=5)\nshow(a=1, x=2)\nshow(**{&quot;a&quot;: 1, &quot;x&quot;: 2})\nshow(1)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 {'x': 4, 'y': 5}\n1 {'x': 2}\n1 {'x': 2}\n1 {}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đặt <code>**kwargs</code> trước <code>*args</code>: <code>def f(**kw, *a)</code> báo <code>SyntaxError</code>.</li>\n<li>Tưởng <code>a=1</code> cũng vào <code>kwargs</code>. <code>a</code> trùng tên tham số nên điền vào <code>a</code>.</li>\n</ul>\n"
 },
 {
  "id": 105,
  "title": "Đối số vị trí và đối số có tên: Python ghép vào tham số ra sao",
  "code": [],
  "text": [
   "đối số vị trí",
   "đối số có tên",
   "đối số theo tên",
   "positional argument",
   "keyword argument"
  ],
  "muc": "1.5",
  "day": 2,
  "html": "<p>Đối số vị trí là truyền theo thứ tự: <code>f(1, 2)</code>. Đối số có tên là truyền kèm tên tham số: <code>f(b=2)</code>.</p>\n<p><strong>Quy tắc (theo đúng thứ tự):</strong></p>\n<ul>\n<li>Đối số vị trí điền lần lượt vào tham số thường, từ trái sang. Thừa thì vào <code>*args</code>, không có <code>*args</code> thì <code>TypeError</code>.</li>\n<li>Đối số có tên điền vào tham số trùng tên; không trùng thì vào <code>**kwargs</code>.</li>\n<li>Tham số còn trống lấy giá trị mặc định; không có mặc định thì <code>TypeError</code>.</li>\n<li>Một tham số nhận hai lần (vị trí và tên) thì <code>TypeError</code>. Đối số vị trí phải viết trước đối số có tên.</li>\n</ul>\n<pre><code class=\"language-python\">def g(a, b=10):\n    print(a, b)\n\ng(1)\ng(b=2, a=1)\ntry:\n    g(1, a=3)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\ntry:\n    g()\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 10\n1 2\nTypeError: g() got multiple values for argument 'a'\nTypeError: g() missing 1 required positional argument: 'a'\n</code></pre>\n<p><code>g(1, a=3)</code>: <code>1</code> đã điền vào <code>a</code> theo vị trí, rồi <code>a=3</code> điền lần nữa.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>g(a=1, 2)</code>: <code>SyntaxError: positional argument follows keyword argument</code>.</li>\n</ul>\n"
 },
 {
  "id": 106,
  "title": "Tham số mặc định: giá trị dùng khi không truyền",
  "code": [],
  "text": [
   "tham số mặc định",
   "giá trị mặc định"
  ],
  "muc": "1.5",
  "day": 2,
  "html": "<p><code>def g(a, b=10)</code> nghĩa là gọi mà không truyền <code>b</code> thì <code>b</code> lấy <code>10</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Truyền giá trị thì giá trị truyền vào ghi đè mặc định.</li>\n<li>Giá trị mặc định được tính một lần, lúc chạy dòng <code>def</code>, rồi cất trong <code>g.__defaults__</code>.</li>\n<li>Tham số có mặc định phải đứng sau tham số không có mặc định.</li>\n<li>Thứ tự trong <code>def</code>: thường, mặc định, <code>*args</code>, <code>**kwargs</code>.</li>\n</ul>\n<pre><code class=\"language-python\">x = 5\ndef g(a, b=x):\n    return a + b\nx = 100\nprint(g(1), g(1, 2))\nprint(g.__defaults__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">6 3\n(5,)\n</code></pre>\n<p><code>b=x</code> lấy giá trị <code>5</code> lúc <code>def</code> chạy. Đổi <code>x</code> thành <code>100</code> sau đó không ảnh hưởng.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>def f(a=1, b)</code>: <code>SyntaxError: parameter without a default follows parameter with a default</code>.</li>\n<li>Dùng list làm mặc định (<code>L=[]</code>): list đó dùng chung qua mọi lần gọi (xem mục 4.7).</li>\n</ul>\n"
 },
 {
  "id": 107,
  "title": "<code>lambda</code>: hàm không tên viết trên một dòng",
  "code": [
   "lambda"
  ],
  "text": [],
  "muc": "2.1",
  "day": 5,
  "html": "<p><code>lambda x: x ** 2</code> là một hàm nhận <code>x</code> và trả về <code>x ** 2</code>. Nó giống <code>def</code> nhưng không cần tên và chỉ viết một dòng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dạng: <code>lambda tham_số: biểu_thức</code>. Trước dấu <code>:</code> là tham số, sau dấu <code>:</code> là giá trị trả về. Không viết <code>return</code>.</li>\n<li>Chữ bắt buộc là <code>lambda</code> và dấu <code>:</code>. Tên tham số như <code>x</code> là tên tự đặt.</li>\n<li>Chỉ chứa một biểu thức: không gán <code>=</code>, không <code>return</code>, không khối nhiều dòng. Biểu thức <code>A if đk else B</code> thì được.</li>\n<li>Nhiều tham số ghép theo vị trí: <code>add(2, 3)</code> cho <code>a = 2</code>, <code>b = 3</code>.</li>\n</ul>\n<pre><code class=\"language-python\">square = lambda x: x ** 2\nadd = lambda a, b: a + b\nprint(square(4), add(2, 3))\nparity = lambda n: &quot;chẵn&quot; if n % 2 == 0 else &quot;lẻ&quot;\nprint(parity(4), parity(7))\nprint(sorted([&quot;bb&quot;, &quot;a&quot;, &quot;ccc&quot;], key=lambda w: len(w)))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">16 5\nchẵn lẻ\n['a', 'bb', 'ccc']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>lambda x: return x * 2</code>: lỗi <code>SyntaxError</code>.</li>\n<li>Tạo lambda trong vòng lặp rồi gọi sau: mọi lambda cùng thấy giá trị cuối của biến lặp (xem <code>lambda i=i</code>).</li>\n</ul>\n"
 },
 {
  "id": 108,
  "title": "<code>map()</code>: áp một hàm lên từng phần tử",
  "code": [
   "map"
  ],
  "text": [],
  "muc": "2.1",
  "day": 5,
  "html": "<p><code>map(hàm, dãy)</code> gọi <code>hàm</code> cho từng phần tử của <code>dãy</code> và đưa ra các giá trị hàm trả về.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đối số thứ nhất là hàm (viết không ngoặc), thứ hai là dãy.</li>\n<li>Số phần tử và thứ tự giữ nguyên: lượt 1 gọi với phần tử 1, lượt 2 với phần tử 2...</li>\n<li>Trả về một iterator kiểu <code>map</code>, chưa tính gì. Bọc <code>list(...)</code> mới thấy kết quả, và chỉ duyệt được một lần.</li>\n<li>Nhiều dãy: <code>map(f, A, B)</code> gọi <code>f(A[0], B[0])</code>, <code>f(A[1], B[1])</code>... và dừng ở dãy ngắn nhất.</li>\n</ul>\n<pre><code class=\"language-python\">nums = [5, 2, 8, 1]\nprint(list(map(lambda x: x * 2, nums)))\nprint(list(map(str, nums)))\nprint(list(map(lambda x: x &gt; 3, nums)))\nm = map(abs, [-1, -2])\nprint(type(m).__name__, list(m), list(m))\nprint(list(map(lambda a, b: a + b, [1, 2], [10, 20, 30])))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[10, 4, 16, 2]\n['5', '2', '8', '1']\n[True, False, True, False]\nmap [1, 2] []\n[11, 22]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li><code>print(map(...))</code> chỉ in <code>&lt;map object at ...&gt;</code>. Phải bọc <code>list(...)</code>.</li>\n<li>Tưởng <code>map</code> lọc phần tử. Nó giữ giá trị hàm trả về, kể cả <code>True</code>/<code>False</code>. Lọc là việc của <code>filter</code>.</li>\n</ul>\n"
 },
 {
  "id": 109,
  "title": "<code>filter()</code>: giữ các phần tử thoả điều kiện",
  "code": [
   "filter"
  ],
  "text": [],
  "muc": "2.1",
  "day": 5,
  "html": "<p><code>filter(hàm, dãy)</code> gọi <code>hàm</code> cho từng phần tử, chỉ giữ những phần tử mà hàm trả về giá trị được coi là đúng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hàm trả về truthy (<code>True</code>, số khác <code>0</code>, chuỗi không rỗng...) thì giữ, falsy thì bỏ.</li>\n<li>Kết quả là các phần tử gốc, không phải <code>True</code>/<code>False</code>. Thứ tự giữ như dãy gốc.</li>\n<li>Trả về iterator: bọc <code>list(...)</code> để xem, chỉ duyệt được một lần.</li>\n<li><code>filter(None, dãy)</code> giữ các phần tử tự nó truthy.</li>\n</ul>\n<pre><code class=\"language-python\">nums = [5, 2, 8, 1]\nprint(list(filter(lambda x: x &gt; 3, nums)))\nprint(list(filter(lambda x: x % 2, [1, 2, 3, 4, 5])))\nprint(list(filter(None, [0, 1, &quot;&quot;, &quot;a&quot;, None])))\nprint(list(filter(lambda x: x &gt; 9, nums)))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[5, 8]\n[1, 3, 5]\n[1, 'a']\n[]\n</code></pre>\n<p><code>x % 2</code> trả <code>1</code> với số lẻ (truthy, giữ) và <code>0</code> với số chẵn (falsy, bỏ).</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>filter</code> trả về <code>[True, False, ...]</code>. Đó là <code>map</code>. <code>filter</code> trả về phần tử gốc.</li>\n<li>Đảo thứ tự đối số <code>filter(nums, f)</code>: lỗi <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 110,
  "title": "<code>sorted()</code>: sắp xếp, trả về list mới",
  "code": [
   "sorted"
  ],
  "text": [
   "sắp xếp ổn định",
   "stable sort"
  ],
  "muc": "2.1",
  "day": 5,
  "html": "<p><code>sorted(dãy)</code> tạo ra một list mới gồm các phần tử của <code>dãy</code> đã xếp tăng dần. Dãy gốc không đổi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhận mọi thứ duyệt được (list, tuple, chuỗi, dict...). Luôn trả về list.</li>\n<li><code>reverse=True</code> thì xếp giảm dần.</li>\n<li><code>key=hàm</code>: <code>sorted</code> gọi hàm đó cho từng phần tử, so các kết quả, nhưng trong list vẫn là phần tử gốc.</li>\n<li>Hai phần tử bằng nhau thì giữ thứ tự cũ.</li>\n</ul>\n<pre><code class=\"language-python\">L = [3, 1, 2]\nprint(sorted(L), L)\nprint(sorted(&quot;bca&quot;))\nprint(sorted([&quot;bb&quot;, &quot;a&quot;, &quot;ccc&quot;], key=len, reverse=True))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2, 3] [3, 1, 2]\n['a', 'b', 'c']\n['ccc', 'bb', 'a']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm với <code>L.sort()</code>: <code>sort</code> sửa luôn <code>L</code> và trả về <code>None</code>, còn <code>sorted</code> trả về list mới.</li>\n<li>Viết <code>sorted(L, len)</code>: lỗi <code>TypeError</code>, phải viết <code>key=len</code>.</li>\n</ul>\n"
 },
 {
  "id": 111,
  "title": "<code>key=</code>: hàm cho biết so sánh theo cái gì",
  "code": [
   "key="
  ],
  "text": [],
  "muc": "2.1",
  "day": 5,
  "html": "<p><code>key=hàm</code> dùng được với <code>sorted</code>, <code>.sort</code>, <code>max</code>, <code>min</code>. Hàm này tính một &quot;điểm so sánh&quot; cho từng phần tử.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python gọi <code>key(phần_tử)</code> một lần cho mỗi phần tử, so các điểm đó, nhưng kết quả vẫn là phần tử gốc.</li>\n<li>Truyền hàm không ngoặc: <code>key=len</code>, <code>key=d.get</code>, hoặc một lambda.</li>\n<li>Chữ <code>key=</code> là tên tham số cố định, phải viết đúng. Bỏ tên (<code>sorted(L, len)</code>) thì lỗi <code>TypeError</code>.</li>\n<li>Điểm bằng nhau: <code>sorted</code> giữ thứ tự cũ, <code>max</code>/<code>min</code> lấy phần tử gặp trước.</li>\n</ul>\n<pre><code class=\"language-python\">words = [&quot;banana&quot;, &quot;kiwi&quot;, &quot;apple&quot;]\nprint(sorted(words, key=len))\nprint(sorted(words, key=lambda w: w[-1]))\nd = {&quot;A01&quot;: 32.5, &quot;A02&quot;: 18.2, &quot;A03&quot;: 41.8}\nprint(max(d, key=d.get))\nprint(max([&quot;kiwi&quot;, &quot;pear&quot;, &quot;fig&quot;], key=len))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['kiwi', 'apple', 'banana']\n['banana', 'apple', 'kiwi']\nA03\nkiwi\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>key=d.get()</code> có ngoặc: gọi hàm ngay khi chưa có key, lỗi <code>TypeError</code>.</li>\n<li>Tưởng kết quả chứa điểm so sánh (<code>4</code>, <code>5</code>, <code>6</code>). Kết quả vẫn là các từ gốc.</li>\n</ul>\n"
 },
 {
  "id": 112,
  "title": "<code>reverse=</code>: đảo chiều sắp xếp",
  "code": [
   "reverse="
  ],
  "text": [],
  "muc": "2.1",
  "day": 5,
  "html": "<p><code>reverse=True</code> trong <code>sorted</code> hay <code>.sort</code> cho thứ tự giảm dần. Mặc định là <code>False</code> (tăng dần).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phải viết kèm tên: <code>sorted(L, reverse=True)</code>.</li>\n<li><code>reverse=True</code> đảo tất cả tiêu chí, kể cả tiêu chí thứ hai trong key dạng tuple.</li>\n<li>Muốn tiêu chí số giảm dần mà tiêu chí khác vẫn tăng dần: đổi dấu số trong key, không dùng <code>reverse</code>.</li>\n<li>Khác <code>L.reverse()</code> (đảo ngược list tại chỗ, không sắp) và <code>reversed(L)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">print(sorted([3, 1, 2], reverse=True))\npts = [(&quot;An&quot;, 8), (&quot;Binh&quot;, 9), (&quot;Chi&quot;, 8)]\nk = lambda p: (p[1], p[0])\nprint(sorted(pts, key=k, reverse=True))\nprint(sorted(pts, key=lambda p: (-p[1], p[0])))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[3, 2, 1]\n[('Binh', 9), ('Chi', 8), ('An', 8)]\n[('Binh', 9), ('An', 8), ('Chi', 8)]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đề yêu cầu &quot;điểm giảm dần, tên tăng dần&quot; mà dùng <code>reverse=True</code>: tên cũng bị đảo, <code>Chi</code> đứng trước <code>An</code>.</li>\n</ul>\n"
 },
 {
  "id": 113,
  "title": "Sắp xếp nhiều tiêu chí: key trả về tuple",
  "code": [],
  "text": [
   "nhiều tiêu chí"
  ],
  "muc": "2.1",
  "day": 5,
  "html": "<p>Muốn sắp theo tiêu chí A, bằng nhau mới xét tiêu chí B, thì cho <code>key</code> trả về tuple <code>(A, B)</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python so hai tuple từ trái sang: so phần tử đầu; bằng nhau mới so phần tử thứ hai.</li>\n<li>Muốn một tiêu chí số giảm dần: đổi dấu nó (<code>-pm25</code>). Số lớn hơn thì số đối nhỏ hơn, nên đứng trước.</li>\n<li>Chỉ đổi dấu được số. Đổi dấu chuỗi lỗi <code>TypeError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">st = [(&quot;TSH&quot;, 32.5, 30.1), (&quot;TD&quot;, 18.2, 29.4),\n      (&quot;BH&quot;, 41.8, 31.0), (&quot;NB&quot;, 32.5, 28.8)]\nres = sorted(st, key=lambda s: (-s[1], s[2]))\nprint([s[0] for s in res])\nprint((1, 9) &lt; (2, 0), (1, 9) &lt; (1, 10))\ntry:\n    sorted([&quot;b&quot;, &quot;a&quot;], key=lambda w: -w)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['BH', 'NB', 'TSH', 'TD']\nTrue True\nTypeError: bad operand type for unary -: 'str'\n</code></pre>\n<p><code>TSH</code> và <code>NB</code> cùng <code>32.5</code>, nên so tiêu chí hai: <code>28.8 &lt; 30.1</code>, <code>NB</code> đứng trước.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>reverse=True</code> cho cả tuple: tiêu chí thứ hai cũng bị đảo thành giảm dần.</li>\n</ul>\n"
 },
 {
  "id": 114,
  "title": "<code>max()</code>: phần tử lớn nhất",
  "code": [
   "max",
   "default="
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>max(dãy)</code> trả về phần tử lớn nhất. Viết <code>max(a, b, c)</code> cũng được.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trả về chính phần tử, không phải vị trí.</li>\n<li><code>key=hàm</code>: so theo giá trị hàm, trả về phần tử gốc. Nhiều phần tử cùng lớn nhất thì lấy cái gặp trước.</li>\n<li>Dict: duyệt dict là duyệt key. <code>max(d, key=d.get)</code> trả về key có value lớn nhất.</li>\n<li>Dãy rỗng: lỗi <code>ValueError</code>, trừ khi có <code>default=</code> thì trả về giá trị đó.</li>\n<li>Chuỗi so theo mã ký tự: <code>&quot;o&quot;</code> lớn hơn <code>&quot;h&quot;</code>.</li>\n</ul>\n<pre><code class=\"language-python\">d = {&quot;A01&quot;: 32.5, &quot;A02&quot;: 18.2, &quot;A03&quot;: 41.8}\nprint(max(d, key=d.get), max(d.values()))\nprint(max(3, 7, 5), max(&quot;hello&quot;))\nprint(max([], default=None))\ntry:\n    max([])\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">A03 41.8\n7 o\nNone\nValueError: max() iterable argument is empty\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>max(d, key=d.get)</code> trả về <code>41.8</code>. Nó trả về key <code>'A03'</code>.</li>\n<li><code>max(d)</code> không có <code>key=</code> thì so chính các key theo chữ cái, không phải theo value.</li>\n</ul>\n"
 },
 {
  "id": 115,
  "title": "<code>min()</code>: phần tử nhỏ nhất",
  "code": [
   "min"
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>min(dãy)</code> trả về phần tử nhỏ nhất. Cách dùng giống hệt <code>max</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trả về phần tử, không phải vị trí hay điểm so sánh.</li>\n<li><code>key=hàm</code> so theo giá trị hàm. Nhiều phần tử cùng nhỏ nhất thì lấy cái gặp trước.</li>\n<li><code>min(d, key=d.get)</code> trả về key có value nhỏ nhất.</li>\n<li>Dãy rỗng: <code>ValueError</code>, trừ khi có <code>default=</code>.</li>\n</ul>\n<pre><code class=\"language-python\">d = {&quot;A01&quot;: 32.5, &quot;A02&quot;: 18.2, &quot;A03&quot;: 41.8}\nprint(min(d, key=d.get))\nprint(min([&quot;kiwi&quot;, &quot;fig&quot;, &quot;pea&quot;], key=len))\nprint(min(&quot;hello&quot;), min([], default=0))\nrows = [{&quot;name&quot;: &quot;TSH&quot;, &quot;pm&quot;: 32.5},\n        {&quot;name&quot;: &quot;TD&quot;, &quot;pm&quot;: 18.2}]\nprint(min(rows, key=lambda r: r[&quot;pm&quot;])[&quot;name&quot;])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">A02\nfig\ne 0\nTD\n</code></pre>\n<p><code>&quot;fig&quot;</code> và <code>&quot;pea&quot;</code> cùng dài 3; <code>&quot;fig&quot;</code> gặp trước nên được chọn.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>min(L, key=len)</code> trả về độ dài nhỏ nhất. Nó trả về phần tử; muốn độ dài thì viết <code>len(min(L, key=len))</code>.</li>\n</ul>\n"
 },
 {
  "id": 116,
  "title": "<code>sum()</code>: cộng các phần tử",
  "code": [
   "sum"
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>sum(dãy)</code> cộng các phần tử, bắt đầu từ <code>0</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>sum(dãy, start)</code>: bắt đầu từ <code>start</code> thay vì <code>0</code>. <code>sum([1, 2, 3], 10)</code> là <code>10 + 1 + 2 + 3</code>.</li>\n<li>Dãy rỗng ra đúng giá trị bắt đầu: <code>sum([])</code> là <code>0</code>.</li>\n<li>Phần tử phải cộng được với số. List chứa list thì lỗi <code>TypeError</code>.</li>\n<li>Nhận được generator expression. <code>True</code> tính là <code>1</code>, nên <code>sum(x &gt; 3 for x in L)</code> là đếm.</li>\n</ul>\n<pre><code class=\"language-python\">print(sum([1, 2, 3]), sum([1, 2, 3], 10), sum([]))\nL = [5, 2, 8, 1]\nprint(sum(x &gt; 3 for x in L))\nprint(sum(x * x for x in range(4)))\ntry:\n    sum([[10, 20]])\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">6 16 0\n2\n14\nTypeError\n</code></pre>\n<p><code>sum([[10, 20]])</code> phải tính <code>0 + [10, 20]</code>: không cộng số với list được.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li><code>arr.sum()</code> có dấu chấm là method của NumPy/pandas (mục 6.3), khác hàm <code>sum()</code>.</li>\n<li>Tính trung bình <code>sum(L) / len(L)</code> với <code>L</code> rỗng: lỗi <code>ZeroDivisionError</code>.</li>\n</ul>\n"
 },
 {
  "id": 117,
  "title": "<code>any()</code>: có ít nhất một phần tử đúng không",
  "code": [
   "any"
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>any(dãy)</code> trả về <code>True</code> nếu có ít nhất một phần tử được coi là đúng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Xét từ trái sang. Gặp phần tử truthy đầu tiên thì dừng ngay, trả <code>True</code>. Hết dãy mà không gặp thì <code>False</code>.</li>\n<li>Bị coi là sai: <code>False</code>, <code>0</code>, <code>0.0</code>, <code>&quot;&quot;</code>, <code>None</code>, <code>[]</code>, <code>()</code>, <code>{}</code>. Còn lại là đúng, kể cả <code>-999</code> và <code>[0]</code>.</li>\n<li><code>any([])</code> là <code>False</code>: không có phần tử nào đúng.</li>\n<li>Luôn trả về <code>True</code>/<code>False</code>, không trả về phần tử.</li>\n</ul>\n<pre><code class=\"language-python\">raw = [12.5, -999, None, &quot;NA&quot;]\nneg = (isinstance(v, (int, float)) and v &lt; 0 for v in raw)\nprint(any(neg))\nprint(any([0, &quot;&quot;, None]), any([0, 1]), any([]))\nprint(any([[0]]))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True\nFalse True False\nTrue\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So thẳng <code>v &lt; 0</code> mà gặp phần tử <code>None</code> hay chuỗi: lỗi <code>TypeError</code>. Kiểm tra <code>isinstance</code> trước và đặt nó trước <code>and</code>.</li>\n<li><code>arr.any()</code> có dấu chấm là method của NumPy, khác hàm <code>any()</code>.</li>\n</ul>\n"
 },
 {
  "id": 118,
  "title": "<code>all()</code>: mọi phần tử đều đúng không",
  "code": [
   "all"
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>all(dãy)</code> trả về <code>True</code> nếu mọi phần tử đều được coi là đúng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Xét từ trái sang. Gặp phần tử falsy đầu tiên thì dừng ngay, trả <code>False</code>. Hết dãy thì <code>True</code>.</li>\n<li><code>all([])</code> là <code>True</code>: không có phần tử nào sai. Đây là bẫy hay ra.</li>\n<li>Cách nhớ: <code>all</code> đi tìm một phần tử sai; tìm không thấy thì <code>True</code>.</li>\n<li>Luôn trả về <code>True</code>/<code>False</code>.</li>\n</ul>\n<pre><code class=\"language-python\">raw = [12.5, -999, None, 25.4]\nprint(all(isinstance(v, (int, float)) for v in raw))\nprint(all([1, &quot;x&quot;, [0]]), all([1, 0]), all([]))\nscores = [7, 8, 9]\nprint(all(s &gt;= 5 for s in scores))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">False\nTrue False True\nTrue\n</code></pre>\n<p><code>[0]</code> là list có một phần tử, không rỗng, nên coi là đúng.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>all([])</code> là <code>False</code>. Đúng là <code>True</code>.</li>\n</ul>\n"
 },
 {
  "id": 119,
  "title": "<code>enumerate()</code>: đánh số thứ tự khi duyệt",
  "code": [
   "enumerate",
   "start="
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>enumerate(dãy)</code> đưa ra từng cặp <code>(số_đếm, phần_tử)</code>, để vừa duyệt vừa biết mình đang ở lượt thứ mấy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Số đếm bắt đầu từ <code>start</code> (mặc định <code>0</code>) và tăng 1 mỗi lượt.</li>\n<li><code>start=</code> chỉ đổi con số đếm, không bỏ qua phần tử nào.</li>\n<li>Trả về iterator: bọc <code>list(...)</code> để xem, chỉ duyệt được một lần.</li>\n<li>Thường unpack ngay: <code>for i, x in enumerate(L)</code>: <code>i</code> là số đếm, <code>x</code> là phần tử.</li>\n<li><code>start=</code> cũng là tên tham số thứ hai của <code>sum</code>: giá trị bắt đầu cộng.</li>\n</ul>\n<pre><code class=\"language-python\">L = [&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]\nprint(list(enumerate(L)))\nfor i, x in enumerate(L, start=1):\n    print(i, x)\nprint(list(enumerate(&quot;hi&quot;, 10)))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[(0, 'a'), (1, 'b'), (2, 'c')]\n1 a\n2 b\n3 c\n[(10, 'h'), (11, 'i')]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>start=1</code> bỏ qua phần tử đầu. Nó chỉ đánh số từ 1.</li>\n<li>Đảo thứ tự <code>for x, i in enumerate(L)</code>: lúc đó <code>x</code> là số đếm, <code>i</code> là phần tử.</li>\n</ul>\n"
 },
 {
  "id": 120,
  "title": "<code>zip()</code>: ghép các phần tử cùng vị trí",
  "code": [
   "zip"
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>zip(A, B)</code> ghép phần tử cùng vị trí thành tuple: <code>(A[0], B[0])</code>, <code>(A[1], B[1])</code>...</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dừng ở dãy ngắn nhất. Phần thừa của dãy dài bị bỏ, không báo lỗi.</li>\n<li>Trả về iterator: bọc <code>list(...)</code> để xem, chỉ duyệt được một lần.</li>\n<li><code>dict(zip(keys, values))</code> tạo dict nhanh. Key trùng thì value sau ghi đè.</li>\n<li><code>zip(*cac_cap)</code> tách ngược một list các cặp thành từng dãy.</li>\n</ul>\n<pre><code class=\"language-python\">ids = [&quot;A01&quot;, &quot;A02&quot;, &quot;A03&quot;]\npm = [32.5, 18.2, 41.8]\nprint(list(zip(ids, pm)))\nprint(dict(zip(ids, pm)))\nprint(list(zip([1, 2, 3], &quot;ab&quot;)))\nnames, nums = zip(*[(&quot;a&quot;, 1), (&quot;b&quot;, 2)])\nprint(names, nums)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[('A01', 32.5), ('A02', 18.2), ('A03', 41.8)]\n{'A01': 32.5, 'A02': 18.2, 'A03': 41.8}\n[(1, 'a'), (2, 'b')]\n('a', 'b') (1, 2)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li><code>print(zip(...))</code> chỉ in <code>&lt;zip object at ...&gt;</code>. Phải bọc <code>list(...)</code>.</li>\n<li>Quên rằng phần thừa bị cắt. Muốn giữ đủ thì dùng <code>zip_longest</code>.</li>\n</ul>\n"
 },
 {
  "id": 121,
  "title": "<code>zip_longest()</code>: ghép tới dãy dài nhất, chỗ thiếu thì điền",
  "code": [
   "zip_longest",
   "itertools.zip_longest",
   "itertools",
   "fillvalue="
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>zip_longest</code> giống <code>zip</code> nhưng đi tới hết dãy dài nhất. Dãy nào hết trước thì chỗ của nó được điền <code>fillvalue</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nằm trong module <code>itertools</code>, phải import: <code>from itertools import zip_longest</code>.</li>\n<li>Không ghi <code>fillvalue=</code> thì chỗ thiếu là <code>None</code>.</li>\n<li><code>fillvalue=</code> phải viết kèm tên. Viết không tên thì nó bị hiểu là thêm một dãy nữa.</li>\n<li>Trả về iterator: bọc <code>list(...)</code> để xem.</li>\n</ul>\n<pre><code class=\"language-python\">from itertools import zip_longest\nprint(list(zip_longest([1, 2, 3], &quot;ab&quot;)))\nprint(list(zip_longest([1, 2, 3], &quot;ab&quot;, fillvalue=&quot;NA&quot;)))\nimport itertools\nprint(list(itertools.zip_longest([1], [7, 8], fillvalue=0)))\nprint(len(list(zip_longest([1, 2], &quot;ab&quot;, &quot;MISSING&quot;))))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[(1, 'a'), (2, 'b'), (3, None)]\n[(1, 'a'), (2, 'b'), (3, 'NA')]\n[(1, 7), (0, 8)]\n7\n</code></pre>\n<p>Dòng cuối: <code>&quot;MISSING&quot;</code> không kèm tên nên thành dãy thứ ba có 7 ký tự, ghép ra 7 tuple.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên import: lỗi <code>NameError: name 'zip_longest' is not defined</code>.</li>\n</ul>\n"
 },
 {
  "id": 122,
  "title": "<code>reversed()</code>: duyệt ngược, không sửa dãy gốc",
  "code": [
   "reversed"
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>reversed(dãy)</code> đưa ra các phần tử từ cuối về đầu. Dãy gốc giữ nguyên.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trả về iterator: bọc <code>list(...)</code> để xem, chỉ duyệt được một lần.</li>\n<li>Chỉ nhận dãy có thứ tự và biết độ dài: list, tuple, chuỗi, <code>range</code>, dict. Set hay generator thì lỗi <code>TypeError</code>.</li>\n<li>Khác <code>L.reverse()</code>: method đó sửa luôn <code>L</code> và trả về <code>None</code>.</li>\n<li>Khác <code>L[::-1]</code>: lát cắt đó tạo ngay một list mới.</li>\n</ul>\n<pre><code class=\"language-python\">L = [1, 2, 3]\nr = reversed(L)\nprint(list(r), list(r), L)\nprint(&quot;&quot;.join(reversed(&quot;abc&quot;)))\ntry:\n    reversed({1, 2})\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[3, 2, 1] [] [1, 2, 3]\ncba\nTypeError: 'set' object is not reversible\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li><code>print(reversed(L))</code> chỉ in <code>&lt;list_reverseiterator object at ...&gt;</code>. Phải bọc <code>list(...)</code>.</li>\n<li>Dùng <code>r</code> lần hai: đã cạn, ra <code>[]</code>.</li>\n</ul>\n"
 },
 {
  "id": 123,
  "title": "Higher-order function: hàm nhận hoặc trả về hàm",
  "code": [],
  "text": [
   "higher-order function",
   "higher-order functions",
   "hàm bậc cao",
   "HOF"
  ],
  "muc": "2",
  "day": 5,
  "html": "<p>Higher-order function (hàm bậc cao) là hàm nhận một hàm khác làm đối số, hoặc trả về một hàm.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Có sẵn: <code>map</code>, <code>filter</code>, và <code>sorted</code>/<code>max</code>/<code>min</code> khi dùng <code>key=</code>.</li>\n<li>Tự viết: hàm nhận callback, hàm tạo closure, decorator.</li>\n<li>Truyền hay trả về hàm thì viết tên không ngoặc. Có ngoặc là gọi ngay và đưa đi kết quả.</li>\n</ul>\n<pre><code class=\"language-python\">def apply_twice(f, x):\n    return f(f(x))\n\ndef make_adder(n):\n    return lambda x: x + n\n\nprint(apply_twice(lambda x: x * 3, 2))\nadd5 = make_adder(5)\nprint(add5(1), apply_twice(add5, 0))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">18\n6 10\n</code></pre>\n<p><code>apply_twice(lambda x: x * 3, 2)</code>: lần 1 ra <code>6</code>, lần 2 lấy <code>6</code> làm đầu vào ra <code>18</code>.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Truyền <code>f()</code> có ngoặc thay vì <code>f</code>: hàm chạy ngay, thứ được truyền vào là kết quả của nó chứ không phải hàm.</li>\n</ul>\n"
 },
 {
  "id": 124,
  "title": "Tên hàm có ngoặc và không ngoặc: hàm cũng là object",
  "code": [],
  "text": [
   "hàm là object",
   "truyền hàm"
  ],
  "muc": "2",
  "day": 5,
  "html": "<p>Viết <code>len</code> (không ngoặc) là nói tới chính cái hàm, như cầm món đồ trên tay. Viết <code>len(&quot;abc&quot;)</code> (có ngoặc) là ra lệnh cho hàm chạy ngay và lấy kết quả.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hàm là object: gán vào biến, bỏ vào list, truyền vào hàm khác, trả về từ hàm được.</li>\n<li>Gán <code>f = len</code> không chạy gì. <code>f</code> và <code>len</code> là cùng một hàm.</li>\n<li>Đặt <code>()</code> sau thứ không phải hàm (số, <code>None</code>, list) thì lỗi <code>TypeError: ... is not callable</code>.</li>\n</ul>\n<pre><code class=\"language-python\">f = len\nprint(f(&quot;abc&quot;), f is len)\nfuncs = [abs, str]\nprint([g(-5) for g in funcs])\ndef double(x):\n    return x * 2\nprint(type(double).__name__, double(4))\nx = 5\ntry:\n    x()\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">3 True\n[5, '-5']\nfunction 8\nTypeError: 'int' object is not callable\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li><code>print(double)</code> không ra <code>8</code>. Nó in <code>&lt;function double at 0x...&gt;</code> vì bạn chưa gọi hàm.</li>\n</ul>\n"
 },
 {
  "id": 125,
  "title": "Callback: hàm truyền vào để hàm khác gọi lại",
  "code": [
   "callback"
  ],
  "text": [
   "callback",
   "hàm gọi lại"
  ],
  "muc": "2.2",
  "day": 5,
  "html": "<p>Callback là hàm được truyền vào một hàm khác, để hàm kia gọi lại nó ở bên trong.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Một hàm thành callback do cách dùng: được truyền vào (không ngoặc), rồi được gọi bên trong hàm kia.</li>\n<li>Hàm nhận lo phần khung (duyệt list, lặp n lần). Callback quyết định làm gì với từng phần tử.</li>\n<li>Đối số ghép theo vị trí: <code>process_data([0, 100], c2f)</code> cho <code>values = [0, 100]</code>, <code>callback = c2f</code>. Tên <code>callback</code> là tên tự đặt.</li>\n</ul>\n<pre><code class=\"language-python\">def process_data(values, callback):\n    return [callback(v) for v in values]\n\ndef c2f(c):\n    return c * 9 / 5 + 32\n\nprint(process_data([0, 100], c2f))\nprint(process_data([1, 2], lambda x: x * 10))\ntry:\n    process_data([0, 100], c2f())\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[32.0, 212.0]\n[10, 20]\nTypeError: c2f() missing 1 required positional argument: 'c'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>c2f()</code> có ngoặc: hàm chạy ngay lúc chuẩn bị đối số (và thiếu <code>c</code>), chưa kịp vào <code>process_data</code>.</li>\n<li>Đảo thứ tự <code>process_data(c2f, [0, 100])</code>: <code>for</code> duyệt một hàm, lỗi <code>'function' object is not iterable</code>.</li>\n</ul>\n"
 },
 {
  "id": 126,
  "title": "<code>predicate</code>: hàm trả về True/False để lọc",
  "code": [
   "predicate"
  ],
  "text": [
   "predicate"
  ],
  "muc": "2.2",
  "day": 5,
  "html": "<p>Predicate là tên gọi một hàm nhận một phần tử và trả về <code>True</code> hoặc <code>False</code>, dùng để quyết định giữ hay bỏ.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dùng trong <code>filter(pred, L)</code>, <code>any(pred(x) for x in L)</code>, hay hàm lọc tự viết.</li>\n<li>Tên tham số <code>predicate</code> là tên tự đặt.</li>\n<li>Python chỉ xét giá trị trả về là truthy hay falsy, nên trả về <code>1</code>/<code>0</code> cũng chạy.</li>\n</ul>\n<pre><code class=\"language-python\">def custom_filter(values, predicate):\n    result = []\n    for v in values:\n        if predicate(v):\n            result.append(v)\n    return result\n\nis_even = lambda x: x % 2 == 0\nprint(custom_filter([1, 2, 3, 4], is_even))\nprint(list(filter(is_even, [1, 2, 3, 4])))\nprint(custom_filter([0, 1, 2], lambda x: x))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2, 4]\n[2, 4]\n[1, 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Predicate trả về chính phần tử (<code>lambda x: x</code>): phần tử <code>0</code> bị coi là sai nên bị bỏ, dù bạn muốn giữ.</li>\n</ul>\n"
 },
 {
  "id": 127,
  "title": "Closure: hàm bên trong nhớ biến của hàm bao ngoài",
  "code": [
   "__closure__",
   ".__closure__",
   ".cell_contents"
  ],
  "text": [
   "closure",
   "hàm lồng nhau",
   "hàm bao ngoài"
  ],
  "muc": "2.3",
  "day": 6,
  "html": "<p>Closure là hàm bên trong vẫn nhớ biến của hàm bao ngoài, kể cả khi hàm ngoài đã chạy xong.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đủ 3 điều kiện: hàm lồng nhau; hàm trong dùng biến của hàm ngoài; hàm ngoài <code>return</code> hàm trong (không ngoặc).</li>\n<li>Mỗi lần gọi hàm ngoài tạo một bộ biến mới. Hàm trong giữ lại bộ đó, cất trong <code>__closure__</code>.</li>\n<li>Nhớ biến chứ không chụp giá trị: biến ngoài đổi trước lúc gọi thì hàm trong thấy giá trị mới.</li>\n<li>Chỉ đọc biến ngoài thì không cần <code>nonlocal</code>. Gán lại nó thì cần.</li>\n</ul>\n<pre><code class=\"language-python\">def make_multiplier(n):\n    def multiplier(x):\n        return x * n\n    return multiplier\n\ndouble = make_multiplier(2)\ntriple = make_multiplier(3)\nprint(double(5), triple(5), make_multiplier(2)(5))\nprint(double.__closure__[0].cell_contents)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">10 15 10\n2\n</code></pre>\n<p><code>make_multiplier(2)</code> cho <code>n = 2</code> (hàm ngoài). <code>double(5)</code> cho <code>x = 5</code> (hàm trong).</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>return multiplier()</code> có ngoặc: gọi hàm trong ngay, lỗi thiếu <code>x</code>.</li>\n<li>Viết <code>make_multiplier(2, 5)</code>: hàm ngoài chỉ có một tham số, lỗi <code>TypeError</code>. Đúng là <code>make_multiplier(2)(5)</code>.</li>\n</ul>\n"
 },
 {
  "id": 128,
  "title": "<code>nonlocal</code>: cho hàm trong gán lại biến của hàm bao ngoài",
  "code": [
   "nonlocal"
  ],
  "text": [],
  "muc": "2.3",
  "day": 6,
  "html": "<p><code>nonlocal count</code> báo cho Python: tên <code>count</code> trong hàm này là biến <code>count</code> của hàm bao ngoài.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python quyết định biến local lúc đọc <code>def</code>: thân hàm có phép gán (<code>=</code>, <code>+=</code>) cho tên nào thì tên đó là local trong cả hàm.</li>\n<li><code>count += 1</code> phải đọc <code>count</code> cũ trước. Thiếu <code>nonlocal</code> thì <code>count</code> local chưa có giá trị, lỗi <code>UnboundLocalError</code>.</li>\n<li>Chỉ dùng trong hàm lồng, và hàm bao ngoài phải có biến đó.</li>\n<li>Chỉ đọc biến, hay sửa bên trong list (<code>items.append(x)</code>), thì không cần <code>nonlocal</code>.</li>\n</ul>\n<pre><code class=\"language-python\">def create_counter():\n    count = 0\n    def counter(step=1):\n        nonlocal count\n        count += step\n        return count\n    return counter\n\nc = create_counter()\nprint(c(), c(3), c())\nc2 = create_counter()\nprint(c2(), c())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 4 5\n1 6\n</code></pre>\n<p>Dòng <code>count = 0</code> chỉ chạy lúc gọi <code>create_counter()</code>. <code>c2</code> có <code>count</code> riêng, không đụng <code>count</code> của <code>c</code>.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Bỏ <code>nonlocal</code>: lỗi <code>UnboundLocalError: cannot access local variable 'count' where it is not associated with a value</code>.</li>\n<li>Nhầm với <code>global</code>: <code>global</code> chỉ tới biến cấp file, không phải biến của hàm bao ngoài (mục 4.5).</li>\n</ul>\n"
 },
 {
  "id": 129,
  "title": "<code>lambda i=i</code>: giữ riêng giá trị của từng lượt lặp",
  "code": [
   "i=i"
  ],
  "text": [
   "late binding"
  ],
  "muc": "2.3",
  "day": 6,
  "html": "<p>Hàm tạo trong vòng lặp nhớ biến lặp, không nhớ giá trị lúc tạo. Viết <code>i=i</code> để chốt giá trị của từng lượt.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>lambda: i</code> đọc <code>i</code> lúc được gọi. Gọi sau khi vòng lặp xong thì <code>i</code> đã là giá trị cuối.</li>\n<li>Giá trị mặc định của tham số được tính ngay lúc tạo hàm, nên <code>lambda i=i: i</code> giữ được <code>0</code>, <code>1</code>, <code>2</code>.</li>\n<li>Vế trái <code>i</code> là tham số của lambda, vế phải <code>i</code> là biến lặp. Trùng tên chỉ là tình cờ: <code>lambda k=i: k</code> cũng được.</li>\n</ul>\n<pre><code class=\"language-python\">fs = [lambda: i for i in range(3)]\nprint([f() for f in fs])\nfs = [lambda i=i: i for i in range(3)]\nprint([f() for f in fs])\nfs = [lambda k=i: k * 10 for i in range(3)]\nprint([f() for f in fs])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2, 2, 2]\n[0, 1, 2]\n[0, 10, 20]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đoán dòng đầu ra <code>[0, 1, 2]</code>. Cả ba lambda cùng đọc một biến <code>i</code>, lúc gọi nó là <code>2</code>.</li>\n</ul>\n"
 },
 {
  "id": 130,
  "title": "<code>@</code>: trên <code>def</code> là decorator, giữa hai mảng là nhân ma trận",
  "code": [
   "@"
  ],
  "text": [],
  "muc": "2.4",
  "day": 6,
  "html": "<p>Dấu <code>@</code> có hai nghĩa hoàn toàn khác nhau tuỳ chỗ đứng.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\">dòng <code>@ten</code> ngay trên <code>def f</code></td>\n<td class=\"w\">áp decorator: Python chạy <code>f = ten(f)</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>@wraps(func)</code> trên <code>def wrapper</code></td>\n<td class=\"w\">gọi <code>wraps(func)</code> rồi áp kết quả lên <code>wrapper</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>@property</code>, <code>@staticmethod</code> trong class</td>\n<td class=\"w\">decorator có sẵn cho method (mục 5)</td>\n</tr>\n<tr>\n<td class=\"w\"><code>A @ B</code> giữa hai mảng NumPy</td>\n<td class=\"w\">nhân ma trận (mục 6.3)</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc (nghĩa decorator):</strong></p>\n<ul>\n<li><code>@ten</code> chạy đúng một lần, ngay lúc Python đọc <code>def</code>, chưa cần ai gọi hàm.</li>\n<li>Từ đó tên <code>f</code> trỏ tới thứ <code>ten</code> trả về, thường là <code>wrapper</code>.</li>\n</ul>\n<pre><code class=\"language-python\">def shout(func):\n    def wrapper(x):\n        return func(x).upper()\n    return wrapper\n\n@shout\ndef hi(name):\n    return &quot;hi &quot; + name\n\nprint(hi(&quot;an&quot;), hi.__name__)\nimport numpy as np\nA = np.array([[1, 2], [3, 4]])\nprint(A @ A)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">HI AN wrapper\n[[ 7 10]\n [15 22]]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>@shout()</code> có ngoặc: gọi <code>shout</code> không đối số, lỗi <code>TypeError: shout() missing 1 required positional argument: 'func'</code>.</li>\n</ul>\n"
 },
 {
  "id": 131,
  "title": "Decorator: thêm việc trước và sau một hàm mà không sửa hàm đó",
  "code": [],
  "text": [
   "decorator",
   "trang trí",
   "hàm trang trí"
  ],
  "muc": "2.4",
  "day": 6,
  "html": "<p>Decorator là hàm nhận một hàm <code>func</code> và trả về một hàm <code>wrapper</code> bọc quanh nó. Dùng để thêm ghi log, đo giờ, kiểm tra đầu vào cho nhiều hàm.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>@deco</code> trên <code>def f</code> giống hệt viết <code>f = deco(f)</code> ngay sau <code>def</code>.</li>\n<li>Thân <code>deco</code> (ngoài <code>wrapper</code>) chạy một lần, lúc <code>def</code>. Thân <code>wrapper</code> chạy mỗi lần gọi <code>f</code>.</li>\n<li>Khung cần thuộc: <code>def deco(func)</code>, trong đó <code>def wrapper(*args, **kwargs)</code>, <code>result = func(*args, **kwargs)</code>, <code>return result</code>, rồi <code>return wrapper</code>.</li>\n</ul>\n<pre><code class=\"language-python\">def noisy(func):\n    print(&quot;trang trí&quot;, func.__name__)\n    def wrapper(*args, **kwargs):\n        print(&quot;gọi&quot;, func.__name__)\n        return func(*args, **kwargs)\n    return wrapper\n\n@noisy\ndef sub(a, b):\n    return a - b\n\nprint(&quot;xong def&quot;)\nprint(sub(5, 1), sub(9, 4))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">trang trí sub\nxong def\ngọi sub\ngọi sub\n4 5\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>return result</code> trong <code>wrapper</code>: hàm đã trang trí luôn trả về <code>None</code>.</li>\n<li>Quên <code>return wrapper</code>: tên hàm thành <code>None</code>, gọi thì lỗi <code>TypeError: 'NoneType' object is not callable</code>.</li>\n</ul>\n"
 },
 {
  "id": 132,
  "title": "<code>wrapper</code>: hàm bọc bên trong decorator",
  "code": [
   "wrapper"
  ],
  "text": [
   "wrapper",
   "hàm bọc"
  ],
  "muc": "2.4",
  "day": 6,
  "html": "<p><code>wrapper</code> là tên quy ước (tự đặt) cho hàm trong của decorator. Sau khi trang trí, tên hàm gốc trỏ tới <code>wrapper</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhận <code>*args, **kwargs</code> để nhận được mọi kiểu đối số: không tên vào tuple <code>args</code>, có tên vào dict <code>kwargs</code>.</li>\n<li>Gọi hàm gốc bằng <code>func(*args, **kwargs)</code>: dấu sao mở lại đúng như lời gọi ban đầu.</li>\n<li><code>wrapper</code> là closure: nó nhớ <code>func</code>, tức hàm gốc.</li>\n<li>Phải <code>return</code> kết quả của <code>func</code>.</li>\n</ul>\n<pre><code class=\"language-python\">def log_call(func):\n    def wrapper(*args, **kwargs):\n        print(&quot;args:&quot;, args, &quot;kwargs:&quot;, kwargs)\n        result = func(*args, **kwargs)\n        return result\n    return wrapper\n\n@log_call\ndef add(a, b=0):\n    return a + b\n\nprint(add(2, b=3))\nprint(add(4))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">args: (2,) kwargs: {'b': 3}\n5\nargs: (4,) kwargs: {}\n4\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>func(args, kwargs)</code> không có dấu sao: hàm gốc nhận một tuple và một dict làm hai đối số, ở đây lỗi <code>TypeError</code>.</li>\n<li>Gọi <code>func()</code> rỗng: hàm gốc thiếu đối số.</li>\n</ul>\n"
 },
 {
  "id": 133,
  "title": "<code>func</code>: tên quy ước cho hàm được truyền vào",
  "code": [
   "func"
  ],
  "text": [],
  "muc": "2.4",
  "day": 6,
  "html": "<p><code>func</code> là tên tham số tự đặt, dùng để giữ một hàm được truyền vào. Đổi thành <code>f</code> hay <code>fn</code> vẫn chạy y hệt.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>func</code> (không ngoặc) là chính hàm đó. <code>func(...)</code> là gọi nó.</li>\n<li>Trong decorator, <code>func</code> là hàm gốc chưa bọc. <code>wrapper</code> nhớ nó qua closure.</li>\n<li><code>func.__name__</code> cho tên hàm gốc.</li>\n</ul>\n<pre><code class=\"language-python\">def apply_n_times(func, value, n):\n    for _ in range(n):\n        value = func(value)\n    return value\n\nprint(apply_n_times(lambda x: x + 2, 1, 4))\nprint(apply_n_times(lambda x: x * 2, 1, 3))\nprint(apply_n_times(str, 5, 0))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">9\n8\n5\n</code></pre>\n<p>Mỗi lượt lấy kết quả lượt trước làm đầu vào: <code>1 → 3 → 5 → 7 → 9</code>. Với <code>n = 0</code> vòng lặp không chạy, trả về nguyên <code>5</code>.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Trong <code>wrapper</code> viết <code>return func</code> (thiếu ngoặc và đối số): trả về chính hàm gốc thay vì kết quả.</li>\n</ul>\n"
 },
 {
  "id": 134,
  "title": "<code>@wraps(func)</code>: giữ tên và docstring của hàm gốc",
  "code": [
   "wraps",
   "@wraps",
   "functools",
   "functools.wraps"
  ],
  "text": [],
  "muc": "2.4",
  "day": 6,
  "html": "<p><code>@wraps(func)</code> đặt ngay trên <code>def wrapper</code> để <code>wrapper</code> mang tên và docstring của hàm gốc.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phải import: <code>from functools import wraps</code>.</li>\n<li>Nó chép <code>__name__</code>, <code>__doc__</code> của <code>func</code> sang <code>wrapper</code>.</li>\n<li>Có ngoặc <code>(func)</code> vì <code>wraps(func)</code> được gọi trước, trả về một decorator; decorator đó mới áp lên <code>wrapper</code>.</li>\n<li>Thiếu nó thì <code>f.__name__</code> sau khi trang trí là <code>&quot;wrapper&quot;</code>.</li>\n</ul>\n<pre><code class=\"language-python\">from functools import wraps\ndef kept(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs)\n    return wrapper\ndef plain(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs)\n    return wrapper\ndef g():\n    &quot;&quot;&quot;Hàm g.&quot;&quot;&quot;\nprint(kept(g).__name__, kept(g).__doc__)\nprint(plain(g).__name__, plain(g).__doc__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">g Hàm g.\nwrapper None\n</code></pre>\n<p><code>kept(g)</code> là việc <code>@kept</code> làm. Không có <code>@wraps</code> (<code>plain</code>) thì mất cả tên lẫn docstring.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>@wraps</code> thiếu <code>(func)</code>: <code>wrapper</code> bị biến thành một object khác, gọi hàm đã trang trí sẽ lỗi <code>TypeError</code>.</li>\n<li>Chỉ <code>from functools import wraps</code> mà viết <code>@functools.wraps(func)</code>: lỗi <code>NameError</code>.</li>\n</ul>\n"
 },
 {
  "id": 135,
  "title": "<code>__name__</code>: tên thật của hàm, hoặc tên module",
  "code": [
   "__name__",
   ".__name__",
   "__main__"
  ],
  "text": [],
  "muc": "2.4",
  "day": 6,
  "html": "<p><code>__name__</code> là thuộc tính có sẵn chứa tên. Nghĩa cụ thể tuỳ chỗ đứng.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>func.__name__</code></td>\n<td class=\"w\">chuỗi tên viết sau <code>def</code> của hàm đó</td>\n</tr>\n<tr>\n<td><code>type(x).__name__</code></td>\n<td class=\"w\">tên kiểu: <code>'int'</code>, <code>'list'</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>if __name__ == &quot;__main__&quot;:</code></td>\n<td class=\"w\">đúng khi file đang được chạy trực tiếp</td>\n</tr>\n<tr>\n<td class=\"w\"><code>&lt;__main__.P object at ...&gt;</code></td>\n<td class=\"w\">object của lớp <code>P</code> viết trong file đang chạy</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>__name__</code> lấy từ dòng <code>def</code>, không đổi theo tên biến đang trỏ tới hàm.</li>\n<li>Decorator không có <code>@wraps</code>: <code>__name__</code> thành <code>&quot;wrapper&quot;</code>.</li>\n</ul>\n<pre><code class=\"language-python\">def add(a, b):\n    return a + b\nplus = add\nprint(plus.__name__, (lambda: 0).__name__)\nprint(type(3).__name__, type([]).__name__)\nprint(__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">add &lt;lambda&gt;\nint list\n__main__\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>plus.__name__</code> là <code>&quot;plus&quot;</code>. Hàm được tạo bằng <code>def add</code>, nên là <code>&quot;add&quot;</code>.</li>\n</ul>\n"
 },
 {
  "id": 136,
  "title": "<code>__doc__</code>: docstring, dòng mô tả của hàm",
  "code": [
   "__doc__",
   ".__doc__"
  ],
  "text": [
   "docstring"
  ],
  "muc": "2.4",
  "day": 6,
  "html": "<p>Docstring là chuỗi (thường viết <code>&quot;&quot;&quot;...&quot;&quot;&quot;</code>) đặt ở dòng đầu tiên của thân hàm. Python cất nó vào <code>f.__doc__</code>, và <code>help(f)</code> hiển thị nó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phải là lệnh đầu tiên trong thân hàm. Đặt sau lệnh khác thì chỉ là chuỗi thường, <code>__doc__</code> là <code>None</code>.</li>\n<li>Comment <code>#</code> không phải docstring.</li>\n<li>Bài tập hay yêu cầu docstring có các mục <code>Parameters</code>, <code>Returns</code>, <code>Raises</code>.</li>\n<li>Decorator thiếu <code>@wraps</code> làm mất docstring của hàm gốc.</li>\n</ul>\n<pre><code class=\"language-python\">def square(x):\n    &quot;&quot;&quot;Trả về bình phương của x.&quot;&quot;&quot;\n    return x * x\ndef cube(x):\n    y = x ** 3\n    &quot;&quot;&quot;Không phải docstring.&quot;&quot;&quot;\n    return y\ndef neg(x):\n    # chỉ là comment\n    return -x\nprint(square.__doc__)\nprint(cube.__doc__, neg.__doc__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">Trả về bình phương của x.\nNone None\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đặt docstring sau dòng gán đầu tiên rồi tưởng <code>__doc__</code> có nội dung.</li>\n</ul>\n"
 },
 {
  "id": 137,
  "title": "Nhiều decorator chồng nhau: áp từ dưới lên, chạy từ ngoài vào",
  "code": [],
  "text": [
   "chồng decorator",
   "nhiều decorator"
  ],
  "muc": "2.4",
  "day": 6,
  "html": "<p>Viết <code>@A</code> rồi <code>@B</code> trên <code>def hello</code> nghĩa là <code>hello = A(B(hello))</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Lúc <code>def</code>: <code>@B</code> (gần <code>def</code> nhất) bọc hàm gốc trước, rồi <code>@A</code> bọc ra ngoài.</li>\n<li>Lúc gọi: lớp ngoài chạy trước. Phần &quot;trước&quot; của A, rồi phần &quot;trước&quot; của B, rồi hàm gốc.</li>\n<li>Phần &quot;sau&quot; thì ngược lại: B xong trước, A xong sau cùng.</li>\n<li>Tên <code>hello</code> cuối cùng là <code>wrapperA</code>.</li>\n</ul>\n<pre><code class=\"language-python\">def A(func):\n    def wrapperA():\n        print(&quot;A trước&quot;)\n        func()\n        print(&quot;A sau&quot;)\n    return wrapperA\ndef B(func):\n    def wrapperB():\n        print(&quot;B trước&quot;)\n        func()\n        print(&quot;B sau&quot;)\n    return wrapperB\n@A\n@B\ndef hello():\n    print(&quot;hello&quot;)\nhello()\nprint(hello.__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">A trước\nB trước\nhello\nB sau\nA sau\nwrapperA\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>@B</code> chạy trước vì nó bọc trước. Bọc trước nghĩa là nằm trong, nên lúc gọi nó chạy sau A.</li>\n</ul>\n"
 },
 {
  "id": 138,
  "title": "<code>time.perf_counter()</code>: đo thời gian chạy",
  "code": [
   "time.perf_counter",
   "perf_counter"
  ],
  "text": [],
  "muc": "2.4",
  "day": 6,
  "html": "<p><code>time.perf_counter()</code> trả về một số giây (kiểu <code>float</code>) tính từ một mốc bất kỳ. Lấy hiệu hai lần đo thì ra thời gian chạy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Cần <code>import time</code>.</li>\n<li>Một lần đo riêng lẻ không có nghĩa. Chỉ hiệu <code>end - start</code> mới có nghĩa.</li>\n<li>Hay dùng trong decorator <code>timer</code>: đo trước khi gọi <code>func</code>, đo sau, in hiệu.</li>\n<li>Mỗi lần chạy ra số khác, nên đề không hỏi con số cụ thể.</li>\n</ul>\n<pre><code class=\"language-python\">import time\nstart = time.perf_counter()\ntotal = sum(range(100000))\nend = time.perf_counter()\nprint(type(start).__name__, end - start &gt;= 0, total)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">float True 4999950000\n</code></pre>\n<p><code>f&quot;{end - start:.6f}&quot;</code> in hiệu với 6 chữ số thập phân.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>time.perf_counter()</code> là giờ hiện tại trong ngày. Nó chỉ dùng để lấy hiệu.</li>\n</ul>\n"
 },
 {
  "id": 139,
  "title": "Iterable: thứ duyệt được bằng <code>for</code>",
  "code": [
   "Iterable",
   "iterable",
   "collections.abc"
  ],
  "text": [
   "iterable",
   "duyệt được"
  ],
  "muc": "3.1",
  "day": 7,
  "html": "<p>Iterable (duyệt được) là thứ đặt được sau chữ <code>in</code> của vòng <code>for</code>: list, tuple, chuỗi, set, dict, <code>range</code>, iterator, generator.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bản thân iterable không nhớ đang duyệt tới đâu, như một cuốn sách. Mỗi lần <code>iter(x)</code> cho một bộ duyệt mới từ đầu.</li>\n<li>Số (<code>int</code>, <code>float</code>) và <code>None</code> không phải iterable.</li>\n<li>Kiểm tra bằng <code>from collections.abc import Iterable</code> rồi <code>isinstance(x, Iterable)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">from collections.abc import Iterable\nfor obj in ([1, 2], &quot;ab&quot;, {&quot;k&quot;: 1}, range(2), 100):\n    print(type(obj).__name__, isinstance(obj, Iterable))\ntry:\n    for x in 100:\n        pass\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">list True\nstr True\ndict True\nrange True\nint False\nTypeError: 'int' object is not iterable\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm iterable với iterator: list là iterable nhưng không phải iterator, nên <code>next([1, 2])</code> lỗi <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 140,
  "title": "Iterator: bộ duyệt nhớ vị trí, chỉ dùng một lần",
  "code": [
   "iterator"
  ],
  "text": [
   "iterator",
   "bộ duyệt"
  ],
  "muc": "3.1",
  "day": 7,
  "html": "<p>Iterator là object mỗi lần bị gọi <code>next(...)</code> thì đưa ra đúng một phần tử và tự nhớ lần sau đưa phần tử nào. Hình dung nó là cái kẹp đánh dấu trang.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Có <code>__iter__</code> (trả về chính nó) và <code>__next__</code> (đưa phần tử tiếp theo).</li>\n<li>Chỉ đi tới. Hết là cạn. Muốn duyệt lại phải tạo iterator mới từ dãy gốc.</li>\n<li><code>map</code>, <code>filter</code>, <code>zip</code>, <code>enumerate</code>, <code>reversed</code>, generator đều là iterator.</li>\n<li>Không dùng <code>len()</code> được, vì nó không biết trước còn bao nhiêu phần tử.</li>\n</ul>\n<pre><code class=\"language-python\">values = [10, 20, 30]\nit = iter(values)\nprint(next(it))\nfor v in it:\n    print(v)\nprint(list(it), list(iter(values)))\nprint(iter(it) is it, iter(values) is iter(values))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">10\n20\n30\n[] [10, 20, 30]\nTrue False\n</code></pre>\n<p>Vòng <code>for</code> chạy tiếp từ <code>20</code> vì kẹp đã dịch qua <code>10</code>.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>for</code> trên một iterator đã dùng dở sẽ chạy lại từ đầu.</li>\n</ul>\n"
 },
 {
  "id": 141,
  "title": "<code>iter()</code>: lấy bộ duyệt từ một iterable",
  "code": [
   "iter"
  ],
  "text": [],
  "muc": "3.1",
  "day": 7,
  "html": "<p><code>iter(x)</code> gọi <code>x.__iter__()</code> và trả về một iterator để duyệt <code>x</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Với list, chuỗi, dict...: mỗi lần gọi cho một iterator mới, đặt ở đầu.</li>\n<li>Với một iterator: trả về chính nó, vị trí giữ nguyên.</li>\n<li>Vòng <code>for</code> tự gọi <code>iter()</code> một lần trước khi lặp, rồi gọi <code>next()</code> liên tục.</li>\n<li><code>x</code> không duyệt được thì lỗi <code>TypeError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">L = [1, 2, 3]\na = iter(L)\nb = iter(L)\nprint(next(a), next(a), next(b))\nprint(iter(a) is a, type(a).__name__)\ntry:\n    iter(5)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 2 1\nTrue list_iterator\nTypeError: 'int' object is not iterable\n</code></pre>\n<p><code>a</code> và <code>b</code> là hai kẹp riêng: <code>a</code> đã đi hai bước, <code>b</code> vẫn ở đầu.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>next(L)</code> thẳng trên list: phải <code>it = iter(L)</code> trước rồi mới <code>next(it)</code>.</li>\n</ul>\n"
 },
 {
  "id": 142,
  "title": "<code>next()</code>: lấy phần tử tiếp theo của iterator",
  "code": [
   "next"
  ],
  "text": [],
  "muc": "3.1",
  "day": 7,
  "html": "<p><code>next(it)</code> gọi <code>it.__next__()</code>: đưa ra phần tử kẹp đang chỉ, rồi dịch kẹp lên một bước.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hết phần tử: lỗi <code>StopIteration</code>. Viết <code>next(it, giá_trị)</code> thì nhận <code>giá_trị</code> thay cho lỗi.</li>\n<li>Chỉ dùng với iterator. List phải qua <code>iter(...)</code> trước.</li>\n<li>Với generator: chạy tiếp thân hàm tới <code>yield</code> kế tiếp.</li>\n<li>Mỗi lần gọi ra giá trị khác: <code>print(next(g), next(g))</code> tính đối số từ trái sang.</li>\n</ul>\n<pre><code class=\"language-python\">it = iter([7, 8])\nprint(next(it), next(it))\nprint(next(it, &quot;hết&quot;))\ntry:\n    next([7, 8])\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">7 8\nhết\nTypeError: 'list' object is not an iterator\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>next(it)</code> khi đã cạn mà không có giá trị dự phòng: chương trình dừng với <code>StopIteration</code>.</li>\n</ul>\n"
 },
 {
  "id": 143,
  "title": "<code>StopIteration</code>: tín hiệu &quot;hết phần tử&quot;",
  "code": [
   "StopIteration"
  ],
  "text": [],
  "muc": "3.1",
  "day": 7,
  "html": "<p><code>StopIteration</code> là lỗi có sẵn. Iterator báo lỗi này khi bị gọi <code>next</code> mà đã hết phần tử.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>for</code>, <code>list()</code>, <code>sum()</code> tự bắt <code>StopIteration</code> và dừng êm. Chỉ khi gọi <code>next()</code> bằng tay mới thấy lỗi.</li>\n<li>Iterator tự viết: <code>__next__</code> phải <code>raise StopIteration</code> khi hết. Thiếu thì vòng <code>for</code> không bao giờ dừng.</li>\n<li>Generator: hàm chạy hết thì Python tự báo <code>StopIteration</code>.</li>\n</ul>\n<pre><code class=\"language-python\">it = iter([1])\nprint(next(it))\ntry:\n    next(it)\nexcept StopIteration:\n    print(&quot;StopIteration&quot;)\ndef g():\n    yield 1\ngen = g()\nprint(list(gen), next(gen, &quot;cạn&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1\nStopIteration\n[1] cạn\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Trong <code>__next__</code> viết <code>return None</code> thay cho <code>raise StopIteration</code>: <code>for</code> nhận <code>None</code> mãi, không dừng.</li>\n</ul>\n"
 },
 {
  "id": 144,
  "title": "Iterator cạn: vì sao lần duyệt thứ hai ra rỗng",
  "code": [],
  "text": [
   "cạn",
   "dùng một lần"
  ],
  "muc": "3.1",
  "day": 7,
  "html": "<p>Iterator đã duyệt hết thì gọi là cạn. Duyệt nó lần nữa không còn gì.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Iterator chỉ nhớ một vị trí và chỉ đi tới. Duyệt hết là đứng ở cuối.</li>\n<li>Lần duyệt sau (<code>list</code>, <code>sum</code>, <code>for</code>, <code>in</code>) bắt đầu từ cuối nên ra <code>[]</code>, <code>0</code>, <code>False</code>.</li>\n<li>Phép <code>in</code> cũng tiêu thụ phần tử của iterator.</li>\n<li>Muốn dùng nhiều lần: lưu <code>kq = list(it)</code> một lần rồi dùng <code>kq</code>. List, tuple, chuỗi không bao giờ cạn.</li>\n</ul>\n<pre><code class=\"language-python\">m = map(lambda x: x * 2, [1, 2, 3])\nprint(list(m), list(m))\ngen = (x * x for x in range(4))\nprint(sum(gen), sum(gen))\nz = zip(&quot;ab&quot;, [1, 2])\nprint((&quot;a&quot;, 1) in z, (&quot;a&quot;, 1) in z)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2, 4, 6] []\n14 0\nTrue False\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>In thử <code>print(list(m))</code> để kiểm tra, rồi dùng <code>m</code> ở dòng sau: <code>m</code> đã cạn.</li>\n</ul>\n"
 },
 {
  "id": 145,
  "title": "Generator: iterator viết bằng hàm có <code>yield</code>",
  "code": [
   "generator",
   "types.GeneratorType"
  ],
  "text": [
   "generator",
   "hàm generator"
  ],
  "muc": "3.4",
  "day": 7,
  "html": "<p>Hàm có chữ <code>yield</code> ở bất kỳ đâu là hàm generator. Gọi nó không chạy thân hàm, mà tạo ra một object generator.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Gọi <code>count_up(2)</code> chưa chạy dòng nào. Phải có <code>next</code>, <code>for</code> hay <code>list</code> thì thân hàm mới chạy.</li>\n<li>Mỗi <code>next</code>: chạy tới <code>yield</code> kế tiếp, đưa giá trị ra, tạm dừng và giữ nguyên các biến.</li>\n<li>Hàm chạy hết thì generator cạn. Chỉ duyệt được một lần.</li>\n<li>Không cần viết <code>__iter__</code>, <code>__next__</code>, <code>raise StopIteration</code>: Python tự lo.</li>\n</ul>\n<pre><code class=\"language-python\">def count_up(n):\n    print(&quot;bắt đầu&quot;)\n    i = 1\n    while i &lt;= n:\n        yield i\n        i += 1\ng = count_up(2)\nprint(&quot;đã tạo g&quot;, type(g).__name__)\nprint(next(g), next(g), next(g, &quot;cạn&quot;))\nimport types\nprint(isinstance(g, types.GeneratorType))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">đã tạo g generator\nbắt đầu\n1 2 cạn\nTrue\n</code></pre>\n<p><code>bắt đầu</code> in sau <code>đã tạo g</code>: thân hàm chỉ chạy khi <code>next(g)</code> đầu tiên được gọi.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng mỗi <code>next</code> chạy lại từ đầu hàm. Nó chạy tiếp ngay sau dòng <code>yield</code> lần trước.</li>\n</ul>\n"
 },
 {
  "id": 146,
  "title": "<code>yield</code>: đưa ra một giá trị rồi tạm dừng hàm",
  "code": [
   "yield"
  ],
  "text": [],
  "muc": "3.4",
  "day": 7,
  "html": "<p><code>yield x</code> đưa giá trị <code>x</code> ra ngoài rồi tạm dừng hàm. Lần <code>next</code> sau, hàm chạy tiếp ngay sau dòng đó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>return</code> kết thúc hàm hẳn. <code>yield</code> chỉ tạm dừng, biến cục bộ được giữ nguyên.</li>\n<li>Một hàm có thể <code>yield</code> nhiều lần, ở nhiều chỗ.</li>\n<li><code>return</code> trong generator làm generator cạn. Giá trị sau <code>return</code> không xuất hiện trong <code>list(...)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">def abc():\n    yield &quot;a&quot;\n    yield &quot;b&quot;\n    return &quot;c&quot;\nprint(list(abc()))\ndef evens(L):\n    for x in L:\n        if x % 2 == 0:\n            yield x\nprint(list(evens([1, 2, 3, 4])))\ndef first_only(L):\n    for x in L:\n        return x\nprint(first_only([1, 2, 3]))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['a', 'b']\n[2, 4]\n1\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>return</code> trong vòng <code>for</code> khi muốn đưa ra nhiều giá trị: hàm dừng ngay ở phần tử đầu.</li>\n</ul>\n"
 },
 {
  "id": 147,
  "title": "<code>yield from</code>: đưa ra lần lượt mọi phần tử của một dãy",
  "code": [
   "yield from"
  ],
  "text": [],
  "muc": "3.4",
  "day": 7,
  "html": "<p><code>yield from dãy</code> là cách viết ngắn của <code>for x in dãy: yield x</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đưa ra từng phần tử của dãy, theo thứ tự, mỗi lần <code>next</code> một phần tử.</li>\n<li>Dãy có thể là list, chuỗi, <code>range</code>, hay một generator khác.</li>\n<li>Viết <code>yield dãy</code> (không có <code>from</code>) thì đưa ra nguyên cả dãy như một giá trị.</li>\n</ul>\n<pre><code class=\"language-python\">def hours(a, b, step):\n    yield from range(a, b + 1, step)\ndef two(A, B):\n    yield from A\n    yield from B\ndef wrong(a, b):\n    yield range(a, b)\nprint(list(hours(0, 9, 3)))\nprint(list(two([1, 2], &quot;xy&quot;)))\nprint(list(wrong(0, 3)))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[0, 3, 6, 9]\n[1, 2, 'x', 'y']\n[range(0, 3)]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>from</code>: list kết quả chỉ có một phần tử là object <code>range</code>.</li>\n</ul>\n"
 },
 {
  "id": 148,
  "title": "Generator expression: như list comprehension nhưng dùng ngoặc tròn",
  "code": [],
  "text": [
   "generator expression",
   "biểu thức generator"
  ],
  "muc": "3.4",
  "day": 7,
  "html": "<p><code>(x * x for x in L)</code> tạo một generator, không tạo list. Viết <code>[x * x for x in L]</code> mới ra list.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Lười: chỉ tính khi được hỏi, và chỉ duyệt được một lần.</li>\n<li>Là đối số duy nhất của hàm thì bỏ được một cặp ngoặc: <code>sum(x * x for x in L)</code>.</li>\n<li>Không có &quot;tuple comprehension&quot;. Muốn tuple thì viết <code>tuple(x for x in L)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">gen = (x * x for x in range(5))\nprint(type(gen).__name__, sum(gen), sum(gen))\nsq = [x * x for x in range(5)]\nprint(sum(sq), sum(sq))\nprint(max(len(w) for w in [&quot;a&quot;, &quot;abc&quot;]))\nprint(tuple(x for x in &quot;ab&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">generator 30 0\n30 30\n3\n('a', 'b')\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>(x for x in L)</code> là tuple. Nó là generator, <code>print</code> chỉ ra <code>&lt;generator object ...&gt;</code>.</li>\n</ul>\n"
 },
 {
  "id": 149,
  "title": "Lazy (lười): chỉ tính khi có ai hỏi",
  "code": [],
  "text": [
   "lazy",
   "lười",
   "tính lười"
  ],
  "muc": "3.4",
  "day": 7,
  "html": "<p>Lazy nghĩa là không tính trước. <code>map</code>, <code>filter</code>, <code>zip</code>, generator chỉ tính giá trị tiếp theo khi <code>next</code>, <code>for</code> hay <code>list</code> hỏi tới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Lúc tạo <code>map(...)</code> chưa gọi hàm lần nào.</li>\n<li>Lợi: không phải chép cả dãy vào bộ nhớ, và dừng sớm được.</li>\n<li>Hệ quả: lỗi bên trong hàm chỉ xảy ra lúc duyệt, không xảy ra lúc tạo.</li>\n</ul>\n<pre><code class=\"language-python\">def loud(x):\n    print(&quot;tính&quot;, x)\n    return x * 10\nm = map(loud, [1, 2, 3])\nprint(&quot;đã tạo map&quot;)\nprint(next(m))\nm2 = map(lambda x: 1 / x, [1, 0])\nprint(&quot;chưa lỗi&quot;)\ntry:\n    list(m2)\nexcept ZeroDivisionError:\n    print(&quot;lỗi lúc duyệt&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">đã tạo map\ntính 1\n10\nchưa lỗi\nlỗi lúc duyệt\n</code></pre>\n<p>Chỉ có <code>tính 1</code>: <code>next(m)</code> hỏi đúng một giá trị, nên <code>2</code> và <code>3</code> chưa được tính.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng tạo <code>map</code> là hàm chạy ngay cho mọi phần tử.</li>\n</ul>\n"
 },
 {
  "id": 150,
  "title": "Pipeline generator: nối các generator thành dây chuyền",
  "code": [],
  "text": [
   "pipeline",
   "dây chuyền"
  ],
  "muc": "3.4",
  "day": 7,
  "html": "<p>Pipeline là nhiều generator nối nhau: generator sau nhận đầu ra của generator trước.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đọc lời gọi lồng nhau từ trong ra: <code>stage_b(stage_a(L))</code> thì <code>stage_a</code> chạy trên <code>L</code>, <code>stage_b</code> nhận đầu ra của <code>stage_a</code>.</li>\n<li>Tạo xong chưa chạy gì. Khi <code>for</code> hay <code>list</code> hỏi, từng giá trị đi qua lần lượt từng bước.</li>\n<li>Các bước chạy xen kẽ, không tạo list trung gian.</li>\n</ul>\n<pre><code class=\"language-python\">def stage_a(values):\n    for v in values:\n        print(&quot;A đưa ra&quot;, v)\n        yield v\ndef stage_b(values):\n    for v in values:\n        if v &gt; 1:\n            print(&quot;  B giữ&quot;, v)\n            yield v\nfor x in stage_b(stage_a([1, 2, 3])):\n    print(&quot;    for nhận&quot;, x)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">A đưa ra 1\nA đưa ra 2\n  B giữ 2\n    for nhận 2\nA đưa ra 3\n  B giữ 3\n    for nhận 3\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>A</code> in đủ 1, 2, 3 trước rồi <code>B</code> mới chạy. Đó là cách list chạy, không phải generator.</li>\n</ul>\n"
 },
 {
  "id": 151,
  "title": "<code>isinstance()</code>: hỏi một giá trị có thuộc kiểu nào không",
  "code": [
   "isinstance"
  ],
  "text": [],
  "muc": "3.2",
  "day": 7,
  "html": "<p><code>isinstance(x, kiểu)</code> trả về <code>True</code> nếu <code>x</code> thuộc <code>kiểu</code>, ngược lại <code>False</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tham số thứ hai có thể là tuple các kiểu: khớp một kiểu bất kỳ là <code>True</code>.</li>\n<li>Tính cả lớp con: object của lớp con cũng là instance của lớp cha. <code>bool</code> là lớp con của <code>int</code>.</li>\n<li>Khác <code>type(x) == kiểu</code>: cách đó không tính lớp con.</li>\n<li>Hay dùng trước khi so sánh, để tránh <code>TypeError</code> với <code>None</code> hay chuỗi.</li>\n</ul>\n<pre><code class=\"language-python\">raw = [12.5, -999, None, &quot;NA&quot;, True]\nprint([isinstance(v, (int, float)) for v in raw])\nprint(type(True) == int, isinstance(True, int))\nclass Animal:\n    pass\nclass Dog(Animal):\n    pass\nprint(isinstance(Dog(), Animal))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[True, True, False, False, True]\nFalse True\nTrue\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>isinstance(v, int, float)</code>: lỗi <code>TypeError: isinstance expected 2 arguments, got 3</code>. Phải gói thành tuple <code>(int, float)</code>.</li>\n<li>Quên rằng <code>True</code> cũng được tính là số.</li>\n</ul>\n"
 },
 {
  "id": 152,
  "title": "<code>callable()</code>: có gọi được như hàm không",
  "code": [
   "callable"
  ],
  "text": [],
  "muc": "2",
  "day": 5,
  "html": "<p><code>callable(x)</code> trả về <code>True</code> nếu viết được <code>x(...)</code>: hàm, lambda, class, method.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Lỗi <code>'X' object is not callable</code> nghĩa là bạn đặt <code>()</code> sau một thứ không phải hàm.</li>\n<li>Hay gặp: decorator quên <code>return wrapper</code> (tên hàm thành <code>None</code>), hoặc đặt biến trùng tên hàm có sẵn.</li>\n<li>Trong docstring, chữ &quot;callable&quot; nghĩa là &quot;một hàm&quot;.</li>\n</ul>\n<pre><code class=\"language-python\">print(callable(len), callable(lambda: 1), callable(int))\nprint(callable(None), callable(5), callable([1]))\nf = None\ntry:\n    f(2)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True True True\nFalse False False\nTypeError: 'NoneType' object is not callable\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đặt tên biến <code>list = [1, 2]</code> rồi gọi <code>list(&quot;ab&quot;)</code>: lỗi <code>TypeError: 'list' object is not callable</code>.</li>\n</ul>\n"
 },
 {
  "id": 153,
  "title": "<code>is</code>, <code>is not</code>: có phải cùng một object không",
  "code": [
   "is",
   "is not"
  ],
  "text": [],
  "muc": "4.2",
  "day": 3,
  "html": "<p><code>a is b</code> hỏi: hai tên <code>a</code> và <code>b</code> có đang dán lên cùng một object không. Nó không so nội dung.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>a is b</code> là <code>True</code> khi và chỉ khi <code>id(a) == id(b)</code>.</li>\n<li><code>==</code> mới so nội dung. Hai list viết riêng <code>[1, 2]</code> và <code>[1, 2]</code> thì <code>==</code> là <code>True</code>, còn <code>is</code> là <code>False</code>.</li>\n<li>Mỗi lần viết <code>[...]</code>, <code>{...}</code>, gọi <code>.copy()</code> hay <code>list(...)</code> là có object mới. Gán <code>b = a</code> thì không.</li>\n<li><code>a is not b</code> là phủ định, giống <code>not (a is b)</code>.</li>\n<li>Dùng <code>is</code> chủ yếu để hỏi <code>None</code>: <code>x is None</code>. Cả chương trình chỉ có đúng một object <code>None</code>.</li>\n</ul>\n<pre><code class=\"language-python\">a = [1, 2]\nb = [1, 2]\nc = a\nprint(a == b, a is b)\nprint(a is c, b is not a)\nx = None\nprint(x is None)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True False\nTrue True\nTrue\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thấy hai list in ra giống nhau rồi đoán <code>is</code> là <code>True</code>. Phải xem hai tên được tạo ra thế nào: gán thẳng (<code>c = a</code>) mới là cùng object.</li>\n<li>Dùng <code>is</code> để so số hay chuỗi. Kết quả tuỳ cách Python cài đặt (số nhỏ từ <code>-5</code> đến <code>256</code> được dùng lại). Luôn dùng <code>==</code>.</li>\n</ul>\n"
 },
 {
  "id": 154,
  "title": "<code>id()</code>: số định danh của một object",
  "code": [
   "id"
  ],
  "text": [],
  "muc": "4.2",
  "day": 3,
  "html": "<p><code>id(x)</code> trả về một số nguyên riêng của object mà tên <code>x</code> đang dán lên. Coi nó như &quot;địa chỉ&quot; của object.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hai tên cùng dán lên một object thì <code>id</code> bằng nhau. Đó chính là điều <code>is</code> kiểm tra.</li>\n<li>Con số cụ thể đổi giữa các lần chạy. Đề chỉ hỏi <code>id(a) == id(b)</code> là <code>True</code> hay <code>False</code>.</li>\n<li>Sửa tại chỗ (<code>append</code>) không đổi <code>id</code>. Gán lại tên (<code>a = a + [4]</code>) cho <code>a</code> một object mới, nên <code>id</code> đổi.</li>\n</ul>\n<pre><code class=\"language-python\">a = [1, 2]\ntruoc = id(a)\na.append(3)\nprint(id(a) == truoc)\na = a + [4]\nprint(id(a) == truoc)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True\nFalse\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Chép con số <code>id(a)</code> vào bài làm: số này mỗi máy, mỗi lần chạy một khác.</li>\n<li>Đặt biến tên <code>id</code> (ví dụ <code>id = 5</code>): hàm <code>id()</code> bị che, gọi <code>id(x)</code> sau đó báo <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 155,
  "title": "alias: hai tên cho cùng một object",
  "code": [],
  "text": [
   "alias",
   "bí danh"
  ],
  "muc": "4.1",
  "day": 3,
  "html": "<p>Alias (bí danh) là khi hai tên cùng dán lên một object. Sau <code>b = a</code>, <code>a</code> và <code>b</code> là alias của nhau.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>b = a</code> không sao chép gì. Python chỉ dán thêm tên <code>b</code> lên object mà <code>a</code> đang dán.</li>\n<li>Sửa tại chỗ qua một tên (<code>b.append(3)</code>, <code>b[0] = 9</code>) thì tên kia thấy ngay, vì chỉ có một object.</li>\n<li>Gán lại một tên (<code>b = [7]</code>) thì tên đó rời object chung. Tên kia không đổi.</li>\n<li>Alias còn sinh ra ngầm: truyền list vào hàm, viết <code>[[0] * 3] * 3</code>, dùng giá trị mặc định <code>[]</code>.</li>\n</ul>\n<pre><code class=\"language-python\">a = [1, 2]\nb = a\nb.append(3)\nprint(a, a is b)\nb = [7]\nprint(a, b)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2, 3] True\n[1, 2, 3] [7]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>b = a</code> tạo bản sao. Muốn bản sao thì viết <code>b = a.copy()</code>.</li>\n<li>Với số, chuỗi, tuple thì alias không gây bất ngờ, vì không ai sửa tại chỗ được chúng.</li>\n</ul>\n"
 },
 {
  "id": 156,
  "title": "gán lại tên (rebinding): cho tên dán sang object khác",
  "code": [],
  "text": [
   "gán lại tên",
   "rebinding"
  ],
  "muc": "4.1",
  "day": 3,
  "html": "<p>Gán lại tên là lệnh <code>tên = ...</code>: Python gỡ tên khỏi object cũ và dán sang object khác. Object cũ không bị sửa.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhận diện: vế trái dấu <code>=</code> là một tên đứng một mình (<code>b = ...</code>), hoặc <code>x += 1</code> khi <code>x</code> là số, chuỗi, tuple.</li>\n<li>Vế phải tính xong trước, rồi mới dán tên. <code>b = b + [4]</code> dùng list cũ tính ra list mới, rồi <code>b</code> sang list mới.</li>\n<li>Các tên khác đang dán lên object cũ giữ nguyên.</li>\n<li>Trong hàm, gán lại tên tham số không ảnh hưởng gì bên ngoài.</li>\n</ul>\n<pre><code class=\"language-python\">a = [1, 2]\nb = a\nb = b + [4]      # gán lại tên\nprint(a, b)\nb[0] = 9         # vế trái là một ô: sửa tại chỗ\nprint(a, b)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2] [1, 2, 4]\n[1, 2] [9, 2, 4]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>b = b + [4]</code> với <code>b.append(4)</code>. Lệnh đầu tạo list mới, lệnh sau sửa list cũ.</li>\n<li><code>b[0] = 9</code> có dấu <code>=</code> nhưng không phải gán lại tên: vế trái là một ô, nên đây là sửa tại chỗ.</li>\n</ul>\n"
 },
 {
  "id": 157,
  "title": "sửa tại chỗ (mutation): thay đổi ngay trong object",
  "code": [],
  "text": [
   "sửa tại chỗ",
   "mutation",
   "in-place"
  ],
  "muc": "4.1",
  "day": 3,
  "html": "<p>Sửa tại chỗ là thay đổi bên trong một object mà không tạo object mới. Mọi tên đang dán lên object đó đều thấy thay đổi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chỉ kiểu mutable (list, dict, set, mảng NumPy) mới sửa tại chỗ được.</li>\n<li>Lệnh sửa tại chỗ hay gặp: <code>L.append(x)</code>, <code>L.extend(...)</code>, <code>L.pop()</code>, <code>L.sort()</code>, <code>L[i] = ...</code>, <code>D[k] = ...</code>, <code>S.add(x)</code>, <code>L += [x]</code>.</li>\n<li>Phần lớn method sửa tại chỗ trả về <code>None</code> (<code>sort</code>, <code>append</code>, <code>reverse</code>). <code>pop</code> thì trả về phần tử vừa lấy ra.</li>\n<li>Method của chuỗi (<code>upper</code>, <code>replace</code>) không sửa tại chỗ: luôn trả về chuỗi mới.</li>\n</ul>\n<pre><code class=\"language-python\">L = [3, 1, 2]\nK = L\nr = L.sort()\nprint(r, K)\ns = &quot;hi&quot;\ns.upper()\nprint(s)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">None [1, 2, 3]\nhi\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>L = L.sort()</code>: <code>L</code> thành <code>None</code>.</li>\n<li>Viết <code>s.upper()</code> rồi tưởng <code>s</code> đã đổi. Phải gán lại: <code>s = s.upper()</code>.</li>\n</ul>\n"
 },
 {
  "id": 158,
  "title": "mutable: kiểu sửa tại chỗ được",
  "code": [],
  "text": [
   "mutable",
   "khả biến"
  ],
  "muc": "4.3",
  "day": 3,
  "html": "<p>Mutable là kiểu dữ liệu cho phép thay đổi nội dung ngay trong object: list, dict, set (và mảng NumPy, DataFrame).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Object mutable có thể bị đổi qua một tên khác (alias), qua hàm nhận nó làm đối số, hay qua bản sao nông.</li>\n<li>Với list, <code>L += [x]</code> sửa tại chỗ (giống <code>L.extend([x])</code>). Còn <code>L = L + [x]</code> tạo list mới.</li>\n<li>Object mutable không làm key của dict hay phần tử của set được: lỗi <code>TypeError</code> có chữ <code>unhashable type</code>.</li>\n</ul>\n<pre><code class=\"language-python\">L = [1, 2]\nK = L\nK += [3]\nprint(L)\ntry:\n    d = {[1, 2]: &quot;a&quot;}\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2, 3]\nTypeError: unhashable type: 'list'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>K += [3]</code> giống <code>K = K + [3]</code>. Với list, <code>+=</code> sửa luôn list mà <code>L</code> cũng đang dán.</li>\n<li>Dùng list làm giá trị mặc định (<code>def f(x, L=[])</code>): các lần gọi dùng chung một list.</li>\n</ul>\n"
 },
 {
  "id": 159,
  "title": "immutable: kiểu không sửa tại chỗ được",
  "code": [],
  "text": [
   "immutable",
   "bất biến"
  ],
  "muc": "4.3",
  "day": 3,
  "html": "<p>Immutable là kiểu mà object đã tạo thì không đổi được: <code>int</code>, <code>float</code>, <code>bool</code>, <code>str</code>, <code>tuple</code>, <code>frozenset</code>, <code>None</code>. Muốn &quot;đổi&quot; thì Python tạo object mới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>x += 1</code> với số, chuỗi, tuple chạy như <code>x = x + 1</code>: tạo object mới rồi gán lại tên. Alias khác vẫn giữ giá trị cũ.</li>\n<li>Gán vào một ô (<code>s[0] = &quot;X&quot;</code>, <code>t[0] = 9</code>) báo <code>TypeError</code>.</li>\n<li>Tuple chỉ cấm đổi ô. Nếu một ô là list thì list đó vẫn sửa tại chỗ được.</li>\n</ul>\n<pre><code class=\"language-python\">x = 5\ny = x\ny += 1\nprint(x, y)\nt = ([1], 2)\nt[0].append(9)\nprint(t)\ntry:\n    t[1] = 3\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">5 6\n([1, 9], 2)\nTypeError: 'tuple' object does not support item assignment\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng truyền số hay chuỗi vào hàm thì hàm đổi được nó. Trong hàm chỉ gán lại được tên local.</li>\n<li>Tưởng tuple chứa list thì &quot;khoá&quot; luôn list bên trong.</li>\n</ul>\n"
 },
 {
  "id": 160,
  "title": "<code>.copy()</code>: tạo bản sao nông",
  "code": [
   ".copy"
  ],
  "text": [],
  "muc": "4.4",
  "day": 3,
  "html": "<p><code>x.copy()</code> tạo một object mới có cùng nội dung với <code>x</code>. Với list, dict, set đây là bản sao nông: chỉ sao lớp ngoài.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>L.copy()</code> với list</td>\n<td class=\"w\">list mới, giống <code>L[:]</code> và <code>list(L)</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>D.copy()</code> với dict</td>\n<td class=\"w\">dict mới, các value vẫn là object cũ</td>\n</tr>\n<tr>\n<td><code>S.copy()</code> với set</td>\n<td>set mới</td>\n</tr>\n<tr>\n<td class=\"w\"><code>arr.copy()</code> với mảng NumPy</td>\n<td class=\"w\">mảng mới có dữ liệu riêng (khác view)</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.copy()</code> với pandas</td>\n<td class=\"w\">bảng mới, sửa không ảnh hưởng bản gốc</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bản sao là object mới: <code>L.copy() is L</code> là <code>False</code>.</li>\n<li>Với list, dict: object nằm bên trong không được sao. List lồng thì list con vẫn dùng chung.</li>\n</ul>\n<pre><code class=\"language-python\">L = [[1], 2]\nC = L.copy()\nC[1] = 99\nC[0].append(5)\nprint(L)\nprint(C)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[1, 5], 2]\n[[1, 5], 99]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>.copy()</code> làm hai bên độc lập hoàn toàn. List lồng thì phải dùng <code>copy.deepcopy</code>.</li>\n<li>Gọi <code>.copy()</code> trên chuỗi hay tuple: báo <code>AttributeError</code> (cũng không cần, vì chúng immutable).</li>\n</ul>\n"
 },
 {
  "id": 161,
  "title": "shallow copy: sao chép nông, chỉ một lớp",
  "code": [
   "copy.copy"
  ],
  "text": [
   "shallow copy",
   "sao chép nông",
   "bản sao nông"
  ],
  "muc": "4.4",
  "day": 3,
  "html": "<p>Shallow copy tạo một object ngoài mới, nhưng các ô của nó dán lên đúng những object con cũ.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Cách tạo với list: <code>a.copy()</code>, <code>list(a)</code>, <code>a[:]</code>, <code>copy.copy(a)</code>. Với dict: <code>d.copy()</code>, <code>dict(d)</code>.</li>\n<li>Ô thứ <code>i</code> của bản sao dán lên đúng object ở ô thứ <code>i</code> của bản gốc.</li>\n<li>Thay ô, thêm ô, xoá ô ở bản sao: bản gốc không thấy (lớp ngoài là của riêng).</li>\n<li>Sửa tại chỗ một object con (<code>b[0].append(...)</code>, <code>b[0][1] = ...</code>): bản gốc thấy (lớp trong là chung).</li>\n</ul>\n<pre><code class=\"language-python\">import copy\na = [[1, 2], [3]]\nb = copy.copy(a)\nprint(b is a, b[0] is a[0])\nb.append([4])\nb[0][0] = 9\nprint(a)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">False True\n[[9, 2], [3]]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>List chỉ chứa số, chuỗi thì shallow copy là đủ. Có list con, dict con thì dùng deep copy.</li>\n<li>Nhầm <code>b[0] = [0]</code> (thay ô, chỉ <code>b</code> đổi) với <code>b[0][0] = 0</code> (sửa list con, cả hai đổi).</li>\n</ul>\n"
 },
 {
  "id": 162,
  "title": "<code>copy.deepcopy()</code>: sao chép sâu, mọi lớp",
  "code": [
   "copy.deepcopy",
   "deepcopy",
   ".deepcopy",
   "copy"
  ],
  "text": [
   "deep copy",
   "sao chép sâu",
   "bản sao sâu"
  ],
  "muc": "4.4",
  "day": 3,
  "html": "<p><code>copy.deepcopy(x)</code> sao chép <code>x</code> và mọi object nằm bên trong nó, lồng bao nhiêu lớp cũng vậy. Bản sao hoàn toàn độc lập với bản gốc.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phải <code>import copy</code> trước (<code>copy</code> là module có sẵn). Hoặc <code>from copy import deepcopy</code> rồi gọi <code>deepcopy(x)</code>.</li>\n<li>Mọi list, dict, set con đều được tạo mới. Sửa gì ở bản sao cũng không đụng bản gốc.</li>\n<li>Số, chuỗi bên trong vẫn dùng chung, nhưng chúng immutable nên không sao.</li>\n<li>Module <code>copy</code> còn có <code>copy.copy(x)</code>: chỉ là bản sao nông.</li>\n</ul>\n<pre><code class=\"language-python\">import copy\na = [[1, 2], [3]]\nd = copy.deepcopy(a)\nd[0][0] = 9\nprint(a, d)\nprint(d[0] is a[0])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[1, 2], [3]] [[9, 2], [3]]\nFalse\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>import copy</code>: lỗi <code>NameError: name 'copy' is not defined</code>.</li>\n<li>Viết <code>a.deepcopy()</code>: list không có method này, lỗi <code>AttributeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 163,
  "title": "list lồng: list chứa list bên trong",
  "code": [],
  "text": [
   "list lồng",
   "list con"
  ],
  "muc": "4.4",
  "day": 3,
  "html": "<p>List lồng là list mà các phần tử lại là list (ví dụ ma trận <code>[[1, 2], [3, 4]]</code>). Mỗi list con là một object riêng, list ngoài chỉ giữ chỗ dán tới chúng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>g[i][j]</code> đọc từ trái sang phải: <code>g[i]</code> lấy list con, rồi <code>[j]</code> lấy ô trong list con đó.</li>\n<li><code>[[0] * 3] * 3</code>: Python tính <code>[0] * 3</code> một lần được một list, rồi <code>* 3</code> dán cả 3 ô lên chính list đó. Ba hàng là alias của nhau.</li>\n<li>Muốn 3 hàng riêng: <code>[[0] * 3 for _ in range(3)]</code>, mỗi lượt lặp tạo list mới.</li>\n<li>Sao chép list lồng cho độc lập phải dùng <code>copy.deepcopy</code>.</li>\n</ul>\n<pre><code class=\"language-python\">g = [[0] * 3] * 3\ng[0][0] = 1\nprint(g, g[0] is g[1])\nh = [[0] * 3 for _ in range(3)]\nh[0][0] = 1\nprint(h)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[1, 0, 0], [1, 0, 0], [1, 0, 0]] True\n[[1, 0, 0], [0, 0, 0], [0, 0, 0]]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tạo ma trận bằng <code>[[0] * 3] * 3</code> rồi sửa một ô: cả cột đổi theo.</li>\n<li>Dùng <code>.copy()</code> cho list lồng rồi sửa list con: bản gốc cũng đổi.</li>\n</ul>\n"
 },
 {
  "id": 164,
  "title": "LEGB: thứ tự Python tìm một cái tên",
  "code": [],
  "text": [
   "LEGB",
   "phạm vi biến",
   "scope",
   "Enclosing"
  ],
  "muc": "4.5",
  "day": 4,
  "html": "<p>Khi code dùng một tên (ví dụ <code>x</code>), Python tìm nó lần lượt ở 4 tầng: Local, Enclosing, Global, Built-in. Thấy ở tầng nào thì dừng ở tầng đó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Local: trong hàm đang chạy. Enclosing: hàm bao ngoài (khi có hàm lồng). Global: cấp file, ngoài mọi hàm. Built-in: tên có sẵn như <code>len</code>, <code>print</code>.</li>\n<li>Tầng nào là do vị trí dòng <code>def</code> quyết định, không do tên hàm. Hàm tên <code>outer</code> chỉ là tên tự đặt.</li>\n<li>Trong hàm có phép gán cho <code>x</code> ở bất kỳ đâu thì <code>x</code> là Local cho cả hàm. Python quyết định trước khi chạy dòng nào.</li>\n</ul>\n<pre><code class=\"language-python\">x = &quot;global&quot;\ndef outer():\n    x = &quot;outer&quot;\n    def inner():\n        print(x)\n    inner()\nouter()\nprint(x)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">outer\nglobal\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>x = &quot;outer&quot;</code> trong hàm đổi <code>x</code> ở ngoài. Nó tạo một <code>x</code> local khác, <code>x</code> Global giữ nguyên.</li>\n<li>Đặt biến tên <code>list</code>, <code>sum</code>, <code>max</code>: tầng Global được tìm trước Built-in, nên hàm có sẵn bị che.</li>\n</ul>\n"
 },
 {
  "id": 165,
  "title": "biến local: biến chỉ sống trong một hàm",
  "code": [],
  "text": [
   "biến local",
   "biến cục bộ",
   "local"
  ],
  "muc": "4.5",
  "day": 4,
  "html": "<p>Biến local là tên được tạo bên trong một hàm. Nó chỉ tồn tại trong lần gọi hàm đó và mất khi hàm chạy xong.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tên thành local nếu trong thân hàm có phép gán cho nó: <code>x = ...</code>, <code>x += ...</code>, <code>for x in ...</code>, hoặc nó là tham số.</li>\n<li>Mỗi lần gọi hàm có một bộ biến local mới.</li>\n<li>Biến local trùng tên biến Global thì không đụng tới biến Global.</li>\n<li>Bên ngoài hàm không đọc được biến local: lỗi <code>NameError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">total = 0\ndef f(n):\n    total = n * 2\n    return total\nprint(f(5), total)\ntry:\n    print(n)\nexcept NameError as e:\n    print(&quot;NameError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">10 0\nNameError: name 'n' is not defined\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Không <code>return</code> rồi ra ngoài đọc biến local: <code>NameError</code>. Muốn lấy kết quả thì <code>return</code> và gán vào biến bên ngoài.</li>\n<li>Đọc rồi mới gán cùng một tên trong hàm: <code>UnboundLocalError</code>.</li>\n</ul>\n"
 },
 {
  "id": 166,
  "title": "<code>global</code>: cho hàm gán vào biến cấp file",
  "code": [
   "global"
  ],
  "text": [
   "biến toàn cục",
   "biến global"
  ],
  "muc": "4.5",
  "day": 4,
  "html": "<p><code>global x</code> đặt ở đầu hàm báo cho Python: tên <code>x</code> trong hàm này là biến Global (cấp file), không phải biến local mới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chỉ cần <code>global</code> khi muốn gán lại tên Global trong hàm (<code>x = ...</code>, <code>x += 1</code>).</li>\n<li>Chỉ đọc biến Global thì không cần khai báo.</li>\n<li>Sửa tại chỗ một list Global (<code>items.append(1)</code>) cũng không cần, vì không gán tên.</li>\n<li><code>global</code> là từ khoá bắt buộc. Tên biến đứng sau nó do bạn đặt.</li>\n</ul>\n<pre><code class=\"language-python\">count = 0\ndef tang():\n    global count\n    count += 1\n    return count\nprint(tang(), tang(), count)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 2 2\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>global</code> mà viết <code>count += 1</code>: lỗi <code>UnboundLocalError</code>.</li>\n<li>Dùng <code>global</code> cho biến của hàm bao ngoài: sai, việc đó là của <code>nonlocal</code>.</li>\n</ul>\n"
 },
 {
  "id": 167,
  "title": "<code>UnboundLocalError</code>: đọc biến local khi nó chưa có giá trị",
  "code": [
   "UnboundLocalError"
  ],
  "text": [],
  "muc": "4.5",
  "day": 4,
  "html": "<p>Lỗi này xảy ra khi hàm đọc một tên mà Python đã coi là local, nhưng tên đó chưa được gán giá trị.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Lúc đọc dòng <code>def</code>, Python xem cả thân hàm. Thấy có phép gán cho <code>x</code> ở bất kỳ đâu thì <code>x</code> là local từ dòng đầu tới dòng cuối.</li>\n<li>Vì vậy dòng <code>print(x)</code> đứng trước <code>x = 5</code> vẫn lỗi. Python không quay ra lấy <code>x</code> Global.</li>\n<li><code>count += 1</code> vừa đọc vừa gán, nên thiếu <code>global count</code> (hoặc <code>nonlocal</code>) là lỗi.</li>\n<li>Đây là lớp con của <code>NameError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">x = 10\ndef f():\n    print(x)\n    x = 5\ntry:\n    f()\nexcept UnboundLocalError:\n    print(&quot;UnboundLocalError&quot;)\ndef g():\n    global x\n    print(x)\n    x = 5\ng()\nprint(x)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">UnboundLocalError\n10\n5\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng lỗi nằm ở dòng gán. Python báo ở dòng đọc, còn nguyên nhân là dòng gán bên dưới.</li>\n<li>Sửa bằng <code>global x</code> (biến cấp file), <code>nonlocal x</code> (biến hàm bao ngoài), hoặc đổi tên biến local.</li>\n</ul>\n"
 },
 {
  "id": 168,
  "title": "shadowing (che tên): biến trùng tên hàm có sẵn",
  "code": [],
  "text": [
   "shadowing",
   "che tên"
  ],
  "muc": "4.5",
  "day": 4,
  "html": "<p>Shadowing là khi bạn tự đặt một tên trùng với tên có sẵn của Python (<code>list</code>, <code>sum</code>, <code>max</code>, <code>str</code>, <code>id</code>...). Tên của bạn che mất tên có sẵn.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Theo LEGB, Global được tìm trước Built-in. Sau <code>sum = 10</code>, chữ <code>sum</code> là số 10 của bạn.</li>\n<li>Gọi <code>sum([1, 2])</code> lúc đó là gọi một số như gọi hàm: <code>TypeError: 'int' object is not callable</code>.</li>\n<li><code>del sum</code> xoá tên bạn đặt, hàm có sẵn dùng lại được.</li>\n</ul>\n<pre><code class=\"language-python\">sum = 10\ntry:\n    print(sum([1, 2]))\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\ndel sum\nprint(sum([1, 2]))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">TypeError: 'int' object is not callable\n3\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>max = max(L)</code> trong bài: lần gọi <code>max(...)</code> tiếp theo báo <code>TypeError</code>.</li>\n<li>Lỗi hiện ở chỗ gọi hàm, cách xa chỗ đặt tên, nên khó tìm.</li>\n</ul>\n"
 },
 {
  "id": 169,
  "title": "mutable default argument: bẫy giá trị mặc định <code>[]</code>",
  "code": [
   "__defaults__",
   ".__defaults__"
  ],
  "text": [
   "mutable default argument",
   "tham số mặc định khả biến"
  ],
  "muc": "4.7",
  "day": 4,
  "html": "<p>Đây là bẫy khi giá trị mặc định của tham số là object mutable (<code>[]</code>, <code>{}</code>, <code>set()</code>): mọi lần gọi dùng chung một object.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Giá trị mặc định được tính đúng một lần, lúc Python chạy dòng <code>def</code>, rồi cất trong hàm (xem qua <code>f.__defaults__</code>).</li>\n<li>Lần gọi nào không truyền đối số đó thì tham số dán lên chính object đã cất. Sửa tại chỗ thì lần sau thấy.</li>\n<li>Truyền list riêng vào thì hàm dùng list đó. List mặc định vẫn giữ dữ liệu cũ.</li>\n<li>Cách sửa: mặc định <code>None</code>, trong thân hàm mới tạo <code>[]</code>.</li>\n</ul>\n<pre><code class=\"language-python\">def f(x, L=[]):\n    L.append(x)\n    return L\nprint(f(1), f(2))\nprint(f.__defaults__)\ndef g(x, L=None):\n    if L is None:\n        L = []\n    L.append(x)\n    return L\nprint(g(1), g(2))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2] [1, 2]\n([1, 2],)\n[1] [2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>f(1)</code> in <code>[1]</code>. Lúc <code>print</code> chạy, list chung đã là <code>[1, 2]</code>, mà cả hai lần gọi trả về chính list đó.</li>\n<li>Mặc định là số (<code>total=0</code>) thì không bị bẫy: <code>total += x</code> chỉ gán lại tên local.</li>\n</ul>\n"
 },
 {
  "id": 170,
  "title": "truyền đối số: tham số là tên mới dán lên cùng object",
  "code": [],
  "text": [
   "truyền đối số",
   "call by object reference",
   "pass by assignment",
   "truyền tham chiếu"
  ],
  "muc": "4.6",
  "day": 4,
  "html": "<p>Khi gọi <code>f(data)</code>, Python không sao chép <code>data</code>. Nó làm giống lệnh gán <code>tham_số = data</code>: tham số là một tên local mới, dán lên cùng object.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trong hàm sửa tại chỗ object đó (<code>append</code>, <code>L[0] = ...</code>, <code>+=</code> với list): bên ngoài thấy.</li>\n<li>Trong hàm gán lại tên tham số (<code>L = [...]</code>): bên ngoài không thấy.</li>\n<li>Số, chuỗi, tuple không sửa tại chỗ được, nên hàm không bao giờ đổi được chúng ở bên ngoài.</li>\n<li>Tên tham số trùng hay không trùng tên biến bên ngoài đều không quan trọng.</li>\n</ul>\n<pre><code class=\"language-python\">def h(L, n):\n    L.append(99)\n    L = [0]\n    n += 1\ndata, k = [1], 5\nh(data, k)\nprint(data, k)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 99] 5\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>L = [0]</code> trong hàm làm <code>data</code> thành <code>[0]</code>. Lệnh <code>append</code> chạy trước đó thì vẫn có tác dụng.</li>\n<li>Không muốn hàm sửa list gốc thì truyền bản sao: <code>h(data.copy(), k)</code>.</li>\n</ul>\n"
 },
 {
  "id": 171,
  "title": "OOP: lập trình hướng đối tượng",
  "code": [],
  "text": [
   "OOP",
   "lập trình hướng đối tượng",
   "trừu tượng",
   "abstraction"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p>OOP là cách gom dữ liệu (thuộc tính) và các hàm xử lý dữ liệu đó (method) vào chung một class. Mỗi object tạo từ class mang dữ liệu riêng của nó.</p>\n<table>\n<thead>\n<tr>\n<th>Tính chất</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Đóng gói</td>\n<td class=\"w\">giấu dữ liệu trong object, truy cập qua method</td>\n</tr>\n<tr>\n<td>Kế thừa</td>\n<td class=\"w\">lớp con tự có mọi thứ của lớp cha</td>\n</tr>\n<tr>\n<td>Đa hình</td>\n<td class=\"w\">cùng lời gọi, mỗi lớp chạy bản method riêng</td>\n</tr>\n<tr>\n<td>Trừu tượng</td>\n<td class=\"w\">chỉ đưa ra tên method, giấu cách làm bên trong</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Class là bản thiết kế. Object là sản phẩm làm theo bản thiết kế đó.</li>\n<li>Gọi <code>obj.method(x)</code> thì Python chạy <code>Lớp.method(obj, x)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class Cho:\n    def __init__(self, ten):\n        self.ten = ten\n    def keu(self):\n        return self.ten + &quot;: gâu&quot;\na = Cho(&quot;Lu&quot;)\nb = Cho(&quot;Mực&quot;)\nprint(a.keu(), b.keu())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">Lu: gâu Mực: gâu\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm class với object: <code>Cho</code> là class, <code>Cho(&quot;Lu&quot;)</code> mới là một object.</li>\n</ul>\n"
 },
 {
  "id": 172,
  "title": "<code>class</code>: định nghĩa một kiểu object mới",
  "code": [
   "class"
  ],
  "text": [
   "class"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>class Ten:</code> tạo ra một kiểu mới (một bản thiết kế). Gọi <code>Ten(...)</code> như gọi hàm sẽ tạo ra một object thuộc kiểu đó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>class</code> là từ khoá bắt buộc. Tên lớp do bạn đặt, quen viết hoa chữ đầu (<code>Student</code>, <code>PhanSo</code>).</li>\n<li>Trong thân lớp: biến gán thẳng là thuộc tính lớp, mỗi <code>def</code> là một method.</li>\n<li><code>class Con(Cha):</code> nghĩa là <code>Con</code> kế thừa <code>Cha</code>. Không ghi ngoặc thì ngầm kế thừa <code>object</code>.</li>\n<li>Gọi <code>Ten(a, b)</code>: Python tạo object rỗng, gọi <code>__init__(object_đó, a, b)</code>, rồi trả object về.</li>\n</ul>\n<pre><code class=\"language-python\">class Diem:\n    loai = &quot;2D&quot;\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\np = Diem(1, 2)\nprint(p.x, p.y, p.loai)\nprint(type(p).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 2 2D\nDiem\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên dấu <code>:</code> cuối dòng <code>class</code> hoặc thụt lề sai: Python báo <code>SyntaxError</code> ngay khi đọc code.</li>\n<li>Viết <code>p = Diem</code> (không ngoặc): <code>p</code> là chính class, chưa có object nào được tạo.</li>\n</ul>\n"
 },
 {
  "id": 173,
  "title": "object (đối tượng): một thứ cụ thể trong bộ nhớ",
  "code": [
   "object"
  ],
  "text": [
   "object",
   "đối tượng",
   "instance"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p>Object là một thứ cụ thể nằm trong bộ nhớ: một số, một chuỗi, một list, hay một sản phẩm tạo từ class (<code>Student(&quot;An&quot;)</code>). Mọi giá trị trong Python đều là object.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mỗi object có kiểu (<code>type(x)</code>), định danh (<code>id(x)</code>) và giá trị.</li>\n<li>Mỗi lần gọi <code>Lop(...)</code> tạo một object mới, có bộ thuộc tính riêng.</li>\n<li><code>object</code> viết trong code là lớp gốc: mọi lớp đều ngầm kế thừa nó.</li>\n<li>Lớp chưa có <code>__str__</code> thì in object ra dạng <code>&lt;__main__.Lop object at 0x...&gt;</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class Lop:\n    pass\na = Lop()\nb = Lop()\nprint(a is b, isinstance(a, object))\nprint(isinstance(5, object), Lop.__mro__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">False True\nTrue (&lt;class '__main__.Lop'&gt;, &lt;class 'object'&gt;)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng hai object tạo cùng đối số thì <code>==</code> là <code>True</code>. Lớp chưa viết <code>__eq__</code> thì <code>a == b</code> chỉ đúng khi là cùng một object.</li>\n</ul>\n"
 },
 {
  "id": 174,
  "title": "<code>self</code>: chính object đang gọi method",
  "code": [
   "self"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>self</code> là tham số đầu tiên của mọi method. Khi gọi <code>s.m(x)</code>, Python tự đưa object <code>s</code> vào chỗ <code>self</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>s.m(x)</code> được Python đổi thành <code>Lop.m(s, x)</code>. Object luôn được nhét vào vị trí đầu tiên.</li>\n<li>Khi định nghĩa phải viết <code>self</code> trong ngoặc. Khi gọi thì không truyền.</li>\n<li><code>self.ten = ten</code>: vế trái là thuộc tính lưu trong object, vế phải là tham số (mất khi hàm chạy xong).</li>\n<li><code>self</code> không phải từ khoá, chỉ là tên quen dùng. Đổi thành <code>this</code> vẫn chạy, nhưng đi thi cứ viết <code>self</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class A:\n    def __init__(self, x):\n        self.x = x\n    def gap_doi(self):\n        return self.x * 2\na = A(4)\nprint(a.gap_doi(), A.gap_doi(a))\nclass B:\n    def hi():\n        return 1\ntry:\n    B().hi()\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">8 8\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>self.</code> trước tên thuộc tính: chỉ tạo biến local, đọc sau đó báo <code>AttributeError</code>.</li>\n<li>Quên <code>self</code> trong ngoặc của method (lớp <code>B</code>): gọi báo <code>TypeError ... takes 0 positional arguments but 1 was given</code>.</li>\n</ul>\n"
 },
 {
  "id": 175,
  "title": "<code>__init__</code>: hàm khởi tạo, tự chạy khi tạo object",
  "code": [
   "__init__",
   ".__init__"
  ],
  "text": [
   "hàm khởi tạo",
   "constructor"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>__init__</code> là method Python tự gọi ngay sau khi tạo object, để gán các thuộc tính ban đầu.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tên bắt buộc: hai gạch dưới mỗi bên. Viết <code>_init_</code> hay <code>init</code> thì Python không tự gọi.</li>\n<li><code>Lop(a, b)</code> chạy <code>__init__(object_mới, a, b)</code>. Số đối số phải khớp số tham số (không tính <code>self</code>).</li>\n<li><code>__init__</code> không <code>return</code> giá trị nào.</li>\n<li>Lớp con đã viết <code>__init__</code> riêng thì <code>__init__</code> của cha không tự chạy: phải gọi <code>super().__init__(...)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class SV:\n    def __init__(self, ten, diem=5):\n        self.ten = ten\n        self.diem = diem\na = SV(&quot;An&quot;)\nprint(a.ten, a.diem)\ntry:\n    SV()\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">An 5\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>_init_</code> (mỗi bên một gạch): lớp dùng <code>__init__</code> mặc định, gọi <code>SV(&quot;An&quot;)</code> báo <code>TypeError: SV() takes no arguments</code>.</li>\n<li>Quên <code>self.</code> khi gán: dữ liệu không được lưu vào object.</li>\n</ul>\n"
 },
 {
  "id": 176,
  "title": "thuộc tính đối tượng: dữ liệu riêng của từng object",
  "code": [],
  "text": [
   "thuộc tính đối tượng",
   "instance attribute"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p>Thuộc tính đối tượng là dữ liệu gắn với một object, tạo bằng <code>self.ten = ...</code> (thường trong <code>__init__</code>). Mỗi object có một bản riêng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đọc <code>obj.x</code>: Python tìm <code>x</code> trong object trước, không có mới tìm trong lớp, rồi lên lớp cha.</li>\n<li>Gán <code>obj.x = ...</code>: luôn ghi vào chính object đó, không bao giờ ghi vào lớp.</li>\n<li>Thêm thuộc tính mới từ bên ngoài lúc nào cũng được: <code>a.moi = 1</code>.</li>\n<li>Đọc thuộc tính không có: <code>AttributeError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class P:\n    def __init__(self, ten):\n        self.ten = ten\na, b = P(&quot;An&quot;), P(&quot;Bình&quot;)\na.ten = &quot;Cường&quot;\nprint(a.ten, b.ten)\ntry:\n    print(b.tuoi)\nexcept AttributeError as e:\n    print(&quot;AttributeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">Cường Bình\nAttributeError: 'P' object has no attribute 'tuoi'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gõ sai tên khi gán (<code>a.tne = ...</code>): Python không báo lỗi mà tạo thêm một thuộc tính mới.</li>\n</ul>\n"
 },
 {
  "id": 177,
  "title": "thuộc tính lớp: dữ liệu dùng chung cho mọi object",
  "code": [],
  "text": [
   "thuộc tính lớp",
   "class attribute",
   "biến lớp"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p>Thuộc tính lớp là biến gán thẳng trong thân class, ngoài mọi method. Chỉ có một bản, mọi object cùng đọc.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đọc được qua tên lớp (<code>Lop.dem</code>) hoặc qua object (<code>a.dem</code>, khi <code>a</code> không có <code>dem</code> riêng).</li>\n<li>Muốn sửa bản chung phải gán qua tên lớp: <code>Lop.dem += 1</code>.</li>\n<li><code>self.dem += 1</code> là <code>self.dem = self.dem + 1</code>: vế phải đọc bản của lớp, nhưng phép gán tạo <code>dem</code> riêng cho object. Bản chung không đổi.</li>\n</ul>\n<pre><code class=\"language-python\">class NV:\n    dem = 0\n    def __init__(self):\n        NV.dem += 1\nclass Sai:\n    dem = 0\n    def __init__(self):\n        self.dem += 1\nNV(); NV()\nx = Sai(); Sai()\nprint(NV.dem, Sai.dem, x.dem)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">2 0 1\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đếm số object bằng <code>self.dem += 1</code>: bộ đếm chung đứng yên ở <code>0</code>.</li>\n<li>Dùng list làm thuộc tính lớp (<code>ds = []</code>) rồi <code>self.ds.append(...)</code>: mọi object cùng sửa một list.</li>\n</ul>\n"
 },
 {
  "id": 178,
  "title": "method (phương thức): hàm đặt trong class",
  "code": [],
  "text": [
   "method",
   "phương thức"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p>Method là hàm viết bên trong class, gọi qua một object: <code>obj.ten_method(...)</code>. <code>L.append</code>, <code>s.upper</code> cũng là method của list, chuỗi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tham số đầu tiên luôn nhận object (<code>self</code>). <code>obj.m(x)</code> chạy như <code>Lop.m(obj, x)</code>.</li>\n<li>Trong method, gọi method khác của cùng lớp phải qua <code>self</code>: <code>self.m2()</code>. Viết <code>m2()</code> không có <code>self.</code> báo <code>NameError</code>.</li>\n<li>Viết <code>obj.m</code> không có <code>()</code> chỉ lấy method ra, chưa chạy.</li>\n<li>Hàm đứng riêng (<code>len(L)</code>) khác method (<code>L.append(x)</code>): method cần dấu chấm sau object.</li>\n</ul>\n<pre><code class=\"language-python\">class TG:\n    def __init__(self, a):\n        self.a = a\n    def dt(self):\n        return self.a ** 2\n    def mo_ta(self):\n        return &quot;S = &quot; + str(self.dt())\nt = TG(3)\nprint(t.mo_ta())\nprint(callable(t.dt), t.dt())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">S = 9\nTrue 9\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>append(L, 5)</code> thay vì <code>L.append(5)</code>: <code>NameError</code>.</li>\n<li>Quên <code>()</code>: <code>print(t.dt)</code> in ra <code>&lt;bound method ...&gt;</code> chứ không in số.</li>\n</ul>\n"
 },
 {
  "id": 179,
  "title": "<code>__str__</code>: chuỗi hiển thị khi <code>print(obj)</code>",
  "code": [
   "__str__",
   ".__str__"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>__str__</code> là method bạn viết để quy định object in ra trông thế nào. <code>print(obj)</code> và <code>str(obj)</code> tự gọi nó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tên bắt buộc <code>__str__(self)</code>, phải <code>return</code> một chuỗi.</li>\n<li><code>print(obj)</code> gọi <code>str(obj)</code>, mà <code>str(obj)</code> gọi <code>obj.__str__()</code>.</li>\n<li>Không viết <code>__str__</code> thì Python dùng <code>__repr__</code>. Không có cả hai thì in <code>&lt;__main__.Lop object at 0x...&gt;</code>.</li>\n<li>In cả list chứa object thì Python dùng <code>__repr__</code> của từng phần tử, không dùng <code>__str__</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class PS:\n    def __init__(self, t, m):\n        self.t, self.m = t, m\n    def __str__(self):\n        return f&quot;{self.t}/{self.m}&quot;\na = PS(1, 2)\nprint(a, str(a) + &quot;!&quot;)\nprint(str([a]).startswith(&quot;[&lt;__main__.PS object&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1/2 1/2!\nTrue\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>print(...)</code> trong <code>__str__</code> thay cho <code>return</code>: <code>print(a)</code> báo <code>TypeError: __str__ returned non-string (type NoneType)</code>.</li>\n<li><code>return self.t</code> (một số): cũng <code>TypeError</code>. Phải trả về chuỗi.</li>\n</ul>\n"
 },
 {
  "id": 180,
  "title": "<code>__repr__</code>: chuỗi hiển thị khi object nằm trong list",
  "code": [
   "__repr__",
   ".__repr__"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>__repr__</code> quy định chuỗi mà <code>repr(obj)</code> trả về. Python dùng nó khi hiển thị object nằm trong list, tuple, dict, hoặc khi gõ tên biến ở console.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>repr(x)</code> gọi <code>x.__repr__()</code>. Phải <code>return</code> chuỗi.</li>\n<li>Với chuỗi, <code>repr</code> giữ cả dấu nháy: <code>repr(&quot;hi&quot;)</code> là <code>'hi'</code>, còn <code>str(&quot;hi&quot;)</code> là <code>hi</code>.</li>\n<li><code>print([a, b])</code> hiển thị từng phần tử bằng <code>repr</code>. Muốn list in đẹp thì viết <code>__repr__</code>.</li>\n<li>Lớp chỉ có <code>__repr__</code> (không có <code>__str__</code>) thì <code>print(obj)</code> cũng dùng <code>__repr__</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class V:\n    def __init__(self, x):\n        self.x = x\n    def __repr__(self):\n        return f&quot;V({self.x})&quot;\nprint([V(1), V(2)])\nprint(V(3), repr(&quot;hi&quot;), str(&quot;hi&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[V(1), V(2)]\nV(3) 'hi' hi\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Chỉ viết <code>__str__</code> rồi <code>print(danh_sach)</code>: vẫn ra <code>[&lt;__main__.V object at 0x...&gt;]</code>.</li>\n</ul>\n"
 },
 {
  "id": 181,
  "title": "kế thừa: lớp con nhận mọi thứ của lớp cha",
  "code": [
   "__mro__",
   ".__mro__"
  ],
  "text": [
   "kế thừa",
   "inheritance",
   "lớp cha",
   "lớp con",
   "MRO"
  ],
  "muc": "5.2",
  "day": 8,
  "html": "<p>Kế thừa là tạo lớp mới (lớp con) từ một lớp có sẵn (lớp cha) bằng <code>class Con(Cha):</code>. Lớp con tự có mọi thuộc tính và method của cha, chỉ viết thêm phần riêng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Gọi <code>obj.m()</code>: Python tìm <code>m</code> ở lớp của object trước, không có thì lên lớp cha, rồi lớp ông, cuối cùng là <code>object</code>. Thứ tự này gọi là MRO, xem bằng <code>Lop.__mro__</code>.</li>\n<li>Thấy ở đâu thì dừng ở đó. Lớp con viết lại method thì bản của con thắng (ghi đè).</li>\n<li>Lớp con không viết <code>__init__</code> thì dùng <code>__init__</code> của cha.</li>\n<li><code>isinstance(obj, Cha)</code> là <code>True</code> với object của lớp con.</li>\n</ul>\n<pre><code class=\"language-python\">class Cha:\n    def chao(self):\n        return &quot;Cha chào&quot;\n    def ten(self):\n        return &quot;Cha&quot;\nclass Con(Cha):\n    def ten(self):\n        return &quot;Con&quot;\nc = Con()\nprint(c.chao(), c.ten())\nprint([k.__name__ for k in Con.__mro__])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">Cha chào Con\n['Con', 'Cha', 'object']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Lớp con viết <code>__init__</code> riêng mà quên <code>super().__init__(...)</code>: thuộc tính do cha gán không có, đọc tới thì <code>AttributeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 182,
  "title": "<code>super()</code>: gọi method của lớp cha",
  "code": [
   "super"
  ],
  "text": [],
  "muc": "5.2",
  "day": 8,
  "html": "<p><code>super()</code> cho method trong lớp con gọi bản method của lớp cha, với cùng object. Hay dùng nhất: <code>super().__init__(...)</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>super()</code> đi tới lớp cha của lớp đang chứa dòng code đó, không phải lớp cha của object.</li>\n<li>Không truyền <code>self</code>: <code>super()</code> đã gắn sẵn object. Cách cũ <code>Cha.__init__(self, ...)</code> thì phải tự truyền <code>self</code>.</li>\n<li>Truyền đúng các đối số mà method của cha cần.</li>\n<li>Dùng để mở rộng: lấy kết quả <code>super().mo_ta()</code> rồi nối thêm phần của con.</li>\n</ul>\n<pre><code class=\"language-python\">class Animal:\n    def __init__(self, name):\n        self.name = name\n    def mo_ta(self):\n        return &quot;Tên: &quot; + self.name\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)\n        self.breed = breed\n    def mo_ta(self):\n        return super().mo_ta() + &quot;, &quot; + self.breed\nprint(Dog(&quot;Lu&quot;, &quot;cỏ&quot;).mo_ta())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">Tên: Lu, cỏ\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>super().__init__(self, name)</code>: thừa <code>self</code>, báo <code>TypeError</code> hoặc các giá trị bị gán lệch chỗ.</li>\n<li>Trong method ghi đè gọi <code>self.mo_ta()</code> thay vì <code>super().mo_ta()</code>: hàm tự gọi mình mãi, lỗi <code>RecursionError</code>.</li>\n</ul>\n"
 },
 {
  "id": 183,
  "title": "ghi đè (override): lớp con viết lại method của cha",
  "code": [],
  "text": [
   "ghi đè",
   "override"
  ],
  "muc": "5.2",
  "day": 8,
  "html": "<p>Ghi đè là khi lớp con định nghĩa một method trùng tên với method của lớp cha. Gọi trên object của lớp con thì bản của con chạy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chỉ cần trùng tên. Python tìm từ lớp của object đi lên, gặp bản của con trước nên dừng.</li>\n<li>Bản của cha vẫn còn, gọi được bằng <code>super().ten_method()</code>.</li>\n<li>Dunder cũng ghi đè được: lớp con viết <code>__str__</code> thì <code>print</code> dùng bản của con.</li>\n</ul>\n<pre><code class=\"language-python\">class Hinh:\n    def dien_tich(self):\n        return 0\nclass Vuong(Hinh):\n    def __init__(self, a):\n        self.a = a\n    def dien_tich(self):\n        return self.a ** 2\nprint(Hinh().dien_tich(), Vuong(3).dien_tich())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">0 9\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gõ sai tên khi ghi đè (<code>dientich</code>): không ghi đè gì cả, gọi <code>dien_tich</code> vẫn chạy bản của cha.</li>\n<li>Nhầm ghi đè (cùng tên method ở lớp con) với nạp chồng toán tử (viết <code>__add__</code>, <code>__eq__</code>...).</li>\n</ul>\n"
 },
 {
  "id": 184,
  "title": "đa hình: cùng lời gọi, mỗi lớp làm một kiểu",
  "code": [],
  "text": [
   "đa hình",
   "polymorphism",
   "duck typing"
  ],
  "muc": "5.2",
  "day": 8,
  "html": "<p>Đa hình là khi cùng một lời gọi (ví dụ <code>h.ten()</code>) cho kết quả khác nhau tuỳ object thuộc lớp nào.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bản method nào chạy là do lớp của object quyết định, không do tên biến.</li>\n<li>Thường thấy trong vòng <code>for</code> qua một list chứa object của nhiều lớp con.</li>\n<li>Python không kiểm kiểu trước: object nào có method đúng tên là gọi được, kể cả khi không chung lớp cha (gọi là duck typing).</li>\n</ul>\n<pre><code class=\"language-python\">class Tron:\n    def ten(self):\n        return &quot;tròn&quot;\nclass Vuong:\n    def ten(self):\n        return &quot;vuông&quot;\nfor h in [Tron(), Vuong(), Tron()]:\n    print(h.ten(), end=&quot; &quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">tròn vuông tròn\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng tên biến vòng lặp (<code>h</code>, <code>sh</code>) quyết định method nào chạy.</li>\n<li>Trong list có object không có method đó: <code>AttributeError</code> ở đúng lượt lặp ấy.</li>\n</ul>\n"
 },
 {
  "id": 185,
  "title": "đóng gói (encapsulation): giấu dữ liệu trong object",
  "code": [],
  "text": [
   "đóng gói",
   "encapsulation"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p>Đóng gói là giấu dữ liệu bên trong object, cho bên ngoài đọc và sửa qua method hoặc property, để kiểm tra được dữ liệu.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>self.x</code></td>\n<td class=\"w\">công khai, ai cũng đọc, sửa được</td>\n</tr>\n<tr>\n<td class=\"w\"><code>self._x</code> (1 gạch dưới)</td>\n<td class=\"w\">quy ước &quot;đồ nội bộ&quot;, Python không cấm</td>\n</tr>\n<tr>\n<td class=\"w\"><code>self.__x</code> (2 gạch dưới)</td>\n<td class=\"w\">bị đổi tên thành <code>_Lop__x</code> (name mangling)</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Muốn kiểm tra trước khi gán thì dùng <code>@property</code> và <code>.setter</code>.</li>\n<li>Tên có hai gạch ở cả hai bên (<code>__init__</code>) là dunder, không bị đổi tên.</li>\n</ul>\n<pre><code class=\"language-python\">class TK:\n    def __init__(self):\n        self._a = 1\n        self.__b = 2\nt = TK()\nprint(t._a, t._TK__b)\ntry:\n    print(t.__b)\nexcept AttributeError:\n    print(&quot;AttributeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 2\nAttributeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>_x</code> một gạch thì bên ngoài không đọc được. Vẫn đọc bình thường, đó chỉ là quy ước.</li>\n</ul>\n"
 },
 {
  "id": 186,
  "title": "name mangling: <code>__x</code> bị đổi tên thành <code>_Lop__x</code>",
  "code": [
   "_Employee__salary"
  ],
  "text": [
   "name mangling"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p>Name mangling là việc Python tự đổi tên thuộc tính bắt đầu bằng hai gạch dưới. Trong class <code>Employee</code>, <code>self.__salary</code> được lưu dưới tên <code>_Employee__salary</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chỉ đổi tên ở code viết bên trong class. Code bên ngoài viết <code>a.__salary</code> thì giữ nguyên chữ đó, nên không tìm thấy: <code>AttributeError</code>.</li>\n<li>Gán <code>a.__salary = 99</code> từ bên ngoài tạo thêm một thuộc tính khác, không sửa dữ liệu thật.</li>\n<li>Không phải bảo mật: biết tên thật vẫn đọc được <code>a._Employee__salary</code>. Mục đích chính là để lớp con không vô tình trùng tên với cha.</li>\n</ul>\n<pre><code class=\"language-python\">class Employee:\n    def __init__(self, s):\n        self.__salary = s\na = Employee(1000)\na.__salary = 99\nprint(a.__dict__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{'_Employee__salary': 1000, '__salary': 99}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>a.__salary = 99</code> ở ngoài class đã đổi lương. Lương thật vẫn là <code>1000</code>.</li>\n</ul>\n"
 },
 {
  "id": 187,
  "title": "<code>@property</code>: đọc method như một thuộc tính",
  "code": [
   "property"
  ],
  "text": [
   "getter"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>@property</code> đặt trên một method biến nó thành getter: viết <code>obj.ten</code> (không ngoặc) là chạy method đó và lấy giá trị trả về.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>property</code> và <code>.setter</code> là tên có sẵn, phải viết đúng. Tên method (ví dụ <code>dien_tich</code>) do bạn đặt.</li>\n<li>Đọc <code>obj.ten</code> thì chạy getter. Gán <code>obj.ten = v</code> thì chạy setter; chưa viết setter thì <code>AttributeError</code>.</li>\n<li>Dữ liệu thật phải lưu dưới tên khác (<code>self.__x</code> hoặc <code>self._x</code>). Getter mà đọc <code>self.ten</code> thì tự gọi mình mãi.</li>\n</ul>\n<pre><code class=\"language-python\">class HCN:\n    def __init__(self, a, b):\n        self.a, self.b = a, b\n    @property\n    def dien_tich(self):\n        return self.a * self.b\nh = HCN(2, 3)\nprint(h.dien_tich)\ntry:\n    h.dien_tich = 10\nexcept AttributeError:\n    print(&quot;AttributeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">6\nAttributeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi có ngoặc <code>h.dien_tich()</code>: <code>h.dien_tich</code> đã là số <code>6</code>, gọi <code>6()</code> báo <code>TypeError: 'int' object is not callable</code>.</li>\n</ul>\n"
 },
 {
  "id": 188,
  "title": "<code>.setter</code>: hàm chạy khi gán vào property",
  "code": [
   ".setter"
  ],
  "text": [
   "setter"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>@ten.setter</code> đánh dấu method chạy khi bạn gán <code>obj.ten = giá_trị</code>. Đây là chỗ để kiểm tra dữ liệu trước khi lưu.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phải có <code>@property</code> cho <code>ten</code> trước, rồi mới viết <code>@ten.setter</code>.</li>\n<li>Ba chỗ phải cùng tên: hàm getter, chữ <code>ten</code> trong <code>@ten.setter</code>, và tên hàm setter.</li>\n<li>Setter nhận một tham số (ngoài <code>self</code>): giá trị ở vế phải dấu <code>=</code>.</li>\n<li>Setter chỉ chạy khi gán qua tên property. Gán thẳng <code>self.__x = ...</code> thì không qua setter.</li>\n</ul>\n<pre><code class=\"language-python\">class NV:\n    def __init__(self, luong):\n        self.luong = luong       # đi qua setter\n    @property\n    def luong(self):\n        return self.__luong\n    @luong.setter\n    def luong(self, v):\n        if v &lt; 0:\n            raise ValueError(&quot;lương âm&quot;)\n        self.__luong = v\na = NV(100)\na.luong = 200\nprint(a.luong)\ntry:\n    NV(-5)\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">200\nValueError: lương âm\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Trong setter viết <code>self.luong = v</code>: setter tự gọi lại chính nó mãi, lỗi <code>RecursionError</code>.</li>\n</ul>\n"
 },
 {
  "id": 189,
  "title": "<code>__dict__</code>: dict chứa thuộc tính riêng của object",
  "code": [
   "__dict__",
   ".__dict__"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>obj.__dict__</code> là một dict: key là tên thuộc tính, value là giá trị. Nó chỉ gồm các thuộc tính gắn trên chính object đó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không gồm thuộc tính lớp và method (những thứ đó nằm ở <code>Lop.__dict__</code>).</li>\n<li>Cho thấy tên thật sau name mangling (<code>_Lop__x</code>).</li>\n<li>Dùng khi tracing để xem sau <code>__init__</code> object đang giữ những gì.</li>\n</ul>\n<pre><code class=\"language-python\">class SV:\n    truong = &quot;SGU&quot;\n    def __init__(self, ten):\n        self.ten = ten\na = SV(&quot;An&quot;)\na.tuoi = 20\nprint(a.__dict__)\nprint(&quot;truong&quot; in a.__dict__, a.truong)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{'ten': 'An', 'tuoi': 20}\nFalse SGU\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng thuộc tính lớp nằm trong <code>a.__dict__</code>. Đọc <code>a.truong</code> được là nhờ Python tìm tiếp lên lớp.</li>\n</ul>\n"
 },
 {
  "id": 190,
  "title": "nạp chồng toán tử: dạy toán tử làm việc với class của mình",
  "code": [],
  "text": [
   "nạp chồng toán tử",
   "operator overloading",
   "dunder",
   "magic method",
   "phương thức đặc biệt"
  ],
  "muc": "5.3",
  "day": 9,
  "html": "<p>Nạp chồng toán tử là viết các method có tên đặc biệt (dunder: hai gạch dưới mỗi bên) để <code>+</code>, <code>==</code>, <code>&lt;</code>, <code>len()</code>, <code>print()</code>... dùng được với object của mình.</p>\n<table>\n<thead>\n<tr>\n<th>Bạn viết</th>\n<th>Python gọi</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>a + b</code>, <code>a - b</code>, <code>a * b</code>, <code>a / b</code></td>\n<td class=\"w\"><code>a.__add__(b)</code>, <code>__sub__</code>, <code>__mul__</code>, <code>__truediv__</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>a == b</code>, <code>a &lt; b</code>, <code>a &gt; b</code>, <code>a &lt;= b</code></td>\n<td class=\"w\"><code>a.__eq__(b)</code>, <code>__lt__</code>, <code>__gt__</code>, <code>__le__</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>len(a)</code>, <code>print(a)</code>, <code>for x in a</code></td>\n<td class=\"w\"><code>__len__</code>, <code>__str__</code>, <code>__iter__</code></td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Vế trái là <code>self</code>, vế phải là tham số thứ hai (quen đặt tên <code>other</code>).</li>\n<li>Phép toán nên <code>return</code> object mới, không sửa <code>self</code>.</li>\n<li>Thiếu method tương ứng: <code>TypeError: unsupported operand type(s)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class Tien:\n    def __init__(self, v):\n        self.v = v\n    def __add__(self, other):\n        return Tien(self.v + other.v)\nc = Tien(3) + Tien(4)\nprint(c.v)\ntry:\n    Tien(1) - Tien(2)\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">7\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tên method sai một chữ (<code>__div__</code>, <code>_add_</code>): Python không nhận ra, toán tử báo <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 191,
  "title": "<code>__add__</code>: định nghĩa phép <code>+</code>",
  "code": [
   "__add__",
   ".__add__"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>__add__(self, other)</code> là method Python gọi khi gặp <code>a + b</code> với <code>a</code> là object lớp của bạn: <code>a + b</code> chạy <code>a.__add__(b)</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>self</code> là vế trái, <code>other</code> là vế phải. <code>b + a</code> gọi <code>b.__add__(a)</code>.</li>\n<li>Nên <code>return</code> một object mới (<code>return PS(...)</code>), không sửa <code>self</code>.</li>\n<li>Quên <code>return</code> thì <code>a + b</code> ra <code>None</code>.</li>\n<li><code>other</code> là tên tự đặt. Nếu vế phải là số (<code>a + 1</code>) mà code đọc <code>other.m</code> thì <code>AttributeError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class PS:\n    def __init__(self, t, m):\n        self.t, self.m = t, m\n    def __add__(self, other):\n        t = self.t * other.m + other.t * self.m\n        return PS(t, self.m * other.m)\nc = PS(1, 2) + PS(1, 3)\nprint(c.t, c.m)\ntry:\n    PS(1, 2) + 1\nexcept AttributeError as e:\n    print(&quot;AttributeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">5 6\nAttributeError: 'int' object has no attribute 'm'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Sửa <code>self.t</code> rồi <code>return self</code>: phép <code>a + b</code> làm hỏng luôn <code>a</code>.</li>\n</ul>\n"
 },
 {
  "id": 192,
  "title": "<code>__sub__</code>: định nghĩa phép <code>-</code>",
  "code": [
   "__sub__",
   ".__sub__"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>__sub__(self, other)</code> chạy khi gặp <code>a - b</code>: Python gọi <code>a.__sub__(b)</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Thứ tự quan trọng: <code>a - b</code> gọi <code>a.__sub__(b)</code>, còn <code>b - a</code> gọi <code>b.__sub__(a)</code>, kết quả khác nhau.</li>\n<li>Trả về object mới, không sửa <code>self</code>.</li>\n<li>Không viết <code>__sub__</code> thì <code>a - b</code> báo <code>TypeError: unsupported operand type(s) for -</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class Vec:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __sub__(self, other):\n        return Vec(self.x - other.x, self.y - other.y)\n    def __str__(self):\n        return f&quot;({self.x}, {self.y})&quot;\na, b = Vec(5, 1), Vec(2, 3)\nprint(a - b, b - a)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">(3, -2) (-3, 2)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>other.x - self.x</code>: đảo dấu toàn bộ kết quả.</li>\n</ul>\n"
 },
 {
  "id": 193,
  "title": "<code>__mul__</code>: định nghĩa phép <code>*</code>",
  "code": [
   "__mul__",
   ".__mul__"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>__mul__(self, other)</code> chạy khi gặp <code>a * b</code>: Python gọi <code>a.__mul__(b)</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>other</code> có thể là object cùng lớp hoặc một số, tuỳ code bạn viết bên trong.</li>\n<li><code>a * 2</code> gọi <code>a.__mul__(2)</code>. Còn <code>2 * a</code> thì vế trái là số <code>2</code>; int không biết nhân với lớp của bạn, Python thử tiếp <code>a.__rmul__(2)</code>, không có thì <code>TypeError</code>.</li>\n<li>Trả về object mới.</li>\n</ul>\n<pre><code class=\"language-python\">class Vec:\n    def __init__(self, x):\n        self.x = x\n    def __mul__(self, k):\n        return Vec(self.x * k)\nprint((Vec(3) * 2).x)\ntry:\n    2 * Vec(3)\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">6\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhân số phức: (a+bi)(c+di) = (ac - bd) + (ad + bc)i. Hay quên dấu trừ ở phần thực.</li>\n</ul>\n"
 },
 {
  "id": 194,
  "title": "<code>__truediv__</code>: định nghĩa phép <code>/</code>",
  "code": [
   "__truediv__",
   ".__truediv__",
   "__floordiv__"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>__truediv__(self, other)</code> chạy khi gặp <code>a / b</code>. Phép <code>//</code> thì gọi <code>__floordiv__</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tên đúng là <code>__truediv__</code>. Tên <code>__div__</code> là của Python 2, Python 3 không dùng tới.</li>\n<li><code>a / b</code> gọi <code>a.__truediv__(b)</code>. <code>a // b</code> gọi <code>a.__floordiv__(b)</code>.</li>\n<li>Phân số: (a/b) / (c/d) = (a·d) / (b·c), tức nhân với nghịch đảo.</li>\n</ul>\n<pre><code class=\"language-python\">class PS:\n    def __init__(self, t, m):\n        self.t, self.m = t, m\n    def __truediv__(self, o):\n        return PS(self.t * o.m, self.m * o.t)\n    def __div__(self, o):\n        return &quot;không bao giờ chạy&quot;\nc = PS(1, 2) / PS(1, 3)\nprint(c.t, c.m)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">3 2\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Chia cho phân số có tử bằng 0 sẽ tạo mẫu <code>0</code>. Nên <code>raise ValueError</code> trong <code>__init__</code> khi mẫu bằng 0.</li>\n</ul>\n"
 },
 {
  "id": 195,
  "title": "<code>__eq__</code>: định nghĩa phép <code>==</code>",
  "code": [
   "__eq__",
   ".__eq__",
   "__ne__"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>__eq__(self, other)</code> chạy khi gặp <code>a == b</code>. Nó quyết định hai object &quot;bằng nhau&quot; theo nghĩa nào.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phải <code>return True</code> hoặc <code>False</code>.</li>\n<li>Lớp không viết <code>__eq__</code> thì <code>==</code> giống <code>is</code>: chỉ <code>True</code> khi là cùng một object.</li>\n<li><code>a != b</code> khi không có <code>__ne__</code>: Python gọi <code>__eq__</code> rồi đảo kết quả.</li>\n</ul>\n<pre><code class=\"language-python\">class Diem:\n    def __init__(self, x):\n        self.x = x\nclass Diem2(Diem):\n    def __eq__(self, other):\n        return self.x == other.x\nprint(Diem(1) == Diem(1))\nprint(Diem2(1) == Diem2(1), Diem2(1) != Diem2(2))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">False\nTrue True\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng hai object cùng dữ liệu thì <code>==</code> là <code>True</code> sẵn. Phải viết <code>__eq__</code>.</li>\n<li>Viết <code>__eq__</code> mà quên <code>return</code>: <code>a == b</code> ra <code>None</code>.</li>\n</ul>\n"
 },
 {
  "id": 196,
  "title": "<code>__lt__</code>, <code>__gt__</code>: định nghĩa phép <code>&lt;</code> và <code>&gt;</code>",
  "code": [
   "__lt__",
   ".__lt__",
   "__gt__",
   ".__gt__"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>a &lt; b</code> gọi <code>a.__lt__(b)</code> (lt: less than, nhỏ hơn). <code>a &gt; b</code> gọi <code>a.__gt__(b)</code> (gt: greater than, lớn hơn).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phải <code>return True</code> hoặc <code>False</code>.</li>\n<li>Thiếu <code>__gt__</code>: Python đảo vế, <code>a &gt; b</code> thành <code>b.__lt__(a)</code>. Thiếu <code>__lt__</code> thì ngược lại.</li>\n<li>Có <code>__lt__</code> thì <code>sorted()</code>, <code>min()</code>, <code>max()</code> dùng được với list các object.</li>\n<li><code>&lt;=</code> và <code>&gt;=</code> không tự suy ra từ <code>&lt;</code> và <code>==</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class SP:\n    def __init__(self, gia):\n        self.gia = gia\n    def __lt__(self, other):\n        return self.gia &lt; other.gia\na, b = SP(5), SP(9)\nprint(a &lt; b, b &gt; a, a &gt; b)\nprint(min([b, a]).gia)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True True False\n5\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>&lt;=</code> khi lớp chỉ có <code>__lt__</code> và <code>__eq__</code>: <code>TypeError</code>. Cần viết thêm <code>__le__</code>.</li>\n</ul>\n"
 },
 {
  "id": 197,
  "title": "<code>__le__</code>, <code>__ge__</code>: định nghĩa phép <code>&lt;=</code> và <code>&gt;=</code>",
  "code": [
   "__le__",
   ".__le__",
   "__ge__",
   ".__ge__"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>a &lt;= b</code> gọi <code>a.__le__(b)</code> (le: less or equal, nhỏ hơn hoặc bằng). <code>a &gt;= b</code> gọi <code>a.__ge__(b)</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Python không ghép <code>__lt__</code> với <code>__eq__</code> để ra <code>&lt;=</code>. Phải tự viết.</li>\n<li>Thiếu <code>__le__</code>, Python thử đảo vế: <code>a &lt;= b</code> thành <code>b.__ge__(a)</code>. Thiếu cả hai thì <code>TypeError</code>.</li>\n<li>Tương tự, <code>a &gt;= b</code> thiếu <code>__ge__</code> thì thành <code>b.__le__(a)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class SP:\n    def __init__(self, g):\n        self.g = g\n    def __lt__(self, o):\n        return self.g &lt; o.g\ntry:\n    SP(1) &lt;= SP(2)\nexcept TypeError:\n    print(&quot;TypeError&quot;)\nclass SP2(SP):\n    def __le__(self, o):\n        return self.g &lt;= o.g\nprint(SP2(1) &lt;= SP2(2), SP2(3) &gt;= SP2(2))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">TypeError\nTrue True\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nghĩ có <code>&lt;</code> và <code>==</code> là đủ cho <code>&lt;=</code>.</li>\n</ul>\n"
 },
 {
  "id": 198,
  "title": "<code>__len__</code>: cho <code>len(obj)</code> chạy được",
  "code": [
   "__len__",
   ".__len__"
  ],
  "text": [],
  "muc": "5.3",
  "day": 9,
  "html": "<p><code>len(obj)</code> gọi <code>obj.__len__()</code>. Bạn viết method này để object của mình có &quot;độ dài&quot;.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phải <code>return</code> một số nguyên không âm. Trả số thực hay số âm thì lỗi.</li>\n<li>Không có <code>__len__</code> thì <code>len(obj)</code> báo <code>TypeError: object of type 'X' has no len()</code>.</li>\n<li>Object có <code>__len__</code> trả <code>0</code> được coi là falsy trong <code>if</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class Gio:\n    def __init__(self):\n        self.hang = []\n    def __len__(self):\n        return len(self.hang)\ng = Gio()\nprint(len(g), bool(g))\ng.hang += [&quot;táo&quot;, &quot;lê&quot;]\nprint(len(g), bool(g))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">0 False\n2 True\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>g.len()</code>: không có method tên <code>len</code>, báo <code>AttributeError</code>. Cách gọi đúng là <code>len(g)</code>.</li>\n</ul>\n"
 },
 {
  "id": 199,
  "title": "<code>__iter__</code>: cho object duyệt được bằng <code>for</code>",
  "code": [
   "__iter__",
   ".__iter__"
  ],
  "text": [],
  "muc": "3.3",
  "day": 7,
  "html": "<p><code>for x in obj</code> và <code>iter(obj)</code> gọi <code>obj.__iter__()</code>. Method này phải trả về một iterator (object có <code>__next__</code>).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trong lớp iterator tự viết, <code>__iter__</code> thường chỉ <code>return self</code> (&quot;chính tôi là iterator&quot;).</li>\n<li>Cũng có thể <code>return iter(self.ds)</code> để mượn iterator của list, hoặc viết thân hàm bằng <code>yield</code>.</li>\n<li><code>for</code> chạy thế này: gọi <code>__iter__</code> một lần, rồi gọi <code>__next__</code> liên tục tới khi gặp <code>StopIteration</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class Lop:\n    def __init__(self):\n        self.ds = [&quot;An&quot;, &quot;Bình&quot;]\n    def __iter__(self):\n        return iter(self.ds)\nfor ten in Lop():\n    print(ten)\nprint(list(Lop()))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">An\nBình\n['An', 'Bình']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li><code>__iter__</code> trả về <code>self</code> mà lớp không có <code>__next__</code>: <code>TypeError: iter() returned non-iterator</code>.</li>\n<li><code>return self</code> thì object chỉ duyệt được một lần, lần hai ra rỗng.</li>\n</ul>\n"
 },
 {
  "id": 200,
  "title": "<code>__next__</code>: trả phần tử kế tiếp của iterator",
  "code": [
   "__next__",
   ".__next__"
  ],
  "text": [],
  "muc": "3.3",
  "day": 7,
  "html": "<p><code>next(it)</code> gọi <code>it.__next__()</code>. Mỗi lần gọi trả một phần tử. Hết phần tử thì phải <code>raise StopIteration</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Lưu vị trí hiện tại trong thuộc tính (ví dụ <code>self.i</code>), mỗi lần gọi tăng lên.</li>\n<li>Hết dữ liệu: <code>raise StopIteration</code>. <code>for</code> và <code>list()</code> bắt lỗi này để dừng.</li>\n<li>Lớp có cả <code>__iter__</code> (trả <code>self</code>) và <code>__next__</code> là một iterator.</li>\n</ul>\n<pre><code class=\"language-python\">class Dem:\n    def __init__(self, n):\n        self.i, self.n = 0, n\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.i &gt;= self.n:\n            raise StopIteration\n        self.i += 1\n        return self.i\nd = Dem(3)\nprint(next(d), list(d), list(d))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 [2, 3] []\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>raise StopIteration</code> (hoặc viết <code>return None</code>): <code>for</code> chạy mãi.</li>\n<li><code>list(d)</code> lần hai ra <code>[]</code>: <code>self.i</code> đã chạm <code>self.n</code>, muốn duyệt lại phải tạo object mới.</li>\n</ul>\n"
 },
 {
  "id": 201,
  "title": "<code>@abstractmethod</code>: method lớp con bắt buộc phải viết",
  "code": [
   "abstractmethod"
  ],
  "text": [
   "lớp trừu tượng",
   "abstract class"
  ],
  "muc": "5.2",
  "day": 8,
  "html": "<p><code>@abstractmethod</code> (lấy từ module <code>abc</code>) đánh dấu một method chỉ khai báo tên, lớp con bắt buộc phải viết lại. Lớp chứa nó (kế thừa <code>ABC</code>) là lớp trừu tượng: không tạo object trực tiếp được.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Cần <code>from abc import ABC, abstractmethod</code> và lớp cha viết <code>class Hinh(ABC):</code>.</li>\n<li>Tạo object của lớp còn method trừu tượng chưa viết: <code>TypeError</code>.</li>\n<li>Lớp con ghi đè đủ mọi method trừu tượng thì tạo object bình thường.</li>\n</ul>\n<pre><code class=\"language-python\">from abc import ABC, abstractmethod\nclass Hinh(ABC):\n    @abstractmethod\n    def dien_tich(self):\n        pass\nclass Vuong(Hinh):\n    def dien_tich(self):\n        return 4\nprint(Vuong().dien_tich())\ntry:\n    Hinh()\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">4\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên kế thừa <code>ABC</code>: <code>@abstractmethod</code> không có tác dụng, <code>Hinh()</code> vẫn tạo được.</li>\n</ul>\n"
 },
 {
  "id": 202,
  "title": "<code>@classmethod</code>: method nhận lớp thay vì object",
  "code": [
   "classmethod",
   "cls"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>@classmethod</code> đặt trên một method làm tham số đầu nhận chính lớp (quen đặt tên <code>cls</code>) thay vì object. Hay dùng để viết thêm cách tạo object, ví dụ tạo từ một dòng CSV.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Gọi qua lớp <code>Lop.m(...)</code> hoặc qua object. Python tự đưa lớp vào <code>cls</code>.</li>\n<li><code>cls(...)</code> trong method giống <code>Lop(...)</code>: tạo object mới.</li>\n<li><code>cls</code> chỉ là tên quen dùng, giống <code>self</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class Tram:\n    def __init__(self, ma, pm):\n        self.ma, self.pm = ma, pm\n    @classmethod\n    def tu_chuoi(cls, dong):\n        ma, pm = dong.split(&quot;,&quot;)\n        return cls(ma, float(pm))\nt = Tram.tu_chuoi(&quot;A01,32.5&quot;)\nprint(t.ma, t.pm)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">A01 32.5\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>cls</code> trong ngoặc: gọi báo <code>TypeError</code>, giống quên <code>self</code>.</li>\n</ul>\n"
 },
 {
  "id": 203,
  "title": "<code>@staticmethod</code>: hàm thường đặt trong class",
  "code": [
   "staticmethod"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>@staticmethod</code> biến method thành hàm bình thường nằm trong class: không nhận <code>self</code>, không nhận <code>cls</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Gọi qua lớp (<code>Lop.f(x)</code>) hoặc qua object (<code>obj.f(x)</code>). Python không tự truyền gì thêm.</li>\n<li>Dùng cho hàm tiện ích liên quan tới lớp nhưng không cần dữ liệu của object.</li>\n</ul>\n<pre><code class=\"language-python\">class PM:\n    @staticmethod\n    def hop_le(v):\n        return 0 &lt;= v &lt;= 500\nprint(PM.hop_le(30), PM().hop_le(-1))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True False\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>def hop_le(self, v)</code> dưới <code>@staticmethod</code>: <code>self</code> thành tham số thường, gọi <code>PM.hop_le(30)</code> thiếu đối số nên <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 204,
  "title": "<code>hasattr()</code>: object có thuộc tính này không",
  "code": [
   "hasattr"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>hasattr(obj, &quot;ten&quot;)</code> trả <code>True</code> nếu đọc <code>obj.ten</code> được, <code>False</code> nếu không.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tên thuộc tính truyền dạng chuỗi, có dấu nháy.</li>\n<li>Tìm như khi đọc <code>obj.ten</code>: trong object, rồi lớp, rồi lớp cha. Method cũng tính.</li>\n</ul>\n<pre><code class=\"language-python\">class A:\n    loai = &quot;x&quot;\n    def __init__(self):\n        self.v = 1\na = A()\nprint(hasattr(a, &quot;v&quot;), hasattr(a, &quot;loai&quot;))\nprint(hasattr(a, &quot;w&quot;), hasattr([], &quot;append&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True True\nFalse True\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>hasattr(a, v)</code> không có nháy: Python đi tìm biến tên <code>v</code>, thường báo <code>NameError</code>.</li>\n</ul>\n"
 },
 {
  "id": 205,
  "title": "<code>issubclass()</code>: lớp này có phải lớp con của lớp kia",
  "code": [
   "issubclass"
  ],
  "text": [],
  "muc": "5.2",
  "day": 8,
  "html": "<p><code>issubclass(Con, Cha)</code> trả <code>True</code> nếu <code>Con</code> là <code>Cha</code> hoặc kế thừa <code>Cha</code> (trực tiếp hay qua nhiều tầng).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Cả hai đối số đều là lớp, không phải object. Với object thì dùng <code>isinstance</code>.</li>\n<li>Một lớp được tính là lớp con của chính nó.</li>\n<li>Mọi lớp đều là lớp con của <code>object</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class Shape: pass\nclass Rect(Shape): pass\nclass Square(Rect): pass\nprint(issubclass(Square, Shape), issubclass(Shape, Rect))\nprint(issubclass(Rect, Rect), issubclass(Rect, object))\ntry:\n    issubclass(Square(), Shape)\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True False\nTrue True\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Truyền object vào chỗ lớp (<code>issubclass(Square(), Shape)</code>): <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 206,
  "title": "<code>try</code>: chạy thử một đoạn code có thể lỗi",
  "code": [
   "try"
  ],
  "text": [
   "bắt lỗi",
   "xử lý ngoại lệ"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>try:</code> mở một khối code &quot;chạy thử&quot;. Nếu trong khối có lỗi, Python bỏ phần còn lại của khối và nhảy sang <code>except</code> phù hợp, thay vì dừng chương trình.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chạy <code>try</code> từ trên xuống. Gặp lỗi ở dòng nào thì các dòng sau trong <code>try</code> bị bỏ qua.</li>\n<li>Python xét các <code>except</code> từ trên xuống, chạy khối đầu tiên khớp loại lỗi. Không khớp khối nào thì lỗi vẫn làm dừng chương trình.</li>\n<li><code>else:</code> (nếu có) chạy khi <code>try</code> không lỗi. <code>finally:</code> luôn chạy.</li>\n<li><code>try</code> phải đi kèm ít nhất một <code>except</code> hoặc <code>finally</code>.</li>\n</ul>\n<pre><code class=\"language-python\">for s in [&quot;4&quot;, &quot;x&quot;, &quot;0&quot;]:\n    try:\n        n = int(s)\n        print(10 / n)\n    except ValueError:\n        print(&quot;không phải số&quot;)\n    except ZeroDivisionError:\n        print(&quot;chia cho 0&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">2.5\nkhông phải số\nchia cho 0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng các dòng sau dòng lỗi trong <code>try</code> vẫn chạy. Với <code>&quot;x&quot;</code>, dòng <code>print(10 / n)</code> bị bỏ.</li>\n<li>Bọc quá nhiều code trong một <code>try</code>: khó biết dòng nào gây lỗi.</li>\n</ul>\n"
 },
 {
  "id": 207,
  "title": "<code>except</code>: khối xử lý khi bắt được lỗi",
  "code": [
   "except"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>except LoaiLoi:</code> chạy khi khối <code>try</code> phía trên gặp lỗi thuộc loại đó (hoặc lớp con của nó).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>except ValueError:</code> chỉ bắt <code>ValueError</code> (và lớp con). Lỗi loại khác đi tiếp ra ngoài.</li>\n<li>Bắt nhiều loại một lúc: <code>except (ValueError, TypeError):</code>.</li>\n<li><code>except Exception:</code> bắt gần như mọi lỗi. <code>except:</code> để trống bắt tất cả, không nên dùng.</li>\n<li>Xét từ trên xuống, chỉ chạy một khối. Đặt lỗi cụ thể trước, <code>Exception</code> sau cùng.</li>\n</ul>\n<pre><code class=\"language-python\">def thu(x):\n    try:\n        return [1, 2][x]\n    except (IndexError, TypeError) as e:\n        return type(e).__name__\nprint(thu(1), thu(5), thu(&quot;a&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">2 IndexError TypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đặt <code>except Exception:</code> lên đầu: các <code>except</code> cụ thể bên dưới không bao giờ chạy.</li>\n</ul>\n"
 },
 {
  "id": 208,
  "title": "<code>as e</code>: đặt tên cho lỗi vừa bắt",
  "code": [
   "as e",
   "as ex",
   "as err"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p>Trong <code>except ValueError as e:</code>, <code>e</code> là object lỗi vừa bắt được. <code>as</code> gắn tên cho nó để bạn in ra hoặc xem.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>e</code> là tên tự đặt (<code>ex</code>, <code>err</code> cũng được). <code>except</code> và <code>as</code> là từ khoá.</li>\n<li><code>print(e)</code> in thông điệp lỗi (chuỗi viết trong <code>ValueError(&quot;...&quot;)</code>). <code>type(e).__name__</code> cho tên loại lỗi.</li>\n<li>Khối <code>except</code> chạy xong thì Python xoá tên <code>e</code>.</li>\n</ul>\n<pre><code class=\"language-python\">try:\n    int(&quot;abc&quot;)\nexcept ValueError as e:\n    print(type(e).__name__)\n    print(e)\ntry:\n    print(e)\nexcept NameError:\n    print(&quot;NameError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">ValueError\ninvalid literal for int() with base 10: 'abc'\nNameError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>e</code> sau khối <code>except</code>: <code>NameError</code>. Cần giữ lại thì gán sang tên khác trong khối, ví dụ <code>loi = e</code>.</li>\n</ul>\n"
 },
 {
  "id": 209,
  "title": "<code>raise</code>: chủ động báo lỗi",
  "code": [
   "raise"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>raise LoaiLoi(&quot;thông điệp&quot;)</code> dừng hàm ngay tại đó và ném lỗi ra ngoài. Dùng khi đầu vào sai (mẫu số bằng 0, lương âm).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Các dòng sau <code>raise</code> không chạy. Nếu đang trong <code>__init__</code> thì object không được tạo.</li>\n<li>Lỗi đi ngược ra nơi gọi, tới khi gặp <code>try/except</code> phù hợp. Không có thì chương trình dừng.</li>\n<li>Chuỗi trong ngoặc là thứ <code>print(e)</code> in ra.</li>\n<li><code>raise</code> để trống trong khối <code>except</code> ném lại đúng lỗi vừa bắt.</li>\n</ul>\n<pre><code class=\"language-python\">def chia(a, b):\n    if b == 0:\n        raise ValueError(&quot;b phải khác 0&quot;)\n    print(&quot;dòng này không chạy khi b = 0&quot;)\n    return a / b\ntry:\n    chia(1, 0)\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">ValueError: b phải khác 0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>return ValueError(&quot;...&quot;)</code>: chỉ trả về một object lỗi như giá trị thường, không báo lỗi gì.</li>\n</ul>\n"
 },
 {
  "id": 210,
  "title": "<code>finally</code>: khối luôn chạy, lỗi hay không",
  "code": [
   "finally"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>finally:</code> đặt cuối cụm <code>try/except</code>. Khối này chạy trong mọi trường hợp: không lỗi, có lỗi đã bắt, có lỗi chưa bắt, kể cả khi <code>try</code> đã <code>return</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Thứ tự: <code>try</code>, rồi <code>except</code> (nếu có lỗi khớp) hoặc <code>else</code> (nếu không lỗi), cuối cùng <code>finally</code>.</li>\n<li>Lỗi chưa bắt: <code>finally</code> chạy xong rồi lỗi mới đi tiếp ra ngoài.</li>\n<li>Dùng để dọn dẹp: đóng file, in &quot;xong&quot;.</li>\n</ul>\n<pre><code class=\"language-python\">def f(x):\n    try:\n        return 10 // x\n    except ZeroDivisionError:\n        return &quot;lỗi&quot;\n    finally:\n        print(&quot;finally&quot;, x)\nprint(f(2))\nprint(f(0))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">finally 2\n5\nfinally 0\nlỗi\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng có <code>return</code> trong <code>try</code> thì <code>finally</code> bị bỏ qua. Nó vẫn chạy trước khi hàm trả về, nên <code>finally 2</code> in trước <code>5</code>.</li>\n</ul>\n"
 },
 {
  "id": 211,
  "title": "<code>Exception</code>: lớp cha của hầu hết các lỗi",
  "code": [
   "Exception"
  ],
  "text": [
   "exception"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p>Exception (ngoại lệ) là lỗi xảy ra lúc chương trình đang chạy. Mỗi loại lỗi là một class, và <code>Exception</code> là lớp cha chung của <code>ValueError</code>, <code>TypeError</code>, <code>KeyError</code>...</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>except Exception as e:</code> bắt mọi lỗi thông thường, vì lỗi nào cũng là lớp con của nó.</li>\n<li>Bắt lớp cha thì bắt luôn lớp con: <code>except LookupError</code> bắt cả <code>KeyError</code> lẫn <code>IndexError</code>.</li>\n<li>Tự tạo lỗi riêng: <code>class LoiDuLieu(Exception): pass</code>, rồi <code>raise LoiDuLieu(&quot;...&quot;)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">class LoiDuLieu(Exception):\n    pass\nfor loi in [KeyError(&quot;k&quot;), LoiDuLieu(&quot;sai&quot;)]:\n    try:\n        raise loi\n    except Exception as e:\n        print(type(e).__name__, isinstance(e, Exception))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">KeyError True\nLoiDuLieu True\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Chỗ nào cũng <code>except Exception</code>: che luôn lỗi do chính code mình viết sai, rất khó tìm.</li>\n</ul>\n"
 },
 {
  "id": 212,
  "title": "<code>TypeError</code>: sai kiểu dữ liệu cho thao tác",
  "code": [
   "TypeError"
  ],
  "text": [],
  "muc": "4.3",
  "day": 3,
  "html": "<p><code>TypeError</code> xảy ra khi một thao tác nhận giá trị sai kiểu: cộng chuỗi với số, gọi thứ không phải hàm, truyền sai số đối số...</p>\n<table>\n<thead>\n<tr>\n<th>Thấy thông điệp</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>unsupported operand type(s)</code></td>\n<td class=\"w\">toán tử không dùng được cho hai kiểu này</td>\n</tr>\n<tr>\n<td class=\"w\"><code>can only concatenate str (not &quot;int&quot;) to str</code></td>\n<td>nối chuỗi với số</td>\n</tr>\n<tr>\n<td class=\"w\"><code>'int' object is not callable</code></td>\n<td class=\"w\">gọi <code>()</code> lên thứ không phải hàm</td>\n</tr>\n<tr>\n<td class=\"w\"><code>takes 1 positional argument but 2 were given</code></td>\n<td class=\"w\">sai số đối số (hay do quên <code>self</code>)</td>\n</tr>\n<tr>\n<td class=\"w\"><code>does not support item assignment</code></td>\n<td class=\"w\">gán vào ô của chuỗi, tuple</td>\n</tr>\n<tr>\n<td class=\"w\"><code>unhashable type: 'list'</code></td>\n<td class=\"w\">dùng list làm key dict, phần tử set</td>\n</tr>\n</tbody>\n</table>\n<pre><code class=\"language-python\">try:\n    &quot;Tuổi: &quot; + 20\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\nprint(&quot;Tuổi: &quot; + str(20))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">TypeError: can only concatenate str (not &quot;int&quot;) to str\nTuổi: 20\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm với <code>ValueError</code>. Sai kiểu là <code>TypeError</code> (<code>int([1])</code>). Đúng kiểu mà giá trị không dùng được là <code>ValueError</code> (<code>int(&quot;abc&quot;)</code>).</li>\n</ul>\n"
 },
 {
  "id": 213,
  "title": "<code>ValueError</code>: đúng kiểu nhưng giá trị không hợp lệ",
  "code": [
   "ValueError"
  ],
  "text": [],
  "muc": "1.4",
  "day": 2,
  "html": "<p><code>ValueError</code> xảy ra khi hàm nhận đúng kiểu dữ liệu nhưng giá trị không dùng được.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hay gặp: <code>int(&quot;abc&quot;)</code>, <code>float(&quot;&quot;)</code>, <code>L.remove(x)</code> hay <code>L.index(x)</code> khi <code>x</code> không có, unpack sai số lượng (<code>a, b = [1, 2, 3]</code>).</li>\n<li>Cũng là lỗi bạn hay tự <code>raise</code> khi kiểm tra đầu vào: <code>raise ValueError(&quot;Mẫu số phải khác 0&quot;)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">try:\n    int(&quot;3.5&quot;)\nexcept ValueError as e:\n    print(&quot;1.&quot;, e)\ntry:\n    a, b = [1, 2, 3]\nexcept ValueError as e:\n    print(&quot;2.&quot;, e)\nprint(int(float(&quot;3.5&quot;)))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1. invalid literal for int() with base 10: '3.5'\n2. too many values to unpack (expected 2)\n3\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li><code>int(&quot;3.5&quot;)</code> lỗi dù chuỗi trông như số: <code>int</code> chỉ nhận chuỗi số nguyên. Đổi qua <code>float</code> trước.</li>\n</ul>\n"
 },
 {
  "id": 214,
  "title": "<code>KeyError</code>: dict không có key này",
  "code": [
   "KeyError"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>KeyError</code> xảy ra khi đọc <code>D[key]</code> mà <code>key</code> không có trong dict. Cũng gặp với <code>S.remove(x)</code> của set và <code>D.pop(key)</code> khi không có.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Gán <code>D[key] = v</code> không bao giờ lỗi: key chưa có thì thêm. Chỉ đọc mới lỗi.</li>\n<li>Cách an toàn: <code>D.get(key, mặc_định)</code> hoặc kiểm tra <code>if key in D:</code> trước.</li>\n<li>Thông điệp lỗi chính là key bị thiếu, ví dụ <code>KeyError: 'b'</code>.</li>\n</ul>\n<pre><code class=\"language-python\">D = {&quot;a&quot;: 1}\ntry:\n    D[&quot;b&quot;] += 1\nexcept KeyError as e:\n    print(&quot;KeyError:&quot;, e)\nD[&quot;b&quot;] = D.get(&quot;b&quot;, 0) + 1\nprint(D)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">KeyError: 'b'\n{'a': 1, 'b': 1}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đếm tần suất bằng <code>freq[ch] += 1</code> ngay từ đầu: <code>+=</code> phải đọc <code>freq[ch]</code> trước, lần đầu gặp <code>ch</code> là lỗi.</li>\n</ul>\n"
 },
 {
  "id": 215,
  "title": "<code>IndexError</code>: chỉ số vượt ra ngoài list, chuỗi",
  "code": [
   "IndexError"
  ],
  "text": [],
  "muc": "1.3",
  "day": 1,
  "html": "<p><code>IndexError</code> xảy ra khi lấy <code>L[i]</code> mà <code>i</code> không nằm trong khoảng hợp lệ. Cũng gặp khi <code>pop()</code> một list rỗng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>List có <code>n</code> phần tử thì chỉ số hợp lệ là <code>0</code> tới <code>n - 1</code>, hoặc <code>-n</code> tới <code>-1</code>.</li>\n<li>Slicing không bao giờ báo <code>IndexError</code>: <code>L[1:100]</code> chỉ lấy tới hết.</li>\n</ul>\n<pre><code class=\"language-python\">L = [10, 20, 30]\nprint(L[-3], L[1:100])\ntry:\n    print(L[3])\nexcept IndexError as e:\n    print(&quot;IndexError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">10 [20, 30]\nIndexError: list index out of range\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Lấy <code>L[len(L)]</code> để có phần tử cuối: phần tử cuối là <code>L[len(L) - 1]</code> hay <code>L[-1]</code>.</li>\n</ul>\n"
 },
 {
  "id": 216,
  "title": "<code>AttributeError</code>: object không có thuộc tính, method này",
  "code": [
   "AttributeError"
  ],
  "text": [],
  "muc": "5.1",
  "day": 8,
  "html": "<p><code>AttributeError</code> xảy ra khi viết <code>obj.ten</code> mà <code>obj</code> không có <code>ten</code> (trong object, lớp lẫn lớp cha đều không có).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hay gặp: gọi method của kiểu khác (<code>(1, 2).append(3)</code>), quên <code>self.</code> khi gán trong <code>__init__</code>, lớp con quên <code>super().__init__</code>, đọc <code>obj.__x</code> từ ngoài class.</li>\n<li>Thông điệp cho biết kiểu object và tên bị thiếu.</li>\n<li>Hay gặp ở <code>None</code>: gán kết quả của hàm trả về <code>None</code> rồi gọi method lên nó.</li>\n</ul>\n<pre><code class=\"language-python\">L = [3, 1, 2].sort()\ntry:\n    L.append(4)\nexcept AttributeError as e:\n    print(&quot;AttributeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">AttributeError: 'NoneType' object has no attribute 'append'\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Lỗi báo ở dòng đọc thuộc tính, nhưng nguyên nhân thường nằm ở chỗ khác: <code>__init__</code>, hoặc dòng gán ra <code>None</code> (ở đây là <code>.sort()</code>).</li>\n</ul>\n"
 },
 {
  "id": 217,
  "title": "<code>NameError</code>: tên chưa được định nghĩa",
  "code": [
   "NameError"
  ],
  "text": [],
  "muc": "4.5",
  "day": 4,
  "html": "<p><code>NameError</code> xảy ra khi Python tìm một tên theo LEGB mà không thấy ở tầng nào.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hay gặp: gõ sai tên, dùng biến trước khi gán, đọc biến local của hàm từ bên ngoài, quên <code>import</code>, quên <code>self.</code> khi gọi method khác trong class, quên dấu nháy (<code>print(hello)</code>).</li>\n<li><code>UnboundLocalError</code> là trường hợp riêng của nó: tên là local của hàm nhưng chưa có giá trị.</li>\n</ul>\n<pre><code class=\"language-python\">def f():\n    ket_qua = 5\nf()\ntry:\n    print(ket_qua)\nexcept NameError as e:\n    print(&quot;NameError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">NameError: name 'ket_qua' is not defined\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>strip(s)</code> thay vì <code>s.strip()</code>: Python tìm một hàm đứng riêng tên <code>strip</code>, không có, nên <code>NameError</code>.</li>\n</ul>\n"
 },
 {
  "id": 218,
  "title": "<code>ZeroDivisionError</code>: chia cho 0",
  "code": [
   "ZeroDivisionError"
  ],
  "text": [],
  "muc": "1.5",
  "day": 2,
  "html": "<p><code>ZeroDivisionError</code> xảy ra khi chia <code>/</code>, chia nguyên <code>//</code> hoặc lấy dư <code>%</code> với số chia bằng <code>0</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hay gặp khi tính trung bình của list rỗng: <code>sum(L) / len(L)</code> với <code>len(L)</code> là <code>0</code>.</li>\n<li>Mảng NumPy chia <code>/</code> cho 0 không báo lỗi này mà ra <code>inf</code> hoặc <code>nan</code> kèm cảnh báo.</li>\n</ul>\n<pre><code class=\"language-python\">L = []\ntry:\n    tb = sum(L) / len(L)\nexcept ZeroDivisionError as e:\n    print(&quot;ZeroDivisionError:&quot;, e)\ntb = sum(L) / len(L) if L else 0\nprint(tb)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">ZeroDivisionError: division by zero\n0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên kiểm tra list rỗng trước khi chia.</li>\n</ul>\n"
 },
 {
  "id": 219,
  "title": "<code>RecursionError</code>: hàm tự gọi mình quá nhiều tầng",
  "code": [
   "RecursionError"
  ],
  "text": [],
  "muc": "5.4",
  "day": 10,
  "html": "<p><code>RecursionError</code> xảy ra khi một hàm gọi lại chính nó quá giới hạn (mặc định khoảng 1000 tầng lồng nhau).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hay gặp trong OOP: method ghi đè gọi <code>self.ten()</code> thay vì <code>super().ten()</code>; setter viết <code>self.x = v</code> thay vì <code>self.__x = v</code>.</li>\n<li><code>self.ten()</code> tìm method theo lớp của object, nên gặp lại đúng hàm đang chạy. <code>super().ten()</code> bắt đầu tìm từ lớp cha.</li>\n<li>Hàm đệ quy thiếu điều kiện dừng cũng gây lỗi này.</li>\n</ul>\n<pre><code class=\"language-python\">class A:\n    def chao(self):\n        return &quot;A&quot;\nclass B(A):\n    def chao(self):\n        return self.chao() + &quot;B&quot;\nclass C(A):\n    def chao(self):\n        return super().chao() + &quot;C&quot;\ntry:\n    B().chao()\nexcept RecursionError:\n    print(&quot;RecursionError&quot;)\nprint(C().chao())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">RecursionError\nAC\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thấy <code>RecursionError</code> thì tìm chỗ method gọi lại chính tên của nó qua <code>self.</code>.</li>\n</ul>\n"
 },
 {
  "id": 220,
  "title": "<code>SyntaxError</code>: code viết sai cú pháp",
  "code": [
   "SyntaxError"
  ],
  "text": [],
  "muc": "1.4",
  "day": 2,
  "html": "<p><code>SyntaxError</code> báo khi Python đọc code và thấy viết sai luật của ngôn ngữ. Lỗi xảy ra trước khi chạy dòng nào, nên cả file không chạy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hay gặp: thiếu <code>:</code> sau <code>if</code>, <code>def</code>, <code>class</code>; thiếu ngoặc đóng; viết <code>=</code> trong <code>if</code> thay cho <code>==</code>; hai dấu <code>*</code> trong một vế trái unpack; <code>nonlocal</code> không có hàm bao ngoài.</li>\n<li><code>try/except</code> trong cùng file không bắt được, vì file không chạy tới đó. Ví dụ dưới dùng <code>compile</code> để bắt Python đọc thử một đoạn code.</li>\n</ul>\n<pre><code class=\"language-python\">try:\n    compile(&quot;if x = 1:\\n    pass&quot;, &quot;bai&quot;, &quot;exec&quot;)\nexcept SyntaxError:\n    print(&quot;SyntaxError&quot;)\ntry:\n    compile(&quot;a, *b, *c = [1, 2, 3]&quot;, &quot;bai&quot;, &quot;exec&quot;)\nexcept SyntaxError as e:\n    print(&quot;SyntaxError:&quot;, e.msg)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">SyntaxError\nSyntaxError: multiple starred expressions in assignment\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thụt lề sai báo <code>IndentationError</code>, đó là một lớp con của <code>SyntaxError</code>.</li>\n</ul>\n"
 },
 {
  "id": 221,
  "title": "<code>FileNotFoundError</code>: không tìm thấy file",
  "code": [
   "FileNotFoundError"
  ],
  "text": [],
  "muc": "7.2",
  "day": 12,
  "html": "<p><code>FileNotFoundError</code> xảy ra khi mở hoặc đọc một file (<code>open(...)</code>, <code>pd.read_csv(...)</code>) theo đường dẫn không tồn tại.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đường dẫn không có ổ đĩa (<code>&quot;data.csv&quot;</code>) được tính từ thư mục đang chạy chương trình, không phải thư mục chứa file code.</li>\n<li><code>e.filename</code> cho biết đường dẫn Python đã thử mở.</li>\n</ul>\n<pre><code class=\"language-python\">try:\n    open(&quot;khong_co_file_nay.csv&quot;)\nexcept FileNotFoundError as e:\n    print(&quot;FileNotFoundError:&quot;, e.filename)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">FileNotFoundError: khong_co_file_nay.csv\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gõ sai tên file hoặc đuôi (<code>.CSV</code> khác <code>.csv</code> trên một số máy), hoặc chạy chương trình từ thư mục khác.</li>\n</ul>\n"
 },
 {
  "id": 222,
  "title": "traceback: cách đọc thông báo lỗi",
  "code": [],
  "text": [
   "traceback",
   "thông báo lỗi"
  ],
  "muc": "5.1",
  "day": 8,
  "html": "<p>Traceback là đoạn chữ Python in ra khi chương trình dừng vì lỗi. Nó cho biết lỗi gì, ở dòng nào, và chuỗi lời gọi hàm dẫn tới đó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đọc từ dưới lên. Dòng cuối là quan trọng nhất: <code>TênLỗi: thông điệp</code>.</li>\n<li>Các cặp dòng <code>File &quot;...&quot;, line N, in tên_hàm</code> phía trên là đường đi, dòng gần cuối nhất là nơi lỗi thật sự xảy ra.</li>\n<li>Tên lỗi cho biết loại vấn đề: <code>TypeError</code> sai kiểu, <code>ValueError</code> sai giá trị, <code>KeyError</code> thiếu key, <code>NameError</code> thiếu tên.</li>\n</ul>\n<pre><code class=\"language-text\">Traceback (most recent call last):\n  File &quot;bai.py&quot;, line 4, in &lt;module&gt;\n    print(tb([]))\n  File &quot;bai.py&quot;, line 2, in tb\n    return sum(L) / len(L)\nZeroDivisionError: division by zero\n</code></pre>\n<p>Đọc: lỗi chia cho 0 ở dòng 2, trong hàm <code>tb</code>, được gọi từ dòng 4.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Chỉ nhìn dòng đầu <code>Traceback ...</code> rồi bỏ qua. Thông tin cần nằm ở dòng cuối.</li>\n</ul>\n"
 },
 {
  "id": 223,
  "title": "<code>np</code>: tên viết tắt của thư viện NumPy",
  "code": [
   "np",
   "numpy"
  ],
  "text": [
   "NumPy"
  ],
  "muc": "6",
  "day": 11,
  "html": "<p><code>np</code> là tên ngắn bạn đặt cho thư viện NumPy bằng dòng <code>import numpy as np</code>. Sau dòng đó, mọi hàm NumPy đều gọi qua <code>np.</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>numpy</code> là tên thư viện, phải viết đúng. <code>np</code> đứng sau <code>as</code> là tên tự đặt, ai cũng dùng <code>np</code> theo quy ước.</li>\n<li>Đặt tên khác thì phải gọi bằng tên đó: <code>import numpy as nup</code> thì viết <code>nup.array(...)</code>.</li>\n<li>Chưa chạy dòng import mà đã gọi <code>np.array</code> thì lỗi <code>NameError</code>, vì Python chưa biết tên <code>np</code> là gì.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as nup\na = nup.array([1, 2, 3])\nprint(a * 2)\ntry:\n    np.array([1])\nexcept NameError as e:\n    print(&quot;NameError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2 4 6]\nNameError: name 'np' is not defined\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>import numpy as np</code> ở đầu bài: mọi dòng có <code>np.</code> đều lỗi <code>NameError</code>.</li>\n</ul>\n"
 },
 {
  "id": 224,
  "title": "<code>np.array()</code>: tạo mảng NumPy từ list",
  "code": [
   "np.array"
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>np.array(list)</code> biến một list (hoặc list lồng list) thành mảng NumPy, để tính toán trên cả mảng một lần.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mọi phần tử được đổi về một kiểu chung. Toàn số nguyên thì ra <code>int64</code>. Có một số thực thì cả mảng thành số thực. Có một chuỗi thì cả mảng thành chuỗi.</li>\n<li>List lồng list cho mảng 2 chiều: mỗi list con là một hàng. Các hàng phải dài bằng nhau.</li>\n<li><code>np.array</code> chép dữ liệu ra mảng mới: sửa mảng không làm đổi list gốc.</li>\n<li>Muốn ép kiểu ngay khi tạo thì thêm <code>dtype=</code>: <code>np.array([1, 2], dtype=float)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nL = [1, 2, 3]\na = np.array(L)\na[0] = 99\nprint(a, L)\nprint(np.array([1, 2.5, 3]), np.array([1, &quot;a&quot;]))\nprint(np.array([[1, 2], [3, 4]]).shape)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[99  2  3] [1, 2, 3]\n[1.  2.5 3. ] ['1' 'a']\n(2, 2)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>np.array(1, 2, 3)</code> thiếu ngoặc vuông: lỗi <code>TypeError</code>. Phải truyền một list: <code>np.array([1, 2, 3])</code>.</li>\n<li>Các hàng dài khác nhau, như <code>np.array([[1, 2], [3]])</code>: lỗi <code>ValueError</code> (inhomogeneous shape).</li>\n</ul>\n"
 },
 {
  "id": 225,
  "title": "<code>ndarray</code>: kiểu của mảng NumPy, khác list ở đâu",
  "code": [
   "ndarray"
  ],
  "text": [
   "ndarray",
   "mảng NumPy"
  ],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>ndarray</code> (n-dimensional array, &quot;mảng n chiều&quot;) là tên kiểu của mọi mảng NumPy. Nó trông giống list nhưng cư xử khác ở vài chỗ quan trọng.</p>\n<table>\n<thead>\n<tr>\n<th>Việc</th>\n<th>list</th>\n<th>ndarray</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Kiểu phần tử</td>\n<td>trộn tuỳ ý</td>\n<td>cùng một kiểu</td>\n</tr>\n<tr>\n<td><code>x + x</code>, <code>x * 2</code></td>\n<td>nối, lặp list</td>\n<td class=\"w\">tính từng phần tử</td>\n</tr>\n<tr>\n<td>Cắt <code>x[1:3]</code></td>\n<td>bản sao</td>\n<td class=\"w\">view (dùng chung dữ liệu)</td>\n</tr>\n<tr>\n<td>Khi in</td>\n<td class=\"w\"><code>[1, 2]</code> có dấu phẩy</td>\n<td class=\"w\"><code>[1 2]</code> không dấu phẩy</td>\n</tr>\n</tbody>\n</table>\n<pre><code class=\"language-python\">import numpy as np\nL = [1, 2]\na = np.array(L)\nprint(type(a).__name__)\nprint(L + L, L * 2)\nprint(a + a, a * 2)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">ndarray\n[1, 2, 1, 2] [1, 2, 1, 2]\n[2 4] [2 4]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>a + b</code> với hai mảng là nối như list. Muốn nối mảng thì dùng <code>np.concatenate</code> hoặc <code>np.hstack</code>.</li>\n</ul>\n"
 },
 {
  "id": 226,
  "title": "<code>.shape</code>: kích thước mảng theo từng chiều",
  "code": [
   ".shape"
  ],
  "text": [
   "shape"
  ],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>.shape</code> cho biết mảng có bao nhiêu phần tử theo mỗi chiều, dưới dạng một tuple. Mảng 2 chiều thì là <code>(số hàng, số cột)</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Là thuộc tính nên viết không có ngoặc: <code>M.shape</code>, không phải <code>M.shape()</code>.</li>\n<li>Mảng 1 chiều có shape kiểu <code>(3,)</code>: tuple một phần tử nên có dấu phẩy. Nó không phải hàng <code>(1, 3)</code>, cũng không phải cột <code>(3, 1)</code>.</li>\n<li><code>M.shape[0]</code> là số hàng, <code>M.shape[1]</code> là số cột. <code>len(M)</code> chỉ cho chiều đầu, bằng <code>M.shape[0]</code>.</li>\n<li>Với pandas cũng vậy: <code>df.shape</code> là <code>(số hàng, số cột)</code>, Series thì <code>(n,)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nM = np.arange(6).reshape(2, 3)\nprint(M.shape, M.shape[0], len(M))\nprint(np.array([1, 2, 3]).shape)\ntry:\n    M.shape()\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">(2, 3) 2 2\n(3,)\nTypeError: 'tuple' object is not callable\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>M.shape()</code>: <code>shape</code> là một tuple, gọi như hàm nên lỗi <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 227,
  "title": "<code>.ndim</code>: số chiều của mảng",
  "code": [
   ".ndim"
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>.ndim</code> cho biết mảng có mấy chiều: 1 chiều (một dãy), 2 chiều (bảng hàng cột)...</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bằng số phần tử của <code>.shape</code>: shape <code>(2, 3)</code> thì <code>ndim</code> là 2.</li>\n<li>Mẹo đọc nhanh: đếm số dấu <code>[</code> liền nhau ở đầu khi in mảng.</li>\n<li>Là thuộc tính, không có ngoặc. Pandas: DataFrame có <code>ndim</code> 2, Series có <code>ndim</code> 1.</li>\n<li>Mảng tạo từ một số đơn, như <code>np.array(5)</code>, có <code>ndim</code> là 0.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nprint(np.array([1, 2, 3]).ndim)\nprint(np.array([[1, 2, 3]]).ndim)\nprint(np.zeros((2, 3, 4)).ndim, np.array(5).ndim)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1\n2\n3 0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>ndim</code> với số cột. <code>np.array([[1, 2, 3]])</code> có 3 cột nhưng <code>ndim</code> là 2 (hai lớp ngoặc).</li>\n</ul>\n"
 },
 {
  "id": 228,
  "title": "<code>.size</code>: tổng số phần tử",
  "code": [
   ".size"
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>.size</code> là tổng số phần tử của mảng, đếm mọi ô ở mọi chiều.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bằng tích các số trong shape: shape <code>(4, 5)</code> thì <code>size</code> là 20.</li>\n<li>Khác <code>len</code>: <code>len(M)</code> chỉ đếm chiều đầu (số hàng).</li>\n<li>Là thuộc tính, không có ngoặc. Pandas: <code>df.size</code> là số hàng nhân số cột (đếm cả ô <code>NaN</code>).</li>\n<li>Còn <code>df.groupby(...).size()</code> có ngoặc là method khác: đếm số hàng của mỗi nhóm (xem phần Pandas).</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nM = np.zeros((4, 5))\nprint(M.size, len(M), M.shape[0] * M.shape[1])\nprint(np.array([7]).size, np.array([]).size)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">20 4 20\n1 0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>len(M)</code> để đếm số ô của mảng 2 chiều: chỉ ra số hàng.</li>\n</ul>\n"
 },
 {
  "id": 229,
  "title": "<code>.dtype</code> / <code>dtype=</code>: kiểu dữ liệu của các phần tử",
  "code": [
   ".dtype",
   "dtype="
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p>Mọi phần tử của một mảng NumPy có chung một kiểu. <code>.dtype</code> cho bạn xem kiểu đó, còn <code>dtype=</code> dùng để chọn kiểu khi tạo mảng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>a.dtype</code> là thuộc tính, không ngoặc: ra <code>int64</code>, <code>float64</code>, <code>bool</code>...</li>\n<li><code>dtype=</code> là tham số khi tạo mảng: <code>np.array([1, 2], dtype=float)</code>, <code>np.zeros(3, dtype=int)</code>.</li>\n<li>Ép số thực sang số nguyên thì phần thập phân bị cắt bỏ, không làm tròn: 2.9 thành 2, -2.9 thành -2.</li>\n<li>Gán số thực vào một ô của mảng số nguyên cũng bị cắt như vậy, mảng không tự đổi thành số thực.</li>\n<li>Pandas dùng <code>df.dtypes</code> (có chữ s) để xem kiểu từng cột.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nprint(np.array([1, 2]).dtype, np.array([1.5]).dtype)\nprint(np.array([1, 2], dtype=float))\nprint(np.array([2.9, -2.9], dtype=int))\na = np.array([1, 2])\na[0] = 9.7\nprint(a, (a &gt; 1).dtype)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">int64 float64\n[1. 2.]\n[ 2 -2]\n[9 2] bool\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gán <code>9.7</code> vào mảng số nguyên rồi tưởng ô đó là <code>9.7</code>: nó thành <code>9</code>.</li>\n</ul>\n"
 },
 {
  "id": 230,
  "title": "<code>float64</code>, <code>int64</code>: tên kiểu số của NumPy",
  "code": [
   "float64",
   "int64",
   "np.float64",
   "np.int64"
  ],
  "text": [
   "float64",
   "int64"
  ],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>int64</code> là kiểu số nguyên, <code>float64</code> là kiểu số thực của NumPy. Số 64 là số bit máy dùng để lưu một số.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Lấy một phần tử, hoặc gọi <code>.sum()</code>, <code>.mean()</code>, sẽ ra một số NumPy (<code>np.int64</code>, <code>np.float64</code>), không phải <code>int</code>, <code>float</code> của Python. Tính toán thì giống hệt.</li>\n<li><code>print(x)</code> in như số thường: <code>2.0</code>. Nhưng khi số đó nằm trong list, tuple, dict thì NumPy 2 in dạng <code>np.float64(2.0)</code>.</li>\n<li>Muốn số Python thường: <code>float(x)</code>, <code>int(x)</code>, hoặc <code>.tolist()</code> cho cả mảng.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([1.0, 3.0])\nm = a.mean()\nprint(m, type(m).__name__)\nprint([m], [float(m)])\nprint(a.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">2.0 float64\n[np.float64(2.0)] [2.0]\n[1.0, 3.0]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thấy <code>np.float64(2.0)</code> trong kết quả rồi tưởng là lỗi. Đó chỉ là cách in, giá trị vẫn là <code>2.0</code>.</li>\n</ul>\n"
 },
 {
  "id": 231,
  "title": "<code>np.arange()</code>: dãy số cách đều theo bước nhảy",
  "code": [
   "np.arange",
   "arange"
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>np.arange(start, stop, step)</code> tạo mảng các số <code>start</code>, <code>start + step</code>, <code>start + 2*step</code>... giống <code>range</code> nhưng ra mảng NumPy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dừng trước khi chạm <code>stop</code>: <code>stop</code> không có trong kết quả.</li>\n<li>Chỉ ghi một số thì đó là <code>stop</code>, bắt đầu từ 0: <code>np.arange(5)</code> là <code>[0 1 2 3 4]</code>.</li>\n<li>Khác <code>range</code>: <code>step</code> được là số thực, và kết quả là mảng (tính toán được ngay).</li>\n<li><code>step</code> âm thì đếm lùi, khi đó <code>start</code> phải lớn hơn <code>stop</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nprint(np.arange(5), np.arange(2, 10, 3))\nprint(np.arange(0, 1, 0.25))\nprint(np.arange(5, 0, -2))\nprint(np.arange(1, 25).reshape(6, 4).shape)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[0 1 2 3 4] [2 5 8]\n[0.   0.25 0.5  0.75]\n[5 3 1]\n(6, 4)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>np.arange(1, 10)</code> có số 10. Nó dừng ở 9, có đúng 9 số.</li>\n<li>Nhầm với <code>np.linspace</code>: số thứ ba của <code>arange</code> là bước nhảy, của <code>linspace</code> là số điểm.</li>\n</ul>\n"
 },
 {
  "id": 232,
  "title": "<code>np.linspace()</code>: chia đều một đoạn thành đúng num điểm",
  "code": [
   "np.linspace",
   "linspace"
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>np.linspace(start, stop, num)</code> cho <code>num</code> điểm cách đều từ <code>start</code> đến <code>stop</code>, có cả hai đầu.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Khoảng cách giữa hai điểm là <code>(stop - start) / (num - 1)</code>. Chia cho <code>num - 1</code> vì <code>num</code> điểm tạo ra <code>num - 1</code> khoảng.</li>\n<li>Có cả <code>stop</code> (khác <code>arange</code>).</li>\n<li>Không ghi <code>num</code> thì mặc định là 50 điểm.</li>\n<li>Kết quả luôn là số thực.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nprint(np.linspace(0, 1, 5))\nprint(np.linspace(0, 10, 3))\nprint(np.linspace(0, 10, 2), len(np.linspace(0, 1)))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[0.   0.25 0.5  0.75 1.  ]\n[ 0.  5. 10.]\n[ 0. 10.] 50\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng số thứ ba là bước nhảy: <code>np.linspace(0, 10, 2)</code> là <code>[ 0. 10.]</code> (2 điểm), không phải <code>[0 2 4 6 8]</code>.</li>\n</ul>\n"
 },
 {
  "id": 233,
  "title": "<code>np.zeros()</code> / <code>np.ones()</code>: mảng toàn 0 / toàn 1",
  "code": [
   "np.zeros",
   "np.ones"
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>np.zeros(shape)</code> tạo mảng toàn số 0, <code>np.ones(shape)</code> tạo mảng toàn số 1. Hay dùng để tạo sẵn mảng rồi điền dần.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Một số cho mảng 1 chiều: <code>np.zeros(3)</code>. Nhiều chiều thì shape là một tuple: <code>np.zeros((2, 3))</code>, có hai lớp ngoặc.</li>\n<li>Mặc định là số thực, nên in ra <code>0.</code> và <code>1.</code> (nghĩa là <code>0.0</code>, <code>1.0</code>). Muốn số nguyên thì thêm <code>dtype=int</code>.</li>\n<li>Tham số thứ hai (sau shape) là <code>dtype</code>. Vì vậy thiếu ngoặc tuple sẽ bị hiểu sai.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nprint(np.zeros(3))\nprint(np.ones((2, 3), dtype=int))\ntry:\n    np.zeros(2, 3)\nexcept TypeError as e:\n    print(&quot;TypeError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[0. 0. 0.]\n[[1 1 1]\n [1 1 1]]\nTypeError: Cannot interpret '3' as a data type\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>np.zeros(2, 3)</code>: số <code>3</code> bị hiểu là kiểu dữ liệu nên lỗi <code>TypeError</code>. Phải viết <code>np.zeros((2, 3))</code>.</li>\n</ul>\n"
 },
 {
  "id": 234,
  "title": "<code>np.full()</code>: mảng điền sẵn một giá trị",
  "code": [
   "np.full"
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>np.full(shape, giá_trị)</code> tạo mảng có shape cho trước, mọi ô đều là <code>giá_trị</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Shape viết như <code>np.zeros</code>: một số, hoặc một tuple <code>(hàng, cột)</code>.</li>\n<li>Kiểu của mảng lấy theo giá trị: <code>7</code> cho mảng số nguyên, <code>np.nan</code> hay <code>0.5</code> cho mảng số thực.</li>\n<li>Hay dùng <code>np.full(..., np.nan)</code> để tạo mảng &quot;chưa có dữ liệu&quot; rồi điền dần.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nprint(np.full(3, 7))\nprint(np.full((2, 3), np.nan))\ntry:\n    np.full((2, 3))\nexcept TypeError:\n    print(&quot;TypeError: thiếu giá trị điền&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[7 7 7]\n[[nan nan nan]\n [nan nan nan]]\nTypeError: thiếu giá trị điền\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên giá trị điền, viết <code>np.full((2, 3))</code>: lỗi <code>TypeError</code>, vì <code>full</code> bắt buộc có tham số thứ hai.</li>\n</ul>\n"
 },
 {
  "id": 235,
  "title": "<code>np.eye()</code>: ma trận đơn vị",
  "code": [
   "np.eye"
  ],
  "text": [
   "ma trận đơn vị"
  ],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>np.eye(n)</code> tạo ma trận vuông n × n có đường chéo chính là 1, các ô còn lại là 0.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Truyền một số nguyên <code>n</code>, không phải tuple: <code>np.eye(3)</code>.</li>\n<li>Mặc định là số thực (<code>1.</code>, <code>0.</code>). Muốn số nguyên thì <code>dtype=int</code>.</li>\n<li>Nhân ma trận (<code>@</code>) với ma trận đơn vị thì không đổi gì, giống nhân một số với 1.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nprint(np.eye(2))\nA = np.arange(4).reshape(2, 2)\nprint((A @ np.eye(2) == A).all(), np.eye(3, dtype=int)[1])\ntry:\n    np.eye((3, 3))\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[1. 0.]\n [0. 1.]]\nTrue [0 1 0]\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>np.eye((3, 3))</code> như <code>np.zeros</code>: lỗi <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 236,
  "title": "<code>np.random.default_rng()</code>: tạo số ngẫu nhiên",
  "code": [
   "np.random.default_rng",
   "np.random",
   ".default_rng",
   ".normal",
   ".integers",
   ".random",
   "size="
  ],
  "text": [
   "hạt giống",
   "seed"
  ],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>rng = np.random.default_rng(42)</code> tạo một bộ sinh số ngẫu nhiên. Sau đó gọi <code>rng.normal(...)</code>, <code>rng.integers(...)</code> để lấy số.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Số <code>42</code> là hạt giống (seed): cùng hạt giống thì lần chạy nào cũng ra cùng dãy số. Không ghi thì mỗi lần một khác.</li>\n<li><code>rng.normal(tb, độ_lệch_chuẩn, size=n)</code>: n số thực rải quanh <code>tb</code>, theo đúng thứ tự tham số đó.</li>\n<li><code>rng.integers(a, b, size=n)</code>: n số nguyên từ <code>a</code> đến <code>b - 1</code> (không gồm <code>b</code>, giống <code>range</code>).</li>\n<li><code>rng.random(n)</code>: n số thực trong khoảng từ 0 đến dưới 1. <code>size=</code> có thể là tuple để ra mảng 2 chiều.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nr1 = np.random.default_rng(42).normal(30, 8, size=3)\nr2 = np.random.default_rng(42).normal(30, 8, size=3)\nprint(np.array_equal(r1, r2), r1.shape)\nx = np.random.default_rng(0).integers(1, 4, size=100)\nprint(x.min(), x.max())\nprint(np.random.default_rng(1).random((2, 3)).shape)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True (3,)\n1 3\n(2, 3)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>integers(1, 4)</code> có thể ra 4. Số lớn nhất là 3.</li>\n</ul>\n"
 },
 {
  "id": 237,
  "title": "<code>.reshape()</code>: xếp lại mảng thành shape khác",
  "code": [
   ".reshape",
   "reshape"
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>a.reshape(hàng, cột)</code> xếp lại các phần tử của <code>a</code> thành shape mới, giữ nguyên giá trị và thứ tự.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tích các chiều mới phải bằng số phần tử (<code>a.size</code>), nếu không thì lỗi <code>ValueError</code>.</li>\n<li>Điền theo hàng: lấp đầy hàng 0 trước, rồi mới sang hàng 1.</li>\n<li>Ghi <code>-1</code> ở một chiều nghĩa là &quot;tự tính chiều này&quot;. <code>reshape(-1, 1)</code> biến thành một cột.</li>\n<li>Trả về mảng mới (thường là view, dùng chung dữ liệu với <code>a</code>). Bản thân <code>a</code> không đổi shape.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.arange(6)\nprint(a.reshape(2, 3))\nprint(a.reshape(3, -1).shape, a.reshape(-1, 1).shape)\nprint(a.shape)\ntry:\n    a.reshape(4, 2)\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[0 1 2]\n [3 4 5]]\n(3, 2) (6, 1)\n(6,)\nValueError: cannot reshape array of size 6 into shape (4,2)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>a.reshape(2, 3)</code> rồi tưởng <code>a</code> đã thành 2 hàng. Phải gán: <code>M = a.reshape(2, 3)</code>.</li>\n<li>Tưởng điền theo cột: <code>np.arange(6).reshape(2, 3)</code> là <code>[[0 1 2] [3 4 5]]</code>, không phải <code>[[0 2 4] [1 3 5]]</code>.</li>\n</ul>\n"
 },
 {
  "id": 238,
  "title": "<code>A[hàng, cột]</code>: lấy ô, hàng, cột của mảng 2 chiều",
  "code": [
   "[:,"
  ],
  "text": [
   "indexing 2 chiều",
   "slicing 2 chiều"
  ],
  "muc": "6.2",
  "day": 11,
  "html": "<p>Với mảng 2 chiều, bạn viết hai chỗ trong một cặp ngoặc, ngăn bằng dấu phẩy: chỗ đầu chọn hàng, chỗ sau chọn cột.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mỗi chỗ là một số, một slice <code>a:b</code> (không gồm <code>b</code>), <code>:</code> (lấy hết) hoặc một list chỉ số. Bỏ chỗ cột thì lấy hết cột: <code>A[0]</code> giống <code>A[0, :]</code>. Số âm đếm từ cuối: <code>A[-1, -1]</code> là ô góc dưới phải.</li>\n<li>Ghi một số thì chiều đó biến mất: <code>A[:, 1]</code> là mảng 1 chiều. Ghi slice thì chiều được giữ: <code>A[:, 1:2]</code> vẫn là một cột 2 chiều.</li>\n<li><code>A[1][2]</code> giống <code>A[1, 2]</code>. Nhưng <code>A[0:2][1:3]</code> khác <code>A[0:2, 1:3]</code>: lần cắt thứ hai lại cắt theo hàng.</li>\n<li>Pandas <code>df.iloc[:, 0]</code> đọc theo đúng quy tắc hàng, cột này.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nA = np.arange(1, 13).reshape(3, 4)\nprint(A[1, 2], A[1][2], A[-1, -1])\nprint(A[:, 1], A[:, 1:2].shape)\nprint(A[0:2, 1:3])\nprint(A[0:2][1:3])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">7 7 12\n[ 2  6 10] (3, 1)\n[[2 3]\n [6 7]]\n[[5 6 7 8]]\n</code></pre>\n<p><code>A[0:2][1:3]</code>: bước 1 lấy hàng 0, 1. Bước 2 cắt hàng 1 đến 2 của mảng 2 hàng đó, nên chỉ còn hàng <code>[5 6 7 8]</code>.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>A[1]</code> (hàng 1) với <code>A[:, 1]</code> (cột 1). Chỉ số đếm từ 0.</li>\n</ul>\n"
 },
 {
  "id": 239,
  "title": "fancy indexing: lấy phần tử theo một list chỉ số",
  "code": [],
  "text": [
   "fancy indexing"
  ],
  "muc": "6.2",
  "day": 11,
  "html": "<p>Fancy indexing là đưa một list chỉ số vào ngoặc vuông để lấy nhiều phần tử (hoặc nhiều hàng) tuỳ chọn cùng lúc: <code>a[[3, 0]]</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hai lớp ngoặc: lớp ngoài là phép lấy, lớp trong là list chỉ số.</li>\n<li>Kết quả theo đúng thứ tự trong list, và được lặp: <code>a[[3, 0, 0]]</code>.</li>\n<li>Đặt list ở chỗ cột thì chọn cột: <code>A[:, [2, 0]]</code>.</li>\n<li>Đọc ra thì được bản sao: sửa kết quả không đổi <code>a</code>. Đặt ở vế trái dấu <code>=</code> thì ghi thẳng vào <code>a</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([10, 20, 30, 40])\nprint(a[[3, 0, 0]])\nb = a[[0, 1]]\nb[0] = -1\nprint(a)\na[[0, 1]] = 0\nprint(a)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[40 10 10]\n[10 20 30 40]\n[ 0  0 30 40]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>a[0, 2]</code> (một lớp ngoặc) để lấy phần tử 0 và 2 của mảng 1 chiều: lỗi <code>IndexError</code>, vì Python hiểu là hàng 0, cột 2.</li>\n</ul>\n"
 },
 {
  "id": 240,
  "title": "boolean mask: lọc phần tử bằng mảng True/False",
  "code": [],
  "text": [
   "boolean mask",
   "mask",
   "mảng True/False"
  ],
  "muc": "6.2",
  "day": 11,
  "html": "<p>Mask là mảng <code>True</code>/<code>False</code> cùng độ dài với dữ liệu. <code>a[mask]</code> giữ lại các phần tử ứng với <code>True</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>So sánh trên mảng (<code>a &gt; 25</code>) so từng phần tử, ra mảng <code>True</code>/<code>False</code> cùng shape. Đó là mask.</li>\n<li><code>a[mask]</code> cho mảng mới (bản sao), giữ thứ tự cũ. Mảng 2 chiều với mask theo hàng: <code>data[mask]</code> giữ các hàng <code>True</code>.</li>\n<li>Mask phải dài đúng bằng số phần tử (hoặc số hàng), nếu không thì lỗi <code>IndexError</code>.</li>\n<li><code>True</code> tính là 1, <code>False</code> là 0: <code>mask.sum()</code> là số phần tử thỏa, <code>mask.mean()</code> là tỷ lệ thỏa.</li>\n<li><code>a[mask] = 0</code> ghi 0 vào các ô <code>True</code> của <code>a</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([12, 30, 8, 41])\nm = a &gt; 25\nprint(m, a[m], m.sum(), m.mean())\na[a &lt; 10] = 0\nprint(a)\ntry:\n    a[np.array([True, False])]\nexcept IndexError:\n    print(&quot;IndexError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[False  True False  True] [30 41] 2 0.5\n[12 30  0 41]\nIndexError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghép điều kiện bằng <code>and</code> hay thiếu ngoặc: <code>a[a &gt; 10 and a &lt; 40]</code> lỗi. Viết <code>a[(a &gt; 10) &amp; (a &lt; 40)]</code>.</li>\n</ul>\n"
 },
 {
  "id": 241,
  "title": "<code>&amp;</code>: &quot;và&quot; cho từng phần tử của mảng",
  "code": [
   "&"
  ],
  "text": [],
  "muc": "6.2",
  "day": 11,
  "html": "<p><code>&amp;</code> có nghĩa khác nhau tuỳ hai bên là gì:</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\">giữa hai mảng/Series <code>True</code>/<code>False</code></td>\n<td class=\"w\">&quot;và&quot; cho từng cặp phần tử</td>\n</tr>\n<tr>\n<td>giữa hai set</td>\n<td class=\"w\">giao: phần tử có ở cả hai set</td>\n</tr>\n<tr>\n<td class=\"w\">giữa hai số nguyên</td>\n<td class=\"w\">&quot;và&quot; từng bit: <code>6 &amp; 3</code> là <code>2</code></td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Với mảng, mỗi điều kiện phải nằm trong ngoặc: <code>(a &gt; 2) &amp; (a &lt; 6)</code>. Lý do: <code>&amp;</code> được tính trước <code>&gt;</code> và <code>&lt;</code>.</li>\n<li>Không dùng <code>and</code> với mảng: <code>and</code> cần một giá trị đúng/sai cho cả mảng nên lỗi <code>ValueError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([1, 3, 5, 7])\nprint((a &gt; 2) &amp; (a &lt; 6), a[(a &gt; 2) &amp; (a &lt; 6)])\nprint({1, 2, 3} &amp; {2, 3, 4}, 6 &amp; 3)\ntry:\n    a[a &gt; 2 &amp; a &lt; 6]\nexcept ValueError:\n    print(&quot;ValueError: thiếu ngoặc&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[False  True  True False] [3 5]\n{2, 3} 2\nValueError: thiếu ngoặc\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thiếu ngoặc: <code>a &gt; 2 &amp; a &lt; 6</code> bị đọc thành <code>a &gt; (2 &amp; a) &lt; 6</code>, ra lỗi (<code>ValueError</code>, hoặc <code>TypeError</code> với mảng số thực).</li>\n</ul>\n"
 },
 {
  "id": 242,
  "title": "<code>|</code>: &quot;hoặc&quot; cho từng phần tử của mảng",
  "code": [
   "|"
  ],
  "text": [],
  "muc": "6.2",
  "day": 11,
  "html": "<p><code>|</code> có nghĩa khác nhau tuỳ hai bên là gì:</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\">giữa hai mảng/Series <code>True</code>/<code>False</code></td>\n<td class=\"w\">&quot;hoặc&quot; cho từng cặp phần tử</td>\n</tr>\n<tr>\n<td>giữa hai set</td>\n<td class=\"w\">hợp: gộp, bỏ trùng</td>\n</tr>\n<tr>\n<td>giữa hai dict</td>\n<td class=\"w\">gộp dict, key trùng lấy giá trị bên phải</td>\n</tr>\n<tr>\n<td class=\"w\">giữa hai số nguyên</td>\n<td class=\"w\">&quot;hoặc&quot; từng bit: <code>4 | 1</code> là <code>5</code></td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Kết quả là <code>True</code> khi ít nhất một bên <code>True</code>.</li>\n<li>Với mảng, mỗi điều kiện phải nằm trong ngoặc: <code>(a &lt; 2) | (a &gt; 6)</code>. Không dùng <code>or</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([1, 3, 5, 7])\nprint((a &lt; 2) | (a &gt; 6), a[(a &lt; 2) | (a &gt; 6)])\nprint({1, 2} | {2, 3}, {&quot;x&quot;: 1} | {&quot;x&quot;: 9}, 4 | 1)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[ True False False  True] [1 7]\n{1, 2, 3} {'x': 9} 5\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>(a &lt; 2) or (a &gt; 6)</code>: lỗi <code>ValueError</code> (truth value ... ambiguous).</li>\n</ul>\n"
 },
 {
  "id": 243,
  "title": "<code>~</code>: đảo True/False cho từng phần tử",
  "code": [
   "~"
  ],
  "text": [],
  "muc": "6.2",
  "day": 11,
  "html": "<p><code>~</code> có nghĩa khác nhau tuỳ nó đứng trước cái gì:</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\">trước mảng/Series <code>True</code>/<code>False</code></td>\n<td class=\"w\">đảo từng phần tử: <code>True</code> thành <code>False</code></td>\n</tr>\n<tr>\n<td class=\"w\">trước số nguyên <code>x</code></td>\n<td class=\"w\">ra <code>-x - 1</code>: <code>~5</code> là <code>-6</code></td>\n</tr>\n<tr>\n<td class=\"w\">trước mảng số nguyên</td>\n<td class=\"w\"><code>-x - 1</code> cho từng phần tử, không phải đảo</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hay dùng để lấy phần &quot;không thỏa&quot;: <code>a[~mask]</code>, <code>clean[~mask] = np.nan</code>.</li>\n<li>Đặt trong ngoặc khi đảo một phép so sánh: <code>~(a &gt; 3)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([1, 5, 2, 8])\nm = a &gt; 3\nprint(m, ~m, a[~m])\nprint(~5, ~np.array([0, 1]))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[False  True False  True] [ True False  True False] [1 2]\n-6 [-1 -2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>~</code> trên mảng số 0/1 tưởng là đảo: <code>~np.array([0, 1])</code> là <code>[-1 -2]</code>. Đổi sang mảng bool trước (<code>m == 1</code>).</li>\n<li>Dùng <code>not mask</code> với mảng: lỗi <code>ValueError</code>. Viết <code>~mask</code>.</li>\n</ul>\n"
 },
 {
  "id": 244,
  "title": "Lỗi &quot;truth value ... is ambiguous&quot;: dùng and/or/if với mảng",
  "code": [
   "ambiguous"
  ],
  "text": [
   "truth value",
   "ambiguous"
  ],
  "muc": "6.2",
  "day": 11,
  "html": "<p>Lỗi đầy đủ: <code>ValueError: The truth value of an array with more than one element is ambiguous. Use a.any() or a.all()</code>. Nghĩa là &quot;mảng có nhiều giá trị True/False, không biết lấy cái nào làm một câu trả lời đúng/sai&quot;.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>and</code>, <code>or</code>, <code>not</code>, <code>if</code>, <code>while</code> cần một giá trị đúng/sai duy nhất. Mảng nhiều phần tử thì NumPy từ chối đoán, nên báo lỗi.</li>\n<li>Muốn so từng phần tử: dùng <code>&amp;</code>, <code>|</code>, <code>~</code> (mỗi điều kiện trong ngoặc).</li>\n<li>Muốn hỏi cả mảng: <code>.any()</code> (có ít nhất một <code>True</code>) hoặc <code>.all()</code> (tất cả <code>True</code>).</li>\n<li>Pandas Series báo lỗi tương tự: <code>The truth value of a Series is ambiguous</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([3, 8])\ntry:\n    if a &gt; 5:\n        print(&quot;có&quot;)\nexcept ValueError:\n    print(&quot;ValueError&quot;)\nprint((a &gt; 5).any(), (a &gt; 5).all())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">ValueError\nTrue False\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>assert a == b</code> với hai mảng: cũng lỗi này. Dùng <code>np.array_equal(a, b)</code> hoặc <code>(a == b).all()</code>.</li>\n</ul>\n"
 },
 {
  "id": 245,
  "title": "<code>.all()</code> / <code>.any()</code>: hỏi cả mảng có đúng không",
  "code": [
   ".all",
   ".any"
  ],
  "text": [],
  "muc": "6.2",
  "day": 11,
  "html": "<p><code>m.all()</code> trả <code>True</code> nếu mọi phần tử đều đúng. <code>m.any()</code> trả <code>True</code> nếu có ít nhất một phần tử đúng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hay dùng trên mask: <code>(a &gt; 0).all()</code> nghĩa là &quot;mọi số đều dương&quot;.</li>\n<li>Với mảng số: 0 là sai, khác 0 là đúng.</li>\n<li>Có <code>axis=</code> để hỏi theo từng cột (<code>axis=0</code>) hay từng hàng (<code>axis=1</code>).</li>\n<li>Mảng rỗng: <code>.all()</code> là <code>True</code>, <code>.any()</code> là <code>False</code>. Hàm có sẵn <code>all()</code>, <code>any()</code> (không dấu chấm) cũng làm vậy với list.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nM = np.array([[1, 0], [3, 4]])\nprint((M &gt; 0).all(), (M &gt; 0).any())\nprint((M &gt; 0).all(axis=0), (M &gt; 0).all(axis=1))\nprint(np.array([]).all(), np.array([]).any())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">False True\n[ True False] [False  True]\nTrue False\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>all</code> (tất cả) với <code>any</code> (ít nhất một). Pandas: <code>df[&quot;c&quot;].isna().any()</code> hỏi &quot;cột có ô thiếu nào không&quot;.</li>\n</ul>\n"
 },
 {
  "id": 246,
  "title": "<code>axis=</code>: tính theo cột hay theo hàng",
  "code": [
   "axis=",
   "axis"
  ],
  "text": [
   "axis",
   "theo trục"
  ],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>axis</code> chỉ ra chiều nào bị gộp lại (hoặc bị thay đổi) khi tính.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>M.sum(axis=0)</code></td>\n<td class=\"w\">gộp các hàng: một kết quả cho mỗi cột</td>\n</tr>\n<tr>\n<td><code>M.sum(axis=1)</code></td>\n<td class=\"w\">gộp các cột: một kết quả cho mỗi hàng</td>\n</tr>\n<tr>\n<td class=\"w\"><code>np.concatenate(..., axis=1)</code></td>\n<td class=\"w\">ghép theo chiều cột (thêm cột)</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.drop(..., axis=1)</code></td>\n<td class=\"w\">pandas: thao tác trên cột</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>axis=k</code>: chiều thứ k bị gộp và biến mất khỏi shape. <code>(2, 3)</code> với <code>axis=0</code> còn <code>(3,)</code>.</li>\n<li>Không ghi <code>axis</code> thì tính trên cả mảng, ra một số. <code>axis=-1</code> là chiều cuối.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nM = np.array([[1, 2, 3], [4, 5, 6]])\nprint(M.sum(), M.sum(axis=0), M.sum(axis=1))\nprint(M.sum(axis=0).shape, M.sum(axis=-1))\ntry:\n    M.sum(axis=2)\nexcept np.exceptions.AxisError:\n    print(&quot;AxisError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">21 [5 7 9] [ 6 15]\n(3,) [ 6 15]\nAxisError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>axis=0</code> là &quot;theo hàng&quot;. Mẹo: <code>axis=0</code> cho số kết quả bằng số cột.</li>\n</ul>\n"
 },
 {
  "id": 247,
  "title": "<code>keepdims=True</code>: giữ lại chiều vừa gộp",
  "code": [
   "keepdims=",
   "keepdims"
  ],
  "text": [
   "keepdims"
  ],
  "muc": "6.4",
  "day": 11,
  "html": "<p><code>keepdims=True</code> làm kết quả của <code>sum</code>, <code>mean</code>... giữ chiều vừa bị gộp với độ dài 1, thay vì xoá nó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>M</code> shape <code>(2, 3)</code>: <code>M.mean(axis=1)</code> ra <code>(2,)</code>, thêm <code>keepdims=True</code> thì ra <code>(2, 1)</code>, tức một cột.</li>\n<li>Dùng khi lấy <code>M</code> trừ (hay chia) cho kết quả đó theo từng hàng: <code>(2, 3)</code> với <code>(2, 1)</code> khớp nhau nhờ broadcasting.</li>\n<li>Thiếu <code>keepdims</code>, <code>(2, 3)</code> với <code>(2,)</code> thì lỗi. Với ma trận vuông thì không lỗi mà trừ nhầm theo cột.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nM = np.array([[1, 2, 3], [4, 5, 6]])\nm1 = M.mean(axis=1)\nm2 = M.mean(axis=1, keepdims=True)\nprint(m1.shape, m2.shape)\nprint(M - m2)\ntry:\n    M - m1\nexcept ValueError:\n    print(&quot;ValueError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">(2,) (2, 1)\n[[-1.  0.  1.]\n [-1.  0.  1.]]\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>keepdims=True</code> khi trừ trung bình của từng hàng: lỗi, hoặc ra số sai mà không báo gì (ma trận vuông).</li>\n</ul>\n"
 },
 {
  "id": 248,
  "title": "<code>.sum()</code>: tính tổng (và đếm True)",
  "code": [
   ".sum",
   "np.sum"
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>.sum()</code> cộng các phần tử lại. Trên mask <code>True</code>/<code>False</code> nó trở thành phép đếm.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>a.sum()</code></td>\n<td class=\"w\">tổng mọi phần tử, ra một số</td>\n</tr>\n<tr>\n<td><code>M.sum(axis=0)</code></td>\n<td>tổng từng cột</td>\n</tr>\n<tr>\n<td><code>(a &gt; 5).sum()</code></td>\n<td class=\"w\">đếm số phần tử thỏa (<code>True</code> là 1)</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.sum()</code> (pandas)</td>\n<td class=\"w\">tổng từng cột, bỏ qua <code>NaN</code></td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>np.sum(a)</code> giống <code>a.sum()</code>. Không sửa mảng, trả về số hoặc mảng mới.</li>\n<li>NumPy gặp <code>nan</code> thì tổng là <code>nan</code>. Pandas thì bỏ qua ô <code>NaN</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nimport pandas as pd\na = np.array([4, 7, 9])\nprint(a.sum(), np.sum(a), (a &gt; 5).sum())\nprint(np.array([[1, 2], [3, 4]]).sum(axis=0))\nb = [1, np.nan]\nprint(np.array(b).sum(), pd.Series(b).sum())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">20 20 2\n[4 6]\nnan 1.0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>len(a &gt; 5)</code> để đếm: ra số phần tử cả mảng (3), không phải số <code>True</code> (2).</li>\n</ul>\n"
 },
 {
  "id": 249,
  "title": "<code>.mean()</code>: trung bình (và tỷ lệ)",
  "code": [
   ".mean",
   "np.mean"
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>.mean()</code> là tổng chia số phần tử. Trên mask <code>True</code>/<code>False</code> nó cho tỷ lệ phần tử thỏa.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>a.mean()</code></td>\n<td class=\"w\">trung bình mọi phần tử</td>\n</tr>\n<tr>\n<td><code>M.mean(axis=0)</code></td>\n<td class=\"w\">trung bình từng cột</td>\n</tr>\n<tr>\n<td class=\"w\"><code>(a &gt; 3).mean()</code></td>\n<td class=\"w\">tỷ lệ phần tử thỏa</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df[&quot;c&quot;].mean()</code> (pandas)</td>\n<td class=\"w\">trung bình, bỏ qua <code>NaN</code></td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Luôn ra số thực, kể cả khi mảng toàn số nguyên.</li>\n<li>NumPy gặp <code>nan</code> thì ra <code>nan</code> (dùng <code>np.nanmean</code>). Pandas mặc định bỏ qua <code>NaN</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nimport pandas as pd\na = np.array([2, 4, 9])\nprint(a.mean(), (a &gt; 3).mean())\nprint(np.array([[1, 2], [3, 5]]).mean(axis=0))\nb = [1.0, np.nan, 3.0]\nprint(np.mean(b), np.nanmean(b), pd.Series(b).mean())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">5.0 0.6666666666666666\n[2.  3.5]\nnan 2.0 2.0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>a.mean</code> thiếu ngoặc: bạn nhận về chính cái method, không phải con số.</li>\n</ul>\n"
 },
 {
  "id": 250,
  "title": "<code>.std()</code>: độ lệch chuẩn",
  "code": [
   ".std",
   "np.std",
   "ddof=",
   "ddof"
  ],
  "text": [
   "độ lệch chuẩn"
  ],
  "muc": "6.3",
  "day": 11,
  "html": "<p>Độ lệch chuẩn đo các số nằm cách trung bình xa đến đâu: lấy từng số trừ trung bình, bình phương, lấy trung bình, rồi lấy căn.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>NumPy mặc định chia cho n (số phần tử), tức <code>ddof=0</code>.</li>\n<li><code>ddof=1</code> thì chia cho n - 1 (độ lệch chuẩn mẫu).</li>\n<li>Pandas <code>.std()</code> mặc định chia cho n - 1. Cùng dữ liệu, NumPy và pandas ra số khác nhau.</li>\n<li>Có <code>axis=</code> như <code>sum</code>, <code>mean</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nimport pandas as pd\na = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nprint(a.mean(), a.std(), a.std(ddof=1))\nprint(pd.Series(a).std(), pd.Series(a).std(ddof=0))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">5.0 2.0 2.138089935299395\n2.138089935299395 2.0\n</code></pre>\n<p>Tính tay <code>a.std()</code>: trung bình 5, bình phương độ lệch có tổng 32, chia 8 được 4, căn ra 2.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng NumPy và pandas cho cùng số. Muốn giống nhau thì ghi rõ <code>ddof</code>.</li>\n</ul>\n"
 },
 {
  "id": 251,
  "title": "<code>.max()</code> / <code>.min()</code>: giá trị lớn nhất / nhỏ nhất",
  "code": [
   ".max",
   ".min",
   "np.max",
   "np.min"
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>a.max()</code> cho giá trị lớn nhất, <code>a.min()</code> cho giá trị nhỏ nhất của mảng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trả về giá trị, không phải vị trí. Muốn vị trí thì dùng <code>argmax</code>, <code>argmin</code>.</li>\n<li><code>axis=0</code> cho một giá trị mỗi cột, <code>axis=1</code> cho một giá trị mỗi hàng.</li>\n<li>Có <code>nan</code> thì kết quả là <code>nan</code>. Pandas thì bỏ qua <code>NaN</code>.</li>\n<li>Hàm có sẵn <code>max()</code> (không dấu chấm) không dùng được cho mảng 2 chiều: nó so các hàng với nhau nên lỗi <code>ValueError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nM = np.array([[3, 9], [7, 1]])\nprint(M.max(), M.min(), M.max(axis=0), M.min(axis=1))\nprint(np.array([1, np.nan, 5]).max())\ntry:\n    max(M)\nexcept ValueError:\n    print(&quot;ValueError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">9 1 [7 9] [3 1]\nnan\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đề hỏi &quot;hàng nào có giá trị lớn nhất&quot; mà dùng <code>max</code>: bạn chỉ có giá trị. Dùng <code>argmax</code>.</li>\n</ul>\n"
 },
 {
  "id": 252,
  "title": "<code>.argmax()</code> / <code>.argmin()</code>: vị trí của số lớn nhất / nhỏ nhất",
  "code": [
   ".argmax",
   ".argmin",
   "np.argmax",
   "np.argmin",
   "argmax",
   "argmin"
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>a.argmax()</code> trả về chỉ số (vị trí, đếm từ 0) của phần tử lớn nhất, không phải giá trị của nó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Lấy giá trị từ vị trí: <code>a[a.argmax()]</code>.</li>\n<li>Nhiều số cùng lớn nhất: lấy chỉ số đầu tiên.</li>\n<li>Mảng 2 chiều không có <code>axis</code>: đếm trên mảng duỗi phẳng. Đổi ra ô: hàng = <code>i // số_cột</code>, cột = <code>i % số_cột</code>.</li>\n<li><code>axis=0</code>: mỗi cột cho một chỉ số hàng. Pandas: <code>.idxmax()</code> cho nhãn, <code>.argmax()</code> cho vị trí.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([4, 9, 2, 9])\nprint(a.argmax(), a[a.argmax()], a.argmin())\nM = np.array([[1, 8, 3], [6, 2, 5]])\ni = M.argmax()\nprint(i, i // 3, i % 3)\nprint(M.argmax(axis=0), M.argmax(axis=1))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">1 9 2\n1 0 1\n[1 0 1] [1 0]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>argmax()</code> (chỉ số) với <code>max()</code> (giá trị). Ở trên <code>a.argmax()</code> là <code>1</code>, còn <code>a.max()</code> là <code>9</code>.</li>\n</ul>\n"
 },
 {
  "id": 253,
  "title": "<code>np.where()</code>: if-else cho từng phần tử",
  "code": [
   "np.where"
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>np.where</code> làm &quot;nếu ... thì ... không thì ...&quot; cho từng ô của mảng, không cần vòng lặp.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>np.where(đk, A, B)</code></td>\n<td class=\"w\">ô <code>True</code> lấy <code>A</code>, ô <code>False</code> lấy <code>B</code>; ra mảng mới cùng shape</td>\n</tr>\n<tr>\n<td class=\"w\"><code>np.where(đk)</code> (một đối số)</td>\n<td class=\"w\">trả về tuple các mảng chỉ số của ô <code>True</code></td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>A</code>, <code>B</code> có thể là số hoặc mảng. Mảng gốc không bị sửa.</li>\n<li>Lồng nhau để chia 3 mức. Dùng được với pandas: <code>df[&quot;muc&quot;] = np.where(df[&quot;pm25&quot;] &gt; 25, &quot;cao&quot;, &quot;thấp&quot;)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([10, 30, 50])\nprint(np.where(a &gt; 25, &quot;cao&quot;, &quot;thấp&quot;))\nprint(np.where(a &gt; 25, a, 0))\nprint(np.where(a &gt; 25))\nprint(np.where(a &gt; 40, &quot;C&quot;, np.where(a &gt; 20, &quot;B&quot;, &quot;A&quot;)))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['thấp' 'cao' 'cao']\n[ 0 30 50]\n(array([1, 2]),)\n['A' 'B' 'C']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>np.where(a &gt; 25)</code> cho các giá trị <code>[30 50]</code>. Nó cho vị trí <code>[1, 2]</code>. Muốn giá trị thì dùng <code>a[a &gt; 25]</code>.</li>\n</ul>\n"
 },
 {
  "id": 254,
  "title": "<code>np.sort()</code>: sắp xếp mảng, trả về mảng mới",
  "code": [
   "np.sort"
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>np.sort(a)</code> trả về một mảng mới đã xếp tăng dần. Mảng <code>a</code> giữ nguyên.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>a.sort()</code> (method) thì khác: sửa thẳng <code>a</code> và trả về <code>None</code>, giống <code>list.sort()</code>.</li>\n<li>Không có <code>reverse=</code>. Muốn giảm dần thì đảo kết quả: <code>np.sort(a)[::-1]</code>.</li>\n<li>Mảng 2 chiều: mặc định sắp trong từng hàng. <code>axis=0</code> thì sắp trong từng cột.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([3, 1, 2])\nprint(np.sort(a), a, np.sort(a)[::-1])\nprint(a.sort(), a)\nM = np.array([[3, 1], [2, 5]])\nprint(np.sort(M).tolist(), np.sort(M, axis=0).tolist())\ntry:\n    np.sort(a, reverse=True)\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1 2 3] [3 1 2] [3 2 1]\nNone [1 2 3]\n[[1, 3], [2, 5]] [[2, 1], [3, 5]]\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>a = a.sort()</code>: <code>a</code> thành <code>None</code>. Dùng <code>a = np.sort(a)</code> hoặc chỉ <code>a.sort()</code>.</li>\n</ul>\n"
 },
 {
  "id": 255,
  "title": "<code>np.median()</code>: trung vị",
  "code": [
   "np.median",
   ".median"
  ],
  "text": [
   "trung vị"
  ],
  "muc": "6.3",
  "day": 11,
  "html": "<p>Trung vị là số đứng giữa khi đã xếp dãy tăng dần. <code>np.median(a)</code> tính số đó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Số phần tử lẻ: lấy số chính giữa. Số phần tử chẵn: lấy trung bình hai số giữa.</li>\n<li>Kết quả là số thực. Có <code>axis=</code> như <code>mean</code>.</li>\n<li>Mảng NumPy không có method <code>.median()</code>: phải viết <code>np.median(a)</code>. Pandas thì có: <code>df[&quot;c&quot;].median()</code>.</li>\n<li>Ít bị kéo lệch bởi một số bất thường hơn <code>mean</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nimport pandas as pd\nprint(np.median([3, 1, 2]), np.median([4, 1, 3, 2]))\na = np.array([1, 2, 3, 100])\nprint(a.mean(), np.median(a), pd.Series(a).median())\ntry:\n    a.median()\nexcept AttributeError:\n    print(&quot;AttributeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">2.0 2.5\n26.5 2.5 2.5\nAttributeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên sắp xếp khi tính tay: trung vị của <code>[4, 1, 3, 2]</code> là (2 + 3) / 2 = 2.5, không phải (1 + 3) / 2.</li>\n</ul>\n"
 },
 {
  "id": 256,
  "title": "<code>np.round()</code>: làm tròn từng phần tử",
  "code": [
   "np.round",
   ".round"
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>np.round(a, k)</code> (hoặc <code>a.round(k)</code>) làm tròn mọi phần tử tới <code>k</code> chữ số sau dấu thập phân, ra mảng mới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không ghi <code>k</code> thì tròn tới hàng đơn vị nhưng vẫn là số thực: <code>2.0</code>, không phải <code>2</code>.</li>\n<li>Số nằm đúng giữa (đuôi .5) được làm tròn về số chẵn gần nhất: 2.5 thành 2, 3.5 thành 4. Hàm <code>round()</code> có sẵn của Python cũng làm vậy.</li>\n<li><code>k</code> âm thì tròn hàng chục, hàng trăm: <code>np.round(1234, -2)</code> là <code>1200</code>.</li>\n<li>Pandas: <code>df.round(2)</code>, <code>s.round(1)</code> theo cùng quy tắc.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([1.234, 2.5, 3.5, 2.51])\nprint(np.round(a, 1))\nprint(np.round(a), a.round())\nprint(np.round(1234, -2), round(2.5))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1.2 2.5 3.5 2.5]\n[1. 2. 4. 3.] [1. 2. 4. 3.]\n1200 2\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng 2.5 làm tròn thành 3. Nó thành 2 (số chẵn gần nhất).</li>\n</ul>\n"
 },
 {
  "id": 257,
  "title": "<code>np.unique()</code>: các giá trị khác nhau, đã sắp xếp",
  "code": [
   "np.unique",
   "return_counts="
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>np.unique(a)</code> trả về mảng các giá trị không trùng nhau của <code>a</code>, xếp tăng dần.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bỏ trùng và sắp xếp luôn, không giữ thứ tự xuất hiện.</li>\n<li><code>return_counts=True</code> thì trả thêm số lần xuất hiện của từng giá trị (một tuple 2 mảng).</li>\n<li>Pandas <code>s.unique()</code> thì khác: giữ thứ tự xuất hiện, không sắp xếp.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nimport pandas as pd\na = np.array([3, 1, 3, 2, 1, 3])\nprint(np.unique(a), len(np.unique(a)))\nv, c = np.unique(a, return_counts=True)\nprint(v, c)\nprint(pd.Series(a).unique())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1 2 3] 3\n[1 2 3] [2 1 3]\n[3 1 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>np.unique</code> giữ thứ tự gặp trước: <code>[3 1 2]</code>. Nó ra <code>[1 2 3]</code>.</li>\n</ul>\n"
 },
 {
  "id": 258,
  "title": "<code>np.sqrt()</code>, <code>np.abs()</code>: hàm toán áp lên từng phần tử",
  "code": [
   "np.sqrt",
   "np.abs",
   "np.exp",
   "np.log"
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p>Các hàm toán của NumPy nhận cả mảng và tính cho từng ô, trả về mảng cùng shape.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>np.sqrt</code> căn bậc hai, <code>np.abs</code> trị tuyệt đối, <code>np.exp</code> lũy thừa của e, <code>np.log</code> logarit tự nhiên.</li>\n<li>Nhận được số, list hoặc mảng. Không cần vòng lặp.</li>\n<li><code>math.sqrt</code> chỉ nhận một số. Đưa mảng nhiều phần tử vào thì lỗi <code>TypeError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nimport math\na = np.array([1, 4, 9])\nprint(np.sqrt(a), np.abs(np.array([-2, 3])))\nprint(np.round(np.log(np.exp(2)), 6))\ntry:\n    math.sqrt(a)\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1. 2. 3.] [2 3]\n2.0\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>math.sqrt</code> hay <code>abs</code> trong vòng lặp cho từng phần tử khi đề yêu cầu không dùng vòng lặp. Dùng <code>np.sqrt(a)</code>.</li>\n</ul>\n"
 },
 {
  "id": 259,
  "title": "<code>np.dot()</code>: tích vô hướng, nhân ma trận",
  "code": [
   "np.dot",
   ".dot"
  ],
  "text": [
   "tích vô hướng",
   "nhân ma trận"
  ],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>np.dot(x, y)</code> nhân từng cặp rồi cộng lại (tích vô hướng). Với ma trận, nó là phép nhân ma trận. <code>x @ y</code> làm cùng việc.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Hai mảng 1 chiều cùng độ dài: <code>[1, 2, 3]</code> với <code>[10, 20, 30]</code> cho 1·10 + 2·20 + 3·30 = 140.</li>\n<li>Hai ma trận: ô (i, j) là tích vô hướng hàng i bên trái với cột j bên phải. Số cột bên trái phải bằng số hàng bên phải.</li>\n<li>Khác <code>x * y</code>: <code>*</code> chỉ nhân từng cặp, không cộng.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nx = np.array([1, 2, 3])\ny = np.array([10, 20, 30])\nprint(np.dot(x, y), x @ y, x * y)\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[1, 0], [0, 2]])\nprint((A @ B).tolist(), (A * B).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">140 140 [10 40 90]\n[[1, 4], [3, 8]] [[1, 0], [0, 8]]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>A * B</code> (nhân từng ô) với <code>A @ B</code> (nhân ma trận). Ở trên hai kết quả khác nhau.</li>\n</ul>\n"
 },
 {
  "id": 260,
  "title": "element-wise: phép toán từng phần tử",
  "code": [],
  "text": [
   "element-wise",
   "phép toán từng phần tử"
  ],
  "muc": "6.3",
  "day": 11,
  "html": "<p>Element-wise nghĩa là &quot;theo từng phần tử&quot;: phép tính trên hai mảng được làm cho từng cặp ô cùng vị trí.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>a + b</code>, <code>a * b</code>, <code>a ** 2</code>, <code>a &gt; 3</code> trên mảng: ra mảng mới cùng shape.</li>\n<li>Hai mảng phải cùng shape, hoặc khớp nhau theo broadcasting. Không thì lỗi <code>ValueError</code>.</li>\n<li><code>/</code> luôn ra số thực. <code>//</code> là chia lấy phần nguyên.</li>\n<li>Với list thì khác: <code>+</code> là nối, <code>* 2</code> là lặp, <code>** 2</code> thì lỗi.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nx = np.array([1, 2, 3])\ny = np.array([10, 20, 30])\nprint(x + y, x * y, x ** 2)\nprint(y / x, y // x, x &gt; 1)\ntry:\n    [1, 2] ** 2\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[11 22 33] [10 40 90] [1 4 9]\n[10. 10. 10.] [10 10 10] [False  True  True]\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Cộng hai mảng dài khác nhau (3 và 2 phần tử): lỗi <code>ValueError</code>, không phải nối.</li>\n</ul>\n"
 },
 {
  "id": 261,
  "title": "vectorization: tính trên cả mảng, không vòng lặp",
  "code": [],
  "text": [
   "vectorization",
   "vectorized",
   "vector hóa",
   "vector hoá"
  ],
  "muc": "6.3",
  "day": 11,
  "html": "<p>Vectorization là viết một biểu thức cho cả mảng thay vì viết <code>for</code> đi qua từng phần tử. NumPy tự chạy vòng lặp bên trong (viết bằng C) nên nhanh hơn nhiều.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phép tính từng phần tử: viết thẳng <code>pm * 2</code>, <code>pm &gt; 25</code>, <code>np.sqrt(pm)</code>.</li>\n<li><code>if/else</code> từng phần tử: <code>np.where</code>. Lọc: mask <code>pm[pm &gt; 25]</code>. Đếm: <code>(pm &gt; 25).sum()</code>.</li>\n<li>Theo cột, theo hàng: các hàm có <code>axis=</code> và broadcasting.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\npm = np.array([12.5, 30.0, 41.8])\nout = []\nfor v in pm:\n    out.append(v * 2)\nprint(np.array_equal(np.array(out), pm * 2))\nprint((pm &gt; 25).sum(), np.where(pm &gt; 25, &quot;cao&quot;, &quot;thấp&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True\n2 ['thấp' 'cao' 'cao']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đề ghi &quot;không dùng vòng lặp&quot; mà bạn viết <code>for</code>: mất điểm dù kết quả đúng.</li>\n</ul>\n"
 },
 {
  "id": 262,
  "title": "broadcasting: tính giữa hai mảng khác shape",
  "code": [],
  "text": [
   "broadcasting",
   "broadcast"
  ],
  "muc": "6.4",
  "day": 11,
  "html": "<p>Broadcasting là cách NumPy tự &quot;lặp lại&quot; mảng nhỏ cho khớp mảng lớn khi tính, ví dụ cộng một hàng vào mọi hàng của ma trận.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bước 1: viết hai shape canh lề phải. Mảng ít chiều hơn được thêm 1 vào bên trái: <code>(3,)</code> cạnh <code>(2, 3)</code> thành <code>(1, 3)</code>.</li>\n<li>Bước 2: so từng cặp từ phải sang trái. Bằng nhau: khớp. Một bên là 1: bên đó được lặp. Khác nhau và không có 1: lỗi <code>ValueError</code>.</li>\n<li>Shape kết quả: mỗi cặp lấy số lớn hơn. Một số đơn (như <code>10</code>) khớp với mọi shape.</li>\n<li>So từ phải vì số bên phải là số cột: vector <code>(3,)</code> được coi là một hàng 3 số.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nX = np.array([[1, 2, 3], [4, 5, 6]])\nprint(X + np.array([10, 20, 30]))\nprint(X + np.array([[100], [200]]))\ntry:\n    X + np.array([1, 2])\nexcept ValueError:\n    print(&quot;ValueError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[11 22 33]\n [14 25 36]]\n[[101 102 103]\n [204 205 206]]\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So shape từ trái sang. <code>(2, 3)</code> với <code>(2,)</code> không khớp: 3 với 2 khác nhau. Muốn cộng mỗi hàng một số thì dùng shape <code>(2, 1)</code>.</li>\n</ul>\n"
 },
 {
  "id": 263,
  "title": "view: mảng con dùng chung dữ liệu với mảng gốc",
  "code": [
   "np.shares_memory"
  ],
  "text": [
   "view"
  ],
  "muc": "6.5",
  "day": 11,
  "html": "<p>View là một &quot;cửa sổ&quot; nhìn vào dữ liệu của mảng gốc, không chép số nào ra. Sửa qua view là sửa luôn mảng gốc.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Slicing (<code>a[1:3]</code>, <code>A[0]</code>, <code>A[:, 1]</code>), <code>reshape</code>, <code>.T</code> cho view.</li>\n<li>Fancy indexing (<code>a[[1, 2]]</code>) và mask (<code>a[a &gt; 2]</code>) khi đọc ra thì cho bản sao.</li>\n<li>Khác list: cắt list (<code>L[0:2]</code>) tạo bản sao.</li>\n<li>Muốn tách hẳn khỏi gốc: thêm <code>.copy()</code>. <code>np.shares_memory(x, y)</code> hỏi hai mảng có chung dữ liệu không.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.arange(5)\nv = a[1:3]\nc = a[1:3].copy()\nv[0] = 100\nc[1] = -1\nprint(a, np.shares_memory(a, v), np.shares_memory(a, c))\nL = [0, 1, 2]\ns = L[0:2]\ns[0] = 9\nprint(L)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[  0 100   2   3   4] True False\n[0, 1, 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quen list nên tưởng <code>v = a[1:3]</code> là bản sao, rồi ghi <code>a</code> không đổi sau <code>v[0] = 100</code>.</li>\n</ul>\n"
 },
 {
  "id": 264,
  "title": "<code>np.hstack()</code> / <code>np.vstack()</code>: ghép ngang / ghép dọc",
  "code": [
   "np.hstack",
   "np.vstack",
   "hstack",
   "vstack"
  ],
  "text": [],
  "muc": "6.6",
  "day": 11,
  "html": "<p><code>np.hstack</code> ghép các mảng theo chiều ngang (thêm cột). <code>np.vstack</code> ghép theo chiều dọc (thêm hàng). Mẹo: h là horizontal (ngang), v là vertical (dọc).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Truyền một list các mảng: <code>np.hstack([a, b])</code>, có ngoặc vuông.</li>\n<li><code>hstack</code>: số hàng phải bằng nhau. <code>vstack</code>: số cột phải bằng nhau.</li>\n<li><code>vstack</code> tự coi mảng 1 chiều là một hàng. <code>hstack</code> hai mảng 1 chiều thì nối thành một mảng dài.</li>\n<li>Trả về mảng mới, các mảng gốc không đổi.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([[1, 2], [3, 4]])\nb = np.array([[5], [6]])\nprint(np.hstack([a, b]).tolist())\nprint(np.vstack([a, [7, 8]]).shape)\nprint(np.hstack([[1, 2], [3]]))\nprint(np.vstack([[1, 2], [3, 4]]).shape)\ntry:\n    np.vstack([a, b])\nexcept ValueError:\n    print(&quot;ValueError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[1, 2, 5], [3, 4, 6]]\n(3, 2)\n[1 2 3]\n(2, 2)\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>np.hstack(a, b)</code> thiếu ngoặc vuông: lỗi <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 265,
  "title": "<code>np.concatenate()</code>: ghép mảng theo axis chọn",
  "code": [
   "np.concatenate"
  ],
  "text": [],
  "muc": "6.6",
  "day": 11,
  "html": "<p><code>np.concatenate([a, b], axis=...)</code> là cách viết chung của <code>vstack</code> và <code>hstack</code>: bạn chọn chiều để ghép.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>axis=0</code> (mặc định): ghép dọc, thêm hàng. <code>axis=1</code>: ghép ngang, thêm cột.</li>\n<li><code>axis</code> là chiều bị dài ra. Các chiều còn lại phải bằng nhau.</li>\n<li>Các mảng phải cùng số chiều. <code>concatenate</code> không tự coi mảng 1 chiều là một hàng như <code>vstack</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\np = np.array([[1, 2], [3, 4]])\nw = np.array([[5, 6]])\nprint(np.concatenate([p, w]).shape)\nprint(np.concatenate([p, p], axis=1).shape)\nprint(np.concatenate([np.array([1, 2]), np.array([3])]))\ntry:\n    np.concatenate([p, np.array([7, 8])])\nexcept ValueError:\n    print(&quot;ValueError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">(3, 2)\n(2, 4)\n[1 2 3]\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghép mảng 2 chiều với một hàng viết một lớp ngoặc <code>[7, 8]</code>: lỗi. Viết <code>[[7, 8]]</code> (shape <code>(1, 2)</code>).</li>\n</ul>\n"
 },
 {
  "id": 266,
  "title": "<code>np.stack()</code>: chồng mảng, tạo thêm một chiều mới",
  "code": [
   "np.stack",
   "stack"
  ],
  "text": [],
  "muc": "6.6",
  "day": 11,
  "html": "<p><code>np.stack([a, b])</code> không nối dài mà xếp các mảng chồng lên nhau, nên kết quả có thêm một chiều.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Các mảng phải có shape giống hệt nhau.</li>\n<li>Hai mảng <code>(3,)</code> thành <code>(2, 3)</code>. Hai mảng <code>(2, 2)</code> thành <code>(2, 2, 2)</code>. Số 2 mới ở đầu là &quot;có 2 lớp&quot;.</li>\n<li>Mặc định <code>axis=0</code>: phần tử thứ i của kết quả chính là mảng thứ i. <code>axis=1</code> thì các mảng thành các cột.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint(np.stack([a, b]).tolist())\nprint(np.stack([a, b], axis=1).tolist())\nprint(np.stack([a, b]).shape, np.hstack([a, b]).shape)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[1, 2, 3], [4, 5, 6]]\n[[1, 4], [2, 5], [3, 6]]\n(2, 3) (6,)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>stack</code> với <code>hstack</code>: <code>hstack</code> của hai mảng <code>(3,)</code> ra <code>(6,)</code>, còn <code>stack</code> ra <code>(2, 3)</code>.</li>\n</ul>\n"
 },
 {
  "id": 267,
  "title": "<code>np.nan</code>: giá trị đánh dấu &quot;thiếu dữ liệu&quot;",
  "code": [
   "np.nan",
   "nan"
  ],
  "text": [],
  "muc": "6.6",
  "day": 11,
  "html": "<p><code>np.nan</code> (not a number) là một giá trị số thực đặc biệt, dùng để đánh dấu ô thiếu hoặc không hợp lệ.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mọi so sánh với <code>nan</code> đều ra <code>False</code>, kể cả <code>np.nan == np.nan</code>. Vì vậy tìm <code>nan</code> phải dùng <code>np.isnan</code>.</li>\n<li>Phép toán có <code>nan</code> ra <code>nan</code>: <code>nan + 1</code>, <code>sum</code>, <code>mean</code>, <code>max</code>. Dùng các hàm <code>np.nanmean</code>, <code>np.nansum</code>...</li>\n<li>Chỉ mảng số thực chứa được <code>nan</code>. Gán vào mảng số nguyên thì lỗi <code>ValueError</code>.</li>\n<li>Pandas in giá trị này là <code>NaN</code>, vẫn là cùng một thứ.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nx = np.nan\nprint(x == x, x &gt; 0, x + 1)\na = np.array([1.0, np.nan])\nprint(a == np.nan, np.isnan(a))\nb = np.array([1, 2])\ntry:\n    b[0] = np.nan\nexcept ValueError as e:\n    print(&quot;ValueError:&quot;, e)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">False False nan\n[False False] [False  True]\nValueError: cannot convert float NaN to integer\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Lọc ô thiếu bằng <code>a == np.nan</code>: luôn ra toàn <code>False</code>, không tìm được ô nào.</li>\n</ul>\n"
 },
 {
  "id": 268,
  "title": "<code>np.isnan()</code>: ô nào là nan",
  "code": [
   "np.isnan",
   "math.isnan"
  ],
  "text": [],
  "muc": "6.6",
  "day": 11,
  "html": "<p><code>np.isnan(a)</code> trả về mask <code>True</code> ở những ô là <code>nan</code>, cùng shape với <code>a</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đếm số ô thiếu: <code>np.isnan(a).sum()</code>. Bỏ ô thiếu: <code>a[~np.isnan(a)]</code>.</li>\n<li>Chỉ dùng cho mảng số. Mảng chuỗi thì lỗi <code>TypeError</code>.</li>\n<li><code>math.isnan(x)</code> làm việc này cho một số. Pandas dùng <code>.isna()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nimport math\na = np.array([3.0, np.nan, 5.0, np.nan])\nm = np.isnan(a)\nprint(m, m.sum(), a[~m])\nprint(math.isnan(float(&quot;nan&quot;)))\ntry:\n    np.isnan(np.array([&quot;a&quot;]))\nexcept TypeError:\n    print(&quot;TypeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[False  True False  True] 2 [3. 5.]\nTrue\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>np.isnan</code> bắt được cả <code>-999</code> hay chuỗi rỗng. Nó chỉ bắt <code>nan</code>.</li>\n</ul>\n"
 },
 {
  "id": 269,
  "title": "<code>np.isfinite()</code>: ô nào là số bình thường",
  "code": [
   "np.isfinite",
   "np.inf"
  ],
  "text": [],
  "muc": "6.6",
  "day": 11,
  "html": "<p><code>np.isfinite(a)</code> trả <code>True</code> ở ô là số bình thường, <code>False</code> ở ô <code>nan</code>, <code>np.inf</code> (vô cực) hoặc <code>-np.inf</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Một lệnh loại được cả <code>nan</code> lẫn vô cực.</li>\n<li><code>-999</code> vẫn là số bình thường nên là <code>True</code>. Muốn loại thì ghép thêm điều kiện: <code>np.isfinite(raw) &amp; (raw &gt;= 0)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nraw = np.array([12.5, -999, np.nan, np.inf, 28.4])\nprint(np.isfinite(raw))\nprint(np.isnan(raw))\nmask = np.isfinite(raw) &amp; (raw &gt;= 0)\nprint(raw[mask])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[ True  True False False  True]\n[False False  True False False]\n[12.5 28.4]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>np.isnan</code> để làm sạch dữ liệu có <code>inf</code>: <code>inf</code> lọt qua vì nó không phải <code>nan</code>.</li>\n</ul>\n"
 },
 {
  "id": 270,
  "title": "<code>np.nanmean()</code>: trung bình bỏ qua nan",
  "code": [
   "np.nanmean",
   "np.nansum",
   "np.nanmax",
   "np.nanmin"
  ],
  "text": [],
  "muc": "6.6",
  "day": 11,
  "html": "<p><code>np.nanmean(a)</code> tính trung bình nhưng bỏ qua các ô <code>nan</code>. Tương tự có <code>np.nansum</code>, <code>np.nanmax</code>, <code>np.nanmin</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chia cho số ô không phải <code>nan</code>: <code>[10, nan, 20]</code> cho (10 + 20) / 2 = 15.</li>\n<li><code>np.nansum</code> coi <code>nan</code> như không có, nên tổng là 30.</li>\n<li>Chỉ bỏ <code>nan</code>, không bỏ số vô lý như <code>-999</code>. Phải đổi <code>-999</code> thành <code>nan</code> trước.</li>\n<li>Có <code>axis=</code> như <code>mean</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([10.0, np.nan, 20.0])\nprint(np.mean(a), np.nanmean(a), np.nansum(a))\nraw = np.array([12.5, -999, np.nan, 28.4])\nclean = raw.copy()\nclean[clean &lt; 0] = np.nan\nprint(round(np.nanmean(raw), 2), np.nanmean(clean))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">nan 15.0 30.0\n-319.37 20.45\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>np.mean</code> khi còn <code>nan</code>: ra <code>nan</code>. Dùng <code>np.nanmean</code> khi chưa đổi <code>-999</code>: ra số âm vô lý.</li>\n</ul>\n"
 },
 {
  "id": 271,
  "title": "<code>np.nan_to_num()</code>: thay nan bằng một số",
  "code": [
   "np.nan_to_num",
   "nan="
  ],
  "text": [],
  "muc": "6.6",
  "day": 11,
  "html": "<p><code>np.nan_to_num(a, nan=giá_trị)</code> trả về mảng mới, các ô <code>nan</code> được thay bằng <code>giá_trị</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không ghi <code>nan=</code> thì thay bằng <code>0.0</code>.</li>\n<li>Không sửa <code>a</code>, ra mảng mới.</li>\n<li><code>inf</code> được thay bằng một số rất lớn.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([1.5, np.nan, 3.0])\nb = np.nan_to_num(a, nan=-1)\nprint(b, a)\nprint(np.nan_to_num(a), np.nan_to_num(a).mean())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[ 1.5 -1.   3. ] [1.5 nan 3. ]\n[1.5 0.  3. ] 1.5\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thay <code>nan</code> bằng 0 rồi tính trung bình: trung bình bị kéo xuống (1.5 thay vì 2.25). Muốn bỏ ô thiếu thì dùng <code>np.nanmean</code>.</li>\n</ul>\n"
 },
 {
  "id": 272,
  "title": "<code>.flatten()</code>: duỗi mảng thành 1 chiều",
  "code": [
   ".flatten",
   ".ravel"
  ],
  "text": [
   "duỗi phẳng"
  ],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>M.flatten()</code> trải mảng nhiều chiều thành một dãy 1 chiều.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Đọc hết hàng 0 từ trái sang phải, rồi sang hàng 1...</li>\n<li>Luôn tạo bản sao: sửa kết quả không làm đổi <code>M</code>. (<code>M.ravel()</code> cũng duỗi nhưng thường là view.)</li>\n<li>Cho cùng kết quả với <code>M.reshape(-1)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nM = np.array([[1, 2, 3], [4, 5, 6]])\nf = M.flatten()\nf[0] = 99\nprint(f, M[0, 0])\nprint(M.T.flatten())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[99  2  3  4  5  6] 1\n[1 4 2 5 3 6]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng duỗi theo cột. Muốn đọc theo cột thì chuyển vị trước: <code>M.T.flatten()</code>.</li>\n</ul>\n"
 },
 {
  "id": 273,
  "title": "<code>.tolist()</code>: đổi mảng (hoặc Series) thành list Python",
  "code": [
   ".tolist",
   "tolist"
  ],
  "text": [],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>a.tolist()</code> biến mảng NumPy (hoặc Series pandas) thành list Python thường, các số thành <code>int</code>, <code>float</code> của Python.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mảng nhiều chiều thành list lồng nhau.</li>\n<li>In ra có dấu phẩy <code>[1, 2]</code>, và so được bằng <code>==</code> cho một kết quả <code>True</code>/<code>False</code>. Vì vậy hay dùng trong <code>assert</code>.</li>\n<li>Khác <code>list(a)</code>: <code>list(a)</code> chỉ bóc một lớp và giữ số NumPy (<code>np.int64</code>).</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nM = np.array([[1, 2], [3, 4]])\nprint(M.tolist())\nprint(list(M[0]), M[0].tolist())\nprint(M.tolist() == [[1, 2], [3, 4]])\nprint(M == [[1, 2], [3, 4]])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[1, 2], [3, 4]]\n[np.int64(1), np.int64(2)] [1, 2]\nTrue\n[[ True  True]\n [ True  True]]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So mảng bằng <code>==</code> rồi đưa vào <code>if</code>/<code>assert</code>: lỗi (truth value ... ambiguous). So <code>M.tolist() == ...</code> hoặc dùng <code>np.array_equal</code>.</li>\n</ul>\n"
 },
 {
  "id": 274,
  "title": "<code>.T</code>: chuyển vị, đổi hàng thành cột",
  "code": [
   ".T"
  ],
  "text": [
   "chuyển vị"
  ],
  "muc": "6.3",
  "day": 11,
  "html": "<p><code>M.T</code> là mảng chuyển vị của <code>M</code>: hàng i của <code>M</code> thành cột i của <code>M.T</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Shape đảo ngược: <code>(2, 3)</code> thành <code>(3, 2)</code>. Ô <code>M.T[i, j]</code> chính là <code>M[j, i]</code>.</li>\n<li>Là thuộc tính, không có ngoặc. Kết quả là view.</li>\n<li>Mảng 1 chiều: <code>.T</code> không đổi gì. Muốn thành cột thì <code>a.reshape(-1, 1)</code>.</li>\n<li>Pandas <code>df.T</code>: hàng thành cột, nhãn hàng thành tên cột.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nM = np.array([[1, 2, 3], [4, 5, 6]])\nprint(M.T)\nprint(M.shape, M.T.shape, M.T[2, 0])\na = np.array([1, 2, 3])\nprint(a.T.shape, a.reshape(-1, 1).shape)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[[1 4]\n [2 5]\n [3 6]]\n(2, 3) (3, 2) 3\n(3,) (3, 1)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>a.T</code> biến mảng 1 chiều thành cột. Shape vẫn là <code>(3,)</code>.</li>\n</ul>\n"
 },
 {
  "id": 275,
  "title": "<code>np.array_equal()</code> / <code>np.allclose()</code>: so sánh hai mảng",
  "code": [
   "np.array_equal",
   "np.allclose"
  ],
  "text": [],
  "muc": "6.1",
  "day": 11,
  "html": "<p><code>a == b</code> so từng ô và ra một mảng. Hai hàm này cho một câu trả lời <code>True</code>/<code>False</code> duy nhất.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>np.array_equal(a, b)</code>: <code>True</code> khi cùng shape và mọi ô bằng nhau đúng hẳn.</li>\n<li><code>np.allclose(a, b)</code>: <code>True</code> khi mọi cặp ô gần bằng nhau (sai lệch rất nhỏ được bỏ qua).</li>\n<li>Lý do cần <code>allclose</code>: số thực có sai số làm tròn, <code>0.1 + 0.2</code> không đúng bằng <code>0.3</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\na = np.array([0.1 + 0.2, 1.0])\nb = np.array([0.3, 1.0])\nprint(a == b)\nprint(np.array_equal(a, b), np.allclose(a, b))\nprint(np.array_equal([1, 2], [1, 2, 3]))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[False  True]\nFalse True\nFalse\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>array_equal</code> để so kết quả tính toán số thực: có thể ra <code>False</code> dù đúng. Dùng <code>allclose</code>.</li>\n</ul>\n"
 },
 {
  "id": 276,
  "title": "z-score: chuẩn hóa từng cột",
  "code": [],
  "text": [
   "z-score",
   "chuẩn hóa z-score",
   "chuẩn hoá z-score"
  ],
  "muc": "6.4",
  "day": 11,
  "html": "<p>Z-score đổi mỗi giá trị thành &quot;cách trung bình bao nhiêu lần độ lệch chuẩn&quot;: <code>z = (x - trung bình) / độ lệch chuẩn</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Theo cột: <code>mu = X.mean(axis=0)</code>, <code>sd = X.std(axis=0)</code>, rồi <code>(X - mu) / sd</code>. Broadcasting làm phép trừ, chia cho từng cột.</li>\n<li>Cột hằng số có <code>sd = 0</code>, chia sẽ ra <code>nan</code>. Đổi 0 thành 1 trước: <code>np.where(sd == 0, 1, sd)</code>.</li>\n<li>Sau khi chuẩn hóa, mỗi cột có trung bình 0.</li>\n</ul>\n<pre><code class=\"language-python\">import numpy as np\nX = np.array([[10, 5], [20, 5], [30, 5]])\nmu = X.mean(axis=0)\nsd = X.std(axis=0)\nZ = (X - mu) / np.where(sd == 0, 1, sd)\nprint(mu, np.round(sd, 2))\nprint(np.round(Z, 2).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[20.  5.] [8.16 0.  ]\n[[-1.22, 0.0], [0.0, 0.0], [1.22, 0.0]]\n</code></pre>\n<p>Cột 0: 10, 20, 30 có trung bình 20, độ lệch chuẩn 8.16, nên 10 thành (10 - 20) / 8.16 ≈ -1.22.</p>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>axis=1</code> (theo hàng) khi đề yêu cầu chuẩn hóa theo cột.</li>\n</ul>\n"
 },
 {
  "id": 277,
  "title": "<code>plt</code>: tên viết tắt của matplotlib.pyplot",
  "code": [
   "plt",
   "matplotlib",
   "matplotlib.pyplot",
   "matplotlib.use"
  ],
  "text": [
   "matplotlib"
  ],
  "muc": "6.7",
  "day": 11,
  "html": "<p><code>plt</code> là tên ngắn đặt cho module vẽ biểu đồ bằng dòng <code>import matplotlib.pyplot as plt</code>, giống <code>np</code> với NumPy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>matplotlib.pyplot</code> phải viết đúng. <code>plt</code> là tên tự đặt theo quy ước.</li>\n<li><code>matplotlib.use(&quot;Agg&quot;)</code> vẽ vào bộ nhớ, không mở cửa sổ. Phải gọi trước khi import <code>pyplot</code>. Máy có màn hình thì không cần.</li>\n<li>Hai kiểu viết: <code>plt.plot(...)</code> (vẽ vào khung hiện tại) hoặc <code>fig, ax = plt.subplots()</code> rồi <code>ax.plot(...)</code>. Bài dùng kiểu <code>ax</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import matplotlib\nmatplotlib.use(&quot;Agg&quot;)\nimport matplotlib.pyplot as plt\nprint(plt.__name__, matplotlib.get_backend())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">matplotlib.pyplot Agg\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>import matplotlib as plt</code> rồi gọi <code>plt.subplots()</code>: lỗi <code>AttributeError</code>, vì <code>subplots</code> nằm trong <code>matplotlib.pyplot</code>.</li>\n</ul>\n"
 },
 {
  "id": 278,
  "title": "<code>plt.subplots()</code>: tạo hình và khung vẽ",
  "code": [
   "plt.subplots",
   ".subplots",
   "figsize="
  ],
  "text": [],
  "muc": "6.7",
  "day": 11,
  "html": "<p><code>fig, ax = plt.subplots()</code> tạo một hình (<code>fig</code>) và một khung vẽ (<code>ax</code>). Mọi lệnh vẽ, đặt nhãn đều gọi qua <code>ax</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Trả về một tuple 2 phần tử, rồi unpacking gán: phần tử đầu luôn là hình, phần tử sau luôn là khung. <code>fig</code>, <code>ax</code> là tên tự đặt; cái quyết định là thứ tự.</li>\n<li><code>plt.subplots(1, 2)</code>: 1 hàng 2 khung, phần tử sau là mảng khung: <code>axes[0]</code>, <code>axes[1]</code>. Với <code>(2, 2)</code> thì <code>axes[0, 1]</code>.</li>\n<li><code>figsize=(rộng, cao)</code> đặt kích thước hình (đơn vị inch).</li>\n</ul>\n<pre><code class=\"language-python\">import matplotlib\nmatplotlib.use(&quot;Agg&quot;)\nimport matplotlib.pyplot as plt\nr = plt.subplots()\nprint(type(r).__name__, len(r))\nfig, axes = plt.subplots(1, 2, figsize=(6, 3))\ntry:\n    axes.plot([1, 2])\nexcept AttributeError:\n    print(&quot;AttributeError:&quot;, axes.shape)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">tuple 2\nAttributeError: (2,)\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tạo nhiều khung rồi gọi <code>axes.plot(...)</code>: lỗi <code>AttributeError</code> vì <code>axes</code> là mảng. Phải chọn khung: <code>axes[0].plot(...)</code>.</li>\n</ul>\n"
 },
 {
  "id": 279,
  "title": "<code>.plot()</code>: vẽ đường nối các điểm",
  "code": [
   ".plot",
   "marker=",
   "linestyle="
  ],
  "text": [],
  "muc": "6.7",
  "day": 11,
  "html": "<p><code>ax.plot(x, y)</code> vẽ các điểm (x, y) rồi nối chúng bằng đường thẳng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhận theo vị trí: cái thứ nhất là trục ngang, cái thứ hai là trục dọc. Hai dãy phải dài bằng nhau.</li>\n<li>Chỉ đưa một dãy: <code>ax.plot(y)</code>, trục ngang tự là 0, 1, 2...</li>\n<li><code>marker=&quot;o&quot;</code> chấm tròn ở mỗi điểm, <code>linestyle=&quot;--&quot;</code> nét đứt, <code>color=&quot;r&quot;</code> màu đỏ, <code>label=</code> tên trong chú thích. Đây là tên tham số có sẵn.</li>\n<li>Gọi <code>plot</code> nhiều lần trên cùng <code>ax</code> thì có nhiều đường trên cùng hình. Pandas có <code>df.plot()</code> riêng.</li>\n</ul>\n<pre><code class=\"language-python\">import matplotlib\nmatplotlib.use(&quot;Agg&quot;)\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nlines = ax.plot([5, 7, 6], marker=&quot;o&quot;)\nprint(lines[0].get_xdata())\ntry:\n    ax.plot([1, 2], [3, 4, 5])\nexcept ValueError:\n    print(&quot;ValueError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[0. 1. 2.]\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đảo chỗ <code>ax.plot(pm, hours)</code>: hai trục đổi vai, hình sai mà không báo lỗi.</li>\n</ul>\n"
 },
 {
  "id": 280,
  "title": "<code>.set_title()</code> / <code>.set_xlabel()</code> / <code>.set_ylabel()</code>: tiêu đề và tên trục",
  "code": [
   ".set_title",
   ".set_xlabel",
   ".set_ylabel",
   "plt.title",
   "plt.xlabel",
   "plt.ylabel"
  ],
  "text": [],
  "muc": "6.7",
  "day": 11,
  "html": "<p>Ba method này đặt tiêu đề của khung vẽ, tên trục ngang và tên trục dọc.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Kiểu <code>ax</code> có tiền tố <code>set_</code>: <code>ax.set_title(&quot;...&quot;)</code>, <code>ax.set_xlabel(&quot;...&quot;)</code>, <code>ax.set_ylabel(&quot;...&quot;)</code>.</li>\n<li>Kiểu <code>plt</code> thì không có <code>set_</code>: <code>plt.title</code>, <code>plt.xlabel</code>, <code>plt.ylabel</code>.</li>\n<li>Xem lại bằng <code>ax.get_title()</code>, <code>ax.get_xlabel()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import matplotlib\nmatplotlib.use(&quot;Agg&quot;)\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.set_title(&quot;PM2.5 theo giờ&quot;)\nax.set_xlabel(&quot;Giờ&quot;)\nprint(ax.get_title(), &quot;|&quot;, ax.get_xlabel())\ntry:\n    ax.xlabel(&quot;Giờ&quot;)\nexcept AttributeError:\n    print(&quot;AttributeError&quot;)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">PM2.5 theo giờ | Giờ\nAttributeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Trộn hai kiểu: <code>ax.xlabel(...)</code> lỗi <code>AttributeError</code>, <code>ax.title(...)</code> lỗi <code>TypeError</code>. Với <code>ax</code> phải có <code>set_</code>.</li>\n</ul>\n"
 },
 {
  "id": 281,
  "title": "<code>.legend()</code>: hiện khung chú thích",
  "code": [
   ".legend",
   "label="
  ],
  "text": [],
  "muc": "6.7",
  "day": 11,
  "html": "<p><code>ax.legend()</code> hiện khung chú thích, mỗi dòng là tên của một đường đã vẽ.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Tên lấy từ <code>label=</code> trong các lệnh vẽ. Đường không có <code>label</code> thì không có mặt trong chú thích.</li>\n<li>Gọi sau các lệnh vẽ. Quên gọi thì <code>label</code> không hiện ở đâu cả.</li>\n</ul>\n<pre><code class=\"language-python\">import matplotlib\nmatplotlib.use(&quot;Agg&quot;)\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.plot([1, 2], label=&quot;PM2.5&quot;)\nax.plot([2, 1])\nprint(ax.get_legend())\nleg = ax.legend()\nprint([t.get_text() for t in leg.get_texts()])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">None\n['PM2.5']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi <code>label=</code> mà quên <code>ax.legend()</code>: hình không có chú thích.</li>\n</ul>\n"
 },
 {
  "id": 282,
  "title": "<code>plt.show()</code>: hiện hình; <code>.savefig()</code>, <code>plt.close()</code>",
  "code": [
   "plt.show",
   ".savefig",
   "plt.close",
   "dpi="
  ],
  "text": [],
  "muc": "6.7",
  "day": 11,
  "html": "<p><code>plt.show()</code> mở cửa sổ hiện các hình đã vẽ. <code>fig.savefig(...)</code> lưu hình ra file. <code>plt.close(...)</code> đóng hình để giải phóng bộ nhớ.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chạy script: chương trình dừng ở <code>plt.show()</code> cho tới khi bạn đóng cửa sổ. Jupyter tự hiện hình.</li>\n<li><code>fig.savefig(&quot;pm25.png&quot;, dpi=300)</code>: đuôi file quyết định định dạng, <code>dpi</code> là độ nét. Gọi trước <code>plt.show()</code>, vì sau đó hình có thể đã bị đóng, file lưu ra bị trắng.</li>\n<li><code>plt.close(fig)</code> đóng một hình, <code>plt.close(&quot;all&quot;)</code> đóng hết.</li>\n</ul>\n<pre><code class=\"language-python\">import os, tempfile\nimport matplotlib\nmatplotlib.use(&quot;Agg&quot;)\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\npath = os.path.join(tempfile.gettempdir(), &quot;g4_demo.png&quot;)\nfig.savefig(path, dpi=50)\nprint(os.path.exists(path), plt.get_fignums())\nplt.close(fig)\nprint(plt.get_fignums())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">True [1]\n[]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>savefig</code> sau <code>plt.show()</code>: file ảnh có thể trắng trơn.</li>\n</ul>\n"
 },
 {
  "id": 283,
  "title": "Các kiểu biểu đồ khác: bar, scatter, hist, axhline",
  "code": [
   ".bar",
   ".barh",
   ".scatter",
   ".hist",
   ".boxplot",
   ".axhline",
   "bins="
  ],
  "text": [],
  "muc": "6.7",
  "day": 11,
  "html": "<p>Ngoài <code>ax.plot</code> (đường), khung vẽ <code>ax</code> có các lệnh vẽ khác:</p>\n<table>\n<thead>\n<tr>\n<th>Lệnh</th>\n<th>Vẽ gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><code>ax.bar(x, h)</code></td>\n<td class=\"w\">cột đứng: <code>x</code> là nhãn hoặc vị trí, <code>h</code> là chiều cao</td>\n</tr>\n<tr>\n<td><code>ax.barh(y, w)</code></td>\n<td>cột nằm ngang</td>\n</tr>\n<tr>\n<td><code>ax.scatter(x, y)</code></td>\n<td class=\"w\">các điểm rời, không nối</td>\n</tr>\n<tr>\n<td class=\"w\"><code>ax.hist(v, bins=3)</code></td>\n<td class=\"w\">chia <code>v</code> thành 3 khoảng, vẽ số giá trị mỗi khoảng</td>\n</tr>\n<tr>\n<td><code>ax.boxplot(v)</code></td>\n<td class=\"w\">hộp: trung vị và các tứ phân vị</td>\n</tr>\n<tr>\n<td><code>ax.axhline(35)</code></td>\n<td class=\"w\">một đường nằm ngang tại y = 35</td>\n</tr>\n</tbody>\n</table>\n<pre><code class=\"language-python\">import matplotlib\nmatplotlib.use(&quot;Agg&quot;)\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nn, edges, _ = ax.hist([1, 2, 2, 3, 3, 3], bins=3)\nprint(n, len(ax.bar([&quot;A&quot;, &quot;B&quot;], [3, 5])))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1. 2. 3.] 2\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm <code>bar</code> với <code>hist</code>: <code>bar</code> vẽ chiều cao bạn đưa vào, <code>hist</code> tự đếm số giá trị rơi vào từng khoảng.</li>\n</ul>\n"
 },
 {
  "id": 284,
  "title": "<code>pd</code>: tên viết tắt của thư viện pandas",
  "code": [
   "pd",
   "pandas"
  ],
  "text": [
   "pandas"
  ],
  "muc": "7",
  "day": 12,
  "html": "<p><code>pd</code> là tên ngắn mà bạn đặt cho thư viện pandas lúc import. Pandas dùng để làm việc với dữ liệu dạng bảng, giống Excel.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>import pandas as pd</code> nghĩa là: nạp thư viện <code>pandas</code>, rồi gọi nó bằng tên <code>pd</code>.</li>\n<li><code>pandas</code> là tên thư viện, phải viết đúng. <code>pd</code> chỉ là tên tự đặt nhờ <code>as</code>, nhưng ai cũng viết <code>pd</code> nên đề cũng viết vậy.</li>\n<li>Mọi thứ của pandas đều gọi qua tên đó: <code>pd.Series</code>, <code>pd.DataFrame</code>, <code>pd.read_csv</code>.</li>\n<li>Chưa có dòng import thì gọi <code>pd</code> sẽ báo <code>NameError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as bang\nprint(bang.Series([1, 2]).tolist())\ntry:\n    pd.Series([1, 2])\nexcept NameError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2]\nNameError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>import pandas as pd</code> trong bài viết tay: mọi dòng <code>pd....</code> đều lỗi <code>NameError</code>.</li>\n<li>Viết <code>import pandas</code> (không có <code>as pd</code>) mà vẫn gọi <code>pd.Series</code>: cũng <code>NameError</code>, phải gọi <code>pandas.Series</code>.</li>\n</ul>\n"
 },
 {
  "id": 285,
  "title": "<code>pd.Series()</code>: tạo một cột dữ liệu có nhãn",
  "code": [
   "pd.Series",
   "Series"
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p><code>pd.Series(giá_trị, index=nhãn)</code> tạo một Series: một dãy giá trị, mỗi giá trị có một nhãn đi kèm. Hình dung nó là một cột Excel có tên từng hàng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không truyền <code>index=</code> thì nhãn tự là <code>0, 1, 2...</code>.</li>\n<li>Truyền <code>index=</code> thì list nhãn phải dài bằng list giá trị, lệch thì báo <code>ValueError</code>.</li>\n<li>Truyền một dict thì key thành nhãn, value thành giá trị.</li>\n<li><code>s[&quot;nhãn&quot;]</code> lấy giá trị theo nhãn. Nhãn không có thì báo <code>KeyError</code>.</li>\n<li><code>S</code> viết hoa trong <code>Series</code> là bắt buộc. <code>s</code> (tên biến) là tự đặt.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([10, 20], index=[&quot;a&quot;, &quot;b&quot;])\nprint(s[&quot;b&quot;], pd.Series({&quot;x&quot;: 1}).index.tolist())\ntry:\n    pd.Series([1, 2, 3], index=[&quot;a&quot;, &quot;b&quot;])\nexcept ValueError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">20 ['x']\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>pd.series(...)</code> chữ thường: lỗi <code>AttributeError</code>.</li>\n<li>Tưởng <code>s[0]</code> luôn lấy phần tử đầu. Khi nhãn là chữ, nên dùng <code>s.iloc[0]</code> cho chắc.</li>\n</ul>\n"
 },
 {
  "id": 286,
  "title": "<code>pd.DataFrame()</code>: tạo một bảng",
  "code": [
   "pd.DataFrame",
   "DataFrame"
  ],
  "text": [],
  "muc": "7.2",
  "day": 12,
  "html": "<p><code>pd.DataFrame(dict)</code> tạo một bảng nhiều cột. Mỗi cột là một Series, các cột dùng chung nhãn hàng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Truyền dict: key thành tên cột, value (một list) thành các giá trị của cột đó, từ trên xuống.</li>\n<li>Phần tử thứ nhất của mỗi list nằm ở hàng thứ nhất, thứ hai ở hàng thứ hai...</li>\n<li><code>index=[...]</code> đặt nhãn hàng. Không truyền thì nhãn là <code>0, 1, 2...</code>.</li>\n<li>Các list phải dài bằng nhau, lệch thì báo <code>ValueError</code>.</li>\n<li><code>D</code>, <code>F</code> viết hoa là bắt buộc. Tên cột (<code>&quot;ten&quot;</code>, <code>&quot;diem&quot;</code>) là dữ liệu tự đặt.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;ten&quot;: [&quot;An&quot;, &quot;Binh&quot;], &quot;diem&quot;: [8, 6]})\nprint(df)\ntry:\n    pd.DataFrame({&quot;a&quot;: [1, 2], &quot;b&quot;: [1]})\nexcept ValueError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">    ten  diem\n0    An     8\n1  Binh     6\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng mỗi list là một hàng. Với dict, mỗi list là một cột.</li>\n<li>Đếm cột nhãn hàng (<code>0</code>, <code>1</code> bên trái) là một cột dữ liệu. Nó không phải cột, <code>df.shape</code> không tính nó.</li>\n</ul>\n"
 },
 {
  "id": 287,
  "title": "<code>index=</code>: đặt nhãn cho các hàng",
  "code": [
   "index="
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p><code>index=</code> là tham số đặt tên (nhãn) cho từng hàng của Series hoặc DataFrame.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>pd.Series(..., index=[...])</code></td>\n<td class=\"w\">nhãn cho từng giá trị</td>\n</tr>\n<tr>\n<td class=\"w\"><code>pd.DataFrame(..., index=[...])</code></td>\n<td class=\"w\">nhãn cho từng hàng</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.pivot(index=&quot;cột&quot;, ...)</code></td>\n<td class=\"w\">cột nào làm nhãn hàng của bảng mới</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.to_csv(..., index=False)</code></td>\n<td class=\"w\">có ghi cột nhãn ra file không (xem <code>index=False</code>)</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhãn gán theo thứ tự: nhãn thứ nhất cho hàng thứ nhất.</li>\n<li>Số nhãn phải bằng số hàng, lệch thì <code>ValueError</code>.</li>\n<li><code>index=</code> là tên tham số cố định. Các nhãn bên trong là dữ liệu tự đặt.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([5, 7], index=[&quot;x&quot;, &quot;y&quot;])\nprint(s)\nprint(pd.Series([5, 7]).index.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">x    5\ny    7\ndtype: int64\n[0, 1]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>index=&quot;x&quot;</code> cho Series nhiều phần tử: lỗi <code>TypeError</code>. Phải là list nhãn, không phải một chuỗi.</li>\n</ul>\n"
 },
 {
  "id": 288,
  "title": "<code>columns=</code>: chỉ ra các cột",
  "code": [
   "columns="
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>columns=</code> là tham số nói &quot;làm việc với các cột nào&quot;. Nghĩa cụ thể tuỳ hàm.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>pd.DataFrame(list_hàng, columns=[...])</code></td>\n<td class=\"w\">đặt tên cột theo thứ tự</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.drop(columns=[...])</code></td>\n<td>xoá các cột này</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.rename(columns={&quot;cũ&quot;: &quot;mới&quot;})</code></td>\n<td class=\"w\">đổi tên cột theo dict</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.pivot(..., columns=&quot;cột&quot;)</code></td>\n<td class=\"w\">giá trị của cột này thành tên cột mới</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>columns=</code> luôn nói về cột, không bao giờ về hàng.</li>\n<li>Với <code>drop</code> và <code>rename</code>, kết quả là bảng mới. Bảng cũ không đổi nếu bạn không gán lại.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame([[1, 2], [3, 4]], columns=[&quot;a&quot;, &quot;b&quot;])\nprint(df.drop(columns=[&quot;a&quot;]).columns.tolist())\nprint(df.rename(columns={&quot;b&quot;: &quot;B&quot;}).columns.tolist())\nprint(df.columns.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['b']\n['a', 'B']\n['a', 'b']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>df.drop(&quot;a&quot;)</code> mà không có <code>columns=</code>: pandas tìm hàng có nhãn <code>&quot;a&quot;</code>, không thấy nên báo <code>KeyError</code>.</li>\n</ul>\n"
 },
 {
  "id": 289,
  "title": "<code>.index</code>: các nhãn hàng",
  "code": [
   ".index",
   "Index",
   "RangeIndex"
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p><code>.index</code> là thuộc tính chứa nhãn của các hàng (với Series là nhãn của các giá trị).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Là thuộc tính nên không có ngoặc: viết <code>df.index</code>, không phải <code>df.index()</code>.</li>\n<li>In ra có dạng <code>Index([...], dtype='object')</code> nếu nhãn là chữ, hoặc <code>RangeIndex(start=0, stop=3, step=1)</code> nếu nhãn tự sinh 0, 1, 2.</li>\n<li>Muốn một list thường thì thêm <code>.tolist()</code>.</li>\n<li>Sau khi lọc hay sắp xếp, nhãn đi theo hàng của nó, không đánh số lại.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;v&quot;: [30, 10, 20]})\nprint(df.index)\nprint(df.sort_values(&quot;v&quot;).index.tolist())\nprint(df[df[&quot;v&quot;] &gt; 15].index.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">RangeIndex(start=0, stop=3, step=1)\n[1, 2, 0]\n[0, 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm với <code>list.index(x)</code> (có ngoặc, tìm vị trí của <code>x</code> trong list). <code>df.index</code> không có ngoặc, là nhãn hàng.</li>\n<li>Tưởng sau khi lọc thì nhãn thành 0, 1. Nhãn cũ được giữ, muốn đánh lại thì dùng <code>reset_index(drop=True)</code>.</li>\n</ul>\n"
 },
 {
  "id": 290,
  "title": "<code>.columns</code>: tên các cột",
  "code": [
   ".columns"
  ],
  "text": [],
  "muc": "7.2",
  "day": 12,
  "html": "<p><code>df.columns</code> là thuộc tính chứa tên các cột của bảng, theo thứ tự từ trái sang phải.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không có ngoặc: <code>df.columns</code>, không phải <code>df.columns()</code>.</li>\n<li>In ra là một <code>Index([...])</code>. Thêm <code>.tolist()</code> để được list thường.</li>\n<li>Gán cả list mới cho nó thì đổi tên mọi cột cùng lúc. Số tên phải bằng số cột.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1], &quot;b&quot;: [2]})\nprint(df.columns.tolist())\ndf.columns = [&quot;x&quot;, &quot;y&quot;]\nprint(df.columns.tolist())\ntry:\n    df.columns()\nexcept TypeError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['a', 'b']\n['x', 'y']\nTypeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>df.columns()</code>: lỗi <code>TypeError</code> vì <code>Index</code> không gọi được như hàm.</li>\n<li>Gán list có số tên khác số cột: lỗi <code>ValueError</code>.</li>\n</ul>\n"
 },
 {
  "id": 291,
  "title": "<code>.values</code>: lấy phần giá trị, bỏ nhãn",
  "code": [
   ".values"
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p><code>s.values</code> hoặc <code>df.values</code> (không có ngoặc) cho phần giá trị dưới dạng mảng NumPy, bỏ hết nhãn.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>s.values</code> (Series)</td>\n<td class=\"w\">mảng 1 chiều các giá trị</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.values</code> (DataFrame)</td>\n<td class=\"w\">mảng 2 chiều, mỗi hàng một dòng</td>\n</tr>\n<tr>\n<td class=\"w\"><code>d.values()</code> (dict, có ngoặc)</td>\n<td class=\"w\">các value của dict, là chuyện khác</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Là thuộc tính nên không có ngoặc khi dùng với pandas.</li>\n<li>Mảng NumPy in ra không có dấu phẩy: <code>[10 20]</code>. Muốn list thì dùng <code>.tolist()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([10, 20], index=[&quot;a&quot;, &quot;b&quot;])\nprint(s.values, type(s.values).__name__)\nprint(s.values.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[10 20] ndarray\n[10, 20]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>s.values()</code> có ngoặc: lỗi <code>TypeError</code>, vì mảng không gọi được như hàm.</li>\n</ul>\n"
 },
 {
  "id": 292,
  "title": "<code>.head()</code>: lấy vài hàng đầu",
  "code": [
   ".head"
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p><code>df.head(n)</code> cho <code>n</code> hàng đầu tiên của bảng (hoặc <code>n</code> phần tử đầu của Series). Dùng để xem nhanh dữ liệu.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không ghi <code>n</code> thì mặc định là 5.</li>\n<li>Lấy theo vị trí đang đứng, không sắp xếp gì. <code>head(2)</code> không phải &quot;2 giá trị lớn nhất&quot;.</li>\n<li><code>n</code> lớn hơn số hàng thì trả hết, không lỗi.</li>\n<li>Trả về bảng mới, bảng gốc không đổi.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([3, 9, 1], index=[&quot;a&quot;, &quot;b&quot;, &quot;c&quot;])\nprint(s.head(2).tolist())\nprint(s.head(10).tolist())\nprint(s.sort_values(ascending=False).head(2).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[3, 9]\n[3, 9, 1]\n[9, 3]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>head(2)</code> là 2 số lớn nhất. Phải sắp trước: <code>sort_values(ascending=False).head(2)</code>.</li>\n</ul>\n"
 },
 {
  "id": 293,
  "title": "<code>.tail()</code>: lấy vài hàng cuối",
  "code": [
   ".tail"
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p><code>df.tail(n)</code> cho <code>n</code> hàng cuối cùng, giữ nguyên thứ tự từ trên xuống (không đảo ngược).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không ghi <code>n</code> thì mặc định là 5.</li>\n<li>Lấy theo vị trí hiện tại. Thứ tự trong kết quả vẫn từ trên xuống như bảng gốc.</li>\n<li><code>n</code> lớn hơn số hàng thì trả hết.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([3, 9, 1], index=[&quot;a&quot;, &quot;b&quot;, &quot;c&quot;])\nprint(s.tail(2).tolist())\nprint(s.tail(2).index.tolist())\nprint(s.tail(1).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[9, 1]\n['b', 'c']\n[1]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>tail(2)</code> in hàng cuối trước. Kết quả là <code>[9, 1]</code>, không phải <code>[1, 9]</code>.</li>\n</ul>\n"
 },
 {
  "id": 294,
  "title": "<code>.info()</code>: in tóm tắt cấu trúc bảng",
  "code": [
   ".info"
  ],
  "text": [],
  "muc": "7.2",
  "day": 12,
  "html": "<p><code>df.info()</code> in ra số hàng, tên từng cột, số ô có dữ liệu (<code>non-null</code>) và kiểu của từng cột.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>info()</code> tự in rồi trả về <code>None</code>. Gọi thẳng <code>df.info()</code>, không cần <code>print</code>.</li>\n<li><code>Non-Null Count</code> là số ô không thiếu. Nhỏ hơn số hàng nghĩa là cột đó có ô <code>NaN</code>.</li>\n<li><code>Dtype</code> cho biết kiểu: <code>int64</code> số nguyên, <code>float64</code> số thực, <code>object</code> thường là chuỗi.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1.5, None, 3.0]})\nkq = df.info()\nprint(kq)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">&lt;class 'pandas.core.frame.DataFrame'&gt;\nRangeIndex: 3 entries, 0 to 2\nData columns (total 1 columns):\n #   Column  Non-Null Count  Dtype\n---  ------  --------------  -----\n 0   a       2 non-null      float64\ndtypes: float64(1)\nmemory usage: 156.0 bytes\nNone\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>print(df.info())</code>: in bảng tóm tắt rồi in thêm một dòng <code>None</code>.</li>\n</ul>\n"
 },
 {
  "id": 295,
  "title": "<code>.describe()</code>: thống kê nhanh các cột số",
  "code": [
   ".describe"
  ],
  "text": [],
  "muc": "7.2",
  "day": 12,
  "html": "<p><code>df.describe()</code> tính sẵn 8 con số cho mỗi cột số: <code>count</code>, <code>mean</code>, <code>std</code>, <code>min</code>, <code>25%</code>, <code>50%</code>, <code>75%</code>, <code>max</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chỉ lấy các cột số. Cột chữ bị bỏ qua (khi bảng có ít nhất một cột số).</li>\n<li><code>count</code> chỉ đếm ô có dữ liệu, không đếm <code>NaN</code>.</li>\n<li><code>std</code> là độ lệch chuẩn mẫu (chia cho <code>count - 1</code>).</li>\n<li><code>50%</code> là trung vị. Mọi số in dạng số thực.</li>\n<li>Trả về một DataFrame mới, nhãn hàng là <code>count</code>, <code>mean</code>...</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;ten&quot;: [&quot;A&quot;, &quot;B&quot;, &quot;C&quot;], &quot;v&quot;: [1, 2, 6]})\nprint(df.describe().loc[[&quot;count&quot;, &quot;mean&quot;, &quot;50%&quot;]])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">         v\ncount  3.0\nmean   3.0\n50%    2.0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tìm cột <code>ten</code> trong kết quả: không có, vì nó là cột chữ.</li>\n</ul>\n"
 },
 {
  "id": 296,
  "title": "<code>.dtypes</code>: kiểu dữ liệu của từng cột",
  "code": [
   ".dtypes"
  ],
  "text": [],
  "muc": "7.2",
  "day": 12,
  "html": "<p><code>df.dtypes</code> (không ngoặc) là một Series: nhãn là tên cột, giá trị là kiểu của cột đó.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Toàn số nguyên thì <code>int64</code>. Có số thực hoặc có <code>NaN</code> thì <code>float64</code>. Chuỗi thì <code>object</code>. <code>True</code>/<code>False</code> thì <code>bool</code>.</li>\n<li>Mỗi cột chỉ có một kiểu chung. Trộn chữ với số thì thành <code>object</code>.</li>\n<li><code>df.dtypes</code> có chữ <code>s</code> (cả bảng). <code>s.dtype</code> không có <code>s</code> (một Series).</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1, 2], &quot;b&quot;: [1, None],\n                   &quot;c&quot;: [&quot;x&quot;, &quot;y&quot;], &quot;d&quot;: [1, &quot;y&quot;]})\nprint(df.dtypes)\nprint(df[&quot;a&quot;].dtype)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">a      int64\nb    float64\nc     object\nd     object\ndtype: object\nint64\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng cột số nguyên có một ô thiếu vẫn là <code>int64</code>. <code>NaN</code> là số thực nên cả cột thành <code>float64</code>.</li>\n</ul>\n"
 },
 {
  "id": 297,
  "title": "<code>dtype: int64</code>: dòng cuối khi in một Series",
  "code": [
   "dtype: int64",
   "dtype: float64",
   "dtype: object",
   "dtype: bool"
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p>Khi <code>print</code> một Series, pandas in mỗi dòng <code>nhãn   giá trị</code>, rồi một dòng cuối cho biết kiểu chung của các giá trị.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>dtype: int64</code>: toàn số nguyên. <code>float64</code>: số thực, hoặc có <code>NaN</code>.</li>\n<li><code>dtype: object</code>: chuỗi, hoặc trộn nhiều kiểu (như một hàng có cả chữ lẫn số).</li>\n<li><code>dtype: bool</code>: kết quả của phép so sánh như <code>s &gt; 5</code>.</li>\n<li>Có thể có thêm <code>Name: ...</code> trước <code>dtype</code>: đó là tên Series (tên cột, hoặc nhãn hàng vừa lấy).</li>\n<li>Lấy một giá trị đơn (<code>s[&quot;a&quot;]</code>) thì chỉ in số, không có dòng <code>dtype</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([4, 9], index=[&quot;a&quot;, &quot;b&quot;])\nprint(s &gt; 5)\nprint(s[&quot;a&quot;])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">a    False\nb     True\ndtype: bool\n4\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Chép dòng <code>dtype: ...</code> vào đáp án khi đề chỉ in một giá trị đơn.</li>\n</ul>\n"
 },
 {
  "id": 298,
  "title": "<code>Empty DataFrame</code>: bảng rỗng sau khi lọc",
  "code": [
   "Empty DataFrame"
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>Empty DataFrame</code> là cách pandas in một bảng không còn hàng nào, thường do điều kiện lọc không hàng nào thoả.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dòng <code>Columns: [...]</code> vẫn liệt kê các cột, vì bảng vẫn có cột.</li>\n<li>Dòng <code>Index: []</code> nghĩa là không còn nhãn hàng nào.</li>\n<li>Không lỗi gì cả. Lọc không ra hàng nào thì được bảng rỗng.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;ten&quot;: [&quot;An&quot;], &quot;diem&quot;: [8]})\nr = df[df[&quot;diem&quot;] &gt; 9]\nprint(r)\nprint(len(r), r.empty)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">Empty DataFrame\nColumns: [ten, diem]\nIndex: []\n0 True\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So chuỗi sai hoa thường khi lọc (<code>&quot;an&quot;</code> khác <code>&quot;An&quot;</code>) nên ra bảng rỗng mà không biết vì sao.</li>\n</ul>\n"
 },
 {
  "id": 299,
  "title": "<code>.loc[]</code>: chọn theo nhãn hàng và tên cột",
  "code": [
   ".loc"
  ],
  "text": [],
  "muc": "7.3",
  "day": 12,
  "html": "<p><code>df.loc[hàng, cột]</code> chọn dữ liệu bằng tên: nhãn hàng trước dấu phẩy, tên cột sau dấu phẩy.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>df.loc[&quot;r1&quot;]</code></td>\n<td class=\"w\">một hàng, mọi cột, ra Series</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.loc[&quot;r1&quot;, &quot;c&quot;]</code></td>\n<td class=\"w\">một ô, ra giá trị đơn</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.loc[&quot;r1&quot;:&quot;r3&quot;]</code></td>\n<td class=\"w\">slice theo nhãn, gồm cả <code>&quot;r3&quot;</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>df.loc[điều_kiện, &quot;c&quot;] = v</code></td>\n<td class=\"w\">sửa cột <code>c</code> ở các hàng thoả điều kiện</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dùng ngoặc vuông, không phải ngoặc tròn.</li>\n<li>Slice theo nhãn gồm cả điểm cuối (khác list). Lý do: nhãn thường là chữ, không có &quot;nhãn đứng ngay sau&quot; để ghi làm điểm dừng.</li>\n<li>Ghi một nhãn đơn thì chiều đó bị rút gọn. Ghi list thì giữ dạng bảng.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;v&quot;: [5, 6, 7]}, index=[&quot;x&quot;, &quot;y&quot;, &quot;z&quot;])\nprint(df.loc[&quot;x&quot;:&quot;y&quot;, &quot;v&quot;].tolist(), df.loc[&quot;z&quot;, &quot;v&quot;])\ntry:\n    df.loc[0]\nexcept KeyError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[5, 6] 7\nKeyError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng số vị trí với <code>.loc</code> khi nhãn là chữ: <code>KeyError</code>. Theo vị trí thì dùng <code>.iloc</code>.</li>\n</ul>\n"
 },
 {
  "id": 300,
  "title": "<code>.iloc[]</code>: chọn theo vị trí số",
  "code": [
   ".iloc"
  ],
  "text": [],
  "muc": "7.3",
  "day": 12,
  "html": "<p><code>df.iloc[hàng, cột]</code> chọn dữ liệu bằng số thứ tự 0, 1, 2..., giống chỉ số của list. Chữ <code>i</code> là integer (số nguyên).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Vị trí đếm từ 0. Số âm đếm từ cuối: <code>-1</code> là hàng cuối.</li>\n<li>Slice không gồm điểm cuối, giống list: <code>iloc[1:3]</code> lấy vị trí 1 và 2.</li>\n<li>Không quan tâm nhãn là gì, chỉ đếm vị trí.</li>\n<li>Vị trí vượt quá số hàng thì báo <code>IndexError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;v&quot;: [50, 60, 70, 80]},\n                  index=[2, 3, 4, 5])\nprint(df.iloc[2:3][&quot;v&quot;].tolist(), df.loc[2:3, &quot;v&quot;].tolist())\nprint(df.iloc[-1, 0])\ntry:\n    df.iloc[9]\nexcept IndexError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[70] [50, 60]\n80\nIndexError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhãn là số nên tưởng <code>iloc[2]</code> là nhãn 2. <code>iloc[2]</code> là hàng thứ ba (ở đây nhãn 4, giá trị 70).</li>\n</ul>\n"
 },
 {
  "id": 301,
  "title": "Chọn cột <code>df[&quot;cột&quot;]</code>: một hay nhiều cột",
  "code": [],
  "text": [
   "chọn cột"
  ],
  "muc": "7.3",
  "day": 12,
  "html": "<p><code>df[...]</code> (không có <code>.loc</code>) dùng để lấy cột. Số lớp ngoặc quyết định kiểu kết quả.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>df[&quot;a&quot;]</code></td>\n<td class=\"w\">một cột, ra Series</td>\n</tr>\n<tr>\n<td class=\"w\"><code>df[[&quot;a&quot;, &quot;b&quot;]]</code></td>\n<td class=\"w\">list tên cột, ra DataFrame</td>\n</tr>\n<tr>\n<td><code>df[0:2]</code></td>\n<td class=\"w\">slice, lấy hàng theo vị trí</td>\n</tr>\n<tr>\n<td><code>df[điều_kiện]</code></td>\n<td>lọc hàng</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Một chuỗi trong <code>df[...]</code> luôn được hiểu là tên cột, không phải nhãn hàng.</li>\n<li>Nhiều cột phải gói trong một list, nên có hai lớp ngoặc.</li>\n<li><code>df[&quot;mới&quot;] = ...</code> với tên chưa có thì thêm cột mới.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1, 2], &quot;b&quot;: [3, 4]},\n                  index=[&quot;r1&quot;, &quot;r2&quot;])\nprint(type(df[&quot;a&quot;]).__name__, type(df[[&quot;a&quot;]]).__name__)\ntry:\n    df[&quot;r1&quot;]\nexcept KeyError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">Series DataFrame\nKeyError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>df[&quot;a&quot;, &quot;b&quot;]</code> thiếu lớp ngoặc: <code>KeyError</code>, vì Python gói thành tuple <code>(&quot;a&quot;, &quot;b&quot;)</code> rồi tìm một cột tên như vậy.</li>\n</ul>\n"
 },
 {
  "id": 302,
  "title": "Lọc hàng <code>df[điều_kiện]</code>: giữ các hàng thoả điều kiện",
  "code": [],
  "text": [
   "lọc hàng",
   "lọc theo điều kiện"
  ],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>df[df[&quot;cột&quot;] &gt; 5]</code> giữ lại các hàng thoả điều kiện. Pandas làm qua 2 bước.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Bước 1: <code>df[&quot;cột&quot;] &gt; 5</code> so từng hàng, ra một Series <code>True</code>/<code>False</code> cùng nhãn với <code>df</code>.</li>\n<li>Bước 2: <code>df[...]</code> giữ hàng <code>True</code>, bỏ hàng <code>False</code>. Hàng giữ lại mang nhãn cũ, không đánh số lại.</li>\n<li>Nhiều điều kiện: dùng <code>&amp;</code> (và), <code>|</code> (hoặc), mỗi điều kiện đặt trong ngoặc tròn riêng.</li>\n<li>Lọc xong có thể lấy tiếp một cột: <code>df[đk][&quot;ten&quot;]</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;ten&quot;: [&quot;A&quot;, &quot;B&quot;, &quot;C&quot;], &quot;v&quot;: [4, 9, 7]})\nprint((df[&quot;v&quot;] &gt; 5).tolist())\nprint(df[df[&quot;v&quot;] &gt; 5][&quot;ten&quot;].tolist())\nprint(df[(df[&quot;v&quot;] &gt; 5) &amp; (df[&quot;ten&quot;] != &quot;C&quot;)].index.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[False, True, True]\n['B', 'C']\n[1]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>and</code> thay <code>&amp;</code>, hoặc quên ngoặc quanh từng điều kiện: lỗi <code>ValueError</code> (truth value of a Series is ambiguous).</li>\n</ul>\n"
 },
 {
  "id": 303,
  "title": "<code>.sort_values()</code>: sắp xếp theo giá trị",
  "code": [
   ".sort_values",
   "by="
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>s.sort_values()</code> sắp Series theo giá trị. <code>df.sort_values(&quot;cột&quot;)</code> sắp các hàng của bảng theo một cột.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mặc định tăng dần. <code>ascending=False</code> thì giảm dần.</li>\n<li>Với DataFrame phải nói sắp theo cột nào: <code>sort_values(&quot;v&quot;)</code> hay <code>sort_values(by=&quot;v&quot;)</code> như nhau. <code>by=</code> là tên tham số cố định.</li>\n<li>Cả hàng đi cùng nhau, nhãn đi theo giá trị của nó (không đánh số lại).</li>\n<li>Trả về bảng mới. Bảng gốc không đổi nếu không gán lại.</li>\n<li><code>NaN</code> luôn bị xếp cuối, dù tăng hay giảm.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;ten&quot;: [&quot;A&quot;, &quot;B&quot;, &quot;C&quot;], &quot;v&quot;: [7, 2, 9]})\nr = df.sort_values(by=&quot;v&quot;, ascending=False)\nprint(r[&quot;ten&quot;].tolist(), r.index.tolist())\nprint(df[&quot;ten&quot;].tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['C', 'A', 'B'] [2, 0, 1]\n['A', 'B', 'C']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>df.sort_values(&quot;v&quot;)</code> rồi in <code>df</code>, tưởng đã sắp. Phải gán lại <code>df = df.sort_values(&quot;v&quot;)</code>.</li>\n<li>Quên tên cột với DataFrame: <code>df.sort_values()</code> báo <code>TypeError</code> (thiếu <code>by</code>).</li>\n</ul>\n"
 },
 {
  "id": 304,
  "title": "<code>ascending=</code>: tăng dần hay giảm dần",
  "code": [
   "ascending="
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>ascending=</code> chọn chiều sắp. <code>ascending</code> nghĩa là &quot;đi lên&quot;, tức tăng dần.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>ascending=True</code> (mặc định): nhỏ đến lớn, chữ theo A đến Z.</li>\n<li><code>ascending=False</code>: lớn đến nhỏ.</li>\n<li>Dùng được trong <code>sort_values</code>, <code>sort_index</code>, <code>value_counts</code>.</li>\n<li>Sắp nhiều cột thì truyền list cùng độ dài: <code>by=[&quot;a&quot;, &quot;b&quot;], ascending=[True, False]</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1, 1, 2], &quot;b&quot;: [5, 8, 3]})\nr = df.sort_values(by=[&quot;a&quot;, &quot;b&quot;], ascending=[True, False])\nprint(r[&quot;b&quot;].tolist())\nprint(df.sort_values(&quot;b&quot;, ascending=True)[&quot;b&quot;].tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[8, 5, 3]\n[3, 5, 8]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>reverse=True</code> như với <code>sorted</code>: <code>sort_values</code> không có tham số đó, báo <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 305,
  "title": "<code>.sort_index()</code>: sắp theo nhãn",
  "code": [
   ".sort_index"
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>s.sort_index()</code> sắp lại theo nhãn (index), không nhìn vào giá trị.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhãn chữ thì theo thứ tự chữ cái, nhãn số thì theo số.</li>\n<li><code>ascending=False</code> để sắp ngược.</li>\n<li>Mỗi giá trị đi theo nhãn của nó. Trả về bản mới.</li>\n<li>Khác <code>sort_values</code>: cái đó nhìn giá trị, cái này nhìn nhãn.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([1, 3, 2], index=[&quot;c&quot;, &quot;a&quot;, &quot;b&quot;])\nr = s.sort_index()\nprint(r.index.tolist(), r.tolist())\nprint(s.sort_values().index.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['a', 'b', 'c'] [3, 2, 1]\n['c', 'b', 'a']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>sort_index</code> khi đề muốn sắp theo điểm số, hoặc ngược lại. Hỏi &quot;theo tên/nhãn&quot; thì <code>sort_index</code>, &quot;theo giá trị&quot; thì <code>sort_values</code>.</li>\n</ul>\n"
 },
 {
  "id": 306,
  "title": "<code>.idxmax()</code>: nhãn của giá trị lớn nhất",
  "code": [
   ".idxmax"
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>s.idxmax()</code> trả về nhãn (không phải giá trị) ứng với giá trị lớn nhất. <code>idx</code> là viết tắt của index, tức nhãn.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>s.max()</code> trả giá trị lớn nhất. <code>s.idxmax()</code> trả nhãn đi kèm giá trị đó.</li>\n<li>Có nhiều giá trị lớn nhất bằng nhau thì trả nhãn gặp trước.</li>\n<li>Bỏ qua <code>NaN</code>.</li>\n<li>Mẫu hay thi: <code>df.loc[df[&quot;v&quot;].idxmax(), &quot;ten&quot;]</code> lấy tên ở hàng có <code>v</code> lớn nhất. Chạy được vì <code>idxmax()</code> cho nhãn hàng, đúng thứ <code>.loc</code> cần.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;ten&quot;: [&quot;A&quot;, &quot;B&quot;, &quot;C&quot;], &quot;v&quot;: [7, 9, 9]},\n                  index=[&quot;r1&quot;, &quot;r2&quot;, &quot;r3&quot;])\nprint(df[&quot;v&quot;].max(), df[&quot;v&quot;].idxmax())\nprint(df.loc[df[&quot;v&quot;].idxmax(), &quot;ten&quot;])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">9 r2\nB\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đề hỏi &quot;ai/cái nào lớn nhất&quot; mà dùng <code>max()</code>: ra con số, không ra tên.</li>\n<li>Lấy nhãn rồi đưa vào <code>.iloc</code>: nhãn không phải vị trí, dễ sai hoặc lỗi.</li>\n</ul>\n"
 },
 {
  "id": 307,
  "title": "<code>.idxmin()</code>: nhãn của giá trị nhỏ nhất",
  "code": [
   ".idxmin"
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>s.idxmin()</code> trả về nhãn ứng với giá trị nhỏ nhất. Giống <code>idxmax</code> nhưng tìm nhỏ nhất.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>s.min()</code> cho giá trị, <code>s.idxmin()</code> cho nhãn.</li>\n<li>Nhiều giá trị nhỏ nhất bằng nhau: lấy nhãn gặp trước.</li>\n<li>Muốn tìm trong một nhóm thì lọc trước, rồi mới <code>idxmin</code> trên bảng đã lọc.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;ten&quot;: [&quot;A&quot;, &quot;B&quot;, &quot;C&quot;],\n                   &quot;noi&quot;: [&quot;X&quot;, &quot;Y&quot;, &quot;X&quot;],\n                   &quot;gia&quot;: [5, 1, 3]})\nprint(df.loc[df[&quot;gia&quot;].idxmin(), &quot;ten&quot;])\nx = df[df[&quot;noi&quot;] == &quot;X&quot;]\nprint(x.loc[x[&quot;gia&quot;].idxmin(), &quot;ten&quot;])\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">B\nC\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên lọc nhóm trước: ra món rẻ nhất toàn bảng (<code>B</code>) thay vì rẻ nhất ở nơi <code>X</code> (<code>C</code>).</li>\n</ul>\n"
 },
 {
  "id": 308,
  "title": "<code>.value_counts()</code>: đếm mỗi giá trị xuất hiện mấy lần",
  "code": [
   ".value_counts"
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>s.value_counts()</code> đếm số lần xuất hiện của từng giá trị khác nhau, trả về một Series.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhãn của kết quả là các giá trị, giá trị là số lần đếm.</li>\n<li>Sắp số lần giảm dần (nhiều nhất đứng đầu).</li>\n<li>Mặc định bỏ qua <code>NaN</code>.</li>\n<li>In ra có <code>Name: count</code>, và dòng đầu là tên cột gốc.</li>\n<li><code>normalize=True</code> cho tỉ lệ thay vì số lần.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([&quot;X&quot;, &quot;Y&quot;, &quot;X&quot;, &quot;X&quot;, None], name=&quot;noi&quot;)\nprint(s.value_counts())\nprint(s.value_counts(normalize=True).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">noi\nX    3\nY    1\nName: count, dtype: int64\n[0.75, 0.25]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng kết quả theo thứ tự xuất hiện. Nó theo số lần, nhiều trước.</li>\n</ul>\n"
 },
 {
  "id": 309,
  "title": "<code>.unique()</code>: các giá trị khác nhau",
  "code": [
   ".unique"
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>s.unique()</code> cho các giá trị khác nhau, theo thứ tự gặp lần đầu, dưới dạng mảng NumPy.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Giữ thứ tự xuất hiện lần đầu, không sắp xếp.</li>\n<li>Trả mảng NumPy, in ra không có dấu phẩy: <code>['X' 'Y']</code>.</li>\n<li>Có <code>NaN</code> thì <code>NaN</code> cũng được tính là một giá trị.</li>\n<li>Muốn số lượng thì dùng <code>nunique()</code>, không phải <code>unique()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([&quot;Y&quot;, &quot;X&quot;, &quot;Y&quot;, &quot;Z&quot;])\nprint(s.unique())\nprint(len(s.unique()), s.nunique())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['Y' 'X' 'Z']\n3 3\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Ghi đáp án <code>['Y', 'X', 'Z']</code> có dấu phẩy. Mảng NumPy in <code>['Y' 'X' 'Z']</code>.</li>\n</ul>\n"
 },
 {
  "id": 310,
  "title": "<code>.nunique()</code>: số giá trị khác nhau",
  "code": [
   ".nunique"
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>s.nunique()</code> trả về một con số: có bao nhiêu giá trị khác nhau. Chữ <code>n</code> là number (số lượng).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mặc định không đếm <code>NaN</code>.</li>\n<li>Với DataFrame thì đếm riêng từng cột, ra một Series.</li>\n<li>Kết quả là số nguyên, không phải list.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([1, 2, 2, None])\nprint(s.nunique(), len(s.unique()))\ndf = pd.DataFrame({&quot;a&quot;: [1, 1], &quot;b&quot;: [1, 2]})\nprint(df.nunique().tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">2 3\n[1, 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhầm với <code>unique()</code>: <code>nunique()</code> là số lượng, <code>unique()</code> là các giá trị.</li>\n<li>Tưởng <code>NaN</code> được đếm: <code>nunique()</code> bỏ <code>NaN</code>, còn <code>unique()</code> vẫn liệt kê nó.</li>\n</ul>\n"
 },
 {
  "id": 311,
  "title": "<code>.apply()</code>: gọi một hàm cho từng phần tử",
  "code": [
   ".apply"
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p><code>s.apply(hàm)</code> gọi hàm cho từng giá trị của Series, gom các kết quả thành Series mới, nhãn giữ nguyên.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Truyền tên hàm, không có ngoặc: <code>s.apply(len)</code>, không phải <code>s.apply(len())</code>.</li>\n<li>Hàm được gọi lần lượt với từng giá trị, từ trên xuống.</li>\n<li>Hàm có thể là <code>lambda</code>. Tên tham số trong <code>lambda</code> là tự đặt.</li>\n<li>Với DataFrame, <code>df.apply(hàm)</code> gọi cho từng cột. <code>axis=1</code> thì gọi cho từng hàng.</li>\n<li>Trả bản mới, Series gốc không đổi.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([&quot;an&quot;, &quot;binh&quot;])\nprint(s.apply(len).tolist())\nprint(s.apply(lambda t: t.upper()).tolist())\ndf = pd.DataFrame({&quot;a&quot;: [1, 2], &quot;b&quot;: [10, 20]})\nprint(df.apply(sum).tolist())\nprint(df.apply(sum, axis=1).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2, 4]\n['AN', 'BINH']\n[3, 30]\n[11, 22]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>s.apply(len())</code>: Python gọi <code>len()</code> ngay, lỗi <code>TypeError</code> trước khi <code>apply</code> chạy.</li>\n</ul>\n"
 },
 {
  "id": 312,
  "title": "<code>.groupby()</code>: chia bảng thành nhóm rồi tính cho từng nhóm",
  "code": [
   ".groupby"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.groupby(&quot;cột&quot;)[&quot;v&quot;].mean()</code> chia các hàng theo giá trị của <code>&quot;cột&quot;</code>, rồi tính trung bình <code>v</code> trong từng nhóm.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chạy 3 bước: chia nhóm theo cột khoá, chọn cột cần tính, tính một con số cho mỗi nhóm.</li>\n<li>Kết quả là Series, nhãn là tên các nhóm.</li>\n<li>Tên nhóm được sắp theo thứ tự chữ cái (hay số), không theo thứ tự xuất hiện.</li>\n<li>Chỉ <code>groupby(...)</code> thôi thì chưa tính gì, phải có bước tính (<code>mean</code>, <code>sum</code>, <code>agg</code>...).</li>\n<li>Hàng có khoá là <code>NaN</code> bị bỏ khỏi mọi nhóm.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;noi&quot;: [&quot;Y&quot;, &quot;X&quot;, &quot;Y&quot;],\n                   &quot;gia&quot;: [4, 10, 6]})\nprint(df.groupby(&quot;noi&quot;)[&quot;gia&quot;].mean())\nprint(df.groupby(&quot;noi&quot;)[&quot;gia&quot;].sum().to_dict())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">noi\nX    10.0\nY     5.0\nName: gia, dtype: float64\n{'X': 10, 'Y': 10}\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng nhóm <code>Y</code> đứng trước vì xuất hiện trước. Mặc định nhóm được sắp, nên <code>X</code> trước.</li>\n<li>Quên chọn cột <code>[&quot;gia&quot;]</code> khi bảng có cột chữ: <code>mean()</code> gặp cột chữ báo <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 313,
  "title": "<code>.agg()</code>: tính nhiều thống kê cùng lúc",
  "code": [
   ".agg"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>.agg([...])</code> tính nhiều phép thống kê một lần. Hay đi sau <code>groupby</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>agg([&quot;sum&quot;, &quot;mean&quot;])</code>: mỗi chuỗi là tên một hàm có sẵn, phải viết đúng. Mỗi tên thành một cột kết quả, theo thứ tự trong list.</li>\n<li><code>agg(n=(&quot;gia&quot;, &quot;size&quot;), tb=(&quot;gia&quot;, &quot;mean&quot;))</code>: dạng <code>tên_mới=(cột, hàm)</code>. <code>n</code>, <code>tb</code> là tên tự đặt cho cột kết quả.</li>\n<li>Tên hàm hay gặp: <code>&quot;count&quot;</code>, <code>&quot;size&quot;</code>, <code>&quot;sum&quot;</code>, <code>&quot;mean&quot;</code>, <code>&quot;min&quot;</code>, <code>&quot;max&quot;</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;noi&quot;: [&quot;Y&quot;, &quot;X&quot;, &quot;Y&quot;],\n                   &quot;gia&quot;: [4, 10, 6]})\nprint(df.groupby(&quot;noi&quot;)[&quot;gia&quot;].agg([&quot;sum&quot;, &quot;max&quot;]))\nprint(df.groupby(&quot;noi&quot;).agg(tb=(&quot;gia&quot;, &quot;mean&quot;)))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">     sum  max\nnoi\nX     10   10\nY     10    6\n       tb\nnoi\nX    10.0\nY     5.0\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết tên hàm sai chính tả trong chuỗi (<code>&quot;avg&quot;</code>): pandas báo <code>AttributeError</code> vì không có hàm tên đó.</li>\n</ul>\n"
 },
 {
  "id": 314,
  "title": "<code>as_index=</code>: tên nhóm làm nhãn hay làm cột",
  "code": [
   "as_index="
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>as_index=</code> trong <code>groupby</code> quyết định tên nhóm đứng ở đâu trong kết quả.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mặc định <code>as_index=True</code>: tên nhóm thành nhãn hàng (in ở bên trái, không phải cột).</li>\n<li><code>as_index=False</code>: tên nhóm thành một cột thường, nhãn hàng là <code>0, 1, 2...</code>.</li>\n<li>Kết quả số thì giống nhau, chỉ khác chỗ đặt tên nhóm.</li>\n<li>Cùng hiệu quả với việc gọi <code>.reset_index()</code> sau đó.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;noi&quot;: [&quot;Y&quot;, &quot;X&quot;, &quot;Y&quot;],\n                   &quot;gia&quot;: [4, 10, 6]})\na = df.groupby(&quot;noi&quot;).agg(tong=(&quot;gia&quot;, &quot;sum&quot;))\ng = df.groupby(&quot;noi&quot;, as_index=False)\nb = g.agg(tong=(&quot;gia&quot;, &quot;sum&quot;))\nprint(a.index.tolist(), a.columns.tolist())\nprint(b.index.tolist(), b.columns.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['X', 'Y'] ['tong']\n[0, 1] ['noi', 'tong']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tìm cột <code>noi</code> trong kết quả mặc định: <code>KeyError</code>, vì nó đang là nhãn hàng.</li>\n</ul>\n"
 },
 {
  "id": 315,
  "title": "<code>.size()</code>: đếm số hàng của mỗi nhóm",
  "code": [
   ".size(",
   "\"size\"",
   "\"count\""
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.groupby(&quot;cột&quot;).size()</code> đếm mỗi nhóm có bao nhiêu hàng. Nó khác <code>count</code>, khác ở cách đối xử với <code>NaN</code>.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>.size()</code> hay <code>&quot;size&quot;</code></td>\n<td class=\"w\">đếm số hàng, tính cả ô <code>NaN</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>.count()</code> hay <code>&quot;count&quot;</code></td>\n<td class=\"w\">chỉ đếm ô có dữ liệu, bỏ <code>NaN</code></td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không có <code>NaN</code> thì hai cách cho cùng số.</li>\n<li><code>groupby(...).size()</code> là method có ngoặc. Còn <code>df.size</code> (không ngoặc) là tổng số ô của bảng, chuyện khác.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\nimport numpy as np\ng = pd.DataFrame({&quot;nhom&quot;: [&quot;a&quot;, &quot;a&quot;, &quot;b&quot;],\n                  &quot;v&quot;: [1.0, np.nan, 3.0]})\nprint(g.groupby(&quot;nhom&quot;).size().tolist())\nprint(g.groupby(&quot;nhom&quot;)[&quot;v&quot;].count().tolist())\nprint(g.groupby(&quot;nhom&quot;)[&quot;v&quot;].agg([&quot;size&quot;, &quot;count&quot;]))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2, 1]\n[1, 1]\n      size  count\nnhom\na        2      1\nb        1      1\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Dùng <code>count</code> để đếm số bản ghi khi cột có ô thiếu: ra ít hơn số hàng thật.</li>\n</ul>\n"
 },
 {
  "id": 316,
  "title": "<code>.reset_index()</code>: đưa nhãn hàng về thành cột",
  "code": [
   ".reset_index"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.reset_index()</code> biến nhãn hàng hiện tại thành một cột thường, rồi đánh nhãn mới <code>0, 1, 2...</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mặc định nhãn cũ thành một cột mới (tên là tên của index, hoặc <code>&quot;index&quot;</code>).</li>\n<li><code>drop=True</code>: bỏ hẳn nhãn cũ, chỉ đánh số lại. Hay dùng sau khi lọc hoặc sắp.</li>\n<li>Trả bảng mới, phải gán lại nếu muốn giữ.</li>\n<li>Hay dùng sau <code>groupby</code> để tên nhóm thành cột.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;v&quot;: [5, 9, 7]})\nr = df[df[&quot;v&quot;] &gt; 6]\nprint(r.index.tolist())\nprint(r.reset_index(drop=True).index.tolist())\nprint(r.reset_index().columns.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2]\n[0, 1]\n['index', 'v']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>drop=True</code>: bảng có thêm một cột <code>index</code> không mong muốn.</li>\n</ul>\n"
 },
 {
  "id": 317,
  "title": "<code>.get_group()</code>: lấy các hàng của một nhóm",
  "code": [
   ".get_group"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.groupby(&quot;cột&quot;).get_group(&quot;tên&quot;)</code> trả về các hàng gốc thuộc nhóm <code>&quot;tên&quot;</code>, như một bảng nhỏ.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không tính gì, chỉ lấy lại các hàng thuộc nhóm đó.</li>\n<li>Giữ nhãn hàng cũ, không đánh số lại.</li>\n<li>Tên nhóm phải có thật, sai thì báo <code>KeyError</code>.</li>\n<li>Kết quả giống lọc <code>df[df[&quot;cột&quot;] == &quot;tên&quot;]</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;noi&quot;: [&quot;Y&quot;, &quot;X&quot;, &quot;Y&quot;],\n                   &quot;gia&quot;: [4, 10, 6]})\ng = df.groupby(&quot;noi&quot;)\nprint(g.get_group(&quot;Y&quot;))\ntry:\n    g.get_group(&quot;Z&quot;)\nexcept KeyError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">  noi  gia\n0   Y    4\n2   Y    6\nKeyError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng nhãn được đánh lại <code>0, 1</code>. Hàng nhóm <code>Y</code> vẫn mang nhãn <code>0</code> và <code>2</code>.</li>\n</ul>\n"
 },
 {
  "id": 318,
  "title": "<code>.drop()</code>: xoá hàng hoặc cột",
  "code": [
   ".drop"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.drop(columns=[...])</code> xoá cột, <code>df.drop(index=[...])</code> xoá hàng. Kết quả là bảng mới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Không ghi <code>columns=</code> hay <code>index=</code> thì pandas hiểu là xoá hàng theo nhãn.</li>\n<li>Trả bảng mới. Bảng gốc không đổi nếu không gán lại (hoặc dùng <code>inplace=True</code>).</li>\n<li>Nhãn hay tên cột không có thì báo <code>KeyError</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1, 2], &quot;b&quot;: [3, 4]})\ndf.drop(columns=[&quot;b&quot;])\nprint(df.columns.tolist())\ndf = df.drop(columns=[&quot;b&quot;])\nprint(df.columns.tolist())\nprint(df.drop(index=[0]).index.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['a', 'b']\n['a']\n[1]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Gọi <code>df.drop(...)</code> mà không gán lại: cột vẫn còn, như dòng in thứ nhất.</li>\n</ul>\n"
 },
 {
  "id": 319,
  "title": "<code>.rename()</code>: đổi tên cột hoặc nhãn",
  "code": [
   ".rename"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.rename(columns={&quot;cũ&quot;: &quot;mới&quot;})</code> đổi tên các cột theo dict, trả về bảng mới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Dict có dạng <code>{tên_cũ: tên_mới}</code>, cũ bên trái dấu hai chấm.</li>\n<li>Chỉ đổi các tên có trong dict. Tên không có trong bảng thì bị bỏ qua, không lỗi.</li>\n<li><code>index={...}</code> để đổi nhãn hàng.</li>\n<li>Trả bảng mới, phải gán lại.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;Name&quot;: [&quot;A&quot;], &quot;Gia&quot;: [5]})\ndf2 = df.rename(columns={&quot;Name&quot;: &quot;Fruit&quot;, &quot;Khong&quot;: &quot;X&quot;})\nprint(df.columns.tolist(), df2.columns.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['Name', 'Gia'] ['Fruit', 'Gia']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết ngược dict <code>{&quot;Fruit&quot;: &quot;Name&quot;}</code>: không có cột <code>Fruit</code> nên không đổi gì, cũng không báo lỗi.</li>\n</ul>\n"
 },
 {
  "id": 320,
  "title": "<code>inplace=</code>: sửa thẳng bảng gốc",
  "code": [
   "inplace="
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>inplace=True</code> bảo method sửa thẳng bảng đang có thay vì tạo bảng mới. Khi đó method trả về <code>None</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mặc định <code>inplace=False</code>: trả bảng mới, bảng gốc giữ nguyên.</li>\n<li><code>inplace=True</code>: sửa bảng gốc, trả <code>None</code>.</li>\n<li>Có ở <code>drop</code>, <code>rename</code>, <code>sort_values</code>, <code>fillna</code>, <code>dropna</code>, <code>reset_index</code>...</li>\n<li>Chọn một trong hai cách: gán lại <code>df = df.drop(...)</code> hoặc <code>df.drop(..., inplace=True)</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;v&quot;: [3, 1, 2]})\nkq = df.sort_values(&quot;v&quot;, inplace=True)\nprint(kq, df[&quot;v&quot;].tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">None [1, 2, 3]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>df = df.sort_values(&quot;v&quot;, inplace=True)</code>: <code>df</code> thành <code>None</code>, dòng sau gọi <code>df[...]</code> báo <code>TypeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 321,
  "title": "<code>.fillna()</code>: điền vào ô thiếu",
  "code": [
   ".fillna"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>s.fillna(giá_trị)</code> thay mọi ô <code>NaN</code> bằng <code>giá_trị</code>, trả về bản mới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Truyền một số: điền số đó vào mọi ô thiếu.</li>\n<li>Truyền dict <code>{&quot;cột&quot;: giá_trị}</code>: chỉ điền các cột có trong dict, cột khác giữ <code>NaN</code>.</li>\n<li>Hay điền bằng trung bình: <code>s.fillna(s.mean())</code>. <code>mean()</code> tính trước, đã bỏ qua <code>NaN</code>.</li>\n<li>Trả bản mới. Bản gốc vẫn còn <code>NaN</code> nếu không gán lại.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1.0, None, 3.0],\n                   &quot;b&quot;: [None, 5.0, 6.0]})\nprint(df.fillna(0)[&quot;b&quot;].tolist())\nprint(df.fillna({&quot;a&quot;: df[&quot;a&quot;].mean()}).values.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[0.0, 5.0, 6.0]\n[[1.0, nan], [2.0, 5.0], [3.0, 6.0]]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>fillna</code> sửa luôn <code>df</code>: phải viết <code>df = df.fillna(...)</code>.</li>\n</ul>\n"
 },
 {
  "id": 322,
  "title": "<code>.dropna()</code>: bỏ các hàng có ô thiếu",
  "code": [
   ".dropna"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.dropna()</code> bỏ mọi hàng có ít nhất một ô <code>NaN</code>, ở bất kỳ cột nào. Kết quả là bảng mới.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Một ô thiếu là đủ để bỏ cả hàng.</li>\n<li><code>subset=[&quot;cột&quot;]</code>: chỉ xét ô thiếu ở các cột này.</li>\n<li><code>how=&quot;all&quot;</code>: chỉ bỏ hàng mà mọi ô đều thiếu.</li>\n<li>Hàng còn lại giữ nhãn cũ, không đánh số lại.</li>\n<li>Trả bảng mới, bảng gốc vẫn còn <code>NaN</code> nếu không gán lại.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1, None, 3], &quot;b&quot;: [None, None, 6]})\nprint(df.dropna().index.tolist())\nprint(df.dropna(subset=[&quot;a&quot;]).index.tolist())\nprint(df.dropna(how=&quot;all&quot;).index.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2]\n[0, 2]\n[0, 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng nhãn thành <code>0, 1</code> sau khi bỏ. Nhãn cũ (<code>2</code>) được giữ.</li>\n</ul>\n"
 },
 {
  "id": 323,
  "title": "<code>.isna()</code>: ô nào đang thiếu dữ liệu",
  "code": [
   ".isna",
   ".isnull",
   ".notna"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>s.isna()</code> trả về Series (hoặc bảng) <code>True</code>/<code>False</code> cùng hình dạng: ô thiếu (<code>NaN</code>, <code>None</code>, <code>NaT</code>) là <code>True</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>isnull()</code> là tên khác của <code>isna()</code>, kết quả y hệt.</li>\n<li><code>notna()</code> ngược lại: ô có dữ liệu là <code>True</code>.</li>\n<li><code>.isna().sum()</code> đếm số ô thiếu, vì <code>True</code> tính là 1, <code>False</code> là 0. Với bảng thì đếm riêng từng cột.</li>\n<li>Phải dùng <code>isna()</code> để tìm <code>NaN</code>. So bằng <code>== np.nan</code> luôn ra <code>False</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\nimport numpy as np\ns = pd.Series([1.0, np.nan, 3.0])\nprint(s.isna().tolist(), s.isna().sum())\nprint(s.notna().tolist())\nprint((s == np.nan).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[False, True, False] 1\n[True, False, True]\n[False, False, False]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Lọc ô thiếu bằng <code>s == np.nan</code>: không bao giờ khớp, vì <code>NaN</code> không bằng chính nó.</li>\n</ul>\n"
 },
 {
  "id": 324,
  "title": "<code>NaN</code>: ô không có dữ liệu",
  "code": [
   "NaN"
  ],
  "text": [
   "NaN",
   "not a number"
  ],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>NaN</code> (not a number) là dấu pandas dùng cho ô bị thiếu dữ liệu. Tạo bằng <code>np.nan</code>, in ra là <code>NaN</code> trong bảng và <code>nan</code> trong list.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>NaN</code> là số thực, nên cột số nguyên có <code>NaN</code> thành <code>float64</code>.</li>\n<li>Phép tính với <code>NaN</code> ra <code>NaN</code>: <code>NaN + 1</code> là <code>NaN</code>.</li>\n<li><code>sum()</code>, <code>mean()</code>, <code>max()</code>... của pandas tự bỏ qua <code>NaN</code>. <code>mean</code> chia cho số ô có dữ liệu, không coi <code>NaN</code> là 0.</li>\n<li><code>NaN</code> không bằng chính nó, nên tìm bằng <code>isna()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([2, None, 4])\nprint(s.tolist(), s.dtype)\nprint(s.mean(), s.sum(), (s + 1).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2.0, nan, 4.0] float64\n3.0 6.0 [3.0, nan, 5.0]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tính tay <code>mean</code> mà coi <code>NaN</code> là 0: ra (2 + 0 + 4) / 3 = 2.0, sai. Đúng là (2 + 4) / 2 = 3.0.</li>\n</ul>\n"
 },
 {
  "id": 325,
  "title": "<code>pd.to_numeric()</code>: đổi chuỗi thành số",
  "code": [
   "pd.to_numeric"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>pd.to_numeric(cột)</code> đổi từng ô (thường là chuỗi như <code>&quot;12.5&quot;</code>) thành số.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>&quot;12&quot;</code> thành <code>12</code>, <code>&quot;12.5&quot;</code> thành <code>12.5</code>.</li>\n<li>Gặp ô không đổi được (như <code>&quot;NA&quot;</code>, <code>&quot;abc&quot;</code>) thì báo <code>ValueError</code> và dừng.</li>\n<li>Thêm <code>errors=&quot;coerce&quot;</code>: ô không đổi được thành <code>NaN</code> thay vì lỗi.</li>\n<li>Trả Series mới. Muốn sửa cột thì gán lại: <code>df[&quot;v&quot;] = pd.to_numeric(df[&quot;v&quot;], ...)</code>.</li>\n<li>Số âm như <code>&quot;-999&quot;</code> vẫn là số hợp lệ, không thành <code>NaN</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([&quot;12.5&quot;, &quot;-999&quot;, &quot;NA&quot;])\nprint(pd.to_numeric(s, errors=&quot;coerce&quot;).tolist())\ntry:\n    pd.to_numeric(s)\nexcept ValueError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[12.5, -999.0, nan]\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>-999</code> (mã &quot;không đo được&quot;) tự thành <code>NaN</code>. Phải tự lọc thêm: <code>df.loc[df[&quot;v&quot;] &lt; 0, &quot;v&quot;] = np.nan</code>.</li>\n</ul>\n"
 },
 {
  "id": 326,
  "title": "<code>errors=</code>: làm gì khi gặp ô không đổi được",
  "code": [
   "errors=",
   "\"coerce\""
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>errors=</code> là tham số của <code>pd.to_numeric</code> và <code>pd.to_datetime</code>, quyết định cách xử lý ô không đổi được.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>errors=&quot;raise&quot;</code> (mặc định)</td>\n<td class=\"w\">báo lỗi ngay ô đầu tiên sai</td>\n</tr>\n<tr>\n<td class=\"w\"><code>errors=&quot;coerce&quot;</code></td>\n<td class=\"w\">ô sai thành <code>NaN</code> (ngày giờ thành <code>NaT</code>)</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>&quot;coerce&quot; nghĩa là ép: ép được thì ép, không được thì để trống.</li>\n<li><code>errors=</code> và <code>&quot;coerce&quot;</code> phải viết đúng chính tả.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([&quot;1&quot;, &quot;x&quot;])\nprint(pd.to_numeric(s, errors=&quot;coerce&quot;).tolist())\nprint(pd.to_datetime(pd.Series([&quot;2026-11-01&quot;, &quot;bad&quot;]),\n                     errors=&quot;coerce&quot;).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1.0, nan]\n[Timestamp('2026-11-01 00:00:00'), NaT]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>error=&quot;coerce&quot;</code> thiếu chữ <code>s</code>: <code>TypeError</code> vì không có tham số tên đó.</li>\n</ul>\n"
 },
 {
  "id": 327,
  "title": "<code>pd.to_datetime()</code>: đổi chuỗi thành ngày giờ",
  "code": [
   "pd.to_datetime",
   "NaT"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>pd.to_datetime(cột)</code> đổi chuỗi như <code>&quot;2026-11-01 02:00&quot;</code> thành kiểu ngày giờ để so sánh và sắp xếp đúng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Chuỗi sai định dạng thì báo lỗi. Thêm <code>errors=&quot;coerce&quot;</code> thì ô sai thành <code>NaT</code>.</li>\n<li><code>NaT</code> (not a time) là &quot;ô ngày giờ bị thiếu&quot;, giống <code>NaN</code> của số. <code>isna()</code> cũng nhận ra nó.</li>\n<li>Cột sau khi đổi có kiểu <code>datetime64</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([&quot;2026-11-01 02:00&quot;, &quot;bad&quot;])\nt = pd.to_datetime(s, errors=&quot;coerce&quot;)\nprint(t)\nprint(t.isna().tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">0   2026-11-01 02:00:00\n1                   NaT\ndtype: datetime64[ns]\n[False, True]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>So ngày khi cột còn là chuỗi: so theo từng ký tự, có thể sai thứ tự (ví dụ <code>&quot;2026-9-01&quot;</code> lớn hơn <code>&quot;2026-10-01&quot;</code>).</li>\n</ul>\n"
 },
 {
  "id": 328,
  "title": "<code>.str</code>: dùng method chuỗi cho cả một cột",
  "code": [
   ".str"
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>s.str</code> mở các method của chuỗi (như <code>upper</code>, <code>len</code>, <code>contains</code>) để áp cho từng ô trong cột chuỗi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Viết <code>s.str.upper()</code>, không phải <code>s.upper()</code>. Series không có method <code>upper</code>.</li>\n<li>Kết quả là Series mới, cùng nhãn, mỗi ô là kết quả của ô đó.</li>\n<li>Ô thiếu thì kết quả vẫn là ô thiếu (<code>None</code> hoặc <code>nan</code>), không lỗi.</li>\n<li><code>.str</code> chỉ dùng được với cột chứa chuỗi.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([&quot;an&quot;, &quot;Binh&quot;, None])\nprint(s.str.upper().tolist(), s.str.len().tolist())\ntry:\n    s.upper()\nexcept AttributeError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['AN', 'BINH', None] [2.0, 4.0, nan]\nAttributeError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>.str</code>: <code>s.upper()</code> báo <code>AttributeError</code>.</li>\n</ul>\n"
 },
 {
  "id": 329,
  "title": "<code>.str.contains()</code>: ô nào chứa một đoạn chữ",
  "code": [
   ".str.contains"
  ],
  "text": [],
  "muc": "7.4",
  "day": 12,
  "html": "<p><code>s.str.contains(&quot;chữ&quot;)</code> kiểm tra từng ô có chứa đoạn <code>&quot;chữ&quot;</code> không, ra Series <code>True</code>/<code>False</code>. Hay dùng để lọc hàng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Phân biệt chữ hoa chữ thường: <code>&quot;fruit&quot;</code> không khớp <code>&quot;Fruit&quot;</code>.</li>\n<li><code>case=False</code> để không phân biệt hoa thường.</li>\n<li>Chứa ở bất kỳ đâu trong ô là <code>True</code> (đầu, giữa hay cuối).</li>\n<li>Dùng làm điều kiện lọc: <code>df[df[&quot;ten&quot;].str.contains(&quot;fruit&quot;)]</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([&quot;Grapefruit&quot;, &quot;Banana&quot;, &quot;Dragon fruit&quot;])\nprint(s.str.contains(&quot;fruit&quot;).tolist())\nprint(s.str.contains(&quot;Fruit&quot;).tolist())\nprint(s.str.contains(&quot;Fruit&quot;, case=False).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[True, False, True]\n[False, False, False]\n[True, False, True]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết hoa sai so với dữ liệu: không hàng nào <code>True</code>, lọc ra <code>Empty DataFrame</code>.</li>\n</ul>\n"
 },
 {
  "id": 330,
  "title": "<code>fill_value=</code>: coi bên thiếu là một số khi cộng hai Series",
  "code": [
   "fill_value="
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p><code>a.add(b, fill_value=0)</code> cộng hai Series theo nhãn. Nhãn nào chỉ có ở một bên thì bên thiếu được coi là <code>0</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>a + b</code> gặp nhãn chỉ có ở một bên thì ra <code>NaN</code>.</li>\n<li><code>a.add(b, fill_value=0)</code>: bên thiếu lấy <code>0</code>, nên ra giá trị của bên còn lại.</li>\n<li>Hai bên cùng thiếu (cùng <code>NaN</code>) thì vẫn ra <code>NaN</code>.</li>\n<li>Các method <code>sub</code>, <code>mul</code>, <code>div</code> cũng có <code>fill_value=</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\na = pd.Series([1, 2], index=[&quot;x&quot;, &quot;y&quot;])\nb = pd.Series([10, 30], index=[&quot;x&quot;, &quot;z&quot;])\nprint((a + b).tolist())\nprint(a.add(b, fill_value=0).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[11.0, nan, nan]\n[11.0, 2.0, 30.0]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>a + b</code> tự coi thiếu là 0. Phải dùng <code>.add(..., fill_value=0)</code>.</li>\n</ul>\n"
 },
 {
  "id": 331,
  "title": "Căn theo nhãn: pandas ghép theo tên, không theo vị trí",
  "code": [],
  "text": [
   "căn theo nhãn",
   "khớp theo nhãn",
   "ghép theo nhãn",
   "alignment"
  ],
  "muc": "7.1",
  "day": 12,
  "html": "<p>Khi cộng, trừ hai Series (hoặc DataFrame), pandas ghép các giá trị có cùng nhãn, không quan tâm chúng đứng ở vị trí nào.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Nhãn có ở cả hai bên: tính bình thường.</li>\n<li>Nhãn chỉ có ở một bên: vẫn có trong kết quả, giá trị là <code>NaN</code>.</li>\n<li>Kết quả gồm mọi nhãn của cả hai, được sắp theo nhãn. Nếu hai bên có nhãn giống hệt và cùng thứ tự thì giữ thứ tự đó.</li>\n<li>Có <code>NaN</code> thì kiểu thành <code>float64</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\nx = pd.Series([1, 2], index=[&quot;b&quot;, &quot;a&quot;])\ny = pd.Series([10, 20, 30], index=[&quot;a&quot;, &quot;b&quot;, &quot;c&quot;])\nprint(x + y)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">a    12.0\nb    21.0\nc     NaN\ndtype: float64\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Cộng theo vị trí (1 + 10): sai. Đúng là theo nhãn: <code>b</code> = 1 + 20 = 21, <code>a</code> = 2 + 10 = 12.</li>\n</ul>\n"
 },
 {
  "id": 332,
  "title": "<code>pd.read_csv()</code>: đọc file CSV thành bảng",
  "code": [
   "pd.read_csv"
  ],
  "text": [],
  "muc": "7.2",
  "day": 12,
  "html": "<p><code>pd.read_csv(&quot;file.csv&quot;)</code> đọc một file CSV (các giá trị ngăn bằng dấu phẩy) thành DataFrame.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mặc định dòng đầu tiên của file là tên cột, không phải dữ liệu.</li>\n<li>File không có dòng tiêu đề thì thêm <code>header=None</code>: cột được đặt tên <code>0, 1, 2...</code>.</li>\n<li>Nhãn hàng tự là <code>0, 1, 2...</code>.</li>\n<li>Pandas tự đoán kiểu: cột toàn số thành số, có chữ thì thành <code>object</code>.</li>\n<li>Trong đề hay dùng <code>io.StringIO(chuỗi)</code> để giả làm một file, đọc y như file thật.</li>\n</ul>\n<pre><code class=\"language-python\">import io\nimport pandas as pd\ntext = &quot;ten,diem\\nAn,8\\nBinh,6\\n&quot;\ndf = pd.read_csv(io.StringIO(text))\nprint(df.shape, df.columns.tolist(), df[&quot;diem&quot;].sum())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">(2, 2) ['ten', 'diem'] 14\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Đếm dòng tiêu đề là một hàng dữ liệu: <code>shape</code> là <code>(2, 2)</code>, không phải <code>(3, 2)</code>.</li>\n</ul>\n"
 },
 {
  "id": 333,
  "title": "<code>header=</code>: dòng nào là tên cột",
  "code": [
   "header="
  ],
  "text": [],
  "muc": "7.2",
  "day": 12,
  "html": "<p><code>header=</code> trong <code>pd.read_csv</code> cho biết file có dòng tiêu đề (tên cột) hay không.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mặc định: dòng đầu của file là tên cột.</li>\n<li><code>header=None</code>: file không có tiêu đề. Mọi dòng là dữ liệu, cột tên <code>0, 1, 2...</code> (số).</li>\n<li>Thiếu <code>header=None</code> với file không tiêu đề: dòng dữ liệu đầu bị lấy làm tên cột (dạng chuỗi), mất một hàng.</li>\n</ul>\n<pre><code class=\"language-python\">import io\nimport pandas as pd\ntext = &quot;1,2\\n3,4\\n&quot;\na = pd.read_csv(io.StringIO(text), header=None)\nb = pd.read_csv(io.StringIO(text))\nprint(a.shape, a.columns.tolist())\nprint(b.shape, b.columns.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">(2, 2) [0, 1]\n(1, 2) ['1', '2']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>header=False</code>: pandas báo lỗi <code>TypeError</code>. Phải là <code>header=None</code>.</li>\n</ul>\n"
 },
 {
  "id": 334,
  "title": "<code>.to_csv()</code>: ghi bảng ra file CSV",
  "code": [
   ".to_csv",
   "index=False"
  ],
  "text": [],
  "muc": "7.2",
  "day": 12,
  "html": "<p><code>df.to_csv(&quot;out.csv&quot;, index=False)</code> ghi bảng ra file CSV. Không ghi tên file thì trả về nội dung dạng chuỗi.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mặc định ghi cả cột nhãn hàng ở đầu mỗi dòng.</li>\n<li><code>index=False</code>: không ghi cột nhãn hàng. Hay dùng vì nhãn <code>0, 1, 2</code> thường vô nghĩa.</li>\n<li>Dòng đầu file là tên các cột.</li>\n<li>Ghi vào file thì trả về <code>None</code>.</li>\n<li>Ví dụ dưới dùng <code>.splitlines()</code> để tách chuỗi kết quả thành list, mỗi phần tử là một dòng của file.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1, 2], &quot;b&quot;: [3, 4]})\nprint(df.to_csv(index=False).splitlines())\nprint(df.to_csv().splitlines())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">['a,b', '1,3', '2,4']\n[',a,b', '0,1,3', '1,2,4']\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>index=False</code>: đọc lại file sẽ có thêm một cột <code>Unnamed: 0</code>.</li>\n</ul>\n"
 },
 {
  "id": 335,
  "title": "<code>.astype()</code>: đổi kiểu dữ liệu của cột",
  "code": [
   ".astype"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>s.astype(kiểu)</code> trả về Series mới với mọi giá trị đã đổi sang kiểu đó, như <code>float</code>, <code>int</code>, <code>str</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>astype(float)</code>: số nguyên thành số thực (<code>1</code> thành <code>1.0</code>).</li>\n<li><code>astype(int)</code>: số thực bị cắt phần thập phân (<code>2.9</code> thành <code>2</code>, không làm tròn).</li>\n<li><code>astype(str)</code>: mọi giá trị thành chuỗi, kiểu cột là <code>object</code>.</li>\n<li>Có ô không đổi được (như <code>&quot;abc&quot;</code> sang <code>float</code>, hay <code>NaN</code> sang <code>int</code>) thì báo <code>ValueError</code>. Khi đó dùng <code>pd.to_numeric(..., errors=&quot;coerce&quot;)</code>.</li>\n<li>Trả bản mới, phải gán lại vào cột.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([1.5, 2.9])\nprint(s.astype(int).tolist(), s.astype(str).tolist())\ntry:\n    pd.Series([&quot;1&quot;, &quot;abc&quot;]).astype(float)\nexcept ValueError as e:\n    print(type(e).__name__)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 2] ['1.5', '2.9']\nValueError\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>astype(int)</code> làm tròn: <code>2.9</code> thành <code>2</code>, không phải <code>3</code>.</li>\n</ul>\n"
 },
 {
  "id": 336,
  "title": "Thống kê trên bảng: theo cột hay theo hàng, bỏ qua NaN",
  "code": [
   "skipna="
  ],
  "text": [
   "skipna"
  ],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.sum()</code>, <code>df.mean()</code>, <code>df.max()</code>... trên cả bảng cho một kết quả cho mỗi cột. Thêm <code>axis=1</code> thì cho mỗi hàng.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>df.mean()</code> hay <code>axis=0</code></td>\n<td class=\"w\">gộp các hàng lại, ra một số cho mỗi cột</td>\n</tr>\n<tr>\n<td><code>df.mean(axis=1)</code></td>\n<td class=\"w\">gộp các cột lại, ra một số cho mỗi hàng</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Kết quả là Series: nhãn là tên cột (khi <code>axis=0</code>) hoặc nhãn hàng (khi <code>axis=1</code>).</li>\n<li>Mặc định <code>skipna=True</code>: ô <code>NaN</code> bị bỏ qua, <code>mean</code> chia cho số ô có dữ liệu.</li>\n<li><code>skipna=False</code>: gặp <code>NaN</code> thì kết quả là <code>NaN</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;a&quot;: [1, 3], &quot;b&quot;: [2, None]})\nprint(df.mean().tolist(), df.mean(axis=1).tolist())\nprint(df.sum(skipna=False).tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2.0, 2.0] [1.5, 3.0]\n[4.0, nan]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Nhớ ngược <code>axis</code>: <code>axis=1</code> không phải &quot;cột 1&quot;, mà là &quot;tính dọc theo hàng&quot;, ra một số cho mỗi hàng.</li>\n</ul>\n"
 },
 {
  "id": 337,
  "title": "<code>SettingWithCopyWarning</code>: sửa trên bản sao, bảng gốc không đổi",
  "code": [
   "SettingWithCopyWarning"
  ],
  "text": [
   "SettingWithCopyWarning"
  ],
  "muc": "7.5",
  "day": 12,
  "html": "<p>Cảnh báo này hiện khi bạn gán giá trị qua hai lần chọn liên tiếp, như <code>df[đk][&quot;cột&quot;] = 0</code>. Lệnh đó có thể không sửa được bảng gốc.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>df[đk]</code> tạo ra một bảng mới (bản sao). <code>[&quot;cột&quot;] = 0</code> sửa bản sao đó, rồi bản sao bị bỏ. Bảng gốc không đổi.</li>\n<li>Đây là cảnh báo, không phải lỗi: chương trình vẫn chạy tiếp.</li>\n<li>Cách đúng: một lần <code>.loc</code> gồm cả hàng và cột: <code>df.loc[đk, &quot;cột&quot;] = 0</code>.</li>\n<li>Muốn một bảng con riêng để sửa thì <code>con = df[đk].copy()</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import warnings\nimport pandas as pd\ndf = pd.DataFrame({&quot;v&quot;: [1, 5]})\nwith warnings.catch_warnings(record=True) as w:\n    warnings.simplefilter(&quot;always&quot;)\n    df[df[&quot;v&quot;] &gt; 2][&quot;v&quot;] = 0\nprint(df[&quot;v&quot;].tolist(), w[0].category.__name__)\ndf.loc[df[&quot;v&quot;] &gt; 2, &quot;v&quot;] = 0\nprint(df[&quot;v&quot;].tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[1, 5] SettingWithCopyWarning\n[1, 0]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Thấy chương trình không báo lỗi nên tưởng đã sửa xong. In lại bảng mới thấy giá trị cũ.</li>\n</ul>\n"
 },
 {
  "id": 338,
  "title": "<code>.to_dict()</code>: đổi Series hoặc bảng thành dict",
  "code": [
   ".to_dict"
  ],
  "text": [],
  "muc": "7.1",
  "day": 12,
  "html": "<p><code>s.to_dict()</code> đổi Series thành dict thường: nhãn thành key, giá trị thành value.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Series: <code>{nhãn: giá_trị, ...}</code>, theo thứ tự đang có trong Series.</li>\n<li>DataFrame: mặc định <code>{tên_cột: {nhãn_hàng: giá_trị}}</code>, tức dict lồng dict.</li>\n<li><code>orient=&quot;records&quot;</code>: list các dict, mỗi dict là một hàng.</li>\n<li>Hay dùng ở cuối để in kết quả <code>groupby</code> gọn trên một dòng.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ns = pd.Series([3, 1], index=[&quot;b&quot;, &quot;a&quot;])\nprint(s.to_dict())\ndf = pd.DataFrame({&quot;x&quot;: [1, 2]}, index=[&quot;r1&quot;, &quot;r2&quot;])\nprint(df.to_dict())\nprint(df.to_dict(orient=&quot;records&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">{'b': 3, 'a': 1}\n{'x': {'r1': 1, 'r2': 2}}\n[{'x': 1}, {'x': 2}]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Tưởng <code>to_dict()</code> sắp key theo chữ cái. Nó giữ thứ tự của Series: <code>b</code> trước <code>a</code>.</li>\n</ul>\n"
 },
 {
  "id": 339,
  "title": "<code>.merge()</code>: ghép hai bảng theo cột chung",
  "code": [
   ".merge",
   "on=",
   "how="
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>a.merge(b, on=&quot;id&quot;, how=&quot;left&quot;)</code> ghép hai bảng: hàng nào có cùng giá trị ở cột <code>id</code> thì nối với nhau thành một hàng.</p>\n<table>\n<thead>\n<tr>\n<th>Thấy ở đâu</th>\n<th>Nghĩa là gì</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td class=\"w\"><code>how=&quot;inner&quot;</code> (mặc định)</td>\n<td class=\"w\">chỉ giữ <code>id</code> có ở cả hai bảng</td>\n</tr>\n<tr>\n<td class=\"w\"><code>how=&quot;left&quot;</code></td>\n<td class=\"w\">giữ mọi hàng của bảng trái, thiếu bên phải thì <code>NaN</code></td>\n</tr>\n<tr>\n<td class=\"w\"><code>how=&quot;right&quot;</code></td>\n<td class=\"w\">giữ mọi hàng của bảng phải</td>\n</tr>\n<tr>\n<td class=\"w\"><code>how=&quot;outer&quot;</code></td>\n<td class=\"w\">giữ mọi <code>id</code> của cả hai</td>\n</tr>\n</tbody>\n</table>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>on=</code> là tên cột chung để ghép, phải có ở cả hai bảng.</li>\n<li><code>a</code> là bảng trái, <code>b</code> (trong ngoặc) là bảng phải.</li>\n<li>Ví dụ <code>how=&quot;left&quot;</code>: <code>id</code> 1 không có bên <code>b</code> nên <code>ten</code> là <code>NaN</code>; <code>id</code> 2 khớp nên lấy <code>&quot;B&quot;</code>; <code>id</code> 3 chỉ có bên phải nên bị bỏ.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\na = pd.DataFrame({&quot;id&quot;: [1, 2], &quot;v&quot;: [10, 20]})\nb = pd.DataFrame({&quot;id&quot;: [2, 3], &quot;ten&quot;: [&quot;B&quot;, &quot;C&quot;]})\nprint(a.merge(b, on=&quot;id&quot;)[&quot;id&quot;].tolist())\nprint(a.merge(b, on=&quot;id&quot;, how=&quot;left&quot;)[&quot;ten&quot;].tolist())\nprint(a.merge(b, on=&quot;id&quot;, how=&quot;outer&quot;)[&quot;id&quot;].tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[2]\n[nan, 'B']\n[1, 2, 3]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>how=</code>: mặc định là <code>&quot;inner&quot;</code>, hàng không khớp bị mất mà không báo gì.</li>\n</ul>\n"
 },
 {
  "id": 340,
  "title": "<code>.duplicated()</code>: đánh dấu hàng bị trùng",
  "code": [
   ".duplicated",
   ".drop_duplicates",
   "keep=",
   "subset="
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.duplicated()</code> trả Series <code>True</code>/<code>False</code>: hàng nào trùng với một hàng đứng trước thì là <code>True</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mặc định <code>keep=&quot;first&quot;</code>: lần xuất hiện đầu là <code>False</code>, các lần sau là <code>True</code>.</li>\n<li><code>keep=&quot;last&quot;</code>: lần cuối là <code>False</code>. <code>keep=False</code>: mọi hàng trong nhóm trùng đều <code>True</code>.</li>\n<li><code>subset=[&quot;cột&quot;]</code>: chỉ so các cột này. Không ghi thì so mọi cột.</li>\n<li><code>drop_duplicates(...)</code> bỏ luôn các hàng <code>True</code>, cùng các tham số trên.</li>\n<li><code>subset=</code> cũng dùng được trong <code>dropna</code>.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\ndf = pd.DataFrame({&quot;k&quot;: [&quot;A&quot;, &quot;B&quot;, &quot;A&quot;], &quot;v&quot;: [1, 2, 3]})\nprint(df.duplicated().tolist())\nprint(df.duplicated(subset=[&quot;k&quot;]).tolist())\nprint(df.duplicated(subset=[&quot;k&quot;], keep=False).tolist())\nprint(df.drop_duplicates(subset=[&quot;k&quot;])[&quot;v&quot;].tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[False, False, False]\n[False, False, True]\n[True, False, True]\n[1, 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>subset=</code>: so cả cột <code>v</code> khác nhau nên không hàng nào trùng.</li>\n</ul>\n"
 },
 {
  "id": 341,
  "title": "<code>.pivot()</code>: đổi bảng dài thành bảng rộng",
  "code": [
   ".pivot"
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.pivot(index=&quot;A&quot;, columns=&quot;B&quot;, values=&quot;C&quot;)</code> dựng bảng mới: giá trị cột <code>A</code> làm nhãn hàng, giá trị cột <code>B</code> làm tên cột, ô là giá trị cột <code>C</code>.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Mỗi cặp (<code>A</code>, <code>B</code>) chỉ được xuất hiện một lần. Trùng thì báo <code>ValueError</code>, phải bỏ trùng trước.</li>\n<li>Cặp nào không có dữ liệu thì ô đó là <code>NaN</code>.</li>\n<li>Tên cột mới được sắp theo thứ tự chữ cái (hay số).</li>\n<li><code>index=</code>, <code>columns=</code>, <code>values=</code> là tên tham số cố định. <code>&quot;A&quot;</code>, <code>&quot;B&quot;</code>, <code>&quot;C&quot;</code> là tên cột của bạn.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\nd = pd.DataFrame({&quot;gio&quot;: [1, 1, 2], &quot;tram&quot;: [&quot;Y&quot;, &quot;X&quot;, &quot;X&quot;],\n                  &quot;pm&quot;: [30, 12, 15]})\nprint(d.pivot(index=&quot;gio&quot;, columns=&quot;tram&quot;, values=&quot;pm&quot;))\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">tram     X     Y\ngio\n1     12.0  30.0\n2     15.0   NaN\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Pivot khi còn hàng trùng (cùng giờ, cùng trạm): <code>ValueError</code>. Dùng <code>drop_duplicates</code> trước.</li>\n</ul>\n"
 },
 {
  "id": 342,
  "title": "<code>.melt()</code>: đổi bảng rộng thành bảng dài",
  "code": [
   ".melt",
   "id_vars=",
   "var_name=",
   "value_name="
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>df.melt(id_vars=&quot;A&quot;)</code> làm ngược <code>pivot</code>: mỗi ô của các cột còn lại thành một hàng riêng.</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li><code>id_vars=</code>: cột giữ nguyên, được lặp lại cho mỗi hàng mới.</li>\n<li>Các cột khác bị &quot;tan&quot; ra: tên cột vào cột <code>var_name</code>, giá trị ô vào cột <code>value_name</code>.</li>\n<li>Không ghi thì hai cột mới tên là <code>variable</code> và <code>value</code>.</li>\n<li>Số hàng mới = số hàng cũ × số cột bị tan.</li>\n<li>Nhãn hàng cũ bị bỏ. Muốn giữ thì <code>reset_index()</code> trước để nó thành cột.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\nw = pd.DataFrame({&quot;gio&quot;: [1, 2], &quot;X&quot;: [12, 15],\n                  &quot;Y&quot;: [30, 31]})\nm = w.melt(id_vars=&quot;gio&quot;, var_name=&quot;tram&quot;, value_name=&quot;pm&quot;)\nprint(m)\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">   gio tram  pm\n0    1    X  12\n1    2    X  15\n2    1    Y  30\n3    2    Y  31\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Quên <code>reset_index()</code> khi cột thời gian đang là nhãn hàng (sau <code>pivot</code>): mất cột đó sau khi <code>melt</code>.</li>\n</ul>\n"
 },
 {
  "id": 343,
  "title": "<code>pd.concat()</code>: nối nhiều bảng thành một",
  "code": [
   "pd.concat",
   "ignore_index="
  ],
  "text": [],
  "muc": "7.5",
  "day": 12,
  "html": "<p><code>pd.concat([df1, df2])</code> xếp các bảng chồng lên nhau theo hàng (bảng sau nằm dưới bảng trước).</p>\n<p><strong>Quy tắc:</strong></p>\n<ul>\n<li>Truyền một list các bảng, không phải từng bảng rời.</li>\n<li>Giữ nhãn cũ của từng bảng, nên nhãn có thể bị lặp.</li>\n<li><code>ignore_index=True</code>: bỏ nhãn cũ, đánh lại <code>0, 1, 2...</code>.</li>\n<li>Cột khớp theo tên. Cột chỉ có ở một bảng thì bảng kia điền <code>NaN</code>.</li>\n<li><code>axis=1</code>: đặt cạnh nhau theo cột thay vì chồng lên.</li>\n</ul>\n<pre><code class=\"language-python\">import pandas as pd\na = pd.DataFrame({&quot;v&quot;: [1, 2]})\nb = pd.DataFrame({&quot;v&quot;: [3]})\nprint(pd.concat([a, b]).index.tolist())\nprint(pd.concat([a, b], ignore_index=True).index.tolist())\n</code></pre>\n<p><strong>Kết quả khi chạy:</strong></p>\n<pre><code class=\"language-text\">[0, 1, 0]\n[0, 1, 2]\n</code></pre>\n<p><strong>⚠ Dễ sai:</strong></p>\n<ul>\n<li>Viết <code>pd.concat(a, b)</code> không có list: lỗi <code>TypeError</code>.</li>\n</ul>\n"
 }
];
