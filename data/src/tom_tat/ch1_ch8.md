## 1. Giới thiệu – Python cơ bản

Nền cho mọi câu trong đề: toán tử, vòng lặp, năm kiểu dữ liệu và method của chúng. Thi viết tay nên phải nhớ đúng **tên method** và **nó trả về gì**.

### 1.1 Biến, toán tử ⭐

Dễ mất điểm nhất là ba phép chia `/`, `//`, `%`, nhất là với số âm.

```python
print(6 / 2, 7 / 2)          # → 3.0 3.5
print(7 // 2, -7 // 2)       # → 3 -4
print(7 % 3, -7 % 3, 7 % -3) # → 1 2 -2
print(7.0 // 2)              # → 3.0
print(2 ** 10, -2 ** 2, (-2) ** 2)   # → 1024 -4 4
print(3 == 3.0, "ab" * 3, [0] * 3)   # → True ababab [0, 0, 0]
print("a" in "banana", 3 not in [1, 2, 3])   # → True False
print(0 or 5, 2 and 5, 3 and 0, "" or "x")   # → 5 5 0 x
print(not 0, True or 1 / 0)  # → True True
```

- `/` luôn ra **số thực**. `//` chia rồi **làm tròn xuống**: -3.5 xuống -4.
- `a % b` là phần dư, tính bằng `a - b * (a // b)`. Dấu của kết quả **theo số chia `b`** (hoặc bằng 0).
- Luôn đúng: `a == b * (a // b) + a % b`. Nhớ câu này là suy ra được cả hai phép.
- `//` và `%`: hai số int thì ra int, có một số float thì ra float.
- `n % 2 == 0` nghĩa là `n` chẵn.
- `**` là luỹ thừa, tính **trước dấu trừ** đứng đầu: `-2 ** 2` là `-(2 ** 2)`.
- `==` so giá trị, nên int và float vẫn bằng nhau được. `*` với chuỗi/list là lặp lại.

#### `and`, `or`, `not` trả về gì

- `and` cần cả hai vế đúng, `or` cần một vế đúng, `not` đảo ngược.
- Giá trị tính là **sai**: `False`, `None`, `0`, `0.0`, `""`, `[]`, `()`, `{}`, `set()`. Còn lại đều **đúng**.
- `x or y`: `x` đúng thì trả về `x`, không thì trả về `y`.
- `x and y`: `x` sai thì trả về `x`, không thì trả về `y`.
- Vế đầu đủ quyết định thì vế sau **không được tính** (short-circuit). Vì vậy `True or 1 / 0` không lỗi.
- `not` luôn ra `True` hoặc `False`.

**Dễ sai:**
- `-7 // 2` là `-4`, không phải `-3`. `6 / 2` là `3.0`, không phải `3`.
- `^` là XOR, không phải luỹ thừa.
- `0 or 5` ra `5`, không ra `True`.

### 1.2 if / for / while / enumerate ⭐

`if` rẽ nhánh, `for` lặp qua từng phần tử, `while` lặp khi điều kiện **còn đúng**, `enumerate` cho thêm số thứ tự.

#### `range`: không bao giờ lấy điểm dừng

```python
print(list(range(5)))            # → [0, 1, 2, 3, 4]
print(list(range(2, 8, 2)))      # → [2, 4, 6]
print(list(range(10, 0, -3)))    # → [10, 7, 4, 1]
print(list(range(5, 0, -1)))     # → [5, 4, 3, 2, 1]
print(list(range(5, 0)))         # → []
print(range(5))                  # → range(0, 5)
```

- `range(start, stop, step)`: mặc định `start` là 0, `step` là 1.
- Bước dương thì dừng khi số `>= stop`. Bước âm thì dừng khi số `<= stop`.
- Đếm lùi phải ghi **bước âm**, thiếu thì ra dãy rỗng.
- `range(n)` có đúng `n` số. `range(len(L))` cho đúng các chỉ số của `L`.
- `range` không phải list: muốn thấy các số thì bọc `list(...)` hoặc duyệt bằng `for`.

#### Rẽ nhánh và vòng lặp

```python
x = 15
if x > 10:
    print("lớn")                 # → lớn
elif x > 5:
    print("vừa")                 # cũng đúng nhưng không được xét
else:
    print("nhỏ")
if x > 5:                        # đảo thứ tự điều kiện: đổi kết quả
    print("vừa")                 # → vừa
elif x > 10:
    print("lớn")

pm25 = 35
label = "High" if pm25 > 35 else "Normal"   # toán tử 3 ngôi
print(label)                     # → Normal

for i in range(6):
    if i == 2:
        continue                 # bỏ lượt này
    if i == 4:
        break                    # thoát hẳn vòng lặp
    print(i)
# → 0
# → 1
# → 3

n = 0
while n < 3:
    n += 1
print(n)                         # → 3
for i in range(3):
    print(i, end="-")            # không xuống dòng
print("hết")                     # → 0-1-2-hết
```

