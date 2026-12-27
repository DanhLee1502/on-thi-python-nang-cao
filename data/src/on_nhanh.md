## 0. Vào phòng thi làm gì trước

1. **Tracing làm trước.** Vẽ tên biến → mũi tên → object. Gặp mỗi dòng, hỏi: *sửa object cũ hay tạo object mới?*
2. **Viết code:** viết khung `def` / `class` / `return` trước, điền ruột sau. Quên hàm có sẵn thì dùng vòng `for`.
3. **Không bỏ trống câu nào.** Cuối giờ dò dấu `:`, `self`, `return`, ngoặc, thụt lề.

## 1. Python cơ bản

### Phép tính và điều kiện

```python
print(7 / 2, 6 / 2)            # → 3.5 3.0
print(7 // 2, -7 // 2)         # → 3 -4
print(7 % 3, -7 % 3, 2 ** 3)   # → 1 2 8
print(0 or 5, 2 and 5, not 0)  # → 5 5 True
print(list(range(5, 0, -2)))   # → [5, 3, 1]
```

- `/` luôn ra số thực. `//` làm tròn **xuống**. `%` là phần dư, `n % 2 == 0` là số chẵn.
- `or` trả về vế **đúng** đầu tiên, `and` trả về vế **sai** đầu tiên; không có thì trả vế cuối.
- Coi là sai: `0`, `""`, `[]`, `{}`, `set()`, `None`, `False`.
- `range(a, b, bước)` **không lấy `b`**. Đếm lùi phải có bước âm.
- `break` thoát vòng lặp, `continue` bỏ lượt này. `enumerate(L)` cho cặp (số thứ tự, phần tử).

### 5 kiểu dữ liệu

| Kiểu | Viết | Thứ tự | Sửa được | Trùng |
|---|---|---|---|---|
| `str` | `"abc"` | có | **không** | có |
| `list` | `[1, 2]` | có | **có** | có |
| `tuple` | `(1, 2)`, `(1,)` | có | **không** | có |
| `set` | `{1, 2}`, rỗng là `set()` | **không** | **có** | **không** |
| `dict` | `{"a": 1}`, rỗng là `{}` | theo lúc thêm | **có** | key không trùng |

### Method: câu thần chú

**Method của chuỗi trả về chuỗi mới. Method sửa list/dict/set thì sửa tại chỗ và trả về `None`** (trừ `pop` trả phần tử bị lấy ra).

```python
s = "  An,Bi "
print(s.strip().lower().split(","))     # → ['an', 'bi']
print("-".join(["a", "b"]), "abc"[::-1], "abcd"[1:3])   # → a-b cba bc
L = [3, 1, 2]
print(L.append(5), L.pop(), L)          # → None 5 [3, 1, 2]
print(sorted(L), L)                     # → [1, 2, 3] [3, 1, 2]
print(L.sort(), L)                      # → None [1, 2, 3]
A, B = {1, 2, 3}, {3, 4}
print(A & B, A | B, A - B, A ^ B)       # → {3} {1, 2, 3, 4} {1, 2} {1, 2, 4}
D = {"x": 1}
D["y"] = 2                              # chưa có thì thêm, có rồi thì ghi đè
print(D.get("z", 0), "x" in D, list(D.items()))   # → 0 True [('x', 1), ('y', 2)]
print([x * x for x in range(5) if x % 2 == 0])    # → [0, 4, 16]
```

- List thêm: `append(x)` thêm 1 phần tử, `extend(L2)` nối từng phần tử, `insert(i, x)` chèn. Xóa: `remove(giá_trị)`, `pop(vị_trí)`, `del L[i]`, `clear()`.
- Set: `add`, `update`, `discard` (không có cũng không lỗi), `remove` (không có thì `KeyError`).
- Dict: `for k in D` duyệt **key**. `D["z"]` không có thì `KeyError`, `D.get("z")` thì ra `None`.
- Chuỗi: `replace`, `find` (không có ra -1), `count`, `upper`, `startswith`, `isdigit`.

### Unpacking, `*args`, `**kwargs`

