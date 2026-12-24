## 6. NumPy

NumPy tính toán trên mảng số: viết một phép tính là áp cho cả mảng, không cần vòng lặp. Luôn mở đầu bằng `import numpy as np` (`np` là tên viết tắt quy ước). Tên hàm và tham số (`np.array`, `axis=`, `dtype=`) phải viết đúng từng chữ, tên biến thì tự đặt.

### 6.1 Tạo mảng và thuộc tính ⭐

```python
import numpy as np
print(np.array([1, 2, 3]))               # → [1 2 3]
print(np.arange(5), np.arange(0, 10, 2)) # → [0 1 2 3 4] [0 2 4 6 8]
print(np.arange(0, 1, 0.25))             # → [0.   0.25 0.5  0.75]
print(np.linspace(0, 1, 5))              # → [0.   0.25 0.5  0.75 1.  ]
M = np.arange(6).reshape(2, 3)           # lấp đầy hàng 0 rồi mới sang hàng 1
print(M)
# → [[0 1 2]
# →  [3 4 5]]
print(M.shape, M.ndim, M.size, M.dtype)  # → (2, 3) 2 6 int64
print(np.arange(6).reshape(3, -1).shape) # → (3, 2)
print(np.zeros((2, 2)).tolist())         # → [[0.0, 0.0], [0.0, 0.0]]
print(np.array([1, 2, 3]).shape, np.zeros(3).dtype)   # → (3,) float64
```

| Lệnh | Được gì |
|---|---|
| `np.array(list)` | mảng từ list |
| `np.arange(start, stop, step)` | cho **bước**, **không gồm** `stop`, bước được là số thực. Một số thì đó là `stop` |
| `np.linspace(start, stop, num)` | cho **số điểm**, **gồm cả** `stop`. Khoảng cách = (stop - start) / (num - 1). Luôn là số thực |
| `np.zeros((3, 4))`, `np.ones((3, 4))` | toàn 0, toàn 1 |
| `np.full((3, 4), x)` | toàn giá trị `x`, ví dụ `np.nan` |
| `np.eye(3)` | ma trận đơn vị: đường chéo 1, còn lại 0 |
| `a.reshape(4, 5)` | xếp lại thành 4 hàng 5 cột. Tích phải bằng số phần tử. `-1` là tự tính chiều đó |
| `np.random.default_rng(42).normal(30, 8, size=5)` | 5 số ngẫu nhiên, trung bình 30, độ lệch chuẩn 8. Cùng hạt giống 42 thì ra cùng dãy số |

| Thuộc tính (không ngoặc) | Nghĩa |
|---|---|
| `.shape` | kích thước từng chiều |
| `.ndim` | số chiều |
| `.size` | tổng số phần tử |
| `.dtype` | kiểu dữ liệu |

- Khác list: mọi phần tử **cùng một kiểu**, phép toán áp lên **từng phần tử**.
- Kiểu chung: có một số thực thì cả mảng thành `float64` (`[1, 2.5, 3]` thành `[1.  2.5 3. ]`). Có một chuỗi thì cả mảng thành chuỗi (`['1' 'a']`).
- `zeros`, `ones`, `eye` tạo số thực nên in `0.`, `1.`. `full` lấy kiểu theo giá trị điền vào.
- `(3,)` nghĩa là 3 phần tử, một chiều.
- In mảng **không có dấu phẩy**: `[0 2 4]`.

**Dễ sai:**
- `np.zeros(3, 4)` lỗi `TypeError`. Shape là một tuple nên cần **hai lớp ngoặc**: `np.zeros((3, 4))`.
- `M.shape()` sai, vì `shape` là thuộc tính.
- 20 phần tử mà `reshape(3, 5)` thì lỗi `ValueError`.

### 6.2 Lấy phần tử, cắt, lọc ⭐

Viết `A[hàng, cột]`. Mỗi chỗ là một số, một lát cắt `a:b`, dấu `:` (lấy hết) hoặc một list chỉ số.

```python
import numpy as np
A = np.arange(1, 13).reshape(3, 4)       # [1 2 3 4] / [5 6 7 8] / [9 10 11 12]
print(A[0], A[-1])                       # → [1 2 3 4] [ 9 10 11 12]
print(A[:, 1])                           # → [ 2  6 10]
print(A[1, 2], A[1][2])                  # → 7 7
print(A[0:2, 1:3].tolist())              # → [[2, 3], [6, 7]]
print(A[[2, 0]].tolist())                # → [[9, 10, 11, 12], [1, 2, 3, 4]]
print(A[:, [0, 3]].tolist())             # → [[1, 4], [5, 8], [9, 12]]
print(A[::-1][0], A[:, ::-1][0])         # → [ 9 10 11 12] [4 3 2 1]
print(A[-2:].shape)                      # → (2, 4)
```

