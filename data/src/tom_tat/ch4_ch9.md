## 4. Quản lý biến trong Python

Khi gán, sao chép hay truyền biến vào hàm: cái gì dùng chung, cái gì riêng? Đề gần như chắc chắn có câu "đoạn code này in ra gì" thuộc chương này.

### 4.1 Ý tưởng cốt lõi: sửa object hay gán lại tên ⭐

Biến là **cái tên dán lên một object**, không phải cái hộp chứa giá trị. Gặp mỗi lệnh, hỏi: lệnh này **sửa tại chỗ** object, hay **gán lại tên** sang object khác?

**Cách làm trên giấy:** kẻ bảng, mỗi cột một object (list, set, dict), mỗi hàng một lệnh. Sửa thì đổi giá trị trong cột, gán lại thì chuyển tên sang cột khác.

| Sửa tại chỗ: mọi tên cùng thấy | Gán lại tên: chỉ tên đó đổi |
|---|---|
| `L.append(x)`, `L.extend(...)`, `L.insert(i, x)` | `a = ...` |
| `L.pop()`, `L.remove(x)`, `L.clear()` | `a = a + [1]` |
| `L.sort()`, `L.reverse()` | `a = sorted(a)` |
| `L[0] = ...`, `D[k] = ...`, `D.update(...)` | `s = s.upper()` |
| `S.add(x)`, `S.discard(x)` | `x += 1` khi `x` là số, chuỗi, tuple |
| `L += [x]` khi `L` là list | |

```python
a = [1, 2]
b = a               # không sao chép: hai tên, một list
print(a is b)       # → True
b.append(3)         # sửa tại chỗ: a cũng thấy
print(a, b)         # → [1, 2, 3] [1, 2, 3]
b = b + [4]         # gán lại tên: b sang list mới
print(a, b)         # → [1, 2, 3] [1, 2, 3, 4]
a.append(5)         # hai list đã riêng
print(a, b, a is b) # → [1, 2, 3, 5] [1, 2, 3, 4] False

a = b = [1, 2]
b[0] = 9            # vế trái là một ô: sửa tại chỗ
print(a)            # → [9, 2]
b = [7, 7]          # vế trái là tên: gán lại
print(a, b)         # → [9, 2] [7, 7]

L = [3, 1, 2]
r = L.sort()
print(r, L)         # → None [1, 2, 3]
print(L.pop(), L)   # → 3 [1, 2]
```

- **Alias** (bí danh): hai tên của cùng một object, tạo ra bởi `b = a`.
- Vế phải tính xong trước, rồi mới dán tên ở vế trái.
- Nhìn vế trái dấu `=`: tên đứng một mình là gán lại tên, một ô (`b[0]`, `d["k"]`) là sửa tại chỗ.
- `print(x, y)` tính các đối số từ trái sang phải xong mới in. Vì vậy `print(L.pop(), L)` in `L` sau khi đã xóa.
- Tên biến là gì không ảnh hưởng kết quả. Chỉ cú pháp của lệnh quyết định.

**Dễ sai:**
- Tưởng `b = a` tạo bản sao. Muốn bản sao phải viết `b = a.copy()`.
- Tưởng `b = b + [4]` giống `b.append(4)`. Lệnh đầu tạo list mới, lệnh sau sửa list cũ.
- Viết `L = L.sort()` thì `L` thành `None`. Viết `L.sort()` hoặc `L = sorted(L)`.
- `pop` cũng sửa tại chỗ, nhưng trả về phần tử vừa xóa chứ không phải `None`.

### 4.2 `==` và `is` ⭐

`==` hỏi **nội dung có giống nhau không**. `is` hỏi **có phải cùng một object không** (cùng `id()`).

```python
a = [1, 2, 3]
b = [1, 2, 3]       # viết lại [...]: list mới
c = a               # cùng list với a
print(a == b, a is b)                  # → True False
print(a == c, a is c)                  # → True True
print(id(a) == id(c), id(a) == id(b))  # → True False
c.append(4)
print(a, b, a == b)                    # → [1, 2, 3, 4] [1, 2, 3] False

print([1, 2] == [2, 1], (1, 2) == (1, 2))  # → False True
print({1, 2} == {2, 1})                # → True
p, q = [], []
print(p == q, p is q)                  # → True False
x = None
print(x is None, x is not None)        # → True False
m, n = 5, 5
print(m is n, int("257") is int("257"))  # → True False
```

