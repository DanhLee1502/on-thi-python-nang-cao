# Buổi 1 | 24/12 | Tracing và bài kẹo
cau: tr_method_none tr_slicing tr_range_am tr_set_ops tr_chia_lam_tron tr_dict_duyet tr_string_split_join tr_unpack_args tr_slide13 tr_slide14 tr_slide15 tr_cong_list tr_tuple_chua_list tr_shallow_deep tr_eq_is tr_mutation_rebind_ham tr_muc9_5 tr_legb tr_unbound tr_nonlocal_2 code_keo_abc code_keo_tongtien code_keo_sapxep code_tu_nhieu_nhat

### 1. Sửa object hay gán lại tên?

Đây là quy tắc quan trọng nhất của phần tracing. Biến là **tên dán lên object**. Gặp mỗi dòng, hỏi: dòng này **sửa object** hay **dán tên sang object khác**?

| Loại | Ví dụ | Tên khác cùng object có thấy không? |
|---|---|---|
| Sửa tại chỗ | `L.append(x)`, `L[0] = x`, `L += [x]`, `L.sort()`, `L.pop()`, `s.add(x)`, `d[k] = v`, `.clear()` | **Có** |
| Gán lại tên | `L = []`, `L = L + [x]`, `n += 1` (số), `s = s + "a"` (chuỗi) | **Không** |

```python
def f(L, n):
    L.append(9)     # sửa object: bên ngoài thấy
    L = [0]         # dán tên L sang list mới: bên ngoài không thấy
    n += 1          # số không sửa được: chỉ đổi n trong hàm
a, k = [1, 2], 5
f(a, k)
print(a, k)         # → [1, 2, 9] 5
b = a               # cùng object
b += [7]
print(a)            # → [1, 2, 9, 7]
b = b + [8]         # list mới
print(a, b)         # → [1, 2, 9, 7] [1, 2, 9, 7, 8]
```

**Cách làm trên giấy:** vẽ mỗi object một ô, mỗi tên một mũi tên. Sửa thì đổi trong ô, gán thì dời mũi tên.

- **Sửa được (mutable):** list, dict, set. **Không sửa được (immutable):** int, float, str, tuple, bool.
- Tuple chứa list thì list bên trong **vẫn sửa được**.
- `==` so **giá trị**, `is` so **có cùng một object không**.

### 2. Alias, shallow copy, deep copy

| Viết | List ngoài | List con bên trong |
|---|---|---|
| `b = a` | chung | chung |
| `a.copy()`, `a[:]`, `list(a)` | riêng | **chung** |
| `copy.deepcopy(a)` | riêng | riêng |

```python
import copy
a = [[1, 2], 3]
b, c, d = a, a.copy(), copy.deepcopy(a)
a[0].append(9)      # sửa list con: c thấy, d không
a.append(4)         # sửa list ngoài: chỉ b thấy
print(b)            # → [[1, 2, 9], 3, 4]
print(c)            # → [[1, 2, 9], 3]
print(d)            # → [[1, 2], 3]
print(a is b, a is c, a[0] is c[0])   # → True False True
```

### 3. Biến trong hàm: LEGB, global, nonlocal

- Tìm tên theo thứ tự: trong hàm (**L**ocal) → hàm bao ngoài (**E**nclosing) → ngoài cùng (**G**lobal) → có sẵn (**B**uilt-in).
- Trong hàm có phép gán `x = ...` hoặc `x += ...` thì `x` là biến **local trong cả hàm**. Đọc `x` trước khi gán sẽ lỗi `UnboundLocalError`.
- Muốn gán cho biến ngoài cùng: `global x`. Muốn gán cho biến của hàm bao ngoài: `nonlocal x`.
- Chỉ đọc, hoặc sửa tại chỗ (`L.append`), thì không cần hai từ khoá này.

```python
x = 1
def ngoai():
    x = 2
    def trong():
        nonlocal x
        x += 10
        return x
    return trong(), x
print(ngoai(), x)   # → (12, 12) 1

def loi():
    print(x)        # x là local vì có dòng gán bên dưới
    x = 5
try:
    loi()
except UnboundLocalError:
    print("UnboundLocalError")   # → UnboundLocalError
```

### 4. Tham số mặc định là list

`[]` mặc định chỉ được tạo **một lần** lúc `def`, nên các lần gọi dùng chung.