- Ghi **một số** thì chiều đó biến mất: `A[:, 1]` là mảng 1 chiều, `A[1, 2]` là một số. Ghi lát cắt thì chiều đó được giữ.
- `A[0]` giống `A[0, :]`. Chỉ số đếm từ 0, số âm đếm từ cuối, lát cắt không gồm điểm cuối.
- `A[::-1]` đảo thứ tự hàng, `A[:, ::-1]` đảo thứ tự cột.
- `A[[2, 0]]` (fancy indexing): lấy các hàng tùy chọn, theo đúng thứ tự trong list, được lặp. Kết quả là bản sao.
- Đề ghi "hàng 2 đến 4, đếm từ 1" thì trừ 1: `1:4`.

#### Lọc theo điều kiện ⭐

```python
import numpy as np
data = np.array([[12.5, 2.1], [35.1, 0.9], [28.4, 1.2], [41.8, 0.5]])   # cột 0 PM2.5, cột 1 gió
pm, wind = data[:, 0], data[:, 1]
print(pm > 30)                           # → [False  True False  True]
print(data[pm > 30].tolist())            # → [[35.1, 0.9], [41.8, 0.5]]
print(pm[(pm > 25) & (wind < 1)])        # → [35.1 41.8]
print(pm[(pm < 15) | (pm > 40)])         # → [12.5 41.8]
print(pm[~(pm > 25)])                    # → [12.5]
print((pm > 25).sum(), (pm > 25).mean()) # → 3 0.75
```

- `pm > 30` so từng phần tử, ra mảng `True`/`False` (mask). `data[mask]` giữ các hàng `True`. Mask phải dài bằng số hàng, không thì `IndexError`.
- Nối điều kiện bằng `&` (và), `|` (hoặc), `~` (phủ định), **mỗi điều kiện một cặp ngoặc**.
- `mask.sum()` đếm số phần tử thỏa, `mask.mean()` cho tỷ lệ thỏa.

**Dễ sai:**
- Dùng `and`, `or`, `not` với mảng: lỗi `ValueError` (truth value is ambiguous).
- Thiếu ngoặc `pm > 25 & wind < 1`: `&` được tính trước `>`, nên lỗi `TypeError` với số thực.
- `A[1:4][1:3]` cắt hai lần đều theo **hàng**. Lấy khối thì viết `A[1:4, 1:3]`.
- Nhầm `A[:, 1]` (cột 1) với `A[1]` (hàng 1).

### 6.3 Phép toán và thống kê theo trục ⭐

```python
import numpy as np
x, y = np.array([1, 2, 3]), np.array([10, 20, 30])
print(x + y, x * y, x ** 2)              # → [11 22 33] [10 40 90] [1 4 9]
print(y / x, y // x)                     # → [10. 10. 10.] [10 10 10]
print(x @ y, np.dot(x, y))               # → 140 140
M = np.array([[1, 2, 3], [4, 5, 6]])
print(M.sum(), M.sum(axis=0), M.sum(axis=1))          # → 21 [5 7 9] [ 6 15]
print(M.mean(axis=0), M.max(axis=1), M.min())         # → [2.5 3.5 4.5] [3 6] 1
print(M.argmax(), M.argmax(axis=0), np.argmax(M[:, 0]))   # → 5 [1 1 1] 1
print(np.where(M > 3, M, 0).tolist())    # → [[0, 0, 0], [4, 5, 6]]
print(np.where(x > 1, "cao", "thấp"))    # → ['thấp' 'cao' 'cao']
print(M.T.tolist(), M.flatten())         # → [[1, 4], [2, 5], [3, 6]] [1 2 3 4 5 6]
```

**Nhớ `axis`:** chiều được ghi thì bị gộp lại và biến mất. `M` có shape (2, 3):

| Viết | Gộp thế nào | Kết quả |
|---|---|---|
| `axis=0` | cộng **dọc**, mất số 2 | mỗi **cột** một số: 3 số |
| `axis=1` (ở đây giống `axis=-1`) | cộng **ngang**, mất số 3 | mỗi **hàng** một số: 2 số |
| không ghi | cả mảng | một số |

- `M.sum(0)` giống `M.sum(axis=0)`. Mảng 2 chiều mà `axis=2` thì lỗi `AxisError`.
- `argmax()` cho **chỉ số**, `max()` cho **giá trị**. Không ghi axis thì đếm trên mảng duỗi phẳng: số 5 đổi ra hàng `5 // 3 = 1`, cột `5 % 3 = 2`. Bằng nhau thì lấy chỉ số đầu tiên.
- `np.argmax(M[:, 0])` là cách tìm **hàng** có cột 0 lớn nhất.
- `np.where(điều_kiện, A, B)`: đúng lấy A, sai lấy B, xét từng phần tử.
- `M.T` đổi hàng thành cột. `flatten()` duỗi thành 1 chiều.

