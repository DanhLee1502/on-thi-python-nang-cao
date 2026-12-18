## `is`, `is not`: có phải cùng một object không
code: `is`, `is not`
muc: 4.2

`a is b` hỏi: hai tên `a` và `b` có đang dán lên cùng một object không. Nó không so nội dung.

**Quy tắc:**
- `a is b` là `True` khi và chỉ khi `id(a) == id(b)`.
- `==` mới so nội dung. Hai list viết riêng `[1, 2]` và `[1, 2]` thì `==` là `True`, còn `is` là `False`.
- Mỗi lần viết `[...]`, `{...}`, gọi `.copy()` hay `list(...)` là có object mới. Gán `b = a` thì không.
- `a is not b` là phủ định, giống `not (a is b)`.
- Dùng `is` chủ yếu để hỏi `None`: `x is None`. Cả chương trình chỉ có đúng một object `None`.

```python
a = [1, 2]
b = [1, 2]
c = a
print(a == b, a is b)
print(a is c, b is not a)
x = None
print(x is None)
```

**Kết quả khi chạy:**
```text
True False
True True
True
```

**⚠ Dễ sai:**
- Thấy hai list in ra giống nhau rồi đoán `is` là `True`. Phải xem hai tên được tạo ra thế nào: gán thẳng (`c = a`) mới là cùng object.
- Dùng `is` để so số hay chuỗi. Kết quả tuỳ cách Python cài đặt (số nhỏ từ `-5` đến `256` được dùng lại). Luôn dùng `==`.

## `id()`: số định danh của một object
code: `id`
muc: 4.2

`id(x)` trả về một số nguyên riêng của object mà tên `x` đang dán lên. Coi nó như "địa chỉ" của object.

**Quy tắc:**
- Hai tên cùng dán lên một object thì `id` bằng nhau. Đó chính là điều `is` kiểm tra.
- Con số cụ thể đổi giữa các lần chạy. Đề chỉ hỏi `id(a) == id(b)` là `True` hay `False`.
- Sửa tại chỗ (`append`) không đổi `id`. Gán lại tên (`a = a + [4]`) cho `a` một object mới, nên `id` đổi.

```python
a = [1, 2]
truoc = id(a)
a.append(3)
print(id(a) == truoc)
a = a + [4]
print(id(a) == truoc)
```

**Kết quả khi chạy:**
```text
True
False
```

**⚠ Dễ sai:**
- Chép con số `id(a)` vào bài làm: số này mỗi máy, mỗi lần chạy một khác.
- Đặt biến tên `id` (ví dụ `id = 5`): hàm `id()` bị che, gọi `id(x)` sau đó báo `TypeError`.

## alias: hai tên cho cùng một object
text: alias; bí danh
muc: 4.1

Alias (bí danh) là khi hai tên cùng dán lên một object. Sau `b = a`, `a` và `b` là alias của nhau.

**Quy tắc:**
- `b = a` không sao chép gì. Python chỉ dán thêm tên `b` lên object mà `a` đang dán.
- Sửa tại chỗ qua một tên (`b.append(3)`, `b[0] = 9`) thì tên kia thấy ngay, vì chỉ có một object.
- Gán lại một tên (`b = [7]`) thì tên đó rời object chung. Tên kia không đổi.
- Alias còn sinh ra ngầm: truyền list vào hàm, viết `[[0] * 3] * 3`, dùng giá trị mặc định `[]`.

```python
a = [1, 2]
b = a
b.append(3)
print(a, a is b)
b = [7]
print(a, b)
```

**Kết quả khi chạy:**
```text
[1, 2, 3] True
[1, 2, 3] [7]
```

**⚠ Dễ sai:**
- Tưởng `b = a` tạo bản sao. Muốn bản sao thì viết `b = a.copy()`.
- Với số, chuỗi, tuple thì alias không gây bất ngờ, vì không ai sửa tại chỗ được chúng.

## gán lại tên (rebinding): cho tên dán sang object khác
text: gán lại tên; rebinding
muc: 4.1

Gán lại tên là lệnh `tên = ...`: Python gỡ tên khỏi object cũ và dán sang object khác. Object cũ không bị sửa.

**Quy tắc:**
- Nhận diện: vế trái dấu `=` là một tên đứng một mình (`b = ...`), hoặc `x += 1` khi `x` là số, chuỗi, tuple.
- Vế phải tính xong trước, rồi mới dán tên. `b = b + [4]` dùng list cũ tính ra list mới, rồi `b` sang list mới.
- Các tên khác đang dán lên object cũ giữ nguyên.
- Trong hàm, gán lại tên tham số không ảnh hưởng gì bên ngoài.

```python
a = [1, 2]
b = a
b = b + [4]      # gán lại tên
print(a, b)
b[0] = 9         # vế trái là một ô: sửa tại chỗ
print(a, b)
```

**Kết quả khi chạy:**
```text
[1, 2] [1, 2, 4]
[1, 2] [9, 2, 4]
```

**⚠ Dễ sai:**
- Nhầm `b = b + [4]` với `b.append(4)`. Lệnh đầu tạo list mới, lệnh sau sửa list cũ.
- `b[0] = 9` có dấu `=` nhưng không phải gán lại tên: vế trái là một ô, nên đây là sửa tại chỗ.

## sửa tại chỗ (mutation): thay đổi ngay trong object
text: sửa tại chỗ; mutation; in-place
muc: 4.1

Sửa tại chỗ là thay đổi bên trong một object mà không tạo object mới. Mọi tên đang dán lên object đó đều thấy thay đổi.

**Quy tắc:**
- Chỉ kiểu mutable (list, dict, set, mảng NumPy) mới sửa tại chỗ được.
- Lệnh sửa tại chỗ hay gặp: `L.append(x)`, `L.extend(...)`, `L.pop()`, `L.sort()`, `L[i] = ...`, `D[k] = ...`, `S.add(x)`, `L += [x]`.
- Phần lớn method sửa tại chỗ trả về `None` (`sort`, `append`, `reverse`). `pop` thì trả về phần tử vừa lấy ra.
- Method của chuỗi (`upper`, `replace`) không sửa tại chỗ: luôn trả về chuỗi mới.

```python
L = [3, 1, 2]
K = L
r = L.sort()
print(r, K)
s = "hi"
s.upper()
print(s)
```

**Kết quả khi chạy:**
```text
None [1, 2, 3]
hi
```

**⚠ Dễ sai:**
- Viết `L = L.sort()`: `L` thành `None`.
- Viết `s.upper()` rồi tưởng `s` đã đổi. Phải gán lại: `s = s.upper()`.

## mutable: kiểu sửa tại chỗ được
text: mutable; khả biến
muc: 4.3

Mutable là kiểu dữ liệu cho phép thay đổi nội dung ngay trong object: list, dict, set (và mảng NumPy, DataFrame).

**Quy tắc:**
- Object mutable có thể bị đổi qua một tên khác (alias), qua hàm nhận nó làm đối số, hay qua bản sao nông.
- Với list, `L += [x]` sửa tại chỗ (giống `L.extend([x])`). Còn `L = L + [x]` tạo list mới.
- Object mutable không làm key của dict hay phần tử của set được: lỗi `TypeError` có chữ `unhashable type`.

```python
L = [1, 2]
K = L
K += [3]
print(L)
try:
    d = {[1, 2]: "a"}
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
[1, 2, 3]
TypeError: unhashable type: 'list'
```

**⚠ Dễ sai:**
- Tưởng `K += [3]` giống `K = K + [3]`. Với list, `+=` sửa luôn list mà `L` cũng đang dán.
- Dùng list làm giá trị mặc định (`def f(x, L=[])`): các lần gọi dùng chung một list.

## immutable: kiểu không sửa tại chỗ được
text: immutable; bất biến
muc: 4.3

Immutable là kiểu mà object đã tạo thì không đổi được: `int`, `float`, `bool`, `str`, `tuple`, `frozenset`, `None`. Muốn "đổi" thì Python tạo object mới.

**Quy tắc:**
- `x += 1` với số, chuỗi, tuple chạy như `x = x + 1`: tạo object mới rồi gán lại tên. Alias khác vẫn giữ giá trị cũ.
- Gán vào một ô (`s[0] = "X"`, `t[0] = 9`) báo `TypeError`.
- Tuple chỉ cấm đổi ô. Nếu một ô là list thì list đó vẫn sửa tại chỗ được.

```python
x = 5
y = x
y += 1
print(x, y)
t = ([1], 2)
t[0].append(9)
print(t)
try:
    t[1] = 3
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
5 6
([1, 9], 2)
TypeError: 'tuple' object does not support item assignment
```

**⚠ Dễ sai:**
- Tưởng truyền số hay chuỗi vào hàm thì hàm đổi được nó. Trong hàm chỉ gán lại được tên local.
- Tưởng tuple chứa list thì "khoá" luôn list bên trong.

## `.copy()`: tạo bản sao nông
code: `.copy`
muc: 4.4

`x.copy()` tạo một object mới có cùng nội dung với `x`. Với list, dict, set đây là bản sao nông: chỉ sao lớp ngoài.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `L.copy()` với list | list mới, giống `L[:]` và `list(L)` |
| `D.copy()` với dict | dict mới, các value vẫn là object cũ |
| `S.copy()` với set | set mới |
| `arr.copy()` với mảng NumPy | mảng mới có dữ liệu riêng (khác view) |
| `df.copy()` với pandas | bảng mới, sửa không ảnh hưởng bản gốc |

**Quy tắc:**
- Bản sao là object mới: `L.copy() is L` là `False`.
- Với list, dict: object nằm bên trong không được sao. List lồng thì list con vẫn dùng chung.

```python
L = [[1], 2]
C = L.copy()
C[1] = 99
C[0].append(5)
print(L)
print(C)
```

**Kết quả khi chạy:**
```text
[[1, 5], 2]
[[1, 5], 99]
```

**⚠ Dễ sai:**
- Tưởng `.copy()` làm hai bên độc lập hoàn toàn. List lồng thì phải dùng `copy.deepcopy`.
- Gọi `.copy()` trên chuỗi hay tuple: báo `AttributeError` (cũng không cần, vì chúng immutable).

## shallow copy: sao chép nông, chỉ một lớp
code: `copy.copy`
text: shallow copy; sao chép nông; bản sao nông
muc: 4.4

Shallow copy tạo một object ngoài mới, nhưng các ô của nó dán lên đúng những object con cũ.