```python
a, *b, c = [1, 2, 3, 4]
print(a, b, c)                          # → 1 [2, 3] 4
def f(x, *args, y=0, **kwargs):
    print(x, args, y, kwargs)
f(1, 2, 3, y=4, z=5)                    # → 1 (2, 3) 4 {'z': 5}
f(*[7, 8], **{"y": 9})                  # → 7 (8,) 9 {}
```

- Trong `def`: `*args` **gom** thành tuple, `**kwargs` **gom** thành dict.
- Lúc gọi hàm: `*` **mở** list ra, `**` **mở** dict ra. Đổi chỗ hai biến: `a, b = b, a`.

## 2. Hàm bậc cao

### lambda, map, filter, sorted

```python
L = [3, 1, 2]
print(list(map(lambda x: x * 2, L)))         # → [6, 2, 4]
print(list(filter(lambda x: x > 1, L)))      # → [3, 2]
st = [("A", 30), ("B", 10), ("C", 30)]
print(sorted(st, key=lambda t: t[1]))        # → [('B', 10), ('A', 30), ('C', 30)]
print(sorted(st, key=lambda t: (-t[1], t[0])))   # → [('A', 30), ('C', 30), ('B', 10)]
print(max(st, key=lambda t: t[1])[0])        # → A
```

- `map` **đổi** từng phần tử, `filter` **giữ** phần tử đúng. Cả hai phải bọc `list(...)` mới thấy.
- `key=` nói **so theo cái gì**, kết quả vẫn là phần tử gốc. Nhiều tiêu chí thì trả về tuple, dấu `-` để giảm dần (chỉ với số).
- **Callback** là hàm được truyền vào hàm khác. Truyền **tên hàm, không có ngoặc**: `apply(f, 5)`.

### Closure: hàm trong nhớ biến của hàm ngoài

```python
def make_power(n):
    def power(x):
        return x ** n        # nhớ n
    return power             # không có ngoặc
square = make_power(2)
print(square(4))             # → 16

def create_counter():
    count = 0
    def counter(step=1):
        nonlocal count       # gán lại biến ngoài thì phải có
        count += step
        return count
    return counter
c = create_counter()
print(c(), c(3), c())        # → 1 4 5
```

Mỗi lần gọi `create_counter()` cho một bộ đếm **riêng**.

### Decorator: bọc thêm việc quanh một hàm

```python
from functools import wraps
def log_call(func):
    @wraps(func)                       # giữ tên hàm gốc
    def wrapper(*args, **kwargs):
        print("trước")
        result = func(*args, **kwargs) # gọi hàm gốc
        print("sau")
        return result                  # quên là ra None
    return wrapper                     # không có ngoặc

@log_call                              # giống add = log_call(add)
def add(a, b):
    print("đang cộng")
    return a + b
print(add(1, 2))
# → trước
# → đang cộng
# → sau
# → 3
```

- **Khuôn 3 bước:** nhận `func` → viết `wrapper` → `return wrapper`.
- Kiểm tra đầu vào: trong `wrapper` viết `if len(data) == 0: raise ValueError("...")` trước khi gọi `func`.

## 3. Iterator và generator

| Tên | Là gì | Duyệt lại được? |
|---|---|---|
| **Iterable** | list, str, dict, set, `range`: đưa vào `for` được | được |
| **Iterator** | có `__next__`: `iter(L)`, `map`, `filter`, `zip`, `enumerate` | **chỉ 1 lần** |
| **Generator** | iterator viết bằng `yield` | **chỉ 1 lần** |

```python
it = iter([1, 2, 3])
print(next(it), list(it), list(it))        # → 1 [2, 3] []
print(list(zip([1, 2, 3], ["a", "b"])))    # → [(1, 'a'), (2, 'b')]
print(any([0, 3]), all([1, 0]), any([]), all([]))   # → True False False True

class EvenNumbers:                         # khuôn iterator
    def __init__(self, n):
        self.n = n
        self.cur = 0
    def __iter__(self):
        return self
    def __next__(self):
        if self.cur > self.n:
            raise StopIteration            # hết thì báo dừng
        value = self.cur
        self.cur += 2
        return value
print(list(EvenNumbers(6)))                # → [0, 2, 4, 6]

def even(n):                               # cùng việc, viết bằng generator
    for i in range(0, n + 1, 2):
        yield i                            # đưa ra rồi tạm dừng tại đây
print(list(even(6)), sum(x * x for x in range(4)))   # → [0, 2, 4, 6] 14
```

