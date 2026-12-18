## `if`: chạy một khối lệnh khi điều kiện đúng
code: `if`
muc: 1.2

`if` hỏi Python "điều kiện này có đúng không". Đúng thì chạy khối thụt lề bên dưới, sai thì bỏ qua khối đó.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| đầu dòng `if x > 0:` | câu lệnh rẽ nhánh |
| `a if đk else b` | chọn một trong hai giá trị (toán tử 3 ngôi) |
| `[x for x in L if x > 0]` | bộ lọc: chỉ giữ phần tử thỏa điều kiện |

**Quy tắc:**
- Điều kiện không cần là `True`/`False`. Python tự xét giá trị đó là đúng hay sai: `0`, `""`, `[]`, `None` là sai (falsy), còn lại là đúng.
- Cuối dòng `if` bắt buộc có `:`. Các dòng thuộc khối phải thụt vào bằng nhau.
- Nhiều `if` rời nhau thì Python xét từng cái, có thể chạy nhiều khối. Chuỗi `if/elif` thì dừng ở nhánh đúng đầu tiên.

```python
x = 15
if x > 10:
    print("lớn")
if x > 5:              # if rời: vẫn được xét
    print("vừa")
L = []
if L:                  # list rỗng là sai
    print("có phần tử")
print("hết")
```

**Kết quả khi chạy:**
```text
lớn
vừa
hết
```

**⚠ Dễ sai:**
- Viết `if x = 5:` (một dấu bằng): lỗi `SyntaxError`. So sánh phải dùng `==`.
- Dùng hai `if` rời khi ý là "chỉ một nhánh": cả hai khối cùng chạy như ví dụ trên. Dùng `elif`.

## `elif`: "nếu không thì xét tiếp điều kiện này"
code: `elif`
muc: 1.2

`elif` là viết tắt của "else if". Nó chỉ được xét khi mọi điều kiện phía trên nó đều sai.

**Quy tắc:**
- Python xét `if`, rồi từng `elif` từ trên xuống. Gặp điều kiện đúng đầu tiên thì chạy khối đó và bỏ qua toàn bộ phần còn lại, kể cả `else`.
- Vì vậy thứ tự các nhánh quyết định kết quả: tới được một `elif` nghĩa là các điều kiện trên đã sai.
- `elif` phải đứng ngay sau một khối `if` hoặc `elif`, thẳng cột với `if`. Có bao nhiêu `elif` cũng được.

```python
d = 9
if d >= 8:
    print("Giỏi")
elif d >= 6.5:    # cũng đúng nhưng không được xét
    print("Khá")
if d >= 6.5:            # đổi thứ tự hai điều kiện
    print("Khá")
elif d >= 8:
    print("Giỏi")
```

**Kết quả khi chạy:**
```text
Giỏi
Khá
```

**⚠ Dễ sai:**
- Đặt điều kiện rộng (`d >= 6.5`) trước điều kiện hẹp (`d >= 8`): nhánh hẹp không bao giờ chạy.
- Viết `else if` như C/Java: Python báo `SyntaxError`, phải viết `elif`.

## `else`: nhánh chạy khi các điều kiện trên đều sai
code: `else`
muc: 1.2

`else` không có điều kiện. Nó là "trường hợp còn lại".

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| sau `if` / `elif` | chạy khi mọi điều kiện phía trên đều sai |
| `a if đk else b` | giá trị lấy khi điều kiện sai |
| sau `for` / `while` | chạy khi vòng lặp chạy hết, không bị `break` |
| sau `try` / `except` | chạy khi khối `try` không có lỗi |

**Quy tắc:**
- `else` luôn kết thúc bằng `:` và không kèm điều kiện nào.
- `else` của vòng lặp: Python nhớ vòng lặp có bị `break` không. Không bị `break` thì chạy `else`, bị `break` thì bỏ qua.

```python
for x in [1, 3, 5]:
    if x % 2 == 0:
        print("có số chẵn", x)
        break
else:
    print("không có số chẵn")
n = 4
print("chẵn" if n % 2 == 0 else "lẻ")
```

**Kết quả khi chạy:**
```text
không có số chẵn
chẵn
```

**⚠ Dễ sai:**
- Viết `else x > 5:`: lỗi `SyntaxError`. Cần điều kiện thì dùng `elif`.
- Tưởng `else` của `for` chạy "khi vòng lặp không chạy lần nào". Nó chạy khi vòng lặp không bị `break`. Đổi list ở trên thành `[1, 4]` thì in `có số chẵn 4` và không in dòng `else`.

## Toán tử 3 ngôi: chọn một trong hai giá trị trên một dòng
text: toán tử 3 ngôi; toán tử ba ngôi; biểu thức điều kiện
muc: 1.2

Dạng `A if điều_kiện else B` là một `if/else` viết gọn thành một giá trị.

**Quy tắc:**
- Python tính `điều_kiện` trước. Đúng thì tính và trả về `A`, sai thì tính và trả về `B`. Vế không được chọn không được tính.
- Bắt buộc có `else`. Kết quả là một giá trị nên gán được, in được, đặt trong comprehension được.
- Đọc từ giữa ra: "lấy `A` nếu đúng, không thì lấy `B`".

```python
pm25 = 40
label = "High" if pm25 > 35 else "Normal"
print(label)
pm25 = 35                        # đổi dữ liệu: đúng ở biên
print("High" if pm25 > 35 else "Normal")
L = [3, -1, 4]
print([x if x > 0 else 0 for x in L])
print([x for x in L if x > 0])
```

**Kết quả khi chạy:**
```text
High
Normal
[3, 0, 4]
[3, 4]
```

**⚠ Dễ sai:**
- Viết `"High" if pm25 > 35` mà thiếu `else`: lỗi `SyntaxError`.
- Trong comprehension, `if ... else` đứng trước `for` là đổi giá trị (giữ đủ 3 phần tử). `if` đứng sau `for` là lọc (bỏ phần tử). Hai chỗ đặt cho hai kết quả khác nhau như hai dòng cuối.

## `for`: lặp qua từng phần tử của một dãy
code: `for`
muc: 1.2

`for x in dãy:` lấy lần lượt từng phần tử của `dãy`, gán vào tên `x`, rồi chạy khối bên dưới một lần cho mỗi phần tử.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| đầu dòng `for x in L:` | vòng lặp |
| `[... for x in L]` | phần lặp của comprehension |

**Quy tắc:**
- `x` là tên tự đặt. Mỗi lượt Python gán lại `x` bằng phần tử kế tiếp. Duyệt chuỗi được từng ký tự, duyệt dict được từng key.
- `for a, b in dãy:` thì mỗi phần tử được mở ra (unpack) vào `a` và `b` theo vị trí.
- Hết vòng lặp, tên `x` vẫn còn và giữ giá trị của lượt cuối.

```python
for ch in "abc":
    print(ch, end=" ")
print()
D = {"x": 1, "y": 2}
for k in D:
    print(k, D[k])
for i in range(3):
    pass
print("i sau vòng lặp:", i)
```

**Kết quả khi chạy:**
```text
a b c
x 1
y 2
i sau vòng lặp: 2
```

**⚠ Dễ sai:**
- Gán `x = x * 2` trong thân vòng lặp rồi tưởng list đổi theo. `x` chỉ là tên tạm, list giữ nguyên. Muốn đổi thì tạo list mới hoặc gán `L[i] = ...`.
- Thêm hay xóa phần tử của chính list đang duyệt: vòng lặp bỏ sót phần tử. Duyệt trên bản sao `L[:]` hoặc tạo list mới.

## `while`: lặp chừng nào điều kiện còn đúng
code: `while`
muc: 1.2

`while điều_kiện:` kiểm tra điều kiện, đúng thì chạy thân một lượt, rồi quay lại kiểm tra tiếp.

**Quy tắc:**
- Điều kiện được kiểm tra trước mỗi lượt. Sai ngay từ đầu thì thân không chạy lần nào.
- Trong thân phải có lệnh làm điều kiện tới lúc sai (như `n += 1`), nếu không vòng lặp chạy mãi.
- Dùng `while` khi không biết trước số lượt. Biết trước số lượt hoặc duyệt một dãy thì dùng `for`.

```python
n = 0
while n < 3:
    n += 1
    print("lượt", n)
print("sau vòng:", n)
k = 10
while k < 3:              # sai ngay từ đầu
    print("không bao giờ in")
print("k =", k)
```

**Kết quả khi chạy:**
```text
lượt 1
lượt 2
lượt 3
sau vòng: 3
k = 10
```

**⚠ Dễ sai:**
- Quên `n += 1`: điều kiện luôn đúng, chương trình treo.
- Đếm sai số lượt: `n` dừng ở `3` vì lúc `n` là `3` thì `3 < 3` sai. Lượt cuối in `lượt 3` vì `n += 1` chạy trước `print`.

## `break`: thoát hẳn vòng lặp
code: `break`
muc: 1.2

`break` dừng vòng lặp ngay lập tức. Các lệnh còn lại của lượt đó và mọi lượt sau đều không chạy.

**Quy tắc:**
- `break` chỉ thoát vòng lặp gần nhất chứa nó. Ở vòng lặp lồng nhau, vòng ngoài vẫn chạy tiếp.
- Vòng lặp bị `break` thì phần `else` của vòng lặp (nếu có) bị bỏ qua.
- `break` chỉ dùng được trong `for` hoặc `while`.

```python
for i in range(3):
    for j in range(3):
        if j == 1:
            break              # chỉ thoát vòng j
        print(i, j)
print("xong")
```

**Kết quả khi chạy:**
```text
0 0
1 0
2 0
xong
```

**⚠ Dễ sai:**
- Tưởng `break` thoát cả hai vòng. Ở ví dụ, vòng `i` vẫn chạy đủ 3 lượt, chỉ vòng `j` dừng ở `j == 1`.
- Nhầm `break` với `continue`: `continue` chỉ bỏ một lượt.

## `continue`: bỏ phần còn lại của lượt này, sang lượt kế
code: `continue`
muc: 1.2

`continue` nhảy ngay về đầu vòng lặp để xét phần tử kế tiếp. Vòng lặp không dừng.

**Quy tắc:**
- Các lệnh đứng sau `continue` trong lượt đó bị bỏ qua.
- Với `for`, lượt kế lấy phần tử tiếp theo. Với `while`, Python quay lại kiểm tra điều kiện.
- Hay dùng để "bỏ qua dữ liệu xấu": gặp giá trị không hợp lệ thì `continue`.

```python
tong = 0
for x in [5, -2, 7, -1]:
    if x < 0:
        continue           # bỏ số âm, xét số tiếp
    tong += x
print(tong)
tong = 0
for x in [5, -2, 7, -1]:
    if x < 0:
        break              # đổi thành break: dừng hẳn ở -2
    tong += x
print(tong)
```

**Kết quả khi chạy:**
```text
12
5
```

**⚠ Dễ sai:**
- Trong `while`, đặt `continue` trước lệnh tăng biến đếm (`n += 1`): lệnh tăng bị bỏ qua, vòng lặp chạy mãi.

## `in`: "có nằm trong không" và một phần của `for`
code: `in`, `not in`
muc: 1.1

`in` có hai vai trò, tùy chỗ đứng.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `for x in dãy:` | lấy lần lượt từng phần tử (cú pháp của `for`) |
| `x in L`, `x in t`, `x in S` | `True` nếu có phần tử bằng `x` |
| `"ab" in "cabd"` | `True` nếu là chuỗi con liền nhau |
| `k in D` | chỉ kiểm tra key, không kiểm tra value |
| `x not in L` | ngược lại của `x in L` |

**Quy tắc:**
- Phép `in` trả về `True` hoặc `False`, so từng phần tử bằng `==`.
- Với dict, muốn kiểm tra value thì viết `x in D.values()`.

```python
print(3 in [1, 2, 3], "ac" in "abc", "bc" in "abc")
D = {"oreo": 5}
print("oreo" in D, 5 in D, 5 in D.values())
print(2 not in {1, 2})
```

**Kết quả khi chạy:**
```text
True False True
True False True
False
```

**⚠ Dễ sai:**
- Tưởng `5 in D` tìm trong value: nó tìm trong key nên ra `False`.
- Tưởng `"ac" in "abc"` là `True`: chuỗi con phải liền nhau.

## `not`: đảo đúng thành sai, sai thành đúng
code: `not`
muc: 1.1

`not x` trả về `True` nếu `x` được coi là sai, và `False` nếu `x` được coi là đúng.

**Quy tắc:**
- `not` luôn trả về đúng `True` hoặc `False`, khác với `and`, `or` (trả về một trong hai vế).
- `not` được tính sau phép so sánh: `not a == b` nghĩa là `not (a == b)`.
- `not in` và `is not` là toán tử riêng, đọc liền: `x not in L`, `x is not None`.

```python
print(not 0, not "", not [1], not None)
L = []
if not L:
    print("list rỗng")
print(not 1 == 2)
```

**Kết quả khi chạy:**
```text
True True False True
list rỗng
True
```

**⚠ Dễ sai:**
- Viết `!x` như C/Java: lỗi `SyntaxError`. Python dùng chữ `not`.
- Với mảng NumPy phải dùng `~` thay cho `not`.

## `and`: đúng khi cả hai vế đúng
code: `and`
muc: 1.1

`x and y` dùng để ghép hai điều kiện: cả hai đúng thì kết quả mới đúng.

**Quy tắc:**
- Python xét `x` trước. `x` sai thì trả về luôn `x`, không tính `y`. `x` đúng thì trả về `y`.
- Vì vậy kết quả là một trong hai vế, không luôn là `True`/`False`: `2 and 5` ra `5`, `0 and 5` ra `0`.
- Thứ tự ưu tiên: `not` trước, rồi `and`, rồi `or`.

```python
print(True and False, 3 > 1 and 2 > 1)
print(2 and 5, 0 and 5, [] and 5)
x = 0
print(x != 0 and 10 / x > 1)   # vế sau không chạy
```