**Quy tắc:**
- Cách tạo với list: `a.copy()`, `list(a)`, `a[:]`, `copy.copy(a)`. Với dict: `d.copy()`, `dict(d)`.
- Ô thứ `i` của bản sao dán lên đúng object ở ô thứ `i` của bản gốc.
- Thay ô, thêm ô, xoá ô ở bản sao: bản gốc không thấy (lớp ngoài là của riêng).
- Sửa tại chỗ một object con (`b[0].append(...)`, `b[0][1] = ...`): bản gốc thấy (lớp trong là chung).

```python
import copy
a = [[1, 2], [3]]
b = copy.copy(a)
print(b is a, b[0] is a[0])
b.append([4])
b[0][0] = 9
print(a)
```

**Kết quả khi chạy:**
```text
False True
[[9, 2], [3]]
```

**⚠ Dễ sai:**
- List chỉ chứa số, chuỗi thì shallow copy là đủ. Có list con, dict con thì dùng deep copy.
- Nhầm `b[0] = [0]` (thay ô, chỉ `b` đổi) với `b[0][0] = 0` (sửa list con, cả hai đổi).

## `copy.deepcopy()`: sao chép sâu, mọi lớp
code: `copy.deepcopy`, `deepcopy`, `.deepcopy`, `copy`
text: deep copy; sao chép sâu; bản sao sâu
muc: 4.4

`copy.deepcopy(x)` sao chép `x` và mọi object nằm bên trong nó, lồng bao nhiêu lớp cũng vậy. Bản sao hoàn toàn độc lập với bản gốc.

**Quy tắc:**
- Phải `import copy` trước (`copy` là module có sẵn). Hoặc `from copy import deepcopy` rồi gọi `deepcopy(x)`.
- Mọi list, dict, set con đều được tạo mới. Sửa gì ở bản sao cũng không đụng bản gốc.
- Số, chuỗi bên trong vẫn dùng chung, nhưng chúng immutable nên không sao.
- Module `copy` còn có `copy.copy(x)`: chỉ là bản sao nông.

```python
import copy
a = [[1, 2], [3]]
d = copy.deepcopy(a)
d[0][0] = 9
print(a, d)
print(d[0] is a[0])
```

**Kết quả khi chạy:**
```text
[[1, 2], [3]] [[9, 2], [3]]
False
```

**⚠ Dễ sai:**
- Quên `import copy`: lỗi `NameError: name 'copy' is not defined`.
- Viết `a.deepcopy()`: list không có method này, lỗi `AttributeError`.

## list lồng: list chứa list bên trong
text: list lồng; list con
muc: 4.4

List lồng là list mà các phần tử lại là list (ví dụ ma trận `[[1, 2], [3, 4]]`). Mỗi list con là một object riêng, list ngoài chỉ giữ chỗ dán tới chúng.

**Quy tắc:**
- `g[i][j]` đọc từ trái sang phải: `g[i]` lấy list con, rồi `[j]` lấy ô trong list con đó.
- `[[0] * 3] * 3`: Python tính `[0] * 3` một lần được một list, rồi `* 3` dán cả 3 ô lên chính list đó. Ba hàng là alias của nhau.
- Muốn 3 hàng riêng: `[[0] * 3 for _ in range(3)]`, mỗi lượt lặp tạo list mới.
- Sao chép list lồng cho độc lập phải dùng `copy.deepcopy`.

```python
g = [[0] * 3] * 3
g[0][0] = 1
print(g, g[0] is g[1])
h = [[0] * 3 for _ in range(3)]
h[0][0] = 1
print(h)
```

**Kết quả khi chạy:**
```text
[[1, 0, 0], [1, 0, 0], [1, 0, 0]] True
[[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

**⚠ Dễ sai:**
- Tạo ma trận bằng `[[0] * 3] * 3` rồi sửa một ô: cả cột đổi theo.
- Dùng `.copy()` cho list lồng rồi sửa list con: bản gốc cũng đổi.

## LEGB: thứ tự Python tìm một cái tên
text: LEGB; phạm vi biến; scope; Enclosing
muc: 4.5

Khi code dùng một tên (ví dụ `x`), Python tìm nó lần lượt ở 4 tầng: Local, Enclosing, Global, Built-in. Thấy ở tầng nào thì dừng ở tầng đó.

**Quy tắc:**
- Local: trong hàm đang chạy. Enclosing: hàm bao ngoài (khi có hàm lồng). Global: cấp file, ngoài mọi hàm. Built-in: tên có sẵn như `len`, `print`.
- Tầng nào là do vị trí dòng `def` quyết định, không do tên hàm. Hàm tên `outer` chỉ là tên tự đặt.
- Trong hàm có phép gán cho `x` ở bất kỳ đâu thì `x` là Local cho cả hàm. Python quyết định trước khi chạy dòng nào.

```python
x = "global"
def outer():
    x = "outer"
    def inner():
        print(x)
    inner()
outer()
print(x)
```

**Kết quả khi chạy:**
```text
outer
global
```

**⚠ Dễ sai:**
- Tưởng `x = "outer"` trong hàm đổi `x` ở ngoài. Nó tạo một `x` local khác, `x` Global giữ nguyên.
- Đặt biến tên `list`, `sum`, `max`: tầng Global được tìm trước Built-in, nên hàm có sẵn bị che.

## biến local: biến chỉ sống trong một hàm
text: biến local; biến cục bộ; local
muc: 4.5

Biến local là tên được tạo bên trong một hàm. Nó chỉ tồn tại trong lần gọi hàm đó và mất khi hàm chạy xong.

**Quy tắc:**
- Tên thành local nếu trong thân hàm có phép gán cho nó: `x = ...`, `x += ...`, `for x in ...`, hoặc nó là tham số.
- Mỗi lần gọi hàm có một bộ biến local mới.
- Biến local trùng tên biến Global thì không đụng tới biến Global.
- Bên ngoài hàm không đọc được biến local: lỗi `NameError`.

```python
total = 0
def f(n):
    total = n * 2
    return total
print(f(5), total)
try:
    print(n)
except NameError as e:
    print("NameError:", e)
```

**Kết quả khi chạy:**
```text
10 0
NameError: name 'n' is not defined
```

**⚠ Dễ sai:**
- Không `return` rồi ra ngoài đọc biến local: `NameError`. Muốn lấy kết quả thì `return` và gán vào biến bên ngoài.
- Đọc rồi mới gán cùng một tên trong hàm: `UnboundLocalError`.

## `global`: cho hàm gán vào biến cấp file
code: `global`
text: biến toàn cục; biến global
muc: 4.5

`global x` đặt ở đầu hàm báo cho Python: tên `x` trong hàm này là biến Global (cấp file), không phải biến local mới.

**Quy tắc:**
- Chỉ cần `global` khi muốn gán lại tên Global trong hàm (`x = ...`, `x += 1`).
- Chỉ đọc biến Global thì không cần khai báo.
- Sửa tại chỗ một list Global (`items.append(1)`) cũng không cần, vì không gán tên.
- `global` là từ khoá bắt buộc. Tên biến đứng sau nó do bạn đặt.

```python
count = 0
def tang():
    global count
    count += 1
    return count
print(tang(), tang(), count)
```

**Kết quả khi chạy:**
```text
1 2 2
```

**⚠ Dễ sai:**
- Quên `global` mà viết `count += 1`: lỗi `UnboundLocalError`.
- Dùng `global` cho biến của hàm bao ngoài: sai, việc đó là của `nonlocal`.

## `UnboundLocalError`: đọc biến local khi nó chưa có giá trị
code: `UnboundLocalError`
muc: 4.5

Lỗi này xảy ra khi hàm đọc một tên mà Python đã coi là local, nhưng tên đó chưa được gán giá trị.

**Quy tắc:**
- Lúc đọc dòng `def`, Python xem cả thân hàm. Thấy có phép gán cho `x` ở bất kỳ đâu thì `x` là local từ dòng đầu tới dòng cuối.
- Vì vậy dòng `print(x)` đứng trước `x = 5` vẫn lỗi. Python không quay ra lấy `x` Global.
- `count += 1` vừa đọc vừa gán, nên thiếu `global count` (hoặc `nonlocal`) là lỗi.
- Đây là lớp con của `NameError`.

```python
x = 10
def f():
    print(x)
    x = 5
try:
    f()
except UnboundLocalError:
    print("UnboundLocalError")
def g():
    global x
    print(x)
    x = 5
g()
print(x)
```

**Kết quả khi chạy:**
```text
UnboundLocalError
10
5
```

**⚠ Dễ sai:**
- Tưởng lỗi nằm ở dòng gán. Python báo ở dòng đọc, còn nguyên nhân là dòng gán bên dưới.
- Sửa bằng `global x` (biến cấp file), `nonlocal x` (biến hàm bao ngoài), hoặc đổi tên biến local.

## shadowing (che tên): biến trùng tên hàm có sẵn
text: shadowing; che tên
muc: 4.5

Shadowing là khi bạn tự đặt một tên trùng với tên có sẵn của Python (`list`, `sum`, `max`, `str`, `id`...). Tên của bạn che mất tên có sẵn.

**Quy tắc:**
- Theo LEGB, Global được tìm trước Built-in. Sau `sum = 10`, chữ `sum` là số 10 của bạn.
- Gọi `sum([1, 2])` lúc đó là gọi một số như gọi hàm: `TypeError: 'int' object is not callable`.
- `del sum` xoá tên bạn đặt, hàm có sẵn dùng lại được.

```python
sum = 10
try:
    print(sum([1, 2]))
except TypeError as e:
    print("TypeError:", e)
del sum
print(sum([1, 2]))
```

**Kết quả khi chạy:**
```text
TypeError: 'int' object is not callable
3
```

**⚠ Dễ sai:**
- Viết `max = max(L)` trong bài: lần gọi `max(...)` tiếp theo báo `TypeError`.
- Lỗi hiện ở chỗ gọi hàm, cách xa chỗ đặt tên, nên khó tìm.

## mutable default argument: bẫy giá trị mặc định `[]`
code: `__defaults__`, `.__defaults__`
text: mutable default argument; tham số mặc định khả biến
muc: 4.7

Đây là bẫy khi giá trị mặc định của tham số là object mutable (`[]`, `{}`, `set()`): mọi lần gọi dùng chung một object.

**Quy tắc:**
- Giá trị mặc định được tính đúng một lần, lúc Python chạy dòng `def`, rồi cất trong hàm (xem qua `f.__defaults__`).
- Lần gọi nào không truyền đối số đó thì tham số dán lên chính object đã cất. Sửa tại chỗ thì lần sau thấy.
- Truyền list riêng vào thì hàm dùng list đó. List mặc định vẫn giữ dữ liệu cũ.
- Cách sửa: mặc định `None`, trong thân hàm mới tạo `[]`.

```python
def f(x, L=[]):
    L.append(x)
    return L
