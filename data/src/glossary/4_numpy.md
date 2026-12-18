## `np`: tên viết tắt của thư viện NumPy
code: `np`, `numpy`
text: NumPy
muc: 6

`np` là tên ngắn bạn đặt cho thư viện NumPy bằng dòng `import numpy as np`. Sau dòng đó, mọi hàm NumPy đều gọi qua `np.`.

**Quy tắc:**
- `numpy` là tên thư viện, phải viết đúng. `np` đứng sau `as` là tên tự đặt, ai cũng dùng `np` theo quy ước.
- Đặt tên khác thì phải gọi bằng tên đó: `import numpy as nup` thì viết `nup.array(...)`.
- Chưa chạy dòng import mà đã gọi `np.array` thì lỗi `NameError`, vì Python chưa biết tên `np` là gì.

```python
import numpy as nup
a = nup.array([1, 2, 3])
print(a * 2)
try:
    np.array([1])
except NameError as e:
    print("NameError:", e)
```

**Kết quả khi chạy:**
```text
[2 4 6]
NameError: name 'np' is not defined
```

**⚠ Dễ sai:**
- Quên `import numpy as np` ở đầu bài: mọi dòng có `np.` đều lỗi `NameError`.

## `np.array()`: tạo mảng NumPy từ list
code: `np.array`
muc: 6.1

`np.array(list)` biến một list (hoặc list lồng list) thành mảng NumPy, để tính toán trên cả mảng một lần.

**Quy tắc:**
- Mọi phần tử được đổi về một kiểu chung. Toàn số nguyên thì ra `int64`. Có một số thực thì cả mảng thành số thực. Có một chuỗi thì cả mảng thành chuỗi.
- List lồng list cho mảng 2 chiều: mỗi list con là một hàng. Các hàng phải dài bằng nhau.
- `np.array` chép dữ liệu ra mảng mới: sửa mảng không làm đổi list gốc.
- Muốn ép kiểu ngay khi tạo thì thêm `dtype=`: `np.array([1, 2], dtype=float)`.

```python
import numpy as np
L = [1, 2, 3]
a = np.array(L)
a[0] = 99
print(a, L)
print(np.array([1, 2.5, 3]), np.array([1, "a"]))
print(np.array([[1, 2], [3, 4]]).shape)
```

**Kết quả khi chạy:**
```text
[99  2  3] [1, 2, 3]
[1.  2.5 3. ] ['1' 'a']
(2, 2)
```

**⚠ Dễ sai:**
- Viết `np.array(1, 2, 3)` thiếu ngoặc vuông: lỗi `TypeError`. Phải truyền một list: `np.array([1, 2, 3])`.
- Các hàng dài khác nhau, như `np.array([[1, 2], [3]])`: lỗi `ValueError` (inhomogeneous shape).

## `ndarray`: kiểu của mảng NumPy, khác list ở đâu
code: `ndarray`
text: ndarray; mảng NumPy
muc: 6.1

`ndarray` (n-dimensional array, "mảng n chiều") là tên kiểu của mọi mảng NumPy. Nó trông giống list nhưng cư xử khác ở vài chỗ quan trọng.

| Việc | list | ndarray |
|---|---|---|
| Kiểu phần tử | trộn tuỳ ý | cùng một kiểu |
| `x + x`, `x * 2` | nối, lặp list | tính từng phần tử |
| Cắt `x[1:3]` | bản sao | view (dùng chung dữ liệu) |
| Khi in | `[1, 2]` có dấu phẩy | `[1 2]` không dấu phẩy |

```python
import numpy as np
L = [1, 2]
a = np.array(L)
print(type(a).__name__)
print(L + L, L * 2)
print(a + a, a * 2)
```

**Kết quả khi chạy:**
```text
ndarray
[1, 2, 1, 2] [1, 2, 1, 2]
[2 4] [2 4]
```

**⚠ Dễ sai:**
- Tưởng `a + b` với hai mảng là nối như list. Muốn nối mảng thì dùng `np.concatenate` hoặc `np.hstack`.

## `.shape`: kích thước mảng theo từng chiều
code: `.shape`
text: shape
muc: 6.1

`.shape` cho biết mảng có bao nhiêu phần tử theo mỗi chiều, dưới dạng một tuple. Mảng 2 chiều thì là `(số hàng, số cột)`.

**Quy tắc:**
- Là thuộc tính nên viết không có ngoặc: `M.shape`, không phải `M.shape()`.
- Mảng 1 chiều có shape kiểu `(3,)`: tuple một phần tử nên có dấu phẩy. Nó không phải hàng `(1, 3)`, cũng không phải cột `(3, 1)`.
- `M.shape[0]` là số hàng, `M.shape[1]` là số cột. `len(M)` chỉ cho chiều đầu, bằng `M.shape[0]`.
- Với pandas cũng vậy: `df.shape` là `(số hàng, số cột)`, Series thì `(n,)`.

```python
import numpy as np
M = np.arange(6).reshape(2, 3)
print(M.shape, M.shape[0], len(M))
print(np.array([1, 2, 3]).shape)
try:
    M.shape()
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
(2, 3) 2 2
(3,)
TypeError: 'tuple' object is not callable
```

**⚠ Dễ sai:**
- Viết `M.shape()`: `shape` là một tuple, gọi như hàm nên lỗi `TypeError`.

## `.ndim`: số chiều của mảng
code: `.ndim`
muc: 6.1

`.ndim` cho biết mảng có mấy chiều: 1 chiều (một dãy), 2 chiều (bảng hàng cột)...

**Quy tắc:**
- Bằng số phần tử của `.shape`: shape `(2, 3)` thì `ndim` là 2.
- Mẹo đọc nhanh: đếm số dấu `[` liền nhau ở đầu khi in mảng.
- Là thuộc tính, không có ngoặc. Pandas: DataFrame có `ndim` 2, Series có `ndim` 1.
- Mảng tạo từ một số đơn, như `np.array(5)`, có `ndim` là 0.

```python
import numpy as np
print(np.array([1, 2, 3]).ndim)
print(np.array([[1, 2, 3]]).ndim)
print(np.zeros((2, 3, 4)).ndim, np.array(5).ndim)
```

**Kết quả khi chạy:**
```text
1
2
3 0
```

**⚠ Dễ sai:**
- Nhầm `ndim` với số cột. `np.array([[1, 2, 3]])` có 3 cột nhưng `ndim` là 2 (hai lớp ngoặc).

## `.size`: tổng số phần tử
code: `.size`
muc: 6.1

`.size` là tổng số phần tử của mảng, đếm mọi ô ở mọi chiều.

**Quy tắc:**
- Bằng tích các số trong shape: shape `(4, 5)` thì `size` là 20.
- Khác `len`: `len(M)` chỉ đếm chiều đầu (số hàng).
- Là thuộc tính, không có ngoặc. Pandas: `df.size` là số hàng nhân số cột (đếm cả ô `NaN`).
- Còn `df.groupby(...).size()` có ngoặc là method khác: đếm số hàng của mỗi nhóm (xem phần Pandas).

```python
import numpy as np
M = np.zeros((4, 5))
print(M.size, len(M), M.shape[0] * M.shape[1])
print(np.array([7]).size, np.array([]).size)
```

**Kết quả khi chạy:**
```text
20 4 20
1 0
```

**⚠ Dễ sai:**
- Dùng `len(M)` để đếm số ô của mảng 2 chiều: chỉ ra số hàng.

## `.dtype` / `dtype=`: kiểu dữ liệu của các phần tử
code: `.dtype`, `dtype=`
muc: 6.1

Mọi phần tử của một mảng NumPy có chung một kiểu. `.dtype` cho bạn xem kiểu đó, còn `dtype=` dùng để chọn kiểu khi tạo mảng.

**Quy tắc:**
- `a.dtype` là thuộc tính, không ngoặc: ra `int64`, `float64`, `bool`...
- `dtype=` là tham số khi tạo mảng: `np.array([1, 2], dtype=float)`, `np.zeros(3, dtype=int)`.
- Ép số thực sang số nguyên thì phần thập phân bị cắt bỏ, không làm tròn: 2.9 thành 2, -2.9 thành -2.
- Gán số thực vào một ô của mảng số nguyên cũng bị cắt như vậy, mảng không tự đổi thành số thực.
- Pandas dùng `df.dtypes` (có chữ s) để xem kiểu từng cột.

```python
import numpy as np
print(np.array([1, 2]).dtype, np.array([1.5]).dtype)
print(np.array([1, 2], dtype=float))
print(np.array([2.9, -2.9], dtype=int))
a = np.array([1, 2])
a[0] = 9.7
print(a, (a > 1).dtype)
```

**Kết quả khi chạy:**
```text
int64 float64
[1. 2.]
[ 2 -2]
[9 2] bool
```

**⚠ Dễ sai:**
- Gán `9.7` vào mảng số nguyên rồi tưởng ô đó là `9.7`: nó thành `9`.

## `float64`, `int64`: tên kiểu số của NumPy
code: `float64`, `int64`, `np.float64`, `np.int64`
text: float64; int64
muc: 6.1

`int64` là kiểu số nguyên, `float64` là kiểu số thực của NumPy. Số 64 là số bit máy dùng để lưu một số.

**Quy tắc:**
- Lấy một phần tử, hoặc gọi `.sum()`, `.mean()`, sẽ ra một số NumPy (`np.int64`, `np.float64`), không phải `int`, `float` của Python. Tính toán thì giống hệt.
- `print(x)` in như số thường: `2.0`. Nhưng khi số đó nằm trong list, tuple, dict thì NumPy 2 in dạng `np.float64(2.0)`.
- Muốn số Python thường: `float(x)`, `int(x)`, hoặc `.tolist()` cho cả mảng.

```python
import numpy as np
a = np.array([1.0, 3.0])
m = a.mean()
print(m, type(m).__name__)
print([m], [float(m)])
print(a.tolist())
```