**Kết quả khi chạy:**
```text
False True
5 0 []
False
```

**⚠ Dễ sai:**
- Viết `0 and 5` ra `False`. `and` trả về chính vế làm nó dừng, ở đây là `0`.
- Dùng `and` với mảng NumPy hoặc cột pandas: lỗi `ValueError`. Phải dùng `&` và đặt ngoặc quanh từng điều kiện.

## `or`: đúng khi ít nhất một vế đúng
code: `or`
muc: 1.1

`x or y` đúng khi `x` đúng hoặc `y` đúng.

**Quy tắc:**
- Python xét `x` trước. `x` đúng thì trả về luôn `x`, không tính `y`. `x` sai thì trả về `y`.
- Hay dùng để đặt giá trị dự phòng: `ten or "Ẩn danh"` lấy `"Ẩn danh"` khi `ten` rỗng.
- Mỗi vế là một điều kiện riêng. `x == 1 or 2` nghĩa là `(x == 1) or 2`.

```python
print(0 or 5, "" or "mặc định", 3 or 5)
ten = ""
print(ten or "Ẩn danh")
print(True or 1 / 0)          # vế sau không chạy
x = 5
print(x == 1 or 2)            # bẫy: là (x == 1) or 2
```

**Kết quả khi chạy:**
```text
5 mặc định 3
Ẩn danh
True
2
```

**⚠ Dễ sai:**
- Viết `if x == 1 or 2:` để hỏi "x là 1 hoặc 2". Vế `2` luôn đúng nên `if` luôn chạy. Viết đúng: `x == 1 or x == 2`, hoặc `x in (1, 2)`.

## Short-circuit: `and`/`or` dừng sớm, bỏ qua vế sau
text: short-circuit; đánh giá tắt
muc: 1.1

Short-circuit (đánh giá tắt) là việc `and`, `or` ngừng tính ngay khi đã biết kết quả, không chạy vế sau.

**Quy tắc:**
- `and` dừng ở vế sai đầu tiên. `or` dừng ở vế đúng đầu tiên. Kết quả là chính giá trị ở chỗ dừng.
- Không dừng sớm được thì kết quả là vế cuối cùng.
- Dùng để chặn lỗi: đặt điều kiện an toàn đứng trước, như `x != 0 and 10 / x > 1`.

```python
def f(v):
    print("tính", v)
    return v
print(f(0) and f(1))
print(f(2) or f(3))
print(f(0) or f(4))
```

**Kết quả khi chạy:**
```text
tính 0
0
tính 2
2
tính 0
tính 4
4
```

Dòng `tính 1` và `tính 3` không xuất hiện: hai lần gọi đó bị bỏ qua.

**⚠ Dễ sai:**
- Đảo thứ tự thành `10 / x > 1 and x != 0`: vế chia chạy trước, `x = 0` thì lỗi `ZeroDivisionError`.

## Truthy / falsy: giá trị được coi là đúng hay sai
text: truthy; falsy
muc: 1.1

Ở chỗ cần điều kiện (`if`, `while`, `and`, `or`, `not`, `bool()`), Python coi mọi giá trị là "đúng" (truthy) hoặc "sai" (falsy).

**Quy tắc:**
- Falsy chỉ gồm: `False`, `None`, số không (`0`, `0.0`), và mọi thứ rỗng (`""`, `[]`, `()`, `{}`, `set()`, `range(0)`).
- Mọi giá trị khác là truthy, kể cả `-1`, `"0"`, `" "`, `[0]`.
- Lý do dễ nhớ: "rỗng hoặc bằng không thì là sai".

```python
for v in [0, -1, "", "0", " ", [], [0], None]:
    print(repr(v), bool(v))
```

**Kết quả khi chạy:**
```text
0 False
-1 True
'' False
'0' True
' ' True
[] False
[0] True
None False
```

**⚠ Dễ sai:**
- Tưởng chuỗi `"0"` hay `"False"` là sai: chuỗi có ký tự nào thì là đúng.
- Viết `if L == True:` để hỏi list có phần tử không: `[1] == True` là `False`. Viết `if L:`.

## `def`: định nghĩa (tạo) một hàm
code: `def`, `->`

`def tên(tham_số):` tạo ra một hàm. Thân hàm chưa chạy lúc này, chỉ chạy mỗi khi bạn gọi `tên(...)`.

**Quy tắc:**
- Bắt buộc: chữ `def`, cặp ngoặc `()` và dấu `:`, thân thụt lề. Tên hàm và tên tham số là tên tự đặt.
- Gọi hàm thì tham số nhận giá trị của đối số theo vị trí, rồi thân chạy từ trên xuống.
- Hàm không có `return` thì trả về `None`.
- `-> int` hay `x: int` chỉ là ghi chú kiểu cho người đọc. Python không kiểm tra.

```python
def chao(ten):
    print("Xin chào", ten)
print("trước khi gọi")
kq = chao("An")
print(kq)
def binh_phuong(x: int) -> int:
    return x * x
print(binh_phuong(2.5))       # ghi int nhưng vẫn nhận 2.5
```

**Kết quả khi chạy:**
```text
trước khi gọi
Xin chào An
None
6.25
```

**⚠ Dễ sai:**
- Gọi hàm ở dòng nằm trên dòng `def`: lỗi `NameError`, vì lúc đó hàm chưa được tạo.
- Quên ngoặc: `chao` là chính cái hàm, `chao("An")` mới là gọi hàm.

## `return`: kết thúc hàm và trả giá trị về chỗ gọi
code: `return`

`return giá_trị` dừng hàm ngay lập tức và đưa `giá_trị` về chỗ đã gọi hàm.

**Quy tắc:**
- Mọi dòng sau `return` trong lần gọi đó không chạy. `return` trong vòng lặp cũng thoát luôn cả hàm.
- `return a, b` trả về một tuple `(a, b)`. Bên ngoài có thể mở ra: `q, r = f()`.
- Không có `return`, hoặc `return` trống, thì hàm trả về `None`.
- `print` chỉ hiện chữ ra màn hình. `return` mới đưa giá trị ra để gán hay tính tiếp.

```python
def kiem_tra(n):
    if n < 0:
        return "âm"
    return "không âm"
def chia(a, b):
    return a // b, a % b
print(kiem_tra(-3), kiem_tra(0))
print(chia(7, 2))
q, r = chia(7, 2)
print(q, r)
```

**Kết quả khi chạy:**
```text
âm không âm
(3, 1)
3 1
```

**⚠ Dễ sai:**
- Hàm chỉ `print` kết quả mà không `return`: `x = f()` thì `x` là `None`.
- Đặt `return` trong thân `for` ngay lượt đầu: hàm thoát sau phần tử đầu tiên, các phần tử sau không được xét.

## `pass`: lệnh không làm gì
code: `pass`
muc: 1.2

`pass` là một lệnh trống. Dùng khi cú pháp bắt buộc phải có một khối lệnh mà bạn chưa muốn viết gì.

**Quy tắc:**
- Sau `if`, `for`, `while`, `def`, `class`... phải có ít nhất một lệnh thụt lề. Chưa có gì để viết thì đặt `pass`.
- `pass` không nhảy, không thoát. Chương trình chạy tiếp lệnh ngay sau nó.
- Hàm chỉ có `pass` trả về `None`.

```python
for i in range(3):
    if i == 1:
        pass                # không làm gì, vẫn chạy print
    print(i)
def chua_viet():
    pass
print(chua_viet())
```

**Kết quả khi chạy:**
```text
0
1
2
None
```

**⚠ Dễ sai:**
- Nhầm `pass` với `continue`. Đổi `pass` thành `continue` ở trên thì số `1` không được in.
- Để khối trống, không có lệnh nào: lỗi `IndentationError`.

## `import`, `from`, `as`: nạp module và đặt tên
code: `import`, `from`, `as`

`import` nạp một module (một bộ hàm viết sẵn) để dùng trong chương trình.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `import math` | gọi qua tên module: `math.sqrt(4)` |
| `import numpy as np` | nạp rồi gọi bằng tên ngắn `np` |
| `from math import sqrt` | lấy riêng `sqrt`, gọi thẳng `sqrt(4)` |
| `except ValueError as e` | `e` là tên đặt cho lỗi vừa bắt |
| `with open(...) as f` | `f` là tên đặt cho thứ vừa mở |

**Quy tắc:**
- Tên sau `as` là tên tự đặt (`np`, `pd` chỉ là quy ước). Sau đó phải gọi bằng đúng tên đó.
- `from M import x` chỉ đưa tên `x` vào, không đưa tên `M`.

```python
import math
from math import sqrt
import math as m
print(math.sqrt(16), sqrt(16), m.pi > 3)
try:
    print(pi)
except NameError as e:
    print("NameError:", e)
```

**Kết quả khi chạy:**
```text
4.0 4.0 True
NameError: name 'pi' is not defined
```

**⚠ Dễ sai:**
- Viết `import numpy as np` rồi gọi `numpy.array(...)`: lỗi `NameError`, vì tên được đặt là `np`.
- Dùng `pi` trong khi chỉ `import math`: phải viết `math.pi`.

## `True`, `False`: hai giá trị đúng và sai
code: `True`, `False`
muc: 1.1

`True` và `False` là hai giá trị của kiểu `bool`. Phép so sánh luôn trả về một trong hai.

**Quy tắc:**
- Viết hoa chữ đầu. `true`, `false` là tên không tồn tại.
- `bool` là một loại số nguyên: `True` bằng `1`, `False` bằng `0`. Vì vậy `sum` của một list điều kiện chính là số điều kiện đúng.

```python
print(3 > 2, type(True))
print(True + True, True == 1)
print(sum([5 > 3, 2 > 3, 4 > 3]))
try:
    print(true)
except NameError as e:
    print("NameError:", e)
```

**Kết quả khi chạy:**
```text
True <class 'bool'>
2 True
2
NameError: name 'true' is not defined
```

**⚠ Dễ sai:**
- Viết `"True"` có nháy: đó là chuỗi, không phải giá trị đúng/sai. `"False"` vẫn là truthy.

## `None`: giá trị "không có gì"
code: `None`, `NoneType`

`None` là giá trị đặc biệt nghĩa là "không có giá trị". Kiểu của nó là `NoneType`, và chỉ có đúng một `None`.

**Quy tắc:**
- Hàm không `return` trả về `None`. Các method sửa tại chỗ như `L.sort()`, `L.append(x)`, `D.update(...)` cũng trả về `None`.
- `None` là falsy. Kiểm tra bằng `x is None` (khuyên dùng) hoặc `x == None`.
- `print(None)` in chữ `None`.

```python
L = [3, 1]
kq = L.sort()
print(kq, L)
print(type(kq).__name__, kq is None)
try:
    kq.append(5)
except AttributeError as e:
    print("AttributeError:", e)
```

**Kết quả khi chạy:**
```text
None [1, 3]
NoneType True
AttributeError: 'NoneType' object has no attribute 'append'
```

**⚠ Dễ sai:**
- Viết `L = L.sort()`: `L` thành `None`, lệnh sau dùng `L` thì lỗi `AttributeError` như trên.

## `assert`: tự kiểm tra, sai thì dừng chương trình
code: `assert`, `AssertionError`

`assert điều_kiện, "thông báo"` nghĩa là "tôi chắc chắn điều kiện này đúng". Đúng thì không có gì xảy ra. Sai thì Python báo lỗi `AssertionError` kèm thông báo.

**Quy tắc:**
- `assert` là lệnh, không phải hàm. Phần `, "thông báo"` có thể bỏ.
- Hay dùng trong bài tập để tự kiểm tra kết quả: `assert f(2) == 4`.
- `assert (x == 1)` vẫn đúng ý. Nhưng `assert (x == 1, "msg")` là assert một tuple, mà tuple có phần tử luôn truthy, nên không bao giờ báo lỗi.

```python
def chia(a, b):
    assert b != 0, "b phải khác 0"
    return a / b
print(chia(6, 3))
try:
    chia(1, 0)
except AssertionError as e:
    print("AssertionError:", e)
```

**Kết quả khi chạy:**
```text
2.0
AssertionError: b phải khác 0
```

**⚠ Dễ sai:**
- Bọc cả điều kiện và thông báo trong một cặp ngoặc: kiểm tra không còn tác dụng (xem quy tắc 3).

## `del`: xóa phần tử, cặp key, hoặc tên
code: `del`
muc: 1.3

`del` là lệnh xóa. Nó không trả về giá trị nào.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `del L[i]` | xóa phần tử ở vị trí `i`, phía sau dồn lên |
| `del L[a:b]` | xóa cả một đoạn |
| `del D[key]` | xóa cặp có key đó; key không có thì `KeyError` |
| `del x` | xóa tên `x`; object vẫn còn nếu tên khác đang trỏ tới |

```python
L = [10, 20, 30, 40]
del L[1]
print(L)
del L[0:2]
print(L)
D = {"a": 1, "b": 2}
del D["a"]
print(D)
x = [1]
y = x
del x                    # chỉ xóa tên x
print(y)
```

**Kết quả khi chạy:**
```text
[10, 30, 40]
[40]
{'b': 2}
[1]
```

**⚠ Dễ sai:**
- Nhầm `del L[1]` (xóa theo vị trí) với `L.remove(1)` (xóa giá trị 1).
- Viết `v = del D["a"]`: lỗi `SyntaxError`. Cần lấy value khi xóa thì dùng `D.pop("a")`.

## `...`: dấu ba chấm, chỗ lược bớt
code: `...`

Trong tài liệu và đề, `...` thường nghĩa là "phần lược bớt" hoặc "chỗ bạn tự điền", ví dụ `float(input(...))`.

**Quy tắc:**
- Bản thân Python cũng hiểu `...`: đó là một giá trị tên là `Ellipsis`. Vì vậy `...` đặt làm thân hàm vẫn chạy, giống `pass`.
- Khi đọc đề, thay `...` bằng nội dung thật. Chép nguyên `...` vào bài thì code vẫn chạy nhưng không làm đúng việc cần làm.