print(f(1), f(2))
print(f.__defaults__)
def g(x, L=None):
    if L is None:
        L = []
    L.append(x)
    return L
print(g(1), g(2))
```

**Kết quả khi chạy:**
```text
[1, 2] [1, 2]
([1, 2],)
[1] [2]
```

**⚠ Dễ sai:**
- Ghi `f(1)` in `[1]`. Lúc `print` chạy, list chung đã là `[1, 2]`, mà cả hai lần gọi trả về chính list đó.
- Mặc định là số (`total=0`) thì không bị bẫy: `total += x` chỉ gán lại tên local.

## truyền đối số: tham số là tên mới dán lên cùng object
text: truyền đối số; call by object reference; pass by assignment; truyền tham chiếu
muc: 4.6

Khi gọi `f(data)`, Python không sao chép `data`. Nó làm giống lệnh gán `tham_số = data`: tham số là một tên local mới, dán lên cùng object.

**Quy tắc:**
- Trong hàm sửa tại chỗ object đó (`append`, `L[0] = ...`, `+=` với list): bên ngoài thấy.
- Trong hàm gán lại tên tham số (`L = [...]`): bên ngoài không thấy.
- Số, chuỗi, tuple không sửa tại chỗ được, nên hàm không bao giờ đổi được chúng ở bên ngoài.
- Tên tham số trùng hay không trùng tên biến bên ngoài đều không quan trọng.

```python
def h(L, n):
    L.append(99)
    L = [0]
    n += 1
data, k = [1], 5
h(data, k)
print(data, k)
```

**Kết quả khi chạy:**
```text
[1, 99] 5
```

**⚠ Dễ sai:**
- Tưởng `L = [0]` trong hàm làm `data` thành `[0]`. Lệnh `append` chạy trước đó thì vẫn có tác dụng.
- Không muốn hàm sửa list gốc thì truyền bản sao: `h(data.copy(), k)`.

## OOP: lập trình hướng đối tượng
text: OOP; lập trình hướng đối tượng; trừu tượng; abstraction
muc: 5.1

OOP là cách gom dữ liệu (thuộc tính) và các hàm xử lý dữ liệu đó (method) vào chung một class. Mỗi object tạo từ class mang dữ liệu riêng của nó.

| Tính chất | Nghĩa là gì |
|---|---|
| Đóng gói | giấu dữ liệu trong object, truy cập qua method |
| Kế thừa | lớp con tự có mọi thứ của lớp cha |
| Đa hình | cùng lời gọi, mỗi lớp chạy bản method riêng |
| Trừu tượng | chỉ đưa ra tên method, giấu cách làm bên trong |

**Quy tắc:**
- Class là bản thiết kế. Object là sản phẩm làm theo bản thiết kế đó.
- Gọi `obj.method(x)` thì Python chạy `Lớp.method(obj, x)`.

```python
class Cho:
    def __init__(self, ten):
        self.ten = ten
    def keu(self):
        return self.ten + ": gâu"
a = Cho("Lu")
b = Cho("Mực")
print(a.keu(), b.keu())
```

**Kết quả khi chạy:**
```text
Lu: gâu Mực: gâu
```

**⚠ Dễ sai:**
- Nhầm class với object: `Cho` là class, `Cho("Lu")` mới là một object.

## `class`: định nghĩa một kiểu object mới
code: `class`
text: class
muc: 5.1

`class Ten:` tạo ra một kiểu mới (một bản thiết kế). Gọi `Ten(...)` như gọi hàm sẽ tạo ra một object thuộc kiểu đó.

**Quy tắc:**
- `class` là từ khoá bắt buộc. Tên lớp do bạn đặt, quen viết hoa chữ đầu (`Student`, `PhanSo`).
- Trong thân lớp: biến gán thẳng là thuộc tính lớp, mỗi `def` là một method.
- `class Con(Cha):` nghĩa là `Con` kế thừa `Cha`. Không ghi ngoặc thì ngầm kế thừa `object`.
- Gọi `Ten(a, b)`: Python tạo object rỗng, gọi `__init__(object_đó, a, b)`, rồi trả object về.

```python
class Diem:
    loai = "2D"
    def __init__(self, x, y):
        self.x = x
        self.y = y
p = Diem(1, 2)
print(p.x, p.y, p.loai)
print(type(p).__name__)
```

**Kết quả khi chạy:**
```text
1 2 2D
Diem
```

**⚠ Dễ sai:**
- Quên dấu `:` cuối dòng `class` hoặc thụt lề sai: Python báo `SyntaxError` ngay khi đọc code.
- Viết `p = Diem` (không ngoặc): `p` là chính class, chưa có object nào được tạo.

## object (đối tượng): một thứ cụ thể trong bộ nhớ
code: `object`
text: object; đối tượng; instance
muc: 5.1

Object là một thứ cụ thể nằm trong bộ nhớ: một số, một chuỗi, một list, hay một sản phẩm tạo từ class (`Student("An")`). Mọi giá trị trong Python đều là object.

**Quy tắc:**
- Mỗi object có kiểu (`type(x)`), định danh (`id(x)`) và giá trị.
- Mỗi lần gọi `Lop(...)` tạo một object mới, có bộ thuộc tính riêng.
- `object` viết trong code là lớp gốc: mọi lớp đều ngầm kế thừa nó.
- Lớp chưa có `__str__` thì in object ra dạng `<__main__.Lop object at 0x...>`.

```python
class Lop:
    pass
a = Lop()
b = Lop()
print(a is b, isinstance(a, object))
print(isinstance(5, object), Lop.__mro__)
```

**Kết quả khi chạy:**
```text
False True
True (<class '__main__.Lop'>, <class 'object'>)
```

**⚠ Dễ sai:**
- Tưởng hai object tạo cùng đối số thì `==` là `True`. Lớp chưa viết `__eq__` thì `a == b` chỉ đúng khi là cùng một object.

## `self`: chính object đang gọi method
code: `self`
muc: 5.1

`self` là tham số đầu tiên của mọi method. Khi gọi `s.m(x)`, Python tự đưa object `s` vào chỗ `self`.

**Quy tắc:**
- `s.m(x)` được Python đổi thành `Lop.m(s, x)`. Object luôn được nhét vào vị trí đầu tiên.
- Khi định nghĩa phải viết `self` trong ngoặc. Khi gọi thì không truyền.
- `self.ten = ten`: vế trái là thuộc tính lưu trong object, vế phải là tham số (mất khi hàm chạy xong).
- `self` không phải từ khoá, chỉ là tên quen dùng. Đổi thành `this` vẫn chạy, nhưng đi thi cứ viết `self`.

```python
class A:
    def __init__(self, x):
        self.x = x
    def gap_doi(self):
        return self.x * 2
a = A(4)
print(a.gap_doi(), A.gap_doi(a))
class B:
    def hi():
        return 1
try:
    B().hi()
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
8 8
TypeError
```

**⚠ Dễ sai:**
- Quên `self.` trước tên thuộc tính: chỉ tạo biến local, đọc sau đó báo `AttributeError`.
- Quên `self` trong ngoặc của method (lớp `B`): gọi báo `TypeError ... takes 0 positional arguments but 1 was given`.

## `__init__`: hàm khởi tạo, tự chạy khi tạo object
code: `__init__`, `.__init__`
text: hàm khởi tạo; constructor
muc: 5.1

`__init__` là method Python tự gọi ngay sau khi tạo object, để gán các thuộc tính ban đầu.

**Quy tắc:**
- Tên bắt buộc: hai gạch dưới mỗi bên. Viết `_init_` hay `init` thì Python không tự gọi.
- `Lop(a, b)` chạy `__init__(object_mới, a, b)`. Số đối số phải khớp số tham số (không tính `self`).
- `__init__` không `return` giá trị nào.
- Lớp con đã viết `__init__` riêng thì `__init__` của cha không tự chạy: phải gọi `super().__init__(...)`.

```python
class SV:
    def __init__(self, ten, diem=5):
        self.ten = ten
        self.diem = diem
a = SV("An")
print(a.ten, a.diem)
try:
    SV()
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
An 5
TypeError
```

**⚠ Dễ sai:**
- Viết `_init_` (mỗi bên một gạch): lớp dùng `__init__` mặc định, gọi `SV("An")` báo `TypeError: SV() takes no arguments`.
- Quên `self.` khi gán: dữ liệu không được lưu vào object.

## thuộc tính đối tượng: dữ liệu riêng của từng object
text: thuộc tính đối tượng; instance attribute
muc: 5.1

Thuộc tính đối tượng là dữ liệu gắn với một object, tạo bằng `self.ten = ...` (thường trong `__init__`). Mỗi object có một bản riêng.

**Quy tắc:**
- Đọc `obj.x`: Python tìm `x` trong object trước, không có mới tìm trong lớp, rồi lên lớp cha.
- Gán `obj.x = ...`: luôn ghi vào chính object đó, không bao giờ ghi vào lớp.
- Thêm thuộc tính mới từ bên ngoài lúc nào cũng được: `a.moi = 1`.
- Đọc thuộc tính không có: `AttributeError`.

```python
class P:
    def __init__(self, ten):
        self.ten = ten
a, b = P("An"), P("Bình")
a.ten = "Cường"
print(a.ten, b.ten)
try:
    print(b.tuoi)
except AttributeError as e:
    print("AttributeError:", e)
```

**Kết quả khi chạy:**
```text
Cường Bình
AttributeError: 'P' object has no attribute 'tuoi'
```

**⚠ Dễ sai:**
- Gõ sai tên khi gán (`a.tne = ...`): Python không báo lỗi mà tạo thêm một thuộc tính mới.

## thuộc tính lớp: dữ liệu dùng chung cho mọi object
text: thuộc tính lớp; class attribute; biến lớp
muc: 5.1

Thuộc tính lớp là biến gán thẳng trong thân class, ngoài mọi method. Chỉ có một bản, mọi object cùng đọc.

**Quy tắc:**
- Đọc được qua tên lớp (`Lop.dem`) hoặc qua object (`a.dem`, khi `a` không có `dem` riêng).
- Muốn sửa bản chung phải gán qua tên lớp: `Lop.dem += 1`.
- `self.dem += 1` là `self.dem = self.dem + 1`: vế phải đọc bản của lớp, nhưng phép gán tạo `dem` riêng cho object. Bản chung không đổi.

```python
class NV:
    dem = 0
    def __init__(self):
        NV.dem += 1