- List, tuple so **từng vị trí**. Set chỉ cần cùng các phần tử, không kể thứ tự.
- `c = a` thì cùng object. Viết lại `[...]`, hoặc `.copy()`, `list(a)`, `a[:]` thì là object mới.
- `is` chủ yếu dùng với `None`: `if x is None:`, `if x is not None:`. Cả chương trình chỉ có một object `None`.
- So số, chuỗi thì luôn dùng `==`. CPython dùng lại object cho số nguyên từ `-5` đến `256`, nên `is` với số cho kết quả khó đoán.
- Con số `id(...)` khác nhau giữa các lần chạy. Đề chỉ hỏi hai `id` có bằng nhau không.

**Dễ sai:** thấy hai list in ra giống nhau rồi kết luận `is` là `True`. Phải xem hai tên được tạo ra thế nào.

### 4.3 Immutable và mutable ⭐

| Immutable (không sửa tại chỗ được) | Mutable (sửa tại chỗ được) |
|---|---|
| int, float, bool, **str**, **tuple**, frozenset | **list**, **dict**, **set** |

"Đổi" một object immutable thực ra là tạo object mới rồi gán lại tên. Vì vậy số, chuỗi dùng chung nhiều tên vẫn an toàn.

**Quy tắc của `a += b`:**
- `a` là list: nối vào chính list đó, giống `a.extend(b)`. Mọi alias đều thấy.
- `a` là số, chuỗi, tuple: làm `a = a + b`, tạo object mới. Alias giữ object cũ.

```python
x = 5
y = x
y += 1
print(x, y)         # → 5 6
s = t = "abc"
t.upper()           # tạo chuỗi mới nhưng không ai giữ
print(s, t)         # → abc abc
t = t.upper()
print(s, t)         # → abc ABC
L = K = [1, 2]
K += [3]            # list: sửa tại chỗ
print(L, K)         # → [1, 2, 3] [1, 2, 3]
K = K + [4]         # list mới: L giữ nguyên
print(L, K)         # → [1, 2, 3] [1, 2, 3, 4]
u = v = (1, 2)
v += (3,)           # tuple: tạo tuple mới
print(u, v, u is v) # → (1, 2) (1, 2, 3) False
K = [1, 2]
K += (3, 4)         # như extend: nhận mọi thứ duyệt được
K += "ab"           # thêm từng ký tự
print(K)            # → [1, 2, 3, 4, 'a', 'b']
```

#### Tuple chứa list và các lỗi TypeError ⭐

```python
tp = ([1], 2)
tp[0].append(9)     # list bên trong vẫn sửa được
print(tp)           # → ([1, 9], 2)
try:
    tp[0] = [5]     # đổi ô của tuple: cấm
except TypeError as e:
    print(e)        # → 'tuple' object does not support item assignment
try:
    tp[0] += [7]    # nối vào list xong mới gán lại ô: báo lỗi
except TypeError:
    print("TypeError")   # → TypeError
print(tp)           # → ([1, 9, 7], 2)
try:
    "abc"[0] = "X"
except TypeError as e:
    print(e)        # → 'str' object does not support item assignment
try:
    [1] + (5,)      # phép + của list chỉ nối list với list
except TypeError as e:
    print(e)        # → can only concatenate list (not "tuple") to list
```

- Tuple chỉ cấm đổi "ô nào giữ object nào". Object nằm trong ô vẫn tự thay đổi được.
- **Bẫy `tp[0] += [7]`:** có lỗi, nhưng list bên trong **vẫn đã bị sửa**.
- Muốn "đổi" ký tự của chuỗi thì tạo chuỗi mới: `s = "X" + s[1:]`.