```python
def f(x, L=[]):
    L.append(x)
    return L
print(f(1))         # → [1]
print(f(2))         # → [1, 2]
print(f(3, []))     # → [3]
print(f(4))         # → [1, 2, 4]

def dung(x, L=None):        # cách sửa: phải thuộc
    if L is None:
        L = []
    L.append(x)
    return L
print(dung(1), dung(2))     # → [1] [2]
```

### 5. Kiểu dữ liệu: những điều hay bị hỏi

```python
s = "abcdef"
print(s[1:4], s[-2:], s[::-1], s[::2])        # → bcd ef fedcba ace
print(list(range(5, 0, -2)))                  # → [5, 3, 1]
print(7 // 2, -7 // 2, -7 % 3, 2 ** 3, 6 / 2) # → 3 -4 2 8 3.0
L = [3, 1, 2]
print(L.sort(), L)                            # → None [1, 2, 3]
print(sorted("bca"), L.pop(), L.pop(0), L)    # → ['a', 'b', 'c'] 3 1 [2]
A, B = {1, 2, 3}, {2, 3, 4}
print(A & B, A | B, A - B, A ^ B)             # → {2, 3} {1, 2, 3, 4} {1} {1, 4}
print(type({}), type((5)), type((5,)), set()) # → <class 'dict'> <class 'int'> <class 'tuple'> set()
d = {"a": 1, "b": 2, "a": 3}
print(d, d.get("z"), d.get("z", 0))           # → {'a': 3, 'b': 2} None 0
print(" a,b ".strip().split(","), "-".join(["x", "y"]))   # → ['a', 'b'] x-y
```

- `range(a, b)` và lát cắt `[a:b]` **không lấy `b`**.
- `sort`, `append`, `reverse`, `add`, `update` trả về **`None`**. `sorted(L)` trả về list mới.
- In list thì chuỗi bên trong **có nháy**: `['a']`. In riêng chuỗi thì không có nháy.
- `/` luôn ra số thực: `6 / 2` là `3.0`. `//` làm tròn xuống. `round(2.5)` là `2`.
- `for x in d` duyệt **key**. `d.items()` cho cặp `(key, value)`.

### 6. Unpacking, `*args`, `**kwargs`

```python
a, *b, c = [1, 2, 3, 4]
print(a, b, c)                    # → 1 [2, 3] 4
def f(x, *args, y=0, **kwargs):
    return x, args, y, kwargs     # args là tuple, kwargs là dict
print(f(1, 2, 3, y=4, z=5))       # → (1, (2, 3), 4, {'z': 5})
print(f(*[1, 2]), f(**{"x": 7}))  # → (1, (2,), 0, {}) (7, (), 0, {})
```

### 7. Bài kẹo: khuôn phải thuộc

Các bước: tách chuỗi bằng `split(",")`, đổi kiểu `int`/`float`, đưa vào dict, rồi tìm min/max/tổng.

```python
L = ["doublemint,1.5,10", "mentos,0.7,20", "oreo,2.8,5", "chupachups,0.2,30"]
D = {}
for s in L:
    ls = s.split(",")
    D[ls[0]] = int(ls[2])
print(D)                                  # → {'doublemint': 10, 'mentos': 20, 'oreo': 5, 'chupachups': 30}
print(min(D.items(), key=lambda t: t[1])[0])   # → oreo
print(sum(D.values()))                    # → 65
print([k for k, v in D.items() if v > 10])     # → ['mentos', 'chupachups']
print(sorted(D.items(), key=lambda t: t[1], reverse=True)[0])   # → ('chupachups', 30)

dem = {}                                  # đếm số lần xuất hiện
for w in "to be or not to be to".split():
    dem[w] = dem.get(w, 0) + 1
print(dem)                                # → {'to': 3, 'be': 2, 'or': 1, 'not': 1}
```

Quên `min(..., key=...)` thì viết vòng `for` giữ giá trị nhỏ nhất, thầy cũng giải cách đó.

# Buổi 2 | 25/12 | Hàm bậc cao, iterator, generator
cau: tr_sorted_key tr_map_filter code_ch2s_temps code_ch2_sort_stations code_ch2_apply_n code_ch2_custom_filter tr_closure_counter code_ch2s_make_power code_ch2_counter tr_decorator_1 code_ch2s_check_non_empty code_log_call tr_zip_enumerate tr_any_all tr_iterator_can tr_generator code_ch3s_zip3 code_ch3s_even_numbers code_ch3s_mul3