class Sai:
    dem = 0
    def __init__(self):
        self.dem += 1
NV(); NV()
x = Sai(); Sai()
print(NV.dem, Sai.dem, x.dem)
```

**Kết quả khi chạy:**
```text
2 0 1
```

**⚠ Dễ sai:**
- Đếm số object bằng `self.dem += 1`: bộ đếm chung đứng yên ở `0`.
- Dùng list làm thuộc tính lớp (`ds = []`) rồi `self.ds.append(...)`: mọi object cùng sửa một list.

## method (phương thức): hàm đặt trong class
text: method; phương thức
muc: 5.1

Method là hàm viết bên trong class, gọi qua một object: `obj.ten_method(...)`. `L.append`, `s.upper` cũng là method của list, chuỗi.

**Quy tắc:**
- Tham số đầu tiên luôn nhận object (`self`). `obj.m(x)` chạy như `Lop.m(obj, x)`.
- Trong method, gọi method khác của cùng lớp phải qua `self`: `self.m2()`. Viết `m2()` không có `self.` báo `NameError`.
- Viết `obj.m` không có `()` chỉ lấy method ra, chưa chạy.
- Hàm đứng riêng (`len(L)`) khác method (`L.append(x)`): method cần dấu chấm sau object.

```python
class TG:
    def __init__(self, a):
        self.a = a
    def dt(self):
        return self.a ** 2
    def mo_ta(self):
        return "S = " + str(self.dt())
t = TG(3)
print(t.mo_ta())
print(callable(t.dt), t.dt())
```

**Kết quả khi chạy:**
```text
S = 9
True 9
```

**⚠ Dễ sai:**
- Gọi `append(L, 5)` thay vì `L.append(5)`: `NameError`.
- Quên `()`: `print(t.dt)` in ra `<bound method ...>` chứ không in số.

## `__str__`: chuỗi hiển thị khi `print(obj)`
code: `__str__`, `.__str__`
muc: 5.1

`__str__` là method bạn viết để quy định object in ra trông thế nào. `print(obj)` và `str(obj)` tự gọi nó.

**Quy tắc:**
- Tên bắt buộc `__str__(self)`, phải `return` một chuỗi.
- `print(obj)` gọi `str(obj)`, mà `str(obj)` gọi `obj.__str__()`.
- Không viết `__str__` thì Python dùng `__repr__`. Không có cả hai thì in `<__main__.Lop object at 0x...>`.
- In cả list chứa object thì Python dùng `__repr__` của từng phần tử, không dùng `__str__`.

```python
class PS:
    def __init__(self, t, m):
        self.t, self.m = t, m
    def __str__(self):
        return f"{self.t}/{self.m}"
a = PS(1, 2)
print(a, str(a) + "!")
print(str([a]).startswith("[<__main__.PS object"))
```

**Kết quả khi chạy:**
```text
1/2 1/2!
True
```

**⚠ Dễ sai:**
- Dùng `print(...)` trong `__str__` thay cho `return`: `print(a)` báo `TypeError: __str__ returned non-string (type NoneType)`.
- `return self.t` (một số): cũng `TypeError`. Phải trả về chuỗi.

## `__repr__`: chuỗi hiển thị khi object nằm trong list
code: `__repr__`, `.__repr__`
muc: 5.3

`__repr__` quy định chuỗi mà `repr(obj)` trả về. Python dùng nó khi hiển thị object nằm trong list, tuple, dict, hoặc khi gõ tên biến ở console.

**Quy tắc:**
- `repr(x)` gọi `x.__repr__()`. Phải `return` chuỗi.
- Với chuỗi, `repr` giữ cả dấu nháy: `repr("hi")` là `'hi'`, còn `str("hi")` là `hi`.
- `print([a, b])` hiển thị từng phần tử bằng `repr`. Muốn list in đẹp thì viết `__repr__`.
- Lớp chỉ có `__repr__` (không có `__str__`) thì `print(obj)` cũng dùng `__repr__`.

```python
class V:
    def __init__(self, x):
        self.x = x
    def __repr__(self):
        return f"V({self.x})"
print([V(1), V(2)])
print(V(3), repr("hi"), str("hi"))
```

**Kết quả khi chạy:**
```text
[V(1), V(2)]
V(3) 'hi' hi
```

**⚠ Dễ sai:**
- Chỉ viết `__str__` rồi `print(danh_sach)`: vẫn ra `[<__main__.V object at 0x...>]`.

## kế thừa: lớp con nhận mọi thứ của lớp cha
code: `__mro__`, `.__mro__`
text: kế thừa; inheritance; lớp cha; lớp con; MRO
muc: 5.2

Kế thừa là tạo lớp mới (lớp con) từ một lớp có sẵn (lớp cha) bằng `class Con(Cha):`. Lớp con tự có mọi thuộc tính và method của cha, chỉ viết thêm phần riêng.

**Quy tắc:**
- Gọi `obj.m()`: Python tìm `m` ở lớp của object trước, không có thì lên lớp cha, rồi lớp ông, cuối cùng là `object`. Thứ tự này gọi là MRO, xem bằng `Lop.__mro__`.
- Thấy ở đâu thì dừng ở đó. Lớp con viết lại method thì bản của con thắng (ghi đè).
- Lớp con không viết `__init__` thì dùng `__init__` của cha.
- `isinstance(obj, Cha)` là `True` với object của lớp con.

```python
class Cha:
    def chao(self):
        return "Cha chào"
    def ten(self):
        return "Cha"
class Con(Cha):
    def ten(self):
        return "Con"
c = Con()
print(c.chao(), c.ten())
print([k.__name__ for k in Con.__mro__])
```

**Kết quả khi chạy:**
```text
Cha chào Con
['Con', 'Cha', 'object']
```

**⚠ Dễ sai:**
- Lớp con viết `__init__` riêng mà quên `super().__init__(...)`: thuộc tính do cha gán không có, đọc tới thì `AttributeError`.

## `super()`: gọi method của lớp cha
code: `super`
muc: 5.2

`super()` cho method trong lớp con gọi bản method của lớp cha, với cùng object. Hay dùng nhất: `super().__init__(...)`.

**Quy tắc:**
- `super()` đi tới lớp cha của lớp đang chứa dòng code đó, không phải lớp cha của object.
- Không truyền `self`: `super()` đã gắn sẵn object. Cách cũ `Cha.__init__(self, ...)` thì phải tự truyền `self`.
- Truyền đúng các đối số mà method của cha cần.
- Dùng để mở rộng: lấy kết quả `super().mo_ta()` rồi nối thêm phần của con.

```python
class Animal:
    def __init__(self, name):
        self.name = name
    def mo_ta(self):
        return "Tên: " + self.name
class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed
    def mo_ta(self):
        return super().mo_ta() + ", " + self.breed
print(Dog("Lu", "cỏ").mo_ta())
```

**Kết quả khi chạy:**
```text
Tên: Lu, cỏ
```

**⚠ Dễ sai:**
- Viết `super().__init__(self, name)`: thừa `self`, báo `TypeError` hoặc các giá trị bị gán lệch chỗ.
- Trong method ghi đè gọi `self.mo_ta()` thay vì `super().mo_ta()`: hàm tự gọi mình mãi, lỗi `RecursionError`.

## ghi đè (override): lớp con viết lại method của cha
text: ghi đè; override
muc: 5.2

Ghi đè là khi lớp con định nghĩa một method trùng tên với method của lớp cha. Gọi trên object của lớp con thì bản của con chạy.

**Quy tắc:**
- Chỉ cần trùng tên. Python tìm từ lớp của object đi lên, gặp bản của con trước nên dừng.
- Bản của cha vẫn còn, gọi được bằng `super().ten_method()`.
- Dunder cũng ghi đè được: lớp con viết `__str__` thì `print` dùng bản của con.

```python
class Hinh:
    def dien_tich(self):
        return 0
class Vuong(Hinh):
    def __init__(self, a):
        self.a = a
    def dien_tich(self):
        return self.a ** 2
print(Hinh().dien_tich(), Vuong(3).dien_tich())
```

**Kết quả khi chạy:**
```text
0 9
```

**⚠ Dễ sai:**
- Gõ sai tên khi ghi đè (`dientich`): không ghi đè gì cả, gọi `dien_tich` vẫn chạy bản của cha.
- Nhầm ghi đè (cùng tên method ở lớp con) với nạp chồng toán tử (viết `__add__`, `__eq__`...).

## đa hình: cùng lời gọi, mỗi lớp làm một kiểu
text: đa hình; polymorphism; duck typing
muc: 5.2

Đa hình là khi cùng một lời gọi (ví dụ `h.ten()`) cho kết quả khác nhau tuỳ object thuộc lớp nào.

**Quy tắc:**
- Bản method nào chạy là do lớp của object quyết định, không do tên biến.
- Thường thấy trong vòng `for` qua một list chứa object của nhiều lớp con.
- Python không kiểm kiểu trước: object nào có method đúng tên là gọi được, kể cả khi không chung lớp cha (gọi là duck typing).

```python
class Tron:
    def ten(self):
        return "tròn"
class Vuong:
    def ten(self):
        return "vuông"
for h in [Tron(), Vuong(), Tron()]:
    print(h.ten(), end=" ")
```

**Kết quả khi chạy:**
```text
tròn vuông tròn
```

**⚠ Dễ sai:**
- Tưởng tên biến vòng lặp (`h`, `sh`) quyết định method nào chạy.
- Trong list có object không có method đó: `AttributeError` ở đúng lượt lặp ấy.

## đóng gói (encapsulation): giấu dữ liệu trong object
text: đóng gói; encapsulation
muc: 5.1

Đóng gói là giấu dữ liệu bên trong object, cho bên ngoài đọc và sửa qua method hoặc property, để kiểm tra được dữ liệu.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `self.x` | công khai, ai cũng đọc, sửa được |
| `self._x` (1 gạch dưới) | quy ước "đồ nội bộ", Python không cấm |
| `self.__x` (2 gạch dưới) | bị đổi tên thành `_Lop__x` (name mangling) |

**Quy tắc:**
- Muốn kiểm tra trước khi gán thì dùng `@property` và `.setter`.
- Tên có hai gạch ở cả hai bên (`__init__`) là dunder, không bị đổi tên.

```python
class TK:
    def __init__(self):
        self._a = 1
        self.__b = 2