```python
def sau_nay():
    ...
print(sau_nay())
print(...)
x = ...
print(x is Ellipsis)
```

**Kết quả khi chạy:**
```text
None
Ellipsis
True
```

**⚠ Dễ sai:**
- Thấy `...` trong khối kết quả của tài liệu: đó là chỗ người viết bỏ bớt dòng, không phải Python in ra.

## Thụt lề: cách Python biết lệnh nào thuộc khối nào
code: `IndentationError`
text: thụt lề; khối lệnh
muc: 1.2

Python không dùng `{ }` để gom lệnh. Nó nhìn khoảng trắng đầu dòng (thụt lề) để biết lệnh nào nằm trong `if`, `for`, `def`...

**Quy tắc:**
- Dòng kết thúc bằng `:` mở ra một khối. Các dòng thuộc khối phải thụt vào bằng nhau, quy ước 4 dấu cách.
- Dòng đầu tiên thụt ít lại (thẳng cột với dòng có `:`) là đã ra khỏi khối.
- Thụt lệch, hoặc sau `:` không có dòng thụt nào: lỗi `IndentationError`.

```python
tong = 0
for x in [1, 2, 3]:
    tong += x
    print("trong:", tong)     # thụt: chạy mỗi lượt
print("ngoài:", tong)         # không thụt: chạy một lần
try:
    exec("if True:\nprint('x')")
except IndentationError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
trong: 1
trong: 3
trong: 6
ngoài: 6
IndentationError
```

**⚠ Dễ sai:**
- Thụt `print` vào trong `for` khi chỉ muốn in kết quả cuối: in ra nhiều dòng thay vì một dòng.
- `return` thụt nhầm vào trong vòng lặp: hàm thoát ngay lượt đầu.

## `=`: gán, dán một tên lên một giá trị
code: `=`
muc: 4.1

Một dấu `=` là phép gán: tính vế phải, rồi dán tên ở vế trái lên kết quả đó.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `x = 5` | gán: tên `x` trỏ tới giá trị `5` |
| `a, b = 1, 2` | gán nhiều tên một lúc (unpacking) |
| `f(sep="-")`, `sorted(L, key=len)` | truyền đối số theo tên |
| `def f(n=0):` | giá trị mặc định của tham số |
| `x == 5` (hai dấu) | so sánh, không phải gán |

**Quy tắc:**
- Vế phải được tính xong trước, rồi mới gán. Nên `x = x + 1` hợp lệ: dùng `x` cũ để tính, rồi `x` trỏ sang kết quả mới.
- `=` không sao chép. `b = a` chỉ cho `b` trỏ cùng object với `a`.

```python
x = 5
x = x + 1
print(x)
a = [1, 2]
b = a                # không copy
b.append(3)
print(a)
a, b = 1, 2
a, b = b, a          # vế phải thành (2, 1) trước
print(a, b)
```

**Kết quả khi chạy:**
```text
6
[1, 2, 3]
2 1
```

**⚠ Dễ sai:**
- Viết `if x = 5:` hoặc `5 = x`: lỗi `SyntaxError`.
- Tưởng `b = a` tạo bản sao list: sửa qua `b` thì `a` cũng đổi.

## `==`: so sánh hai giá trị có bằng nhau không
code: `==`
muc: 4.2

`a == b` trả về `True` nếu hai giá trị bằng nhau, `False` nếu khác.

**Quy tắc:**
- So giá trị, không so kiểu số: `3 == 3.0` là `True`. Nhưng chuỗi và số luôn khác nhau: `"1" == 1` là `False` (không báo lỗi).
- List, tuple so từng phần tử theo thứ tự. Set và dict không quan tâm thứ tự.
- `==` hỏi "giá trị có bằng không". `is` hỏi "có phải cùng một object không".
- Số thực có sai số nhỏ: `0.1 + 0.2 == 0.3` là `False`. Làm tròn trước khi so.

```python
print(3 == 3.0, "1" == 1)
print([1, 2] == [1, 2], [1, 2] == [2, 1])
print({1, 2} == {2, 1})
print(0.1 + 0.2 == 0.3, round(0.1 + 0.2, 2) == 0.3)
a = [1]
b = [1]
print(a == b, a is b)
```

**Kết quả khi chạy:**
```text
True False
True False
True
False True
True False
```

**⚠ Dễ sai:**
- So `input()` với số: `input()` trả về chuỗi nên `input() == 5` luôn `False`. Đổi bằng `int(...)` trước.

## `!=`: khác nhau
code: `!=`
muc: 1.1

`a != b` là `True` khi hai giá trị khác nhau. Nó luôn ngược với `a == b`.

**Quy tắc:**
- So theo giá trị giống `==`: `3 != 3.0` là `False` vì `3 == 3.0`.
- `x != 5` cùng nghĩa với `not x == 5`.
- Ghép nhiều điều kiện "khác" thì dùng `and`. `x != 1 or x != 2` luôn đúng với mọi `x`.

```python
print(3 != 4, 3 != 3.0, "a" != "A")
x = 5
print(not x == 5, x != 5)
for x in [1, 2, 3]:
    print(x, x != 1 or x != 2, x != 1 and x != 2)
```

**Kết quả khi chạy:**
```text
True False True
False False
1 True False
2 True False
3 True True
```

**⚠ Dễ sai:**
- Viết `x != 1 or x != 2` khi ý là "x không phải 1 cũng không phải 2". Cột giữa luôn `True`. Viết `and`, hoặc `x not in (1, 2)`.

## `<`, `>`, `<=`, `>=`: so sánh lớn nhỏ
code: `<`, `>`, `<=`, `>=`
muc: 1.1

Các phép so sánh lớn nhỏ trả về `True` hoặc `False`.

**Quy tắc:**
- Viết nối được: `0 < x < 10` nghĩa là `0 < x and x < 10`.
- Chuỗi so từng ký tự từ trái sang theo mã ký tự: chữ hoa đứng trước chữ thường, và `"10" < "9"` vì `"1"` đứng trước `"9"`.
- List, tuple so phần tử đầu trước. Bằng nhau mới so phần tử kế.
- Số với chuỗi không so được: lỗi `TypeError`.

```python
x = 5
print(0 < x < 10, 1 < x > 3)
print("apple" < "banana", "Z" < "a", "10" < "9")
print([1, 5] < [2, 0], (1, 2) < (1, 3))
try:
    print(3 < "4")
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
True True
True True True
True True
TypeError
```

**⚠ Dễ sai:**
- So số đọc từ file hoặc `input()` khi còn là chuỗi: `"10" < "9"` ra `True`. Đổi `int`/`float` trước khi so.
- Viết `=<` hoặc `=>`: lỗi cú pháp. Dấu `=` luôn đứng sau.

## `+=`: tính rồi gán lại vào chính tên đó
code: `+=`, `-=`, `*=`, `/=`, `//=`, `%=`
muc: 1.1

`x += 1` là cách viết gọn của `x = x + 1`. Tương tự `-=`, `*=`, `/=`, `//=`, `%=`.

**Quy tắc:**
- Với số và chuỗi: tính giá trị mới rồi gán lại tên. Object cũ không bị sửa.
- Với list: `L += [x]` sửa ngay list đang có (giống `L.extend([x])`). Mọi tên cùng trỏ list đó đều thấy thay đổi.
- `L = L + [x]` thì khác: tạo list mới rồi dán tên `L` sang. Tên khác vẫn trỏ list cũ.
- Tên phải có giá trị từ trước. `n += 1` khi chưa có `n` thì lỗi `NameError`.

```python
n = 10
n -= 3
n *= 2
print(n)
A = [1, 2]
B = A
B += [3]
print(A)
A = [1, 2]
B = A
B = B + [3]
print(A, B)
```

**Kết quả khi chạy:**
```text
14
[1, 2, 3]
[1, 2] [1, 2, 3]
```

**⚠ Dễ sai:**
- Đếm bằng `D[k] += 1` khi `k` chưa có trong dict: lỗi `KeyError`. Dùng `D[k] = D.get(k, 0) + 1`.
- `L += 5` lỗi `TypeError`: vế phải phải là thứ duyệt được, như `[5]`.

## `**`: lũy thừa, hoặc mở dict
code: `**`
muc: 1.1

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `a ** b` | lũy thừa: `2 ** 3` là `8` |
| `def f(**kwargs)` | gom các đối số theo tên thành dict (xem `**kwargs`) |
| `f(**d)` | mở dict `d` thành các đối số theo tên |
| `{**d1, **d2}` | mở hai dict, gộp thành dict mới; key trùng thì dict viết sau thắng |

**Quy tắc (lũy thừa):**
- Tính từ phải sang trái: `2 ** 3 ** 2` là `2 ** 9`.
- `**` tính trước dấu trừ đứng đầu: `-2 ** 2` là `-(2 ** 2)`.
- Số mũ âm hoặc số mũ thực ra số thực: `2 ** -1` là `0.5`, `9 ** 0.5` là căn bậc hai.

```python
print(2 ** 10, 2 ** -1, 9 ** 0.5)
print(-2 ** 2, (-2) ** 2, 2 ** 3 ** 2)
d1 = {"a": 1, "b": 2}
d2 = {"b": 9}
print({**d1, **d2})
def f(a, b):
    return a - b
print(f(**{"b": 1, "a": 5}))   # thành f(b=1, a=5)
```

**Kết quả khi chạy:**
```text
1024 0.5 3.0
-4 4 512
{'a': 1, 'b': 9}
4
```

**⚠ Dễ sai:**
- Dùng `^` để tính lũy thừa: `2 ^ 3` là `1`, không phải `8`.
- Tính `-2 ** 2` ra `4`. Muốn bình phương số âm phải có ngoặc: `(-2) ** 2`.

## `//`: chia lấy phần nguyên, làm tròn xuống
code: `//`
muc: 1.1

`a // b` chia `a` cho `b` rồi làm tròn xuống số nguyên gần nhất (về phía số nhỏ hơn trên trục số).

**Quy tắc:**
- Số dương: giống bỏ phần thập phân, `7 // 2` là `3`.
- Số âm: làm tròn xuống chứ không cắt. `-7 / 2` là `-3.5`, xuống thành `-4`.
- Hai vế là `int` thì ra `int`. Có một vế `float` thì ra `float`: `7.0 // 2` là `3.0`.
- Luôn có `a == b * (a // b) + a % b`.

```python
print(7 // 2, -7 // 2, 7 // -2)
print(7.0 // 2, 7.5 // 2)
print(int(-7 / 2))               # muốn cắt bỏ thì dùng int
try:
    print(5 // 0)
except ZeroDivisionError as e:
    print("ZeroDivisionError:", e)
```

**Kết quả khi chạy:**
```text
3 -4 -4
3.0 3.0
-3
ZeroDivisionError: integer division or modulo by zero
```

**⚠ Dễ sai:**
- Ghi `-7 // 2` là `-3`. Đúng là `-4`.

## `%`: chia lấy dư
code: `%`
muc: 1.1

`a % b` là phần dư khi chia `a` cho `b`. `7 % 3` là `1` vì 7 = 3 × 2 + 1.

**Quy tắc:**
- Python tính bằng công thức `a - b * (a // b)`. Vì `//` làm tròn xuống, kết quả luôn cùng dấu với `b` (hoặc bằng 0).
- Mẹo hay dùng: `n % 2 == 0` là `n` chẵn; `n % 10` là chữ số cuối; `i % k == 0` là `i` chia hết cho `k`.
- Dùng được với số thực: `5.5 % 2` là `1.5`.

```python
print(7 % 3, -7 % 3, 7 % -3)
print(10 % 2 == 0, 7 % 2 == 0)
print(1234 % 10, 1234 // 10)
print(5.5 % 2)
```

**Kết quả khi chạy:**
```text
1 2 -2
True False
4 123
1.5
```

`-7 % 3`: `-7 // 3` là `-3`, nên `-7 - 3 * (-3)` = `2`.

**⚠ Dễ sai:**
- Ghi `-7 % 3` là `-1`. Với số chia dương, phần dư luôn từ `0` tới `b - 1`.

## `/`: chia ra số thực
code: `/`
muc: 1.1

`a / b` là phép chia thường. Kết quả luôn là số thực (`float`), kể cả khi chia hết.

**Quy tắc:**
- `6 / 2` là `3.0`, không phải `3`.
- Cần số nguyên thì dùng `//` (làm tròn xuống) hoặc `int(a / b)` (cắt bỏ phần thập phân).
- Chia cho `0` thì lỗi `ZeroDivisionError`.

```python
print(7 / 2, 6 / 2, type(6 / 2).__name__)
print(1 / 3, round(10 / 3, 2))
L = [10, 20, 30, 40]
try:
    print(L[len(L) / 2])
except TypeError as e:
    print("TypeError:", "chỉ số là float")
print(L[len(L) // 2])
```

**Kết quả khi chạy:**
```text
3.5 3.0 float
0.3333333333333333 3.33
TypeError: chỉ số là float
30
```

**⚠ Dễ sai:**
- Ghi `6 / 2` là `3` trong bài tracing.
- Dùng kết quả của `/` làm chỉ số list: lỗi `TypeError` như trên. Dùng `//`.

## `+`: cộng số, nối chuỗi, nối list
code: `+`
muc: 1.1

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| số `+` số | cộng |
| chuỗi `+` chuỗi | nối thành chuỗi mới |
| list `+` list, tuple `+` tuple | nối thành list/tuple mới |
| `+x` đứng đầu | dấu dương, giữ nguyên giá trị |

**Quy tắc:**
- Hai vế phải hợp kiểu: số với số, chuỗi với chuỗi, list với list. Chuỗi với số thì lỗi `TypeError`.
- Luôn tạo object mới. Hai vế cũ không đổi.

```python
print(1 + 2.5, "ab" + "cd")
L = [1, 2]
M = L + [3]
print(L, M)
print((1,) + (2,))
try:
    print("Tuổi: " + 20)
except TypeError as e:
    print("TypeError:", e)
print("Tuổi: " + str(20))
```