- `if/elif/else` xét từ trên xuống, chạy nhánh đúng **đầu tiên** rồi bỏ các nhánh còn lại.
- `while` kiểm điều kiện **trước** mỗi lượt. Quên `n += 1` thì lặp mãi.
- `print` tự xuống dòng. `end=" "` thay xuống dòng bằng dấu cách. `print()` trống chỉ xuống dòng.
- `pass` là "không làm gì", dùng khi cú pháp bắt có khối lệnh.

#### `enumerate`

```python
fruits = ["cam", "táo"]
for idx, f in enumerate(fruits):
    print(idx, f)
# → 0 cam
# → 1 táo
for idx, f in enumerate(fruits, start=1):
    print(idx, f)
# → 1 cam
# → 2 táo
```

- Mỗi lượt cho một cặp `(số thứ tự, phần tử)`. Biến đứng **trước** nhận số thứ tự, dù đặt tên gì.
- Viết `for f, idx in enumerate(...)` thì `f` là số, `idx` là phần tử.

**Dễ sai:**
- Quên dấu `:` cuối dòng `if`, `elif`, `else`, `for`, `while`, `def`, `class`.
- Các dòng cùng một khối phải thụt lề **bằng nhau** (quy ước 4 dấu cách).
- `continue` bỏ **một lượt**, `break` bỏ **cả vòng lặp**.

### 1.3 Các kiểu dữ liệu ⭐

| Kiểu | Ví dụ | Có thứ tự? | Sửa được (mutable)? | Trùng lặp? |
|---|---|---|---|---|
| `str` | `"abc"` | Có | **Không** | Có |
| `list` | `[1, 2, 2]` | Có | **Có** | Có |
| `tuple` | `(1, 2)`, `(1,)` | Có | **Không** | Có |
| `set` | `{1, 2}`, `set()` | **Không** | **Có** | **Không** |
| `dict` | `{"a": 1}` | Có (theo thứ tự thêm) | **Có** | key không trùng |

```python
print(type((5)), type((5,)))     # → <class 'int'> <class 'tuple'>
print(type({}), type(set()))     # → <class 'dict'> <class 'set'>
t = 1, 2, 3                      # không ngoặc vẫn là tuple
print(t, type(()))               # → (1, 2, 3) <class 'tuple'>
```

- **Dấu phẩy** tạo ra tuple, không phải ngoặc. Ngoại lệ: `()` là tuple rỗng.
- `{}` là **dict rỗng**. Set rỗng phải viết `set()`.
- `str`, `list`, `tuple` lấy phần tử bằng vị trí `x[0]`. Dict lấy bằng **key**. Set không lấy được bằng vị trí.
- Mutable: sửa ngay trên object. Immutable: "sửa" là tạo object mới, cái cũ giữ nguyên.
- `type(x)` cho biết kiểu của `x`.
- **Hàm** viết `len(s)`, `sorted(L)`. **Method** viết `s.strip()`, `L.append(5)`. Viết `strip(s)` hay `append(L, 5)` thì lỗi `NameError`.
- **Mẹo nhớ:** method của chuỗi **trả về chuỗi mới**. Phần lớn method của list/dict/set **sửa tại chỗ và trả về `None`**.

#### String ⭐

Chuỗi không sửa được: `t[0] = "J"` lỗi `TypeError`. Muốn đổi thì tạo chuỗi mới và gán lại.

| Method | Trả về |
|---|---|
| `s.strip()`, `lstrip()`, `rstrip()` | bỏ khoảng trắng (cả tab, xuống dòng) ở hai đầu, bên trái, bên phải |
| `s.strip("xy")` | bỏ mọi ký tự `x`, `y` ở hai đầu, thứ tự nào cũng được |
| `s.lower()`, `s.upper()` | chữ thường, chữ HOA (không xoá dấu cách) |
| `s.split(",")` | list, cắt tại **từng** dấu phẩy |
| `s.split()` | list các từ, tự bỏ khoảng trắng thừa |
| `"-".join(L)` | nối list chuỗi thành một chuỗi (có số thì `str()` trước) |
| `s.replace(cũ, mới)` | thay **tất cả**; thêm số `1` ở cuối thì chỉ thay 1 lần |
| `s.find(x)` | vị trí đầu tiên, không có thì **-1** |
| `s.index(x)` | như `find`, không có thì lỗi `ValueError` |
| `s.count(x)` | số lần xuất hiện |
| `s.startswith(x)`, `s.endswith(x)` | True/False |
| `s.isdigit()` | True nếu **chỉ gồm chữ số** |