t = TK()
print(t._a, t._TK__b)
try:
    print(t.__b)
except AttributeError:
    print("AttributeError")
```

**Kết quả khi chạy:**
```text
1 2
AttributeError
```

**⚠ Dễ sai:**
- Tưởng `_x` một gạch thì bên ngoài không đọc được. Vẫn đọc bình thường, đó chỉ là quy ước.

## name mangling: `__x` bị đổi tên thành `_Lop__x`
code: `_Employee__salary`
text: name mangling
muc: 5.1

Name mangling là việc Python tự đổi tên thuộc tính bắt đầu bằng hai gạch dưới. Trong class `Employee`, `self.__salary` được lưu dưới tên `_Employee__salary`.

**Quy tắc:**
- Chỉ đổi tên ở code viết bên trong class. Code bên ngoài viết `a.__salary` thì giữ nguyên chữ đó, nên không tìm thấy: `AttributeError`.
- Gán `a.__salary = 99` từ bên ngoài tạo thêm một thuộc tính khác, không sửa dữ liệu thật.
- Không phải bảo mật: biết tên thật vẫn đọc được `a._Employee__salary`. Mục đích chính là để lớp con không vô tình trùng tên với cha.

```python
class Employee:
    def __init__(self, s):
        self.__salary = s
a = Employee(1000)
a.__salary = 99
print(a.__dict__)
```

**Kết quả khi chạy:**
```text
{'_Employee__salary': 1000, '__salary': 99}
```

**⚠ Dễ sai:**
- Tưởng `a.__salary = 99` ở ngoài class đã đổi lương. Lương thật vẫn là `1000`.

## `@property`: đọc method như một thuộc tính
code: `property`
text: getter
muc: 5.1

`@property` đặt trên một method biến nó thành getter: viết `obj.ten` (không ngoặc) là chạy method đó và lấy giá trị trả về.

**Quy tắc:**
- `property` và `.setter` là tên có sẵn, phải viết đúng. Tên method (ví dụ `dien_tich`) do bạn đặt.
- Đọc `obj.ten` thì chạy getter. Gán `obj.ten = v` thì chạy setter; chưa viết setter thì `AttributeError`.
- Dữ liệu thật phải lưu dưới tên khác (`self.__x` hoặc `self._x`). Getter mà đọc `self.ten` thì tự gọi mình mãi.

```python
class HCN:
    def __init__(self, a, b):
        self.a, self.b = a, b
    @property
    def dien_tich(self):
        return self.a * self.b
h = HCN(2, 3)
print(h.dien_tich)
try:
    h.dien_tich = 10
except AttributeError:
    print("AttributeError")
```

**Kết quả khi chạy:**
```text
6
AttributeError
```

**⚠ Dễ sai:**
- Gọi có ngoặc `h.dien_tich()`: `h.dien_tich` đã là số `6`, gọi `6()` báo `TypeError: 'int' object is not callable`.

## `.setter`: hàm chạy khi gán vào property
code: `.setter`
text: setter
muc: 5.1

`@ten.setter` đánh dấu method chạy khi bạn gán `obj.ten = giá_trị`. Đây là chỗ để kiểm tra dữ liệu trước khi lưu.

**Quy tắc:**
- Phải có `@property` cho `ten` trước, rồi mới viết `@ten.setter`.
- Ba chỗ phải cùng tên: hàm getter, chữ `ten` trong `@ten.setter`, và tên hàm setter.
- Setter nhận một tham số (ngoài `self`): giá trị ở vế phải dấu `=`.
- Setter chỉ chạy khi gán qua tên property. Gán thẳng `self.__x = ...` thì không qua setter.

```python
class NV:
    def __init__(self, luong):
        self.luong = luong       # đi qua setter
    @property
    def luong(self):
        return self.__luong
    @luong.setter
    def luong(self, v):
        if v < 0:
            raise ValueError("lương âm")
        self.__luong = v
a = NV(100)
a.luong = 200
print(a.luong)
try:
    NV(-5)
except ValueError as e:
    print("ValueError:", e)
```

**Kết quả khi chạy:**
```text
200
ValueError: lương âm
```

**⚠ Dễ sai:**
- Trong setter viết `self.luong = v`: setter tự gọi lại chính nó mãi, lỗi `RecursionError`.

## `__dict__`: dict chứa thuộc tính riêng của object
code: `__dict__`, `.__dict__`
muc: 5.1

`obj.__dict__` là một dict: key là tên thuộc tính, value là giá trị. Nó chỉ gồm các thuộc tính gắn trên chính object đó.

**Quy tắc:**
- Không gồm thuộc tính lớp và method (những thứ đó nằm ở `Lop.__dict__`).
- Cho thấy tên thật sau name mangling (`_Lop__x`).
- Dùng khi tracing để xem sau `__init__` object đang giữ những gì.

```python
class SV:
    truong = "SGU"
    def __init__(self, ten):
        self.ten = ten
a = SV("An")
a.tuoi = 20
print(a.__dict__)
print("truong" in a.__dict__, a.truong)
```

**Kết quả khi chạy:**
```text
{'ten': 'An', 'tuoi': 20}
False SGU
```

**⚠ Dễ sai:**
- Tưởng thuộc tính lớp nằm trong `a.__dict__`. Đọc `a.truong` được là nhờ Python tìm tiếp lên lớp.

## nạp chồng toán tử: dạy toán tử làm việc với class của mình
text: nạp chồng toán tử; operator overloading; dunder; magic method; phương thức đặc biệt
muc: 5.3

Nạp chồng toán tử là viết các method có tên đặc biệt (dunder: hai gạch dưới mỗi bên) để `+`, `==`, `<`, `len()`, `print()`... dùng được với object của mình.

| Bạn viết | Python gọi |
|---|---|
| `a + b`, `a - b`, `a * b`, `a / b` | `a.__add__(b)`, `__sub__`, `__mul__`, `__truediv__` |
| `a == b`, `a < b`, `a > b`, `a <= b` | `a.__eq__(b)`, `__lt__`, `__gt__`, `__le__` |
| `len(a)`, `print(a)`, `for x in a` | `__len__`, `__str__`, `__iter__` |

**Quy tắc:**
- Vế trái là `self`, vế phải là tham số thứ hai (quen đặt tên `other`).
- Phép toán nên `return` object mới, không sửa `self`.
- Thiếu method tương ứng: `TypeError: unsupported operand type(s)`.

```python
class Tien:
    def __init__(self, v):
        self.v = v
    def __add__(self, other):
        return Tien(self.v + other.v)
c = Tien(3) + Tien(4)
print(c.v)
try:
    Tien(1) - Tien(2)
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
7
TypeError
```

**⚠ Dễ sai:**
- Tên method sai một chữ (`__div__`, `_add_`): Python không nhận ra, toán tử báo `TypeError`.

## `__add__`: định nghĩa phép `+`
code: `__add__`, `.__add__`
muc: 5.3

`__add__(self, other)` là method Python gọi khi gặp `a + b` với `a` là object lớp của bạn: `a + b` chạy `a.__add__(b)`.

**Quy tắc:**
- `self` là vế trái, `other` là vế phải. `b + a` gọi `b.__add__(a)`.
- Nên `return` một object mới (`return PS(...)`), không sửa `self`.
- Quên `return` thì `a + b` ra `None`.
- `other` là tên tự đặt. Nếu vế phải là số (`a + 1`) mà code đọc `other.m` thì `AttributeError`.

```python
class PS:
    def __init__(self, t, m):
        self.t, self.m = t, m
    def __add__(self, other):
        t = self.t * other.m + other.t * self.m
        return PS(t, self.m * other.m)
c = PS(1, 2) + PS(1, 3)
print(c.t, c.m)
try:
    PS(1, 2) + 1
except AttributeError as e:
    print("AttributeError:", e)
```

**Kết quả khi chạy:**
```text
5 6
AttributeError: 'int' object has no attribute 'm'
```

**⚠ Dễ sai:**
- Sửa `self.t` rồi `return self`: phép `a + b` làm hỏng luôn `a`.

## `__sub__`: định nghĩa phép `-`
code: `__sub__`, `.__sub__`
muc: 5.3

`__sub__(self, other)` chạy khi gặp `a - b`: Python gọi `a.__sub__(b)`.

**Quy tắc:**
- Thứ tự quan trọng: `a - b` gọi `a.__sub__(b)`, còn `b - a` gọi `b.__sub__(a)`, kết quả khác nhau.
- Trả về object mới, không sửa `self`.
- Không viết `__sub__` thì `a - b` báo `TypeError: unsupported operand type(s) for -`.

```python
class Vec:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __sub__(self, other):
        return Vec(self.x - other.x, self.y - other.y)
    def __str__(self):
        return f"({self.x}, {self.y})"
a, b = Vec(5, 1), Vec(2, 3)
print(a - b, b - a)
```

**Kết quả khi chạy:**
```text
(3, -2) (-3, 2)
```

**⚠ Dễ sai:**
- Viết `other.x - self.x`: đảo dấu toàn bộ kết quả.

## `__mul__`: định nghĩa phép `*`
code: `__mul__`, `.__mul__`
muc: 5.3

`__mul__(self, other)` chạy khi gặp `a * b`: Python gọi `a.__mul__(b)`.

**Quy tắc:**
- `other` có thể là object cùng lớp hoặc một số, tuỳ code bạn viết bên trong.
- `a * 2` gọi `a.__mul__(2)`. Còn `2 * a` thì vế trái là số `2`; int không biết nhân với lớp của bạn, Python thử tiếp `a.__rmul__(2)`, không có thì `TypeError`.
- Trả về object mới.

```python
class Vec:
    def __init__(self, x):
        self.x = x
    def __mul__(self, k):
        return Vec(self.x * k)
print((Vec(3) * 2).x)
try:
    2 * Vec(3)
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
6
TypeError
```

**⚠ Dễ sai:**
- Nhân số phức: (a+bi)(c+di) = (ac - bd) + (ad + bc)i. Hay quên dấu trừ ở phần thực.

## `__truediv__`: định nghĩa phép `/`
code: `__truediv__`, `.__truediv__`, `__floordiv__`
muc: 5.3

`__truediv__(self, other)` chạy khi gặp `a / b`. Phép `//` thì gọi `__floordiv__`.

**Quy tắc:**
- Tên đúng là `__truediv__`. Tên `__div__` là của Python 2, Python 3 không dùng tới.
- `a / b` gọi `a.__truediv__(b)`. `a // b` gọi `a.__floordiv__(b)`.
- Phân số: (a/b) / (c/d) = (a·d) / (b·c), tức nhân với nghịch đảo.