- `zip` dừng ở dãy **ngắn nhất**. `any`: có một cái đúng. `all`: mọi cái đúng.
- Gọi hàm có `yield` thì **chưa chạy gì**, chỉ chạy khi `next` hoặc `for`. `next` khi đã cạn: lỗi `StopIteration`.
- `yield` đưa ra nhiều lần, `return` kết thúc luôn. Generator tiết kiệm bộ nhớ vì tính từng cái một.
- **Chia lô** (không chồng): `L[i:i+n]` với `i` nhảy `n`. **Cửa sổ trượt** (chồng): `i` nhảy 1, `i` lớn nhất là `len(L) - n`.

## 4. Quản lý biến: chắc chắn ra tracing

**Câu thần chú: biến là nhãn dán lên object.** `b = a` là dán thêm nhãn, không phải sao chép.

| Sửa object cũ → mọi tên đều thấy | Tạo object mới → tên khác không thấy |
|---|---|
| `append`, `extend`, `pop`, `sort`, `add`, `clear`, `update` | `L + [x]`, `L[:]`, `sorted(L)`, `A & B`, `s.upper()` |
| `L[i] = x`, `L += [x]`, `D[k] = v` | `x = ...` (dán nhãn sang chỗ khác), `n += 1` với số, chuỗi, tuple |

### Alias, shallow copy, deep copy

```python
import copy
a = [[1], 2]
b = a                        # alias: cùng object
c = a.copy()                 # shallow: chỉ lớp ngoài mới
d = copy.deepcopy(a)         # deep: mới hết
a[0].append(9)
a.append(3)
print(b)                     # → [[1, 9], 2, 3]
print(c)                     # → [[1, 9], 2]
print(d)                     # → [[1], 2]
print(a is b, c == [[1, 9], 2], c is a)   # → True True False
```

`==` so **giá trị**, `is` so **có cùng một object không**. Shallow copy: `a.copy()`, `a[:]`, `list(a)`.

### Truyền vào hàm

```python
def f(L, n):
    L.append(4)              # sửa object: bên ngoài thấy
    L = [0]                  # dán nhãn khác: bên ngoài KHÔNG thấy
    n += 1                   # số không sửa được: bên ngoài KHÔNG thấy
x, y = [1], 10
f(x, y)
print(x, y)                  # → [1, 4] 10
```

### Tham số mặc định là list: dùng chung mọi lần gọi

```python
def bad(v, L=[]):            # [] chỉ tạo MỘT lần lúc def
    L.append(v)
    return L
print(bad(1))                # → [1]
print(bad(2, []))            # → [2]
print(bad(3))                # → [1, 3]
def good(v, L=None):         # cách sửa
    if L is None:
        L = []
    L.append(v)
    return L
print(good(1), good(2))      # → [1] [2]
```

### LEGB, `global`, `nonlocal`

Python tìm tên theo thứ tự: **L**ocal → **E**nclosing (hàm ngoài) → **G**lobal → **B**uilt-in.

```python
x = 5
def outer():
    x = 10
    def inner():
        nonlocal x           # sửa x của outer
        x += 1
    inner()
    print(x)
outer()                      # → 11
print(x)                     # → 5
```

- Chỉ **đọc** biến ngoài thì không cần khai báo. **Gán** (`=`, `+=`) thì cần `global` hoặc `nonlocal`.
- Có `x += 1` mà thiếu khai báo: `UnboundLocalError`. Còn `L.append(...)` không phải là gán nên không cần khai báo.

### Mẫu tracing giống slide 14

