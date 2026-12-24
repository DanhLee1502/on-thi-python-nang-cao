## 2. Higher-order function

**Higher-order function (HOF)** là hàm **nhận hàm khác làm tham số** hoặc **trả về một hàm**. Hàm cũng là object: `f` (không ngoặc) là chính cái hàm, `f(x)` (có ngoặc) là chạy hàm lấy kết quả.

### 2.1 Lambda, map, filter, sorted ⭐

| Viết | Làm gì |
|---|---|
| `lambda x: x * 2` | hàm không tên, một dòng, tự trả về biểu thức sau dấu `:` |
| `map(hàm, L)` | gọi hàm cho **từng** phần tử, lấy **giá trị hàm trả về** |
| `filter(hàm, L)` | giữ **phần tử gốc** nào làm hàm ra đúng (truthy) |
| `sorted(L, key=hàm, reverse=True)` | list **mới**, xếp phần tử gốc theo giá trị `key` trả về |
| `max(L, key=hàm)`, `min(L, key=hàm)` | **phần tử gốc** có key lớn / nhỏ nhất |

#### Lambda ⭐

```python
square = lambda x: x ** 2          # giống: def square(x): return x ** 2
add = lambda a, b: a + b
print(square(4), add(2, 3))        # → 16 5
parity = lambda x: "chẵn" if x % 2 == 0 else "lẻ"
print(parity(4), parity(7))        # → chẵn lẻ
double_all = lambda xs: [x * 2 for x in xs]
print(double_all([1, 2]))          # → [2, 4]
```

- Chỉ chứa **một biểu thức**. Được: `A if đk else B`, list comprehension. Không được: `return`, phép gán `=`, khối `if`/`for` nhiều dòng.
- Tên tham số tự đặt, đối số ghép theo vị trí.

#### map và filter ⭐

```python
nums = [5, 2, 8, 1]
print(list(map(lambda x: x * 2, nums)))      # → [10, 4, 16, 2]
print(list(map(str, nums)))                  # → ['5', '2', '8', '1']
print(list(map(lambda x: x > 3, nums)))      # → [True, False, True, False]
print(list(filter(lambda x: x > 3, nums)))   # → [5, 8]
print(list(filter(lambda x: x % 2, [1, 2, 3, 4, 5])))   # → [1, 3, 5]
m = map(lambda x: x * 2, [1, 2, 3])
print(list(m))                               # → [2, 4, 6]
print(list(m))                               # → []
```

- `map` giữ nguyên số phần tử. `filter` có thể bớt phần tử. Cả hai giữ thứ tự cũ.
- Giá trị bị coi là sai (falsy): `False`, `0`, `""`, `[]`, `None`. Vì vậy `x % 2` giữ số lẻ.
- `map`, `filter` trả về **iterator**: chưa tính ngay, in thẳng chỉ ra `<map object at ...>`, và **duyệt một lần là cạn**. Cần dùng nhiều lần thì lưu `kq = list(m)`.

#### sorted, max, min với key ⭐

```python
nums = [5, 2, 8, 1]
print(sorted(nums), nums)                    # → [1, 2, 5, 8] [5, 2, 8, 1]
print(sorted(nums, reverse=True))            # → [8, 5, 2, 1]
print(nums.sort(), nums)                     # → None [1, 2, 5, 8]
print(sorted("bca"), sorted((3, 1, 2)))      # → ['a', 'b', 'c'] [1, 2, 3]
print(sorted(["banana", "Kiwi", "apple"]))   # → ['Kiwi', 'apple', 'banana']

words = ["banana", "kiwi", "apple"]
print(sorted(words, key=len))                # → ['kiwi', 'apple', 'banana']
print(sorted(words, key=len, reverse=True))  # → ['banana', 'apple', 'kiwi']
print(sorted(words, key=lambda w: w[-1]))    # → ['banana', 'apple', 'kiwi']
print(sorted(["bb", "a", "cc", "d"], key=len))   # → ['a', 'd', 'bb', 'cc']
print(max(["kiwi", "pear", "fig"], key=len))     # → kiwi
```

- `sorted` nhận mọi thứ duyệt được, luôn trả về **list mới**. `L.sort()` sửa thẳng `L` và trả về `None`.
- Chuỗi so từng ký tự theo mã Unicode: chữ hoa trước chữ thường, chữ có dấu như `"Đ"` đứng sau cùng.
- Key bằng nhau thì **giữ thứ tự cũ** (stable). `max`/`min` gặp key bằng nhau thì lấy phần tử **gặp trước**.
- `key=len` không ngoặc: đưa hàm để `sorted` tự gọi.