```python
class PS:
    def __init__(self, t, m):
        self.t, self.m = t, m
    def __truediv__(self, o):
        return PS(self.t * o.m, self.m * o.t)
    def __div__(self, o):
        return "không bao giờ chạy"
c = PS(1, 2) / PS(1, 3)
print(c.t, c.m)
```

**Kết quả khi chạy:**
```text
3 2
```

**⚠ Dễ sai:**
- Chia cho phân số có tử bằng 0 sẽ tạo mẫu `0`. Nên `raise ValueError` trong `__init__` khi mẫu bằng 0.

## `__eq__`: định nghĩa phép `==`
code: `__eq__`, `.__eq__`, `__ne__`
muc: 5.3

`__eq__(self, other)` chạy khi gặp `a == b`. Nó quyết định hai object "bằng nhau" theo nghĩa nào.

**Quy tắc:**
- Phải `return True` hoặc `False`.
- Lớp không viết `__eq__` thì `==` giống `is`: chỉ `True` khi là cùng một object.
- `a != b` khi không có `__ne__`: Python gọi `__eq__` rồi đảo kết quả.

```python
class Diem:
    def __init__(self, x):
        self.x = x
class Diem2(Diem):
    def __eq__(self, other):
        return self.x == other.x
print(Diem(1) == Diem(1))
print(Diem2(1) == Diem2(1), Diem2(1) != Diem2(2))
```

**Kết quả khi chạy:**
```text
False
True True
```

**⚠ Dễ sai:**
- Tưởng hai object cùng dữ liệu thì `==` là `True` sẵn. Phải viết `__eq__`.
- Viết `__eq__` mà quên `return`: `a == b` ra `None`.

## `__lt__`, `__gt__`: định nghĩa phép `<` và `>`
code: `__lt__`, `.__lt__`, `__gt__`, `.__gt__`
muc: 5.3

`a < b` gọi `a.__lt__(b)` (lt: less than, nhỏ hơn). `a > b` gọi `a.__gt__(b)` (gt: greater than, lớn hơn).

**Quy tắc:**
- Phải `return True` hoặc `False`.
- Thiếu `__gt__`: Python đảo vế, `a > b` thành `b.__lt__(a)`. Thiếu `__lt__` thì ngược lại.
- Có `__lt__` thì `sorted()`, `min()`, `max()` dùng được với list các object.
- `<=` và `>=` không tự suy ra từ `<` và `==`.

```python
class SP:
    def __init__(self, gia):
        self.gia = gia
    def __lt__(self, other):
        return self.gia < other.gia
a, b = SP(5), SP(9)
print(a < b, b > a, a > b)
print(min([b, a]).gia)
```

**Kết quả khi chạy:**
```text
True True False
5
```

**⚠ Dễ sai:**
- Dùng `<=` khi lớp chỉ có `__lt__` và `__eq__`: `TypeError`. Cần viết thêm `__le__`.

## `__le__`, `__ge__`: định nghĩa phép `<=` và `>=`
code: `__le__`, `.__le__`, `__ge__`, `.__ge__`
muc: 5.3

`a <= b` gọi `a.__le__(b)` (le: less or equal, nhỏ hơn hoặc bằng). `a >= b` gọi `a.__ge__(b)`.

**Quy tắc:**
- Python không ghép `__lt__` với `__eq__` để ra `<=`. Phải tự viết.
- Thiếu `__le__`, Python thử đảo vế: `a <= b` thành `b.__ge__(a)`. Thiếu cả hai thì `TypeError`.
- Tương tự, `a >= b` thiếu `__ge__` thì thành `b.__le__(a)`.

```python
class SP:
    def __init__(self, g):
        self.g = g
    def __lt__(self, o):
        return self.g < o.g
try:
    SP(1) <= SP(2)
except TypeError:
    print("TypeError")
class SP2(SP):
    def __le__(self, o):
        return self.g <= o.g
print(SP2(1) <= SP2(2), SP2(3) >= SP2(2))
```

**Kết quả khi chạy:**
```text
TypeError
True True
```

**⚠ Dễ sai:**
- Nghĩ có `<` và `==` là đủ cho `<=`.

## `__len__`: cho `len(obj)` chạy được
code: `__len__`, `.__len__`
muc: 5.3

`len(obj)` gọi `obj.__len__()`. Bạn viết method này để object của mình có "độ dài".

**Quy tắc:**
- Phải `return` một số nguyên không âm. Trả số thực hay số âm thì lỗi.
- Không có `__len__` thì `len(obj)` báo `TypeError: object of type 'X' has no len()`.
- Object có `__len__` trả `0` được coi là falsy trong `if`.

```python
class Gio:
    def __init__(self):
        self.hang = []
    def __len__(self):
        return len(self.hang)
g = Gio()
print(len(g), bool(g))
g.hang += ["táo", "lê"]
print(len(g), bool(g))
```

**Kết quả khi chạy:**
```text
0 False
2 True
```

**⚠ Dễ sai:**
- Gọi `g.len()`: không có method tên `len`, báo `AttributeError`. Cách gọi đúng là `len(g)`.

## `__iter__`: cho object duyệt được bằng `for`
code: `__iter__`, `.__iter__`
muc: 3.3

`for x in obj` và `iter(obj)` gọi `obj.__iter__()`. Method này phải trả về một iterator (object có `__next__`).

**Quy tắc:**
- Trong lớp iterator tự viết, `__iter__` thường chỉ `return self` ("chính tôi là iterator").
- Cũng có thể `return iter(self.ds)` để mượn iterator của list, hoặc viết thân hàm bằng `yield`.
- `for` chạy thế này: gọi `__iter__` một lần, rồi gọi `__next__` liên tục tới khi gặp `StopIteration`.

```python
class Lop:
    def __init__(self):
        self.ds = ["An", "Bình"]
    def __iter__(self):
        return iter(self.ds)
for ten in Lop():
    print(ten)
print(list(Lop()))
```

**Kết quả khi chạy:**
```text
An
Bình
['An', 'Bình']
```

**⚠ Dễ sai:**
- `__iter__` trả về `self` mà lớp không có `__next__`: `TypeError: iter() returned non-iterator`.
- `return self` thì object chỉ duyệt được một lần, lần hai ra rỗng.

## `__next__`: trả phần tử kế tiếp của iterator
code: `__next__`, `.__next__`
muc: 3.3

`next(it)` gọi `it.__next__()`. Mỗi lần gọi trả một phần tử. Hết phần tử thì phải `raise StopIteration`.

**Quy tắc:**
- Lưu vị trí hiện tại trong thuộc tính (ví dụ `self.i`), mỗi lần gọi tăng lên.
- Hết dữ liệu: `raise StopIteration`. `for` và `list()` bắt lỗi này để dừng.
- Lớp có cả `__iter__` (trả `self`) và `__next__` là một iterator.

```python
class Dem:
    def __init__(self, n):
        self.i, self.n = 0, n
    def __iter__(self):
        return self
    def __next__(self):
        if self.i >= self.n:
            raise StopIteration
        self.i += 1
        return self.i
d = Dem(3)
print(next(d), list(d), list(d))
```

**Kết quả khi chạy:**
```text
1 [2, 3] []
```

**⚠ Dễ sai:**
- Quên `raise StopIteration` (hoặc viết `return None`): `for` chạy mãi.
- `list(d)` lần hai ra `[]`: `self.i` đã chạm `self.n`, muốn duyệt lại phải tạo object mới.

## `@abstractmethod`: method lớp con bắt buộc phải viết
code: `abstractmethod`
text: lớp trừu tượng; abstract class
muc: 5.2

`@abstractmethod` (lấy từ module `abc`) đánh dấu một method chỉ khai báo tên, lớp con bắt buộc phải viết lại. Lớp chứa nó (kế thừa `ABC`) là lớp trừu tượng: không tạo object trực tiếp được.

**Quy tắc:**
- Cần `from abc import ABC, abstractmethod` và lớp cha viết `class Hinh(ABC):`.
- Tạo object của lớp còn method trừu tượng chưa viết: `TypeError`.
- Lớp con ghi đè đủ mọi method trừu tượng thì tạo object bình thường.

```python
from abc import ABC, abstractmethod
class Hinh(ABC):
    @abstractmethod
    def dien_tich(self):
        pass
class Vuong(Hinh):
    def dien_tich(self):
        return 4
print(Vuong().dien_tich())
try:
    Hinh()
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
4
TypeError
```

**⚠ Dễ sai:**
- Quên kế thừa `ABC`: `@abstractmethod` không có tác dụng, `Hinh()` vẫn tạo được.

## `@classmethod`: method nhận lớp thay vì object
code: `classmethod`, `cls`
muc: 5.1

`@classmethod` đặt trên một method làm tham số đầu nhận chính lớp (quen đặt tên `cls`) thay vì object. Hay dùng để viết thêm cách tạo object, ví dụ tạo từ một dòng CSV.

**Quy tắc:**
- Gọi qua lớp `Lop.m(...)` hoặc qua object. Python tự đưa lớp vào `cls`.
- `cls(...)` trong method giống `Lop(...)`: tạo object mới.
- `cls` chỉ là tên quen dùng, giống `self`.

```python
class Tram:
    def __init__(self, ma, pm):
        self.ma, self.pm = ma, pm
    @classmethod
    def tu_chuoi(cls, dong):
        ma, pm = dong.split(",")
        return cls(ma, float(pm))
t = Tram.tu_chuoi("A01,32.5")
print(t.ma, t.pm)
```

**Kết quả khi chạy:**
```text
A01 32.5
```

**⚠ Dễ sai:**
- Quên `cls` trong ngoặc: gọi báo `TypeError`, giống quên `self`.

## `@staticmethod`: hàm thường đặt trong class
code: `staticmethod`
muc: 5.1

`@staticmethod` biến method thành hàm bình thường nằm trong class: không nhận `self`, không nhận `cls`.

**Quy tắc:**
- Gọi qua lớp (`Lop.f(x)`) hoặc qua object (`obj.f(x)`). Python không tự truyền gì thêm.
- Dùng cho hàm tiện ích liên quan tới lớp nhưng không cần dữ liệu của object.

```python
class PM:
    @staticmethod
    def hop_le(v):
        return 0 <= v <= 500
print(PM.hop_le(30), PM().hop_le(-1))
```

**Kết quả khi chạy:**
```text
True False
```