**Kết quả khi chạy:**
```text
2.0 float64
[np.float64(2.0)] [2.0]
[1.0, 3.0]
```

**⚠ Dễ sai:**
- Thấy `np.float64(2.0)` trong kết quả rồi tưởng là lỗi. Đó chỉ là cách in, giá trị vẫn là `2.0`.

## `np.arange()`: dãy số cách đều theo bước nhảy
code: `np.arange`, `arange`
muc: 6.1

`np.arange(start, stop, step)` tạo mảng các số `start`, `start + step`, `start + 2*step`... giống `range` nhưng ra mảng NumPy.

**Quy tắc:**
- Dừng trước khi chạm `stop`: `stop` không có trong kết quả.
- Chỉ ghi một số thì đó là `stop`, bắt đầu từ 0: `np.arange(5)` là `[0 1 2 3 4]`.
- Khác `range`: `step` được là số thực, và kết quả là mảng (tính toán được ngay).
- `step` âm thì đếm lùi, khi đó `start` phải lớn hơn `stop`.

```python
import numpy as np
print(np.arange(5), np.arange(2, 10, 3))
print(np.arange(0, 1, 0.25))
print(np.arange(5, 0, -2))
print(np.arange(1, 25).reshape(6, 4).shape)
```

**Kết quả khi chạy:**
```text
[0 1 2 3 4] [2 5 8]
[0.   0.25 0.5  0.75]
[5 3 1]
(6, 4)
```

**⚠ Dễ sai:**
- Tưởng `np.arange(1, 10)` có số 10. Nó dừng ở 9, có đúng 9 số.
- Nhầm với `np.linspace`: số thứ ba của `arange` là bước nhảy, của `linspace` là số điểm.

## `np.linspace()`: chia đều một đoạn thành đúng num điểm
code: `np.linspace`, `linspace`
muc: 6.1

`np.linspace(start, stop, num)` cho `num` điểm cách đều từ `start` đến `stop`, có cả hai đầu.

**Quy tắc:**
- Khoảng cách giữa hai điểm là `(stop - start) / (num - 1)`. Chia cho `num - 1` vì `num` điểm tạo ra `num - 1` khoảng.
- Có cả `stop` (khác `arange`).
- Không ghi `num` thì mặc định là 50 điểm.
- Kết quả luôn là số thực.

```python
import numpy as np
print(np.linspace(0, 1, 5))
print(np.linspace(0, 10, 3))
print(np.linspace(0, 10, 2), len(np.linspace(0, 1)))
```

**Kết quả khi chạy:**
```text
[0.   0.25 0.5  0.75 1.  ]
[ 0.  5. 10.]
[ 0. 10.] 50
```

**⚠ Dễ sai:**
- Tưởng số thứ ba là bước nhảy: `np.linspace(0, 10, 2)` là `[ 0. 10.]` (2 điểm), không phải `[0 2 4 6 8]`.

## `np.zeros()` / `np.ones()`: mảng toàn 0 / toàn 1
code: `np.zeros`, `np.ones`
muc: 6.1

`np.zeros(shape)` tạo mảng toàn số 0, `np.ones(shape)` tạo mảng toàn số 1. Hay dùng để tạo sẵn mảng rồi điền dần.

**Quy tắc:**
- Một số cho mảng 1 chiều: `np.zeros(3)`. Nhiều chiều thì shape là một tuple: `np.zeros((2, 3))`, có hai lớp ngoặc.
- Mặc định là số thực, nên in ra `0.` và `1.` (nghĩa là `0.0`, `1.0`). Muốn số nguyên thì thêm `dtype=int`.
- Tham số thứ hai (sau shape) là `dtype`. Vì vậy thiếu ngoặc tuple sẽ bị hiểu sai.

```python
import numpy as np
print(np.zeros(3))
print(np.ones((2, 3), dtype=int))
try:
    np.zeros(2, 3)
except TypeError as e:
    print("TypeError:", e)
```

**Kết quả khi chạy:**
```text
[0. 0. 0.]
[[1 1 1]
 [1 1 1]]
TypeError: Cannot interpret '3' as a data type
```

**⚠ Dễ sai:**
- Viết `np.zeros(2, 3)`: số `3` bị hiểu là kiểu dữ liệu nên lỗi `TypeError`. Phải viết `np.zeros((2, 3))`.

## `np.full()`: mảng điền sẵn một giá trị
code: `np.full`
muc: 6.1

`np.full(shape, giá_trị)` tạo mảng có shape cho trước, mọi ô đều là `giá_trị`.

**Quy tắc:**
- Shape viết như `np.zeros`: một số, hoặc một tuple `(hàng, cột)`.
- Kiểu của mảng lấy theo giá trị: `7` cho mảng số nguyên, `np.nan` hay `0.5` cho mảng số thực.
- Hay dùng `np.full(..., np.nan)` để tạo mảng "chưa có dữ liệu" rồi điền dần.

```python
import numpy as np
print(np.full(3, 7))
print(np.full((2, 3), np.nan))
try:
    np.full((2, 3))
except TypeError:
    print("TypeError: thiếu giá trị điền")
```

**Kết quả khi chạy:**
```text
[7 7 7]
[[nan nan nan]
 [nan nan nan]]
TypeError: thiếu giá trị điền
```

**⚠ Dễ sai:**
- Quên giá trị điền, viết `np.full((2, 3))`: lỗi `TypeError`, vì `full` bắt buộc có tham số thứ hai.

## `np.eye()`: ma trận đơn vị
code: `np.eye`
text: ma trận đơn vị
muc: 6.1

`np.eye(n)` tạo ma trận vuông n × n có đường chéo chính là 1, các ô còn lại là 0.

**Quy tắc:**
- Truyền một số nguyên `n`, không phải tuple: `np.eye(3)`.
- Mặc định là số thực (`1.`, `0.`). Muốn số nguyên thì `dtype=int`.
- Nhân ma trận (`@`) với ma trận đơn vị thì không đổi gì, giống nhân một số với 1.

```python
import numpy as np
print(np.eye(2))
A = np.arange(4).reshape(2, 2)
print((A @ np.eye(2) == A).all(), np.eye(3, dtype=int)[1])
try:
    np.eye((3, 3))
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
[[1. 0.]
 [0. 1.]]
True [0 1 0]
TypeError
```

**⚠ Dễ sai:**
- Viết `np.eye((3, 3))` như `np.zeros`: lỗi `TypeError`.

## `np.random.default_rng()`: tạo số ngẫu nhiên
code: `np.random.default_rng`, `np.random`, `.default_rng`, `.normal`, `.integers`, `.random`, `size=`
text: hạt giống; seed
muc: 6.1

`rng = np.random.default_rng(42)` tạo một bộ sinh số ngẫu nhiên. Sau đó gọi `rng.normal(...)`, `rng.integers(...)` để lấy số.

**Quy tắc:**
- Số `42` là hạt giống (seed): cùng hạt giống thì lần chạy nào cũng ra cùng dãy số. Không ghi thì mỗi lần một khác.
- `rng.normal(tb, độ_lệch_chuẩn, size=n)`: n số thực rải quanh `tb`, theo đúng thứ tự tham số đó.
- `rng.integers(a, b, size=n)`: n số nguyên từ `a` đến `b - 1` (không gồm `b`, giống `range`).
- `rng.random(n)`: n số thực trong khoảng từ 0 đến dưới 1. `size=` có thể là tuple để ra mảng 2 chiều.

```python
import numpy as np
r1 = np.random.default_rng(42).normal(30, 8, size=3)
r2 = np.random.default_rng(42).normal(30, 8, size=3)
print(np.array_equal(r1, r2), r1.shape)
x = np.random.default_rng(0).integers(1, 4, size=100)
print(x.min(), x.max())
print(np.random.default_rng(1).random((2, 3)).shape)
```

**Kết quả khi chạy:**
```text
True (3,)
1 3
(2, 3)
```

**⚠ Dễ sai:**
- Tưởng `integers(1, 4)` có thể ra 4. Số lớn nhất là 3.

## `.reshape()`: xếp lại mảng thành shape khác
code: `.reshape`, `reshape`
muc: 6.1

`a.reshape(hàng, cột)` xếp lại các phần tử của `a` thành shape mới, giữ nguyên giá trị và thứ tự.

**Quy tắc:**
- Tích các chiều mới phải bằng số phần tử (`a.size`), nếu không thì lỗi `ValueError`.
- Điền theo hàng: lấp đầy hàng 0 trước, rồi mới sang hàng 1.
- Ghi `-1` ở một chiều nghĩa là "tự tính chiều này". `reshape(-1, 1)` biến thành một cột.
- Trả về mảng mới (thường là view, dùng chung dữ liệu với `a`). Bản thân `a` không đổi shape.

```python
import numpy as np
a = np.arange(6)
print(a.reshape(2, 3))
print(a.reshape(3, -1).shape, a.reshape(-1, 1).shape)
print(a.shape)
try:
    a.reshape(4, 2)
except ValueError as e:
    print("ValueError:", e)
```

**Kết quả khi chạy:**
```text
[[0 1 2]
 [3 4 5]]
(3, 2) (6, 1)
(6,)
ValueError: cannot reshape array of size 6 into shape (4,2)
```

**⚠ Dễ sai:**
- Gọi `a.reshape(2, 3)` rồi tưởng `a` đã thành 2 hàng. Phải gán: `M = a.reshape(2, 3)`.
- Tưởng điền theo cột: `np.arange(6).reshape(2, 3)` là `[[0 1 2] [3 4 5]]`, không phải `[[0 2 4] [1 3 5]]`.

## `A[hàng, cột]`: lấy ô, hàng, cột của mảng 2 chiều
code: `[:,`
text: indexing 2 chiều; slicing 2 chiều
muc: 6.2

Với mảng 2 chiều, bạn viết hai chỗ trong một cặp ngoặc, ngăn bằng dấu phẩy: chỗ đầu chọn hàng, chỗ sau chọn cột.