### 1. `lambda`, `map`, `filter`, `sorted`

| Viết | Làm gì |
|---|---|
| `lambda x: x * 2` | hàm một dòng, tự trả về biểu thức sau dấu `:` |
| `map(hàm, L)` | áp hàm cho **từng** phần tử |
| `filter(hàm, L)` | giữ phần tử làm hàm ra **True** |
| `sorted(L, key=hàm, reverse=True)` | list mới, xếp theo giá trị `key` trả về |

```python
L = [28, 31, 35, 29]
print(list(map(lambda c: c * 2, L)))           # → [56, 62, 70, 58]
print(list(filter(lambda c: c > 30, L)))       # → [31, 35]
print(sorted(L, reverse=True))                 # → [35, 31, 29, 28]
ds = [("An", 8), ("Bi", 9), ("Cu", 8)]
print(sorted(ds, key=lambda t: (-t[1], t[0]))) # → [('Bi', 9), ('An', 8), ('Cu', 8)]
print(max(ds, key=lambda t: t[1]))             # → ('Bi', 9)
```

- `map`, `filter`, `zip` phải bọc `list(...)` mới in ra được phần tử, và **chỉ duyệt được một lần**.
- Xếp nhiều tiêu chí: `key` trả về tuple. Dấu `-` trước số nghĩa là giảm dần.

### 2. Callback: truyền hàm làm đối số

Truyền `f` (không có ngoặc) là đưa hàm. `f(x)` là gọi hàm.

```python
def ap_dung(values, func):
    kq = []
    for v in values:
        kq.append(func(v))
    return kq
print(ap_dung([1, 2, 3], lambda x: x ** 2))    # → [1, 4, 9]
```

### 3. Closure: khuôn phải thuộc

Hàm ngoài nhận giá trị cần nhớ, hàm trong dùng nó, hàm ngoài **trả về hàm trong, không có ngoặc**.

```python
def make_power(p):
    def inner(x):
        return x ** p
    return inner
square, cube = make_power(2), make_power(3)
print(square(4), cube(2))        # → 16 8

def create_counter():
    count = 0
    def counter(n=1):
        nonlocal count           # cần vì có phép gán cho count
        count += n
        return count
    return counter
c1, c2 = create_counter(), create_counter()
print(c1(), c1(3), c2())         # → 1 4 1
```

Mỗi lần gọi hàm ngoài tạo một bộ nhớ riêng, nên `c1` và `c2` không ảnh hưởng nhau.

### 4. Decorator: khuôn phải thuộc

`@deco` đặt trên `def f` nghĩa là `f = deco(f)`. Nhớ **hai chữ `return`**: wrapper trả về kết quả, decorator trả về wrapper.

```python
def check_non_empty(func):
    def wrapper(*args, **kwargs):
        if len(args[0]) == 0:
            raise ValueError("Danh sách rỗng")
        result = func(*args, **kwargs)
        return result            # thiếu dòng này thì hàm trả về None
    return wrapper               # không có ngoặc

@check_non_empty
def mean(values):
    return sum(values) / len(values)

print(mean([10, 20, 30]))        # → 20.0
try:
    mean([])
except ValueError as e:
    print(e)                     # → Danh sách rỗng
```

- Muốn in log thì thêm `print(func.__name__, args)` trước khi gọi `func`.
- Đề yêu cầu giữ tên hàm gốc thì thêm `from functools import wraps` và `@wraps(func)` ngay trên `def wrapper`.
- Hai decorator chồng nhau: cái **gần `def` nhất** bọc trước, cái **trên cùng** chạy trước.

### 5. `enumerate`, `zip`, `any`, `all`

```python
ten, diem = ["An", "Bi", "Cu"], [8, 9]
print(list(zip(ten, diem)))              # → [('An', 8), ('Bi', 9)]
print(list(enumerate(ten, start=1)))     # → [(1, 'An'), (2, 'Bi'), (3, 'Cu')]
print(dict(zip(ten, diem)))              # → {'An': 8, 'Bi': 9}
print(any(x > 8 for x in diem), all(x > 8 for x in diem))   # → True False
print(any([]), all([]))                  # → False True
```

`zip` dừng ở dãy **ngắn nhất**.

### 6. Iterator và generator