**Kết quả khi chạy:**
```text
3.5 abcd
[1, 2] [1, 2, 3]
(1, 2)
TypeError: can only concatenate str (not "int") to str
Tuổi: 20
```

**⚠ Dễ sai:**
- Tưởng `L + [3]` sửa `L`. Muốn sửa `L` thì `L.append(3)` hoặc `L += [3]`.
- Viết `L + 3`: lỗi `TypeError`. Phải bọc thành list `[3]`.

## `-`: trừ, đổi dấu, hiệu hai set
code: `-`
muc: 1.3

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| số `-` số | trừ |
| `-x` đứng đầu | đổi dấu; `-2 ** 2` là `-(2 ** 2)` |
| set `-` set | hiệu: phần tử có ở set trái mà không có ở set phải |
| `L[-1]`, `range(5, 0, -1)` | số âm: chỉ số đếm từ cuối, bước đếm lùi |

**Quy tắc:**
- Hiệu set không đổi chỗ được: `A - B` khác `B - A`.
- List không trừ được cho nhau. Muốn bỏ phần tử thì dùng comprehension.

```python
A = {1, 2, 3, 4}
B = {3, 4, 5}
print(A - B, B - A)
print(10 - 3, -2 ** 2)
try:
    print([1, 2, 3] - [2])
except TypeError as e:
    print("TypeError:", "list không trừ được")
print([x for x in [1, 2, 3] if x not in [2]])
```

**Kết quả khi chạy:**
```text
{1, 2} {5}
7 -4
TypeError: list không trừ được
[1, 3]
```

**⚠ Dễ sai:**
- Ghi `A - B` thành các phần tử khác nhau của cả hai set. Đó là `A ^ B`.

## `^`: hiệu đối xứng của set, hoặc XOR số nguyên
code: `^`, `.symmetric_difference`
muc: 1.3

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| set `^` set | hiệu đối xứng: phần tử có ở đúng một trong hai set |
| số nguyên `^` số nguyên | XOR theo từng bit, không phải lũy thừa |

**Quy tắc:**
- `A ^ B` giống `A.symmetric_difference(B)`: lấy phần chỉ có ở `A` cộng phần chỉ có ở `B`, bỏ phần chung. Tạo set mới.
- Với số: viết hai số ở dạng nhị phân, bit nào khác nhau thì ra 1. `3` là `11`, `2` là `10`, nên `3 ^ 2` là `01`, tức `1`.
- Lũy thừa trong Python là `**`.

```python
A = {1, 2, 3, 4}
B = {3, 4, 5}
print(A ^ B, A.symmetric_difference(B))
print(3 ^ 2, 3 ** 2)
print(4 ^ 2, 4 ** 2)
```

**Kết quả khi chạy:**
```text
{1, 2, 5} {1, 2, 5}
1 9
6 16
```

**⚠ Dễ sai:**
- Viết công thức `r ^ 2` cho bình phương: chương trình chạy, không báo lỗi, nhưng kết quả sai. Viết `r ** 2`.

## `print()`: in ra màn hình
code: `print`
muc: 1.2

`print(a, b, ...)` in các giá trị ra màn hình trên một dòng rồi xuống dòng.

**Quy tắc:**
- Giữa các đối số, `print` chèn `sep` (mặc định một dấu cách). Sau đối số cuối, nó in `end` (mặc định xuống dòng).
- Chuỗi đứng riêng được in không có dấu nháy. Chuỗi nằm trong list, tuple, dict thì in kèm nháy: `['b']`.
- `print` trả về `None`. Nó chỉ hiện chữ, không đưa giá trị ra để tính tiếp.
- `print()` không đối số in một dòng trống.

```python
print("a", 1, [2, "b"])
print("x", "y", sep="", end="!\n")
print()
kq = print("hi")
print(kq)
```

**Kết quả khi chạy:**
```text
a 1 [2, 'b']
xy!

hi
None
```

**⚠ Dễ sai:**
- Viết `print("Tổng: " + 5)`: lỗi `TypeError`. Dùng dấu phẩy `print("Tổng:", 5)` hoặc f-string.
- Dùng `print` trong hàm thay cho `return`: kết quả hiện ra nhưng gán vào biến thì được `None`.

## `sep=`: chuỗi xen giữa các giá trị khi `print`
code: `sep=`
muc: 1.4

`sep=` là tham số của `print`, quyết định in gì giữa hai đối số liền nhau. Mặc định là một dấu cách `" "`.

**Quy tắc:**
- Phải viết theo tên `sep=...`. Không có tên thì `print` coi đó là một giá trị cần in.
- `sep` chỉ đứng giữa các đối số, không đứng sau đối số cuối.
- Chỉ có một đối số thì `sep` không có tác dụng. Muốn xen vào giữa các phần tử list thì mở list bằng `*`.

```python
print(1, 2, 3, sep="-")
print("a", "b", sep="")
print([1, 2, 3], sep="-")
print(*[1, 2, 3], sep=", ")
print(1, 2, "-")
```

**Kết quả khi chạy:**
```text
1-2-3
ab
[1, 2, 3]
1, 2, 3
1 2 -
```

**⚠ Dễ sai:**
- Quên `sep=` như dòng cuối: dấu `-` bị in ra như một giá trị.
- Nhầm `sep` với `end`: `sep` ở giữa, `end` ở cuối dòng.

## `end=`: chuỗi in ở cuối, thay cho xuống dòng
code: `end=`
muc: 1.2

`end=` là tham số của `print`, quyết định in gì sau đối số cuối. Mặc định là `"\n"` (xuống dòng).

**Quy tắc:**
- `end=" "` thì in một dấu cách thay vì xuống dòng, nên lần `print` sau tiếp tục trên cùng dòng.
- `end=""` thì không in thêm gì.
- Hết vòng lặp thường cần một `print()` để xuống dòng.

```python
for i in range(3):
    print(i, end=" ")
print("|")
print("a", end="")
print("b")
print("c")
```

**Kết quả khi chạy:**
```text
0 1 2 |
ab
c
```

**⚠ Dễ sai:**
- Quên rằng sau số `2` vẫn có một dấu cách (từ `end=" "`), nên `|` cách số `2` một khoảng.
- Quên `print()` sau vòng lặp: dòng in kế tiếp dính vào cuối dòng các số.

## `len()`: số phần tử
code: `len`
muc: 3.2

`len(x)` trả về số phần tử của `x`.

**Quy tắc:**
- Chuỗi: số ký tự, tính cả dấu cách. List, tuple, set: số phần tử. Dict: số cặp key-value.
- Chỉ đếm lớp ngoài: `[1, [2, 3]]` có 2 phần tử.
- Chỉ số hợp lệ đi từ `0` tới `len(x) - 1`.
- Số không có độ dài: `len(123)` lỗi `TypeError`.

```python
print(len("a b"), len([1, [2, 3]]), len({"x": 1, "y": 2}))
print(len(""), len({1, 1, 2}))
L = [10, 20, 30]
print(L[len(L) - 1])
try:
    len(123)
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
3 2 2
0 2
30
TypeError: object of type 'int' has no len()
```

**⚠ Dễ sai:**
- Viết `L[len(L)]` để lấy phần tử cuối: lỗi `IndexError`. Dùng `L[len(L) - 1]` hoặc `L[-1]`.
- Muốn đếm chữ số của số thì đổi sang chuỗi trước: `len(str(123))`.

## `range()`: dãy số nguyên để lặp
code: `range`
muc: 1.2

`range(start, stop, step)` sinh các số từ `start`, mỗi lần cộng `step`, dừng trước `stop`.

**Quy tắc:**
- `range(5)` là `0, 1, 2, 3, 4`: `start` mặc định `0`, `step` mặc định `1`, không bao giờ gồm `stop`.
- Bước dương thì dừng khi số mới `>= stop`. Bước âm thì dừng khi số mới `<= stop`.
- Lý do không gồm `stop`: `range(n)` có đúng `n` số, và `range(len(L))` cho đúng các chỉ số của `L`.
- `range` sinh số dần dần, không phải list. Muốn thấy các số thì bọc `list(...)`.

```python
print(list(range(5)), list(range(2, 8, 2)))
print(list(range(10, 0, -3)), list(range(5, 0)))
print(range(3))
print(len(range(1, 10)))
```

**Kết quả khi chạy:**
```text
[0, 1, 2, 3, 4] [2, 4, 6]
[10, 7, 4, 1] []
range(0, 3)
9
```

**⚠ Dễ sai:**
- Viết `range(5, 0)` để đếm lùi: ra dãy rỗng. Phải có bước âm `range(5, 0, -1)`.
- Muốn gồm `n` mà viết `range(1, n)`: thiếu số `n`. Viết `range(1, n + 1)`.

## `type()`: cho biết kiểu của giá trị
code: `type`
muc: 1.3

`type(x)` trả về kiểu (lớp) của `x`. In ra có dạng `<class 'int'>`.

**Quy tắc:**
- `type(x).__name__` lấy riêng tên kiểu, như `'int'`.
- `(5)` là số `5`; chính dấu phẩy mới tạo tuple: `(5,)`. `{}` là dict rỗng.
- `type(x) == int` chỉ đúng khi kiểu khớp chính xác. `isinstance(x, int)` đúng cả với lớp con (ví dụ `bool` là lớp con của `int`).

```python
print(type(5), type(5.0), type("5"))
print(type((5)), type((5,)), type({}))
print(type(True) == int, isinstance(True, int))
print(type([1]).__name__, type([1]) == "list")
```

**Kết quả khi chạy:**
```text
<class 'int'> <class 'float'> <class 'str'>
<class 'int'> <class 'tuple'> <class 'dict'>
False True
list False
```

**⚠ Dễ sai:**
- So `type(x) == "list"` (có nháy): luôn `False`, vì `type` trả về lớp chứ không trả về chuỗi. Viết `type(x) == list`.

## `int`: số nguyên, và đổi sang số nguyên
code: `int`
muc: 1.3

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `int("12")` | đổi chuỗi chữ số thành số nguyên |
| `int(3.9)` | bỏ phần thập phân (cắt về phía 0) |
| `isinstance(x, int)`, `dtype=int` | tên kiểu số nguyên |

**Quy tắc:**
- `int` không làm tròn, chỉ cắt: `int(3.9)` là `3`, `int(-3.9)` là `-3` (khác `-3.9 // 1` là `-4.0`).
- Chuỗi phải là số nguyên: `int(" 7 ")` được (bỏ khoảng trắng hai đầu), `int("3.5")` lỗi `ValueError`.
- Chuỗi số thực thì đổi qua `float` trước: `int(float("3.5"))`.

```python
print(int("12") + 1, int(" 7 "), int(3.9), int(-3.9))
print(int(float("3.5")), int(True))
try:
    int("3.5")
except ValueError as e:
    print("ValueError:", e)
```

**Kết quả khi chạy:**
```text
13 7 3 -3
3 1
ValueError: invalid literal for int() with base 10: '3.5'
```

**⚠ Dễ sai:**
- Dùng `int(x)` để làm tròn: `int(2.99)` là `2`. Muốn làm tròn thì dùng `round(x)`.

## `float`: số thực, và đổi sang số thực
code: `float`
muc: 1.3

`float(x)` đổi `x` thành số thực. `float` cũng là tên kiểu số thực (số có phần thập phân).

**Quy tắc:**
- Nhận số hoặc chuỗi số: `float("3.5")`, `float(" 2.8")` (bỏ khoảng trắng hai đầu), `float(3)` ra `3.0`.
- `float("nan")` tạo giá trị "không phải số" `nan`, hay gặp khi xử lý dữ liệu thiếu.
- Chuỗi có ký tự lạ (chữ, dấu phẩy thập phân) thì lỗi `ValueError`.
- Số thực lưu xấp xỉ nên có sai số nhỏ ở chữ số cuối.

```python
print(float("3.5") * 2, float(" 2.8"), float(3))
print(float("nan"), float("1e3"))
try:
    float("12,5")
except ValueError as e:
    print("ValueError:", e)
print(0.1 + 0.2)
```

**Kết quả khi chạy:**
```text
7.0 2.8 3.0
nan 1000.0
ValueError: could not convert string to float: '12,5'
0.30000000000000004
```

**⚠ Dễ sai:**
- Dữ liệu dùng dấu phẩy thập phân `"12,5"`: đổi trước bằng `.replace(",", ".")`.

## `str`: chuỗi, và đổi sang chuỗi
code: `str`
muc: 1.3

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `str(12)` | đổi giá trị thành chuỗi `'12'` |
| `isinstance(x, str)` | tên kiểu chuỗi |
| `s.upper()`, `s.split()`... | method của chuỗi (xem từng method) |

**Quy tắc:**
- Chuỗi không sửa tại chỗ được (immutable). Mọi method của chuỗi trả về chuỗi mới.
- `str(...)` hay dùng để nối số vào chuỗi: `"Tuổi: " + str(20)`.
- Muốn "đổi" một ký tự thì ghép chuỗi mới từ các phần cũ.

```python
print("Tuổi: " + str(20), str(3.0), str([1, 2]))
print(len(str(12345)))
s = "Python"
try:
    s[0] = "J"
except TypeError as e:
    print("TypeError:", e)
print("J" + s[1:])
```

**Kết quả khi chạy:**
```text
Tuổi: 20 3.0 [1, 2]
5
TypeError: 'str' object does not support item assignment
Jython
```

**⚠ Dễ sai:**
- Đặt tên biến là `str` (`str = "abc"`): từ đó gọi `str(5)` bị lỗi `TypeError`, vì tên `str` đã trỏ sang chuỗi.

## `bool()`: đổi giá trị thành `True`/`False`
code: `bool`
muc: 1.1

`bool(x)` cho biết Python coi `x` là đúng hay sai, theo quy tắc truthy/falsy.

**Quy tắc:**
- Ra `False` khi `x` là `False`, `None`, số `0`, hoặc rỗng (`""`, `[]`, `()`, `{}`, `set()`).
- Mọi giá trị khác ra `True`, kể cả `-1`, `"False"`, `[0]`, `" "`.
- `bool` cũng là tên kiểu của `True`/`False`.