```python
def myfunc(n):
    M = list(range(n, 0, -1))
    P = M                    # alias
    M[0] = n + 1             # P cũng đổi
    Q = P + [10]             # list mới
    Q.sort()                 # chỉ Q đổi
    P.pop()                  # M cũng mất phần tử cuối
    return [P, M, Q]
print(myfunc(3))             # → [[4, 2], [4, 2], [1, 2, 4, 10]]
```

## 5. OOP

### Khuôn class, kế thừa, `super()`

```python
class Animal:
    count = 0                          # thuộc tính lớp: dùng chung
    def __init__(self, name):
        self.name = name               # thuộc tính của từng object
        Animal.count += 1              # viết tên lớp, không viết self.count
    def speak(self):
        return "..."
    def __str__(self):                 # print(obj) gọi hàm này
        return f"Tên: {self.name}"     # return, không print

class Dog(Animal):                     # Dog kế thừa Animal
    def __init__(self, name, breed):
        super().__init__(name)         # gọi cha TRƯỚC, không truyền self
        self.breed = breed
    def speak(self):                   # ghi đè
        return "Gâu"
    def __str__(self):
        return super().__str__() + ", " + self.breed

m, d = Animal("Mun"), Dog("Lu", "cỏ")
for a in [m, d]:                       # đa hình: cùng lời gọi, mỗi lớp làm khác
    print(a, a.speak())
# → Tên: Mun ...
# → Tên: Lu, cỏ Gâu
print(Animal.count, isinstance(d, Animal))   # → 2 True
```

- Lớp con có `__init__` riêng thì **phải** gọi `super().__init__(...)`, nếu không sẽ thiếu thuộc tính của cha (`AttributeError`).
- **4 tính chất:** đóng gói (giấu dữ liệu, `_x`, `__x`), kế thừa (dùng lại lớp cha), đa hình (cùng tên, mỗi lớp làm khác), trừu tượng (chỉ đưa tên method, giấu cách làm).
- `@property`: gọi method như thuộc tính. `@classmethod` nhận `cls`. `@staticmethod` không nhận `self`. `@abstractmethod` (lớp kế thừa `ABC`) bắt lớp con phải viết lại.
- **Bài nhân viên:** cha giữ mã, tên, bộ đếm. Con gọi `super().__init__(...)` rồi thêm phần riêng. `show_info` của con gọi `super().show_info()` trước. Lọc theo loại: `[e for e in ds if isinstance(e, Intern)]`.

### Nạp chồng toán tử: bài phân số

| Toán tử | `+` | `-` | `*` | `/` | `==` | `<` | `>` |
|---|---|---|---|---|---|---|---|
| Method | `__add__` | `__sub__` | `__mul__` | `__truediv__` | `__eq__` | `__lt__` | `__gt__` |

```python
from math import gcd
class PhanSo:
    def __init__(self, tu, mau):
        if mau == 0:
            raise ValueError("Mẫu phải khác 0")
        g = gcd(tu, mau)
        if mau < 0:                    # đưa dấu trừ lên tử
            g = -g
        self.tu, self.mau = tu // g, mau // g
    def __add__(self, o):
        return PhanSo(self.tu * o.mau + o.tu * self.mau, self.mau * o.mau)
    def __sub__(self, o):
        return PhanSo(self.tu * o.mau - o.tu * self.mau, self.mau * o.mau)
    def __mul__(self, o):
        return PhanSo(self.tu * o.tu, self.mau * o.mau)
    def __truediv__(self, o):
        return PhanSo(self.tu * o.mau, self.mau * o.tu)
    def __eq__(self, o):
        return self.tu * o.mau == o.tu * self.mau
    def __lt__(self, o):               # mẫu luôn dương nên nhân chéo được
        return self.tu * o.mau < o.tu * self.mau
    def __str__(self):
        return f"{self.tu}/{self.mau}"
a, b = PhanSo(1, 2), PhanSo(2, -6)
print(a + b, a - b, a * b, a / b)      # → 1/6 5/6 -1/6 -3/2
print(b, b < a, a == PhanSo(2, 4))     # → -1/3 True True
```