#### Sắp theo nhiều tiêu chí ⭐

`key` trả về **tuple**: so phần tử đầu trước, bằng nhau mới so phần tử sau. Số nào cần **giảm dần** thì thêm dấu `-`.

```python
stations = [
    {"name": "Tan Son Hoa", "pm25": 32.5, "temp": 30.1},
    {"name": "Thu Duc",     "pm25": 18.2, "temp": 29.4},
    {"name": "Bien Hoa",    "pm25": 41.8, "temp": 31.0},
    {"name": "Nha Be",      "pm25": 32.5, "temp": 28.8},
]
# pm25 giảm dần, bằng nhau thì temp tăng dần
res = sorted(stations, key=lambda s: (-s["pm25"], s["temp"]))
print([s["name"] for s in res])    # → ['Bien Hoa', 'Nha Be', 'Tan Son Hoa', 'Thu Duc']
# reverse=True đảo CẢ HAI tiêu chí: Tan Son Hoa lên trước Nha Be, sai yêu cầu
res2 = sorted(stations, key=lambda s: (s["pm25"], s["temp"]), reverse=True)
print([s["name"] for s in res2])   # → ['Bien Hoa', 'Tan Son Hoa', 'Nha Be', 'Thu Duc']
print(max(stations, key=lambda s: s["pm25"])["name"])   # → Bien Hoa
print(min(stations, key=lambda s: s["pm25"])["name"])   # → Thu Duc

words = ["banana", "kiwi"]
try:
    sorted(words, len)                       # quên viết key=
except TypeError as e:
    print("TypeError:", e)                   # → TypeError: sorted expected 1 argument, got 2
try:
    sorted(words, key=lambda w: -w)          # chuỗi không đổi dấu được
except TypeError as e:
    print("TypeError:", e)                   # → TypeError: bad operand type for unary -: 'str'
```

**Dễ sai:**
- Viết `lambda x: return x * 2`: lambda không có `return`.
- Quên `list(...)` quanh `map`/`filter` khi đề bảo in list.
- Tưởng `filter` trả về `True`/`False`. Nó trả về phần tử gốc.
- `print(nums.sort())` in ra `None`.
- Dùng `reverse=True` khi một tiêu chí giảm, một tiêu chí tăng.

### 2.2 Callback function ⭐

Callback là hàm được **truyền vào** hàm khác để hàm đó **gọi lại**. Hàm ngoài lo phần khung (duyệt list, lặp n lần), callback quyết định làm gì với từng phần tử.

```python
def process_data(values, callback):
    return [callback(v) for v in values]

def to_fahrenheit(c):
    return c * 9 / 5 + 32

print(process_data([0, 100], to_fahrenheit))     # → [32.0, 212.0]
print(process_data([1, 2], lambda x: x * 10))    # → [10, 20]

def apply_n_times(func, value, n):               # gọi func n lần liên tiếp
    if n < 0:
        raise ValueError("n phải >= 0")
    for _ in range(n):
        value = func(value)                      # kết quả lượt này là đầu vào lượt sau
    return value

print(apply_n_times(lambda x: x + 2, 1, 4))      # → 9
print(apply_n_times(lambda x: x * 2, 1, 3))      # → 8
print(apply_n_times(lambda x: x + 2, 1, 0))      # → 1
try:
    apply_n_times(lambda x: x + 2, 1, -1)
except ValueError as e:
    print("ValueError:", e)                      # → ValueError: n phải >= 0

def custom_filter(values, predicate):            # tự viết filter
    result = []
    for v in values:
        if predicate(v):
            result.append(v)
    return result

print(custom_filter([1, 2, 3, 4], lambda x: x % 2 == 0))   # → [2, 4]
print(custom_filter([], lambda x: x % 2 == 0))             # → []

try:
    process_data(to_fahrenheit, [0, 100])        # đảo thứ tự đối số
except TypeError as e:
    print("TypeError:", e)                       # → TypeError: 'function' object is not iterable
try:
    process_data([0, 100], to_fahrenheit())      # có ngoặc: gọi hàm ngay
except TypeError as e:
    print("TypeError:", e)                       # → TypeError: to_fahrenheit() missing 1 required positional argument: 'c'
```

- Các tên `callback`, `func`, `predicate` đều tự đặt. **Predicate** là hàm trả về `True`/`False`.
- `_` là tên quy ước cho biến đếm không dùng tới, không phải từ khoá.
- `/` luôn ra số thực nên kết quả là `32.0`, không phải `32`.
- `n = 0`: vòng lặp không chạy, trả về nguyên `value`.