**⚠ Dễ sai:**
- Viết `def hop_le(self, v)` dưới `@staticmethod`: `self` thành tham số thường, gọi `PM.hop_le(30)` thiếu đối số nên `TypeError`.

## `hasattr()`: object có thuộc tính này không
code: `hasattr`
muc: 5.1

`hasattr(obj, "ten")` trả `True` nếu đọc `obj.ten` được, `False` nếu không.

**Quy tắc:**
- Tên thuộc tính truyền dạng chuỗi, có dấu nháy.
- Tìm như khi đọc `obj.ten`: trong object, rồi lớp, rồi lớp cha. Method cũng tính.

```python
class A:
    loai = "x"
    def __init__(self):
        self.v = 1
a = A()
print(hasattr(a, "v"), hasattr(a, "loai"))
print(hasattr(a, "w"), hasattr([], "append"))
```

**Kết quả khi chạy:**
```text
True True
False True
```

**⚠ Dễ sai:**
- Viết `hasattr(a, v)` không có nháy: Python đi tìm biến tên `v`, thường báo `NameError`.

## `issubclass()`: lớp này có phải lớp con của lớp kia
code: `issubclass`
muc: 5.2

`issubclass(Con, Cha)` trả `True` nếu `Con` là `Cha` hoặc kế thừa `Cha` (trực tiếp hay qua nhiều tầng).

**Quy tắc:**
- Cả hai đối số đều là lớp, không phải object. Với object thì dùng `isinstance`.
- Một lớp được tính là lớp con của chính nó.
- Mọi lớp đều là lớp con của `object`.

```python
class Shape: pass
class Rect(Shape): pass
class Square(Rect): pass
print(issubclass(Square, Shape), issubclass(Shape, Rect))
print(issubclass(Rect, Rect), issubclass(Rect, object))
try:
    issubclass(Square(), Shape)
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
True False
True True
TypeError
```

**⚠ Dễ sai:**
- Truyền object vào chỗ lớp (`issubclass(Square(), Shape)`): `TypeError`.

## `try`: chạy thử một đoạn code có thể lỗi
code: `try`
text: bắt lỗi; xử lý ngoại lệ
muc: 5.1

`try:` mở một khối code "chạy thử". Nếu trong khối có lỗi, Python bỏ phần còn lại của khối và nhảy sang `except` phù hợp, thay vì dừng chương trình.

**Quy tắc:**
- Chạy `try` từ trên xuống. Gặp lỗi ở dòng nào thì các dòng sau trong `try` bị bỏ qua.
- Python xét các `except` từ trên xuống, chạy khối đầu tiên khớp loại lỗi. Không khớp khối nào thì lỗi vẫn làm dừng chương trình.
- `else:` (nếu có) chạy khi `try` không lỗi. `finally:` luôn chạy.
- `try` phải đi kèm ít nhất một `except` hoặc `finally`.

```python
for s in ["4", "x", "0"]:
    try:
        n = int(s)
        print(10 / n)
    except ValueError:
        print("không phải số")
    except ZeroDivisionError:
        print("chia cho 0")
```

**Kết quả khi chạy:**
```text
2.5
không phải số
chia cho 0
```

**⚠ Dễ sai:**
- Tưởng các dòng sau dòng lỗi trong `try` vẫn chạy. Với `"x"`, dòng `print(10 / n)` bị bỏ.
- Bọc quá nhiều code trong một `try`: khó biết dòng nào gây lỗi.

## `except`: khối xử lý khi bắt được lỗi
code: `except`
muc: 5.1

`except LoaiLoi:` chạy khi khối `try` phía trên gặp lỗi thuộc loại đó (hoặc lớp con của nó).

**Quy tắc:**
- `except ValueError:` chỉ bắt `ValueError` (và lớp con). Lỗi loại khác đi tiếp ra ngoài.
- Bắt nhiều loại một lúc: `except (ValueError, TypeError):`.
- `except Exception:` bắt gần như mọi lỗi. `except:` để trống bắt tất cả, không nên dùng.
- Xét từ trên xuống, chỉ chạy một khối. Đặt lỗi cụ thể trước, `Exception` sau cùng.

```python
def thu(x):
    try:
        return [1, 2][x]
    except (IndexError, TypeError) as e:
        return type(e).__name__
print(thu(1), thu(5), thu("a"))
```

**Kết quả khi chạy:**
```text
2 IndexError TypeError
```

**⚠ Dễ sai:**
- Đặt `except Exception:` lên đầu: các `except` cụ thể bên dưới không bao giờ chạy.

## `as e`: đặt tên cho lỗi vừa bắt
code: `as e`, `as ex`, `as err`
muc: 5.1

Trong `except ValueError as e:`, `e` là object lỗi vừa bắt được. `as` gắn tên cho nó để bạn in ra hoặc xem.

**Quy tắc:**
- `e` là tên tự đặt (`ex`, `err` cũng được). `except` và `as` là từ khoá.
- `print(e)` in thông điệp lỗi (chuỗi viết trong `ValueError("...")`). `type(e).__name__` cho tên loại lỗi.
- Khối `except` chạy xong thì Python xoá tên `e`.

```python
try:
    int("abc")
except ValueError as e:
    print(type(e).__name__)
    print(e)
try:
    print(e)
except NameError:
    print("NameError")
```

**Kết quả khi chạy:**
```text
ValueError
invalid literal for int() with base 10: 'abc'
NameError
```

**⚠ Dễ sai:**
- Dùng `e` sau khối `except`: `NameError`. Cần giữ lại thì gán sang tên khác trong khối, ví dụ `loi = e`.

## `raise`: chủ động báo lỗi
code: `raise`
muc: 5.1

`raise LoaiLoi("thông điệp")` dừng hàm ngay tại đó và ném lỗi ra ngoài. Dùng khi đầu vào sai (mẫu số bằng 0, lương âm).

**Quy tắc:**
- Các dòng sau `raise` không chạy. Nếu đang trong `__init__` thì object không được tạo.
- Lỗi đi ngược ra nơi gọi, tới khi gặp `try/except` phù hợp. Không có thì chương trình dừng.
- Chuỗi trong ngoặc là thứ `print(e)` in ra.
- `raise` để trống trong khối `except` ném lại đúng lỗi vừa bắt.

```python
def chia(a, b):
    if b == 0:
        raise ValueError("b phải khác 0")
    print("dòng này không chạy khi b = 0")
    return a / b
try:
    chia(1, 0)
except ValueError as e:
    print("ValueError:", e)
```

**Kết quả khi chạy:**
```text
ValueError: b phải khác 0
```

**⚠ Dễ sai:**
- Viết `return ValueError("...")`: chỉ trả về một object lỗi như giá trị thường, không báo lỗi gì.

## `finally`: khối luôn chạy, lỗi hay không
code: `finally`
muc: 5.1

`finally:` đặt cuối cụm `try/except`. Khối này chạy trong mọi trường hợp: không lỗi, có lỗi đã bắt, có lỗi chưa bắt, kể cả khi `try` đã `return`.

**Quy tắc:**
- Thứ tự: `try`, rồi `except` (nếu có lỗi khớp) hoặc `else` (nếu không lỗi), cuối cùng `finally`.
- Lỗi chưa bắt: `finally` chạy xong rồi lỗi mới đi tiếp ra ngoài.
- Dùng để dọn dẹp: đóng file, in "xong".

```python
def f(x):
    try:
        return 10 // x
    except ZeroDivisionError:
        return "lỗi"
    finally:
        print("finally", x)
print(f(2))
print(f(0))
```

**Kết quả khi chạy:**
```text
finally 2
5
finally 0
lỗi
```

**⚠ Dễ sai:**
- Tưởng có `return` trong `try` thì `finally` bị bỏ qua. Nó vẫn chạy trước khi hàm trả về, nên `finally 2` in trước `5`.

## `Exception`: lớp cha của hầu hết các lỗi
code: `Exception`
text: exception
muc: 5.1

Exception (ngoại lệ) là lỗi xảy ra lúc chương trình đang chạy. Mỗi loại lỗi là một class, và `Exception` là lớp cha chung của `ValueError`, `TypeError`, `KeyError`...

**Quy tắc:**
- `except Exception as e:` bắt mọi lỗi thông thường, vì lỗi nào cũng là lớp con của nó.
- Bắt lớp cha thì bắt luôn lớp con: `except LookupError` bắt cả `KeyError` lẫn `IndexError`.
- Tự tạo lỗi riêng: `class LoiDuLieu(Exception): pass`, rồi `raise LoiDuLieu("...")`.

```python
class LoiDuLieu(Exception):
    pass
for loi in [KeyError("k"), LoiDuLieu("sai")]:
    try:
        raise loi
    except Exception as e:
        print(type(e).__name__, isinstance(e, Exception))
```

**Kết quả khi chạy:**
```text
KeyError True
LoiDuLieu True
```

**⚠ Dễ sai:**
- Chỗ nào cũng `except Exception`: che luôn lỗi do chính code mình viết sai, rất khó tìm.

## `TypeError`: sai kiểu dữ liệu cho thao tác
code: `TypeError`
muc: 4.3

`TypeError` xảy ra khi một thao tác nhận giá trị sai kiểu: cộng chuỗi với số, gọi thứ không phải hàm, truyền sai số đối số...

| Thấy thông điệp | Nghĩa là gì |
|---|---|
| `unsupported operand type(s)` | toán tử không dùng được cho hai kiểu này |
| `can only concatenate str (not "int") to str` | nối chuỗi với số |
| `'int' object is not callable` | gọi `()` lên thứ không phải hàm |
| `takes 1 positional argument but 2 were given` | sai số đối số (hay do quên `self`) |
| `does not support item assignment` | gán vào ô của chuỗi, tuple |
| `unhashable type: 'list'` | dùng list làm key dict, phần tử set |

```python
try:
    "Tuổi: " + 20
except TypeError as e:
    print("TypeError:", e)
print("Tuổi: " + str(20))
```

**Kết quả khi chạy:**
```text
TypeError: can only concatenate str (not "int") to str
Tuổi: 20
```

**⚠ Dễ sai:**
- Nhầm với `ValueError`. Sai kiểu là `TypeError` (`int([1])`). Đúng kiểu mà giá trị không dùng được là `ValueError` (`int("abc")`).

## `ValueError`: đúng kiểu nhưng giá trị không hợp lệ
code: `ValueError`
muc: 1.4

`ValueError` xảy ra khi hàm nhận đúng kiểu dữ liệu nhưng giá trị không dùng được.

