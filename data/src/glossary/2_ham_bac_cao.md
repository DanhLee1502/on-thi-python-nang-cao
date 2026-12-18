## `*`: dấu sao, nghĩa tuỳ chỗ đứng
code: `*`
muc: 1.4

Dấu `*` làm việc khác nhau tuỳ nó đứng ở đâu. Nhìn chỗ đứng trước, rồi mới đọc nghĩa.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| giữa hai giá trị: `3 * 2`, `[0] * 3` | nhân số; lặp lại list hay chuỗi |
| bên trái `=`: `first, *rest = L` | gom phần còn lại thành list |
| khi gọi hàm: `print(*L)` | mở dãy thành các đối số rời |
| trong `def`: `def f(*args)` | gom đối số vị trí thừa thành tuple |

**Quy tắc khi `*` đứng bên trái `=`:**
- Python không đọc nghĩa của tên. Vị trí so với dấu `*` mới quyết định biến nhận gì.
- Biến không có `*` đứng trước `*`: lấy từ đầu dãy, mỗi biến một phần tử. Biến đứng sau `*`: lấy từ cuối dãy.
- Biến có `*` gom các phần tử còn lại ở giữa thành list (có thể là `[]`). Mỗi vế trái chỉ được một dấu `*`.

```python
second, *rest = [1, 2, 3, 4]
print(second, rest)
*head, last = [1, 2, 3, 4]
print(head, last)
_, second, *rest = [1, 2, 3, 4]
print(second, rest)
print(*[1, 2, 3], [0] * 3)
```

**Kết quả khi chạy:**
```text
1 [2, 3, 4]
[1, 2, 3] 4
2 [3, 4]
1 2 3 [0, 0, 0]
```

**⚠ Dễ sai:**
- Tưởng đặt tên `second` thì lấy phần tử thứ hai. Nó đứng đầu nên vẫn lấy `1`. Muốn lấy phần tử thứ hai phải có một biến đứng trước nó: `_, second, *rest`.
- Viết hai dấu sao `*a, *b = L`: lỗi `SyntaxError: multiple starred expressions in assignment`.

## Unpacking: gán nhiều biến từ một dãy
text: unpacking; unpack; mở gói
muc: 1.4

Unpacking (mở gói) là lấy từng phần tử của một dãy rồi gán vào nhiều biến chỉ bằng một lệnh.

**Quy tắc:**
- Python tính xong vế phải trước, rồi mới gán cho vế trái.
- Không có `*`: phần tử thứ 1 vào biến thứ 1, phần tử thứ 2 vào biến thứ 2... Số biến phải bằng số phần tử.
- Đếm lệch thì báo `ValueError` ngay, trước khi gán, nên không biến nào bị đổi.
- Vế phải là thứ gì duyệt được cũng mở được: list, tuple, chuỗi (ra từng ký tự), dict (ra các key).

```python
c, b, a = [1, 2, 3]
print(a, b, c)
h1, h2 = "hi"
k1, k2 = {"oreo": 5, "kitkat": 7}
print(h1, h2, k1, k2)
a = 0
try:
    a, b = [1, 2, 3]
except ValueError as e:
    print("ValueError:", e)
print(a)
```

**Kết quả khi chạy:**
```text
3 2 1
h i oreo kitkat
ValueError: too many values to unpack (expected 2)
0
```

**⚠ Dễ sai:**
- Thiếu phần tử: `a, b, c = [1, 2]` báo `ValueError: not enough values to unpack`.
- Tưởng mở dict ra cặp key-value. Mở dict chỉ ra key; muốn cặp thì mở `D.items()`.

## `a, b = b, a`: hoán đổi hai biến không cần biến tạm
text: hoán đổi; swap
muc: 1.4

Lệnh `a, b = b, a` đổi chỗ giá trị của `a` và `b` trong một dòng.

**Quy tắc:**
- Bước 1: Python đọc hết vế phải với giá trị hiện tại, gói thành một tuple tạm, ví dụ `(2, 1)`.
- Bước 2: mới gán theo vị trí: `a` lấy phần tử đầu, `b` lấy phần tử sau.
- Vì vế phải đã tính xong, việc gán `a` không làm đổi giá trị `b` sẽ nhận.

```python
a, b = 1, 2
a, b = b, a
print(a, b)
a, b = 1, 2
a, b = b, a + b
print(a, b)
a, b = 1, 2
a = b
b = a
print(a, b)
```

**Kết quả khi chạy:**
```text
2 1
2 3
2 2
```

Dòng `a, b = b, a + b`: vế phải tính bằng `a = 1`, `b = 2` thành `(2, 3)`, rồi mới gán. Tách thành `a = b` rồi `b = a` thì `a` đã thành `2` trước khi `b` đọc nó, nên mất giá trị `1`.

**⚠ Dễ sai:**
- Tính `a, b = b, a + b` như hai lệnh rời (`a + b` dùng `a` mới): ra `2 4`, sai. Đúng là `2 3`.

## Unpack lồng nhau: khớp từng tầng ngoặc
text: unpack lồng nhau; unpacking lồng nhau
muc: 1.4

Vế trái có ngoặc bên trong thì Python mở từng tầng: tầng ngoài trước, tầng trong sau.

**Quy tắc:**
- Tầng ngoài: đếm số chỗ ở vế trái, ghép theo vị trí với vế phải. Một chỗ có ngoặc `(q, r)` nhận nguyên một phần tử.
- Tầng trong: phần tử đó lại được mở tiếp vào `q`, `r` theo đúng quy tắc unpacking.
- Không có ngoặc thì không mở tầng trong: biến nhận nguyên cả tuple (dòng thứ hai bên dưới).

```python
p, (q, r) = 1, (2, 3)
print(p, q, r)
p, q = 1, (2, 3)
print(p, q)
D = {"oreo": 5, "kitkat": 7}
for i, (k, v) in enumerate(D.items()):
    print(i, k, v)
try:
    for i, k, v in enumerate(D.items()):
        pass
except ValueError as e:
    print("ValueError:", e)
```

**Kết quả khi chạy:**
```text
1 2 3
1 (2, 3)
0 oreo 5
1 kitkat 7
ValueError: not enough values to unpack (expected 3, got 2)
```

**⚠ Dễ sai:**
- Viết `for i, k, v in enumerate(...)`: mỗi lượt chỉ có 2 phần tử ở tầng ngoài là `(0, ('oreo', 5))`, nên lỗi `ValueError`.
- Mở một số ở tầng trong: `p, (q, r) = 1, 2` lỗi `TypeError: cannot unpack non-iterable int object`.

## `{**d1, **d2}`: gộp dict thành dict mới
code: `{**`
text: gộp dict
muc: 1.4

`{**d1, **d2}` tạo một dict mới chứa các cặp của `d1` rồi các cặp của `d2`.

**Quy tắc:**
- Python tạo dict rỗng, chép lần lượt từng cặp của `d1`, rồi từng cặp của `d2`.
- Key trùng thì giá trị viết sau ghi đè. Key đó vẫn giữ chỗ cũ trong thứ tự.
- `d1`, `d2` không bị đổi.
- Khi gọi hàm, `f(**D)` mở dict thành các đối số có tên: `f(**{"a": 1})` giống `f(a=1)`.

```python
d1 = {"a": 1, "b": 0}
d2 = {"b": 2, "c": 3}
print({**d1, **d2})
print({**d2, **d1})
print({**d1, "b": 9}, d1)
```

**Kết quả khi chạy:**
```text
{'a': 1, 'b': 2, 'c': 3}
{'b': 0, 'c': 3, 'a': 1}
{'a': 1, 'b': 9} {'a': 1, 'b': 0}
```

**⚠ Dễ sai:**
- Đảo thứ tự `{**d2, **d1}` mà quên rằng dict viết sau thắng: `'b'` thành `0` chứ không phải `2`.
- Tưởng `'b'` dời xuống cuối khi bị ghi đè. Nó vẫn đứng ở chỗ được thêm lần đầu.

## Hàm trả về nhiều giá trị: thật ra là một tuple
text: trả về nhiều giá trị
muc: 1.4

`return a, b` không trả về hai thứ. Nó trả về một tuple `(a, b)`, và nơi gọi thường mở gói tuple đó ra hai biến.

**Quy tắc:**
- Dấu phẩy tạo tuple: `return lo, hi` giống `return (lo, hi)`.
- Gán cho một biến thì biến đó nhận cả tuple.
- Gán cho hai biến thì unpacking: số biến phải bằng số phần tử trong tuple.

```python
def min_max(L):
    return min(L), max(L)

kq = min_max([4, 1, 9])
print(kq, type(kq).__name__)
lo, hi = min_max([4, 1, 9])
print(lo, hi)
```

**Kết quả khi chạy:**
```text
(1, 9) tuple
1 9
```

**⚠ Dễ sai:**
- Viết `lo, hi, x = min_max(...)`: tuple chỉ có 2 phần tử nên lỗi `ValueError`.
- Tưởng `print(kq)` in `1 9`. Nó in cả tuple `(1, 9)`.

## `_`: tên biến cho giá trị không dùng tới
code: `_`
muc: 1.4

`_` là một tên biến bình thường. Người ta quy ước đặt `_` cho giá trị bắt buộc phải nhận nhưng không dùng tới.

**Quy tắc:**
- `_` không phải từ khoá. Python vẫn gán giá trị vào nó như mọi biến khác.
- `for _ in range(3)`: lặp 3 lần, không cần biến đếm.
- `_, second, *rest = L`: `_` chiếm chỗ phần tử đầu, để `second` lấy phần tử thứ hai.
- Dùng `_` nhiều lần trong một lệnh thì nó giữ giá trị gán sau cùng.