**Dễ sai:** truyền `to_fahrenheit()` có ngoặc. Phải truyền tên hàm **không ngoặc**.

### 2.3 Closure ⭐

Closure là **hàm trong nhớ biến của hàm ngoài**, kể cả khi hàm ngoài đã chạy xong. Dùng để tạo nhiều hàm cùng cách làm, khác nhau ở giá trị được nhớ sẵn.

Đủ 3 điều kiện: (1) hàm lồng nhau, (2) hàm trong dùng biến của hàm ngoài, (3) hàm ngoài **return hàm trong, không ngoặc**.

#### Khuôn chỉ đọc biến ngoài ⭐

```python
def make_multiplier(n):
    def multiplier(x):
        return x * n               # nhớ n của hàm ngoài
    return multiplier              # trả về HÀM, không gọi

double, triple = make_multiplier(2), make_multiplier(3)
print(double(5), triple(5))        # → 10 15
print(make_multiplier(2)(5))       # → 10
print(double.__closure__[0].cell_contents)   # → 2

def make_threshold_checker(threshold, inclusive=True):
    def check(value):
        return value >= threshold if inclusive else value > threshold
    return check

is_high = make_threshold_checker(35)
strict = make_threshold_checker(35, inclusive=False)
print(is_high(30), is_high(35), is_high(40))   # → False True True
print(strict(35), strict(36))                  # → False True
```

- Ngoặc thứ nhất nuôi hàm ngoài (`n = 2`), ngoặc thứ hai nuôi hàm trong (`x = 5`).
- Mỗi lần gọi hàm ngoài tạo **bộ biến riêng**: `double` nhớ 2, `triple` nhớ 3.
- `__closure__` là chỗ Python cất biến được nhớ.

#### Khuôn bộ đếm: gán lại biến ngoài cần `nonlocal` ⭐

```python
def create_counter():
    count = 0                      # chỉ chạy một lần, lúc gọi create_counter()
    def counter(step=1):
        nonlocal count
        count += step
        return count
    return counter

c = create_counter()
print(c(), c(3), c())              # → 1 4 5
c2 = create_counter()              # count riêng, bắt đầu từ 0
print(c2(), c())                   # → 1 6

def create_counter_wrong():
    count = 0
    def counter():
        count += 1                 # thiếu nonlocal
        return count
    return counter
try:
    create_counter_wrong()()
except UnboundLocalError as e:
    print("UnboundLocalError:", e)   # → UnboundLocalError: cannot access local variable 'count' where it is not associated with a value

def make_logger():
    items = []
    def log(x):
        items.append(x)            # sửa list, không gán lại tên: khỏi nonlocal
        return items
    return log
lg = make_logger()
lg("a")
print(lg("b"))                     # → ['a', 'b']
```

- Trong hàm có phép gán (`=`, `+=`) cho tên nào thì tên đó là **local trong cả hàm**. `count += step` phải đọc `count` trước nên lỗi nếu thiếu `nonlocal`.
- **Chỉ đọc**, hoặc **sửa tại chỗ** (`append`): không cần `nonlocal`.

#### Closure nhớ biến, không chụp giá trị ⭐

```python
def outer():
    n = 1
    def inner():
        return n
    n = 100                        # đổi sau khi tạo inner
    return inner
print(outer()())                   # → 100

fs = [lambda: i for i in range(3)]
print([f() for f in fs])           # → [2, 2, 2]
fs = [lambda i=i: i for i in range(3)]
print([f() for f in fs])           # → [0, 1, 2]
```

- Hàm trong đọc giá trị của biến **lúc nó chạy**. Ba lambda cùng nhớ một biến `i`, vòng lặp xong `i` là 2.
- Cách sửa: `lambda i=i: i` (hoặc `lambda k=i: k`), vì giá trị mặc định được tính **ngay lúc tạo** lambda.

**Dễ sai:**
- `return multiplier()` có ngoặc: gọi hàm trong ngay và lỗi thiếu `x`.
- `make_multiplier(2, 5)`: lỗi `TypeError`. Phải viết `make_multiplier(2)(5)`.
- Tưởng mỗi lần gọi `c()` thì `count` về 0.
- Tưởng `double` và `triple` dùng chung `n`.

### 2.4 Wrapper và Decorator ⭐

- **Wrapper:** hàm **bọc** hàm khác để thêm việc trước/sau mà không sửa hàm gốc (ghi log, đo giờ, kiểm tra đầu vào).
- **Decorator:** hàm nhận `func`, trả về `wrapper`. `@deco` trên `def f` chính là `f = deco(f)`.

#### Khuôn phải thuộc và thứ tự in ⭐