```python
print(bool(0), bool(0.0), bool(""), bool([]), bool(None))
print(bool(-1), bool("False"), bool([0]), bool(" "))
print(sum([bool(v) for v in [0, 3, "", "a"]]))
```

**Kết quả khi chạy:**
```text
False False False False False
True True True True
2
```

**⚠ Dễ sai:**
- Dùng `bool(input())` để đọc "đúng/sai" từ bàn phím: gõ `False` vẫn ra `True`, vì đó là chuỗi khác rỗng.

## `list`: kiểu list, và tạo list từ dãy khác
code: `list`
muc: 1.3

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `[1, 2]` | viết list trực tiếp |
| `list(x)` | tạo list mới từ một thứ duyệt được |
| `isinstance(x, list)` | tên kiểu list |

**Quy tắc:**
- `list(...)` duyệt hết đối số và gom từng phần tử: chuỗi ra list ký tự, dict ra list key, `range`/`map`/`filter` ra list số đã tính.
- Luôn tạo list mới, nên `list(A)` là một bản sao nông của `A`.
- Đối số phải duyệt được. `list(5)` lỗi `TypeError`.

```python
print(list("abc"), list(range(3)))
print(list({"x": 1, "y": 2}), list((1, 2)))
A = [1, 2]
B = list(A)
B.append(3)
print(A, B)
try:
    list(5)
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
['a', 'b', 'c'] [0, 1, 2]
['x', 'y'] [1, 2]
[1, 2] [1, 2, 3]
TypeError: 'int' object is not iterable
```

**⚠ Dễ sai:**
- Đặt tên biến là `list`: sau đó gọi `list(...)` lỗi `TypeError: 'list' object is not callable`. Đặt tên khác như `L`, `ds`.

## `tuple`: dãy có thứ tự, không sửa được
code: `tuple`
muc: 1.3

Tuple giống list nhưng tạo xong thì không đổi phần tử được. `tuple(x)` tạo tuple từ một dãy.

**Quy tắc:**
- Chính dấu phẩy tạo ra tuple, ngoặc tròn chỉ để nhóm: `1, 2, 3` là tuple, `(5)` là số 5, `(5,)` mới là tuple một phần tử.
- Chỉ có hai method: `.count(x)` và `.index(x)`. Lấy chỉ số và slicing vẫn dùng được.
- Không sửa được nên làm key của dict được. `return a, b` trả về một tuple.

```python
t = 1, 2, 3
print(t, type((5)).__name__, type((5,)).__name__)
print(tuple([4, 5]), tuple("ab"))
try:
    t[0] = 9
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
(1, 2, 3) int tuple
(4, 5) ('a', 'b')
TypeError: 'tuple' object does not support item assignment
```

**⚠ Dễ sai:**
- Viết `t + (4)` để thêm phần tử: lỗi `TypeError`, vì `(4)` là số. Viết `t + (4,)`.

## `set`: tập hợp không trùng, không thứ tự
code: `set`
muc: 1.3

Set giống tập hợp trong toán: mỗi giá trị chỉ có một lần, không có vị trí. `set(x)` tạo set từ một dãy.

**Quy tắc:**
- `set(L)` bỏ các phần tử trùng. Set rỗng phải viết `set()`, vì `{}` là dict rỗng.
- Không có chỉ số: `S[0]` lỗi `TypeError`. Muốn lấy theo vị trí thì đổi sang list: `sorted(S)[0]`.
- Phần tử phải không sửa được (số, chuỗi, tuple). List không làm phần tử set được.

```python
S = set([3, 1, 3, 2, 1])
print(S, len(S))
print(type({}).__name__, type(set()).__name__)
print(set("hello") == {"h", "e", "l", "o"})
try:
    S[0]
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
{1, 2, 3} 3
dict set
True
TypeError: 'set' object is not subscriptable
```

**⚠ Dễ sai:**
- Dùng `list(set(L))` để bỏ trùng rồi tưởng giữ thứ tự cũ: thứ tự có thể đổi. Với chuỗi, thứ tự in còn khác nhau giữa các lần chạy.

## `dict`: bảng tra key → value
code: `dict`
muc: 1.3

Dict lưu các cặp `key: value`, tra value bằng key. `dict(...)` tạo dict từ các cặp.

**Quy tắc:**
- Key không trùng. Viết hai lần cùng một key thì value sau ghi đè value trước.
- Key phải không sửa được (số, chuỗi, tuple). List làm key thì lỗi `TypeError`.
- Dict nhớ thứ tự thêm key. Ghi đè value thì key giữ chỗ cũ.
- Cách tạo hay gặp: `dict(a=1)`, `dict([("k", 0)])`, `dict(zip(keys, values))`.

```python
D = {"a": 1, "a": 2, "b": 3}
print(D)
print(dict(x=1, y=2), dict([("k", 0)]))
print(dict(zip(["An", "Bình"], [8, 7])))
try:
    {[1, 2]: "x"}
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
{'a': 2, 'b': 3}
{'x': 1, 'y': 2} {'k': 0}
{'An': 8, 'Bình': 7}
TypeError: unhashable type: 'list'
```

**⚠ Dễ sai:**
- Lấy `D["z"]` khi không có key `"z"`: lỗi `KeyError`. Không chắc thì dùng `D.get("z", 0)`.

## `input()`: đọc một dòng người dùng gõ vào
code: `input`

`input("lời nhắc")` in lời nhắc, đợi người dùng gõ rồi nhấn Enter, và trả về đúng dòng đó dưới dạng chuỗi.

**Quy tắc:**
- Luôn trả về `str`, kể cả khi gõ số. Muốn tính toán thì ép kiểu: `int(input())`, `float(input())`.
- Không tính ký tự Enter ở cuối.
- Gõ chữ mà ép `int` thì lỗi `ValueError`.

```python
import io, sys
sys.stdin = io.StringIO("5\n5\n")   # giả lập gõ 5 hai lần
a = input()
print(a + a, type(a).__name__)
b = int(input())
print(b + b)
```

**Kết quả khi chạy:**
```text
55 str
10
```

Hai dòng đầu chỉ để chạy thử không cần bàn phím. Trong bài thi bạn không viết hai dòng đó.

**⚠ Dễ sai:**
- So hoặc cộng thẳng kết quả `input()` với số: `"5" + "5"` ra `"55"`, `"5" > 3` lỗi `TypeError`.

## `round()`: làm tròn số
code: `round`
muc: 5.2

`round(x)` làm tròn về số nguyên gần nhất. `round(x, n)` làm tròn tới `n` chữ số sau dấu chấm.

**Quy tắc:**
- Số nằm đúng chính giữa (`.5`) thì làm tròn về số chẵn: `round(2.5)` là `2`, `round(3.5)` là `4`.
- `round(x)` ra `int`. `round(x, n)` giữ kiểu của `x`: `round(6, 2)` là `6`, `round(6.0, 2)` là `6.0`.
- Không thêm số `0` vào cuối: `round(2.5, 2)` in `2.5`, không in `2.50`.
- Số thực lưu xấp xỉ: `2.675` thật ra hơi nhỏ hơn, nên `round(2.675, 2)` là `2.67`.

```python
print(round(3.7), round(2.5), round(3.5), round(-2.5))
print(round(3.14159, 2), round(6, 2), round(6.0, 2))
print(round(2.675, 2), round(1234, -2))
```

**Kết quả khi chạy:**
```text
4 2 4 -2
3.14 6 6.0
2.67 1200
```

**⚠ Dễ sai:**
- Ghi `round(2.5)` là `3`.
- Cần in luôn đủ 2 chữ số thì dùng f-string `f"{x:.2f}"`, không dùng `round`.

## `abs()`: giá trị tuyệt đối
code: `abs`
muc: 5.3

`abs(x)` trả về khoảng cách từ `x` tới `0`, tức bỏ dấu âm.

**Quy tắc:**
- Giữ kiểu số: `abs(-5)` là `5`, `abs(-0.5)` là `0.5`.
- Với số phức, `abs` trả về độ lớn: `abs(3 + 4j)` là `5.0`.
- Hay dùng làm `key=abs` để so theo độ lớn mà vẫn giữ dấu của phần tử gốc.

```python
print(abs(-5), abs(3.2), abs(-0.5))
print(abs(3 - 8))
print(abs(3 + 4j))
print(max([3, -10, 7], key=abs))
```

**Kết quả khi chạy:**
```text
5 3.2 0.5
5
5.0
-10
```

**⚠ Dễ sai:**
- Ghi `max([3, -10, 7], key=abs)` là `10`. `key=` chỉ dùng để so, kết quả là phần tử gốc `-10`.

## `repr()`: chuỗi "dạng code" của giá trị
code: `repr`
muc: 5.3

`repr(x)` trả về chuỗi viết `x` giống như khi gõ trong code. Chuỗi thì có dấu nháy, nên thấy rõ dấu cách và ký tự ẩn.

**Quy tắc:**
- `print(x)` dùng dạng đọc cho người (`str`). `repr(x)` dùng dạng code.
- Khi in một list, Python dùng `repr` cho từng phần tử. Đó là lý do chuỗi trong list có nháy.
- Với số, hai dạng giống nhau.

```python
s = "a b "
print(s, "|")
print(repr(s), "|")
print(str(5) == repr(5), repr("5"))
print(["x", 1])
```

**Kết quả khi chạy:**
```text
a b  |
'a b ' |
True '5'
['x', 1]
```

**⚠ Dễ sai:**
- Ghi kết quả `print("x")` là `'x'` có nháy: `print` chuỗi đứng riêng thì không có nháy.

## `math`: module các hàm toán có sẵn
code: `math`

`math` là module có sẵn của Python, chứa các hàm toán. Phải `import math` trước khi dùng.

**Quy tắc:**
- Gọi qua tên module: `math.sqrt(x)` (căn bậc hai, luôn ra số thực), `math.pi`, `math.floor` (làm tròn xuống), `math.ceil` (làm tròn lên), `math.gcd` (ước chung lớn nhất).
- `math` làm việc với từng số. Với cả mảng thì dùng hàm của NumPy như `np.sqrt`.
- Giá trị không hợp lệ (căn số âm) thì lỗi `ValueError`.

```python
import math
print(math.sqrt(16), math.pi)
print(math.floor(-2.5), math.ceil(2.1), math.gcd(12, 18))
try:
    math.sqrt(-1)
except ValueError as e:
    print("ValueError:", e)
```

**Kết quả khi chạy:**
```text
4.0 3.141592653589793
-3 3 6
ValueError: math domain error
```

**⚠ Dễ sai:**
- Quên `import math`: lỗi `NameError: name 'math' is not defined`.

## f-string: chuỗi có chèn giá trị
code: `f"`, `f'`
text: f-string

Chuỗi có chữ `f` đứng ngay trước dấu nháy là f-string. Phần nằm trong `{ }` là biểu thức: Python tính nó rồi chèn kết quả vào chuỗi.

**Quy tắc:**
- Trong `{ }` viết được tên biến, phép tính, lời gọi hàm: `f"{a + b}"`.
- Sau dấu `:` là cách trình bày: `{x:.2f}` hiện 2 chữ số thập phân (có làm tròn), `{x:>5}` canh phải trong 5 ô, `{x:<5}` canh trái.
- Muốn in dấu ngoặc nhọn thật thì viết đôi: `{{` và `}}`.
- Thiếu chữ `f` thì `{ten}` được in nguyên văn.

```python
ten, diem = "An", 8.256
print(f"{ten} được {diem:.2f} điểm")
print(f"Tổng: {2 + 3}, {[1, 2]}")
print("{ten}")
print(f"{7:>3}|{'ab':<4}|{{x}}")
print(diem)
```

**Kết quả khi chạy:**
```text
An được 8.26 điểm
Tổng: 5, [1, 2]
{ten}
  7|ab  |{x}
8.256
```

**⚠ Dễ sai:**
- Tưởng `:.2f` làm tròn luôn biến. Nó chỉ đổi cách hiện; `diem` vẫn là `8.256`.
- Dùng cùng loại nháy bên trong và bên ngoài, như `f"{D["a"]}"`: bản Python cũ báo lỗi. Dùng nháy khác loại: `f"{D['a']}"`.

## Slicing: cắt lấy một đoạn `x[a:b:c]`
text: slicing; cắt lát; lát cắt
muc: 1.3

Slicing lấy một đoạn của chuỗi, list hoặc tuple: `x[a:b:c]` bắt đầu ở chỉ số `a`, mỗi lần nhảy `c`, dừng trước chỉ số `b`.

**Quy tắc:**
- Không gồm `b`, nên `x[a:b]` có `b - a` phần tử.
- Bỏ trống `a`: từ đầu (hoặc từ cuối nếu `c` âm). Bỏ trống `b`: tới hết (hoặc tới đầu nếu `c` âm). Bỏ trống `c`: bước 1.
- `a`, `b` vượt quá độ dài thì không lỗi, chỉ lấy tới hết. Lấy một chỉ số đơn vượt quá thì lỗi `IndexError`.
- Kết quả là object mới. Slicing list tạo bản sao (khác NumPy: slicing mảng là view).

```python
t = "Python"
print(t[1:4], t[:2], t[-3:], t[::2])
print(t[1:100], t[4:1], t[4:1:-1])
L = [0, 1, 2, 3, 4, 5]
print(L[1:5:2], L[::-2])
```

**Kết quả khi chạy:**
```text
yth Py hon Pto
ython  oht
[1, 3] [5, 3, 1]
```

`t[4:1]` rỗng vì bước mặc định `+1` mà `4` đã nằm sau `1`. Thêm bước `-1` thì đi lùi: chỉ số 4, 3, 2.

**⚠ Dễ sai:**
- Tưởng `t[1:4]` gồm chỉ số 4. Nó lấy 1, 2, 3.

## `[::-1]`: đảo ngược chuỗi hoặc list
code: `[::-1]`
muc: 1.3