**Quy tắc:**
- Hay gặp: `int("abc")`, `float("")`, `L.remove(x)` hay `L.index(x)` khi `x` không có, unpack sai số lượng (`a, b = [1, 2, 3]`).
- Cũng là lỗi bạn hay tự `raise` khi kiểm tra đầu vào: `raise ValueError("Mẫu số phải khác 0")`.

```python
try:
    int("3.5")
except ValueError as e:
    print("1.", e)
try:
    a, b = [1, 2, 3]
except ValueError as e:
    print("2.", e)
print(int(float("3.5")))
```

**Kết quả khi chạy:**
```text
1. invalid literal for int() with base 10: '3.5'
2. too many values to unpack (expected 2)
3
```

**⚠ Dễ sai:**
- `int("3.5")` lỗi dù chuỗi trông như số: `int` chỉ nhận chuỗi số nguyên. Đổi qua `float` trước.

## `KeyError`: dict không có key này
code: `KeyError`
muc: 1.3

`KeyError` xảy ra khi đọc `D[key]` mà `key` không có trong dict. Cũng gặp với `S.remove(x)` của set và `D.pop(key)` khi không có.

**Quy tắc:**
- Gán `D[key] = v` không bao giờ lỗi: key chưa có thì thêm. Chỉ đọc mới lỗi.
- Cách an toàn: `D.get(key, mặc_định)` hoặc kiểm tra `if key in D:` trước.
- Thông điệp lỗi chính là key bị thiếu, ví dụ `KeyError: 'b'`.

```python
D = {"a": 1}
try:
    D["b"] += 1
except KeyError as e:
    print("KeyError:", e)
D["b"] = D.get("b", 0) + 1
print(D)
```

**Kết quả khi chạy:**
```text
KeyError: 'b'
{'a': 1, 'b': 1}
```

**⚠ Dễ sai:**
- Đếm tần suất bằng `freq[ch] += 1` ngay từ đầu: `+=` phải đọc `freq[ch]` trước, lần đầu gặp `ch` là lỗi.

## `IndexError`: chỉ số vượt ra ngoài list, chuỗi
code: `IndexError`
muc: 1.3

`IndexError` xảy ra khi lấy `L[i]` mà `i` không nằm trong khoảng hợp lệ. Cũng gặp khi `pop()` một list rỗng.

**Quy tắc:**
- List có `n` phần tử thì chỉ số hợp lệ là `0` tới `n - 1`, hoặc `-n` tới `-1`.
- Slicing không bao giờ báo `IndexError`: `L[1:100]` chỉ lấy tới hết.

```python
L = [10, 20, 30]
print(L[-3], L[1:100])
try:
    print(L[3])
except IndexError as e:
    print("IndexError:", e)
```

**Kết quả khi chạy:**
```text
10 [20, 30]
IndexError: list index out of range
```

**⚠ Dễ sai:**
- Lấy `L[len(L)]` để có phần tử cuối: phần tử cuối là `L[len(L) - 1]` hay `L[-1]`.

## `AttributeError`: object không có thuộc tính, method này
code: `AttributeError`
muc: 5.1

`AttributeError` xảy ra khi viết `obj.ten` mà `obj` không có `ten` (trong object, lớp lẫn lớp cha đều không có).

**Quy tắc:**
- Hay gặp: gọi method của kiểu khác (`(1, 2).append(3)`), quên `self.` khi gán trong `__init__`, lớp con quên `super().__init__`, đọc `obj.__x` từ ngoài class.
- Thông điệp cho biết kiểu object và tên bị thiếu.
- Hay gặp ở `None`: gán kết quả của hàm trả về `None` rồi gọi method lên nó.

```python
L = [3, 1, 2].sort()
try:
    L.append(4)
except AttributeError as e:
    print("AttributeError:", e)
```

**Kết quả khi chạy:**
```text
AttributeError: 'NoneType' object has no attribute 'append'
```

**⚠ Dễ sai:**
- Lỗi báo ở dòng đọc thuộc tính, nhưng nguyên nhân thường nằm ở chỗ khác: `__init__`, hoặc dòng gán ra `None` (ở đây là `.sort()`).

## `NameError`: tên chưa được định nghĩa
code: `NameError`
muc: 4.5

`NameError` xảy ra khi Python tìm một tên theo LEGB mà không thấy ở tầng nào.

**Quy tắc:**
- Hay gặp: gõ sai tên, dùng biến trước khi gán, đọc biến local của hàm từ bên ngoài, quên `import`, quên `self.` khi gọi method khác trong class, quên dấu nháy (`print(hello)`).
- `UnboundLocalError` là trường hợp riêng của nó: tên là local của hàm nhưng chưa có giá trị.

```python
def f():
    ket_qua = 5
f()
try:
    print(ket_qua)
except NameError as e:
    print("NameError:", e)
```

**Kết quả khi chạy:**
```text
NameError: name 'ket_qua' is not defined
```

**⚠ Dễ sai:**
- Gọi `strip(s)` thay vì `s.strip()`: Python tìm một hàm đứng riêng tên `strip`, không có, nên `NameError`.

## `ZeroDivisionError`: chia cho 0
code: `ZeroDivisionError`
muc: 1.5

`ZeroDivisionError` xảy ra khi chia `/`, chia nguyên `//` hoặc lấy dư `%` với số chia bằng `0`.

**Quy tắc:**
- Hay gặp khi tính trung bình của list rỗng: `sum(L) / len(L)` với `len(L)` là `0`.
- Mảng NumPy chia `/` cho 0 không báo lỗi này mà ra `inf` hoặc `nan` kèm cảnh báo.

```python
L = []
try:
    tb = sum(L) / len(L)
except ZeroDivisionError as e:
    print("ZeroDivisionError:", e)
tb = sum(L) / len(L) if L else 0
print(tb)
```

**Kết quả khi chạy:**
```text
ZeroDivisionError: division by zero
0
```

**⚠ Dễ sai:**
- Quên kiểm tra list rỗng trước khi chia.

## `RecursionError`: hàm tự gọi mình quá nhiều tầng
code: `RecursionError`
muc: 5.4

`RecursionError` xảy ra khi một hàm gọi lại chính nó quá giới hạn (mặc định khoảng 1000 tầng lồng nhau).

**Quy tắc:**
- Hay gặp trong OOP: method ghi đè gọi `self.ten()` thay vì `super().ten()`; setter viết `self.x = v` thay vì `self.__x = v`.
- `self.ten()` tìm method theo lớp của object, nên gặp lại đúng hàm đang chạy. `super().ten()` bắt đầu tìm từ lớp cha.
- Hàm đệ quy thiếu điều kiện dừng cũng gây lỗi này.

```python
class A:
    def chao(self):
        return "A"
class B(A):
    def chao(self):
        return self.chao() + "B"
class C(A):
    def chao(self):
        return super().chao() + "C"
try:
    B().chao()
except RecursionError:
    print("RecursionError")
print(C().chao())
```

**Kết quả khi chạy:**
```text
RecursionError
AC
```

**⚠ Dễ sai:**
- Thấy `RecursionError` thì tìm chỗ method gọi lại chính tên của nó qua `self.`.

## `SyntaxError`: code viết sai cú pháp
code: `SyntaxError`
muc: 1.4

`SyntaxError` báo khi Python đọc code và thấy viết sai luật của ngôn ngữ. Lỗi xảy ra trước khi chạy dòng nào, nên cả file không chạy.

**Quy tắc:**
- Hay gặp: thiếu `:` sau `if`, `def`, `class`; thiếu ngoặc đóng; viết `=` trong `if` thay cho `==`; hai dấu `*` trong một vế trái unpack; `nonlocal` không có hàm bao ngoài.
- `try/except` trong cùng file không bắt được, vì file không chạy tới đó. Ví dụ dưới dùng `compile` để bắt Python đọc thử một đoạn code.

```python
try:
    compile("if x = 1:\n    pass", "bai", "exec")
except SyntaxError:
    print("SyntaxError")
try:
    compile("a, *b, *c = [1, 2, 3]", "bai", "exec")
except SyntaxError as e:
    print("SyntaxError:", e.msg)
```

**Kết quả khi chạy:**
```text
SyntaxError
SyntaxError: multiple starred expressions in assignment
```

**⚠ Dễ sai:**
- Thụt lề sai báo `IndentationError`, đó là một lớp con của `SyntaxError`.

## `FileNotFoundError`: không tìm thấy file
code: `FileNotFoundError`
muc: 7.2

`FileNotFoundError` xảy ra khi mở hoặc đọc một file (`open(...)`, `pd.read_csv(...)`) theo đường dẫn không tồn tại.

**Quy tắc:**
- Đường dẫn không có ổ đĩa (`"data.csv"`) được tính từ thư mục đang chạy chương trình, không phải thư mục chứa file code.
- `e.filename` cho biết đường dẫn Python đã thử mở.

```python
try:
    open("khong_co_file_nay.csv")
except FileNotFoundError as e:
    print("FileNotFoundError:", e.filename)
```

**Kết quả khi chạy:**
```text
FileNotFoundError: khong_co_file_nay.csv
```

**⚠ Dễ sai:**
- Gõ sai tên file hoặc đuôi (`.CSV` khác `.csv` trên một số máy), hoặc chạy chương trình từ thư mục khác.

## traceback: cách đọc thông báo lỗi
text: traceback; thông báo lỗi
muc: 5.1

Traceback là đoạn chữ Python in ra khi chương trình dừng vì lỗi. Nó cho biết lỗi gì, ở dòng nào, và chuỗi lời gọi hàm dẫn tới đó.

**Quy tắc:**
- Đọc từ dưới lên. Dòng cuối là quan trọng nhất: `TênLỗi: thông điệp`.
- Các cặp dòng `File "...", line N, in tên_hàm` phía trên là đường đi, dòng gần cuối nhất là nơi lỗi thật sự xảy ra.
- Tên lỗi cho biết loại vấn đề: `TypeError` sai kiểu, `ValueError` sai giá trị, `KeyError` thiếu key, `NameError` thiếu tên.

```text
Traceback (most recent call last):
  File "bai.py", line 4, in <module>
    print(tb([]))
  File "bai.py", line 2, in tb
    return sum(L) / len(L)
ZeroDivisionError: division by zero
```

Đọc: lỗi chia cho 0 ở dòng 2, trong hàm `tb`, được gọi từ dòng 4.

**⚠ Dễ sai:**
- Chỉ nhìn dòng đầu `Traceback ...` rồi bỏ qua. Thông tin cần nằm ở dòng cuối.