```python
def shout(func):
    def wrapper(*args, **kwargs):           # nhận mọi kiểu đối số
        print("trước khi gọi", func.__name__)
        result = func(*args, **kwargs)      # gọi hàm gốc
        print("sau khi gọi, kết quả là", result)
        return result                       # return thứ nhất
    return wrapper                          # return thứ hai, không ngoặc

@shout
def add(a, b):
    print("đang chạy add")
    return a + b

x = add(2, b=3)
# → trước khi gọi add
# → đang chạy add
# → sau khi gọi, kết quả là 5
print(x)               # → 5
print(add.__name__)    # → wrapper
```

- Sau `@shout`, tên `add` là `wrapper`. `wrapper` là closure nhớ `func` (hàm gốc).
- Đối số không kèm tên vào tuple `args = (2,)`, có tên vào dict `kwargs = {'b': 3}`. `func(*args, **kwargs)` mở ra lại y như lời gọi ban đầu.
- Tên `func`, `wrapper`, `args`, `kwargs`, `result` tự đặt được. Bắt buộc là dấu `@`, `*`, `**` và các tên có sẵn `wraps`, `__name__`, `__doc__`.

#### Thân decorator chạy lúc nào? ⭐

Phần ngoài `wrapper` chạy **một lần lúc `def`**. Phần trong `wrapper` chạy **mỗi lần gọi**.

```python
def noisy(func):
    print("đang trang trí", func.__name__)
    def wrapper(*args, **kwargs):
        print("gọi", func.__name__)
        return func(*args, **kwargs)
    return wrapper

@noisy
def sub(a, b):
    return a - b
# → đang trang trí sub
print("đã định nghĩa xong")    # → đã định nghĩa xong
print(sub(5, 1))
# → gọi sub
# → 4
print(sub(9, 4))
# → gọi sub
# → 5
```

#### `log_call` với `@wraps` ⭐

`@wraps(func)` chép `__name__` và `__doc__` của hàm gốc sang `wrapper`. Thiếu nó thì `__name__` ra `"wrapper"`. Nó có ngoặc vì `wraps(func)` chạy trước rồi trả về một decorator.

```python
from functools import wraps

def log_call(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"[LOG] Function: {func.__name__}")
        print(f"[LOG] args: {args}")
        print(f"[LOG] kwargs: {kwargs}")
        result = func(*args, **kwargs)
        print(f"[LOG] result: {result}")
        return result
    return wrapper

@log_call
def calculate_mean(values):
    """Tính trung bình."""
    return sum(values) / len(values)

calculate_mean([10, 20, 30])
# → [LOG] Function: calculate_mean
# → [LOG] args: ([10, 20, 30],)
# → [LOG] kwargs: {}
# → [LOG] result: 20.0
calculate_mean(values=[10, 20, 30])      # truyền kèm tên thì vào kwargs
# → [LOG] Function: calculate_mean
# → [LOG] args: ()
# → [LOG] kwargs: {'values': [10, 20, 30]}
# → [LOG] result: 20.0
print(calculate_mean.__name__, calculate_mean.__doc__)   # → calculate_mean Tính trung bình.

def greet(name):
    return "Hi " + name
greet = log_call(greet)                  # không dùng @: tương đương, dòng này chưa in gì
greet("An")
# → [LOG] Function: greet
# → [LOG] args: ('An',)
# → [LOG] kwargs: {}
# → [LOG] result: Hi An
```

`args` là `([10, 20, 30],)`: tuple một phần tử, cả list là **một** đối số.

#### Kiểm tra đầu vào và đo thời gian ⭐

```python
from functools import wraps
import time

def require_non_empty(func):
    @wraps(func)
    def wrapper(values, *args, **kwargs):    # tách đối số đầu ra để kiểm tra
        if len(values) == 0:
            raise ValueError("Dữ liệu đầu vào không được rỗng")
        return func(values, *args, **kwargs)
    return wrapper

@require_non_empty
def total(values, start=0):
    return sum(values) + start

print(total([1, 2]), total([1, 2], 10), total([1, 2], start=100))   # → 3 13 103
try:
    total([])                                # raise trước, hàm gốc không chạy
except ValueError as e:
    print("ValueError:", e)                  # → ValueError: Dữ liệu đầu vào không được rỗng

def timer(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{func.__name__} chạy trong {end - start:.6f} giây")   # .6f: 6 số lẻ
        return result
    return wrapper
```

#### Quên một dòng thì sao? ⭐