`x[::-1]` là slicing với bước `-1`, cho ra bản đảo ngược của `x`.

**Quy tắc:**
- Bỏ trống `a` và `b` với bước âm: bắt đầu từ phần tử cuối, đi lùi tới hết phần tử đầu.
- Tạo object mới. `x` gốc không đổi (khác `L.reverse()` sửa tại chỗ).
- Dùng được cho chuỗi, list, tuple. Hay dùng để kiểm tra chuỗi đối xứng.

```python
s = "abc"
L = [1, 2, 3]
R = L[::-1]
print(s[::-1], R, L)
print("radar" == "radar"[::-1])
print(L[::-2], L[-1:0:-1])
```

**Kết quả khi chạy:**
```text
cba [3, 2, 1] [1, 2, 3]
True
[3, 1] [3, 2]
```

**⚠ Dễ sai:**
- Viết `L[-1:0:-1]` để đảo cả list: thiếu phần tử đầu, vì dừng trước chỉ số `0`. Bỏ trống thì mới tới hết: `L[::-1]`.

## `[:]`: lấy toàn bộ, tạo bản sao list
code: `[:]`
muc: 4.4

`L[:]` là slicing từ đầu tới cuối. Với list, kết quả là một list mới có cùng các phần tử.

**Quy tắc:**
- `B = L[:]` cho `B` là list khác, nên `B.append(...)` không làm đổi `L`.
- Đây là bản sao nông (shallow copy): chỉ lớp ngoài là mới. List con bên trong vẫn dùng chung.
- Đứng bên trái dấu `=` thì khác: `L[:] = [...]` thay toàn bộ nội dung của chính list `L`, không tạo list mới.

```python
A = [1, 2, [3]]
B = A[:]
B.append(4)
print(A, B)
B[2].append(9)       # list con dùng chung
print(A)
C = A
A[:] = [0]           # sửa tại chỗ: C cũng thấy
print(A, C)
```

**Kết quả khi chạy:**
```text
[1, 2, [3]] [1, 2, [3], 4]
[1, 2, [3, 9]]
[0] [0]
```

**⚠ Dễ sai:**
- Tưởng `A[:]` tách hẳn list lồng nhau. Muốn tách hẳn thì dùng `copy.deepcopy(A)`.

## `[-1]`: chỉ số âm, đếm từ cuối
code: `[-1]`
text: chỉ số âm
muc: 1.3

Chỉ số âm đếm từ cuối: `[-1]` là phần tử cuối, `[-2]` là phần tử kế cuối.

**Quy tắc:**
- `x[-k]` chính là `x[len(x) - k]`.
- Hợp lệ từ `-1` tới `-len(x)`. Âm hơn nữa thì lỗi `IndexError`.
- Dùng được trong slicing: `x[-2:]` là 2 phần tử cuối, `x[:-1]` là bỏ phần tử cuối.

```python
L = [10, 20, 30, 40]
print(L[-1], L[-2], L[len(L) - 1])
print("Python"[-1], L[-2:], L[:-1])
try:
    print(L[-5])
except IndexError as e:
    print("IndexError:", e)
```

**Kết quả khi chạy:**
```text
40 30 40
n [30, 40] [10, 20, 30]
IndexError: list index out of range
```

**⚠ Dễ sai:**
- Tưởng chỉ số âm bắt đầu từ `-0`. `L[-0]` chính là `L[0]`, phần tử đầu.

## List comprehension: tạo list bằng một dòng
text: list comprehension; comprehension
muc: 1.3

`[biểu_thức for x in dãy if điều_kiện]` là cách viết gọn của vòng lặp `for` có `append`.

**Quy tắc:**
- Thứ tự Python chạy: lấy từng `x` trong `dãy`; xét `if` trước; chỉ khi đúng mới tính `biểu_thức` và thêm vào list.
- `x` là tên tự đặt. Phần `if` có thể bỏ.
- Có `if ... else` đứng trước `for` là đổi giá trị từng phần tử, không bỏ phần tử nào.
- Hai `for` liền nhau chạy như hai vòng lồng: `for` viết trước là vòng ngoài.

```python
print([x * x for x in range(5)])
print([x for x in range(10) if x % 3 == 0])
print([x if x > 0 else 0 for x in [3, -1, 2]])
print([(i, j) for i in range(2) for j in "ab"])
```

**Kết quả khi chạy:**
```text
[0, 1, 4, 9, 16]
[0, 3, 6, 9]
[3, 0, 2]
[(0, 'a'), (0, 'b'), (1, 'a'), (1, 'b')]
```

**⚠ Dễ sai:**
- Viết `[x for x in L if x > 0 else 0]`: lỗi `SyntaxError`. Có `else` thì cả cụm phải đứng trước `for`.

## Dict và set comprehension
text: dict comprehension; set comprehension
muc: 1.3

Giống list comprehension nhưng dùng ngoặc nhọn. `{k: v for ...}` tạo dict, `{x for ...}` tạo set.

**Quy tắc:**
- Có dấu `:` giữa hai biểu thức thì ra dict, không có thì ra set.
- Dict: key trùng thì value tính sau ghi đè value trước. Set: giá trị trùng chỉ giữ một.
- Duyệt dict có lọc thì dùng `.items()` để có cả key và value.
- `(x for ...)` với ngoặc tròn là generator expression, không phải tuple.

```python
print({x: x * x for x in range(4)})
names = ["An", "Bình", "An"]
print({n: len(n) for n in names})
print({len(n) for n in names})
D = {"a": 1, "b": 5}
print({k: v for k, v in D.items() if v > 2})
```

**Kết quả khi chạy:**
```text
{0: 0, 1: 1, 2: 4, 3: 9}
{'An': 2, 'Bình': 4}
{2, 4}
{'b': 5}
```

**⚠ Dễ sai:**
- Viết `{}` rỗng để có set rỗng: đó là dict. Set rỗng là `set()`.

## Hashable: dùng được làm key dict hay phần tử set
code: `unhashable`
text: hashable; unhashable; hash
muc: 1.3

Dict và set tìm rất nhanh nhờ tính từ mỗi giá trị một con số cố định gọi là hash. Giá trị tính được hash cố định gọi là hashable.

**Quy tắc:**
- Hashable: `int`, `float`, `str`, `bool`, `None`, tuple chỉ chứa thứ hashable.
- Không hashable: `list`, `dict`, `set` (vì sửa được, hash sẽ đổi theo nội dung).
- Dùng thứ không hashable làm key dict hay phần tử set thì lỗi `TypeError: unhashable type`.
- Tuple chứa list cũng không hashable.

```python
D = {(10, 20): "A", "x": 1, 5: "năm"}
print(D[(10, 20)])
for k in [[1, 2], {1}, (1, [2])]:
    try:
        {k: 0}
    except TypeError as e:
        print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
A
TypeError: unhashable type: 'list'
TypeError: unhashable type: 'set'
TypeError: unhashable type: 'list'
```

**⚠ Dễ sai:**
- Dùng list làm key, như tọa độ `[10, 20]`. Đổi sang tuple `(10, 20)`.

## `dict_keys`, `dict_values`, `dict_items`: view của dict
code: `dict_keys`, `dict_values`, `dict_items`
muc: 1.3

`D.keys()`, `D.values()`, `D.items()` không trả về list mà trả về một view: khung nhìn thẳng vào dict. Vì vậy in ra có chữ `dict_keys([...])`.

**Quy tắc:**
- View tự cập nhật: dict đổi thì view thấy ngay, không cần gọi lại.
- Duyệt được, dùng `in`, `len` được. Nhưng không lấy chỉ số được: `D.keys()[0]` lỗi `TypeError`.
- Cần list thì bọc `list(...)`.

```python
D = {"x": 1}
k = D.keys()
D["y"] = 2
print(k)
print(list(k)[0], len(k))
try:
    k[0]
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
dict_keys(['x', 'y'])
x 2
TypeError: 'dict_keys' object is not subscriptable
```

**⚠ Dễ sai:**
- Ghi kết quả `print(D.keys())` là `['x', 'y']`. Python in kèm chữ `dict_keys(...)`.

## `\n`: ký tự xuống dòng trong chuỗi
code: `\n`, `\t`
muc: 1.3

`\n` viết trong chuỗi là một ký tự duy nhất: ký tự xuống dòng. `\t` là ký tự tab.