**Dễ sai:**
- Gọi `s.upper()`, `s.replace(...)`, `s.strip()` mà không gán lại thì `s` không đổi.
- `K += [3]` sửa list cũ, `K = K + [3]` tạo list mới. Hai lệnh khác nhau.

### 4.4 Alias, shallow copy, deep copy ⭐

| Viết | List ngoài | List con bên trong |
|---|---|---|
| Alias: `b = a` | chung | chung |
| Shallow copy: `a.copy()`, `list(a)`, `a[:]` | **riêng** | **chung** |
| Deep copy: `copy.deepcopy(a)` | riêng | riêng |

```python
import copy
original = [["A01", 32.5], ["A02", 18.2]]
alias = original
shallow = original.copy()
deep = copy.deepcopy(original)
print(alias is original, shallow is original, deep is original)  # → True False False
print(shallow[0] is original[0], deep[0] is original[0])         # → True False
shallow[0][1] = 99.9     # sửa list con: original cũng thấy
shallow.append("X")      # sửa list ngoài: chỉ shallow có
print(original)          # → [['A01', 99.9], ['A02', 18.2]]
print(shallow)           # → [['A01', 99.9], ['A02', 18.2], 'X']
print(deep)              # → [['A01', 32.5], ['A02', 18.2]]
shallow[1] = ["Z", 0]    # thay cả ô: original không đổi
print(original[1], shallow[1])   # → ['A02', 18.2] ['Z', 0]

a = [1, 2, 3]
b = a.copy()
b[0] = 99
print(a, b)              # → [1, 2, 3] [99, 2, 3]
d = {"k": [1]}
d2 = d.copy()            # dict.copy() cũng là shallow
d2["k"].append(2)
d2["m"] = 0
print(d, d2)             # → {'k': [1, 2]} {'k': [1, 2], 'm': 0}
```

- Shallow copy: **đi vào trong list con mà sửa** thì cả hai bên thấy. **Thay ô, thêm ô, xóa ô** ở list ngoài thì chỉ bản đó đổi.
- List chỉ chứa số, chuỗi thì shallow là đủ, vì các phần tử này không ai sửa tại chỗ được.
- List lồng, dict chứa list mà muốn độc lập hoàn toàn thì `import copy` và dùng `copy.deepcopy`.

**Bẫy `[[0] * 3] * 3`:** ba hàng là **cùng một list**.

```python
g = [[0] * 3] * 3
g[0][0] = 1
print(g, g[0] is g[1])   # → [[1, 0, 0], [1, 0, 0], [1, 0, 0]] True
h = [[0] * 3 for _ in range(3)]   # đúng: mỗi hàng một list mới
h[0][0] = 1
print(h)                 # → [[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

**Dễ sai:**
- Thấy `.copy()` là kết luận hai bên độc lập hoàn toàn. List con vẫn chung.
- Ngược lại, tưởng `shallow.append("X")` làm `original` cũng có `"X"`. List ngoài là riêng.

### 4.5 LEGB, global, nonlocal ⭐

Python tìm tên theo thứ tự, thấy ở đâu dừng ở đó: **L**ocal (hàm đang chạy) → **E**nclosing (hàm bao ngoài) → **G**lobal (cấp file) → **B**uilt-in (có sẵn: `len`, `print`, `list`).

| Trong hàm muốn | Cần viết |
|---|---|
| Chỉ đọc biến ngoài | không cần gì |
| Sửa tại chỗ list ngoài (`items.append(1)`) | không cần gì |
| Gán cho biến cấp file | `global x` |
| Gán cho biến của hàm bao ngoài | `nonlocal x` |

```python
x = "global"
def outer():
    x = "outer"          # x mới của outer, không đè x Global
    def inner():
        print(x)         # Local không có, lấy ở Enclosing
    inner()
outer()                  # → outer
print(x)                 # → global

count = 0
def increase():
    global count
    count += 1
    return count
print(increase(), increase())   # → 1 2

def outer2():
    y = 1
    def inner2():
        nonlocal y       # y của outer2
        y += 1
    inner2()
    inner2()
    return y
print(outer2())          # → 3

total, items = 0, []
def set_local(n):
    total = n            # tạo total local
    return total