```python
def no_return_result(func):
    def wrapper(*args, **kwargs):
        func(*args, **kwargs)                # quên return
    return wrapper

def no_return_wrapper(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)         # rồi quên return wrapper

def no_pass_args(func):
    def wrapper(*args, **kwargs):
        return func()                        # quên chuyển đối số
    return wrapper

def add(a, b):
    return a + b

print(no_return_result(add)(2, 3))           # → None
f = no_return_wrapper(add)
print(f)                                     # → None
try:
    f(2, 3)
except TypeError as e:
    print("TypeError:", e)                   # → TypeError: 'NoneType' object is not callable
try:
    no_pass_args(add)(2, 3)
except TypeError as e:
    print("TypeError:", e)                   # → TypeError: add() missing 2 required positional arguments: 'a' and 'b'
```

**Dễ sai:**
- Quên `return result`: hàm trả về `None`.
- Quên `return wrapper`, hoặc viết `return wrapper()` có ngoặc.
- Quên chuyển `*args, **kwargs` cho `func`.
- Sai thứ tự in: dòng "trước" → các dòng hàm gốc in → dòng "sau".
- Tưởng thân decorator chạy lại mỗi lần gọi hàm.

## 3. Đối tượng dữ liệu tuần tự

Là mọi thứ duyệt được lần lượt từng phần tử: list, tuple, chuỗi, và cả iterator, generator chỉ đưa ra từng giá trị khi được hỏi.

### 3.1 Iterable, iterator, generator ⭐

| Khái niệm | Là gì | Ví dụ |
|---|---|---|
| **Iterable** | đặt được sau `in` của `for`, có `__iter__()`, duyệt lại nhiều lần được | list, tuple, str, set, dict, range |
| **Iterator** | có `__iter__()` **và** `__next__()`, nhớ vị trí, **dùng một lần** | `iter(L)`, `map`, `filter`, `zip`, `reversed`, file |
| **Generator** | một loại iterator, viết gọn bằng `yield` | hàm có `yield`, `(x*x for x in L)` |

Iterable như **cuốn sách**, iterator như **cái kẹp trang**: chỉ đi tới, hết là hết, muốn đọc lại phải lấy kẹp mới.

```python
values = [10, 20, 30, 40, 50]
it = iter(values)
print(next(it))                      # → 10
print(next(it))                      # → 20
for v in it:                         # chạy tiếp từ chỗ dừng
    print(v)
# → 30
# → 40
# → 50
print(list(it))                      # → []
print(list(iter(values)))            # → [10, 20, 30, 40, 50]

print(iter(it) is it)                  # → True
print(iter(values) is iter(values))    # → False

one = iter([7])
print(next(one))                     # → 7
try:
    next(one)
except StopIteration:
    print("StopIteration")           # → StopIteration
try:
    next(values)                     # list không phải iterator
except TypeError as e:
    print("TypeError:", e)           # → TypeError: 'list' object is not an iterator
m = map(str, [1, 2])
print(list(m), list(m))              # → ['1', '2'] []
```

- `iter(x)` gọi `x.__iter__()`, `next(x)` gọi `x.__next__()`. Hết phần tử thì báo `StopIteration`.
- `for` gọi `iter()` một lần, rồi `next()` liên tục, gặp `StopIteration` thì dừng êm.
- `iter(list)` cho iterator **mới** ở đầu list. `iter(iterator)` trả về **chính nó**, nên `for` chạy tiếp chỗ dở.
- Duyệt iterator không làm đổi list gốc.
- Iterator dùng một lần vì chỉ nhớ một vị trí, không chép cả dãy: tiết kiệm bộ nhớ.

**Dễ sai:**
- Tưởng `for` trên iterator dùng dở sẽ chạy lại từ đầu.
- Tưởng `list(it)` lần hai vẫn đủ phần tử.
- Gọi `next(L)` với list. Phải `next(iter(L))`.

### 3.2 Hàm cơ bản: len, sum, min, max, sorted, reversed, enumerate, zip, any, all ⭐

| Hàm | Cần nhớ |
|---|---|
| `len(x)` | số phần tử, số ký tự, số key. Iterator thì lỗi `TypeError` |
| `sum(L, đầu)` | cộng dồn từ giá trị khởi đầu, mặc định 0 |
| `min(x)`, `max(x)` | dãy rỗng thì lỗi `ValueError`, trừ khi có `default=` |
| `sorted(x, key=, reverse=)` | list mới, dãy gốc giữ nguyên |
| `reversed(L)` | **iterator** đảo ngược, `L` không đổi |
| `enumerate(L, start=s)` | cặp `(số đếm, phần tử)`, mặc định đếm từ 0 |
| `zip(a, b, ...)` | ghép phần tử cùng vị trí thành tuple, dừng ở dãy **ngắn nhất** |
| `any(L)` | **có ít nhất một** phần tử đúng |
| `all(L)` | **tất cả** đều đúng |