**Quy tắc:**
- Dấu `\` báo rằng ký tự đi sau có nghĩa đặc biệt. `"\n"` dài 1, không phải 2.
- `print` gặp `\n` thì xuống dòng. `repr` thì hiện nguyên `\n` để bạn thấy.
- Dòng đọc từ file thường có `\n` ở cuối. `.strip()` xóa nó. `.split("\n")` cắt chuỗi thành từng dòng.

```python
s = "a\nb"
print(s)
print(len(s), repr(s))
print(len("x\ty"))
print("dòng\n".strip() + "|")
print("1\n2\n3".split("\n"))
```

**Kết quả khi chạy:**
```text
a
b
3 'a\nb'
3
dòng|
['1', '2', '3']
```

**⚠ Dễ sai:**
- So `line == "abc"` với dòng đọc từ file: thực ra `line` là `"abc\n"`, nên ra `False`. Gọi `.strip()` trước.

## `.split()`: cắt chuỗi thành list
code: `.split`
muc: 1.3

`s.split(sep)` cắt chuỗi `s` tại mỗi chỗ có `sep` và trả về list các mẩu chuỗi. Chuỗi `s` không đổi.

**Quy tắc:**
- Có truyền `sep`: cắt đúng tại từng chỗ có `sep`, không bỏ gì. Hai `sep` liền nhau sinh ra chuỗi rỗng `''` ở giữa.
- Không truyền gì (`split()`): cắt theo khoảng trắng, mọi đoạn khoảng trắng liền nhau tính là một chỗ cắt, khoảng trắng hai đầu bị bỏ.
- Đối số thứ hai giới hạn số lần cắt: `split("-", 1)` chỉ cắt một lần.
- Các mẩu luôn là chuỗi. Muốn tính toán thì đổi bằng `int(...)`, `float(...)`.

```python
print("oreo,2.8,5".split(","))
print("  Python  is fun ".split())
print("a,,b".split(","), "a  b".split(" "))
print("a-b-c".split("-", 1))
ten, gia = "oreo,2.8".split(",")
print(ten, float(gia) * 2)
```

**Kết quả khi chạy:**
```text
['oreo', '2.8', '5']
['Python', 'is', 'fun']
['a', '', 'b'] ['a', '', 'b']
['a', 'b-c']
oreo 5.6
```

**⚠ Dễ sai:**
- Dùng mẩu vừa cắt để tính mà quên đổi kiểu: `"2.8" * 2` ra `"2.82.8"`.
- Mở ra số tên không khớp số mẩu: `a, b = "x,y,z".split(",")` lỗi `ValueError`.

## `.join()`: nối list chuỗi thành một chuỗi
code: `.join`
muc: 1.3

`sep.join(dãy)` nối các chuỗi trong `dãy`, xen `sep` vào giữa. Đây là phép ngược của `split`.

**Quy tắc:**
- Chuỗi nối (`sep`) đứng trước dấu chấm, dãy nằm trong ngoặc: `"-".join(L)`.
- Mọi phần tử phải là chuỗi. Có số thì đổi bằng `str` trước.
- `"".join(...)` nối liền, không xen gì.
- Trả về chuỗi mới.

```python
print("-".join(["a", "b", "c"]), "".join(["x", "y"]))
print(", ".join("abc"))
nums = [1, 2, 3]
print("+".join(str(n) for n in nums))
try:
    "-".join(nums)
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
a-b-c xy
a, b, c
1+2+3
TypeError: sequence item 0: expected str instance, int found
```

**⚠ Dễ sai:**
- Viết ngược `["a", "b"].join("-")`: lỗi `AttributeError`, vì list không có method `join`.

## `.strip()`: xóa khoảng trắng ở hai đầu chuỗi
code: `.strip`, `.lstrip`, `.rstrip`
muc: 1.3

`s.strip()` trả về chuỗi mới đã bỏ khoảng trắng (dấu cách, `\n`, tab) ở hai đầu. Khoảng trắng ở giữa giữ nguyên.

**Quy tắc:**
- `lstrip()` chỉ xóa bên trái, `rstrip()` chỉ xóa bên phải.
- Có đối số thì xóa các ký tự đó: `"xyabcyx".strip("xy")` xóa mọi `x`, `y` ở hai đầu, theo thứ tự nào cũng được, tới khi gặp ký tự khác.
- Đối số là một nhóm ký tự, không phải chuỗi con.
- Chuỗi gốc không đổi. Muốn giữ kết quả phải gán: `s = s.strip()`.

```python
s = "  Hello  World \n"
print("[" + s.strip() + "]")
t = "  ab  "
print("[" + t.lstrip() + "]", "[" + t.rstrip() + "]")
print("xyabcyx".strip("xy"), "abcba".strip("ab"))
s.strip()
print(len(s))
```

**Kết quả khi chạy:**
```text
[Hello  World]
[ab  ] [  ab]
abc c
16
```

**⚠ Dễ sai:**
- Gọi `s.strip()` mà không gán lại rồi tưởng `s` đã sạch: `len(s)` vẫn là `16`.

## `.replace()`: thay chuỗi con
code: `.replace`
muc: 1.3

`s.replace(cũ, mới)` trả về chuỗi mới, trong đó mọi chỗ có `cũ` được thay bằng `mới`.

**Quy tắc:**
- Thay tất cả các chỗ, từ trái sang. Đối số thứ ba giới hạn số lần thay: `replace("a", "o", 1)` chỉ thay chỗ đầu tiên.
- Phân biệt hoa thường. Không tìm thấy thì trả về chuỗi y như cũ, không lỗi.
- Thay bằng `""` là xóa.
- Chuỗi gốc không đổi.

```python
s = "banana"
print(s.replace("a", "o"), s.replace("a", "o", 1))
print(s.replace("A", "o"), s.replace("an", ""))
print("12,5".replace(",", "."), s)
```

**Kết quả khi chạy:**
```text
bonono bonana
banana ba
12.5 banana
```

**⚠ Dễ sai:**
- Gọi `s.replace(...)` mà không gán lại: `s` vẫn là chuỗi cũ như dòng cuối.

## `.upper()`, `.lower()`: đổi chữ hoa, chữ thường
code: `.upper`, `.lower`
muc: 1.3

`s.upper()` trả về chuỗi mới toàn chữ hoa. `s.lower()` trả về chuỗi mới toàn chữ thường.

**Quy tắc:**
- Chỉ đổi chữ cái, kể cả chữ có dấu tiếng Việt. Số, dấu cách giữ nguyên.
- Chuỗi gốc không đổi.
- Hay dùng để so sánh không phân biệt hoa thường: đưa cả hai về `lower()` rồi so.

```python
s = "Hà Nội 2026"
print(s.upper(), s.lower())
print(s)
ten = "AN"
print(ten == "an", ten.lower() == "an")
```

**Kết quả khi chạy:**
```text
HÀ NỘI 2026 hà nội 2026
Hà Nội 2026
False True
```

**⚠ Dễ sai:**
- Quên ngoặc: `s.upper` là chính cái method, chưa được gọi. Phải viết `s.upper()`.

## `.find()`: tìm vị trí chuỗi con
code: `.find`
muc: 1.3

`s.find(x)` trả về chỉ số đầu tiên mà `x` xuất hiện trong `s`. Không có thì trả về `-1`, không báo lỗi.

**Quy tắc:**
- Đếm từ `0`. Tìm chuỗi con thì trả về chỉ số của ký tự đầu chuỗi con.
- Đối số thứ hai là chỗ bắt đầu tìm: `s.find("a", 2)`.
- `s.index(x)` làm cùng việc nhưng không tìm thấy thì lỗi `ValueError`.
- Chỉ cần biết có hay không thì dùng `x in s`.

```python
s = "banana"
print(s.find("n"), s.find("na"), s.find("x"))
print(s.find("a", 2))
print(s.find("b"), bool(s.find("b")))
print("n" in s)
```

**Kết quả khi chạy:**
```text
2 2 -1
3
0 False
True
```

**⚠ Dễ sai:**
- Viết `if s.find("b"):` để hỏi "có `b` không". `b` ở chỉ số `0` nên điều kiện sai, còn không tìm thấy (`-1`) lại là đúng. Viết `if "b" in s:`.

## `.count()`: đếm số lần xuất hiện
code: `.count(`
muc: 1.3

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `s.count("a")` (chuỗi) | số lần chuỗi con xuất hiện, không chồng lên nhau |
| `L.count(x)`, `t.count(x)` | số phần tử bằng `x` |
| `df.count()` (pandas) | số ô không thiếu (không `NaN`) ở mỗi cột |

**Quy tắc:**
- So bằng `==`: `1`, `1.0` và `True` đều bằng `1`.
- Chỉ đếm lớp ngoài: phần tử `[1]` không bằng `1`.
- Phân biệt hoa thường với chuỗi. Không sửa gì, chỉ trả về số.

```python
print("banana".count("a"), "banana".count("ana"))
print([1, 2, 1, [1]].count(1), (1, 1.0, True).count(1))
print("Banana".count("b"))
```

**Kết quả khi chạy:**
```text
3 1
2 3
0
```

`"banana".count("ana")` là `1`: sau khi đếm `ana` ở chỉ số 1, Python tìm tiếp từ chỉ số 4, nên `ana` ở chỉ số 3 không được đếm.

**⚠ Dễ sai:**
- Viết `count(L, 1)` hay `L.count()` thiếu đối số: lỗi `NameError` / `TypeError`. Đúng là `L.count(1)`.

## `.index()`: vị trí đầu tiên của một giá trị
code: `.index(`
muc: 1.3

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `s.index("n")` (chuỗi) | chỉ số đầu tiên của chuỗi con |
| `L.index(x)`, `t.index(x)` | chỉ số đầu tiên của phần tử bằng `x` |
| `df.index` (pandas, không ngoặc) | nhãn các hàng, xem mục pandas |

**Quy tắc:**
- Chỉ trả về vị trí đầu tiên, kể cả khi giá trị lặp lại.
- Đối số thứ hai là chỗ bắt đầu tìm: `L.index(5, 2)`.
- Không tìm thấy thì lỗi `ValueError` (khác `find` của chuỗi trả `-1`).

```python
L = [3, 5, 1, 5]
print(L.index(5), "banana".index("n"))
print(L.index(5, 2))
try:
    L.index(9)
except ValueError as e:
    print("ValueError:", e)
```

**Kết quả khi chạy:**
```text
1 2
3
ValueError: 9 is not in list
```

**⚠ Dễ sai:**
- Dùng `L.index(x)` trong vòng lặp để lấy vị trí của `x` đang duyệt: phần tử trùng giá trị luôn ra vị trí đầu. Dùng `enumerate`.

## `.startswith()`, `.endswith()`: kiểm tra đầu, đuôi chuỗi
code: `.startswith`, `.endswith`
muc: 1.3

`s.startswith(x)` trả về `True` nếu `s` bắt đầu bằng `x`. `s.endswith(x)` hỏi `s` có kết thúc bằng `x` không.

**Quy tắc:**
- Trả về `True`/`False`. Phân biệt hoa thường.
- Truyền một tuple để hỏi "bắt đầu (kết thúc) bằng một trong mấy chuỗi này không".
- `s.startswith("ab")` cùng nghĩa với `s[:2] == "ab"`, nhưng không phải tự đếm độ dài.

```python
f = "baocao.csv"
print(f.startswith("bao"), f.endswith(".csv"))
print(f.startswith("Bao"), f.endswith(("txt", "csv")))
print(f[:3] == "bao")
```

**Kết quả khi chạy:**
```text
True True
False True
True
```

**⚠ Dễ sai:**
- Viết `startwith` (thiếu `s`): lỗi `AttributeError`. Tên đúng là `startswith`, `endswith`.

## `.isdigit()`: chuỗi có toàn chữ số không
code: `.isdigit`
muc: 1.3

`s.isdigit()` trả về `True` nếu `s` không rỗng và mọi ký tự đều là chữ số `0` tới `9`.

**Quy tắc:**
- Dấu chấm, dấu trừ, dấu cách không phải chữ số: `"12.5"`, `"-5"`, `" 7"` đều ra `False`.
- Chuỗi rỗng ra `False`.
- Hay dùng để kiểm tra trước khi `int(...)`, tránh lỗi `ValueError`.

```python
for s in ["123", "12.5", "-5", "", " 7"]:
    print(repr(s), s.isdigit())
print([int(x) for x in "a1b22".split("b") if x.isdigit()])
```

**Kết quả khi chạy:**
```text
'123' True
'12.5' False
'-5' False
'' False
' 7' False
[22]
```

**⚠ Dễ sai:**
- Dùng `isdigit()` để lọc số thực hay số âm: bị loại oan. Cách chắc hơn là `try: float(s)` và bắt `ValueError`.

## `.isalpha()`: chuỗi có toàn chữ cái không
code: `.isalpha`, `.isalnum`
muc: 1.3

`s.isalpha()` trả về `True` nếu `s` không rỗng và mọi ký tự đều là chữ cái (kể cả chữ có dấu). `s.isalnum()` cho phép cả chữ cái lẫn chữ số.

**Quy tắc:**
- Dấu cách không phải chữ cái: `"Nguyen An".isalpha()` là `False`.
- Chuỗi rỗng ra `False`.
- Gọi trên từng ký tự để đếm hoặc lọc chữ cái.

```python
print("abc".isalpha(), "Hà".isalpha(), "ab1".isalpha())
print("Nguyen An".isalpha(), "ab1".isalnum())
print("".isalpha())
print(sum(1 for c in "a1b2!" if c.isalpha()))
```

**Kết quả khi chạy:**
```text
True True False
False True
False
2
```

**⚠ Dễ sai:**
- Kiểm tra họ tên có dấu cách bằng `isalpha()`: luôn `False`. Bỏ dấu cách trước: `ten.replace(" ", "").isalpha()`.

## `.append()`: thêm một phần tử vào cuối list
code: `.append`
muc: 1.3

`L.append(x)` gắn `x` vào cuối list `L`, sửa ngay trên `L`.

**Quy tắc:**
- Mỗi lần thêm đúng một phần tử. `x` là list thì cả list đó thành một phần tử (list lồng).
- Sửa tại chỗ và trả về `None`.
- Mọi tên cùng trỏ list đó đều thấy thay đổi.

```python
L = [1, 2]
L.append(3)
L.append([4, 5])
print(L, len(L))
kq = L.append(6)
print(kq)
A = [1]
B = A
B.append(2)
print(A)
```

**Kết quả khi chạy:**
```text
[1, 2, 3, [4, 5]] 4
None
[1, 2]
```

**⚠ Dễ sai:**
- Viết `L = L.append(x)`: `L` thành `None`.
- Muốn thêm nhiều phần tử rời mà dùng `append(list)`: dùng `extend`.

## `.extend()`: thêm từng phần tử của một dãy vào cuối list
code: `.extend`
muc: 1.3

`L.extend(dãy)` duyệt `dãy` và thêm từng phần tử vào cuối `L`. Giống `L += dãy`.

**Quy tắc:**
- Đối số phải duyệt được: list, tuple, chuỗi, `range`... Chuỗi thì thêm từng ký tự.
- Sửa tại chỗ và trả về `None`.
- Khác `append`: `extend([4, 5])` thêm 2 phần tử, `append([4, 5])` thêm 1 phần tử là cả list.

```python
L = [1, 2]
L.extend([3, 4])
print(L)
L.extend("ab")
print(L)
try:
    L.extend(5)
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
[1, 2, 3, 4]
[1, 2, 3, 4, 'a', 'b']
TypeError: 'int' object is not iterable
```

**⚠ Dễ sai:**
- `L.extend("ab")` tưởng thêm một chuỗi `"ab"`: thực ra thêm hai ký tự `'a'`, `'b'`. Muốn thêm cả chuỗi thì `append("ab")`.

## `.insert()`: chèn phần tử vào một vị trí
code: `.insert`
muc: 1.3

`L.insert(i, x)` chèn `x` vào trước phần tử đang ở chỉ số `i`. Các phần tử từ `i` trở đi lùi lại một chỗ.

**Quy tắc:**
- Vị trí đứng trước, giá trị đứng sau: `insert(vị_trí, giá_trị)`.
- `i` lớn hơn độ dài thì chèn vào cuối, không lỗi. `insert(0, x)` chèn vào đầu.
- `i` âm đếm từ cuối: `insert(-1, x)` chèn trước phần tử cuối, không phải sau.
- Sửa tại chỗ và trả về `None`.

```python
L = ["a", "b", "c"]
L.insert(1, "X")
print(L)
L.insert(0, "đầu")
L.insert(100, "cuối")
print(L)
L.insert(-1, "?")
print(L)
```

**Kết quả khi chạy:**
```text
['a', 'X', 'b', 'c']
['đầu', 'a', 'X', 'b', 'c', 'cuối']
['đầu', 'a', 'X', 'b', 'c', '?', 'cuối']
```

**⚠ Dễ sai:**
- Đảo thứ tự đối số `L.insert("X", 1)`: lỗi `TypeError`, vì vị trí phải là số nguyên.

## `.pop()`: lấy ra và xóa
code: `.pop`
muc: 1.3

`pop` xóa một phần tử và trả về chính phần tử đó.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `L.pop()` | xóa và trả về phần tử cuối |
| `L.pop(i)` | xóa và trả về phần tử ở chỉ số `i` |
| `D.pop(key)` | xóa cặp có key đó, trả về value; key không có thì `KeyError` |
| `D.pop(key, mặc_định)` | key không có thì trả về mặc định, không lỗi |

**Quy tắc:**
- Với list, `pop` nhận vị trí. `remove` mới nhận giá trị.
- List rỗng mà `pop()` thì lỗi `IndexError`.

```python
L = [10, 20, 30]
x = L.pop()
y = L.pop(0)
print(x, y, L)
D = {"a": 1}
print(D.pop("a"), D, D.pop("z", 0))
try:
    [].pop()
except IndexError as e:
    print("IndexError:", e)
```

**Kết quả khi chạy:**
```text
30 10 [20]
1 {} 0
IndexError: pop from empty list
```

**⚠ Dễ sai:**
- Viết `L.pop(20)` để xóa giá trị 20: Python hiểu 20 là chỉ số, lỗi `IndexError`. Dùng `L.remove(20)`.

## `.remove()`: xóa theo giá trị
code: `.remove`
muc: 1.3

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `L.remove(x)` (list) | xóa phần tử bằng `x` đầu tiên; không có thì `ValueError` |
| `S.remove(x)` (set) | xóa `x`; không có thì `KeyError` |

**Quy tắc:**
- Nhận giá trị, không nhận vị trí. Tìm từ trái sang, gặp cái đầu tiên thì xóa và dừng.
- Các phần tử trùng phía sau được giữ lại.
- Sửa tại chỗ và trả về `None`.

```python
L = [1, 2, 1, 3]
L.remove(1)
print(L)
try:
    L.remove(9)
except ValueError as e:
    print("ValueError:", e)
S = {1, 2}
S.remove(2)
print(S)
```

**Kết quả khi chạy:**
```text
[2, 1, 3]
ValueError: list.remove(x): x not in list
{1}
```

**⚠ Dễ sai:**
- Tưởng `remove` xóa mọi số `1`. Muốn xóa hết thì tạo list mới: `[x for x in L if x != 1]`.
- Với set mà không chắc phần tử có hay không thì dùng `discard`.

## `.sort()`: sắp xếp list tại chỗ
code: `.sort`
muc: 1.3

`L.sort()` sắp xếp chính list `L` theo thứ tự tăng dần. Nó không tạo list mới.

**Quy tắc:**
- Trả về `None`. Muốn có list mới và giữ `L` thì dùng `sorted(L)`.
- `reverse=True` sắp giảm dần. `key=hàm` sắp theo kết quả của hàm cho từng phần tử.
- Chuỗi so theo mã ký tự: chữ hoa đứng trước chữ thường.
- Phần tử không so được với nhau (số và chuỗi) thì lỗi `TypeError`.

```python
L = [3, 1, 2]
kq = L.sort()
print(L, kq)
L.sort(reverse=True)
print(L)
W = ["bb", "a", "Ccc"]
W.sort()
print(W)
W.sort(key=len)
print(W)
```

**Kết quả khi chạy:**
```text
[1, 2, 3] None
[3, 2, 1]
['Ccc', 'a', 'bb']
['a', 'bb', 'Ccc']
```

**⚠ Dễ sai:**
- Viết `L = L.sort()`: `L` thành `None`.
- Gọi `.sort()` trên tuple hay chuỗi: lỗi `AttributeError`. Dùng `sorted(...)`.

## `.reverse()`: đảo ngược list tại chỗ
code: `.reverse`
muc: 1.3

`L.reverse()` đảo ngược thứ tự các phần tử của chính `L`. Nó không sắp xếp.

**Quy tắc:**
- Sửa tại chỗ và trả về `None`.
- Đảo thứ tự đang có: phần tử cuối thành đầu. Không so lớn nhỏ gì cả.
- Muốn bản đảo ngược mới mà giữ list gốc thì dùng `L[::-1]`.

```python
L = [3, 1, 2]
L.reverse()
print(L)
M = [3, 1, 2]
R = M[::-1]
print(M, R)
print(L.reverse())
```

**Kết quả khi chạy:**
```text
[2, 1, 3]
[3, 1, 2] [2, 1, 3]
None
```

**⚠ Dễ sai:**
- Tưởng `reverse()` sắp giảm dần: `[3, 1, 2]` đảo thành `[2, 1, 3]`, không phải `[3, 2, 1]`. Sắp giảm dần là `L.sort(reverse=True)`.

## `.clear()`: xóa sạch nội dung
code: `.clear`
muc: 1.3

`x.clear()` xóa hết phần tử của list, set hoặc dict, ngay trên object đó.

**Quy tắc:**
- Sửa tại chỗ, trả về `None`. Object vẫn là object cũ, chỉ rỗng đi.
- Mọi tên cùng trỏ object đó đều thấy nó rỗng.
- Khác `x = []`: phép gán tạo list mới cho riêng tên `x`, object cũ không đổi.

```python
A = [1, 2]
B = A
A.clear()
print(A, B)
C = [1, 2]
D = C
C = []
print(C, D)
S = {1, 2}
S.clear()
print(S)
```

**Kết quả khi chạy:**
```text
[] []
[] [1, 2]
set()
```

**⚠ Dễ sai:**
- Trong hàm, gán `L = []` để làm rỗng list truyền vào: bên ngoài không đổi. Dùng `L.clear()`.

## `.add()`: thêm một phần tử vào set
code: `.add(`
muc: 1.3

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `S.add(x)` (set) | thêm `x`; đã có thì set không đổi |
| `s.add(other, fill_value=0)` (pandas) | phép cộng Series/DataFrame, xem mục pandas |

**Quy tắc:**
- Mỗi lần thêm đúng một phần tử. Set không chứa trùng nên thêm giá trị đã có thì không có gì xảy ra.
- Phần tử phải hashable: tuple được, list không được.
- Sửa tại chỗ và trả về `None`.

```python
S = {1, 2}
S.add(3)
S.add(2)
print(S)
S.add((4, 5))
print(len(S))
try:
    S.add([6])
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
{1, 2, 3}
4
TypeError: unhashable type: 'list'
```

**⚠ Dễ sai:**
- Gọi `.add` trên list: lỗi `AttributeError`. List dùng `.append`.

## `.discard()`: xóa khỏi set, không lỗi nếu không có
code: `.discard`
muc: 1.3

`S.discard(x)` xóa `x` khỏi set `S`. Nếu `x` không có trong set thì im lặng, không báo lỗi.

**Quy tắc:**
- Khác `S.remove(x)` duy nhất ở chỗ: không có `x` thì `remove` lỗi `KeyError`, `discard` bỏ qua.
- Sửa tại chỗ và trả về `None`.
- Chỉ có ở set. List không có `discard`.

```python
S = {1, 2, 3}
S.discard(2)
S.discard(99)
print(S)
try:
    S.remove(99)
except KeyError as e:
    print("KeyError:", e)
```

**Kết quả khi chạy:**
```text
{1, 3}
KeyError: 99
```

**⚠ Dễ sai:**
- Ghi `S.discard(99)` gây lỗi: không, chỉ `remove` mới lỗi.

## `.union()`: hợp hai set
code: `.union`
muc: 1.3

`A.union(B)` trả về set mới gồm mọi phần tử có ở `A` hoặc `B`. Giống `A | B`.

**Quy tắc:**
- Tạo set mới. `A` và `B` không đổi.
- `union` nhận cả list, tuple, và nhiều đối số. Còn `A | B` bắt buộc hai vế đều là set.
- Phần tử chung chỉ giữ một lần.

```python
A = {1, 2}
B = {2, 3}
print(A.union(B), A | B, A)
print(A.union([3, 4], (5,)))
try:
    A | [3]
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
{1, 2, 3} {1, 2, 3} {1, 2}
{1, 2, 3, 4, 5}
TypeError
```

**⚠ Dễ sai:**
- Gọi `A.union(B)` rồi tưởng `A` đã thêm phần tử. Muốn sửa `A` thì `A = A.union(B)` hoặc `A.update(B)`.

## `.intersection()`: giao hai set
code: `.intersection`
muc: 1.3

`A.intersection(B)` trả về set mới gồm các phần tử có ở cả `A` và `B`. Giống `A & B`.

**Quy tắc:**
- Tạo set mới, `A` không đổi.
- Nhận được list, tuple. Hay dùng để tìm phần chung của hai list: `set(L1).intersection(L2)`.
- Không có phần chung thì ra `set()`.

```python
A = {1, 2, 3, 4}
B = {3, 4, 5}
print(A.intersection(B), A & B)
print(A.intersection([4, 9]), A)
L1 = ["An", "Bình"]
L2 = ["Bình", "Chi"]
print(set(L1).intersection(L2))
```

**Kết quả khi chạy:**
```text
{3, 4} {3, 4}
{4} {1, 2, 3, 4}
{'Bình'}
```

**⚠ Dễ sai:**
- Gọi `.intersection` trên list: lỗi `AttributeError`. Đổi sang set trước.

## `.difference()`: hiệu hai set
code: `.difference`
muc: 1.3

`A.difference(B)` trả về set mới gồm phần tử có ở `A` mà không có ở `B`. Giống `A - B`.

**Quy tắc:**
- Thứ tự quan trọng: `A.difference(B)` khác `B.difference(A)`.
- Tạo set mới, `A` không đổi.
- Nhận được nhiều đối số, bỏ phần tử của tất cả.

```python
A = {1, 2, 3, 4}
B = {3, 4, 5}
print(A.difference(B), B.difference(A))
print(A - B, A)
print(A.difference([1], [2]))
```

**Kết quả khi chạy:**
```text
{1, 2} {5}
{1, 2} {1, 2, 3, 4}
{3, 4}
```

**⚠ Dễ sai:**
- Nhầm với hiệu đối xứng: phần tử `5` chỉ có ở `B` không nằm trong `A.difference(B)`. Lấy phần khác nhau của cả hai thì dùng `A ^ B`.

## `.keys()`: các key của dict
code: `.keys`
muc: 1.3

`D.keys()` trả về view chứa các key của dict, theo thứ tự thêm vào.

**Quy tắc:**
- In ra dạng `dict_keys([...])`. Không lấy chỉ số được; cần list thì `list(D.keys())`.
- Duyệt thẳng `for k in D:` cũng ra các key, nên thường không cần `.keys()`.
- `k in D` và `k in D.keys()` cho cùng kết quả.

```python
D = {"oreo": 5, "kitkat": 7}
print(D.keys())
print(list(D.keys()), "oreo" in D.keys())
for k in D:
    print(k)
```

**Kết quả khi chạy:**
```text
dict_keys(['oreo', 'kitkat'])
['oreo', 'kitkat'] True
oreo
kitkat
```

**⚠ Dễ sai:**
- Viết `D.keys()[0]` để lấy key đầu: lỗi `TypeError`. Viết `list(D)[0]`.

## `.values()`: các value của dict
code: `.values(`
muc: 1.3

`D.values()` trả về view chứa các value của dict, theo thứ tự key.

**Quy tắc:**
- Dùng được với `sum`, `max`, `min`, `in`, `list`.
- Chỉ có value, mất thông tin key nào. Cần cả hai thì dùng `.items()`.
- `x in D` hỏi key; muốn hỏi value thì `x in D.values()`.

```python
D = {"oreo": 5, "kitkat": 7, "mentos": 5}
print(D.values())
print(sum(D.values()), max(D.values()))
print(5 in D, 5 in D.values())
print(list(D.values()).count(5))
```

**Kết quả khi chạy:**
```text
dict_values([5, 7, 5])
17 7
False True
2
```

**⚠ Dễ sai:**
- Dùng `max(D.values())` khi đề hỏi "key nào lớn nhất": chỉ ra số `7`. Muốn key thì `max(D, key=D.get)`.

## `.items()`: các cặp (key, value) của dict
code: `.items(`
muc: 1.3

`D.items()` trả về view chứa các tuple `(key, value)`. Dùng khi cần cả key lẫn value.

**Quy tắc:**
- Hay gặp nhất: `for k, v in D.items():`. Mỗi lượt Python lấy một cặp rồi mở ra: phần tử thứ nhất vào `k`, thứ hai vào `v`. `k`, `v` là tên tự đặt.
- Sắp xếp hay tìm max theo value: `key=lambda kv: kv[1]`, vì `kv[1]` là value của cặp.

```python
D = {"oreo": 5, "kitkat": 7}
print(D.items())
for ten, sl in D.items():
    print(ten, sl)
print(max(D.items(), key=lambda kv: kv[1]))
```

**Kết quả khi chạy:**
```text
dict_items([('oreo', 5), ('kitkat', 7)])
oreo 5
kitkat 7
('kitkat', 7)
```

**⚠ Dễ sai:**
- Viết `for k, v in D:` (thiếu `.items()`): Python mở từng key. Key `'oreo'` có 4 ký tự nên lỗi `ValueError: too many values to unpack`.

## `.get()`: lấy value, không lỗi nếu thiếu key
code: `.get`
muc: 1.3

`D.get(key, mặc_định)` trả về value của `key`. Không có `key` thì trả về `mặc_định` (bỏ trống thì là `None`), không báo lỗi.

**Quy tắc:**
- Khác `D[key]`: thiếu key thì `D[key]` lỗi `KeyError`, còn `get` trả mặc định.
- `get` chỉ đọc, không thêm key vào dict.
- Mẫu đếm tần suất: `freq[x] = freq.get(x, 0) + 1`. Vế phải tính trước, rồi mới gán.
- `key=D.get` (không ngoặc) đưa chính method `get` cho `max`/`sorted` để chúng tự gọi với từng key.

```python
D = {"a": 3}
print(D.get("a"), D.get("z"), D.get("z", 0))
print(D)
freq = {}
for ch in "banana":
    freq[ch] = freq.get(ch, 0) + 1
print(freq, max(freq, key=freq.get))
```

**Kết quả khi chạy:**
```text
3 None 0
{'a': 3}
{'b': 1, 'a': 3, 'n': 2} a
```

**⚠ Dễ sai:**
- Viết `key=freq.get()` (có ngoặc): Python gọi `get` ngay mà không có key nào, lỗi `TypeError`.

## `.update()`: gộp thêm vào dict (hoặc set)
code: `.update`
muc: 1.3

`D.update(D2)` đưa mọi cặp của `D2` vào `D`, sửa ngay trên `D`.

**Quy tắc:**
- Key đã có: value bị ghi đè, key giữ chỗ cũ. Key mới: thêm vào cuối.
- Nhận cả dạng `D.update(b=2)`.
- Với set, `S.update(dãy)` thêm mọi phần tử của dãy.
- Sửa tại chỗ và trả về `None`.

```python
D = {"oreo": 5, "kitkat": 7}
D.update({"a": 1, "oreo": 6})
print(D)
D.update(b=2)
print(D)
S = {1}
S.update([2, 3])
print(S)
```

**Kết quả khi chạy:**
```text
{'oreo': 6, 'kitkat': 7, 'a': 1}
{'oreo': 6, 'kitkat': 7, 'a': 1, 'b': 2}
{1, 2, 3}
```

**⚠ Dễ sai:**
- Viết `D = D.update(D2)`: `D` thành `None`.

## `.setdefault()`: lấy value, thiếu thì thêm mặc định
code: `.setdefault`
muc: 1.3

`D.setdefault(key, mặc_định)` trả về value của `key`. Nếu chưa có `key`, nó gán `D[key] = mặc_định` trước rồi trả về giá trị đó.

**Quy tắc:**
- Key đã có: không sửa gì, trả về value cũ.
- Key chưa có: thêm key vào dict. Đây là chỗ khác `get` (chỉ đọc).
- Hay dùng để gom nhóm: `D.setdefault(k, []).append(x)`.

```python
D = {"a": 1}
print(D.setdefault("a", 99), D.setdefault("b", 0))
print(D)
nhom = {}
for ten in ["An", "Bình", "Anh"]:
    nhom.setdefault(ten[0], []).append(ten)
print(nhom)
```

**Kết quả khi chạy:**
```text
1 0
{'a': 1, 'b': 0}
{'A': ['An', 'Anh'], 'B': ['Bình']}
```

**⚠ Dễ sai:**
- Tưởng `setdefault("a", 99)` ghi đè value thành `99`. Key đã có thì value giữ nguyên.