```python
for _ in range(3):
    print("hi", end=" ")
print()
_, b = (10, 20)
print(_, b)
_, _, c = [1, 2, 3]
print(_, c)
```

**Kết quả khi chạy:**
```text
hi hi hi 
10 20
2 3
```

**⚠ Dễ sai:**
- Tưởng `_` vứt bỏ giá trị. Giá trị vẫn nằm trong `_`, chỉ là bạn không dùng.

## `first`, `rest`, `head`, `last`: chỉ là tên tự đặt
code: `first`, `rest`, `head`, `last`, `second`
muc: 1.4

Các tên này không có nghĩa đặc biệt với Python. Đổi thành `x`, `y` thì kết quả y hệt.

**Quy tắc:**
- Trong unpacking, vị trí của biến và dấu `*` quyết định biến nhận gì, không phải tên.
- `first, *rest = L`: `first` đứng trước `*` nên lấy phần tử đầu, vì nó ở vị trí đầu chứ không phải vì tên là "first".
- `*head, last = L`: `last` đứng sau `*` nên lấy phần tử cuối. `*head` gom phần còn lại thành list.

```python
first, *rest = [1, 2, 3, 4]
second, *rest = [1, 2, 3, 4]
print(first, second)
*last, first = [1, 2, 3, 4]
print(last, first)
```

**Kết quả khi chạy:**
```text
1 1
[1, 2, 3] 4
```

**⚠ Dễ sai:**
- Đổi `first` thành `second` rồi tưởng lấy phần tử thứ hai. Vẫn là `1`.
- Đặt `*last` mà tưởng nó là phần tử cuối. Có `*` thì luôn là list gom phần còn lại.

## `*args`: gom đối số vị trí thừa thành tuple
code: `*args`, `args`
muc: 1.5

Trong `def`, tham số có một dấu `*` gom mọi đối số vị trí (không kèm tên) còn thừa thành một tuple.

**Quy tắc:**
- Đối số vị trí điền lần lượt vào các tham số thường trước. Phần thừa mới vào `args`.
- `args` luôn là tuple, kể cả khi rỗng `()` hay chỉ có một phần tử `(2,)`.
- Tên `args` là quy ước, tự đặt được (`*values`). Dấu `*` mới là phần bắt buộc.
- Đã có list mà muốn đưa vào thì gọi kèm `*`: `f(*L)` mở list thành đối số rời.

```python
def f(a, *args):
    print(a, args)

f(1, 2, 3)
f(1)
nums = [10, 20]
f(0, *nums)
f(0, nums)
```

**Kết quả khi chạy:**
```text
1 (2, 3)
1 ()
0 (10, 20)
0 ([10, 20],)
```

**⚠ Dễ sai:**
- Viết `args` là list `[2, 3]`. Nó là tuple `(2, 3)`.
- Quên `*` khi gọi `f(0, nums)`: cả list thành một phần tử, `args = ([10, 20],)`.

## `**kwargs`: gom đối số có tên thừa thành dict
code: `**kwargs`, `kwargs`, `**kw`
muc: 1.5

Trong `def`, tham số có hai dấu `*` gom mọi đối số có tên (`tên=giá_trị`) không trùng tham số nào thành một dict.

**Quy tắc:**
- Key là tên đối số dạng chuỗi, value là giá trị. Giữ đúng thứ tự bạn truyền.
- Tên trùng một tham số thường thì điền vào tham số đó, không vào `kwargs`.
- `**kwargs` phải đứng cuối danh sách tham số. Tên `kwargs` tự đặt được.
- Khi gọi, `f(**D)` mở dict `D` thành các đối số có tên.

```python
def show(a, **kwargs):
    print(a, kwargs)

show(1, x=4, y=5)
show(a=1, x=2)
show(**{"a": 1, "x": 2})
show(1)
```

**Kết quả khi chạy:**
```text
1 {'x': 4, 'y': 5}
1 {'x': 2}
1 {'x': 2}
1 {}
```

**⚠ Dễ sai:**
- Đặt `**kwargs` trước `*args`: `def f(**kw, *a)` báo `SyntaxError`.
- Tưởng `a=1` cũng vào `kwargs`. `a` trùng tên tham số nên điền vào `a`.

## Đối số vị trí và đối số có tên: Python ghép vào tham số ra sao
text: đối số vị trí; đối số có tên; đối số theo tên; positional argument; keyword argument
muc: 1.5

Đối số vị trí là truyền theo thứ tự: `f(1, 2)`. Đối số có tên là truyền kèm tên tham số: `f(b=2)`.

**Quy tắc (theo đúng thứ tự):**
- Đối số vị trí điền lần lượt vào tham số thường, từ trái sang. Thừa thì vào `*args`, không có `*args` thì `TypeError`.
- Đối số có tên điền vào tham số trùng tên; không trùng thì vào `**kwargs`.
- Tham số còn trống lấy giá trị mặc định; không có mặc định thì `TypeError`.
- Một tham số nhận hai lần (vị trí và tên) thì `TypeError`. Đối số vị trí phải viết trước đối số có tên.

```python
def g(a, b=10):
    print(a, b)

g(1)
g(b=2, a=1)
try:
    g(1, a=3)
except TypeError as e:
    print("TypeError:", e)
try:
    g()
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
1 10
1 2
TypeError: g() got multiple values for argument 'a'
TypeError: g() missing 1 required positional argument: 'a'
```

`g(1, a=3)`: `1` đã điền vào `a` theo vị trí, rồi `a=3` điền lần nữa.

**⚠ Dễ sai:**
- Viết `g(a=1, 2)`: `SyntaxError: positional argument follows keyword argument`.

## Tham số mặc định: giá trị dùng khi không truyền
text: tham số mặc định; giá trị mặc định
muc: 1.5

`def g(a, b=10)` nghĩa là gọi mà không truyền `b` thì `b` lấy `10`.

**Quy tắc:**
- Truyền giá trị thì giá trị truyền vào ghi đè mặc định.
- Giá trị mặc định được tính một lần, lúc chạy dòng `def`, rồi cất trong `g.__defaults__`.
- Tham số có mặc định phải đứng sau tham số không có mặc định.
- Thứ tự trong `def`: thường, mặc định, `*args`, `**kwargs`.

```python
x = 5
def g(a, b=x):
    return a + b
x = 100
print(g(1), g(1, 2))
print(g.__defaults__)
```

**Kết quả khi chạy:**
```text
6 3
(5,)
```

`b=x` lấy giá trị `5` lúc `def` chạy. Đổi `x` thành `100` sau đó không ảnh hưởng.

**⚠ Dễ sai:**
- Viết `def f(a=1, b)`: `SyntaxError: parameter without a default follows parameter with a default`.
- Dùng list làm mặc định (`L=[]`): list đó dùng chung qua mọi lần gọi (xem mục 4.7).

## `lambda`: hàm không tên viết trên một dòng
code: `lambda`
muc: 2.1

`lambda x: x ** 2` là một hàm nhận `x` và trả về `x ** 2`. Nó giống `def` nhưng không cần tên và chỉ viết một dòng.

**Quy tắc:**
- Dạng: `lambda tham_số: biểu_thức`. Trước dấu `:` là tham số, sau dấu `:` là giá trị trả về. Không viết `return`.
- Chữ bắt buộc là `lambda` và dấu `:`. Tên tham số như `x` là tên tự đặt.
- Chỉ chứa một biểu thức: không gán `=`, không `return`, không khối nhiều dòng. Biểu thức `A if đk else B` thì được.
- Nhiều tham số ghép theo vị trí: `add(2, 3)` cho `a = 2`, `b = 3`.

```python
square = lambda x: x ** 2
add = lambda a, b: a + b
print(square(4), add(2, 3))
parity = lambda n: "chẵn" if n % 2 == 0 else "lẻ"
print(parity(4), parity(7))
print(sorted(["bb", "a", "ccc"], key=lambda w: len(w)))
```

**Kết quả khi chạy:**
```text
16 5
chẵn lẻ
['a', 'bb', 'ccc']
```

**⚠ Dễ sai:**
- Viết `lambda x: return x * 2`: lỗi `SyntaxError`.
- Tạo lambda trong vòng lặp rồi gọi sau: mọi lambda cùng thấy giá trị cuối của biến lặp (xem `lambda i=i`).

## `map()`: áp một hàm lên từng phần tử
code: `map`
muc: 2.1

`map(hàm, dãy)` gọi `hàm` cho từng phần tử của `dãy` và đưa ra các giá trị hàm trả về.

**Quy tắc:**
- Đối số thứ nhất là hàm (viết không ngoặc), thứ hai là dãy.
- Số phần tử và thứ tự giữ nguyên: lượt 1 gọi với phần tử 1, lượt 2 với phần tử 2...
- Trả về một iterator kiểu `map`, chưa tính gì. Bọc `list(...)` mới thấy kết quả, và chỉ duyệt được một lần.
- Nhiều dãy: `map(f, A, B)` gọi `f(A[0], B[0])`, `f(A[1], B[1])`... và dừng ở dãy ngắn nhất.

```python
nums = [5, 2, 8, 1]
print(list(map(lambda x: x * 2, nums)))
print(list(map(str, nums)))
print(list(map(lambda x: x > 3, nums)))
m = map(abs, [-1, -2])
print(type(m).__name__, list(m), list(m))
print(list(map(lambda a, b: a + b, [1, 2], [10, 20, 30])))
```