**Quy tắc:**
- Mỗi chỗ là một số, một slice `a:b` (không gồm `b`), `:` (lấy hết) hoặc một list chỉ số. Bỏ chỗ cột thì lấy hết cột: `A[0]` giống `A[0, :]`. Số âm đếm từ cuối: `A[-1, -1]` là ô góc dưới phải.
- Ghi một số thì chiều đó biến mất: `A[:, 1]` là mảng 1 chiều. Ghi slice thì chiều được giữ: `A[:, 1:2]` vẫn là một cột 2 chiều.
- `A[1][2]` giống `A[1, 2]`. Nhưng `A[0:2][1:3]` khác `A[0:2, 1:3]`: lần cắt thứ hai lại cắt theo hàng.
- Pandas `df.iloc[:, 0]` đọc theo đúng quy tắc hàng, cột này.

```python
import numpy as np
A = np.arange(1, 13).reshape(3, 4)
print(A[1, 2], A[1][2], A[-1, -1])
print(A[:, 1], A[:, 1:2].shape)
print(A[0:2, 1:3])
print(A[0:2][1:3])
```

**Kết quả khi chạy:**
```text
7 7 12
[ 2  6 10] (3, 1)
[[2 3]
 [6 7]]
[[5 6 7 8]]
```

`A[0:2][1:3]`: bước 1 lấy hàng 0, 1. Bước 2 cắt hàng 1 đến 2 của mảng 2 hàng đó, nên chỉ còn hàng `[5 6 7 8]`.

**⚠ Dễ sai:**
- Nhầm `A[1]` (hàng 1) với `A[:, 1]` (cột 1). Chỉ số đếm từ 0.

## fancy indexing: lấy phần tử theo một list chỉ số
text: fancy indexing
muc: 6.2

Fancy indexing là đưa một list chỉ số vào ngoặc vuông để lấy nhiều phần tử (hoặc nhiều hàng) tuỳ chọn cùng lúc: `a[[3, 0]]`.

**Quy tắc:**
- Hai lớp ngoặc: lớp ngoài là phép lấy, lớp trong là list chỉ số.
- Kết quả theo đúng thứ tự trong list, và được lặp: `a[[3, 0, 0]]`.
- Đặt list ở chỗ cột thì chọn cột: `A[:, [2, 0]]`.
- Đọc ra thì được bản sao: sửa kết quả không đổi `a`. Đặt ở vế trái dấu `=` thì ghi thẳng vào `a`.

```python
import numpy as np
a = np.array([10, 20, 30, 40])
print(a[[3, 0, 0]])
b = a[[0, 1]]
b[0] = -1
print(a)
a[[0, 1]] = 0
print(a)
```

**Kết quả khi chạy:**
```text
[40 10 10]
[10 20 30 40]
[ 0  0 30 40]
```

**⚠ Dễ sai:**
- Viết `a[0, 2]` (một lớp ngoặc) để lấy phần tử 0 và 2 của mảng 1 chiều: lỗi `IndexError`, vì Python hiểu là hàng 0, cột 2.

## boolean mask: lọc phần tử bằng mảng True/False
text: boolean mask; mask; mảng True/False
muc: 6.2

Mask là mảng `True`/`False` cùng độ dài với dữ liệu. `a[mask]` giữ lại các phần tử ứng với `True`.

**Quy tắc:**
- So sánh trên mảng (`a > 25`) so từng phần tử, ra mảng `True`/`False` cùng shape. Đó là mask.
- `a[mask]` cho mảng mới (bản sao), giữ thứ tự cũ. Mảng 2 chiều với mask theo hàng: `data[mask]` giữ các hàng `True`.
- Mask phải dài đúng bằng số phần tử (hoặc số hàng), nếu không thì lỗi `IndexError`.
- `True` tính là 1, `False` là 0: `mask.sum()` là số phần tử thỏa, `mask.mean()` là tỷ lệ thỏa.
- `a[mask] = 0` ghi 0 vào các ô `True` của `a`.

```python
import numpy as np
a = np.array([12, 30, 8, 41])
m = a > 25
print(m, a[m], m.sum(), m.mean())
a[a < 10] = 0
print(a)
try:
    a[np.array([True, False])]
except IndexError:
    print("IndexError")
```

**Kết quả khi chạy:**
```text
[False  True False  True] [30 41] 2 0.5
[12 30  0 41]
IndexError
```

**⚠ Dễ sai:**
- Ghép điều kiện bằng `and` hay thiếu ngoặc: `a[a > 10 and a < 40]` lỗi. Viết `a[(a > 10) & (a < 40)]`.

## `&`: "và" cho từng phần tử của mảng
code: `&`
muc: 6.2

`&` có nghĩa khác nhau tuỳ hai bên là gì:

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| giữa hai mảng/Series `True`/`False` | "và" cho từng cặp phần tử |
| giữa hai set | giao: phần tử có ở cả hai set |
| giữa hai số nguyên | "và" từng bit: `6 & 3` là `2` |

**Quy tắc:**
- Với mảng, mỗi điều kiện phải nằm trong ngoặc: `(a > 2) & (a < 6)`. Lý do: `&` được tính trước `>` và `<`.
- Không dùng `and` với mảng: `and` cần một giá trị đúng/sai cho cả mảng nên lỗi `ValueError`.

```python
import numpy as np
a = np.array([1, 3, 5, 7])
print((a > 2) & (a < 6), a[(a > 2) & (a < 6)])
print({1, 2, 3} & {2, 3, 4}, 6 & 3)
try:
    a[a > 2 & a < 6]
except ValueError:
    print("ValueError: thiếu ngoặc")
```

**Kết quả khi chạy:**
```text
[False  True  True False] [3 5]
{2, 3} 2
ValueError: thiếu ngoặc
```

**⚠ Dễ sai:**
- Thiếu ngoặc: `a > 2 & a < 6` bị đọc thành `a > (2 & a) < 6`, ra lỗi (`ValueError`, hoặc `TypeError` với mảng số thực).

## `|`: "hoặc" cho từng phần tử của mảng
code: `|`
muc: 6.2

`|` có nghĩa khác nhau tuỳ hai bên là gì:

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| giữa hai mảng/Series `True`/`False` | "hoặc" cho từng cặp phần tử |
| giữa hai set | hợp: gộp, bỏ trùng |
| giữa hai dict | gộp dict, key trùng lấy giá trị bên phải |
| giữa hai số nguyên | "hoặc" từng bit: `4 \| 1` là `5` |

**Quy tắc:**
- Kết quả là `True` khi ít nhất một bên `True`.
- Với mảng, mỗi điều kiện phải nằm trong ngoặc: `(a < 2) | (a > 6)`. Không dùng `or`.

```python
import numpy as np
a = np.array([1, 3, 5, 7])
print((a < 2) | (a > 6), a[(a < 2) | (a > 6)])
print({1, 2} | {2, 3}, {"x": 1} | {"x": 9}, 4 | 1)
```

**Kết quả khi chạy:**
```text
[ True False False  True] [1 7]
{1, 2, 3} {'x': 9} 5
```

**⚠ Dễ sai:**
- Viết `(a < 2) or (a > 6)`: lỗi `ValueError` (truth value ... ambiguous).

## `~`: đảo True/False cho từng phần tử
code: `~`
muc: 6.2

`~` có nghĩa khác nhau tuỳ nó đứng trước cái gì:

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| trước mảng/Series `True`/`False` | đảo từng phần tử: `True` thành `False` |
| trước số nguyên `x` | ra `-x - 1`: `~5` là `-6` |
| trước mảng số nguyên | `-x - 1` cho từng phần tử, không phải đảo |

**Quy tắc:**
- Hay dùng để lấy phần "không thỏa": `a[~mask]`, `clean[~mask] = np.nan`.
- Đặt trong ngoặc khi đảo một phép so sánh: `~(a > 3)`.

```python
import numpy as np
a = np.array([1, 5, 2, 8])
m = a > 3
print(m, ~m, a[~m])
print(~5, ~np.array([0, 1]))
```

**Kết quả khi chạy:**
```text
[False  True False  True] [ True False  True False] [1 2]
-6 [-1 -2]
```

**⚠ Dễ sai:**
- Dùng `~` trên mảng số 0/1 tưởng là đảo: `~np.array([0, 1])` là `[-1 -2]`. Đổi sang mảng bool trước (`m == 1`).
- Dùng `not mask` với mảng: lỗi `ValueError`. Viết `~mask`.

## Lỗi "truth value ... is ambiguous": dùng and/or/if với mảng
code: `ambiguous`
text: truth value; ambiguous
muc: 6.2

Lỗi đầy đủ: `ValueError: The truth value of an array with more than one element is ambiguous. Use a.any() or a.all()`. Nghĩa là "mảng có nhiều giá trị True/False, không biết lấy cái nào làm một câu trả lời đúng/sai".

**Quy tắc:**
- `and`, `or`, `not`, `if`, `while` cần một giá trị đúng/sai duy nhất. Mảng nhiều phần tử thì NumPy từ chối đoán, nên báo lỗi.
- Muốn so từng phần tử: dùng `&`, `|`, `~` (mỗi điều kiện trong ngoặc).
- Muốn hỏi cả mảng: `.any()` (có ít nhất một `True`) hoặc `.all()` (tất cả `True`).
- Pandas Series báo lỗi tương tự: `The truth value of a Series is ambiguous`.

```python
import numpy as np
a = np.array([3, 8])
try:
    if a > 5:
        print("có")
except ValueError:
    print("ValueError")
print((a > 5).any(), (a > 5).all())
```

**Kết quả khi chạy:**
```text
ValueError
True False
```

**⚠ Dễ sai:**
- Viết `assert a == b` với hai mảng: cũng lỗi này. Dùng `np.array_equal(a, b)` hoặc `(a == b).all()`.

## `.all()` / `.any()`: hỏi cả mảng có đúng không
code: `.all`, `.any`
muc: 6.2

`m.all()` trả `True` nếu mọi phần tử đều đúng. `m.any()` trả `True` nếu có ít nhất một phần tử đúng.