#### Các hàm còn lại

```python
import numpy as np
M = np.array([[1, 2, 3], [4, 5, 6]])
print(np.sqrt(np.array([1, 4, 9])), np.round(np.array([1, 2]) / 3, 2))   # → [1. 2. 3.] [0.33 0.67]
print(np.median(M, axis=0), np.median([3, 1, 2]))     # → [2.5 3.5 4.5] 2.0
print(round(float(M.std()), 4), round(float(M.std(ddof=1)), 4))          # → 1.7078 1.8708
print(np.unique([3, 1, 3, 2]))           # → [1 2 3]
a = np.array([3, 1, 2])
print(np.sort(a), a)                     # → [1 2 3] [3 1 2]
print(a.sort(), a)                       # → None [1 2 3]
```

- `np.median`: số đứng giữa sau khi sắp xếp. Số phần tử chẵn thì lấy trung bình hai số giữa.
- `std()` của NumPy chia cho **n**. `std(ddof=1)` chia cho **n - 1**, giống mặc định của Pandas. Vì vậy hai thư viện có thể ra số khác nhau.
- `np.unique` cho các giá trị không trùng, đã sắp xếp.
- `np.sort(a)` trả mảng mới. `a.sort()` sửa tại chỗ và trả `None`.

**Dễ sai:**
- `x * y` là nhân từng phần tử, `x @ y` là tích vô hướng (cộng các tích lại).
- `a = a.sort()` làm `a` thành `None`.
- `[1, 2] + [3]` của list là nối, còn mảng NumPy là cộng. Mảng 3 phần tử cộng mảng 2 phần tử thì lỗi `ValueError`.

### 6.4 Broadcasting

Hai mảng khác kích thước vẫn tính được: mảng nhỏ tự lặp lại cho khớp mảng lớn.

**Quy tắc:** viết hai shape canh **lề phải**, so từ **phải sang trái**. Thiếu chiều thì thêm 1 vào bên trái. Mỗi cặp phải **bằng nhau** hoặc **một bên là 1**, không thì `ValueError`. Kết quả lấy số lớn hơn ở mỗi cặp.

```python
import numpy as np
X = np.array([[1, 2, 3], [4, 5, 6]])                   # (2, 3)
print((X + 10).tolist())                               # → [[11, 12, 13], [14, 15, 16]]
print((X + np.array([10, 20, 30])).tolist())           # → [[11, 22, 33], [14, 25, 36]]
print((X + np.array([[100], [200]])).tolist())         # → [[101, 102, 103], [204, 205, 206]]
print((np.array([10, 20, 30]) + np.array([[100], [200]])).shape)   # → (2, 3)
try:
    X + np.array([100, 200])
except ValueError:
    print("ValueError")                                # → ValueError
print((X - X.mean(axis=1, keepdims=True)).tolist())    # → [[-1.0, 0.0, 1.0], [-1.0, 0.0, 1.0]]
```

| Cộng với X (2, 3) | So từ phải | Kết quả |
|---|---|---|
| `(3,)` thành (1, 3) | 3 = 3, bên 1 lặp | cộng vào **mỗi hàng** |
| `(2, 1)` | bên 1 lặp, 2 = 2 | mỗi hàng cộng **một số riêng** |
| `(2,)` thành (1, 2) | 3 khác 2 | `ValueError`. Sửa: `.reshape(2, 1)` |

#### Chuẩn hóa z-score

Lấy từng giá trị trừ trung bình của cột, chia cho độ lệch chuẩn của cột.

```python
import numpy as np
X = np.array([[10, 100, 5], [20, 200, 5], [30, 300, 5]], dtype=float)
mu, sd = X.mean(axis=0), X.std(axis=0)
sd = np.where(sd == 0, 1, sd)            # cột toàn số 5 có sd = 0, đổi thành 1 để khỏi ra nan
Z = (X - mu) / sd
print(np.round(Z[0], 2))                 # → [-1.22 -1.22  0.  ]
print(X.mean(axis=1).shape, X.mean(axis=1, keepdims=True).shape)   # → (3,) (3, 1)
```

**Dễ sai:**
- Trừ trung bình **theo hàng** phải có `keepdims=True` để giữ shape (3, 1). Quên thì ma trận vuông **ra số sai mà không báo lỗi**, ma trận không vuông thì lỗi `ValueError`.
- (4, 3) không cộng được với (4,). Phải đổi thành (4, 1).

### 6.5 View và copy ⭐

Cắt mảng NumPy cho **view**: cửa sổ nhìn thẳng vào mảng gốc, sửa qua view là sửa luôn gốc. Khác list, vì cắt list ra bản sao.