#### zip, enumerate, max theo value

```python
from itertools import zip_longest
ids = ["A01", "A02", "A03"]
pm = [32.5, 18.2, 41.8]
print(list(zip(ids, pm)))          # → [('A01', 32.5), ('A02', 18.2), ('A03', 41.8)]
print(list(zip(ids, pm, [1, 2, 3]))[0])   # → ('A01', 32.5, 1)
print(list(zip([1, 2, 3], "ab")))  # → [(1, 'a'), (2, 'b')]
print(list(zip([], [1, 2])))       # → []
print(list(zip_longest([1, 2, 3], "ab", fillvalue="MISSING")))   # → [(1, 'a'), (2, 'b'), (3, 'MISSING')]
print(list(enumerate("abc")))      # → [(0, 'a'), (1, 'b'), (2, 'c')]
for i, (sid, v) in enumerate(zip(ids, pm), start=1):
    print(i, sid, v)
# → 1 A01 32.5
# → 2 A02 18.2
# → 3 A03 41.8
try:
    for i, sid, v in enumerate(zip(ids, pm)):    # thiếu ngoặc quanh cặp trong
        pass
except ValueError as e:
    print("ValueError:", e)        # → ValueError: not enough values to unpack (expected 3, got 2)

d = dict(zip(ids, pm))             # hai list thành dict
print(d)                           # → {'A01': 32.5, 'A02': 18.2, 'A03': 41.8}
print(max(d, key=d.get), min(d, key=d.get))   # → A03 A02
print(max(d), max(d.values()))     # → A03 41.8
print(dict(zip(["a", "b", "a"], [1, 2, 3])))  # → {'a': 3, 'b': 2}
```

- `max(d, key=d.get)` trả về **key** có value lớn nhất, không trả về value. `d.get` không ngoặc.
- `max(d)` không có `key=` thì so chính các key. `max(d.values())` cho value nhưng mất key.
- Key trùng khi tạo dict: giá trị sau ghi đè giá trị trước.

#### any, all

```python
raw = [12.5, -999, None, 25.4, "NA"]
print(any(isinstance(v, (int, float)) and v < 0 for v in raw))   # → True
print(all(isinstance(v, (int, float)) for v in raw))             # → False
print(any([]), all([]))                 # → False True
print(any([0, "", None]), any([0, 1]))  # → False True
print(all([1, "x", [0]]), all([1, 0]))  # → True False
print(any(raw), all(raw))               # → True False
try:
    print(None < 0)
except TypeError as e:
    print("TypeError:", e)   # → TypeError: '<' not supported between instances of 'NoneType' and 'int'
```

- Bị coi là sai: `False`, `0`, `0.0`, `""`, `None`, `[]`, `()`, `{}`. Còn lại là đúng, kể cả `-999` và `[0]`.
- Cả hai xét từ trái sang, biết kết quả là **dừng ngay**.
- **Bẫy dãy rỗng:** `any([])` là `False` (không tìm thấy phần tử đúng), `all([])` là `True` (không tìm thấy phần tử sai).
- Phải viết `isinstance(...)` **trước** `and v < 0`: vế đầu sai thì vế sau không chạy, tránh lỗi. `(int, float)` là khớp một trong hai kiểu.

#### len, sum, min, max, sorted, reversed

```python
print(len("abc"), len({"a": 1, "b": 2}))    # → 3 2
print(sum([1, 2, 3], 10), sum([]), sum([], 10))   # → 16 0 10
print(min([4, 2, 8]), max("hello"))         # → 2 o
print(max([], default=None))                # → None
try:
    max([])
except ValueError:
    print("ValueError")                     # → ValueError
try:
    len(iter([1, 2]))
except TypeError:
    print("TypeError")                      # → TypeError
print(sorted([3, 1, 2], reverse=True))      # → [3, 2, 1]
print(sorted(["bb", "a", "ccc"], key=len))  # → ['a', 'bb', 'ccc']
x = [3, 1, 2]
print(x.sort(), x)                          # → None [1, 2, 3]
L = [1, 2, 3]
r = reversed(L)
print(list(r), list(r), L)                  # → [3, 2, 1] [] [1, 2, 3]
try:
    reversed({1, 2})                        # set, generator: không đảo được
except TypeError as e:
    print("TypeError:", e)                  # → TypeError: 'set' object is not reversible
```

`reversed` chỉ dùng với dãy có thứ tự và biết độ dài: list, tuple, chuỗi, range.