**Quy tắc:**
- Hay dùng trên mask: `(a > 0).all()` nghĩa là "mọi số đều dương".
- Với mảng số: 0 là sai, khác 0 là đúng.
- Có `axis=` để hỏi theo từng cột (`axis=0`) hay từng hàng (`axis=1`).
- Mảng rỗng: `.all()` là `True`, `.any()` là `False`. Hàm có sẵn `all()`, `any()` (không dấu chấm) cũng làm vậy với list.

```python
import numpy as np
M = np.array([[1, 0], [3, 4]])
print((M > 0).all(), (M > 0).any())
print((M > 0).all(axis=0), (M > 0).all(axis=1))
print(np.array([]).all(), np.array([]).any())
```

**Kết quả khi chạy:**
```text
False True
[ True False] [False  True]
True False
```

**⚠ Dễ sai:**
- Nhầm `all` (tất cả) với `any` (ít nhất một). Pandas: `df["c"].isna().any()` hỏi "cột có ô thiếu nào không".

## `axis=`: tính theo cột hay theo hàng
code: `axis=`, `axis`
text: axis; theo trục
muc: 6.3

`axis` chỉ ra chiều nào bị gộp lại (hoặc bị thay đổi) khi tính.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `M.sum(axis=0)` | gộp các hàng: một kết quả cho mỗi cột |
| `M.sum(axis=1)` | gộp các cột: một kết quả cho mỗi hàng |
| `np.concatenate(..., axis=1)` | ghép theo chiều cột (thêm cột) |
| `df.drop(..., axis=1)` | pandas: thao tác trên cột |

**Quy tắc:**
- `axis=k`: chiều thứ k bị gộp và biến mất khỏi shape. `(2, 3)` với `axis=0` còn `(3,)`.
- Không ghi `axis` thì tính trên cả mảng, ra một số. `axis=-1` là chiều cuối.

```python
import numpy as np
M = np.array([[1, 2, 3], [4, 5, 6]])
print(M.sum(), M.sum(axis=0), M.sum(axis=1))
print(M.sum(axis=0).shape, M.sum(axis=-1))
try:
    M.sum(axis=2)
except np.exceptions.AxisError:
    print("AxisError")
```

**Kết quả khi chạy:**
```text
21 [5 7 9] [ 6 15]
(3,) [ 6 15]
AxisError
```

**⚠ Dễ sai:**
- Nhầm `axis=0` là "theo hàng". Mẹo: `axis=0` cho số kết quả bằng số cột.

## `keepdims=True`: giữ lại chiều vừa gộp
code: `keepdims=`, `keepdims`
text: keepdims
muc: 6.4

`keepdims=True` làm kết quả của `sum`, `mean`... giữ chiều vừa bị gộp với độ dài 1, thay vì xoá nó.

**Quy tắc:**
- `M` shape `(2, 3)`: `M.mean(axis=1)` ra `(2,)`, thêm `keepdims=True` thì ra `(2, 1)`, tức một cột.
- Dùng khi lấy `M` trừ (hay chia) cho kết quả đó theo từng hàng: `(2, 3)` với `(2, 1)` khớp nhau nhờ broadcasting.
- Thiếu `keepdims`, `(2, 3)` với `(2,)` thì lỗi. Với ma trận vuông thì không lỗi mà trừ nhầm theo cột.

```python
import numpy as np
M = np.array([[1, 2, 3], [4, 5, 6]])
m1 = M.mean(axis=1)
m2 = M.mean(axis=1, keepdims=True)
print(m1.shape, m2.shape)
print(M - m2)
try:
    M - m1
except ValueError:
    print("ValueError")
```

**Kết quả khi chạy:**
```text
(2,) (2, 1)
[[-1.  0.  1.]
 [-1.  0.  1.]]
ValueError
```

**⚠ Dễ sai:**
- Quên `keepdims=True` khi trừ trung bình của từng hàng: lỗi, hoặc ra số sai mà không báo gì (ma trận vuông).

## `.sum()`: tính tổng (và đếm True)
code: `.sum`, `np.sum`
muc: 6.3

`.sum()` cộng các phần tử lại. Trên mask `True`/`False` nó trở thành phép đếm.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `a.sum()` | tổng mọi phần tử, ra một số |
| `M.sum(axis=0)` | tổng từng cột |
| `(a > 5).sum()` | đếm số phần tử thỏa (`True` là 1) |
| `df.sum()` (pandas) | tổng từng cột, bỏ qua `NaN` |

**Quy tắc:**
- `np.sum(a)` giống `a.sum()`. Không sửa mảng, trả về số hoặc mảng mới.
- NumPy gặp `nan` thì tổng là `nan`. Pandas thì bỏ qua ô `NaN`.

```python
import numpy as np
import pandas as pd
a = np.array([4, 7, 9])
print(a.sum(), np.sum(a), (a > 5).sum())
print(np.array([[1, 2], [3, 4]]).sum(axis=0))
b = [1, np.nan]
print(np.array(b).sum(), pd.Series(b).sum())
```

**Kết quả khi chạy:**
```text
20 20 2
[4 6]
nan 1.0
```

**⚠ Dễ sai:**
- Dùng `len(a > 5)` để đếm: ra số phần tử cả mảng (3), không phải số `True` (2).

## `.mean()`: trung bình (và tỷ lệ)
code: `.mean`, `np.mean`
muc: 6.3

`.mean()` là tổng chia số phần tử. Trên mask `True`/`False` nó cho tỷ lệ phần tử thỏa.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `a.mean()` | trung bình mọi phần tử |
| `M.mean(axis=0)` | trung bình từng cột |
| `(a > 3).mean()` | tỷ lệ phần tử thỏa |
| `df["c"].mean()` (pandas) | trung bình, bỏ qua `NaN` |

**Quy tắc:**
- Luôn ra số thực, kể cả khi mảng toàn số nguyên.
- NumPy gặp `nan` thì ra `nan` (dùng `np.nanmean`). Pandas mặc định bỏ qua `NaN`.

```python
import numpy as np
import pandas as pd
a = np.array([2, 4, 9])
print(a.mean(), (a > 3).mean())
print(np.array([[1, 2], [3, 5]]).mean(axis=0))
b = [1.0, np.nan, 3.0]
print(np.mean(b), np.nanmean(b), pd.Series(b).mean())
```

**Kết quả khi chạy:**
```text
5.0 0.6666666666666666
[2.  3.5]
nan 2.0 2.0
```

**⚠ Dễ sai:**
- Viết `a.mean` thiếu ngoặc: bạn nhận về chính cái method, không phải con số.

## `.std()`: độ lệch chuẩn
code: `.std`, `np.std`, `ddof=`, `ddof`
text: độ lệch chuẩn
muc: 6.3

Độ lệch chuẩn đo các số nằm cách trung bình xa đến đâu: lấy từng số trừ trung bình, bình phương, lấy trung bình, rồi lấy căn.

**Quy tắc:**
- NumPy mặc định chia cho n (số phần tử), tức `ddof=0`.
- `ddof=1` thì chia cho n - 1 (độ lệch chuẩn mẫu).
- Pandas `.std()` mặc định chia cho n - 1. Cùng dữ liệu, NumPy và pandas ra số khác nhau.
- Có `axis=` như `sum`, `mean`.

```python
import numpy as np
import pandas as pd
a = np.array([2, 4, 4, 4, 5, 5, 7, 9])
print(a.mean(), a.std(), a.std(ddof=1))
print(pd.Series(a).std(), pd.Series(a).std(ddof=0))
```

**Kết quả khi chạy:**
```text
5.0 2.0 2.138089935299395
2.138089935299395 2.0
```

Tính tay `a.std()`: trung bình 5, bình phương độ lệch có tổng 32, chia 8 được 4, căn ra 2.

**⚠ Dễ sai:**
- Tưởng NumPy và pandas cho cùng số. Muốn giống nhau thì ghi rõ `ddof`.

## `.max()` / `.min()`: giá trị lớn nhất / nhỏ nhất
code: `.max`, `.min`, `np.max`, `np.min`
muc: 6.3

`a.max()` cho giá trị lớn nhất, `a.min()` cho giá trị nhỏ nhất của mảng.

**Quy tắc:**
- Trả về giá trị, không phải vị trí. Muốn vị trí thì dùng `argmax`, `argmin`.
- `axis=0` cho một giá trị mỗi cột, `axis=1` cho một giá trị mỗi hàng.
- Có `nan` thì kết quả là `nan`. Pandas thì bỏ qua `NaN`.
- Hàm có sẵn `max()` (không dấu chấm) không dùng được cho mảng 2 chiều: nó so các hàng với nhau nên lỗi `ValueError`.

```python
import numpy as np
M = np.array([[3, 9], [7, 1]])
print(M.max(), M.min(), M.max(axis=0), M.min(axis=1))
print(np.array([1, np.nan, 5]).max())
try:
    max(M)
except ValueError:
    print("ValueError")
```

**Kết quả khi chạy:**
```text
9 1 [7 9] [3 1]
nan
ValueError
```

**⚠ Dễ sai:**
- Đề hỏi "hàng nào có giá trị lớn nhất" mà dùng `max`: bạn chỉ có giá trị. Dùng `argmax`.

## `.argmax()` / `.argmin()`: vị trí của số lớn nhất / nhỏ nhất
code: `.argmax`, `.argmin`, `np.argmax`, `np.argmin`, `argmax`, `argmin`
muc: 6.3

`a.argmax()` trả về chỉ số (vị trí, đếm từ 0) của phần tử lớn nhất, không phải giá trị của nó.

**Quy tắc:**
- Lấy giá trị từ vị trí: `a[a.argmax()]`.
- Nhiều số cùng lớn nhất: lấy chỉ số đầu tiên.
- Mảng 2 chiều không có `axis`: đếm trên mảng duỗi phẳng. Đổi ra ô: hàng = `i // số_cột`, cột = `i % số_cột`.
- `axis=0`: mỗi cột cho một chỉ số hàng. Pandas: `.idxmax()` cho nhãn, `.argmax()` cho vị trí.