```python
import numpy as np
a = np.arange(6)
b = a[2:5]                               # view: b[0] chính là a[2]
c = a[2:5].copy()                        # bản riêng
b[0] = 100
c[1] = 200
print(a, b, c)                           # → [  0   1 100   3   4   5] [100   3   4] [  2 200   4]
f = a[[0, 1]]                            # fancy indexing: bản sao
f[0] = -1
m = a[a > 50]                            # mask: bản sao
m[0] = -1
print(a)                                 # → [  0   1 100   3   4   5]
a[a > 50] = 0                            # mask ở VẾ TRÁI: ghi thẳng vào a
print(a)                                 # → [0 1 0 3 4 5]
print(np.shares_memory(a, b), np.shares_memory(a, f))   # → True False
```

| Cách lấy | Kết quả | Sửa thì gốc |
|---|---|---|
| cắt list `L[1:3]` | bản sao | không đổi |
| cắt mảng `a[1:3]`, một hàng `G[1]`, `reshape` | view | **đổi theo** |
| `a[[1, 2]]`, `a[a > 5]`, `flatten()`, `.copy()` | bản sao | không đổi |
| `b = a` | cùng một mảng (alias) | **đổi theo** |
| `a[a > 5] = 0`, `a[[1, 2]] = -1` | ghi thẳng | **đổi** |

- Vì sao: lát cắt cách đều nên NumPy chỉ cần nhớ chỗ bắt đầu và bước. Fancy indexing và mask lấy ô bất kỳ nên phải chép ra.
- Chỉ số trong view đếm lại từ 0: `b[0]` là `a[2]`.

### 6.6 Ghép mảng, xử lý giá trị thiếu

```python
import numpy as np
p, w = np.array([[1, 2], [3, 4]]), np.array([[5, 6], [7, 8]])
print(np.hstack([p, w]).tolist())        # → [[1, 2, 5, 6], [3, 4, 7, 8]]
print(np.vstack([p, [9, 9]]).tolist())   # → [[1, 2], [3, 4], [9, 9]]
print(np.concatenate([p, w], axis=1).shape, np.stack([p, w]).shape)   # → (2, 4) (2, 2, 2)
```

| Hàm | Làm gì | Điều kiện |
|---|---|---|
| `hstack([p, w])` = `concatenate(axis=1)` | ghép **ngang**, thêm cột | cùng số hàng |
| `vstack([p, w])` = `concatenate(axis=0)` | ghép **dọc**, thêm hàng | cùng số cột |
| `stack([p, w])` | tạo **chiều mới** (2 lớp) | cùng shape |

- Các mảng phải nằm trong **một list**. Sai kích thước thì `ValueError`.
- `vstack` nhận cả `[9, 9]` một lớp ngoặc. `concatenate` thì cần đủ 2 chiều: `[[9, 9]]`.

#### Làm sạch dữ liệu ⭐

```python
import numpy as np
raw = np.array([12.5, -999, np.nan, 28.4])
mask = np.isfinite(raw) & (raw >= 0)     # bỏ nan, vô cực và số âm
print(raw[mask])                         # → [12.5 28.4]
clean = raw.copy()                       # giữ nguyên raw
clean[~mask] = np.nan                    # chỗ không hợp lệ thành nan
print(np.nanmean(clean), np.mean(clean)) # → 20.45 nan
print(np.nan == np.nan, np.isnan(raw))   # → False [False False  True False]
```

- `nan` là ô thiếu. Mọi phép so sánh `>`, `<`, `==` với `nan` đều `False`, nên tìm nó bằng `np.isnan(a)`, không dùng `a == np.nan`.
- `np.mean` gặp `nan` thì ra `nan`. `np.nanmean` bỏ qua `nan`, nhưng **không** bỏ `-999`: phải đổi `-999` thành `nan` trước.
- Chỉ mảng số thực chứa được `nan`. Gán vào mảng số nguyên thì `ValueError`.

### 6.7 Matplotlib (thuộc khung cơ bản)

```python
import matplotlib
matplotlib.use("Agg")                    # chỉ để chạy không cần màn hình
import matplotlib.pyplot as plt
gio, pm = [0, 1, 2], [12.5, 35.6, 41.8]
fig, ax = plt.subplots()                 # fig: hình, ax: khung vẽ
ax.plot(gio, pm, marker="o", label="PM2.5")               # trục ngang trước, trục dọc sau
ax.axhline(35, color="r", linestyle="--", label="ngưỡng") # đường ngang tại 35
ax.set_xlabel("Giờ")
ax.set_ylabel("PM2.5")
ax.set_title("PM2.5 theo giờ")
ax.legend()                              # hiện chú thích lấy từ label
plt.close(fig)                           # đóng hình khi xong
fig, axes = plt.subplots(1, 2)           # 1 hàng 2 khung: axes[0], axes[1]
print(axes.shape)                        # → (2,)
```