- **Iterable:** duyệt được bằng `for` (list, str, dict, set, tuple).
- **Iterator:** lấy từng phần tử bằng `next()`, hết thì lỗi `StopIteration`. Tạo bằng `iter(L)`.
- **Generator:** hàm có `yield`. Gọi hàm **chưa chạy gì**, mỗi `next()` chạy tới `yield` kế tiếp rồi dừng.
- Iterator và generator đi tới một chiều, duyệt hết là cạn.

```python
class EvenNumbers:               # khuôn iterator
    def __init__(self, start, end):
        self.current = start if start % 2 == 0 else start + 1
        self.end = end
    def __iter__(self):
        return self
    def __next__(self):
        if self.current > self.end:
            raise StopIteration
        value = self.current
        self.current += 2
        return value
print(list(EvenNumbers(3, 9)))   # → [4, 6, 8]

def boi_ba(start, end):          # khuôn generator
    for n in range(start, end + 1):
        if n % 3 == 0:
            yield n
g = boi_ba(1, 10)
print(next(g), list(g), list(g)) # → 3 [6, 9] []
```

Dòng cuối: `next` lấy `3`, `list` lấy phần còn lại, lần sau đã cạn nên rỗng.

# Buổi 3 | 26/12 | OOP và NumPy
cau: tr_super_init tr_class_attr tr_operator_vector code_oop_hcn code_oop_student code_oop_shapes code_oop_phanso tr_np_vs_list tr_np_axis tr_np_view_copy code_np_tao_mang code_np_index code_np_organize code_np_stats

### 1. Class: khuôn phải thuộc

```python
class Student:
    so_luong = 0                         # thuộc tính lớp: dùng chung
    def __init__(self, name, scores):
        self.name = name                 # thuộc tính riêng từng object
        self.scores = scores
        Student.so_luong += 1
    def average(self):
        return sum(self.scores) / len(self.scores)
    def __str__(self):                   # print(obj) gọi hàm này
        return f"{self.name}: {self.average()}"

s1, s2 = Student("An", [8, 9]), Student("Bi", [6, 7])
print(s1)                                # → An: 8.5
print(Student.so_luong, s2.average())    # → 2 6.5
```

- Mọi phương thức có `self` đầu tiên. Dùng thuộc tính phải viết `self.name`.
- `__str__` phải **`return` chuỗi**, không `print`.
- Kiểm tra dữ liệu sai: `raise ValueError("...")` ở đầu `__init__`.

### 2. Kế thừa và `super()`

```python
class Shape:
    def __init__(self, name):
        self.name = name
    def area(self):
        return 0
    def __str__(self):
        return f"{self.name}: {self.area()}"

class Rectangle(Shape):
    def __init__(self, name, w, h):
        super().__init__(name)           # không có self trong ngoặc
        self.w = w
        self.h = h
    def area(self):                      # ghi đè
        return self.w * self.h

class Square(Rectangle):
    def __init__(self, name, side):
        super().__init__(name, side, side)

print(Rectangle("CN", 2, 3))             # → CN: 6
print(Square("V", 4))                    # → V: 16
print(isinstance(Square("V", 1), Shape)) # → True
```

- Lớp con có `__init__` riêng mà **quên `super().__init__(...)`** thì thiếu thuộc tính của cha, dùng tới sẽ lỗi `AttributeError`.
- Gọi phương thức: Python tìm ở lớp con trước, không có mới lên lớp cha.

### 3. Nạp chồng toán tử

| Viết | Python gọi | Trả về |
|---|---|---|
| `a + b`, `a - b` | `__add__`, `__sub__` | object **mới** |
| `a * b`, `a / b` | `__mul__`, `__truediv__` | object **mới** |
| `a == b`, `a < b`, `a > b` | `__eq__`, `__lt__`, `__gt__` | True/False |
| `print(a)`, `len(a)` | `__str__`, `__len__` | chuỗi, số nguyên |