```python
import numpy as np
a = np.array([4, 9, 2, 9])
print(a.argmax(), a[a.argmax()], a.argmin())
M = np.array([[1, 8, 3], [6, 2, 5]])
i = M.argmax()
print(i, i // 3, i % 3)
print(M.argmax(axis=0), M.argmax(axis=1))
```

**Kết quả khi chạy:**
```text
1 9 2
1 0 1
[1 0 1] [1 0]
```

**⚠ Dễ sai:**
- Nhầm `argmax()` (chỉ số) với `max()` (giá trị). Ở trên `a.argmax()` là `1`, còn `a.max()` là `9`.

## `np.where()`: if-else cho từng phần tử
code: `np.where`
muc: 6.3

`np.where` làm "nếu ... thì ... không thì ..." cho từng ô của mảng, không cần vòng lặp.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `np.where(đk, A, B)` | ô `True` lấy `A`, ô `False` lấy `B`; ra mảng mới cùng shape |
| `np.where(đk)` (một đối số) | trả về tuple các mảng chỉ số của ô `True` |

**Quy tắc:**
- `A`, `B` có thể là số hoặc mảng. Mảng gốc không bị sửa.
- Lồng nhau để chia 3 mức. Dùng được với pandas: `df["muc"] = np.where(df["pm25"] > 25, "cao", "thấp")`.

```python
import numpy as np
a = np.array([10, 30, 50])
print(np.where(a > 25, "cao", "thấp"))
print(np.where(a > 25, a, 0))
print(np.where(a > 25))
print(np.where(a > 40, "C", np.where(a > 20, "B", "A")))
```

**Kết quả khi chạy:**
```text
['thấp' 'cao' 'cao']
[ 0 30 50]
(array([1, 2]),)
['A' 'B' 'C']
```

**⚠ Dễ sai:**
- Tưởng `np.where(a > 25)` cho các giá trị `[30 50]`. Nó cho vị trí `[1, 2]`. Muốn giá trị thì dùng `a[a > 25]`.
## `np.sort()`: sắp xếp mảng, trả về mảng mới
code: `np.sort`
muc: 6.3

`np.sort(a)` trả về một mảng mới đã xếp tăng dần. Mảng `a` giữ nguyên.

**Quy tắc:**
- `a.sort()` (method) thì khác: sửa thẳng `a` và trả về `None`, giống `list.sort()`.
- Không có `reverse=`. Muốn giảm dần thì đảo kết quả: `np.sort(a)[::-1]`.
- Mảng 2 chiều: mặc định sắp trong từng hàng. `axis=0` thì sắp trong từng cột.

```python
import numpy as np
a = np.array([3, 1, 2])
print(np.sort(a), a, np.sort(a)[::-1])
print(a.sort(), a)
M = np.array([[3, 1], [2, 5]])
print(np.sort(M).tolist(), np.sort(M, axis=0).tolist())
try:
    np.sort(a, reverse=True)
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
[1 2 3] [3 1 2] [3 2 1]
None [1 2 3]
[[1, 3], [2, 5]] [[2, 1], [3, 5]]
TypeError
```

**⚠ Dễ sai:**
- Viết `a = a.sort()`: `a` thành `None`. Dùng `a = np.sort(a)` hoặc chỉ `a.sort()`.

## `np.median()`: trung vị
code: `np.median`, `.median`
text: trung vị
muc: 6.3

Trung vị là số đứng giữa khi đã xếp dãy tăng dần. `np.median(a)` tính số đó.

**Quy tắc:**
- Số phần tử lẻ: lấy số chính giữa. Số phần tử chẵn: lấy trung bình hai số giữa.
- Kết quả là số thực. Có `axis=` như `mean`.
- Mảng NumPy không có method `.median()`: phải viết `np.median(a)`. Pandas thì có: `df["c"].median()`.
- Ít bị kéo lệch bởi một số bất thường hơn `mean`.

```python
import numpy as np
import pandas as pd
print(np.median([3, 1, 2]), np.median([4, 1, 3, 2]))
a = np.array([1, 2, 3, 100])
print(a.mean(), np.median(a), pd.Series(a).median())
try:
    a.median()
except AttributeError:
    print("AttributeError")
```

**Kết quả khi chạy:**
```text
2.0 2.5
26.5 2.5 2.5
AttributeError
```

**⚠ Dễ sai:**
- Quên sắp xếp khi tính tay: trung vị của `[4, 1, 3, 2]` là (2 + 3) / 2 = 2.5, không phải (1 + 3) / 2.

## `np.round()`: làm tròn từng phần tử
code: `np.round`, `.round`
muc: 6.3

`np.round(a, k)` (hoặc `a.round(k)`) làm tròn mọi phần tử tới `k` chữ số sau dấu thập phân, ra mảng mới.

**Quy tắc:**
- Không ghi `k` thì tròn tới hàng đơn vị nhưng vẫn là số thực: `2.0`, không phải `2`.
- Số nằm đúng giữa (đuôi .5) được làm tròn về số chẵn gần nhất: 2.5 thành 2, 3.5 thành 4. Hàm `round()` có sẵn của Python cũng làm vậy.
- `k` âm thì tròn hàng chục, hàng trăm: `np.round(1234, -2)` là `1200`.
- Pandas: `df.round(2)`, `s.round(1)` theo cùng quy tắc.

```python
import numpy as np
a = np.array([1.234, 2.5, 3.5, 2.51])
print(np.round(a, 1))
print(np.round(a), a.round())
print(np.round(1234, -2), round(2.5))
```

**Kết quả khi chạy:**
```text
[1.2 2.5 3.5 2.5]
[1. 2. 4. 3.] [1. 2. 4. 3.]
1200 2
```

**⚠ Dễ sai:**
- Tưởng 2.5 làm tròn thành 3. Nó thành 2 (số chẵn gần nhất).

## `np.unique()`: các giá trị khác nhau, đã sắp xếp
code: `np.unique`, `return_counts=`
muc: 6.3

`np.unique(a)` trả về mảng các giá trị không trùng nhau của `a`, xếp tăng dần.

**Quy tắc:**
- Bỏ trùng và sắp xếp luôn, không giữ thứ tự xuất hiện.
- `return_counts=True` thì trả thêm số lần xuất hiện của từng giá trị (một tuple 2 mảng).
- Pandas `s.unique()` thì khác: giữ thứ tự xuất hiện, không sắp xếp.

```python
import numpy as np
import pandas as pd
a = np.array([3, 1, 3, 2, 1, 3])
print(np.unique(a), len(np.unique(a)))
v, c = np.unique(a, return_counts=True)
print(v, c)
print(pd.Series(a).unique())
```

**Kết quả khi chạy:**
```text
[1 2 3] 3
[1 2 3] [2 1 3]
[3 1 2]
```

**⚠ Dễ sai:**
- Tưởng `np.unique` giữ thứ tự gặp trước: `[3 1 2]`. Nó ra `[1 2 3]`.

## `np.sqrt()`, `np.abs()`: hàm toán áp lên từng phần tử
code: `np.sqrt`, `np.abs`, `np.exp`, `np.log`
muc: 6.3

Các hàm toán của NumPy nhận cả mảng và tính cho từng ô, trả về mảng cùng shape.

**Quy tắc:**
- `np.sqrt` căn bậc hai, `np.abs` trị tuyệt đối, `np.exp` lũy thừa của e, `np.log` logarit tự nhiên.
- Nhận được số, list hoặc mảng. Không cần vòng lặp.
- `math.sqrt` chỉ nhận một số. Đưa mảng nhiều phần tử vào thì lỗi `TypeError`.

```python
import numpy as np
import math
a = np.array([1, 4, 9])
print(np.sqrt(a), np.abs(np.array([-2, 3])))
print(np.round(np.log(np.exp(2)), 6))
try:
    math.sqrt(a)
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
[1. 2. 3.] [2 3]
2.0
TypeError
```

**⚠ Dễ sai:**
- Dùng `math.sqrt` hay `abs` trong vòng lặp cho từng phần tử khi đề yêu cầu không dùng vòng lặp. Dùng `np.sqrt(a)`.

## `np.dot()`: tích vô hướng, nhân ma trận
code: `np.dot`, `.dot`
text: tích vô hướng; nhân ma trận
muc: 6.3

`np.dot(x, y)` nhân từng cặp rồi cộng lại (tích vô hướng). Với ma trận, nó là phép nhân ma trận. `x @ y` làm cùng việc.

**Quy tắc:**
- Hai mảng 1 chiều cùng độ dài: `[1, 2, 3]` với `[10, 20, 30]` cho 1·10 + 2·20 + 3·30 = 140.
- Hai ma trận: ô (i, j) là tích vô hướng hàng i bên trái với cột j bên phải. Số cột bên trái phải bằng số hàng bên phải.
- Khác `x * y`: `*` chỉ nhân từng cặp, không cộng.

```python
import numpy as np
x = np.array([1, 2, 3])
y = np.array([10, 20, 30])
print(np.dot(x, y), x @ y, x * y)
A = np.array([[1, 2], [3, 4]])
B = np.array([[1, 0], [0, 2]])
print((A @ B).tolist(), (A * B).tolist())
```

**Kết quả khi chạy:**
```text
140 140 [10 40 90]
[[1, 4], [3, 8]] [[1, 0], [0, 8]]
```

**⚠ Dễ sai:**
- Nhầm `A * B` (nhân từng ô) với `A @ B` (nhân ma trận). Ở trên hai kết quả khác nhau.

## element-wise: phép toán từng phần tử
text: element-wise; phép toán từng phần tử
muc: 6.3

Element-wise nghĩa là "theo từng phần tử": phép tính trên hai mảng được làm cho từng cặp ô cùng vị trí.