**Kết quả khi chạy:**
```text
[10, 4, 16, 2]
['5', '2', '8', '1']
[True, False, True, False]
map [1, 2] []
[11, 22]
```

**⚠ Dễ sai:**
- `print(map(...))` chỉ in `<map object at ...>`. Phải bọc `list(...)`.
- Tưởng `map` lọc phần tử. Nó giữ giá trị hàm trả về, kể cả `True`/`False`. Lọc là việc của `filter`.

## `filter()`: giữ các phần tử thoả điều kiện
code: `filter`
muc: 2.1

`filter(hàm, dãy)` gọi `hàm` cho từng phần tử, chỉ giữ những phần tử mà hàm trả về giá trị được coi là đúng.

**Quy tắc:**
- Hàm trả về truthy (`True`, số khác `0`, chuỗi không rỗng...) thì giữ, falsy thì bỏ.
- Kết quả là các phần tử gốc, không phải `True`/`False`. Thứ tự giữ như dãy gốc.
- Trả về iterator: bọc `list(...)` để xem, chỉ duyệt được một lần.
- `filter(None, dãy)` giữ các phần tử tự nó truthy.

```python
nums = [5, 2, 8, 1]
print(list(filter(lambda x: x > 3, nums)))
print(list(filter(lambda x: x % 2, [1, 2, 3, 4, 5])))
print(list(filter(None, [0, 1, "", "a", None])))
print(list(filter(lambda x: x > 9, nums)))
```

**Kết quả khi chạy:**
```text
[5, 8]
[1, 3, 5]
[1, 'a']
[]
```

`x % 2` trả `1` với số lẻ (truthy, giữ) và `0` với số chẵn (falsy, bỏ).

**⚠ Dễ sai:**
- Tưởng `filter` trả về `[True, False, ...]`. Đó là `map`. `filter` trả về phần tử gốc.
- Đảo thứ tự đối số `filter(nums, f)`: lỗi `TypeError`.

## `sorted()`: sắp xếp, trả về list mới
code: `sorted`
text: sắp xếp ổn định; stable sort
muc: 2.1

`sorted(dãy)` tạo ra một list mới gồm các phần tử của `dãy` đã xếp tăng dần. Dãy gốc không đổi.

**Quy tắc:**
- Nhận mọi thứ duyệt được (list, tuple, chuỗi, dict...). Luôn trả về list.
- `reverse=True` thì xếp giảm dần.
- `key=hàm`: `sorted` gọi hàm đó cho từng phần tử, so các kết quả, nhưng trong list vẫn là phần tử gốc.
- Hai phần tử bằng nhau thì giữ thứ tự cũ.

```python
L = [3, 1, 2]
print(sorted(L), L)
print(sorted("bca"))
print(sorted(["bb", "a", "ccc"], key=len, reverse=True))
```

**Kết quả khi chạy:**
```text
[1, 2, 3] [3, 1, 2]
['a', 'b', 'c']
['ccc', 'bb', 'a']
```

**⚠ Dễ sai:**
- Nhầm với `L.sort()`: `sort` sửa luôn `L` và trả về `None`, còn `sorted` trả về list mới.
- Viết `sorted(L, len)`: lỗi `TypeError`, phải viết `key=len`.

## `key=`: hàm cho biết so sánh theo cái gì
code: `key=`
muc: 2.1

`key=hàm` dùng được với `sorted`, `.sort`, `max`, `min`. Hàm này tính một "điểm so sánh" cho từng phần tử.

**Quy tắc:**
- Python gọi `key(phần_tử)` một lần cho mỗi phần tử, so các điểm đó, nhưng kết quả vẫn là phần tử gốc.
- Truyền hàm không ngoặc: `key=len`, `key=d.get`, hoặc một lambda.
- Chữ `key=` là tên tham số cố định, phải viết đúng. Bỏ tên (`sorted(L, len)`) thì lỗi `TypeError`.
- Điểm bằng nhau: `sorted` giữ thứ tự cũ, `max`/`min` lấy phần tử gặp trước.

```python
words = ["banana", "kiwi", "apple"]
print(sorted(words, key=len))
print(sorted(words, key=lambda w: w[-1]))
d = {"A01": 32.5, "A02": 18.2, "A03": 41.8}
print(max(d, key=d.get))
print(max(["kiwi", "pear", "fig"], key=len))
```

**Kết quả khi chạy:**
```text
['kiwi', 'apple', 'banana']
['banana', 'apple', 'kiwi']
A03
kiwi
```

**⚠ Dễ sai:**
- Viết `key=d.get()` có ngoặc: gọi hàm ngay khi chưa có key, lỗi `TypeError`.
- Tưởng kết quả chứa điểm so sánh (`4`, `5`, `6`). Kết quả vẫn là các từ gốc.

## `reverse=`: đảo chiều sắp xếp
code: `reverse=`
muc: 2.1

`reverse=True` trong `sorted` hay `.sort` cho thứ tự giảm dần. Mặc định là `False` (tăng dần).

**Quy tắc:**
- Phải viết kèm tên: `sorted(L, reverse=True)`.
- `reverse=True` đảo tất cả tiêu chí, kể cả tiêu chí thứ hai trong key dạng tuple.
- Muốn tiêu chí số giảm dần mà tiêu chí khác vẫn tăng dần: đổi dấu số trong key, không dùng `reverse`.
- Khác `L.reverse()` (đảo ngược list tại chỗ, không sắp) và `reversed(L)`.

```python
print(sorted([3, 1, 2], reverse=True))
pts = [("An", 8), ("Binh", 9), ("Chi", 8)]
k = lambda p: (p[1], p[0])
print(sorted(pts, key=k, reverse=True))
print(sorted(pts, key=lambda p: (-p[1], p[0])))
```

**Kết quả khi chạy:**
```text
[3, 2, 1]
[('Binh', 9), ('Chi', 8), ('An', 8)]
[('Binh', 9), ('An', 8), ('Chi', 8)]
```

**⚠ Dễ sai:**
- Đề yêu cầu "điểm giảm dần, tên tăng dần" mà dùng `reverse=True`: tên cũng bị đảo, `Chi` đứng trước `An`.

## Sắp xếp nhiều tiêu chí: key trả về tuple
text: nhiều tiêu chí
muc: 2.1

Muốn sắp theo tiêu chí A, bằng nhau mới xét tiêu chí B, thì cho `key` trả về tuple `(A, B)`.

**Quy tắc:**
- Python so hai tuple từ trái sang: so phần tử đầu; bằng nhau mới so phần tử thứ hai.
- Muốn một tiêu chí số giảm dần: đổi dấu nó (`-pm25`). Số lớn hơn thì số đối nhỏ hơn, nên đứng trước.
- Chỉ đổi dấu được số. Đổi dấu chuỗi lỗi `TypeError`.

```python
st = [("TSH", 32.5, 30.1), ("TD", 18.2, 29.4),
      ("BH", 41.8, 31.0), ("NB", 32.5, 28.8)]
res = sorted(st, key=lambda s: (-s[1], s[2]))
print([s[0] for s in res])
print((1, 9) < (2, 0), (1, 9) < (1, 10))
try:
    sorted(["b", "a"], key=lambda w: -w)
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
['BH', 'NB', 'TSH', 'TD']
True True
TypeError: bad operand type for unary -: 'str'
```

`TSH` và `NB` cùng `32.5`, nên so tiêu chí hai: `28.8 < 30.1`, `NB` đứng trước.

**⚠ Dễ sai:**
- Dùng `reverse=True` cho cả tuple: tiêu chí thứ hai cũng bị đảo thành giảm dần.

## `max()`: phần tử lớn nhất
code: `max`, `default=`
muc: 3.2

`max(dãy)` trả về phần tử lớn nhất. Viết `max(a, b, c)` cũng được.

**Quy tắc:**
- Trả về chính phần tử, không phải vị trí.
- `key=hàm`: so theo giá trị hàm, trả về phần tử gốc. Nhiều phần tử cùng lớn nhất thì lấy cái gặp trước.
- Dict: duyệt dict là duyệt key. `max(d, key=d.get)` trả về key có value lớn nhất.
- Dãy rỗng: lỗi `ValueError`, trừ khi có `default=` thì trả về giá trị đó.
- Chuỗi so theo mã ký tự: `"o"` lớn hơn `"h"`.

```python
d = {"A01": 32.5, "A02": 18.2, "A03": 41.8}
print(max(d, key=d.get), max(d.values()))
print(max(3, 7, 5), max("hello"))
print(max([], default=None))
try:
    max([])
except ValueError as e:
    print("ValueError:", e)
```

**Kết quả khi chạy:**
```text
A03 41.8
7 o
None
ValueError: max() iterable argument is empty
```

**⚠ Dễ sai:**
- Tưởng `max(d, key=d.get)` trả về `41.8`. Nó trả về key `'A03'`.
- `max(d)` không có `key=` thì so chính các key theo chữ cái, không phải theo value.

## `min()`: phần tử nhỏ nhất
code: `min`
muc: 3.2

`min(dãy)` trả về phần tử nhỏ nhất. Cách dùng giống hệt `max`.

**Quy tắc:**
- Trả về phần tử, không phải vị trí hay điểm so sánh.
- `key=hàm` so theo giá trị hàm. Nhiều phần tử cùng nhỏ nhất thì lấy cái gặp trước.
- `min(d, key=d.get)` trả về key có value nhỏ nhất.
- Dãy rỗng: `ValueError`, trừ khi có `default=`.