```python
import math
class PhanSo:
    def __init__(self, tu, mau):
        if mau == 0:
            raise ValueError("Mẫu phải khác 0")
        g = math.gcd(tu, mau)            # rút gọn
        self.tu = tu // g
        self.mau = mau // g
    def __add__(self, o):
        return PhanSo(self.tu * o.mau + o.tu * self.mau, self.mau * o.mau)
    def __mul__(self, o):
        return PhanSo(self.tu * o.tu, self.mau * o.mau)
    def __eq__(self, o):
        return self.tu * o.mau == o.tu * self.mau
    def __lt__(self, o):                 # so chéo: đúng khi hai mẫu dương
        return self.tu * o.mau < o.tu * self.mau
    def __str__(self):
        return f"{self.tu}/{self.mau}"
a, b = PhanSo(1, 2), PhanSo(1, 3)
print(a + b, a * b, a < b, a == PhanSo(2, 4))   # → 5/6 1/6 False True
```

Số phức làm y khuôn này. Cộng: `(a + c, b + d)`. Nhân: `(ac - bd, ad + bc)`.

### 4. NumPy: tạo mảng, lấy phần tử

```python
import numpy as np
A = np.arange(1, 13).reshape(3, 4)       # số 1 đến 12, 3 hàng 4 cột
print(A.shape, A.ndim, A.size)           # → (3, 4) 2 12
print(A[0], A[-1, 0], A[:, 1])           # → [1 2 3 4] 9 [ 2  6 10]
print(A[0:2, 1:3].tolist())              # → [[2, 3], [6, 7]]
print(A[A > 9])                          # → [10 11 12]
print(A[(A > 3) & (A % 2 == 0)])         # → [ 4  6  8 10 12]
print(np.zeros(3), np.linspace(0, 1, 3)) # → [0. 0. 0.] [0.  0.5 1. ]
```

- `A[hàng, cột]`. Dấu `:` là lấy hết.
- `arange` cho **bước**, không lấy điểm cuối. `linspace` cho **số điểm**, lấy cả điểm cuối.
- Nối điều kiện bằng `&`, `|` và **ngoặc từng điều kiện**. Không dùng `and`, `or`.

### 5. NumPy: tính toán

```python
import numpy as np
a = np.array([1, 2, 3])
print(a * 2, [1, 2, 3] * 2)              # → [2 4 6] [1, 2, 3, 1, 2, 3]
print(a + np.array([10, 20, 30]))        # → [11 22 33]
M = np.array([[1, 2, 3], [4, 5, 6]])
print(M.sum(), M.sum(axis=0), M.sum(axis=1))   # → 21 [5 7 9] [ 6 15]
print(M.mean(axis=1), M.max(axis=0), a.argmax())   # → [2. 5.] [4 5 6] 2
print((a > 1).sum(), (a > 1).any())      # → 2 True
b = a[0:2]                               # view: chung dữ liệu với a
b[0] = 99
c = a[0:2].copy()                        # bản riêng
c[1] = 0
print(a)                                 # → [99  2  3]
```

- `axis=0`: gộp dọc, ra kết quả cho **từng cột**. `axis=1`: gộp ngang, ra cho **từng hàng**.
- Cắt mảng NumPy là **view** (sửa là đổi mảng gốc). Lọc bằng điều kiện thì ra bản riêng.
- Phép tính áp cho **từng phần tử**, không cần vòng lặp. `argmax()` cho **vị trí** của số lớn nhất.

# Buổi 4 | 27/12 | Pandas, thi thử, ôn câu sai
cau: tr_ch8s_iloc tr_pd_add_nan tr_pd_groupby_sum code_pd_series_phone code_pd_animal code_pd_fruit

### 1. Series

```python
import pandas as pd
s = pd.Series([1000, 600, 300], index=["Iphone", "Oppo", "Nokia"])
print(s["Oppo"], s.iloc[0])              # → 600 1000
print(s.max(), s.idxmax())               # → 1000 Iphone
print(list(s[s > 500].index))            # → ['Iphone', 'Oppo']
print((s + 200).tolist())                # → [1200, 800, 500]
print(s.sort_values().index[0])          # → Nokia
t = pd.Series([1, 1], index=["Oppo", "Vivo"])
print((s + t).isna().sum())              # → 3
```

- `max()` cho **giá trị**, `idxmax()` cho **nhãn**.
- Cộng hai Series thì ghép theo nhãn. Nhãn chỉ có ở một bên ra `NaN`.

### 2. DataFrame: tạo và chọn