**Quy tắc:**
- `a + b`, `a * b`, `a ** 2`, `a > 3` trên mảng: ra mảng mới cùng shape.
- Hai mảng phải cùng shape, hoặc khớp nhau theo broadcasting. Không thì lỗi `ValueError`.
- `/` luôn ra số thực. `//` là chia lấy phần nguyên.
- Với list thì khác: `+` là nối, `* 2` là lặp, `** 2` thì lỗi.

```python
import numpy as np
x = np.array([1, 2, 3])
y = np.array([10, 20, 30])
print(x + y, x * y, x ** 2)
print(y / x, y // x, x > 1)
try:
    [1, 2] ** 2
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
[11 22 33] [10 40 90] [1 4 9]
[10. 10. 10.] [10 10 10] [False  True  True]
TypeError
```

**⚠ Dễ sai:**
- Cộng hai mảng dài khác nhau (3 và 2 phần tử): lỗi `ValueError`, không phải nối.

## vectorization: tính trên cả mảng, không vòng lặp
text: vectorization; vectorized; vector hóa; vector hoá
muc: 6.3

Vectorization là viết một biểu thức cho cả mảng thay vì viết `for` đi qua từng phần tử. NumPy tự chạy vòng lặp bên trong (viết bằng C) nên nhanh hơn nhiều.

**Quy tắc:**
- Phép tính từng phần tử: viết thẳng `pm * 2`, `pm > 25`, `np.sqrt(pm)`.
- `if/else` từng phần tử: `np.where`. Lọc: mask `pm[pm > 25]`. Đếm: `(pm > 25).sum()`.
- Theo cột, theo hàng: các hàm có `axis=` và broadcasting.

```python
import numpy as np
pm = np.array([12.5, 30.0, 41.8])
out = []
for v in pm:
    out.append(v * 2)
print(np.array_equal(np.array(out), pm * 2))
print((pm > 25).sum(), np.where(pm > 25, "cao", "thấp"))
```

**Kết quả khi chạy:**
```text
True
2 ['thấp' 'cao' 'cao']
```

**⚠ Dễ sai:**
- Đề ghi "không dùng vòng lặp" mà bạn viết `for`: mất điểm dù kết quả đúng.

## broadcasting: tính giữa hai mảng khác shape
text: broadcasting; broadcast
muc: 6.4

Broadcasting là cách NumPy tự "lặp lại" mảng nhỏ cho khớp mảng lớn khi tính, ví dụ cộng một hàng vào mọi hàng của ma trận.

**Quy tắc:**
- Bước 1: viết hai shape canh lề phải. Mảng ít chiều hơn được thêm 1 vào bên trái: `(3,)` cạnh `(2, 3)` thành `(1, 3)`.
- Bước 2: so từng cặp từ phải sang trái. Bằng nhau: khớp. Một bên là 1: bên đó được lặp. Khác nhau và không có 1: lỗi `ValueError`.
- Shape kết quả: mỗi cặp lấy số lớn hơn. Một số đơn (như `10`) khớp với mọi shape.
- So từ phải vì số bên phải là số cột: vector `(3,)` được coi là một hàng 3 số.

```python
import numpy as np
X = np.array([[1, 2, 3], [4, 5, 6]])
print(X + np.array([10, 20, 30]))
print(X + np.array([[100], [200]]))
try:
    X + np.array([1, 2])
except ValueError:
    print("ValueError")
```

**Kết quả khi chạy:**
```text
[[11 22 33]
 [14 25 36]]
[[101 102 103]
 [204 205 206]]
ValueError
```

**⚠ Dễ sai:**
- So shape từ trái sang. `(2, 3)` với `(2,)` không khớp: 3 với 2 khác nhau. Muốn cộng mỗi hàng một số thì dùng shape `(2, 1)`.

## view: mảng con dùng chung dữ liệu với mảng gốc
text: view
code: `np.shares_memory`
muc: 6.5

View là một "cửa sổ" nhìn vào dữ liệu của mảng gốc, không chép số nào ra. Sửa qua view là sửa luôn mảng gốc.

**Quy tắc:**
- Slicing (`a[1:3]`, `A[0]`, `A[:, 1]`), `reshape`, `.T` cho view.
- Fancy indexing (`a[[1, 2]]`) và mask (`a[a > 2]`) khi đọc ra thì cho bản sao.
- Khác list: cắt list (`L[0:2]`) tạo bản sao.
- Muốn tách hẳn khỏi gốc: thêm `.copy()`. `np.shares_memory(x, y)` hỏi hai mảng có chung dữ liệu không.

```python
import numpy as np
a = np.arange(5)
v = a[1:3]
c = a[1:3].copy()
v[0] = 100
c[1] = -1
print(a, np.shares_memory(a, v), np.shares_memory(a, c))
L = [0, 1, 2]
s = L[0:2]
s[0] = 9
print(L)
```

**Kết quả khi chạy:**
```text
[  0 100   2   3   4] True False
[0, 1, 2]
```

**⚠ Dễ sai:**
- Quen list nên tưởng `v = a[1:3]` là bản sao, rồi ghi `a` không đổi sau `v[0] = 100`.

## `np.hstack()` / `np.vstack()`: ghép ngang / ghép dọc
code: `np.hstack`, `np.vstack`, `hstack`, `vstack`
muc: 6.6

`np.hstack` ghép các mảng theo chiều ngang (thêm cột). `np.vstack` ghép theo chiều dọc (thêm hàng). Mẹo: h là horizontal (ngang), v là vertical (dọc).

**Quy tắc:**
- Truyền một list các mảng: `np.hstack([a, b])`, có ngoặc vuông.
- `hstack`: số hàng phải bằng nhau. `vstack`: số cột phải bằng nhau.
- `vstack` tự coi mảng 1 chiều là một hàng. `hstack` hai mảng 1 chiều thì nối thành một mảng dài.
- Trả về mảng mới, các mảng gốc không đổi.

```python
import numpy as np
a = np.array([[1, 2], [3, 4]])
b = np.array([[5], [6]])
print(np.hstack([a, b]).tolist())
print(np.vstack([a, [7, 8]]).shape)
print(np.hstack([[1, 2], [3]]))
print(np.vstack([[1, 2], [3, 4]]).shape)
try:
    np.vstack([a, b])
except ValueError:
    print("ValueError")
```

**Kết quả khi chạy:**
```text
[[1, 2, 5], [3, 4, 6]]
(3, 2)
[1 2 3]
(2, 2)
ValueError
```

**⚠ Dễ sai:**
- Viết `np.hstack(a, b)` thiếu ngoặc vuông: lỗi `TypeError`.

## `np.concatenate()`: ghép mảng theo axis chọn
code: `np.concatenate`
muc: 6.6

`np.concatenate([a, b], axis=...)` là cách viết chung của `vstack` và `hstack`: bạn chọn chiều để ghép.

**Quy tắc:**
- `axis=0` (mặc định): ghép dọc, thêm hàng. `axis=1`: ghép ngang, thêm cột.
- `axis` là chiều bị dài ra. Các chiều còn lại phải bằng nhau.
- Các mảng phải cùng số chiều. `concatenate` không tự coi mảng 1 chiều là một hàng như `vstack`.

```python
import numpy as np
p = np.array([[1, 2], [3, 4]])
w = np.array([[5, 6]])
print(np.concatenate([p, w]).shape)
print(np.concatenate([p, p], axis=1).shape)
print(np.concatenate([np.array([1, 2]), np.array([3])]))
try:
    np.concatenate([p, np.array([7, 8])])
except ValueError:
    print("ValueError")
```

**Kết quả khi chạy:**
```text
(3, 2)
(2, 4)
[1 2 3]
ValueError
```

**⚠ Dễ sai:**
- Ghép mảng 2 chiều với một hàng viết một lớp ngoặc `[7, 8]`: lỗi. Viết `[[7, 8]]` (shape `(1, 2)`).

## `np.stack()`: chồng mảng, tạo thêm một chiều mới
code: `np.stack`, `stack`
muc: 6.6

`np.stack([a, b])` không nối dài mà xếp các mảng chồng lên nhau, nên kết quả có thêm một chiều.

**Quy tắc:**
- Các mảng phải có shape giống hệt nhau.
- Hai mảng `(3,)` thành `(2, 3)`. Hai mảng `(2, 2)` thành `(2, 2, 2)`. Số 2 mới ở đầu là "có 2 lớp".
- Mặc định `axis=0`: phần tử thứ i của kết quả chính là mảng thứ i. `axis=1` thì các mảng thành các cột.

```python
import numpy as np
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])
print(np.stack([a, b]).tolist())
print(np.stack([a, b], axis=1).tolist())
print(np.stack([a, b]).shape, np.hstack([a, b]).shape)
```

**Kết quả khi chạy:**
```text
[[1, 2, 3], [4, 5, 6]]
[[1, 4], [2, 5], [3, 6]]
(2, 3) (6,)
```

**⚠ Dễ sai:**
- Nhầm `stack` với `hstack`: `hstack` của hai mảng `(3,)` ra `(6,)`, còn `stack` ra `(2, 3)`.

## `np.nan`: giá trị đánh dấu "thiếu dữ liệu"
code: `np.nan`, `nan`
muc: 6.6

`np.nan` (not a number) là một giá trị số thực đặc biệt, dùng để đánh dấu ô thiếu hoặc không hợp lệ.

**Quy tắc:**
- Mọi so sánh với `nan` đều ra `False`, kể cả `np.nan == np.nan`. Vì vậy tìm `nan` phải dùng `np.isnan`.
- Phép toán có `nan` ra `nan`: `nan + 1`, `sum`, `mean`, `max`. Dùng các hàm `np.nanmean`, `np.nansum`...
- Chỉ mảng số thực chứa được `nan`. Gán vào mảng số nguyên thì lỗi `ValueError`.
- Pandas in giá trị này là `NaN`, vẫn là cùng một thứ.