```python
d = {"A01": 32.5, "A02": 18.2, "A03": 41.8}
print(min(d, key=d.get))
print(min(["kiwi", "fig", "pea"], key=len))
print(min("hello"), min([], default=0))
rows = [{"name": "TSH", "pm": 32.5},
        {"name": "TD", "pm": 18.2}]
print(min(rows, key=lambda r: r["pm"])["name"])
```

**Kết quả khi chạy:**
```text
A02
fig
e 0
TD
```

`"fig"` và `"pea"` cùng dài 3; `"fig"` gặp trước nên được chọn.

**⚠ Dễ sai:**
- Tưởng `min(L, key=len)` trả về độ dài nhỏ nhất. Nó trả về phần tử; muốn độ dài thì viết `len(min(L, key=len))`.

## `sum()`: cộng các phần tử
code: `sum`
muc: 3.2

`sum(dãy)` cộng các phần tử, bắt đầu từ `0`.

**Quy tắc:**
- `sum(dãy, start)`: bắt đầu từ `start` thay vì `0`. `sum([1, 2, 3], 10)` là `10 + 1 + 2 + 3`.
- Dãy rỗng ra đúng giá trị bắt đầu: `sum([])` là `0`.
- Phần tử phải cộng được với số. List chứa list thì lỗi `TypeError`.
- Nhận được generator expression. `True` tính là `1`, nên `sum(x > 3 for x in L)` là đếm.

```python
print(sum([1, 2, 3]), sum([1, 2, 3], 10), sum([]))
L = [5, 2, 8, 1]
print(sum(x > 3 for x in L))
print(sum(x * x for x in range(4)))
try:
    sum([[10, 20]])
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
6 16 0
2
14
TypeError
```

`sum([[10, 20]])` phải tính `0 + [10, 20]`: không cộng số với list được.

**⚠ Dễ sai:**
- `arr.sum()` có dấu chấm là method của NumPy/pandas (mục 6.3), khác hàm `sum()`.
- Tính trung bình `sum(L) / len(L)` với `L` rỗng: lỗi `ZeroDivisionError`.

## `any()`: có ít nhất một phần tử đúng không
code: `any`
muc: 3.2

`any(dãy)` trả về `True` nếu có ít nhất một phần tử được coi là đúng.

**Quy tắc:**
- Xét từ trái sang. Gặp phần tử truthy đầu tiên thì dừng ngay, trả `True`. Hết dãy mà không gặp thì `False`.
- Bị coi là sai: `False`, `0`, `0.0`, `""`, `None`, `[]`, `()`, `{}`. Còn lại là đúng, kể cả `-999` và `[0]`.
- `any([])` là `False`: không có phần tử nào đúng.
- Luôn trả về `True`/`False`, không trả về phần tử.

```python
raw = [12.5, -999, None, "NA"]
neg = (isinstance(v, (int, float)) and v < 0 for v in raw)
print(any(neg))
print(any([0, "", None]), any([0, 1]), any([]))
print(any([[0]]))
```

**Kết quả khi chạy:**
```text
True
False True False
True
```

**⚠ Dễ sai:**
- So thẳng `v < 0` mà gặp phần tử `None` hay chuỗi: lỗi `TypeError`. Kiểm tra `isinstance` trước và đặt nó trước `and`.
- `arr.any()` có dấu chấm là method của NumPy, khác hàm `any()`.

## `all()`: mọi phần tử đều đúng không
code: `all`
muc: 3.2

`all(dãy)` trả về `True` nếu mọi phần tử đều được coi là đúng.

**Quy tắc:**
- Xét từ trái sang. Gặp phần tử falsy đầu tiên thì dừng ngay, trả `False`. Hết dãy thì `True`.
- `all([])` là `True`: không có phần tử nào sai. Đây là bẫy hay ra.
- Cách nhớ: `all` đi tìm một phần tử sai; tìm không thấy thì `True`.
- Luôn trả về `True`/`False`.

```python
raw = [12.5, -999, None, 25.4]
print(all(isinstance(v, (int, float)) for v in raw))
print(all([1, "x", [0]]), all([1, 0]), all([]))
scores = [7, 8, 9]
print(all(s >= 5 for s in scores))
```

**Kết quả khi chạy:**
```text
False
True False True
True
```

`[0]` là list có một phần tử, không rỗng, nên coi là đúng.

**⚠ Dễ sai:**
- Ghi `all([])` là `False`. Đúng là `True`.

## `enumerate()`: đánh số thứ tự khi duyệt
code: `enumerate`, `start=`
muc: 3.2

`enumerate(dãy)` đưa ra từng cặp `(số_đếm, phần_tử)`, để vừa duyệt vừa biết mình đang ở lượt thứ mấy.

**Quy tắc:**
- Số đếm bắt đầu từ `start` (mặc định `0`) và tăng 1 mỗi lượt.
- `start=` chỉ đổi con số đếm, không bỏ qua phần tử nào.
- Trả về iterator: bọc `list(...)` để xem, chỉ duyệt được một lần.
- Thường unpack ngay: `for i, x in enumerate(L)`: `i` là số đếm, `x` là phần tử.
- `start=` cũng là tên tham số thứ hai của `sum`: giá trị bắt đầu cộng.

```python
L = ["a", "b", "c"]
print(list(enumerate(L)))
for i, x in enumerate(L, start=1):
    print(i, x)
print(list(enumerate("hi", 10)))
```

**Kết quả khi chạy:**
```text
[(0, 'a'), (1, 'b'), (2, 'c')]
1 a
2 b
3 c
[(10, 'h'), (11, 'i')]
```

**⚠ Dễ sai:**
- Tưởng `start=1` bỏ qua phần tử đầu. Nó chỉ đánh số từ 1.
- Đảo thứ tự `for x, i in enumerate(L)`: lúc đó `x` là số đếm, `i` là phần tử.

## `zip()`: ghép các phần tử cùng vị trí
code: `zip`
muc: 3.2

`zip(A, B)` ghép phần tử cùng vị trí thành tuple: `(A[0], B[0])`, `(A[1], B[1])`...

**Quy tắc:**
- Dừng ở dãy ngắn nhất. Phần thừa của dãy dài bị bỏ, không báo lỗi.
- Trả về iterator: bọc `list(...)` để xem, chỉ duyệt được một lần.
- `dict(zip(keys, values))` tạo dict nhanh. Key trùng thì value sau ghi đè.
- `zip(*cac_cap)` tách ngược một list các cặp thành từng dãy.

```python
ids = ["A01", "A02", "A03"]
pm = [32.5, 18.2, 41.8]
print(list(zip(ids, pm)))
print(dict(zip(ids, pm)))
print(list(zip([1, 2, 3], "ab")))
names, nums = zip(*[("a", 1), ("b", 2)])
print(names, nums)
```

**Kết quả khi chạy:**
```text
[('A01', 32.5), ('A02', 18.2), ('A03', 41.8)]
{'A01': 32.5, 'A02': 18.2, 'A03': 41.8}
[(1, 'a'), (2, 'b')]
('a', 'b') (1, 2)
```

**⚠ Dễ sai:**
- `print(zip(...))` chỉ in `<zip object at ...>`. Phải bọc `list(...)`.
- Quên rằng phần thừa bị cắt. Muốn giữ đủ thì dùng `zip_longest`.

## `zip_longest()`: ghép tới dãy dài nhất, chỗ thiếu thì điền
code: `zip_longest`, `itertools.zip_longest`, `itertools`, `fillvalue=`
muc: 3.2

`zip_longest` giống `zip` nhưng đi tới hết dãy dài nhất. Dãy nào hết trước thì chỗ của nó được điền `fillvalue`.

**Quy tắc:**
- Nằm trong module `itertools`, phải import: `from itertools import zip_longest`.
- Không ghi `fillvalue=` thì chỗ thiếu là `None`.
- `fillvalue=` phải viết kèm tên. Viết không tên thì nó bị hiểu là thêm một dãy nữa.
- Trả về iterator: bọc `list(...)` để xem.

```python
from itertools import zip_longest
print(list(zip_longest([1, 2, 3], "ab")))
print(list(zip_longest([1, 2, 3], "ab", fillvalue="NA")))
import itertools
print(list(itertools.zip_longest([1], [7, 8], fillvalue=0)))
print(len(list(zip_longest([1, 2], "ab", "MISSING"))))
```

**Kết quả khi chạy:**
```text
[(1, 'a'), (2, 'b'), (3, None)]
[(1, 'a'), (2, 'b'), (3, 'NA')]
[(1, 7), (0, 8)]
7
```

Dòng cuối: `"MISSING"` không kèm tên nên thành dãy thứ ba có 7 ký tự, ghép ra 7 tuple.

**⚠ Dễ sai:**
- Quên import: lỗi `NameError: name 'zip_longest' is not defined`.

## `reversed()`: duyệt ngược, không sửa dãy gốc
code: `reversed`
muc: 3.2

`reversed(dãy)` đưa ra các phần tử từ cuối về đầu. Dãy gốc giữ nguyên.

**Quy tắc:**
- Trả về iterator: bọc `list(...)` để xem, chỉ duyệt được một lần.
- Chỉ nhận dãy có thứ tự và biết độ dài: list, tuple, chuỗi, `range`, dict. Set hay generator thì lỗi `TypeError`.
- Khác `L.reverse()`: method đó sửa luôn `L` và trả về `None`.
- Khác `L[::-1]`: lát cắt đó tạo ngay một list mới.