- Các loại khác: `ax.bar(x, h)` (cột), `ax.barh` (cột ngang), `ax.scatter(x, y)` (điểm), `ax.hist(v, bins=15)` (phân bố), `ax.boxplot(v)` (hộp).
- `fig.savefig("pm25.png", dpi=300)` lưu file, `plt.show()` hiện hình.
- `ax.plot(pm)` một mảng thì trục ngang tự là 0, 1, 2... Hai mảng thì phải dài bằng nhau.
- Quên `ax.legend()` thì `label` không hiện. Đường không có `label` thì không có trong chú thích.

## 7. Pandas

Pandas làm việc với bảng dữ liệu, giống Excel trong Python. Mở đầu bằng `import pandas as pd` và `import numpy as np`.

### 7.1 Series ⭐

Series là một cột dữ liệu, mỗi giá trị có một **nhãn** (index).

```python
import pandas as pd
s = pd.Series([1000, 900, 600], index=["Iphone", "Samsung", "Oppo"])
print(s["Iphone"])                       # → 1000
print(s[["Iphone", "Oppo"]].tolist())    # → [1000, 600]
print(s.max(), s.idxmax(), s.min(), s.idxmin())          # → 1000 Iphone 600 Oppo
print(s.sort_values().tolist())          # → [600, 900, 1000]
print(s.sort_values(ascending=False).head(2).tolist())   # → [1000, 900]
print(list(s[s > 700].index))            # → ['Iphone', 'Samsung']
print((s + 200).tolist())                # → [1200, 1100, 800]
print(s.apply(lambda v: v * 2).tolist()) # → [2000, 1800, 1200]
print(s.values)                          # → [1000  900  600]
```

- `s["x"]` ra một giá trị. `s[["x", "y"]]` (**hai lớp ngoặc**) ra Series con.
- `max()` cho **giá trị**, `idxmax()` cho **nhãn**. Đề hỏi "sản phẩm nào" thì dùng `idxmax()`. Bằng nhau thì lấy nhãn gặp trước.
- `head(n)`, `tail(n)`: n phần tử đầu, cuối, mặc định 5. Không sắp xếp gì. Xin quá số phần tử thì trả hết, không lỗi.
- `sort_values`, `s + 200`, `apply` đều tạo Series **mới**, `s` không đổi.
- `s.index` là các nhãn, `s.values` là mảng giá trị (thuộc tính, không ngoặc).
- Khi in: mỗi dòng là `nhãn   giá trị`, dòng cuối là `dtype: int64`. Chữ thì `dtype: object`.
- Nhãn không có thì `KeyError`. Hai list dài khác nhau lúc tạo thì `ValueError`.

#### Cộng hai Series: ghép theo nhãn ⭐

```python
import pandas as pd
m = pd.Series([12.5, 20.0], index=["A01", "A02"])
e = pd.Series([30.0, 18.0], index=["A03", "A01"])
print((m + e).to_dict())                 # → {'A01': 30.5, 'A02': nan, 'A03': nan}
print(m.add(e, fill_value=0).to_dict())  # → {'A01': 30.5, 'A02': 20.0, 'A03': 30.0}
```

- Ghép theo **nhãn**, không theo vị trí. Nhãn chỉ có ở một bên vẫn nằm trong kết quả, giá trị là `NaN`.
- Hai bên khác nhãn hoặc khác thứ tự thì nhãn kết quả được sắp xếp. Giống hệt nhau thì giữ nguyên thứ tự.
- Có `NaN` thì kết quả thành `float64`. `add(..., fill_value=0)` coi bên thiếu là 0.

### 7.2 DataFrame: tạo và xem ⭐

DataFrame là bảng: mỗi cột là một Series, dùng chung nhãn hàng.

```python
import pandas as pd
df = pd.DataFrame({"Animal": ["Tiger", "Lion", "Cat", "Whale"],
                   "Weight": [258.5, 320.2, 3.3, 41000.0],
                   "Age": [16, 15, 12, 33]},
                  index=["D1", "D2", "D3", "D4"])
print(df.shape, list(df.columns), list(df.index))   # → (4, 3) ['Animal', 'Weight', 'Age'] ['D1', 'D2', 'D3', 'D4']
print(df.head(2))
# →    Animal  Weight  Age
# → D1  Tiger   258.5   16
# → D2   Lion   320.2   15
print(df["Age"].dtype, df["Weight"].dtype)          # → int64 float64
print(df["Age"].describe().round(2).tolist())       # → [4.0, 19.0, 9.49, 12.0, 14.25, 15.5, 20.25, 33.0]
```