def add_item(v):
    items.append(v)      # sửa tại chỗ: bên ngoài thấy
def reset():
    items = []           # items local: bên ngoài không đổi
def show():
    return total         # chỉ đọc: lấy ở Global
add_item(1)
reset()
print(set_local(5), total, show(), items)   # → 5 0 0 [1]
```

#### Lỗi UnboundLocalError ⭐

Trong hàm có phép gán cho `x` ở **bất kỳ dòng nào** thì `x` là local của **cả hàm**. Đọc `x` trước khi gán là lỗi, Python không quay ra lấy `x` Global.

```python
x = total = 10
def doc_truoc():
    print(x)             # lỗi ngay ở đây, vì bên dưới có gán x
    x = 5
def add_wrong(n):
    total = total + n    # thiếu global
def outer():
    y = 1
    def inner():
        y += 1           # thiếu nonlocal
    inner()
try:
    doc_truoc()
except UnboundLocalError as e:
    print(e)             # → cannot access local variable 'x' where it is not associated with a value
try:
    add_wrong(5)
except UnboundLocalError:
    print("UnboundLocalError")   # → UnboundLocalError
try:
    outer()
except UnboundLocalError:
    print("UnboundLocalError")   # → UnboundLocalError
```

- "Gán" gồm `x = ...`, `x += ...`, `for x in ...`, và tham số tên `x`.
- Python quyết định `x` là local từ lúc đọc `def`, trước khi hàm chạy. Vì vậy dòng đọc nằm trên dòng gán cũng lỗi.
- `count += 1` vừa đọc vừa gán, nên thiếu `global` là lỗi.
- `nonlocal x` chỉ dùng khi hàm bao ngoài đã có `x`, không dùng cho biến Global. Sai thì báo `SyntaxError: no binding for nonlocal 'x' found` ngay khi đọc code.
- Python bắt khai báo `global` để hàm không vô tình ghi đè biến bên ngoài.

**Dễ sai:** tưởng gán `x = ...` trong hàm đổi được `x` bên ngoài. Không có `global` thì bên ngoài giữ nguyên.

#### Shadowing: đặt tên trùng hàm có sẵn

```python
list = [1, 2]            # che mất hàm list()
try:
    list("ab")
except TypeError as e:
    print(e)             # → 'list' object is not callable
del list                 # xóa tên vừa đặt, hàm có sẵn dùng lại được
print(list("ab"))        # → ['a', 'b']
```

Trong bài thi đừng đặt tên biến là `list`, `dict`, `sum`, `max`, `min`, `str`.

### 4.6 Truyền đối số vào hàm ⭐

Gọi `f(data)` giống như chạy lệnh `tham_số = data`: tham số là **tên mới dán lên cùng object**, không có bản sao. Cách này gọi là *call by object reference* hay *pass by assignment*.

- Trong hàm **sửa tại chỗ** thì bên ngoài thấy. **Gán lại tên** thì bên ngoài không thấy.
- **Tham số** là tên viết ở dòng `def`. **Đối số** là giá trị đưa vào lúc gọi.
- Tham số luôn là tên local, dù trùng tên với biến bên ngoài.

```python
def increase(value):
    value += 1               # số: value sang object mới
    print("Trong:", value)
number = 10
increase(number)             # → Trong: 11
print("Ngoài:", number)      # → Ngoài: 10

def change_list(values):
    values.append(99)        # sửa list gốc
    values = [100, 200]      # chỉ đổi tên local
    return values
original = [10, 20]
result = change_list(original)
print(original, result)      # → [10, 20, 99] [100, 200]

def f1(v): v += [200]        # sửa tại chỗ
def f2(v): v = v + [200]     # list mới, xong hàm là mất
a, b = [1], [1]
f1(a)
f2(b)
print(a, b)                  # → [1, 200] [1]

def bump(number):            # trùng tên vẫn là biến local
    number = number + 1
    return number