**Dễ sai:**
- `print(zip(a, b))`, `print(reversed(L))` chỉ ra `<... object ...>`. Phải bọc `list(...)`.
- Quên `zip` bỏ phần thừa của dãy dài.
- Viết `key=d.get()` có ngoặc.
- Gán `L = L.sort()`: `L` thành `None`.
- Tưởng `sorted(L)` sửa list gốc.

### 3.3 Iterator tự viết ⭐

Class dùng được trong `for` và `list()` cần đủ 3 phần:

1. `__init__`: lưu dữ liệu và **biến vị trí** (`self.index = 0`).
2. `__iter__`: `return self`.
3. `__next__`: hết thì `raise StopIteration`. Còn thì lấy giá trị, **tăng vị trí**, rồi `return`.

#### BatchIterator: chia lô, không chồng nhau ⭐

```python
class BatchIterator:
    def __init__(self, values, batch_size):
        if batch_size <= 0:                  # bằng 0 thì vị trí không tăng, chạy mãi
            raise ValueError("batch_size phải > 0")
        self.values = values
        self.batch_size = batch_size
        self.index = 0
    def __iter__(self):
        return self
    def __next__(self):
        if self.index >= len(self.values):
            raise StopIteration
        batch = self.values[self.index:self.index + self.batch_size]
        self.index += self.batch_size        # nhảy cả lô
        return batch

print(list(BatchIterator([1, 2, 3, 4, 5, 6, 7], 3)))   # → [[1, 2, 3], [4, 5, 6], [7]]
b = BatchIterator([1, 2, 3, 4, 5], 2)
print(list(b))           # → [[1, 2], [3, 4], [5]]
print(list(b))           # → []
try:
    BatchIterator([1, 2], 0)
except ValueError as e:
    print("ValueError:", e)   # → ValueError: batch_size phải > 0
```

- Lát cắt vượt độ dài **không lỗi**, chỉ lấy phần còn lại, nên lô cuối là `[7]`.
- Số lô = số phần tử chia `batch_size`, **làm tròn lên**.

#### SlidingWindow: cửa sổ trượt, chồng nhau ⭐

```python
class SlidingWindow:
    def __init__(self, values, window_size):
        if window_size <= 0:
            raise ValueError("window_size phải > 0")
        self.values = values
        self.k = window_size
        self.i = 0
    def __iter__(self):
        return self
    def __next__(self):
        if self.i + self.k > len(self.values):   # không còn đủ k phần tử
            raise StopIteration
        w = tuple(self.values[self.i:self.i + self.k])
        self.i += 1                              # chỉ dịch 1 bước
        return w

print(list(SlidingWindow([10, 20, 30, 40, 50], 3)))   # → [(10, 20, 30), (20, 30, 40), (30, 40, 50)]
print(list(SlidingWindow([10, 20], 3)))               # → []
print(list(SlidingWindow([10, 20, 30], 1)))           # → [(10,), (20,), (30,)]
```

- Số cửa sổ = số phần tử - `k` + 1.
- Điều kiện dừng viết nhầm thành `self.i >= len(self.values)` thì thừa các cửa sổ thiếu phần tử: `(40, 50)` và `(50,)`.

#### Thiếu method thì sao? ⭐

```python
class OnlyNext:                  # thiếu __iter__
    def __next__(self):
        return 1
try:
    for v in OnlyNext():
        pass
except TypeError as e:
    print("TypeError:", e)       # → TypeError: 'OnlyNext' object is not iterable

class SaiTen:                    # viết sai tên __next__
    def __iter__(self):
        return self
    def next_item(self):
        return 1
try:
    for v in SaiTen():
        pass
except TypeError as e:
    print("TypeError:", e)       # → TypeError: iter() returned non-iterator of type 'SaiTen'
```

- `for` và `list()` luôn gọi `iter()` trước, nên phải có `__iter__`.
- Tên bắt buộc: `__init__`, `__iter__`, `__next__`, `StopIteration`. Tên class, biến vị trí tự đặt. `self` là tên quy ước.

**Dễ sai:**
- Quên `raise StopIteration`, hoặc viết `return None` thay cho nó: vòng lặp chạy mãi.
- Quên tăng vị trí trước `return`: trả mãi một phần tử, `list()` không dừng.
- Object chỉ duyệt được một lần. Muốn duyệt lại thì tạo object mới.

### 3.4 Generator (`yield`) ⭐

Hàm có chữ `yield` là hàm generator. `return` kết thúc hàm, còn `yield` **đưa ra một giá trị rồi tạm dừng**, lần `next()` sau chạy tiếp ngay sau `yield`, biến vẫn được nhớ.