```python
s = "  Hi, Py "
print([s.strip(), s.lstrip(), s.rstrip()])   # → ['Hi, Py', 'Hi, Py ', '  Hi, Py']
print([s.lower(), s.upper()])                # → ['  hi, py ', '  HI, PY ']
print("xyabcyx".strip("xy"))                 # → abc
print("a,b,c".split(","), "oreo, 2.8".split(","))   # → ['a', 'b', 'c'] ['oreo', ' 2.8']
print("a  b".split(), "a  b".split(" "))     # → ['a', 'b'] ['a', '', 'b']
print("-".join(["1", "2"]))                  # → 1-2
b = "banana"
print(b.replace("a", "o"), b.replace("a", "o", 1))  # → bonono bonana
print(b.find("n"), b.find("x"), b.count("a"))       # → 2 -1 3
print("abc".startswith("ab"), "abc".endswith("x"))  # → True False
print("123".isdigit(), "12.5".isdigit(), "-5".isdigit())   # → True False False
try:
    b.index("x")
except ValueError:
    print("ValueError")                      # → ValueError
try:
    "-".join([1, 2])                         # phần tử phải là chuỗi
except TypeError:
    print("TypeError")                       # → TypeError
```

**Lát cắt** `t[a:b:c]`: từ `a`, mỗi lần nhảy `c`, **dừng trước `b`**. Dùng cho cả list và tuple.

```python
t = "Python"                     # chỉ số 0..5, hoặc -6..-1
print(len(t), t[0], t[-1])       # → 6 P n
print(t[1:4], t[:2], t[-3:])     # → yth Py hon
print(t[::-1], t[::2])           # → nohtyP Pto
print(t[1:100])                  # → ython
try:
    t[10]
except IndexError:
    print("IndexError")          # → IndexError
t = "J" + t[1:]
print(t)                         # → Jython
```

- Bỏ trống `a` là từ đầu, bỏ trống `b` là tới hết, bỏ trống `c` là bước 1. Nếu `c` âm thì đi ngược từ cuối về đầu.
- Lát cắt vượt độ dài thì **không lỗi**. Lấy một chỉ số không có thì lỗi `IndexError`.
- So không phân biệt hoa thường: `name.lower() == "an"`.

**Dễ sai:**
- Gọi `s.strip()` xong tưởng `s` đã đổi. Phải viết `s = s.strip()`.
- `["a", "b"].join("-")` là sai. Đúng: `"-".join(["a", "b"])`.
- `split` ra **chuỗi**. Muốn tính phải đổi `int(...)`, `float(...)` (dấu cách ở đầu như `' 2.8'` vẫn đổi được, nhưng so sánh chuỗi thì sai).

#### List ⭐

| Lệnh | Làm gì | Trả về |
|---|---|---|
| `L.append(x)` | thêm **một** phần tử vào cuối | `None` |
| `L.insert(i, x)` | chèn vào vị trí `i`, phần tử sau lùi lại | `None` |
| `L.extend(L2)`, `L += L2` | thêm **từng** phần tử của `L2` | `None` (`extend`) |
| `L.pop()`, `L.pop(i)` | xoá phần tử cuối, hoặc ở **vị trí** `i` | phần tử bị xoá |
| `L.remove(x)` | xoá **giá trị** `x` đầu tiên | `None` |
| `L.index(x)`, `L.count(x)` | tìm vị trí đầu tiên, đếm | số nguyên |
| `L.sort()`, `L.sort(reverse=True)` | xếp tăng, giảm **tại chỗ** | `None` |
| `L.reverse()` | đảo thứ tự đang có, tại chỗ | `None` |
| `sorted(L)`, `L[::-1]`, `L + [x]` | `L` **không đổi** | list **mới** |