```python
import numpy as np
x = np.nan
print(x == x, x > 0, x + 1)
a = np.array([1.0, np.nan])
print(a == np.nan, np.isnan(a))
b = np.array([1, 2])
try:
    b[0] = np.nan
except ValueError as e:
    print("ValueError:", e)
```

**Kết quả khi chạy:**
```text
False False nan
[False False] [False  True]
ValueError: cannot convert float NaN to integer
```

**⚠ Dễ sai:**
- Lọc ô thiếu bằng `a == np.nan`: luôn ra toàn `False`, không tìm được ô nào.

## `np.isnan()`: ô nào là nan
code: `np.isnan`, `math.isnan`
muc: 6.6

`np.isnan(a)` trả về mask `True` ở những ô là `nan`, cùng shape với `a`.

**Quy tắc:**
- Đếm số ô thiếu: `np.isnan(a).sum()`. Bỏ ô thiếu: `a[~np.isnan(a)]`.
- Chỉ dùng cho mảng số. Mảng chuỗi thì lỗi `TypeError`.
- `math.isnan(x)` làm việc này cho một số. Pandas dùng `.isna()`.

```python
import numpy as np
import math
a = np.array([3.0, np.nan, 5.0, np.nan])
m = np.isnan(a)
print(m, m.sum(), a[~m])
print(math.isnan(float("nan")))
try:
    np.isnan(np.array(["a"]))
except TypeError:
    print("TypeError")
```

**Kết quả khi chạy:**
```text
[False  True False  True] 2 [3. 5.]
True
TypeError
```

**⚠ Dễ sai:**
- Tưởng `np.isnan` bắt được cả `-999` hay chuỗi rỗng. Nó chỉ bắt `nan`.

## `np.isfinite()`: ô nào là số bình thường
code: `np.isfinite`, `np.inf`
muc: 6.6

`np.isfinite(a)` trả `True` ở ô là số bình thường, `False` ở ô `nan`, `np.inf` (vô cực) hoặc `-np.inf`.

**Quy tắc:**
- Một lệnh loại được cả `nan` lẫn vô cực.
- `-999` vẫn là số bình thường nên là `True`. Muốn loại thì ghép thêm điều kiện: `np.isfinite(raw) & (raw >= 0)`.

```python
import numpy as np
raw = np.array([12.5, -999, np.nan, np.inf, 28.4])
print(np.isfinite(raw))
print(np.isnan(raw))
mask = np.isfinite(raw) & (raw >= 0)
print(raw[mask])
```

**Kết quả khi chạy:**
```text
[ True  True False False  True]
[False False  True False False]
[12.5 28.4]
```

**⚠ Dễ sai:**
- Dùng `np.isnan` để làm sạch dữ liệu có `inf`: `inf` lọt qua vì nó không phải `nan`.

## `np.nanmean()`: trung bình bỏ qua nan
code: `np.nanmean`, `np.nansum`, `np.nanmax`, `np.nanmin`
muc: 6.6

`np.nanmean(a)` tính trung bình nhưng bỏ qua các ô `nan`. Tương tự có `np.nansum`, `np.nanmax`, `np.nanmin`.

**Quy tắc:**
- Chia cho số ô không phải `nan`: `[10, nan, 20]` cho (10 + 20) / 2 = 15.
- `np.nansum` coi `nan` như không có, nên tổng là 30.
- Chỉ bỏ `nan`, không bỏ số vô lý như `-999`. Phải đổi `-999` thành `nan` trước.
- Có `axis=` như `mean`.

```python
import numpy as np
a = np.array([10.0, np.nan, 20.0])
print(np.mean(a), np.nanmean(a), np.nansum(a))
raw = np.array([12.5, -999, np.nan, 28.4])
clean = raw.copy()
clean[clean < 0] = np.nan
print(round(np.nanmean(raw), 2), np.nanmean(clean))
```

**Kết quả khi chạy:**
```text
nan 15.0 30.0
-319.37 20.45
```

**⚠ Dễ sai:**
- Dùng `np.mean` khi còn `nan`: ra `nan`. Dùng `np.nanmean` khi chưa đổi `-999`: ra số âm vô lý.

## `np.nan_to_num()`: thay nan bằng một số
code: `np.nan_to_num`, `nan=`
muc: 6.6

`np.nan_to_num(a, nan=giá_trị)` trả về mảng mới, các ô `nan` được thay bằng `giá_trị`.

**Quy tắc:**
- Không ghi `nan=` thì thay bằng `0.0`.
- Không sửa `a`, ra mảng mới.
- `inf` được thay bằng một số rất lớn.

```python
import numpy as np
a = np.array([1.5, np.nan, 3.0])
b = np.nan_to_num(a, nan=-1)
print(b, a)
print(np.nan_to_num(a), np.nan_to_num(a).mean())
```

**Kết quả khi chạy:**
```text
[ 1.5 -1.   3. ] [1.5 nan 3. ]
[1.5 0.  3. ] 1.5
```

**⚠ Dễ sai:**
- Thay `nan` bằng 0 rồi tính trung bình: trung bình bị kéo xuống (1.5 thay vì 2.25). Muốn bỏ ô thiếu thì dùng `np.nanmean`.

## `.flatten()`: duỗi mảng thành 1 chiều
code: `.flatten`, `.ravel`
text: duỗi phẳng
muc: 6.3

`M.flatten()` trải mảng nhiều chiều thành một dãy 1 chiều.

**Quy tắc:**
- Đọc hết hàng 0 từ trái sang phải, rồi sang hàng 1...
- Luôn tạo bản sao: sửa kết quả không làm đổi `M`. (`M.ravel()` cũng duỗi nhưng thường là view.)
- Cho cùng kết quả với `M.reshape(-1)`.

```python
import numpy as np
M = np.array([[1, 2, 3], [4, 5, 6]])
f = M.flatten()
f[0] = 99
print(f, M[0, 0])
print(M.T.flatten())
```

**Kết quả khi chạy:**
```text
[99  2  3  4  5  6] 1
[1 4 2 5 3 6]
```

**⚠ Dễ sai:**
- Tưởng duỗi theo cột. Muốn đọc theo cột thì chuyển vị trước: `M.T.flatten()`.

## `.tolist()`: đổi mảng (hoặc Series) thành list Python
code: `.tolist`, `tolist`
muc: 6.3

`a.tolist()` biến mảng NumPy (hoặc Series pandas) thành list Python thường, các số thành `int`, `float` của Python.

**Quy tắc:**
- Mảng nhiều chiều thành list lồng nhau.
- In ra có dấu phẩy `[1, 2]`, và so được bằng `==` cho một kết quả `True`/`False`. Vì vậy hay dùng trong `assert`.
- Khác `list(a)`: `list(a)` chỉ bóc một lớp và giữ số NumPy (`np.int64`).

```python
import numpy as np
M = np.array([[1, 2], [3, 4]])
print(M.tolist())
print(list(M[0]), M[0].tolist())
print(M.tolist() == [[1, 2], [3, 4]])
print(M == [[1, 2], [3, 4]])
```

**Kết quả khi chạy:**
```text
[[1, 2], [3, 4]]
[np.int64(1), np.int64(2)] [1, 2]
True
[[ True  True]
 [ True  True]]
```

**⚠ Dễ sai:**
- So mảng bằng `==` rồi đưa vào `if`/`assert`: lỗi (truth value ... ambiguous). So `M.tolist() == ...` hoặc dùng `np.array_equal`.

## `.T`: chuyển vị, đổi hàng thành cột
code: `.T`
text: chuyển vị
muc: 6.3

`M.T` là mảng chuyển vị của `M`: hàng i của `M` thành cột i của `M.T`.

**Quy tắc:**
- Shape đảo ngược: `(2, 3)` thành `(3, 2)`. Ô `M.T[i, j]` chính là `M[j, i]`.
- Là thuộc tính, không có ngoặc. Kết quả là view.
- Mảng 1 chiều: `.T` không đổi gì. Muốn thành cột thì `a.reshape(-1, 1)`.
- Pandas `df.T`: hàng thành cột, nhãn hàng thành tên cột.

```python
import numpy as np
M = np.array([[1, 2, 3], [4, 5, 6]])
print(M.T)
print(M.shape, M.T.shape, M.T[2, 0])
a = np.array([1, 2, 3])
print(a.T.shape, a.reshape(-1, 1).shape)
```

**Kết quả khi chạy:**
```text
[[1 4]
 [2 5]
 [3 6]]
(2, 3) (3, 2) 3
(3,) (3, 1)
```

**⚠ Dễ sai:**
- Tưởng `a.T` biến mảng 1 chiều thành cột. Shape vẫn là `(3,)`.

## `np.array_equal()` / `np.allclose()`: so sánh hai mảng
code: `np.array_equal`, `np.allclose`
muc: 6.1

`a == b` so từng ô và ra một mảng. Hai hàm này cho một câu trả lời `True`/`False` duy nhất.

**Quy tắc:**
- `np.array_equal(a, b)`: `True` khi cùng shape và mọi ô bằng nhau đúng hẳn.
- `np.allclose(a, b)`: `True` khi mọi cặp ô gần bằng nhau (sai lệch rất nhỏ được bỏ qua).
- Lý do cần `allclose`: số thực có sai số làm tròn, `0.1 + 0.2` không đúng bằng `0.3`.

```python
import numpy as np
a = np.array([0.1 + 0.2, 1.0])
b = np.array([0.3, 1.0])
print(a == b)
print(np.array_equal(a, b), np.allclose(a, b))
print(np.array_equal([1, 2], [1, 2, 3]))
```

**Kết quả khi chạy:**
```text
[False  True]
False True
False
```

**⚠ Dễ sai:**
- Dùng `array_equal` để so kết quả tính toán số thực: có thể ra `False` dù đúng. Dùng `allclose`.

## z-score: chuẩn hóa từng cột
text: z-score; chuẩn hóa z-score; chuẩn hoá z-score
muc: 6.4

Z-score đổi mỗi giá trị thành "cách trung bình bao nhiêu lần độ lệch chuẩn": `z = (x - trung bình) / độ lệch chuẩn`.