```python
L = [1, 2, 3]
r = reversed(L)
print(list(r), list(r), L)
print("".join(reversed("abc")))
try:
    reversed({1, 2})
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
[3, 2, 1] [] [1, 2, 3]
cba
TypeError: 'set' object is not reversible
```

**⚠ Dễ sai:**
- `print(reversed(L))` chỉ in `<list_reverseiterator object at ...>`. Phải bọc `list(...)`.
- Dùng `r` lần hai: đã cạn, ra `[]`.

## Higher-order function: hàm nhận hoặc trả về hàm
text: higher-order function; higher-order functions; hàm bậc cao; HOF
muc: 2

Higher-order function (hàm bậc cao) là hàm nhận một hàm khác làm đối số, hoặc trả về một hàm.

**Quy tắc:**
- Có sẵn: `map`, `filter`, và `sorted`/`max`/`min` khi dùng `key=`.
- Tự viết: hàm nhận callback, hàm tạo closure, decorator.
- Truyền hay trả về hàm thì viết tên không ngoặc. Có ngoặc là gọi ngay và đưa đi kết quả.

```python
def apply_twice(f, x):
    return f(f(x))

def make_adder(n):
    return lambda x: x + n

print(apply_twice(lambda x: x * 3, 2))
add5 = make_adder(5)
print(add5(1), apply_twice(add5, 0))
```

**Kết quả khi chạy:**
```text
18
6 10
```

`apply_twice(lambda x: x * 3, 2)`: lần 1 ra `6`, lần 2 lấy `6` làm đầu vào ra `18`.

**⚠ Dễ sai:**
- Truyền `f()` có ngoặc thay vì `f`: hàm chạy ngay, thứ được truyền vào là kết quả của nó chứ không phải hàm.

## Tên hàm có ngoặc và không ngoặc: hàm cũng là object
text: hàm là object; truyền hàm
muc: 2

Viết `len` (không ngoặc) là nói tới chính cái hàm, như cầm món đồ trên tay. Viết `len("abc")` (có ngoặc) là ra lệnh cho hàm chạy ngay và lấy kết quả.

**Quy tắc:**
- Hàm là object: gán vào biến, bỏ vào list, truyền vào hàm khác, trả về từ hàm được.
- Gán `f = len` không chạy gì. `f` và `len` là cùng một hàm.
- Đặt `()` sau thứ không phải hàm (số, `None`, list) thì lỗi `TypeError: ... is not callable`.

```python
f = len
print(f("abc"), f is len)
funcs = [abs, str]
print([g(-5) for g in funcs])
def double(x):
    return x * 2
print(type(double).__name__, double(4))
x = 5
try:
    x()
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
3 True
[5, '-5']
function 8
TypeError: 'int' object is not callable
```

**⚠ Dễ sai:**
- `print(double)` không ra `8`. Nó in `<function double at 0x...>` vì bạn chưa gọi hàm.

## Callback: hàm truyền vào để hàm khác gọi lại
code: `callback`
text: callback; hàm gọi lại
muc: 2.2

Callback là hàm được truyền vào một hàm khác, để hàm kia gọi lại nó ở bên trong.

**Quy tắc:**
- Một hàm thành callback do cách dùng: được truyền vào (không ngoặc), rồi được gọi bên trong hàm kia.
- Hàm nhận lo phần khung (duyệt list, lặp n lần). Callback quyết định làm gì với từng phần tử.
- Đối số ghép theo vị trí: `process_data([0, 100], c2f)` cho `values = [0, 100]`, `callback = c2f`. Tên `callback` là tên tự đặt.

```python
def process_data(values, callback):
    return [callback(v) for v in values]

def c2f(c):
    return c * 9 / 5 + 32

print(process_data([0, 100], c2f))
print(process_data([1, 2], lambda x: x * 10))
try:
    process_data([0, 100], c2f())
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
[32.0, 212.0]
[10, 20]
TypeError: c2f() missing 1 required positional argument: 'c'
```

**⚠ Dễ sai:**
- Viết `c2f()` có ngoặc: hàm chạy ngay lúc chuẩn bị đối số (và thiếu `c`), chưa kịp vào `process_data`.
- Đảo thứ tự `process_data(c2f, [0, 100])`: `for` duyệt một hàm, lỗi `'function' object is not iterable`.

## `predicate`: hàm trả về True/False để lọc
code: `predicate`
text: predicate
muc: 2.2

Predicate là tên gọi một hàm nhận một phần tử và trả về `True` hoặc `False`, dùng để quyết định giữ hay bỏ.

**Quy tắc:**
- Dùng trong `filter(pred, L)`, `any(pred(x) for x in L)`, hay hàm lọc tự viết.
- Tên tham số `predicate` là tên tự đặt.
- Python chỉ xét giá trị trả về là truthy hay falsy, nên trả về `1`/`0` cũng chạy.

```python
def custom_filter(values, predicate):
    result = []
    for v in values:
        if predicate(v):
            result.append(v)
    return result

is_even = lambda x: x % 2 == 0
print(custom_filter([1, 2, 3, 4], is_even))
print(list(filter(is_even, [1, 2, 3, 4])))
print(custom_filter([0, 1, 2], lambda x: x))
```

**Kết quả khi chạy:**
```text
[2, 4]
[2, 4]
[1, 2]
```

**⚠ Dễ sai:**
- Predicate trả về chính phần tử (`lambda x: x`): phần tử `0` bị coi là sai nên bị bỏ, dù bạn muốn giữ.

## Closure: hàm bên trong nhớ biến của hàm bao ngoài
code: `__closure__`, `.__closure__`, `.cell_contents`
text: closure; hàm lồng nhau; hàm bao ngoài
muc: 2.3

Closure là hàm bên trong vẫn nhớ biến của hàm bao ngoài, kể cả khi hàm ngoài đã chạy xong.

**Quy tắc:**
- Đủ 3 điều kiện: hàm lồng nhau; hàm trong dùng biến của hàm ngoài; hàm ngoài `return` hàm trong (không ngoặc).
- Mỗi lần gọi hàm ngoài tạo một bộ biến mới. Hàm trong giữ lại bộ đó, cất trong `__closure__`.
- Nhớ biến chứ không chụp giá trị: biến ngoài đổi trước lúc gọi thì hàm trong thấy giá trị mới.
- Chỉ đọc biến ngoài thì không cần `nonlocal`. Gán lại nó thì cần.

```python
def make_multiplier(n):
    def multiplier(x):
        return x * n
    return multiplier

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(5), triple(5), make_multiplier(2)(5))
print(double.__closure__[0].cell_contents)
```

**Kết quả khi chạy:**
```text
10 15 10
2
```

`make_multiplier(2)` cho `n = 2` (hàm ngoài). `double(5)` cho `x = 5` (hàm trong).

**⚠ Dễ sai:**
- Viết `return multiplier()` có ngoặc: gọi hàm trong ngay, lỗi thiếu `x`.
- Viết `make_multiplier(2, 5)`: hàm ngoài chỉ có một tham số, lỗi `TypeError`. Đúng là `make_multiplier(2)(5)`.

## `nonlocal`: cho hàm trong gán lại biến của hàm bao ngoài
code: `nonlocal`
muc: 2.3

`nonlocal count` báo cho Python: tên `count` trong hàm này là biến `count` của hàm bao ngoài.

**Quy tắc:**
- Python quyết định biến local lúc đọc `def`: thân hàm có phép gán (`=`, `+=`) cho tên nào thì tên đó là local trong cả hàm.
- `count += 1` phải đọc `count` cũ trước. Thiếu `nonlocal` thì `count` local chưa có giá trị, lỗi `UnboundLocalError`.
- Chỉ dùng trong hàm lồng, và hàm bao ngoài phải có biến đó.
- Chỉ đọc biến, hay sửa bên trong list (`items.append(x)`), thì không cần `nonlocal`.

```python
def create_counter():
    count = 0
    def counter(step=1):
        nonlocal count
        count += step
        return count
    return counter

c = create_counter()
print(c(), c(3), c())
c2 = create_counter()
print(c2(), c())
```

**Kết quả khi chạy:**
```text
1 4 5
1 6
```

Dòng `count = 0` chỉ chạy lúc gọi `create_counter()`. `c2` có `count` riêng, không đụng `count` của `c`.

**⚠ Dễ sai:**
- Bỏ `nonlocal`: lỗi `UnboundLocalError: cannot access local variable 'count' where it is not associated with a value`.
- Nhầm với `global`: `global` chỉ tới biến cấp file, không phải biến của hàm bao ngoài (mục 4.5).

## `lambda i=i`: giữ riêng giá trị của từng lượt lặp
code: `i=i`
text: late binding
muc: 2.3

Hàm tạo trong vòng lặp nhớ biến lặp, không nhớ giá trị lúc tạo. Viết `i=i` để chốt giá trị của từng lượt.

**Quy tắc:**
- `lambda: i` đọc `i` lúc được gọi. Gọi sau khi vòng lặp xong thì `i` đã là giá trị cuối.
- Giá trị mặc định của tham số được tính ngay lúc tạo hàm, nên `lambda i=i: i` giữ được `0`, `1`, `2`.
- Vế trái `i` là tham số của lambda, vế phải `i` là biến lặp. Trùng tên chỉ là tình cờ: `lambda k=i: k` cũng được.

```python
fs = [lambda: i for i in range(3)]
print([f() for f in fs])
fs = [lambda i=i: i for i in range(3)]
print([f() for f in fs])
fs = [lambda k=i: k * 10 for i in range(3)]
print([f() for f in fs])
```