- Tạo từ dict: **key là tên cột**, **value là list giá trị**. Không ghi `index=` thì nhãn là 0, 1, 2...
- Thuộc tính, **không ngoặc**: `df.shape` (số hàng, số cột), `df.columns`, `df.index`, `df.dtypes`. Cột nhãn không tính là một cột.
- Method, **có ngoặc**: `df.head()`, `df.tail()`, `df.info()`, `df.describe()`.
- `info()` tự in số hàng, số ô có dữ liệu và kiểu từng cột, rồi trả `None`. Không cần `print`.
- `describe()` thống kê các **cột số**: count, mean, std, min, 25%, 50%, 75%, max. `50%` là trung vị, `std` chia cho n - 1.
- Phân vị 25% nằm ở vị trí (n - 1) × 0.25 của dãy đã sắp. Dãy 12, 15, 16, 33: vị trí 0.75, nên 12 + 0.75 × 3 = 14.25. Tính riêng: `df["Age"].quantile(0.25)`.
- `pd.read_csv("file.csv")` đọc file. `df.to_csv("out.csv", index=False)` ghi file, không ghi cột nhãn.

**Dễ sai:** `df.shape()` lỗi `TypeError`. Các list trong dict dài khác nhau thì `ValueError`.

### 7.3 Chọn dữ liệu: `[]`, `.loc`, `.iloc` ⭐

| Viết | Chọn theo | Lát cắt gồm điểm cuối? |
|---|---|---|
| `df["col"]` | một cột, ra **Series** | |
| `df[["c1", "c2"]]` | nhiều cột, ra **DataFrame** | |
| `df.loc[nhãn_hàng, tên_cột]` | **nhãn** | **CÓ** |
| `df.iloc[số_hàng, số_cột]` | **vị trí** 0, 1, 2... | **KHÔNG** (giống list) |

```python
import pandas as pd
df = pd.DataFrame({"Animal": ["Tiger", "Lion", "Cat", "Whale"],
                   "Weight": [258.5, 320.2, 3.3, 41000.0],
                   "Age": [16, 15, 12, 33]},
                  index=["D1", "D2", "D3", "D4"])
print(df.loc["D1", "Weight"], df.iloc[0, 1])          # → 258.5 258.5
print(list(df.loc["D2":"D3"].index))                  # → ['D2', 'D3']
print(list(df.iloc[1:3].index))                       # → ['D2', 'D3']
print(df.iloc[1:3, 0:2].shape)                        # → (2, 2)
print(df.loc[["D1", "D4"], ["Animal", "Weight"]].values.tolist())   # → [['Tiger', 258.5], ['Whale', 41000.0]]
print(df.iloc[-1]["Animal"])                          # → Whale
print(type(df.iloc[0]).__name__, type(df.iloc[[0]]).__name__)       # → Series DataFrame
print(df.loc["D1"])
# → Animal    Tiger
# → Weight    258.5
# → Age          16
# → Name: D1, dtype: object
t = pd.DataFrame({"v": [50, 60, 70, 80]}, index=[2, 3, 4, 5])
print(t.loc[2:3, "v"].tolist(), t.iloc[2:3, 0].tolist())            # → [50, 60] [70]
```

**Đoán kiểu kết quả:** ở mỗi chiều, ghi giá trị đơn thì chiều đó mất, ghi list hoặc lát cắt thì được giữ.

| Hàng | Cột | Kết quả |
|---|---|---|
| đơn | đơn | một giá trị |
| đơn | list, lát cắt hoặc bỏ trống | Series |
| list, lát cắt | đơn | Series |
| list, lát cắt | list, lát cắt hoặc bỏ trống | DataFrame |

- `df[...]` không có `.loc`: chuỗi là **tên cột**, list chuỗi là nhiều cột, lát cắt `df[0:2]` là **hàng theo vị trí**, Series `True`/`False` là lọc hàng.
- In một hàng ra Series: nhãn là tên cột, `Name:` là nhãn hàng, `dtype: object` vì có cả chữ lẫn số.
- `loc`, `iloc` dùng ngoặc vuông. Mẹo nhớ: **i** là integer.

**Dễ sai:**
- `df.loc[0]` khi nhãn là chữ: `KeyError`. Dùng `df.iloc[0]`.
- `df.iloc[4]` khi bảng chỉ có 4 hàng: `IndexError`.
- `df["Animal", "Weight"]` thiếu một lớp ngoặc: `KeyError`.
- `df["D1"]` để lấy hàng: `KeyError`, vì chuỗi luôn hiểu là tên cột.

### 7.4 Lọc, tìm max/min, thống kê ⭐