```python
import pandas as pd
df = pd.DataFrame({
    "Name": ["Coconut", "Banana", "Mango"],
    "Origin": ["Ben Tre", "Ben Tre", "Long An"],
    "Price": [10.2, 2.5, 7.5]
}, index=["D1", "D2", "D3"])
print(df.shape, list(df.columns))        # → (3, 3) ['Name', 'Origin', 'Price']
print(df.loc["D2", "Name"], df.iloc[2, 0])            # → Banana Mango
print(df.loc["D1":"D2"].shape, df.iloc[0:1].shape)    # → (2, 3) (1, 3)
print(df.loc[["D1", "D3"], ["Name", "Price"]].shape)  # → (2, 2)
print(df[df["Price"] > 5]["Name"].tolist())           # → ['Coconut', 'Mango']
print(df[(df["Price"] > 5) & (df["Origin"] == "Ben Tre")]["Name"].tolist())   # → ['Coconut']
print(df.loc[df["Price"].idxmax(), "Name"])           # → Coconut
```

| Viết | Được gì |
|---|---|
| `df["Price"]` | một cột (Series) |
| `df[["Name", "Price"]]` | nhiều cột (DataFrame, **hai cặp ngoặc**) |
| `df.loc[nhãn hàng, tên cột]` | theo **nhãn**, lát cắt **gồm** điểm cuối |
| `df.iloc[số hàng, số cột]` | theo **vị trí**, lát cắt **không gồm** điểm cuối |

### 3. Thống kê, sắp xếp, `groupby`

```python
import pandas as pd
df = pd.DataFrame({"Name": ["Coconut", "Banana", "Mango"],
                   "Origin": ["Ben Tre", "Ben Tre", "Long An"],
                   "Price": [10.0, 2.0, 7.5]})
print(df["Price"].mean(), df["Price"].sum())          # → 6.5 19.5
print(df.groupby("Origin")["Price"].mean().to_dict()) # → {'Ben Tre': 6.0, 'Long An': 7.5}
print(df["Origin"].value_counts().to_dict())          # → {'Ben Tre': 2, 'Long An': 1}
print(df.sort_values("Price", ascending=False)["Name"].tolist())   # → ['Coconut', 'Mango', 'Banana']
df["Sale"] = df["Price"] * 0.5                        # thêm cột
df = df.drop(columns=["Origin"])                      # drop trả về bảng mới
print(list(df.columns))                               # → ['Name', 'Price', 'Sale']
```

### 4. Xử lý dữ liệu cơ bản (mục 8 trong slide ôn tập)

Slide ôn tập chỉ ghi tên mục này. Phần dưới lấy theo file Demo 2 của chương 10: xem dữ liệu, lọc, xử lý ô thiếu, bỏ ngoại lệ.

```python
import numpy as np
import pandas as pd
data = pd.DataFrame({"name": ["An", "Bi", "Cu", "Du"],
                     "department": ["Sales", "IT", "Sales", "HR"],
                     "age": [20, np.nan, 40, 30]})
print(data.isna().sum().to_dict())       # → {'name': 0, 'department': 0, 'age': 1}
print(data.dropna().shape)               # → (3, 3)
data["age"] = data["age"].fillna(data["age"].mean())
print(data["age"].tolist())              # → [20.0, 30.0, 40.0, 30.0]
print(data[data["department"].isin(["Sales", "HR"])]["name"].tolist())   # → ['An', 'Cu', 'Du']
tb, lech = data["age"].mean(), data["age"].std()
sach = data[(data["age"] > tb - 3 * lech) & (data["age"] < tb + 3 * lech)]
print(len(sach))                         # → 4
```

- Đọc file: `pd.read_csv("employee.csv")`. Xem nhanh: `head()`, `tail()`, `shape`, `columns`, `info()`, `describe()`.
- Điền ô thiếu: cột số dùng `mean()` hoặc `median()`, cột chữ dùng `mode()[0]`.
- Ngoại lệ: giữ các hàng nằm trong khoảng trung bình ± 3 lần độ lệch chuẩn.

### 5. Trước khi vào phòng thi

1. Viết lại ra giấy, không nhìn: **closure, decorator, iterator, generator, class có kế thừa, phân số, bài kẹo**.
2. Thi thử một đề 90 phút, viết tay trước rồi mới gõ vào web.
3. Làm lại các câu sai, đọc bảng bẫy một lượt.

**Trong phòng thi:** làm tracing trước. Câu viết code thì viết khung (`def`, `class`, `return`) trước rồi điền ruột, không bỏ trống câu nào. Cuối giờ dò dấu `:`, `self`, `return`, ngoặc.