```python
L = [3, 1, 4, 1, 5]
L.append(9)
L.insert(0, 7)
L.extend([2, 6])
print(L)                         # → [7, 3, 1, 4, 1, 5, 9, 2, 6]
print(L.pop(), L.pop(0))         # → 6 7
L.remove(1)                      # chỉ xoá số 1 đầu tiên
print(L, L.index(5), L.count(1)) # → [3, 4, 1, 5, 9, 2] 3 1
print(sorted(L), L)              # → [1, 2, 3, 4, 5, 9] [3, 4, 1, 5, 9, 2]
print(L.sort(reverse=True), L)   # → None [9, 5, 4, 3, 2, 1]
L.reverse()
print(L[1:3], L[::2], L[-2:])    # → [2, 3] [1, 3, 5] [5, 9]

a = [3, 1]
a.append([2, 6])                 # cả list thành 1 phần tử
print(a, len(a))                 # → [3, 1, [2, 6]] 3
a.insert(100, 8)                 # vượt độ dài: chèn vào cuối, không lỗi
print(a)                         # → [3, 1, [2, 6], 8]
try:
    [].pop()
except IndexError:
    print("IndexError")          # → IndexError
try:
    [1, 2].remove(99)
except ValueError:
    print("ValueError")          # → ValueError
```

**List comprehension** `[biểu_thức for x in dãy if điều_kiện]`: lọc bằng `if` **trước**, rồi mới tính biểu thức.

```python
print([i * i for i in range(5)])                 # → [0, 1, 4, 9, 16]
print([i for i in range(10) if i % 2 == 0])      # → [0, 2, 4, 6, 8]
kq = []                                          # viết dài ra
for i in range(10):
    if i % 2 == 0:
        kq.append(i * i)
print(kq, kq == [i * i for i in range(10) if i % 2 == 0])   # → [0, 4, 16, 36, 64] True
```

**Hai tên cùng một list (alias):** `B = A` không sao chép.

```python
A = [1, 2]
B = A
B = B + [3]                      # tạo list mới cho B
print(A, B)                      # → [1, 2] [1, 2, 3]
B = A
B += [3]                         # sửa list chung
print(A, B)                      # → [1, 2, 3] [1, 2, 3]
C = A.copy()                     # bản sao, hoặc A[:]
C.append(4)
print(A, C)                      # → [1, 2, 3] [1, 2, 3, 4]
```

**Dễ sai:**
- `L = L.sort()` làm `L` thành `None`.
- `pop` nhận **vị trí**, `remove` nhận **giá trị**.
- `append([2, 6])` thêm 1 phần tử, `extend([2, 6])` thêm 2 phần tử.

#### Tuple ⭐

Giống list nhưng **không sửa được**: không có `append`, `remove`, `sort`. Chỉ có 2 method là `count` và `index`.

```python
t = (1, 2, 3)
print(t[0], t[-1], len(t), t.count(2), t.index(3))   # → 1 3 3 1 2
t2 = t + (4,)                    # tuple mới, t giữ nguyên
print(t2, t)                     # → (1, 2, 3, 4) (1, 2, 3)
try:
    t + 4                        # quên (4,): chỉ nối được tuple với tuple
except TypeError:
    print("TypeError")           # → TypeError
u = (1, [2])
u[1].append(3)                   # list bên trong vẫn sửa được
print(u)                         # → (1, [2, 3])
try:
    u[1] = [9]                   # gán lại phần tử của tuple
except TypeError:
    print("TypeError")           # → TypeError
pos = {(10, 20): "A"}            # tuple làm key được
print(pos[(10, 20)])             # → A
try:
    pos[[10, 20]] = "B"          # list không làm key được
except TypeError as e:
    print(e)                     # → unhashable type: 'list'
```

- Dùng cho dữ liệu cố định (toạ độ, bản ghi), làm key của dict, và khi hàm trả nhiều giá trị (`return a, b` là một tuple).
- Key của dict phải là giá trị **không sửa được**, vì Python tra key bằng một con số cố định gọi là hash. Tuple chứa list cũng không làm key được.

#### Set ⭐

Tập hợp như trong toán: **không trùng, không thứ tự**, không có chỉ số (`A[0]` lỗi `TypeError`).

```python
A, B = {1, 2, 3, 4}, {3, 4, 5}
print(A | B, A & B)              # → {1, 2, 3, 4, 5} {3, 4}
print(A - B, B - A, A ^ B)       # → {1, 2} {5} {1, 2, 5}
print(A.union(B) == A | B, A.intersection(B), A.difference(B))   # → True {3, 4} {1, 2}
A.add(10)
A.add(2)                         # đã có: không đổi
A.discard(99)                    # không có: im lặng
A.remove(1)
print(sorted(A))                 # → [2, 3, 4, 10]
try:
    A.remove(99)
except KeyError as e:
    print("KeyError:", e)        # → KeyError: 99
A.clear()
print(A, set([1, 1, 2, 2, 3]))   # → set() {1, 2, 3}
```