```python
import pandas as pd
fruit = pd.DataFrame({"Name": ["Grapefruit", "Coconut", "Watermelon", "Banana", "Dragon fruit"],
                      "Origin": ["Long An", "Ben Tre", "Long An", "Ben Tre", "Long An"],
                      "Price": [5.5, 10.2, 6.7, 2.5, 7.5]},
                     index=[f"Data {i}" for i in range(1, 6)])
print(fruit[fruit["Price"] > 7]["Name"].tolist())     # → ['Coconut', 'Dragon fruit']
print(fruit[(fruit["Price"] > 6) & (fruit["Origin"] == "Long An")]["Name"].tolist())   # → ['Watermelon', 'Dragon fruit']
print(fruit["Price"].max(), fruit["Price"].min())     # → 10.2 2.5
print(fruit.loc[fruit["Price"].idxmax(), "Name"])     # → Coconut
la = fruit[fruit["Origin"] == "Long An"]              # lọc nhóm TRƯỚC, tìm min SAU
print(la.loc[la["Price"].idxmin(), "Name"])           # → Grapefruit
print(round(la["Price"].sum(), 1), round(la["Price"].mean(), 2))   # → 19.7 6.57
print(fruit["Origin"].value_counts().to_dict())       # → {'Long An': 3, 'Ben Tre': 2}
print(fruit["Origin"].unique(), fruit["Origin"].nunique())         # → ['Long An' 'Ben Tre'] 2
print(fruit[fruit["Name"].str.contains("fruit")]["Name"].tolist()) # → ['Grapefruit', 'Dragon fruit']
print(fruit.sort_values("Price", ascending=False)["Price"].tolist())   # → [10.2, 7.5, 6.7, 5.5, 2.5]
```

- Lọc: `df[điều_kiện]` giữ hàng `True`, **nhãn cũ giữ nguyên**. Thêm `["cột"]` phía sau để lấy một cột.
- **Tên của cái lớn nhất** (rất hay thi): `df.loc[df["Weight"].idxmax(), "Animal"]`. Nhỏ nhất thì `idxmin()`.
- **Trong một nhóm**: lọc nhóm ra biến riêng rồi mới `idxmax()` trên biến đó.
- `value_counts()` đếm mỗi giá trị, nhiều đứng trước. `unique()` cho các giá trị khác nhau theo thứ tự gặp. `nunique()` cho số lượng.
- Method chuỗi trên cả cột cần `.str`: `df["Name"].str.contains("fruit")`, có phân biệt hoa thường.
- `sort_values("cột", ascending=False)` xếp cả hàng giảm dần, trả bảng mới.
- `mean()` luôn ra số thực, kể cả cột số nguyên.

**Dễ sai:**
- Dùng `max()` khi đề hỏi **tên**.
- Dùng `and`/`or`, hoặc thiếu ngoặc quanh từng điều kiện: `ValueError`.
- `"ben tre"` khác `"Ben Tre"`. Không hàng nào khớp thì ra bảng rỗng (`Empty DataFrame`), không báo lỗi.
- "Từ 15 trở lên" là `>=`, không phải `>`.

### 7.5 Sửa bảng, groupby, dữ liệu thiếu ⭐

#### Thêm, sửa, xóa cột ⭐

```python
import numpy as np
import pandas as pd
df = pd.DataFrame({"Name": ["Coconut", "Banana", "Mango"],
                   "Origin": ["Ben Tre", "Ben Tre", "Long An"],
                   "Price": [10.0, 2.0, 7.5]})
df["VND"] = df["Price"] * 25000                       # thêm cột (có rồi thì ghi đè)
df["Level"] = np.where(df["Price"] > 6, "cao", "thấp")
df.loc[df["Origin"] == "Ben Tre", "Price"] *= 2       # sửa có điều kiện
df = df.drop(columns=["VND"])                         # xóa cột
df = df.rename(columns={"Name": "Fruit"})             # đổi tên cột
print(list(df.columns))                               # → ['Fruit', 'Origin', 'Price', 'Level']
print(df["Price"].tolist(), df["Level"].tolist())     # → [20.0, 4.0, 7.5] ['cao', 'thấp', 'cao']
```

- `drop` và `rename` **trả bảng mới**, phải gán lại: `df = df.drop(...)`.
- Sửa có điều kiện phải viết `df.loc[điều_kiện, "cột"] = giá_trị`. Viết `df[điều_kiện]["cột"] = ...` là sửa trên bản sao, bảng gốc không đổi (`SettingWithCopyWarning`).
- Cột tính một lần lúc gán. Sau đó đổi `Price` thì `Level` **không** tự tính lại, khác Excel.

#### `groupby` ⭐

Chia bảng thành nhóm, lấy một cột, tính cho từng nhóm.

```python
import numpy as np
import pandas as pd
df = pd.DataFrame({"Origin": ["Long An", "Ben Tre", "Long An", "Ben Tre"],
                   "Price": [5.0, 10.0, 7.0, np.nan]})
print(df.groupby("Origin")["Price"].mean().to_dict())   # → {'Ben Tre': 10.0, 'Long An': 6.0}
kq = df.groupby("Origin")["Price"].agg(["size", "count", "sum", "max"])
print(kq.loc["Ben Tre"].tolist(), kq.loc["Long An"].tolist())   # → [2.0, 1.0, 10.0, 10.0] [2.0, 2.0, 12.0, 7.0]
g = df.groupby("Origin", as_index=False).agg(n=("Price", "size"), tb=("Price", "mean"))
print(list(g.columns), g["tb"].tolist())                # → ['Origin', 'n', 'tb'] [10.0, 6.0]
```