print(bump(number), number)  # → 11 10
```

- Số, chuỗi, tuple truyền vào hàm thì hàm không sửa tại chỗ được. Muốn đổi thì hàm `return` giá trị mới, bên ngoài tự gán lại.
- Không muốn hàm sửa list gốc thì truyền bản sao: `f(orig.copy())`.
- Hàm không có `return` thì trả về `None`.

```python
def shout(s):
    s = s.upper()            # chỉ đổi tên s trong hàm
def shout_ok(s):
    return s.upper()
msg = "hi"
shout(msg)
print(msg)                   # → hi
msg = shout_ok(msg)
print(msg)                   # → HI

def add99(values):
    values.append(99)
orig = [10, 20]
add99(orig.copy())
print(orig)                  # → [10, 20]
print(add99(orig), orig)     # → None [10, 20, 99]
```

**Dễ sai:**
- Tưởng `values = [100, 200]` trong hàm làm `original` đổi theo.
- Quên rằng `append` chạy **trước** lệnh gán lại vẫn có tác dụng: `original` là `[10, 20, 99]`.

### 4.7 Tham số mặc định là list (mutable default argument) ⭐

Giá trị mặc định chỉ được tạo **một lần**, lúc Python chạy dòng `def`. Các lần gọi không truyền list sẽ **dùng chung** một list.

```python
def add_station(station, stations=[]):      # SAI
    stations.append(station)
    return stations
print(add_station("A01"))         # → ['A01']
print(add_station("A02"))         # → ['A01', 'A02']
print(add_station("B01", ["X"]))  # → ['X', 'B01']
print(add_station("A03"))         # → ['A01', 'A02', 'A03']

def add_station_ok(station, stations=None): # ĐÚNG: phải thuộc
    if stations is None:
        stations = []             # chạy lại mỗi lần gọi: list mới
    stations.append(station)
    return stations
print(add_station_ok("A01"))      # → ['A01']
print(add_station_ok("A02"))      # → ['A02']
```

Các lần gọi không truyền list đều trả về **cùng một list**. `__defaults__` cho xem giá trị mặc định đang cất trong hàm:

```python
def f(n, lst=[]):
    lst.append(n)
    return lst
print(f.__defaults__)      # → ([],)
r1 = f(1)
r2 = f(2)
print(r1, r2, r1 is r2)    # → [1, 2] [1, 2] True
r3 = f(3, [])              # list riêng: không đụng list mặc định
r4 = f(4)
print(r1, r3, r4)          # → [1, 2, 4] [3] [1, 2, 4]
print(f.__defaults__)      # → ([1, 2, 4],)

def add_total(x, total=0): # mặc định là số: an toàn
    total += x
    return total
print(add_total(5), add_total(5))   # → 5 5
```

- Bẫy xảy ra với mọi mặc định mutable: `[]`, `{}`, `set()`. Tên tham số không quan trọng.
- Mặc định là số, chuỗi, `None` thì an toàn vì không bị sửa tại chỗ.

**Dễ sai:**
- Viết `r1` là `[1]`. Lúc in, list chung đã là `[1, 2]`.
- Tưởng lần gọi có truyền list riêng sẽ "xóa" list mặc định. Nó vẫn giữ nguyên phần tử cũ.

### 4.8 Đáp án các câu code tracing trong slide ôn tập ⭐

Ba câu này là đề trong slide ôn tập của thầy. Che các dòng `# →`, tự làm ra giấy rồi mới so.

#### Slide 13 ⭐

```python
def A(list1):
    list1.append(2*list1[0])
    print(list1)
def B(list2):
    list2.append(2+list2[1])
    list2 = []
    print(list2)
def C(list1,list2):
    A(list1)
    print(list1)
    print(list2)
    B(list2)
    print(list2)

a = [0,1]
b = [2,3]
C(a,b)
# → [0, 1, 0]
# → [0, 1, 0]
# → [2, 3]
# → []
# → [2, 3, 5]
```

- A thêm `2*0 = 0` vào list của `a`. `append` sửa tại chỗ nên A và C cùng in `[0, 1, 0]`.
- B thêm `2+3 = 5` vào list của `b`, rồi `list2 = []` chỉ chuyển tên `list2` **của B** sang list rỗng.
- `list2` của C vẫn là list của `b`, nên dòng cuối là `[2, 3, 5]`. Mỗi hàm có tên local riêng dù trùng chữ.