**Kết quả khi chạy:**
```text
[2, 2, 2]
[0, 1, 2]
[0, 10, 20]
```

**⚠ Dễ sai:**
- Đoán dòng đầu ra `[0, 1, 2]`. Cả ba lambda cùng đọc một biến `i`, lúc gọi nó là `2`.

## `@`: trên `def` là decorator, giữa hai mảng là nhân ma trận
code: `@`
muc: 2.4

Dấu `@` có hai nghĩa hoàn toàn khác nhau tuỳ chỗ đứng.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| dòng `@ten` ngay trên `def f` | áp decorator: Python chạy `f = ten(f)` |
| `@wraps(func)` trên `def wrapper` | gọi `wraps(func)` rồi áp kết quả lên `wrapper` |
| `@property`, `@staticmethod` trong class | decorator có sẵn cho method (mục 5) |
| `A @ B` giữa hai mảng NumPy | nhân ma trận (mục 6.3) |

**Quy tắc (nghĩa decorator):**
- `@ten` chạy đúng một lần, ngay lúc Python đọc `def`, chưa cần ai gọi hàm.
- Từ đó tên `f` trỏ tới thứ `ten` trả về, thường là `wrapper`.

```python
def shout(func):
    def wrapper(x):
        return func(x).upper()
    return wrapper

@shout
def hi(name):
    return "hi " + name

print(hi("an"), hi.__name__)
import numpy as np
A = np.array([[1, 2], [3, 4]])
print(A @ A)
```

**Kết quả khi chạy:**
```text
HI AN wrapper
[[ 7 10]
 [15 22]]
```

**⚠ Dễ sai:**
- Viết `@shout()` có ngoặc: gọi `shout` không đối số, lỗi `TypeError: shout() missing 1 required positional argument: 'func'`.

## Decorator: thêm việc trước và sau một hàm mà không sửa hàm đó
text: decorator; trang trí; hàm trang trí
muc: 2.4

Decorator là hàm nhận một hàm `func` và trả về một hàm `wrapper` bọc quanh nó. Dùng để thêm ghi log, đo giờ, kiểm tra đầu vào cho nhiều hàm.

**Quy tắc:**
- `@deco` trên `def f` giống hệt viết `f = deco(f)` ngay sau `def`.
- Thân `deco` (ngoài `wrapper`) chạy một lần, lúc `def`. Thân `wrapper` chạy mỗi lần gọi `f`.
- Khung cần thuộc: `def deco(func)`, trong đó `def wrapper(*args, **kwargs)`, `result = func(*args, **kwargs)`, `return result`, rồi `return wrapper`.

```python
def noisy(func):
    print("trang trí", func.__name__)
    def wrapper(*args, **kwargs):
        print("gọi", func.__name__)
        return func(*args, **kwargs)
    return wrapper

@noisy
def sub(a, b):
    return a - b

print("xong def")
print(sub(5, 1), sub(9, 4))
```

**Kết quả khi chạy:**
```text
trang trí sub
xong def
gọi sub
gọi sub
4 5
```

**⚠ Dễ sai:**
- Quên `return result` trong `wrapper`: hàm đã trang trí luôn trả về `None`.
- Quên `return wrapper`: tên hàm thành `None`, gọi thì lỗi `TypeError: 'NoneType' object is not callable`.

## `wrapper`: hàm bọc bên trong decorator
code: `wrapper`
text: wrapper; hàm bọc
muc: 2.4

`wrapper` là tên quy ước (tự đặt) cho hàm trong của decorator. Sau khi trang trí, tên hàm gốc trỏ tới `wrapper`.

**Quy tắc:**
- Nhận `*args, **kwargs` để nhận được mọi kiểu đối số: không tên vào tuple `args`, có tên vào dict `kwargs`.
- Gọi hàm gốc bằng `func(*args, **kwargs)`: dấu sao mở lại đúng như lời gọi ban đầu.
- `wrapper` là closure: nó nhớ `func`, tức hàm gốc.
- Phải `return` kết quả của `func`.

```python
def log_call(func):
    def wrapper(*args, **kwargs):
        print("args:", args, "kwargs:", kwargs)
        result = func(*args, **kwargs)
        return result
    return wrapper

@log_call
def add(a, b=0):
    return a + b

print(add(2, b=3))
print(add(4))
```

**Kết quả khi chạy:**
```text
args: (2,) kwargs: {'b': 3}
5
args: (4,) kwargs: {}
4
```

**⚠ Dễ sai:**
- Gọi `func(args, kwargs)` không có dấu sao: hàm gốc nhận một tuple và một dict làm hai đối số, ở đây lỗi `TypeError`.
- Gọi `func()` rỗng: hàm gốc thiếu đối số.

## `func`: tên quy ước cho hàm được truyền vào
code: `func`
muc: 2.4

`func` là tên tham số tự đặt, dùng để giữ một hàm được truyền vào. Đổi thành `f` hay `fn` vẫn chạy y hệt.

**Quy tắc:**
- `func` (không ngoặc) là chính hàm đó. `func(...)` là gọi nó.
- Trong decorator, `func` là hàm gốc chưa bọc. `wrapper` nhớ nó qua closure.
- `func.__name__` cho tên hàm gốc.

```python
def apply_n_times(func, value, n):
    for _ in range(n):
        value = func(value)
    return value

print(apply_n_times(lambda x: x + 2, 1, 4))
print(apply_n_times(lambda x: x * 2, 1, 3))
print(apply_n_times(str, 5, 0))
```

**Kết quả khi chạy:**
```text
9
8
5
```

Mỗi lượt lấy kết quả lượt trước làm đầu vào: `1 → 3 → 5 → 7 → 9`. Với `n = 0` vòng lặp không chạy, trả về nguyên `5`.

**⚠ Dễ sai:**
- Trong `wrapper` viết `return func` (thiếu ngoặc và đối số): trả về chính hàm gốc thay vì kết quả.

## `@wraps(func)`: giữ tên và docstring của hàm gốc
code: `wraps`, `@wraps`, `functools`, `functools.wraps`
muc: 2.4

`@wraps(func)` đặt ngay trên `def wrapper` để `wrapper` mang tên và docstring của hàm gốc.

**Quy tắc:**
- Phải import: `from functools import wraps`.
- Nó chép `__name__`, `__doc__` của `func` sang `wrapper`.
- Có ngoặc `(func)` vì `wraps(func)` được gọi trước, trả về một decorator; decorator đó mới áp lên `wrapper`.
- Thiếu nó thì `f.__name__` sau khi trang trí là `"wrapper"`.

```python
from functools import wraps
def kept(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper
def plain(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper
def g():
    """Hàm g."""
print(kept(g).__name__, kept(g).__doc__)
print(plain(g).__name__, plain(g).__doc__)
```

**Kết quả khi chạy:**
```text
g Hàm g.
wrapper None
```

`kept(g)` là việc `@kept` làm. Không có `@wraps` (`plain`) thì mất cả tên lẫn docstring.

**⚠ Dễ sai:**
- Viết `@wraps` thiếu `(func)`: `wrapper` bị biến thành một object khác, gọi hàm đã trang trí sẽ lỗi `TypeError`.
- Chỉ `from functools import wraps` mà viết `@functools.wraps(func)`: lỗi `NameError`.

## `__name__`: tên thật của hàm, hoặc tên module
code: `__name__`, `.__name__`, `__main__`
muc: 2.4

`__name__` là thuộc tính có sẵn chứa tên. Nghĩa cụ thể tuỳ chỗ đứng.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `func.__name__` | chuỗi tên viết sau `def` của hàm đó |
| `type(x).__name__` | tên kiểu: `'int'`, `'list'` |
| `if __name__ == "__main__":` | đúng khi file đang được chạy trực tiếp |
| `<__main__.P object at ...>` | object của lớp `P` viết trong file đang chạy |

**Quy tắc:**
- `__name__` lấy từ dòng `def`, không đổi theo tên biến đang trỏ tới hàm.
- Decorator không có `@wraps`: `__name__` thành `"wrapper"`.

```python
def add(a, b):
    return a + b
plus = add
print(plus.__name__, (lambda: 0).__name__)
print(type(3).__name__, type([]).__name__)
print(__name__)
```

**Kết quả khi chạy:**
```text
add <lambda>
int list
__main__
```

**⚠ Dễ sai:**
- Tưởng `plus.__name__` là `"plus"`. Hàm được tạo bằng `def add`, nên là `"add"`.

## `__doc__`: docstring, dòng mô tả của hàm
code: `__doc__`, `.__doc__`
text: docstring
muc: 2.4

Docstring là chuỗi (thường viết `"""..."""`) đặt ở dòng đầu tiên của thân hàm. Python cất nó vào `f.__doc__`, và `help(f)` hiển thị nó.

**Quy tắc:**
- Phải là lệnh đầu tiên trong thân hàm. Đặt sau lệnh khác thì chỉ là chuỗi thường, `__doc__` là `None`.
- Comment `#` không phải docstring.
- Bài tập hay yêu cầu docstring có các mục `Parameters`, `Returns`, `Raises`.
- Decorator thiếu `@wraps` làm mất docstring của hàm gốc.

```python
def square(x):
    """Trả về bình phương của x."""
    return x * x
def cube(x):
    y = x ** 3
    """Không phải docstring."""
    return y
def neg(x):
    # chỉ là comment
    return -x
print(square.__doc__)
print(cube.__doc__, neg.__doc__)
```