**Quy tắc:**
- Theo cột: `mu = X.mean(axis=0)`, `sd = X.std(axis=0)`, rồi `(X - mu) / sd`. Broadcasting làm phép trừ, chia cho từng cột.
- Cột hằng số có `sd = 0`, chia sẽ ra `nan`. Đổi 0 thành 1 trước: `np.where(sd == 0, 1, sd)`.
- Sau khi chuẩn hóa, mỗi cột có trung bình 0.

```python
import numpy as np
X = np.array([[10, 5], [20, 5], [30, 5]])
mu = X.mean(axis=0)
sd = X.std(axis=0)
Z = (X - mu) / np.where(sd == 0, 1, sd)
print(mu, np.round(sd, 2))
print(np.round(Z, 2).tolist())
```

**Kết quả khi chạy:**
```text
[20.  5.] [8.16 0.  ]
[[-1.22, 0.0], [0.0, 0.0], [1.22, 0.0]]
```

Cột 0: 10, 20, 30 có trung bình 20, độ lệch chuẩn 8.16, nên 10 thành (10 - 20) / 8.16 ≈ -1.22.

**⚠ Dễ sai:**
- Dùng `axis=1` (theo hàng) khi đề yêu cầu chuẩn hóa theo cột.

## `plt`: tên viết tắt của matplotlib.pyplot
code: `plt`, `matplotlib`, `matplotlib.pyplot`, `matplotlib.use`
text: matplotlib
muc: 6.7

`plt` là tên ngắn đặt cho module vẽ biểu đồ bằng dòng `import matplotlib.pyplot as plt`, giống `np` với NumPy.

**Quy tắc:**
- `matplotlib.pyplot` phải viết đúng. `plt` là tên tự đặt theo quy ước.
- `matplotlib.use("Agg")` vẽ vào bộ nhớ, không mở cửa sổ. Phải gọi trước khi import `pyplot`. Máy có màn hình thì không cần.
- Hai kiểu viết: `plt.plot(...)` (vẽ vào khung hiện tại) hoặc `fig, ax = plt.subplots()` rồi `ax.plot(...)`. Bài dùng kiểu `ax`.

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
print(plt.__name__, matplotlib.get_backend())
```

**Kết quả khi chạy:**
```text
matplotlib.pyplot Agg
```

**⚠ Dễ sai:**
- Viết `import matplotlib as plt` rồi gọi `plt.subplots()`: lỗi `AttributeError`, vì `subplots` nằm trong `matplotlib.pyplot`.

## `plt.subplots()`: tạo hình và khung vẽ
code: `plt.subplots`, `.subplots`, `figsize=`
muc: 6.7

`fig, ax = plt.subplots()` tạo một hình (`fig`) và một khung vẽ (`ax`). Mọi lệnh vẽ, đặt nhãn đều gọi qua `ax`.

**Quy tắc:**
- Trả về một tuple 2 phần tử, rồi unpacking gán: phần tử đầu luôn là hình, phần tử sau luôn là khung. `fig`, `ax` là tên tự đặt; cái quyết định là thứ tự.
- `plt.subplots(1, 2)`: 1 hàng 2 khung, phần tử sau là mảng khung: `axes[0]`, `axes[1]`. Với `(2, 2)` thì `axes[0, 1]`.
- `figsize=(rộng, cao)` đặt kích thước hình (đơn vị inch).

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
r = plt.subplots()
print(type(r).__name__, len(r))
fig, axes = plt.subplots(1, 2, figsize=(6, 3))
try:
    axes.plot([1, 2])
except AttributeError:
    print("AttributeError:", axes.shape)
```

**Kết quả khi chạy:**
```text
tuple 2
AttributeError: (2,)
```

**⚠ Dễ sai:**
- Tạo nhiều khung rồi gọi `axes.plot(...)`: lỗi `AttributeError` vì `axes` là mảng. Phải chọn khung: `axes[0].plot(...)`.

## `.plot()`: vẽ đường nối các điểm
code: `.plot`, `marker=`, `linestyle=`
muc: 6.7

`ax.plot(x, y)` vẽ các điểm (x, y) rồi nối chúng bằng đường thẳng.

**Quy tắc:**
- Nhận theo vị trí: cái thứ nhất là trục ngang, cái thứ hai là trục dọc. Hai dãy phải dài bằng nhau.
- Chỉ đưa một dãy: `ax.plot(y)`, trục ngang tự là 0, 1, 2...
- `marker="o"` chấm tròn ở mỗi điểm, `linestyle="--"` nét đứt, `color="r"` màu đỏ, `label=` tên trong chú thích. Đây là tên tham số có sẵn.
- Gọi `plot` nhiều lần trên cùng `ax` thì có nhiều đường trên cùng hình. Pandas có `df.plot()` riêng.

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
lines = ax.plot([5, 7, 6], marker="o")
print(lines[0].get_xdata())
try:
    ax.plot([1, 2], [3, 4, 5])
except ValueError:
    print("ValueError")
```

**Kết quả khi chạy:**
```text
[0. 1. 2.]
ValueError
```

**⚠ Dễ sai:**
- Đảo chỗ `ax.plot(pm, hours)`: hai trục đổi vai, hình sai mà không báo lỗi.

## `.set_title()` / `.set_xlabel()` / `.set_ylabel()`: tiêu đề và tên trục
code: `.set_title`, `.set_xlabel`, `.set_ylabel`, `plt.title`, `plt.xlabel`, `plt.ylabel`
muc: 6.7

Ba method này đặt tiêu đề của khung vẽ, tên trục ngang và tên trục dọc.

**Quy tắc:**
- Kiểu `ax` có tiền tố `set_`: `ax.set_title("...")`, `ax.set_xlabel("...")`, `ax.set_ylabel("...")`.
- Kiểu `plt` thì không có `set_`: `plt.title`, `plt.xlabel`, `plt.ylabel`.
- Xem lại bằng `ax.get_title()`, `ax.get_xlabel()`.

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
ax.set_title("PM2.5 theo giờ")
ax.set_xlabel("Giờ")
print(ax.get_title(), "|", ax.get_xlabel())
try:
    ax.xlabel("Giờ")
except AttributeError:
    print("AttributeError")
```

**Kết quả khi chạy:**
```text
PM2.5 theo giờ | Giờ
AttributeError
```

**⚠ Dễ sai:**
- Trộn hai kiểu: `ax.xlabel(...)` lỗi `AttributeError`, `ax.title(...)` lỗi `TypeError`. Với `ax` phải có `set_`.

## `.legend()`: hiện khung chú thích
code: `.legend`, `label=`
muc: 6.7

`ax.legend()` hiện khung chú thích, mỗi dòng là tên của một đường đã vẽ.

**Quy tắc:**
- Tên lấy từ `label=` trong các lệnh vẽ. Đường không có `label` thì không có mặt trong chú thích.
- Gọi sau các lệnh vẽ. Quên gọi thì `label` không hiện ở đâu cả.

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
ax.plot([1, 2], label="PM2.5")
ax.plot([2, 1])
print(ax.get_legend())
leg = ax.legend()
print([t.get_text() for t in leg.get_texts()])
```

**Kết quả khi chạy:**
```text
None
['PM2.5']
```

**⚠ Dễ sai:**
- Ghi `label=` mà quên `ax.legend()`: hình không có chú thích.

## `plt.show()`: hiện hình; `.savefig()`, `plt.close()`
code: `plt.show`, `.savefig`, `plt.close`, `dpi=`
muc: 6.7

`plt.show()` mở cửa sổ hiện các hình đã vẽ. `fig.savefig(...)` lưu hình ra file. `plt.close(...)` đóng hình để giải phóng bộ nhớ.

**Quy tắc:**
- Chạy script: chương trình dừng ở `plt.show()` cho tới khi bạn đóng cửa sổ. Jupyter tự hiện hình.
- `fig.savefig("pm25.png", dpi=300)`: đuôi file quyết định định dạng, `dpi` là độ nét. Gọi trước `plt.show()`, vì sau đó hình có thể đã bị đóng, file lưu ra bị trắng.
- `plt.close(fig)` đóng một hình, `plt.close("all")` đóng hết.

```python
import os, tempfile
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
path = os.path.join(tempfile.gettempdir(), "g4_demo.png")
fig.savefig(path, dpi=50)
print(os.path.exists(path), plt.get_fignums())
plt.close(fig)
print(plt.get_fignums())
```

**Kết quả khi chạy:**
```text
True [1]
[]
```

**⚠ Dễ sai:**
- Gọi `savefig` sau `plt.show()`: file ảnh có thể trắng trơn.

## Các kiểu biểu đồ khác: bar, scatter, hist, axhline
code: `.bar`, `.barh`, `.scatter`, `.hist`, `.boxplot`, `.axhline`, `bins=`
muc: 6.7

Ngoài `ax.plot` (đường), khung vẽ `ax` có các lệnh vẽ khác:

| Lệnh | Vẽ gì |
|---|---|
| `ax.bar(x, h)` | cột đứng: `x` là nhãn hoặc vị trí, `h` là chiều cao |
| `ax.barh(y, w)` | cột nằm ngang |
| `ax.scatter(x, y)` | các điểm rời, không nối |
| `ax.hist(v, bins=3)` | chia `v` thành 3 khoảng, vẽ số giá trị mỗi khoảng |
| `ax.boxplot(v)` | hộp: trung vị và các tứ phân vị |
| `ax.axhline(35)` | một đường nằm ngang tại y = 35 |

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
n, edges, _ = ax.hist([1, 2, 2, 3, 3, 3], bins=3)
print(n, len(ax.bar(["A", "B"], [3, 5])))
```

**Kết quả khi chạy:**
```text
[1. 2. 3.] 2
```

**⚠ Dễ sai:**
- Nhầm `bar` với `hist`: `bar` vẽ chiều cao bạn đưa vào, `hist` tự đếm số giá trị rơi vào từng khoảng.