- Kết quả có **nhãn là tên nhóm**, xếp theo thứ tự chữ cái.
- `.agg(["mean", "max"])`: mỗi tên hàm thành một cột. `.agg(tên_mới=("cột", "hàm"))`: tự đặt tên cột kết quả.
- `as_index=False`: tên nhóm thành cột thường, nhãn hàng là 0, 1...
- `size` đếm số hàng, `count` chỉ đếm ô **có dữ liệu**.
- **Dễ sai:** quên chọn cột, `df.groupby("Origin").mean()` gặp cột chữ thì `TypeError`.

#### Làm sạch dữ liệu ⭐

```python
import numpy as np
import pandas as pd
raw = pd.DataFrame({"pm25": ["12.5", "-999", "NA", "30.1"],
                    "ts": ["2026-11-01 00:00", "bad", "2026-11-01 02:00", "2026-11-01 03:00"]})
clean = raw.copy()                                             # không sửa raw
clean["pm25"] = pd.to_numeric(clean["pm25"], errors="coerce")  # chuỗi thành số, "NA" thành NaN
clean.loc[clean["pm25"] < 0, "pm25"] = np.nan                  # -999 là mã "không đo được"
clean["ts"] = pd.to_datetime(clean["ts"], errors="coerce")     # "bad" thành NaT
print(clean.isna().sum().to_dict())                            # → {'pm25': 2, 'ts': 1}
print(list(clean.dropna().index))                              # → [0, 3]
tb = clean["pm25"].mean()
print(round(tb, 2))                                            # → 21.3
print(clean.fillna({"pm25": tb})["pm25"].round(2).tolist())    # → [12.5, 21.3, 21.3, 30.1]
```

- Không có `errors="coerce"` thì gặp `"NA"` là `ValueError`.
- `isna().sum()` đếm ô thiếu mỗi cột.
- `dropna()` bỏ hàng có **ít nhất một** ô thiếu, nhãn cũ giữ nguyên. `fillna({"cột": giá_trị})` chỉ điền cột có trong dict. Cả hai trả bảng mới.
- `mean()`, `sum()` **bỏ qua** `NaN`, không coi là 0: (12.5 + 30.1) / 2 = 21.3.
- `clean = raw` chỉ là tên thứ hai của cùng một bảng. Phải `raw.copy()`.

#### Xử lý dữ liệu cơ bản: bài mẫu ⭐

Slide ôn tập chỉ ghi tên mục này. Phần dưới lấy theo file Demo 2 của chương 10.

```python
import numpy as np
import pandas as pd
data = pd.DataFrame({"name": ["An", "Bi", "Cu", "Du"],
                     "department": ["Sales", "IT", "Sales", None],
                     "age": [20, np.nan, 40, 30]})
data["age"] = data["age"].fillna(data["age"].mean())           # cột số: mean() hoặc median()
data["department"] = data["department"].fillna(data["department"].mode()[0])   # cột chữ: mode()[0]
print(data["age"].tolist())              # → [20.0, 30.0, 40.0, 30.0]
print(data["department"].tolist())       # → ['Sales', 'IT', 'Sales', 'Sales']
print(data[data["department"].isin(["IT", "HR"])]["name"].tolist())   # → ['Bi']
print(data.query("age >= 30")["name"].tolist())                # → ['Bi', 'Cu', 'Du']
tb, lech = data["age"].mean(), data["age"].std()
sach = data[(data["age"] > tb - 3 * lech) & (data["age"] < tb + 3 * lech)]
print(len(sach))                         # → 4
thap, cao = data["age"].quantile(0.01), data["age"].quantile(0.99)
print(data[(data["age"] > thap) & (data["age"] < cao)]["name"].tolist())   # → ['Bi', 'Du']
```

- Trình tự: đọc file, xem nhanh (`head`, `shape`, `info`, `describe`), lọc, xử lý ô thiếu, bỏ ngoại lệ.
- Bỏ ngoại lệ có hai cách: giữ trong khoảng trung bình ± 3 lần độ lệch chuẩn, hoặc giữa phân vị 1% và 99%.

#### Các hàm cần biết tên

| Hàm | Làm gì |
|---|---|
| `pd.merge(df1, df2, on="key", how="left")` | nối hai bảng theo cột chung |
| `pd.concat([df1, df2])` | chồng các bảng lên nhau |
| `df.pivot(...)`, `df.melt(...)` | đổi bảng dài thành rộng, rộng thành dài |
| `df.duplicated()`, `df.drop_duplicates()` | đánh dấu hàng trùng, bỏ hàng trùng |
| `df["cột"].apply(hàm)` | áp hàm lên từng giá trị |