**Kết quả khi chạy:**
```text
Trả về bình phương của x.
None None
```

**⚠ Dễ sai:**
- Đặt docstring sau dòng gán đầu tiên rồi tưởng `__doc__` có nội dung.

## Nhiều decorator chồng nhau: áp từ dưới lên, chạy từ ngoài vào
text: chồng decorator; nhiều decorator
muc: 2.4

Viết `@A` rồi `@B` trên `def hello` nghĩa là `hello = A(B(hello))`.

**Quy tắc:**
- Lúc `def`: `@B` (gần `def` nhất) bọc hàm gốc trước, rồi `@A` bọc ra ngoài.
- Lúc gọi: lớp ngoài chạy trước. Phần "trước" của A, rồi phần "trước" của B, rồi hàm gốc.
- Phần "sau" thì ngược lại: B xong trước, A xong sau cùng.
- Tên `hello` cuối cùng là `wrapperA`.

```python
def A(func):
    def wrapperA():
        print("A trước")
        func()
        print("A sau")
    return wrapperA
def B(func):
    def wrapperB():
        print("B trước")
        func()
        print("B sau")
    return wrapperB
@A
@B
def hello():
    print("hello")
hello()
print(hello.__name__)
```

**Kết quả khi chạy:**
```text
A trước
B trước
hello
B sau
A sau
wrapperA
```

**⚠ Dễ sai:**
- Tưởng `@B` chạy trước vì nó bọc trước. Bọc trước nghĩa là nằm trong, nên lúc gọi nó chạy sau A.

## `time.perf_counter()`: đo thời gian chạy
code: `time.perf_counter`, `perf_counter`
muc: 2.4

`time.perf_counter()` trả về một số giây (kiểu `float`) tính từ một mốc bất kỳ. Lấy hiệu hai lần đo thì ra thời gian chạy.

**Quy tắc:**
- Cần `import time`.
- Một lần đo riêng lẻ không có nghĩa. Chỉ hiệu `end - start` mới có nghĩa.
- Hay dùng trong decorator `timer`: đo trước khi gọi `func`, đo sau, in hiệu.
- Mỗi lần chạy ra số khác, nên đề không hỏi con số cụ thể.

```python
import time
start = time.perf_counter()
total = sum(range(100000))
end = time.perf_counter()
print(type(start).__name__, end - start >= 0, total)
```

**Kết quả khi chạy:**
```text
float True 4999950000
```

`f"{end - start:.6f}"` in hiệu với 6 chữ số thập phân.

**⚠ Dễ sai:**
- Tưởng `time.perf_counter()` là giờ hiện tại trong ngày. Nó chỉ dùng để lấy hiệu.

## Iterable: thứ duyệt được bằng `for`
code: `Iterable`, `iterable`, `collections.abc`
text: iterable; duyệt được
muc: 3.1

Iterable (duyệt được) là thứ đặt được sau chữ `in` của vòng `for`: list, tuple, chuỗi, set, dict, `range`, iterator, generator.

**Quy tắc:**
- Bản thân iterable không nhớ đang duyệt tới đâu, như một cuốn sách. Mỗi lần `iter(x)` cho một bộ duyệt mới từ đầu.
- Số (`int`, `float`) và `None` không phải iterable.
- Kiểm tra bằng `from collections.abc import Iterable` rồi `isinstance(x, Iterable)`.

```python
from collections.abc import Iterable
for obj in ([1, 2], "ab", {"k": 1}, range(2), 100):
    print(type(obj).__name__, isinstance(obj, Iterable))
try:
    for x in 100:
        pass
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
list True
str True
dict True
range True
int False
TypeError: 'int' object is not iterable
```

**⚠ Dễ sai:**
- Nhầm iterable với iterator: list là iterable nhưng không phải iterator, nên `next([1, 2])` lỗi `TypeError`.

## Iterator: bộ duyệt nhớ vị trí, chỉ dùng một lần
code: `iterator`
text: iterator; bộ duyệt
muc: 3.1

Iterator là object mỗi lần bị gọi `next(...)` thì đưa ra đúng một phần tử và tự nhớ lần sau đưa phần tử nào. Hình dung nó là cái kẹp đánh dấu trang.

**Quy tắc:**
- Có `__iter__` (trả về chính nó) và `__next__` (đưa phần tử tiếp theo).
- Chỉ đi tới. Hết là cạn. Muốn duyệt lại phải tạo iterator mới từ dãy gốc.
- `map`, `filter`, `zip`, `enumerate`, `reversed`, generator đều là iterator.
- Không dùng `len()` được, vì nó không biết trước còn bao nhiêu phần tử.

```python
values = [10, 20, 30]
it = iter(values)
print(next(it))
for v in it:
    print(v)
print(list(it), list(iter(values)))
print(iter(it) is it, iter(values) is iter(values))
```

**Kết quả khi chạy:**
```text
10
20
30
[] [10, 20, 30]
True False
```

Vòng `for` chạy tiếp từ `20` vì kẹp đã dịch qua `10`.

**⚠ Dễ sai:**
- Tưởng `for` trên một iterator đã dùng dở sẽ chạy lại từ đầu.

## `iter()`: lấy bộ duyệt từ một iterable
code: `iter`
muc: 3.1

`iter(x)` gọi `x.__iter__()` và trả về một iterator để duyệt `x`.

**Quy tắc:**
- Với list, chuỗi, dict...: mỗi lần gọi cho một iterator mới, đặt ở đầu.
- Với một iterator: trả về chính nó, vị trí giữ nguyên.
- Vòng `for` tự gọi `iter()` một lần trước khi lặp, rồi gọi `next()` liên tục.
- `x` không duyệt được thì lỗi `TypeError`.

```python
L = [1, 2, 3]
a = iter(L)
b = iter(L)
print(next(a), next(a), next(b))
print(iter(a) is a, type(a).__name__)
try:
    iter(5)
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
1 2 1
True list_iterator
TypeError: 'int' object is not iterable
```

`a` và `b` là hai kẹp riêng: `a` đã đi hai bước, `b` vẫn ở đầu.

**⚠ Dễ sai:**
- Gọi `next(L)` thẳng trên list: phải `it = iter(L)` trước rồi mới `next(it)`.

## `next()`: lấy phần tử tiếp theo của iterator
code: `next`
muc: 3.1

`next(it)` gọi `it.__next__()`: đưa ra phần tử kẹp đang chỉ, rồi dịch kẹp lên một bước.

**Quy tắc:**
- Hết phần tử: lỗi `StopIteration`. Viết `next(it, giá_trị)` thì nhận `giá_trị` thay cho lỗi.
- Chỉ dùng với iterator. List phải qua `iter(...)` trước.
- Với generator: chạy tiếp thân hàm tới `yield` kế tiếp.
- Mỗi lần gọi ra giá trị khác: `print(next(g), next(g))` tính đối số từ trái sang.

```python
it = iter([7, 8])
print(next(it), next(it))
print(next(it, "hết"))
try:
    next([7, 8])
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
7 8
hết
TypeError: 'list' object is not an iterator
```

**⚠ Dễ sai:**
- Gọi `next(it)` khi đã cạn mà không có giá trị dự phòng: chương trình dừng với `StopIteration`.

## `StopIteration`: tín hiệu "hết phần tử"
code: `StopIteration`
muc: 3.1

`StopIteration` là lỗi có sẵn. Iterator báo lỗi này khi bị gọi `next` mà đã hết phần tử.

**Quy tắc:**
- `for`, `list()`, `sum()` tự bắt `StopIteration` và dừng êm. Chỉ khi gọi `next()` bằng tay mới thấy lỗi.
- Iterator tự viết: `__next__` phải `raise StopIteration` khi hết. Thiếu thì vòng `for` không bao giờ dừng.
- Generator: hàm chạy hết thì Python tự báo `StopIteration`.

```python
it = iter([1])
print(next(it))
try:
    next(it)
except StopIteration:
    print("StopIteration")
def g():
    yield 1
gen = g()
print(list(gen), next(gen, "cạn"))
```

**Kết quả khi chạy:**
```text
1
StopIteration
[1] cạn
```

**⚠ Dễ sai:**
- Trong `__next__` viết `return None` thay cho `raise StopIteration`: `for` nhận `None` mãi, không dừng.

## Iterator cạn: vì sao lần duyệt thứ hai ra rỗng
text: cạn; dùng một lần
muc: 3.1

Iterator đã duyệt hết thì gọi là cạn. Duyệt nó lần nữa không còn gì.

**Quy tắc:**
- Iterator chỉ nhớ một vị trí và chỉ đi tới. Duyệt hết là đứng ở cuối.
- Lần duyệt sau (`list`, `sum`, `for`, `in`) bắt đầu từ cuối nên ra `[]`, `0`, `False`.
- Phép `in` cũng tiêu thụ phần tử của iterator.
- Muốn dùng nhiều lần: lưu `kq = list(it)` một lần rồi dùng `kq`. List, tuple, chuỗi không bao giờ cạn.

```python
m = map(lambda x: x * 2, [1, 2, 3])
print(list(m), list(m))
gen = (x * x for x in range(4))
print(sum(gen), sum(gen))
z = zip("ab", [1, 2])
print(("a", 1) in z, ("a", 1) in z)
```

**Kết quả khi chạy:**
```text
[2, 4, 6] []
14 0
True False
```

**⚠ Dễ sai:**
- In thử `print(list(m))` để kiểm tra, rồi dùng `m` ở dòng sau: `m` đã cạn.