#### Thứ tự chạy ⭐

```python
def count_up_log(n):
    print("bắt đầu")
    i = 1
    while i <= n:
        print("sắp yield", i)
        yield i
        i += 1
    print("hết vòng while")

g = count_up_log(2)          # chưa chạy dòng nào trong thân hàm
print("đã tạo g")            # → đã tạo g
print(next(g))
# → bắt đầu
# → sắp yield 1
# → 1
print(next(g))
# → sắp yield 2
# → 2
print(next(g, "cạn"))        # hết thì trả giá trị dự phòng thay cho lỗi
# → hết vòng while
# → cạn
```

- Gọi hàm generator chỉ tạo object. Có `next`, `for` hoặc `list` thì thân hàm mới chạy.
- **Lười (lazy):** ai hỏi mới tính, không tạo cả list nên tiết kiệm bộ nhớ.
- Python lo sẵn `__iter__`, `__next__`, `StopIteration`, nên ngắn hơn viết class.

#### Khuôn generator ⭐

```python
def count_up(n):
    i = 1
    while i <= n:
        yield i
        i += 1
print(type(count_up(3)))             # → <class 'generator'>
g = count_up(3)
print(next(g), next(g), next(g))     # → 1 2 3
try:
    next(g)
except StopIteration:
    print("StopIteration")           # → StopIteration

def is_prime(n):
    if n < 2:
        return False
    for d in range(2, int(n ** 0.5) + 1):    # chỉ thử tới căn bậc hai của n
        if n % d == 0:
            return False
    return True

def prime_numbers(limit):
    for n in range(2, limit + 1):
        if is_prime(n):
            yield n
print(list(prime_numbers(30)))       # → [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
print(list(prime_numbers(7)))        # → [2, 3, 5, 7]
print(is_prime(25), is_prime(2), is_prime(1))   # → False True False
```

- Chỉ thử tới √n vì nếu có ước lớn hơn √n thì cũng có ước nhỏ hơn √n.
- Phải có `+ 1` vì `range` không lấy số cuối. Bỏ đi thì `is_prime(25)` không thử 5, kết luận sai là nguyên tố.

#### Generator expression ⭐

```python
gen = (x * x for x in range(5))      # ngoặc tròn: generator
print(sum(gen))                      # → 30
print(sum(gen))                      # → 0
sq = [x * x for x in range(5)]       # ngoặc vuông: list, dùng lại được
print(sum(sq), sum(sq))              # → 30 30
print(sum(x * x for x in range(5)))  # → 30
```

Generator expression là đối số duy nhất của hàm thì bỏ được một cặp ngoặc.

#### Pipeline: nối nhiều generator ⭐

```python
def to_float(values):
    for v in values:
        try:
            yield float(v)
        except (ValueError, TypeError):      # "NA", "" là ValueError; None là TypeError
            continue

def valid_values(values):
    for v in values:
        if v >= 0:
            yield v

def high_values(values, threshold):
    for v in values:
        if v > threshold:
            yield v

raw = ["12.5", "-999", "18.0", "", "NA", "35.2", "-1", "42.6", "20.1"]
print(list(high_values(valid_values(to_float(raw)), 25)))   # → [35.2, 42.6]
print(list(to_float(["1", None, "x"])))                     # → [1.0]
```

- Đọc lệnh lồng nhau **từ trong ra**. Chưa có `list(...)` hỏi thì chưa giá trị nào được xử lý.
- Từng giá trị đi hết dây chuyền rồi mới tới giá trị sau, không tạo list trung gian:

```python
def stage_a(values):
    for v in values:
        print("A đưa ra", v)
        yield v

def stage_b(values):
    for v in values:
        if v > 1:
            print("B giữ", v)
            yield v

for x in stage_b(stage_a([1, 2, 3])):
    print("for nhận", x)
# → A đưa ra 1
# → A đưa ra 2
# → B giữ 2
# → for nhận 2
# → A đưa ra 3
# → B giữ 3
# → for nhận 3
```

Nếu dùng list thay generator thì A in đủ 1, 2, 3 rồi B mới bắt đầu.

**Dễ sai:**
- Tưởng gọi `count_up(3)` là hàm chạy ngay.
- Tưởng `next` lần sau chạy lại từ đầu hàm.
- Dùng một generator hai lần: lần hai rỗng (`sum` ra 0, `list` ra `[]`).
- Bỏ `+ 1` trong `range(2, int(n ** 0.5) + 1)` hoặc `range(2, limit + 1)`: thiếu số cuối.