- `a + b` là `a.__add__(b)`: **trái là `self`, phải là `o`**. Phép tính trả về object **mới**, so sánh trả về `True`/`False`.
- **Số phức** cùng khuôn. Cộng: từng phần. Nhân: thực `ac - bd`, ảo `ad + bc`. Chia: thực `(ac + bd)/m`, ảo `(bc - ad)/m`, với `m = c² + d²`. So lớn bé theo `√(a² + b²)`.
- Còn lại: `<=` `__le__`, `>=` `__ge__`, `len()` `__len__`. In **list** chứa object thì dùng `__repr__`, không dùng `__str__`.

## 6. NumPy

```python
import numpy as np
print(np.arange(0, 6, 2), np.linspace(0, 1, 3))    # → [0 2 4] [0.  0.5 1. ]
M = np.arange(1, 7).reshape(2, 3)                  # [1 2 3] / [4 5 6]
print(M.shape, M.ndim, M.size)                     # → (2, 3) 2 6
print(M[1, 2], M[0], M[:, 1])                      # → 6 [1 2 3] [2 5]
print(M[M > 3], M[(M > 1) & (M < 5)])              # → [4 5 6] [2 3 4]
print(M.sum(), M.sum(axis=0), M.sum(axis=1))       # → 21 [5 7 9] [ 6 15]
print(M.max(), M.argmax(), M.mean(axis=0))         # → 6 5 [2.5 3.5 4.5]
print(np.where(M > 3, 1, 0).tolist())              # → [[0, 0, 0], [1, 1, 1]]
a = np.array([1, 2, 3])
print(a * 2, a @ a)                                # → [2 4 6] 14
v = a[0:2]                                         # view: dính với a
v[0] = 99
print(a)                                           # → [99  2  3]
```

- **`arange` cho bước, không lấy điểm cuối. `linspace` cho số điểm, có lấy điểm cuối.**
- Tạo nhanh: `np.zeros((2, 3))` (hai lớp ngoặc), `np.ones`, `np.full((2, 3), 7)`, `np.eye(3)`.
- **`axis=0` gộp dọc: mỗi cột một số. `axis=1` gộp ngang: mỗi hàng một số.**
- `*` nhân từng phần tử, `@` là tích vô hướng (nhân từng cặp rồi cộng).
- `max` cho giá trị, `argmax` cho **vị trí**. Hàng có cột 0 lớn nhất: `M[np.argmax(M[:, 0])]`.
- Nối điều kiện bằng `&` `|` `~`, **mỗi vế một ngoặc**. Không dùng `and`, `or`.
- Cắt lát (`a[1:3]`) và `reshape` cho **view**: sửa là gốc đổi. Lấy bằng list hoặc điều kiện (`a[[0, 1]]`, `a[a > 5]`) và `.copy()` cho **bản sao**.
- **Broadcasting:** canh lề phải, từng cặp số phải bằng nhau hoặc có số 1. (2, 3) với (3,) được, với (2,) lỗi. Trừ trung bình theo hàng thì thêm `keepdims=True`.
- Ghép: `np.vstack([a, b])` chồng dọc, `np.hstack([a, b])` nối ngang. Chuyển vị `M.T`. z-score: `(X - X.mean(axis=0)) / X.std(axis=0)`.
- Ô thiếu là `np.nan`: tìm bằng `np.isnan(a)`, tính trung bình bỏ qua ô thiếu bằng `np.nanmean(a)`.
- **Matplotlib:** `fig, ax = plt.subplots()` → `ax.plot(x, y, label="...")` (hoặc `bar`, `scatter`, `hist`) → `ax.set_title`, `ax.set_xlabel` → `ax.legend()` → `plt.show()`.

## 7. Pandas