## Generator: iterator viết bằng hàm có `yield`
code: `generator`, `types.GeneratorType`
text: generator; hàm generator
muc: 3.4

Hàm có chữ `yield` ở bất kỳ đâu là hàm generator. Gọi nó không chạy thân hàm, mà tạo ra một object generator.

**Quy tắc:**
- Gọi `count_up(2)` chưa chạy dòng nào. Phải có `next`, `for` hay `list` thì thân hàm mới chạy.
- Mỗi `next`: chạy tới `yield` kế tiếp, đưa giá trị ra, tạm dừng và giữ nguyên các biến.
- Hàm chạy hết thì generator cạn. Chỉ duyệt được một lần.
- Không cần viết `__iter__`, `__next__`, `raise StopIteration`: Python tự lo.

```python
def count_up(n):
    print("bắt đầu")
    i = 1
    while i <= n:
        yield i
        i += 1
g = count_up(2)
print("đã tạo g", type(g).__name__)
print(next(g), next(g), next(g, "cạn"))
import types
print(isinstance(g, types.GeneratorType))
```

**Kết quả khi chạy:**
```text
đã tạo g generator
bắt đầu
1 2 cạn
True
```

`bắt đầu` in sau `đã tạo g`: thân hàm chỉ chạy khi `next(g)` đầu tiên được gọi.

**⚠ Dễ sai:**
- Tưởng mỗi `next` chạy lại từ đầu hàm. Nó chạy tiếp ngay sau dòng `yield` lần trước.

## `yield`: đưa ra một giá trị rồi tạm dừng hàm
code: `yield`
muc: 3.4

`yield x` đưa giá trị `x` ra ngoài rồi tạm dừng hàm. Lần `next` sau, hàm chạy tiếp ngay sau dòng đó.

**Quy tắc:**
- `return` kết thúc hàm hẳn. `yield` chỉ tạm dừng, biến cục bộ được giữ nguyên.
- Một hàm có thể `yield` nhiều lần, ở nhiều chỗ.
- `return` trong generator làm generator cạn. Giá trị sau `return` không xuất hiện trong `list(...)`.

```python
def abc():
    yield "a"
    yield "b"
    return "c"
print(list(abc()))
def evens(L):
    for x in L:
        if x % 2 == 0:
            yield x
print(list(evens([1, 2, 3, 4])))
def first_only(L):
    for x in L:
        return x
print(first_only([1, 2, 3]))
```

**Kết quả khi chạy:**
```text
['a', 'b']
[2, 4]
1
```

**⚠ Dễ sai:**
- Viết `return` trong vòng `for` khi muốn đưa ra nhiều giá trị: hàm dừng ngay ở phần tử đầu.

## `yield from`: đưa ra lần lượt mọi phần tử của một dãy
code: `yield from`
muc: 3.4

`yield from dãy` là cách viết ngắn của `for x in dãy: yield x`.

**Quy tắc:**
- Đưa ra từng phần tử của dãy, theo thứ tự, mỗi lần `next` một phần tử.
- Dãy có thể là list, chuỗi, `range`, hay một generator khác.
- Viết `yield dãy` (không có `from`) thì đưa ra nguyên cả dãy như một giá trị.

```python
def hours(a, b, step):
    yield from range(a, b + 1, step)
def two(A, B):
    yield from A
    yield from B
def wrong(a, b):
    yield range(a, b)
print(list(hours(0, 9, 3)))
print(list(two([1, 2], "xy")))
print(list(wrong(0, 3)))
```

**Kết quả khi chạy:**
```text
[0, 3, 6, 9]
[1, 2, 'x', 'y']
[range(0, 3)]
```

**⚠ Dễ sai:**
- Quên `from`: list kết quả chỉ có một phần tử là object `range`.

## Generator expression: như list comprehension nhưng dùng ngoặc tròn
text: generator expression; biểu thức generator
muc: 3.4

`(x * x for x in L)` tạo một generator, không tạo list. Viết `[x * x for x in L]` mới ra list.

**Quy tắc:**
- Lười: chỉ tính khi được hỏi, và chỉ duyệt được một lần.
- Là đối số duy nhất của hàm thì bỏ được một cặp ngoặc: `sum(x * x for x in L)`.
- Không có "tuple comprehension". Muốn tuple thì viết `tuple(x for x in L)`.

```python
gen = (x * x for x in range(5))
print(type(gen).__name__, sum(gen), sum(gen))
sq = [x * x for x in range(5)]
print(sum(sq), sum(sq))
print(max(len(w) for w in ["a", "abc"]))
print(tuple(x for x in "ab"))
```

**Kết quả khi chạy:**
```text
generator 30 0
30 30
3
('a', 'b')
```

**⚠ Dễ sai:**
- Tưởng `(x for x in L)` là tuple. Nó là generator, `print` chỉ ra `<generator object ...>`.

## Lazy (lười): chỉ tính khi có ai hỏi
text: lazy; lười; tính lười
muc: 3.4

Lazy nghĩa là không tính trước. `map`, `filter`, `zip`, generator chỉ tính giá trị tiếp theo khi `next`, `for` hay `list` hỏi tới.

**Quy tắc:**
- Lúc tạo `map(...)` chưa gọi hàm lần nào.
- Lợi: không phải chép cả dãy vào bộ nhớ, và dừng sớm được.
- Hệ quả: lỗi bên trong hàm chỉ xảy ra lúc duyệt, không xảy ra lúc tạo.

```python
def loud(x):
    print("tính", x)
    return x * 10
m = map(loud, [1, 2, 3])
print("đã tạo map")
print(next(m))
m2 = map(lambda x: 1 / x, [1, 0])
print("chưa lỗi")
try:
    list(m2)
except ZeroDivisionError:
    print("lỗi lúc duyệt")
```

**Kết quả khi chạy:**
```text
đã tạo map
tính 1
10
chưa lỗi
lỗi lúc duyệt
```

Chỉ có `tính 1`: `next(m)` hỏi đúng một giá trị, nên `2` và `3` chưa được tính.

**⚠ Dễ sai:**
- Tưởng tạo `map` là hàm chạy ngay cho mọi phần tử.

## Pipeline generator: nối các generator thành dây chuyền
text: pipeline; dây chuyền
muc: 3.4

Pipeline là nhiều generator nối nhau: generator sau nhận đầu ra của generator trước.

**Quy tắc:**
- Đọc lời gọi lồng nhau từ trong ra: `stage_b(stage_a(L))` thì `stage_a` chạy trên `L`, `stage_b` nhận đầu ra của `stage_a`.
- Tạo xong chưa chạy gì. Khi `for` hay `list` hỏi, từng giá trị đi qua lần lượt từng bước.
- Các bước chạy xen kẽ, không tạo list trung gian.

```python
def stage_a(values):
    for v in values:
        print("A đưa ra", v)
        yield v
def stage_b(values):
    for v in values:
        if v > 1:
            print("  B giữ", v)
            yield v
for x in stage_b(stage_a([1, 2, 3])):
    print("    for nhận", x)
```

**Kết quả khi chạy:**
```text
A đưa ra 1
A đưa ra 2
  B giữ 2
    for nhận 2
A đưa ra 3
  B giữ 3
    for nhận 3
```

**⚠ Dễ sai:**
- Tưởng `A` in đủ 1, 2, 3 trước rồi `B` mới chạy. Đó là cách list chạy, không phải generator.

## `isinstance()`: hỏi một giá trị có thuộc kiểu nào không
code: `isinstance`
muc: 3.2

`isinstance(x, kiểu)` trả về `True` nếu `x` thuộc `kiểu`, ngược lại `False`.

**Quy tắc:**
- Tham số thứ hai có thể là tuple các kiểu: khớp một kiểu bất kỳ là `True`.
- Tính cả lớp con: object của lớp con cũng là instance của lớp cha. `bool` là lớp con của `int`.
- Khác `type(x) == kiểu`: cách đó không tính lớp con.
- Hay dùng trước khi so sánh, để tránh `TypeError` với `None` hay chuỗi.

```python
raw = [12.5, -999, None, "NA", True]
print([isinstance(v, (int, float)) for v in raw])
print(type(True) == int, isinstance(True, int))
class Animal:
    pass
class Dog(Animal):
    pass
print(isinstance(Dog(), Animal))
```

**Kết quả khi chạy:**
```text
[True, True, False, False, True]
False True
True
```

**⚠ Dễ sai:**
- Viết `isinstance(v, int, float)`: lỗi `TypeError: isinstance expected 2 arguments, got 3`. Phải gói thành tuple `(int, float)`.
- Quên rằng `True` cũng được tính là số.

## `callable()`: có gọi được như hàm không
code: `callable`
muc: 2

`callable(x)` trả về `True` nếu viết được `x(...)`: hàm, lambda, class, method.

**Quy tắc:**
- Lỗi `'X' object is not callable` nghĩa là bạn đặt `()` sau một thứ không phải hàm.
- Hay gặp: decorator quên `return wrapper` (tên hàm thành `None`), hoặc đặt biến trùng tên hàm có sẵn.
- Trong docstring, chữ "callable" nghĩa là "một hàm".

```python
print(callable(len), callable(lambda: 1), callable(int))
print(callable(None), callable(5), callable([1]))
f = None
try:
    f(2)
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
True True True
False False False
TypeError: 'NoneType' object is not callable
```

**⚠ Dễ sai:**
- Đặt tên biến `list = [1, 2]` rồi gọi `list("ab")`: lỗi `TypeError: 'list' object is not callable`.