- `|` hợp: ở A **hoặc** B. `&` giao: ở **cả hai**. `-` hiệu: ở A mà không ở B. `^` hiệu đối xứng: ở **đúng một** bên.
- Bốn phép này tạo set **mới**. `add`, `remove`, `discard`, `clear` **sửa tại chỗ**.
- Khử trùng: `list(set(L))`, nhưng thứ tự có thể đổi.
- Set số nguyên nhỏ thường in tăng dần, khi thi cứ viết tăng dần. Set chuỗi thì thứ tự in có thể khác nhau mỗi lần chạy.

**Dễ sai:** `{}` không phải set rỗng. `A - B` khác `B - A`. Không chắc phần tử có trong set thì dùng `discard`, đừng dùng `remove`.

#### Dictionary ⭐

Lưu cặp **key → value**, tra bằng key.

| Lệnh | Làm gì |
|---|---|
| `D[k]` | lấy value; không có key thì lỗi `KeyError` |
| `D.get(k)`, `D.get(k, 0)` | lấy value; không có key thì ra `None`, hoặc `0` |
| `D[k] = v` | chưa có key thì thêm vào cuối, có rồi thì **ghi đè** (giữ chỗ cũ) |
| `del D[k]` | xoá cặp |
| `D.pop(k)`, `D.pop(k, 0)` | xoá và **trả về value**; không có key thì `KeyError`, hoặc ra `0` |
| `D.update(D2)` | gộp `D2` vào `D`, trùng key thì ghi đè, trả về `None` |
| `D.keys()`, `D.values()`, `D.items()` | các key, các value, các cặp `(key, value)` |
| `k in D` | kiểm tra **key**, không kiểm tra value |

```python
D = {"oreo": 5, "mentos": 20}
D["kitkat"] = 7
print(D["oreo"], D.get("abc"), D.get("abc", 0))   # → 5 None 0
print(D.keys())                  # → dict_keys(['oreo', 'mentos', 'kitkat'])
print(D.values())                # → dict_values([5, 20, 7])
print(D.items())                 # → dict_items([('oreo', 5), ('mentos', 20), ('kitkat', 7)])
del D["kitkat"]
print(D.pop("mentos"), D.pop("abc", 0))           # → 20 0
D.update({"a": 1, "oreo": 6})
print(D, "oreo" in D, 6 in D)    # → {'oreo': 6, 'a': 1} True False
for k, v in D.items():           # duyệt cặp
    print(k, v)
# → oreo 6
# → a 1
print([k for k in D])            # → ['oreo', 'a']
try:
    D["abc"]
except KeyError:
    print("KeyError")            # → KeyError
ks = D.keys()                    # view: tự cập nhật theo D
D["z"] = 9
print(list(ks), list(ks)[0])     # → ['oreo', 'a', 'z'] oreo
print({"a": 1, "a": 2})          # → {'a': 2}
print({x: x * x for x in range(4)})   # → {0: 0, 1: 1, 2: 4, 3: 9}
```

`D.keys()[0]` lỗi `TypeError`: phải bọc `list(...)` trước.

**Đếm tần suất và tìm key lớn nhất/nhỏ nhất (rất hay ra):**

```python
freq = {}
for ch in "banana":
    freq[ch] = freq.get(ch, 0) + 1
print(freq)                      # → {'b': 1, 'a': 3, 'n': 2}
print(max(freq, key=freq.get))   # → a
print(min(freq.items(), key=lambda kv: kv[1]))      # → ('b', 1)
print(min(freq.items(), key=lambda kv: kv[1])[0])   # → b
print(max(freq), max(freq.values()))                # → n 3
tie = {"x": 2, "y": 2}
print(max(tie, key=tie.get))     # → x
```

- `key=` chỉ quyết định **so theo cái gì**. Kết quả trả về vẫn là phần tử đang duyệt: key, hoặc cả cặp nếu duyệt `items()`.
- Hoà nhau thì `max`/`min` giữ phần tử **gặp trước**.
- Viết `key=freq.get`, **không có ngoặc**. Viết `freq.get()` thì lỗi `TypeError`.
- Chữ `key` là bắt buộc. `kv`, `k`, `v`, `ch` là tên tự đặt.

**Dễ sai:**
- `freq[ch] += 1` ngay lần đầu thì lỗi `KeyError`. Dùng `freq.get(ch, 0) + 1`.
- `max(freq)` thiếu `key=` thì so **tên key**, không so value.

### 1.4 Unpacking ⭐

Lấy các phần tử ra gán vào nhiều biến bằng một lệnh. **Vị trí** và dấu `*` quyết định biến nào nhận gì, tên biến không có ý nghĩa.