```python
import pandas as pd
s = pd.Series([1000, 900, 600], index=["Iphone", "Samsung", "Oppo"])
print(s["Oppo"], s.max(), s.idxmax())              # → 600 1000 Iphone
print(s[s > 700].index.tolist())                   # → ['Iphone', 'Samsung']

df = pd.DataFrame({"Name": ["Tiger", "Lion", "Cat"],
                   "Type": ["big", "big", "small"],
                   "Weight": [250, 320, 3]}, index=["D1", "D2", "D3"])
print(df.shape, df["Weight"].mean())               # → (3, 3) 191.0
print(df.loc["D2", "Name"], df.iloc[1, 0])         # → Lion Lion
print(df.loc["D1":"D2", "Name"].tolist())          # → ['Tiger', 'Lion']
print(df.iloc[0:1, 0].tolist())                    # → ['Tiger']
print(df[(df["Weight"] > 300) & (df["Type"] == "big")]["Name"].tolist())   # → ['Lion']
print(df.loc[df["Weight"].idxmax(), "Name"])       # → Lion
print(df.groupby("Type")["Weight"].mean().to_dict())   # → {'big': 285.0, 'small': 3.0}
print(df.sort_values("Weight", ascending=False)["Name"].tolist())   # → ['Lion', 'Tiger', 'Cat']
df["Kg2"] = df["Weight"] * 2                       # thêm cột
df.loc[df["Name"] == "Cat", "Weight"] = 4          # sửa có điều kiện
df = df.drop(columns=["Kg2"])                      # xóa cột, phải gán lại
print(df["Weight"].tolist())                       # → [250, 320, 4]
```

- **`loc` theo nhãn, CÓ lấy điểm cuối. `iloc` theo số thứ tự, KHÔNG lấy điểm cuối.** (i = integer)
- `df["cột"]` ra Series, `df[["c1", "c2"]]` ra DataFrame (hai lớp ngoặc).
- Hỏi **giá trị** lớn nhất: `max()`. Hỏi **tên** của cái lớn nhất: `df.loc[df["cột"].idxmax(), "Name"]`.
- "Trong nhóm X, cái nào nhỏ nhất": **lọc nhóm ra biến riêng trước**, rồi mới `idxmin()`.
- Không ngoặc: `shape`, `columns`, `index`, `dtypes`. Có ngoặc: `head()`, `info()`, `describe()`.
- Nhiều phép tính một lúc: `df.groupby("Type")["Weight"].agg(["mean", "max", "count"])`. Đếm từng loại: `df["Type"].value_counts()`.
- Cộng hai Series là ghép theo **nhãn**, nhãn chỉ có một bên ra `NaN`. Muốn coi là 0: `s1.add(s2, fill_value=0)`.

### Làm sạch dữ liệu: 5 bước

```python
import numpy as np
import pandas as pd
raw = pd.DataFrame({"pm25": ["10", "-999", "NA", "30"]})
df = raw.copy()                                          # 1. giữ bản gốc
df["pm25"] = pd.to_numeric(df["pm25"], errors="coerce")  # 2. chữ thành số, hỏng thành NaN
df.loc[df["pm25"] < 0, "pm25"] = np.nan                  # 3. giá trị vô lý thành NaN
print(df["pm25"].isna().sum())                           # 4. đếm ô thiếu
# → 2
print(df["pm25"].fillna(df["pm25"].mean()).tolist())     # 5. điền trung bình
# → [10.0, 20.0, 20.0, 30.0]
print(len(df.dropna()))                                  # hoặc bỏ hàng thiếu
# → 2
```

Cột chữ thì điền giá trị hay gặp nhất: `df["c"].fillna(df["c"].mode()[0])`. Đọc file: `pd.read_csv("a.csv")`. Nối bảng: `pd.merge(a, b, on="key")`.

## 8. Bài "kẹo": thuộc lòng

**Ba bước: `split` → đưa vào dict (nhớ `int` / `float`) → tính trên dict.**

```python
L = ["doublemint,1.5,10", "mentos,0.7,20", "oreo,2.8,5"]
D = {}
for s in L:
    name, price, qty = s.split(",")
    D[name] = int(qty)
print(D)                               # → {'doublemint': 10, 'mentos': 20, 'oreo': 5}
print(min(D, key=D.get))               # → oreo
print(sum(D.values()))                 # → 35
print([k for k, v in D.items() if v >= 10])   # → ['doublemint', 'mentos']
print(sorted(L, key=lambda s: float(s.split(",")[1]), reverse=True)[0])   # → oreo,2.8,5

min_key = None                         # tìm key nhỏ nhất bằng vòng lặp
for k, v in D.items():
    if min_key is None or v < D[min_key]:
        min_key = k
print(min_key)                         # → oreo

dem = {}                               # đếm số lần xuất hiện
for w in "to be or not to be to".split():
    dem[w] = dem.get(w, 0) + 1
print(max(dem, key=dem.get), dem["be"])   # → to 2
```