**Dễ sai:** viết dòng cuối là `[]`. Chỉ khi B dùng `list2.clear()` (sửa tại chỗ) thì bên ngoài mới rỗng:

```python
def B2(list2):
    list2.append(2+list2[1])
    list2.clear()
    print(list2)
b = [2, 3]
B2(b)        # → []
print(b)     # → []
```

#### Slide 14 ⭐

```python
def myfunc(n):
    M = list(range(n,0,-1))
    P = M
    print(M)
    M[0] = n+1
    print(P)
    Q = P + [10]
    Q.sort()
    print(Q)
    P.pop()
    print(P)
    return [P, M, Q]

print(myfunc(2))
# → [2, 1]
# → [3, 1]
# → [1, 3, 10]
# → [3]
# → [[3], [3], [1, 3, 10]]
```

- `range(2, 0, -1)` đếm lùi, không lấy `0`: ra `[2, 1]`. Với `n = 3` thì là `[3, 2, 1]`.
- `P = M` là alias, nên `M[0] = 3` hiện ở `P`, và `P.pop()` (xóa phần tử cuối) hiện ở `M`.
- `P + [10]` tạo list mới, nên `Q` riêng: `Q.sort()` và `P.pop()` không ảnh hưởng nhau. List trả về có `[3]` hai lần vì `P` và `M` là một.

**Dễ sai:** tưởng `M[0] = 3` không đổi `P`, hoặc `P + [10]` thêm 10 vào `P`.

**Nếu đổi `P = M` thành `P = M[:]`** (bản sao) thì ba list đều riêng:

```python
def myfunc_copy(n):
    M = list(range(n,0,-1))
    P = M[:]
    print(M)
    M[0] = n+1
    print(P)
    Q = P + [10]
    Q.sort()
    print(Q)
    P.pop()
    print(P)
    return [P, M, Q]

print(myfunc_copy(2))
# → [2, 1]
# → [2, 1]
# → [1, 2, 10]
# → [2]
# → [[2], [3, 1], [1, 2, 10]]
```

#### Slide 15 ⭐

```python
def myfunc(n):
    M = set({1,5,2,5,4,1,2,3,2})
    P = M
    print(M)
    M.add(n)
    print(P)
    Q = P.intersection(set({n,1,2}))
    print(Q)
    P.clear()
    print(P)
    return [M, P, Q]

print(myfunc(10))
# → {1, 2, 3, 4, 5}
# → {1, 2, 3, 4, 5, 10}
# → {1, 10, 2}
# → set()
# → [set(), set(), {1, 10, 2}]
```

- Set tự bỏ phần tử trùng. Bọc thêm `set(...)` không đổi nội dung.
- `P = M` là alias: `add` và `clear` qua tên nào thì cả hai cùng thấy. Vì vậy `P` có `10`, và cuối cùng `M` cũng rỗng.
- `intersection` trả về set **mới** gồm phần chung, không sửa `P`. `Q` không bị `clear` ảnh hưởng.
- Set không có thứ tự. Máy in `{1, 10, 2}`, trên giấy viết `{1, 2, 10}` cũng đúng (nên viết tăng dần).

**Dễ sai:** viết set rỗng là `{}`. `{}` là dict rỗng, set rỗng in ra `set()`.

**Nếu đổi `P = M` thành `P = M.copy()`** thì `P` không có `10`, và `clear` không đụng tới `M`:

```python
def myfunc_copy(n):
    M = set({1,5,2,5,4,1,2,3,2})
    P = M.copy()
    M.add(n)
    Q = P.intersection(set({n,1,2}))
    P.clear()
    return [M, P, Q]

print(myfunc_copy(10))   # → [{1, 2, 3, 4, 5, 10}, set(), {1, 2}]
```

**Ghi nhớ chung:** `append`, `pop`, `sort`, `add`, `clear`, `L[i] = ...` thì mọi tên của object đều thấy, kể cả ngoài hàm. `P + [10]`, `intersection`, `x = []` tạo object mới, object cũ không đổi.