```python
a, b, c = [1, 2, 3]
print(a, b, c)                   # → 1 2 3
c, b, a = [1, 2, 3]              # c đứng đầu nên c lấy 1
print(a, b, c)                   # → 3 2 1
h1, h2 = "hi"                    # chuỗi, range, dict... đều mở được
k1, k2 = {"oreo": 5, "kitkat": 7}   # dict cho key
print(h1, h2, k1, k2)            # → h i oreo kitkat

a, b = 1, 2
a, b = b, a                      # hoán đổi
print(a, b)                      # → 2 1
a, b = b, a + b                  # vế phải tính xong hết bằng giá trị cũ
print(a, b)                      # → 1 3
a = b                            # tách hai lệnh: mất giá trị cũ của a
b = a
print(a, b)                      # → 3 3

a = 0
try:
    a, b = [1, 2, 3]
except ValueError as e:
    print(e)                     # → too many values to unpack (expected 2)
print(a)                         # → 0
try:
    a, b, c = [1, 2]
except ValueError as e:
    print(e)                     # → not enough values to unpack (expected 3, got 2)
```

- Không có `*` thì số biến phải **bằng** số phần tử. Lệch thì lỗi `ValueError` và **chưa biến nào được gán**.
- Python tính xong **vế phải** rồi mới gán.

#### Biến có dấu `*`: gom phần còn lại thành list

Biến đứng trước `*` lấy từ **đầu** dãy, biến đứng sau `*` lấy từ **cuối** dãy, mỗi biến một phần tử. Còn lại vào biến `*`.

```python
first, *rest = [1, 2, 3, 4]
print(first, rest)               # → 1 [2, 3, 4]
*head, last = [1, 2, 3, 4]
print(head, last)                # → [1, 2, 3] 4
a, *mid, b = [1, 2, 3, 4, 5]
print(a, mid, b)                 # → 1 [2, 3, 4] 5
_, second, *rest = [1, 2, 3, 4]  # muốn phần tử thứ hai
print(second, rest)              # → 2 [3, 4]
a, b, *c = [1, 2]
print(c)                         # → []
*a, b = [1]
print(a, b)                      # → [] 1
x, *y = "abc"
z, *w = (1, 2, 3)
print(y, w)                      # → ['b', 'c'] [2, 3]
try:
    a, b, *c = [1]
except ValueError as e:
    print(e)                     # → not enough values to unpack (expected at least 2, got 1)
```

- Biến `*` **luôn là list**, kể cả khi rỗng hoặc vế phải là tuple, chuỗi.
- Mỗi vế trái chỉ được **một** dấu `*`, hai dấu thì `SyntaxError`.
- `_` là tên biến bình thường, quy ước dùng cho giá trị không cần tới.

#### Unpack lồng nhau

```python
p, (q, r) = 1, (2, 3)            # hai bên phải khớp hình dạng
print(p, q, r)                   # → 1 2 3
p, q = 1, (2, 3)                 # không ngoặc: q nhận cả tuple
print(p, q)                      # → 1 (2, 3)
try:
    p, (q, r) = 1, 2             # số 2 không mở được
except TypeError as e:
    print(e)                     # → cannot unpack non-iterable int object
D = {"oreo": 5, "kitkat": 7}
for i, (k, v) in enumerate(D.items()):
    print(i, k, v)
# → 0 oreo 5
# → 1 kitkat 7
```

#### `*` khi gọi hàm và `**` để gộp dict

```python
print(*[1, 2, 3])                # → 1 2 3
print([1, 2, 3])                 # → [1, 2, 3]
print(*"abc")                    # → a b c
print(*[1, 2, 3], sep="-")       # → 1-2-3
d1, d2 = {"a": 1, "b": 0}, {"b": 2, "c": 3}
print({**d1, **d2})              # → {'a': 1, 'b': 2, 'c': 3}
print({**d2, **d1})              # → {'b': 0, 'c': 3, 'a': 1}
print({**d1, "b": 9}, d1)        # → {'a': 1, 'b': 9} {'a': 1, 'b': 0}
```

`{**d1, **d2}` tạo dict **mới**, `d1` và `d2` không đổi. Trùng key thì **cái viết sau thắng**, nhưng key giữ chỗ cũ.

| Chỗ đặt dấu sao | Việc nó làm | Kết quả |
|---|---|---|
| `first, *rest = ...` | gom phần tử còn lại | **list** |
| `def f(*args)` | gom đối số vị trí thừa | **tuple** |
| `def f(**kwargs)` | gom đối số có tên thừa | **dict** |
| `f(*L)` | mở dãy thành đối số rời | không tạo biến |
| `f(**D)` | mở dict thành đối số có tên | không tạo biến |
| `{**d1, **d2}` | mở các cặp key-value | dict mới |