- Quên `int`: so theo chữ nên `"10" < "5"`, còn `sum` thì lỗi `TypeError`.
- `min(D)` là so **tên**. Muốn so số lượng phải có `key=D.get` (không ngoặc).
- Tổng tiền: `float(price) * int(qty)`.

## 9. Đề hỏi gì thì viết gì

| Đề hỏi | Viết |
|---|---|
| Lọc phần tử thỏa điều kiện | `[x for x in L if ...]` |
| Key có value lớn nhất | `max(D, key=D.get)` |
| Sắp giảm dần theo cột thứ 2 | `sorted(L, key=lambda t: t[1], reverse=True)` |
| Bỏ phần tử trùng | `sorted(set(L))` |
| Đếm số lần xuất hiện | `d[x] = d.get(x, 0) + 1` |
| Ghép hai list thành dict | `dict(zip(keys, values))` |
| Hàm nhớ trạng thái | closure với `nonlocal` |
| Thêm việc trước, sau một hàm | decorator |
| Sinh từng giá trị | generator với `yield` |
| Mảng: trung bình mỗi cột | `A.mean(axis=0)` |
| Bảng: thống kê theo nhóm | `df.groupby("nhóm")["cột"].mean()` |
| Bảng: tên của cái lớn nhất | `df.loc[df["cột"].idxmax(), "tên"]` |

### Lỗi nào do đâu

| Lỗi | Thường do |
|---|---|
| `TypeError` | cộng số với chuỗi, gán vào phần tử của tuple/chuỗi, thiếu hoặc thừa đối số |
| `ValueError` | `int("abc")`, unpack sai số lượng, `and`/`or` với mảng, sai kích thước mảng |
| `KeyError` | key không có trong dict, nhãn hoặc tên cột không có trong bảng |
| `IndexError` | vị trí vượt quá độ dài list |
| `AttributeError` | quên `super().__init__`, hoặc dùng tiếp kết quả `None` của `L.sort()` |
| `UnboundLocalError` | gán biến ngoài mà thiếu `global` / `nonlocal` |
| `StopIteration` | gọi `next` khi đã hết phần tử |

## 10. 15 bẫy đọc lại lần cuối

1. `b = a` không sao chép. Muốn sao chép: `a.copy()`, list lồng nhau thì `copy.deepcopy(a)`.
2. `L = L.sort()` làm `L` thành `None`.
3. `L + [x]` ra list mới, `L += [x]` sửa list cũ.
4. Trong hàm: `append` thì ngoài thấy, `x = ...` thì ngoài không thấy.
5. Số, chuỗi, tuple truyền vào hàm không bị đổi. Nhưng list **nằm trong** tuple vẫn sửa được.
6. `def f(x, L=[])`: list dùng chung mọi lần gọi. Sửa bằng `L=None`.
7. Set rỗng là `set()`, `{}` là dict rỗng. Set không có `s[0]`.
8. `range(n, 0, -1)` không có số 0.
9. `map`, `filter`, `zip`, generator chỉ duyệt được một lần.
10. `-7 // 2` là `-4`. `round(2.5)` là `2` (đúng giữa thì về số chẵn).
11. Cắt mảng NumPy là view, sửa là gốc đổi. `loc` lấy điểm cuối, `iloc` không lấy.
12. NumPy, Pandas: dùng `&` `|` và có ngoặc quanh từng điều kiện.
13. `__str__` phải `return` chuỗi, không `print`.
14. Lớp con có `__init__` thì phải gọi `super().__init__(...)`.
15. Decorator: `return func(...)` trong `wrapper`, và `return wrapper` không ngoặc.