## 9. Đề luyện code tracing thêm

Tám câu gom bẫy của chương 4 (quản lý biến) và chương 3 (iterator, generator). Che các dòng `# →`, viết kết quả ra giấy rồi mới so.

#### Câu 1: `append` rồi `+` trong hàm ⭐

```python
def process(values):
    values.append(100)
    values = values + [200]
    return values
data = [1, 2, 3]
result = process(data)
print(data)      # → [1, 2, 3, 100]
print(result)    # → [1, 2, 3, 100, 200]
```

- `append` sửa list của `data`. `values + [200]` tạo list mới rồi chuyển tên `values` sang đó, nên `data` không có `200`.
- Nếu viết `values += [200]` thì sửa list cũ: `data` là `[1, 2, 3, 100, 200]` và `result is data` là `True` (bản gốc là `False`).

**Dễ sai:** viết `data` là `[1, 2, 3]` (quên `append`) hoặc có cả `200`.

#### Câu 2: alias và copy của list ⭐

```python
a = [1, 2, 3]
b = a
c = a.copy()
b.append(4)
c.append(5)
print(a, b, c)                  # → [1, 2, 3, 4] [1, 2, 3, 4] [1, 2, 3, 5]
print(a is b, a is c, a == c)   # → True False False
```

- `b = a` là cùng một list, nên `4` hiện ở cả hai. `c` là list riêng.
- `a == c` là `False` vì nội dung đã khác. Nếu so ngay sau khi copy, trước `append`, thì `a == c` là `True` còn `a is c` vẫn `False`.

#### Câu 3: tuple chứa list, chuỗi ⭐

```python
t = (1, [2, 3])
t[1].append(4)
s = "abc"
s2 = s.upper()
print(t, s, s2)   # → (1, [2, 3, 4]) abc ABC
```

- List trong tuple vẫn sửa được. Lệnh bị cấm là `t[1] = [9]` (`TypeError`).
- `upper()` trả về chuỗi mới, `s` giữ nguyên. Chỉ gọi `s.upper()` mà không gán lại thì `s` vẫn là `abc`.
- In riêng chuỗi thì không có nháy. Chuỗi nằm trong tuple hay list thì có nháy: `('abc', 'ABC')`.

#### Câu 4: alias và copy của dict ⭐

```python
d = {"x": 1, "y": 2}
e = d
f = dict(d)
e["z"] = 3
f["x"] = 99
print(d)                # → {'x': 1, 'y': 2, 'z': 3}
print(f)                # → {'x': 99, 'y': 2}
print(len(e), d is e)   # → 3 True
```

- `e = d` là alias. `dict(d)` (hoặc `d.copy()`) tạo dict mới với các cặp có **tại lúc đó**, nên `f` không có `z`. Nếu copy sau khi thêm `z` thì `f` có `z`.
- `D[key] = value`: key chưa có thì thêm, có rồi thì ghi đè. `len` của dict là số key.

#### Câu 5: list mặc định dùng chung ⭐

```python
def f(n, lst=[]):
    lst.append(n)
    return lst
print(f(1))       # → [1]
print(f(2))       # → [1, 2]
print(f(3, []))   # → [3]
print(f(4))       # → [1, 2, 4]
```

- `[]` tạo một lần lúc `def`. Lần 1, 2, 4 dùng chung list đó, lần 3 dùng list riêng nên `3` không lọt vào.
- Nếu lưu `r1 = f(1)`, `r2 = f(2)` rồi mới in thì cả hai đều là `[1, 2]`, vì là một list.
- Sửa bằng `lst=None` rồi `if lst is None: lst = []` thì bốn lần gọi ra `[1]`, `[2]`, `[3]`, `[4]`.

**Dễ sai:** viết dòng cuối là `[4]` hoặc `[1, 2, 3, 4]`.

#### Câu 6: `nonlocal` ⭐

```python
x = 5
def outer():
    x = 10
    def inner():
        nonlocal x
        x += 1
        return x
    print(inner(), inner())
    print(x)
outer()
# → 11 12
# → 12
print(x)   # → 5
```