### 1.5 `*args` và `**kwargs` ⭐

Dùng khi không biết trước có bao nhiêu đối số, nhất là trong **decorator** (mục 2.4): `wrapper(*args, **kwargs)`. `*args` là **tuple** các đối số vị trí thừa, `**kwargs` là **dict** các đối số có tên thừa.

```python
def example(a, *args, **kwargs):
    print(a, args, kwargs)
example(1, 2, 3, x=4, y=5)       # → 1 (2, 3) {'x': 4, 'y': 5}
example(1)                       # → 1 () {}
example(1, 2)                    # → 1 (2,) {}
example(a=1, x=2)                # → 1 () {'x': 2}
example(**{"a": 1, "x": 2})      # → 1 () {'x': 2}

def g(a, b=10, *args, **kwargs):
    print(a, b, args, kwargs)
g(1)                             # → 1 10 () {}
g(1, 2, 3)                       # → 1 2 (3,) {}
g(1, c=4)                        # → 1 10 () {'c': 4}

def info(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")
info(name="Tan Son Hoa", pm25=32.5)
# → name: Tan Son Hoa
# → pm25: 32.5
```

**Python ghép đối số theo thứ tự:**
1. Đối số vị trí điền lần lượt vào tham số thường, từ trái sang phải.
2. Còn thừa thì vào `*args`. Không có `*args` thì lỗi `TypeError`.
3. Đối số có tên: trùng tên tham số thì điền vào đó, không trùng thì vào `**kwargs` theo thứ tự truyền. Không có `**kwargs` thì lỗi `TypeError`.
4. Tham số còn trống thì lấy mặc định. Không có mặc định thì lỗi `TypeError`.
5. Một tham số nhận giá trị hai lần thì lỗi `TypeError`.

```python
def example(a, *args, **kwargs):
    return a
def h(a):
    return a
try:
    example()
except TypeError as e:
    print(e)                     # → example() missing 1 required positional argument: 'a'
try:
    example(1, 2, a=3)
except TypeError as e:
    print(e)                     # → example() got multiple values for argument 'a'
try:
    h(1, 2)
except TypeError as e:
    print(e)                     # → h() takes 1 positional argument but 2 were given

def calculate_mean(*values):     # tên tự đặt, dấu * mới quan trọng
    return sum(values) / len(values)
nums = [10, 20, 30]
print(calculate_mean(10, 20, 30), calculate_mean(*nums))   # → 20.0 20.0
try:
    calculate_mean(nums)         # quên *: values là ([10, 20, 30],)
except TypeError as e:
    print(e)                     # → unsupported operand type(s) for +: 'int' and 'list'
try:
    calculate_mean()             # values rỗng, chia cho 0
except ZeroDivisionError:
    print("ZeroDivisionError")   # → ZeroDivisionError
```

- Thứ tự trong `def`: **thường → mặc định → `*args` → `**kwargs`**. Đặt `**kwargs` trước `*args` thì `SyntaxError`.
- f-string `f"{key}: {value}"`: mỗi `{...}` được thay bằng giá trị bên trong.

**Dễ sai:** `args` là tuple `(2, 3)`, không phải list. Tuple một phần tử phải có dấu phẩy: `(5,)`. Có sẵn list thì gọi `f(*nums)`, đừng quên `*`.

## 8. Bài mẫu dạng "ứng dụng list/dict/string" ⭐

Đề cho list các chuỗi `"tên,giá,số_lượng"`. Luôn ba bước: **`split` → đưa vào dict (nhớ đổi `int`/`float`) → tính trên dict**.

#### Bài kẹo: khuôn phải thuộc ⭐

**Đề:** a) tạo dict tên → số lượng; b) in key có value nhỏ nhất; c) tổng các value.

```python
L = ["doublemint,1.5,10", "mentos,0.7,20", "oreo,2.8,5", "chupachups,0.2,30"]
D = {}                                         # a)
for s in L:
    ls = s.split(",")                          # ['doublemint', '1.5', '10']
    D[ls[0]] = int(ls[2])
print(D)                                       # → {'doublemint': 10, 'mentos': 20, 'oreo': 5, 'chupachups': 30}

min_key = None                                 # b) cách 1: vòng lặp
for k, v in D.items():
    if min_key is None or v < D[min_key]:
        min_key = k
print(min_key)                                 # → oreo
print(min(D, key=D.get))                       # → oreo
print(min(D.items(), key=lambda t: t[1])[0])   # → oreo
print(min(D.values()), D[min(D, key=D.get)])   # → 5 5
print(sum(D.values()))                         # → 65
```