- Có hai biến `x`: của Global (5) và của `outer` (10). `nonlocal` sửa `x` của `outer`: 10 → 11 → 12.
- `print(inner(), inner())` gọi từ trái sang phải xong mới in. `x` Global không bị đụng, dòng cuối là `5`.

**Nếu đổi `nonlocal` thành `global`** thì sửa `x` Global, bỏ qua `x` của hàm ngoài. **Nếu bỏ hẳn** thì lỗi:

```python
x = 5
def outer_g():
    x = 10
    def inner():
        global x
        x += 1
        return x
    print(inner(), inner())
    print(x)
outer_g()
# → 6 7
# → 10
print(x)   # → 7

def outer_err():
    x = 10
    def inner():
        x += 1      # x là local của inner, chưa có giá trị
        return x
    return inner()
try:
    outer_err()
except UnboundLocalError:
    print("UnboundLocalError")   # → UnboundLocalError
```

Chỉ có `x` Global mà viết `nonlocal x` thì báo `SyntaxError` trước khi chạy.

#### Câu 7: `sort`, `sorted`, `map` ⭐

```python
nums = [4, 1, 3]
r = nums.sort()
print(r, nums)                                # → None [1, 3, 4]
w = ["bb", "a", "ccc"]
print(sorted(w, key=len, reverse=True), w)    # → ['ccc', 'bb', 'a'] ['bb', 'a', 'ccc']
print(list(map(lambda s: s * 2, w))[1:])      # → ['aa', 'cccccc']
```

- `sort()` sửa tại chỗ và trả về `None` (giống `append`, `reverse`). `sorted` và `map` không đổi list gốc.
- `key=len` (không có ngoặc) so theo độ dài, kết quả vẫn là phần tử gốc. `reverse=True` là giảm dần.
- `map` cho `['bbbb', 'aa', 'cccccc']`, phải có `list(...)` mới chạy hết. `[1:]` bỏ phần tử đầu.

```python
w2 = ["b", "aaa", "cc"]
print(sorted(w2, key=len, reverse=True))      # → ['aaa', 'cc', 'b']
print(sorted(w2, reverse=True))               # → ['cc', 'b', 'aaa']
print(sorted(["bb", "aa", "c"], key=len, reverse=True))   # → ['bb', 'aa', 'c']
```

- Bỏ `key` thì so theo chữ cái, kết quả khác.
- Các phần tử có `key` bằng nhau giữ thứ tự ban đầu, kể cả khi `reverse=True`.

#### Câu 8: iterator và generator bị cạn ⭐

```python
it = iter([1, 2, 3, 4])
print(next(it))           # → 1
print(sum(it))            # → 9
print(list(it))           # → []
g = (i * i for i in range(4))
print(list(g), list(g))   # → [0, 1, 4, 9] []
```

- Iterator chỉ đi tới. `next` đã lấy `1`, nên `sum` cộng phần còn lại `2 + 3 + 4 = 9`, sau đó cạn.
- Ngoặc tròn `(i * i for ...)` là generator: chưa tính gì cho tới khi được hỏi, và cũng chỉ duyệt được một lần.
- `for`, `sum`, `list` gọi `next` liên tục, gặp `StopIteration` thì tự dừng. Gọi `next` trực tiếp khi đã cạn thì báo lỗi.

```python
it = iter([1, 2, 3, 4])
print(next(it), next(it), list(it))   # → 1 2 [3, 4]
print(list(it), sum(it))              # → [] 0
try:
    next(it)
except StopIteration:
    print("StopIteration")            # → StopIteration
nums = [1, 2, 3, 4]                   # list không bị cạn
print(sum(nums), list(nums))          # → 10 [1, 2, 3, 4]
sq = [i * i for i in range(4)]        # ngoặc vuông: list, dùng lại được
print(sq, sq)                         # → [0, 1, 4, 9] [0, 1, 4, 9]
```

**Dễ sai:** viết `sum(it)` là 10, hoặc `list(g)` thứ hai vẫn có phần tử.