- `ls[0]` là tên, `ls[1]` là giá, `ls[2]` là số lượng. Đề đổi khuôn thì chỉ số đổi theo.
- Phải viết `min_key is None` **trước** `or`. Đảo lại thì lượt đầu tính `D[None]`, lỗi `KeyError`.
- Dùng `<` nên khi bằng nhau thì giữ key **gặp trước**, giống hàm `min`. Tìm lớn nhất thì đổi `<` thành `>`, `min` thành `max`.
- `min(D.items(), key=...)` trả về cả cặp `('oreo', 5)`, thêm `[0]` để lấy tên.

#### Các biến thể thầy có thể hỏi ⭐

```python
L = ["doublemint,1.5,10", "mentos,0.7,20", "oreo,2.8,5", "chupachups,0.2,30"]
# Dict tên → tổng tiền = giá × số lượng
D2 = {}
for s in L:
    name, price, qty = s.split(",")
    D2[name] = float(price) * int(qty)
print(D2)          # → {'doublemint': 15.0, 'mentos': 14.0, 'oreo': 14.0, 'chupachups': 6.0}
# Xếp theo giá giảm dần (kết quả vẫn là các chuỗi gốc)
print(sorted(L, key=lambda s: float(s.split(",")[1]), reverse=True))
# → ['oreo,2.8,5', 'doublemint,1.5,10', 'mentos,0.7,20', 'chupachups,0.2,30']
# Tạo dict bằng comprehension
D = {s.split(",")[0]: int(s.split(",")[2]) for s in L}
print(D)           # → {'doublemint': 10, 'mentos': 20, 'oreo': 5, 'chupachups': 30}
# Lọc loại có số lượng > 10 (đúng 10 thì không lấy)
print([k for k, v in D.items() if v > 10])     # → ['mentos', 'chupachups']
```

`name, price, qty = s.split(",")` cần đúng 3 mảnh. Thừa hoặc thiếu mảnh thì lỗi `ValueError`.

```python
text = "to be or not to be to"
# Đếm số từ, số ký tự
print(len(text.split()), len(text))            # → 7 21
# Từ xuất hiện nhiều nhất
dem = {}
for w in text.split():
    dem[w] = dem.get(w, 0) + 1
print(dem, max(dem, key=dem.get))              # → {'to': 3, 'be': 2, 'or': 1, 'not': 1} to
# Đảo ngược từng từ
print(" ".join([w[::-1] for w in "hoc python".split()]))   # → coh nohtyp
# Phần tử chung, khác nhau giữa hai danh sách
A, B = [1, 2, 3, 3], [3, 4]
print(set(A) & set(B), set(A) - set(B), set(A) ^ set(B))   # → {3} {1, 2} {1, 2, 4}
```

#### Bẫy khi đổi dữ liệu ⭐

```python
print("oreo".split(","), "a,,b".split(","))    # → ['oreo'] ['a', '', 'b']
print("oreo, 2.8, 5".split(","), int(" 5"))    # → ['oreo', ' 2.8', ' 5'] 5
# Quên int(...): value là chuỗi
S = {"doublemint": "10", "mentos": "20", "oreo": "5", "chupachups": "30"}
print(min(S, key=S.get), sorted(S.values()))   # → doublemint ['10', '20', '30', '5']
try:
    sum(S.values())
except TypeError as e:
    print(e)                                   # → unsupported operand type(s) for +: 'int' and 'str'
print(min(S))                                  # → chupachups
tie = {"a": 5, "b": 3, "c": 3}                 # hoà: giữ key gặp trước
print(min(tie, key=tie.get), max(tie, key=tie.get))   # → b a
D = {}                                         # tên trùng: ghi đè, giữ chỗ cũ
for s in ["oreo,2.8,5", "mentos,0.7,20", "oreo,3.0,7"]:
    ls = s.split(",")
    D[ls[0]] = int(ls[2])
print(D)                                       # → {'oreo': 7, 'mentos': 20}
```

**Dễ sai:**
- Quên `int(...)`: chuỗi so **từng ký tự từ trái sang**, nên `'10'` nhỏ hơn `'5'` và kết quả sai. `sum` cộng từ số `0` nên `0 + '10'` lỗi `TypeError`.
- `min(D)` không có `key=` là so **tên** theo chữ cái, không so số lượng.
- Nhầm `ls[1]` (giá) với `ls[2]` (số lượng).
- Viết `key=D.get()`: lỗi `TypeError`. Đưa hàm thì **không có ngoặc**.
