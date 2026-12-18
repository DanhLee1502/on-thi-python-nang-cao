## `pd`: tên viết tắt của thư viện pandas
code: `pd`, `pandas`
text: pandas
muc: 7

`pd` là tên ngắn mà bạn đặt cho thư viện pandas lúc import. Pandas dùng để làm việc với dữ liệu dạng bảng, giống Excel.

**Quy tắc:**
- `import pandas as pd` nghĩa là: nạp thư viện `pandas`, rồi gọi nó bằng tên `pd`.
- `pandas` là tên thư viện, phải viết đúng. `pd` chỉ là tên tự đặt nhờ `as`, nhưng ai cũng viết `pd` nên đề cũng viết vậy.
- Mọi thứ của pandas đều gọi qua tên đó: `pd.Series`, `pd.DataFrame`, `pd.read_csv`.
- Chưa có dòng import thì gọi `pd` sẽ báo `NameError`.

```python
import pandas as bang
print(bang.Series([1, 2]).tolist())
try:
    pd.Series([1, 2])
except NameError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
[1, 2]
NameError
```

**⚠ Dễ sai:**
- Quên `import pandas as pd` trong bài viết tay: mọi dòng `pd....` đều lỗi `NameError`.
- Viết `import pandas` (không có `as pd`) mà vẫn gọi `pd.Series`: cũng `NameError`, phải gọi `pandas.Series`.

## `pd.Series()`: tạo một cột dữ liệu có nhãn
code: `pd.Series`, `Series`
muc: 7.1

`pd.Series(giá_trị, index=nhãn)` tạo một Series: một dãy giá trị, mỗi giá trị có một nhãn đi kèm. Hình dung nó là một cột Excel có tên từng hàng.

**Quy tắc:**
- Không truyền `index=` thì nhãn tự là `0, 1, 2...`.
- Truyền `index=` thì list nhãn phải dài bằng list giá trị, lệch thì báo `ValueError`.
- Truyền một dict thì key thành nhãn, value thành giá trị.
- `s["nhãn"]` lấy giá trị theo nhãn. Nhãn không có thì báo `KeyError`.
- `S` viết hoa trong `Series` là bắt buộc. `s` (tên biến) là tự đặt.

```python
import pandas as pd
s = pd.Series([10, 20], index=["a", "b"])
print(s["b"], pd.Series({"x": 1}).index.tolist())
try:
    pd.Series([1, 2, 3], index=["a", "b"])
except ValueError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
20 ['x']
ValueError
```

**⚠ Dễ sai:**
- Viết `pd.series(...)` chữ thường: lỗi `AttributeError`.
- Tưởng `s[0]` luôn lấy phần tử đầu. Khi nhãn là chữ, nên dùng `s.iloc[0]` cho chắc.

## `pd.DataFrame()`: tạo một bảng
code: `pd.DataFrame`, `DataFrame`
muc: 7.2

`pd.DataFrame(dict)` tạo một bảng nhiều cột. Mỗi cột là một Series, các cột dùng chung nhãn hàng.

**Quy tắc:**
- Truyền dict: key thành tên cột, value (một list) thành các giá trị của cột đó, từ trên xuống.
- Phần tử thứ nhất của mỗi list nằm ở hàng thứ nhất, thứ hai ở hàng thứ hai...
- `index=[...]` đặt nhãn hàng. Không truyền thì nhãn là `0, 1, 2...`.
- Các list phải dài bằng nhau, lệch thì báo `ValueError`.
- `D`, `F` viết hoa là bắt buộc. Tên cột (`"ten"`, `"diem"`) là dữ liệu tự đặt.

```python
import pandas as pd
df = pd.DataFrame({"ten": ["An", "Binh"], "diem": [8, 6]})
print(df)
try:
    pd.DataFrame({"a": [1, 2], "b": [1]})
except ValueError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
    ten  diem
0    An     8
1  Binh     6
ValueError
```

**⚠ Dễ sai:**
- Tưởng mỗi list là một hàng. Với dict, mỗi list là một cột.
- Đếm cột nhãn hàng (`0`, `1` bên trái) là một cột dữ liệu. Nó không phải cột, `df.shape` không tính nó.

## `index=`: đặt nhãn cho các hàng
code: `index=`
muc: 7.1

`index=` là tham số đặt tên (nhãn) cho từng hàng của Series hoặc DataFrame.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `pd.Series(..., index=[...])` | nhãn cho từng giá trị |
| `pd.DataFrame(..., index=[...])` | nhãn cho từng hàng |
| `df.pivot(index="cột", ...)` | cột nào làm nhãn hàng của bảng mới |
| `df.to_csv(..., index=False)` | có ghi cột nhãn ra file không (xem `index=False`) |

**Quy tắc:**
- Nhãn gán theo thứ tự: nhãn thứ nhất cho hàng thứ nhất.
- Số nhãn phải bằng số hàng, lệch thì `ValueError`.
- `index=` là tên tham số cố định. Các nhãn bên trong là dữ liệu tự đặt.

```python
import pandas as pd
s = pd.Series([5, 7], index=["x", "y"])
print(s)
print(pd.Series([5, 7]).index.tolist())
```

**Kết quả khi chạy:**
```text
x    5
y    7
dtype: int64
[0, 1]
```

**⚠ Dễ sai:**
- Viết `index="x"` cho Series nhiều phần tử: lỗi `TypeError`. Phải là list nhãn, không phải một chuỗi.

## `columns=`: chỉ ra các cột
code: `columns=`
muc: 7.5

`columns=` là tham số nói "làm việc với các cột nào". Nghĩa cụ thể tuỳ hàm.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `pd.DataFrame(list_hàng, columns=[...])` | đặt tên cột theo thứ tự |
| `df.drop(columns=[...])` | xoá các cột này |
| `df.rename(columns={"cũ": "mới"})` | đổi tên cột theo dict |
| `df.pivot(..., columns="cột")` | giá trị của cột này thành tên cột mới |

**Quy tắc:**
- `columns=` luôn nói về cột, không bao giờ về hàng.
- Với `drop` và `rename`, kết quả là bảng mới. Bảng cũ không đổi nếu bạn không gán lại.

```python
import pandas as pd
df = pd.DataFrame([[1, 2], [3, 4]], columns=["a", "b"])
print(df.drop(columns=["a"]).columns.tolist())
print(df.rename(columns={"b": "B"}).columns.tolist())
print(df.columns.tolist())
```

**Kết quả khi chạy:**
```text
['b']
['a', 'B']
['a', 'b']
```

**⚠ Dễ sai:**
- Viết `df.drop("a")` mà không có `columns=`: pandas tìm hàng có nhãn `"a"`, không thấy nên báo `KeyError`.

## `.index`: các nhãn hàng
code: `.index`, `Index`, `RangeIndex`
muc: 7.1

`.index` là thuộc tính chứa nhãn của các hàng (với Series là nhãn của các giá trị).

**Quy tắc:**
- Là thuộc tính nên không có ngoặc: viết `df.index`, không phải `df.index()`.
- In ra có dạng `Index([...], dtype='object')` nếu nhãn là chữ, hoặc `RangeIndex(start=0, stop=3, step=1)` nếu nhãn tự sinh 0, 1, 2.
- Muốn một list thường thì thêm `.tolist()`.
- Sau khi lọc hay sắp xếp, nhãn đi theo hàng của nó, không đánh số lại.

```python
import pandas as pd
df = pd.DataFrame({"v": [30, 10, 20]})
print(df.index)
print(df.sort_values("v").index.tolist())
print(df[df["v"] > 15].index.tolist())
```

**Kết quả khi chạy:**
```text
RangeIndex(start=0, stop=3, step=1)
[1, 2, 0]
[0, 2]
```

**⚠ Dễ sai:**
- Nhầm với `list.index(x)` (có ngoặc, tìm vị trí của `x` trong list). `df.index` không có ngoặc, là nhãn hàng.
- Tưởng sau khi lọc thì nhãn thành 0, 1. Nhãn cũ được giữ, muốn đánh lại thì dùng `reset_index(drop=True)`.

## `.columns`: tên các cột
code: `.columns`
muc: 7.2

`df.columns` là thuộc tính chứa tên các cột của bảng, theo thứ tự từ trái sang phải.

**Quy tắc:**
- Không có ngoặc: `df.columns`, không phải `df.columns()`.
- In ra là một `Index([...])`. Thêm `.tolist()` để được list thường.
- Gán cả list mới cho nó thì đổi tên mọi cột cùng lúc. Số tên phải bằng số cột.

```python
import pandas as pd
df = pd.DataFrame({"a": [1], "b": [2]})
print(df.columns.tolist())
df.columns = ["x", "y"]
print(df.columns.tolist())
try:
    df.columns()
except TypeError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
['a', 'b']
['x', 'y']
TypeError
```

**⚠ Dễ sai:**
- Gọi `df.columns()`: lỗi `TypeError` vì `Index` không gọi được như hàm.
- Gán list có số tên khác số cột: lỗi `ValueError`.

## `.values`: lấy phần giá trị, bỏ nhãn
code: `.values`
muc: 7.1

`s.values` hoặc `df.values` (không có ngoặc) cho phần giá trị dưới dạng mảng NumPy, bỏ hết nhãn.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `s.values` (Series) | mảng 1 chiều các giá trị |
| `df.values` (DataFrame) | mảng 2 chiều, mỗi hàng một dòng |
| `d.values()` (dict, có ngoặc) | các value của dict, là chuyện khác |

**Quy tắc:**
- Là thuộc tính nên không có ngoặc khi dùng với pandas.
- Mảng NumPy in ra không có dấu phẩy: `[10 20]`. Muốn list thì dùng `.tolist()`.

```python
import pandas as pd
s = pd.Series([10, 20], index=["a", "b"])
print(s.values, type(s.values).__name__)
print(s.values.tolist())
```

**Kết quả khi chạy:**
```text
[10 20] ndarray
[10, 20]
```

**⚠ Dễ sai:**
- Viết `s.values()` có ngoặc: lỗi `TypeError`, vì mảng không gọi được như hàm.

## `.head()`: lấy vài hàng đầu
code: `.head`
muc: 7.1

`df.head(n)` cho `n` hàng đầu tiên của bảng (hoặc `n` phần tử đầu của Series). Dùng để xem nhanh dữ liệu.

**Quy tắc:**
- Không ghi `n` thì mặc định là 5.
- Lấy theo vị trí đang đứng, không sắp xếp gì. `head(2)` không phải "2 giá trị lớn nhất".
- `n` lớn hơn số hàng thì trả hết, không lỗi.
- Trả về bảng mới, bảng gốc không đổi.

```python
import pandas as pd
s = pd.Series([3, 9, 1], index=["a", "b", "c"])
print(s.head(2).tolist())
print(s.head(10).tolist())
print(s.sort_values(ascending=False).head(2).tolist())
```

**Kết quả khi chạy:**
```text
[3, 9]
[3, 9, 1]
[9, 3]
```

**⚠ Dễ sai:**
- Tưởng `head(2)` là 2 số lớn nhất. Phải sắp trước: `sort_values(ascending=False).head(2)`.

## `.tail()`: lấy vài hàng cuối
code: `.tail`
muc: 7.1

`df.tail(n)` cho `n` hàng cuối cùng, giữ nguyên thứ tự từ trên xuống (không đảo ngược).

**Quy tắc:**
- Không ghi `n` thì mặc định là 5.
- Lấy theo vị trí hiện tại. Thứ tự trong kết quả vẫn từ trên xuống như bảng gốc.
- `n` lớn hơn số hàng thì trả hết.

```python
import pandas as pd
s = pd.Series([3, 9, 1], index=["a", "b", "c"])
print(s.tail(2).tolist())
print(s.tail(2).index.tolist())
print(s.tail(1).tolist())
```

**Kết quả khi chạy:**
```text
[9, 1]
['b', 'c']
[1]
```

**⚠ Dễ sai:**
- Tưởng `tail(2)` in hàng cuối trước. Kết quả là `[9, 1]`, không phải `[1, 9]`.

## `.info()`: in tóm tắt cấu trúc bảng
code: `.info`
muc: 7.2

`df.info()` in ra số hàng, tên từng cột, số ô có dữ liệu (`non-null`) và kiểu của từng cột.

**Quy tắc:**
- `info()` tự in rồi trả về `None`. Gọi thẳng `df.info()`, không cần `print`.
- `Non-Null Count` là số ô không thiếu. Nhỏ hơn số hàng nghĩa là cột đó có ô `NaN`.
- `Dtype` cho biết kiểu: `int64` số nguyên, `float64` số thực, `object` thường là chuỗi.

```python
import pandas as pd
df = pd.DataFrame({"a": [1.5, None, 3.0]})
kq = df.info()
print(kq)
```

**Kết quả khi chạy:**
```text
<class 'pandas.core.frame.DataFrame'>
RangeIndex: 3 entries, 0 to 2
Data columns (total 1 columns):
 #   Column  Non-Null Count  Dtype
---  ------  --------------  -----
 0   a       2 non-null      float64
dtypes: float64(1)
memory usage: 156.0 bytes
None
```

**⚠ Dễ sai:**
- Viết `print(df.info())`: in bảng tóm tắt rồi in thêm một dòng `None`.

## `.describe()`: thống kê nhanh các cột số
code: `.describe`
muc: 7.2

`df.describe()` tính sẵn 8 con số cho mỗi cột số: `count`, `mean`, `std`, `min`, `25%`, `50%`, `75%`, `max`.

**Quy tắc:**
- Chỉ lấy các cột số. Cột chữ bị bỏ qua (khi bảng có ít nhất một cột số).
- `count` chỉ đếm ô có dữ liệu, không đếm `NaN`.
- `std` là độ lệch chuẩn mẫu (chia cho `count - 1`).
- `50%` là trung vị. Mọi số in dạng số thực.
- Trả về một DataFrame mới, nhãn hàng là `count`, `mean`...

```python
import pandas as pd
df = pd.DataFrame({"ten": ["A", "B", "C"], "v": [1, 2, 6]})
print(df.describe().loc[["count", "mean", "50%"]])
```

**Kết quả khi chạy:**
```text
         v
count  3.0
mean   3.0
50%    2.0
```

**⚠ Dễ sai:**
- Tìm cột `ten` trong kết quả: không có, vì nó là cột chữ.

## `.dtypes`: kiểu dữ liệu của từng cột
code: `.dtypes`
muc: 7.2

`df.dtypes` (không ngoặc) là một Series: nhãn là tên cột, giá trị là kiểu của cột đó.

**Quy tắc:**
- Toàn số nguyên thì `int64`. Có số thực hoặc có `NaN` thì `float64`. Chuỗi thì `object`. `True`/`False` thì `bool`.
- Mỗi cột chỉ có một kiểu chung. Trộn chữ với số thì thành `object`.
- `df.dtypes` có chữ `s` (cả bảng). `s.dtype` không có `s` (một Series).

```python
import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": [1, None],
                   "c": ["x", "y"], "d": [1, "y"]})
print(df.dtypes)
print(df["a"].dtype)
```

**Kết quả khi chạy:**
```text
a      int64
b    float64
c     object
d     object
dtype: object
int64
```

**⚠ Dễ sai:**
- Tưởng cột số nguyên có một ô thiếu vẫn là `int64`. `NaN` là số thực nên cả cột thành `float64`.

## `dtype: int64`: dòng cuối khi in một Series
code: `dtype: int64`, `dtype: float64`, `dtype: object`, `dtype: bool`
muc: 7.1

Khi `print` một Series, pandas in mỗi dòng `nhãn   giá trị`, rồi một dòng cuối cho biết kiểu chung của các giá trị.

**Quy tắc:**
- `dtype: int64`: toàn số nguyên. `float64`: số thực, hoặc có `NaN`.
- `dtype: object`: chuỗi, hoặc trộn nhiều kiểu (như một hàng có cả chữ lẫn số).
- `dtype: bool`: kết quả của phép so sánh như `s > 5`.
- Có thể có thêm `Name: ...` trước `dtype`: đó là tên Series (tên cột, hoặc nhãn hàng vừa lấy).
- Lấy một giá trị đơn (`s["a"]`) thì chỉ in số, không có dòng `dtype`.

```python
import pandas as pd
s = pd.Series([4, 9], index=["a", "b"])
print(s > 5)
print(s["a"])
```

**Kết quả khi chạy:**
```text
a    False
b     True
dtype: bool
4
```

**⚠ Dễ sai:**
- Chép dòng `dtype: ...` vào đáp án khi đề chỉ in một giá trị đơn.

## `Empty DataFrame`: bảng rỗng sau khi lọc
code: `Empty DataFrame`
muc: 7.4

`Empty DataFrame` là cách pandas in một bảng không còn hàng nào, thường do điều kiện lọc không hàng nào thoả.

**Quy tắc:**
- Dòng `Columns: [...]` vẫn liệt kê các cột, vì bảng vẫn có cột.
- Dòng `Index: []` nghĩa là không còn nhãn hàng nào.
- Không lỗi gì cả. Lọc không ra hàng nào thì được bảng rỗng.

```python
import pandas as pd
df = pd.DataFrame({"ten": ["An"], "diem": [8]})
r = df[df["diem"] > 9]
print(r)
print(len(r), r.empty)
```

**Kết quả khi chạy:**
```text
Empty DataFrame
Columns: [ten, diem]
Index: []
0 True
```

**⚠ Dễ sai:**
- So chuỗi sai hoa thường khi lọc (`"an"` khác `"An"`) nên ra bảng rỗng mà không biết vì sao.

## `.loc[]`: chọn theo nhãn hàng và tên cột
code: `.loc`
muc: 7.3

`df.loc[hàng, cột]` chọn dữ liệu bằng tên: nhãn hàng trước dấu phẩy, tên cột sau dấu phẩy.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `df.loc["r1"]` | một hàng, mọi cột, ra Series |
| `df.loc["r1", "c"]` | một ô, ra giá trị đơn |
| `df.loc["r1":"r3"]` | slice theo nhãn, gồm cả `"r3"` |
| `df.loc[điều_kiện, "c"] = v` | sửa cột `c` ở các hàng thoả điều kiện |

**Quy tắc:**
- Dùng ngoặc vuông, không phải ngoặc tròn.
- Slice theo nhãn gồm cả điểm cuối (khác list). Lý do: nhãn thường là chữ, không có "nhãn đứng ngay sau" để ghi làm điểm dừng.
- Ghi một nhãn đơn thì chiều đó bị rút gọn. Ghi list thì giữ dạng bảng.

```python
import pandas as pd
df = pd.DataFrame({"v": [5, 6, 7]}, index=["x", "y", "z"])
print(df.loc["x":"y", "v"].tolist(), df.loc["z", "v"])
try:
    df.loc[0]
except KeyError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
[5, 6] 7
KeyError
```

**⚠ Dễ sai:**
- Dùng số vị trí với `.loc` khi nhãn là chữ: `KeyError`. Theo vị trí thì dùng `.iloc`.

## `.iloc[]`: chọn theo vị trí số
code: `.iloc`
muc: 7.3

`df.iloc[hàng, cột]` chọn dữ liệu bằng số thứ tự 0, 1, 2..., giống chỉ số của list. Chữ `i` là integer (số nguyên).

**Quy tắc:**
- Vị trí đếm từ 0. Số âm đếm từ cuối: `-1` là hàng cuối.
- Slice không gồm điểm cuối, giống list: `iloc[1:3]` lấy vị trí 1 và 2.
- Không quan tâm nhãn là gì, chỉ đếm vị trí.
- Vị trí vượt quá số hàng thì báo `IndexError`.

```python
import pandas as pd
df = pd.DataFrame({"v": [50, 60, 70, 80]},
                  index=[2, 3, 4, 5])
print(df.iloc[2:3]["v"].tolist(), df.loc[2:3, "v"].tolist())
print(df.iloc[-1, 0])
try:
    df.iloc[9]
except IndexError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
[70] [50, 60]
80
IndexError
```

**⚠ Dễ sai:**
- Nhãn là số nên tưởng `iloc[2]` là nhãn 2. `iloc[2]` là hàng thứ ba (ở đây nhãn 4, giá trị 70).

## Chọn cột `df["cột"]`: một hay nhiều cột
text: chọn cột
muc: 7.3

`df[...]` (không có `.loc`) dùng để lấy cột. Số lớp ngoặc quyết định kiểu kết quả.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `df["a"]` | một cột, ra Series |
| `df[["a", "b"]]` | list tên cột, ra DataFrame |
| `df[0:2]` | slice, lấy hàng theo vị trí |
| `df[điều_kiện]` | lọc hàng |

**Quy tắc:**
- Một chuỗi trong `df[...]` luôn được hiểu là tên cột, không phải nhãn hàng.
- Nhiều cột phải gói trong một list, nên có hai lớp ngoặc.
- `df["mới"] = ...` với tên chưa có thì thêm cột mới.

```python
import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": [3, 4]},
                  index=["r1", "r2"])
print(type(df["a"]).__name__, type(df[["a"]]).__name__)
try:
    df["r1"]
except KeyError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
Series DataFrame
KeyError
```

**⚠ Dễ sai:**
- Viết `df["a", "b"]` thiếu lớp ngoặc: `KeyError`, vì Python gói thành tuple `("a", "b")` rồi tìm một cột tên như vậy.

## Lọc hàng `df[điều_kiện]`: giữ các hàng thoả điều kiện
text: lọc hàng; lọc theo điều kiện
muc: 7.4

`df[df["cột"] > 5]` giữ lại các hàng thoả điều kiện. Pandas làm qua 2 bước.

**Quy tắc:**
- Bước 1: `df["cột"] > 5` so từng hàng, ra một Series `True`/`False` cùng nhãn với `df`.
- Bước 2: `df[...]` giữ hàng `True`, bỏ hàng `False`. Hàng giữ lại mang nhãn cũ, không đánh số lại.
- Nhiều điều kiện: dùng `&` (và), `|` (hoặc), mỗi điều kiện đặt trong ngoặc tròn riêng.
- Lọc xong có thể lấy tiếp một cột: `df[đk]["ten"]`.

```python
import pandas as pd
df = pd.DataFrame({"ten": ["A", "B", "C"], "v": [4, 9, 7]})
print((df["v"] > 5).tolist())
print(df[df["v"] > 5]["ten"].tolist())
print(df[(df["v"] > 5) & (df["ten"] != "C")].index.tolist())
```

**Kết quả khi chạy:**
```text
[False, True, True]
['B', 'C']
[1]
```

**⚠ Dễ sai:**
- Dùng `and` thay `&`, hoặc quên ngoặc quanh từng điều kiện: lỗi `ValueError` (truth value of a Series is ambiguous).

## `.sort_values()`: sắp xếp theo giá trị
code: `.sort_values`, `by=`
muc: 7.4

`s.sort_values()` sắp Series theo giá trị. `df.sort_values("cột")` sắp các hàng của bảng theo một cột.

**Quy tắc:**
- Mặc định tăng dần. `ascending=False` thì giảm dần.
- Với DataFrame phải nói sắp theo cột nào: `sort_values("v")` hay `sort_values(by="v")` như nhau. `by=` là tên tham số cố định.
- Cả hàng đi cùng nhau, nhãn đi theo giá trị của nó (không đánh số lại).
- Trả về bảng mới. Bảng gốc không đổi nếu không gán lại.
- `NaN` luôn bị xếp cuối, dù tăng hay giảm.

```python
import pandas as pd
df = pd.DataFrame({"ten": ["A", "B", "C"], "v": [7, 2, 9]})
r = df.sort_values(by="v", ascending=False)
print(r["ten"].tolist(), r.index.tolist())
print(df["ten"].tolist())
```

**Kết quả khi chạy:**
```text
['C', 'A', 'B'] [2, 0, 1]
['A', 'B', 'C']
```

**⚠ Dễ sai:**
- Gọi `df.sort_values("v")` rồi in `df`, tưởng đã sắp. Phải gán lại `df = df.sort_values("v")`.
- Quên tên cột với DataFrame: `df.sort_values()` báo `TypeError` (thiếu `by`).

## `ascending=`: tăng dần hay giảm dần
code: `ascending=`
muc: 7.4

`ascending=` chọn chiều sắp. `ascending` nghĩa là "đi lên", tức tăng dần.

**Quy tắc:**
- `ascending=True` (mặc định): nhỏ đến lớn, chữ theo A đến Z.
- `ascending=False`: lớn đến nhỏ.
- Dùng được trong `sort_values`, `sort_index`, `value_counts`.
- Sắp nhiều cột thì truyền list cùng độ dài: `by=["a", "b"], ascending=[True, False]`.

```python
import pandas as pd
df = pd.DataFrame({"a": [1, 1, 2], "b": [5, 8, 3]})
r = df.sort_values(by=["a", "b"], ascending=[True, False])
print(r["b"].tolist())
print(df.sort_values("b", ascending=True)["b"].tolist())
```

**Kết quả khi chạy:**
```text
[8, 5, 3]
[3, 5, 8]
```

**⚠ Dễ sai:**
- Viết `reverse=True` như với `sorted`: `sort_values` không có tham số đó, báo `TypeError`.

## `.sort_index()`: sắp theo nhãn
code: `.sort_index`
muc: 7.4

`s.sort_index()` sắp lại theo nhãn (index), không nhìn vào giá trị.

**Quy tắc:**
- Nhãn chữ thì theo thứ tự chữ cái, nhãn số thì theo số.
- `ascending=False` để sắp ngược.
- Mỗi giá trị đi theo nhãn của nó. Trả về bản mới.
- Khác `sort_values`: cái đó nhìn giá trị, cái này nhìn nhãn.

```python
import pandas as pd
s = pd.Series([1, 3, 2], index=["c", "a", "b"])
r = s.sort_index()
print(r.index.tolist(), r.tolist())
print(s.sort_values().index.tolist())
```

**Kết quả khi chạy:**
```text
['a', 'b', 'c'] [3, 2, 1]
['c', 'b', 'a']
```

**⚠ Dễ sai:**
- Dùng `sort_index` khi đề muốn sắp theo điểm số, hoặc ngược lại. Hỏi "theo tên/nhãn" thì `sort_index`, "theo giá trị" thì `sort_values`.

## `.idxmax()`: nhãn của giá trị lớn nhất
code: `.idxmax`
muc: 7.4

`s.idxmax()` trả về nhãn (không phải giá trị) ứng với giá trị lớn nhất. `idx` là viết tắt của index, tức nhãn.

**Quy tắc:**
- `s.max()` trả giá trị lớn nhất. `s.idxmax()` trả nhãn đi kèm giá trị đó.
- Có nhiều giá trị lớn nhất bằng nhau thì trả nhãn gặp trước.
- Bỏ qua `NaN`.
- Mẫu hay thi: `df.loc[df["v"].idxmax(), "ten"]` lấy tên ở hàng có `v` lớn nhất. Chạy được vì `idxmax()` cho nhãn hàng, đúng thứ `.loc` cần.

```python
import pandas as pd
df = pd.DataFrame({"ten": ["A", "B", "C"], "v": [7, 9, 9]},
                  index=["r1", "r2", "r3"])
print(df["v"].max(), df["v"].idxmax())
print(df.loc[df["v"].idxmax(), "ten"])
```

**Kết quả khi chạy:**
```text
9 r2
B
```

**⚠ Dễ sai:**
- Đề hỏi "ai/cái nào lớn nhất" mà dùng `max()`: ra con số, không ra tên.
- Lấy nhãn rồi đưa vào `.iloc`: nhãn không phải vị trí, dễ sai hoặc lỗi.

## `.idxmin()`: nhãn của giá trị nhỏ nhất
code: `.idxmin`
muc: 7.4

`s.idxmin()` trả về nhãn ứng với giá trị nhỏ nhất. Giống `idxmax` nhưng tìm nhỏ nhất.

**Quy tắc:**
- `s.min()` cho giá trị, `s.idxmin()` cho nhãn.
- Nhiều giá trị nhỏ nhất bằng nhau: lấy nhãn gặp trước.
- Muốn tìm trong một nhóm thì lọc trước, rồi mới `idxmin` trên bảng đã lọc.

```python
import pandas as pd
df = pd.DataFrame({"ten": ["A", "B", "C"],
                   "noi": ["X", "Y", "X"],
                   "gia": [5, 1, 3]})
print(df.loc[df["gia"].idxmin(), "ten"])
x = df[df["noi"] == "X"]
print(x.loc[x["gia"].idxmin(), "ten"])
```

**Kết quả khi chạy:**
```text
B
C
```

**⚠ Dễ sai:**
- Quên lọc nhóm trước: ra món rẻ nhất toàn bảng (`B`) thay vì rẻ nhất ở nơi `X` (`C`).

## `.value_counts()`: đếm mỗi giá trị xuất hiện mấy lần
code: `.value_counts`
muc: 7.4

`s.value_counts()` đếm số lần xuất hiện của từng giá trị khác nhau, trả về một Series.

**Quy tắc:**
- Nhãn của kết quả là các giá trị, giá trị là số lần đếm.
- Sắp số lần giảm dần (nhiều nhất đứng đầu).
- Mặc định bỏ qua `NaN`.
- In ra có `Name: count`, và dòng đầu là tên cột gốc.
- `normalize=True` cho tỉ lệ thay vì số lần.

```python
import pandas as pd
s = pd.Series(["X", "Y", "X", "X", None], name="noi")
print(s.value_counts())
print(s.value_counts(normalize=True).tolist())
```

**Kết quả khi chạy:**
```text
noi
X    3
Y    1
Name: count, dtype: int64
[0.75, 0.25]
```

**⚠ Dễ sai:**
- Tưởng kết quả theo thứ tự xuất hiện. Nó theo số lần, nhiều trước.

## `.unique()`: các giá trị khác nhau
code: `.unique`
muc: 7.4

`s.unique()` cho các giá trị khác nhau, theo thứ tự gặp lần đầu, dưới dạng mảng NumPy.

**Quy tắc:**
- Giữ thứ tự xuất hiện lần đầu, không sắp xếp.
- Trả mảng NumPy, in ra không có dấu phẩy: `['X' 'Y']`.
- Có `NaN` thì `NaN` cũng được tính là một giá trị.
- Muốn số lượng thì dùng `nunique()`, không phải `unique()`.

```python
import pandas as pd
s = pd.Series(["Y", "X", "Y", "Z"])
print(s.unique())
print(len(s.unique()), s.nunique())
```

**Kết quả khi chạy:**
```text
['Y' 'X' 'Z']
3 3
```

**⚠ Dễ sai:**
- Ghi đáp án `['Y', 'X', 'Z']` có dấu phẩy. Mảng NumPy in `['Y' 'X' 'Z']`.

## `.nunique()`: số giá trị khác nhau
code: `.nunique`
muc: 7.4

`s.nunique()` trả về một con số: có bao nhiêu giá trị khác nhau. Chữ `n` là number (số lượng).

**Quy tắc:**
- Mặc định không đếm `NaN`.
- Với DataFrame thì đếm riêng từng cột, ra một Series.
- Kết quả là số nguyên, không phải list.

```python
import pandas as pd
s = pd.Series([1, 2, 2, None])
print(s.nunique(), len(s.unique()))
df = pd.DataFrame({"a": [1, 1], "b": [1, 2]})
print(df.nunique().tolist())
```

**Kết quả khi chạy:**
```text
2 3
[1, 2]
```

**⚠ Dễ sai:**
- Nhầm với `unique()`: `nunique()` là số lượng, `unique()` là các giá trị.
- Tưởng `NaN` được đếm: `nunique()` bỏ `NaN`, còn `unique()` vẫn liệt kê nó.

## `.apply()`: gọi một hàm cho từng phần tử
code: `.apply`
muc: 7.1

`s.apply(hàm)` gọi hàm cho từng giá trị của Series, gom các kết quả thành Series mới, nhãn giữ nguyên.

**Quy tắc:**
- Truyền tên hàm, không có ngoặc: `s.apply(len)`, không phải `s.apply(len())`.
- Hàm được gọi lần lượt với từng giá trị, từ trên xuống.
- Hàm có thể là `lambda`. Tên tham số trong `lambda` là tự đặt.
- Với DataFrame, `df.apply(hàm)` gọi cho từng cột. `axis=1` thì gọi cho từng hàng.
- Trả bản mới, Series gốc không đổi.

```python
import pandas as pd
s = pd.Series(["an", "binh"])
print(s.apply(len).tolist())
print(s.apply(lambda t: t.upper()).tolist())
df = pd.DataFrame({"a": [1, 2], "b": [10, 20]})
print(df.apply(sum).tolist())
print(df.apply(sum, axis=1).tolist())
```

**Kết quả khi chạy:**
```text
[2, 4]
['AN', 'BINH']
[3, 30]
[11, 22]
```

**⚠ Dễ sai:**
- Viết `s.apply(len())`: Python gọi `len()` ngay, lỗi `TypeError` trước khi `apply` chạy.

## `.groupby()`: chia bảng thành nhóm rồi tính cho từng nhóm
code: `.groupby`
muc: 7.5

`df.groupby("cột")["v"].mean()` chia các hàng theo giá trị của `"cột"`, rồi tính trung bình `v` trong từng nhóm.

**Quy tắc:**
- Chạy 3 bước: chia nhóm theo cột khoá, chọn cột cần tính, tính một con số cho mỗi nhóm.
- Kết quả là Series, nhãn là tên các nhóm.
- Tên nhóm được sắp theo thứ tự chữ cái (hay số), không theo thứ tự xuất hiện.
- Chỉ `groupby(...)` thôi thì chưa tính gì, phải có bước tính (`mean`, `sum`, `agg`...).
- Hàng có khoá là `NaN` bị bỏ khỏi mọi nhóm.

```python
import pandas as pd
df = pd.DataFrame({"noi": ["Y", "X", "Y"],
                   "gia": [4, 10, 6]})
print(df.groupby("noi")["gia"].mean())
print(df.groupby("noi")["gia"].sum().to_dict())
```

**Kết quả khi chạy:**
```text
noi
X    10.0
Y     5.0
Name: gia, dtype: float64
{'X': 10, 'Y': 10}
```

**⚠ Dễ sai:**
- Tưởng nhóm `Y` đứng trước vì xuất hiện trước. Mặc định nhóm được sắp, nên `X` trước.
- Quên chọn cột `["gia"]` khi bảng có cột chữ: `mean()` gặp cột chữ báo `TypeError`.

## `.agg()`: tính nhiều thống kê cùng lúc
code: `.agg`
muc: 7.5

`.agg([...])` tính nhiều phép thống kê một lần. Hay đi sau `groupby`.

**Quy tắc:**
- `agg(["sum", "mean"])`: mỗi chuỗi là tên một hàm có sẵn, phải viết đúng. Mỗi tên thành một cột kết quả, theo thứ tự trong list.
- `agg(n=("gia", "size"), tb=("gia", "mean"))`: dạng `tên_mới=(cột, hàm)`. `n`, `tb` là tên tự đặt cho cột kết quả.
- Tên hàm hay gặp: `"count"`, `"size"`, `"sum"`, `"mean"`, `"min"`, `"max"`.

```python
import pandas as pd
df = pd.DataFrame({"noi": ["Y", "X", "Y"],
                   "gia": [4, 10, 6]})
print(df.groupby("noi")["gia"].agg(["sum", "max"]))
print(df.groupby("noi").agg(tb=("gia", "mean")))
```

**Kết quả khi chạy:**
```text
     sum  max
noi
X     10   10
Y     10    6
       tb
noi
X    10.0
Y     5.0
```

**⚠ Dễ sai:**
- Viết tên hàm sai chính tả trong chuỗi (`"avg"`): pandas báo `AttributeError` vì không có hàm tên đó.

## `as_index=`: tên nhóm làm nhãn hay làm cột
code: `as_index=`
muc: 7.5

`as_index=` trong `groupby` quyết định tên nhóm đứng ở đâu trong kết quả.

**Quy tắc:**
- Mặc định `as_index=True`: tên nhóm thành nhãn hàng (in ở bên trái, không phải cột).
- `as_index=False`: tên nhóm thành một cột thường, nhãn hàng là `0, 1, 2...`.
- Kết quả số thì giống nhau, chỉ khác chỗ đặt tên nhóm.
- Cùng hiệu quả với việc gọi `.reset_index()` sau đó.

```python
import pandas as pd
df = pd.DataFrame({"noi": ["Y", "X", "Y"],
                   "gia": [4, 10, 6]})
a = df.groupby("noi").agg(tong=("gia", "sum"))
g = df.groupby("noi", as_index=False)
b = g.agg(tong=("gia", "sum"))
print(a.index.tolist(), a.columns.tolist())
print(b.index.tolist(), b.columns.tolist())
```

**Kết quả khi chạy:**
```text
['X', 'Y'] ['tong']
[0, 1] ['noi', 'tong']
```

**⚠ Dễ sai:**
- Tìm cột `noi` trong kết quả mặc định: `KeyError`, vì nó đang là nhãn hàng.

## `.size()`: đếm số hàng của mỗi nhóm
code: `.size(`, `"size"`, `"count"`
muc: 7.5

`df.groupby("cột").size()` đếm mỗi nhóm có bao nhiêu hàng. Nó khác `count`, khác ở cách đối xử với `NaN`.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `.size()` hay `"size"` | đếm số hàng, tính cả ô `NaN` |
| `.count()` hay `"count"` | chỉ đếm ô có dữ liệu, bỏ `NaN` |

**Quy tắc:**
- Không có `NaN` thì hai cách cho cùng số.
- `groupby(...).size()` là method có ngoặc. Còn `df.size` (không ngoặc) là tổng số ô của bảng, chuyện khác.

```python
import pandas as pd
import numpy as np
g = pd.DataFrame({"nhom": ["a", "a", "b"],
                  "v": [1.0, np.nan, 3.0]})
print(g.groupby("nhom").size().tolist())
print(g.groupby("nhom")["v"].count().tolist())
print(g.groupby("nhom")["v"].agg(["size", "count"]))
```

**Kết quả khi chạy:**
```text
[2, 1]
[1, 1]
      size  count
nhom
a        2      1
b        1      1
```

**⚠ Dễ sai:**
- Dùng `count` để đếm số bản ghi khi cột có ô thiếu: ra ít hơn số hàng thật.

## `.reset_index()`: đưa nhãn hàng về thành cột
code: `.reset_index`
muc: 7.5

`df.reset_index()` biến nhãn hàng hiện tại thành một cột thường, rồi đánh nhãn mới `0, 1, 2...`.

**Quy tắc:**
- Mặc định nhãn cũ thành một cột mới (tên là tên của index, hoặc `"index"`).
- `drop=True`: bỏ hẳn nhãn cũ, chỉ đánh số lại. Hay dùng sau khi lọc hoặc sắp.
- Trả bảng mới, phải gán lại nếu muốn giữ.
- Hay dùng sau `groupby` để tên nhóm thành cột.

```python
import pandas as pd
df = pd.DataFrame({"v": [5, 9, 7]})
r = df[df["v"] > 6]
print(r.index.tolist())
print(r.reset_index(drop=True).index.tolist())
print(r.reset_index().columns.tolist())
```

**Kết quả khi chạy:**
```text
[1, 2]
[0, 1]
['index', 'v']
```

**⚠ Dễ sai:**
- Quên `drop=True`: bảng có thêm một cột `index` không mong muốn.

## `.get_group()`: lấy các hàng của một nhóm
code: `.get_group`
muc: 7.5

`df.groupby("cột").get_group("tên")` trả về các hàng gốc thuộc nhóm `"tên"`, như một bảng nhỏ.

**Quy tắc:**
- Không tính gì, chỉ lấy lại các hàng thuộc nhóm đó.
- Giữ nhãn hàng cũ, không đánh số lại.
- Tên nhóm phải có thật, sai thì báo `KeyError`.
- Kết quả giống lọc `df[df["cột"] == "tên"]`.

```python
import pandas as pd
df = pd.DataFrame({"noi": ["Y", "X", "Y"],
                   "gia": [4, 10, 6]})
g = df.groupby("noi")
print(g.get_group("Y"))
try:
    g.get_group("Z")
except KeyError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
  noi  gia
0   Y    4
2   Y    6
KeyError
```

**⚠ Dễ sai:**
- Tưởng nhãn được đánh lại `0, 1`. Hàng nhóm `Y` vẫn mang nhãn `0` và `2`.

## `.drop()`: xoá hàng hoặc cột
code: `.drop`
muc: 7.5

`df.drop(columns=[...])` xoá cột, `df.drop(index=[...])` xoá hàng. Kết quả là bảng mới.

**Quy tắc:**
- Không ghi `columns=` hay `index=` thì pandas hiểu là xoá hàng theo nhãn.
- Trả bảng mới. Bảng gốc không đổi nếu không gán lại (hoặc dùng `inplace=True`).
- Nhãn hay tên cột không có thì báo `KeyError`.

```python
import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": [3, 4]})
df.drop(columns=["b"])
print(df.columns.tolist())
df = df.drop(columns=["b"])
print(df.columns.tolist())
print(df.drop(index=[0]).index.tolist())
```

**Kết quả khi chạy:**
```text
['a', 'b']
['a']
[1]
```

**⚠ Dễ sai:**
- Gọi `df.drop(...)` mà không gán lại: cột vẫn còn, như dòng in thứ nhất.

## `.rename()`: đổi tên cột hoặc nhãn
code: `.rename`
muc: 7.5

`df.rename(columns={"cũ": "mới"})` đổi tên các cột theo dict, trả về bảng mới.

**Quy tắc:**
- Dict có dạng `{tên_cũ: tên_mới}`, cũ bên trái dấu hai chấm.
- Chỉ đổi các tên có trong dict. Tên không có trong bảng thì bị bỏ qua, không lỗi.
- `index={...}` để đổi nhãn hàng.
- Trả bảng mới, phải gán lại.

```python
import pandas as pd
df = pd.DataFrame({"Name": ["A"], "Gia": [5]})
df2 = df.rename(columns={"Name": "Fruit", "Khong": "X"})
print(df.columns.tolist(), df2.columns.tolist())
```

**Kết quả khi chạy:**
```text
['Name', 'Gia'] ['Fruit', 'Gia']
```

**⚠ Dễ sai:**
- Viết ngược dict `{"Fruit": "Name"}`: không có cột `Fruit` nên không đổi gì, cũng không báo lỗi.

## `inplace=`: sửa thẳng bảng gốc
code: `inplace=`
muc: 7.5

`inplace=True` bảo method sửa thẳng bảng đang có thay vì tạo bảng mới. Khi đó method trả về `None`.

**Quy tắc:**
- Mặc định `inplace=False`: trả bảng mới, bảng gốc giữ nguyên.
- `inplace=True`: sửa bảng gốc, trả `None`.
- Có ở `drop`, `rename`, `sort_values`, `fillna`, `dropna`, `reset_index`...
- Chọn một trong hai cách: gán lại `df = df.drop(...)` hoặc `df.drop(..., inplace=True)`.

```python
import pandas as pd
df = pd.DataFrame({"v": [3, 1, 2]})
kq = df.sort_values("v", inplace=True)
print(kq, df["v"].tolist())
```

**Kết quả khi chạy:**
```text
None [1, 2, 3]
```

**⚠ Dễ sai:**
- Viết `df = df.sort_values("v", inplace=True)`: `df` thành `None`, dòng sau gọi `df[...]` báo `TypeError`.

## `.fillna()`: điền vào ô thiếu
code: `.fillna`
muc: 7.5

`s.fillna(giá_trị)` thay mọi ô `NaN` bằng `giá_trị`, trả về bản mới.

**Quy tắc:**
- Truyền một số: điền số đó vào mọi ô thiếu.
- Truyền dict `{"cột": giá_trị}`: chỉ điền các cột có trong dict, cột khác giữ `NaN`.
- Hay điền bằng trung bình: `s.fillna(s.mean())`. `mean()` tính trước, đã bỏ qua `NaN`.
- Trả bản mới. Bản gốc vẫn còn `NaN` nếu không gán lại.

```python
import pandas as pd
df = pd.DataFrame({"a": [1.0, None, 3.0],
                   "b": [None, 5.0, 6.0]})
print(df.fillna(0)["b"].tolist())
print(df.fillna({"a": df["a"].mean()}).values.tolist())
```

**Kết quả khi chạy:**
```text
[0.0, 5.0, 6.0]
[[1.0, nan], [2.0, 5.0], [3.0, 6.0]]
```

**⚠ Dễ sai:**
- Tưởng `fillna` sửa luôn `df`: phải viết `df = df.fillna(...)`.

## `.dropna()`: bỏ các hàng có ô thiếu
code: `.dropna`
muc: 7.5

`df.dropna()` bỏ mọi hàng có ít nhất một ô `NaN`, ở bất kỳ cột nào. Kết quả là bảng mới.

**Quy tắc:**
- Một ô thiếu là đủ để bỏ cả hàng.
- `subset=["cột"]`: chỉ xét ô thiếu ở các cột này.
- `how="all"`: chỉ bỏ hàng mà mọi ô đều thiếu.
- Hàng còn lại giữ nhãn cũ, không đánh số lại.
- Trả bảng mới, bảng gốc vẫn còn `NaN` nếu không gán lại.

```python
import pandas as pd
df = pd.DataFrame({"a": [1, None, 3], "b": [None, None, 6]})
print(df.dropna().index.tolist())
print(df.dropna(subset=["a"]).index.tolist())
print(df.dropna(how="all").index.tolist())
```

**Kết quả khi chạy:**
```text
[2]
[0, 2]
[0, 2]
```

**⚠ Dễ sai:**
- Tưởng nhãn thành `0, 1` sau khi bỏ. Nhãn cũ (`2`) được giữ.

## `.isna()`: ô nào đang thiếu dữ liệu
code: `.isna`, `.isnull`, `.notna`
muc: 7.5

`s.isna()` trả về Series (hoặc bảng) `True`/`False` cùng hình dạng: ô thiếu (`NaN`, `None`, `NaT`) là `True`.

**Quy tắc:**
- `isnull()` là tên khác của `isna()`, kết quả y hệt.
- `notna()` ngược lại: ô có dữ liệu là `True`.
- `.isna().sum()` đếm số ô thiếu, vì `True` tính là 1, `False` là 0. Với bảng thì đếm riêng từng cột.
- Phải dùng `isna()` để tìm `NaN`. So bằng `== np.nan` luôn ra `False`.

```python
import pandas as pd
import numpy as np
s = pd.Series([1.0, np.nan, 3.0])
print(s.isna().tolist(), s.isna().sum())
print(s.notna().tolist())
print((s == np.nan).tolist())
```

**Kết quả khi chạy:**
```text
[False, True, False] 1
[True, False, True]
[False, False, False]
```

**⚠ Dễ sai:**
- Lọc ô thiếu bằng `s == np.nan`: không bao giờ khớp, vì `NaN` không bằng chính nó.

## `NaN`: ô không có dữ liệu
code: `NaN`
text: NaN; not a number
muc: 7.5

`NaN` (not a number) là dấu pandas dùng cho ô bị thiếu dữ liệu. Tạo bằng `np.nan`, in ra là `NaN` trong bảng và `nan` trong list.

**Quy tắc:**
- `NaN` là số thực, nên cột số nguyên có `NaN` thành `float64`.
- Phép tính với `NaN` ra `NaN`: `NaN + 1` là `NaN`.
- `sum()`, `mean()`, `max()`... của pandas tự bỏ qua `NaN`. `mean` chia cho số ô có dữ liệu, không coi `NaN` là 0.
- `NaN` không bằng chính nó, nên tìm bằng `isna()`.

```python
import pandas as pd
s = pd.Series([2, None, 4])
print(s.tolist(), s.dtype)
print(s.mean(), s.sum(), (s + 1).tolist())
```

**Kết quả khi chạy:**
```text
[2.0, nan, 4.0] float64
3.0 6.0 [3.0, nan, 5.0]
```

**⚠ Dễ sai:**
- Tính tay `mean` mà coi `NaN` là 0: ra (2 + 0 + 4) / 3 = 2.0, sai. Đúng là (2 + 4) / 2 = 3.0.

## `pd.to_numeric()`: đổi chuỗi thành số
code: `pd.to_numeric`
muc: 7.5

`pd.to_numeric(cột)` đổi từng ô (thường là chuỗi như `"12.5"`) thành số.

**Quy tắc:**
- `"12"` thành `12`, `"12.5"` thành `12.5`.
- Gặp ô không đổi được (như `"NA"`, `"abc"`) thì báo `ValueError` và dừng.
- Thêm `errors="coerce"`: ô không đổi được thành `NaN` thay vì lỗi.
- Trả Series mới. Muốn sửa cột thì gán lại: `df["v"] = pd.to_numeric(df["v"], ...)`.
- Số âm như `"-999"` vẫn là số hợp lệ, không thành `NaN`.

```python
import pandas as pd
s = pd.Series(["12.5", "-999", "NA"])
print(pd.to_numeric(s, errors="coerce").tolist())
try:
    pd.to_numeric(s)
except ValueError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
[12.5, -999.0, nan]
ValueError
```

**⚠ Dễ sai:**
- Tưởng `-999` (mã "không đo được") tự thành `NaN`. Phải tự lọc thêm: `df.loc[df["v"] < 0, "v"] = np.nan`.

## `errors=`: làm gì khi gặp ô không đổi được
code: `errors=`, `"coerce"`
muc: 7.5

`errors=` là tham số của `pd.to_numeric` và `pd.to_datetime`, quyết định cách xử lý ô không đổi được.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `errors="raise"` (mặc định) | báo lỗi ngay ô đầu tiên sai |
| `errors="coerce"` | ô sai thành `NaN` (ngày giờ thành `NaT`) |

**Quy tắc:**
- "coerce" nghĩa là ép: ép được thì ép, không được thì để trống.
- `errors=` và `"coerce"` phải viết đúng chính tả.

```python
import pandas as pd
s = pd.Series(["1", "x"])
print(pd.to_numeric(s, errors="coerce").tolist())
print(pd.to_datetime(pd.Series(["2026-11-01", "bad"]),
                     errors="coerce").tolist())
```

**Kết quả khi chạy:**
```text
[1.0, nan]
[Timestamp('2026-11-01 00:00:00'), NaT]
```

**⚠ Dễ sai:**
- Viết `error="coerce"` thiếu chữ `s`: `TypeError` vì không có tham số tên đó.

## `pd.to_datetime()`: đổi chuỗi thành ngày giờ
code: `pd.to_datetime`, `NaT`
muc: 7.5

`pd.to_datetime(cột)` đổi chuỗi như `"2026-11-01 02:00"` thành kiểu ngày giờ để so sánh và sắp xếp đúng.

**Quy tắc:**
- Chuỗi sai định dạng thì báo lỗi. Thêm `errors="coerce"` thì ô sai thành `NaT`.
- `NaT` (not a time) là "ô ngày giờ bị thiếu", giống `NaN` của số. `isna()` cũng nhận ra nó.
- Cột sau khi đổi có kiểu `datetime64`.

```python
import pandas as pd
s = pd.Series(["2026-11-01 02:00", "bad"])
t = pd.to_datetime(s, errors="coerce")
print(t)
print(t.isna().tolist())
```

**Kết quả khi chạy:**
```text
0   2026-11-01 02:00:00
1                   NaT
dtype: datetime64[ns]
[False, True]
```

**⚠ Dễ sai:**
- So ngày khi cột còn là chuỗi: so theo từng ký tự, có thể sai thứ tự (ví dụ `"2026-9-01"` lớn hơn `"2026-10-01"`).

## `.str`: dùng method chuỗi cho cả một cột
code: `.str`
muc: 7.4

`s.str` mở các method của chuỗi (như `upper`, `len`, `contains`) để áp cho từng ô trong cột chuỗi.

**Quy tắc:**
- Viết `s.str.upper()`, không phải `s.upper()`. Series không có method `upper`.
- Kết quả là Series mới, cùng nhãn, mỗi ô là kết quả của ô đó.
- Ô thiếu thì kết quả vẫn là ô thiếu (`None` hoặc `nan`), không lỗi.
- `.str` chỉ dùng được với cột chứa chuỗi.

```python
import pandas as pd
s = pd.Series(["an", "Binh", None])
print(s.str.upper().tolist(), s.str.len().tolist())
try:
    s.upper()
except AttributeError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
['AN', 'BINH', None] [2.0, 4.0, nan]
AttributeError
```

**⚠ Dễ sai:**
- Quên `.str`: `s.upper()` báo `AttributeError`.

## `.str.contains()`: ô nào chứa một đoạn chữ
code: `.str.contains`
muc: 7.4

`s.str.contains("chữ")` kiểm tra từng ô có chứa đoạn `"chữ"` không, ra Series `True`/`False`. Hay dùng để lọc hàng.

**Quy tắc:**
- Phân biệt chữ hoa chữ thường: `"fruit"` không khớp `"Fruit"`.
- `case=False` để không phân biệt hoa thường.
- Chứa ở bất kỳ đâu trong ô là `True` (đầu, giữa hay cuối).
- Dùng làm điều kiện lọc: `df[df["ten"].str.contains("fruit")]`.

```python
import pandas as pd
s = pd.Series(["Grapefruit", "Banana", "Dragon fruit"])
print(s.str.contains("fruit").tolist())
print(s.str.contains("Fruit").tolist())
print(s.str.contains("Fruit", case=False).tolist())
```

**Kết quả khi chạy:**
```text
[True, False, True]
[False, False, False]
[True, False, True]
```

**⚠ Dễ sai:**
- Viết hoa sai so với dữ liệu: không hàng nào `True`, lọc ra `Empty DataFrame`.

## `fill_value=`: coi bên thiếu là một số khi cộng hai Series
code: `fill_value=`
muc: 7.1

`a.add(b, fill_value=0)` cộng hai Series theo nhãn. Nhãn nào chỉ có ở một bên thì bên thiếu được coi là `0`.

**Quy tắc:**
- `a + b` gặp nhãn chỉ có ở một bên thì ra `NaN`.
- `a.add(b, fill_value=0)`: bên thiếu lấy `0`, nên ra giá trị của bên còn lại.
- Hai bên cùng thiếu (cùng `NaN`) thì vẫn ra `NaN`.
- Các method `sub`, `mul`, `div` cũng có `fill_value=`.

```python
import pandas as pd
a = pd.Series([1, 2], index=["x", "y"])
b = pd.Series([10, 30], index=["x", "z"])
print((a + b).tolist())
print(a.add(b, fill_value=0).tolist())
```

**Kết quả khi chạy:**
```text
[11.0, nan, nan]
[11.0, 2.0, 30.0]
```

**⚠ Dễ sai:**
- Tưởng `a + b` tự coi thiếu là 0. Phải dùng `.add(..., fill_value=0)`.

## Căn theo nhãn: pandas ghép theo tên, không theo vị trí
text: căn theo nhãn; khớp theo nhãn; ghép theo nhãn; alignment
muc: 7.1

Khi cộng, trừ hai Series (hoặc DataFrame), pandas ghép các giá trị có cùng nhãn, không quan tâm chúng đứng ở vị trí nào.

**Quy tắc:**
- Nhãn có ở cả hai bên: tính bình thường.
- Nhãn chỉ có ở một bên: vẫn có trong kết quả, giá trị là `NaN`.
- Kết quả gồm mọi nhãn của cả hai, được sắp theo nhãn. Nếu hai bên có nhãn giống hệt và cùng thứ tự thì giữ thứ tự đó.
- Có `NaN` thì kiểu thành `float64`.

```python
import pandas as pd
x = pd.Series([1, 2], index=["b", "a"])
y = pd.Series([10, 20, 30], index=["a", "b", "c"])
print(x + y)
```

**Kết quả khi chạy:**
```text
a    12.0
b    21.0
c     NaN
dtype: float64
```

**⚠ Dễ sai:**
- Cộng theo vị trí (1 + 10): sai. Đúng là theo nhãn: `b` = 1 + 20 = 21, `a` = 2 + 10 = 12.

## `pd.read_csv()`: đọc file CSV thành bảng
code: `pd.read_csv`
muc: 7.2

`pd.read_csv("file.csv")` đọc một file CSV (các giá trị ngăn bằng dấu phẩy) thành DataFrame.

**Quy tắc:**
- Mặc định dòng đầu tiên của file là tên cột, không phải dữ liệu.
- File không có dòng tiêu đề thì thêm `header=None`: cột được đặt tên `0, 1, 2...`.
- Nhãn hàng tự là `0, 1, 2...`.
- Pandas tự đoán kiểu: cột toàn số thành số, có chữ thì thành `object`.
- Trong đề hay dùng `io.StringIO(chuỗi)` để giả làm một file, đọc y như file thật.

```python
import io
import pandas as pd
text = "ten,diem\nAn,8\nBinh,6\n"
df = pd.read_csv(io.StringIO(text))
print(df.shape, df.columns.tolist(), df["diem"].sum())
```

**Kết quả khi chạy:**
```text
(2, 2) ['ten', 'diem'] 14
```

**⚠ Dễ sai:**
- Đếm dòng tiêu đề là một hàng dữ liệu: `shape` là `(2, 2)`, không phải `(3, 2)`.

## `header=`: dòng nào là tên cột
code: `header=`
muc: 7.2

`header=` trong `pd.read_csv` cho biết file có dòng tiêu đề (tên cột) hay không.

**Quy tắc:**
- Mặc định: dòng đầu của file là tên cột.
- `header=None`: file không có tiêu đề. Mọi dòng là dữ liệu, cột tên `0, 1, 2...` (số).
- Thiếu `header=None` với file không tiêu đề: dòng dữ liệu đầu bị lấy làm tên cột (dạng chuỗi), mất một hàng.

```python
import io
import pandas as pd
text = "1,2\n3,4\n"
a = pd.read_csv(io.StringIO(text), header=None)
b = pd.read_csv(io.StringIO(text))
print(a.shape, a.columns.tolist())
print(b.shape, b.columns.tolist())
```

**Kết quả khi chạy:**
```text
(2, 2) [0, 1]
(1, 2) ['1', '2']
```

**⚠ Dễ sai:**
- Viết `header=False`: pandas báo lỗi `TypeError`. Phải là `header=None`.

## `.to_csv()`: ghi bảng ra file CSV
code: `.to_csv`, `index=False`
muc: 7.2

`df.to_csv("out.csv", index=False)` ghi bảng ra file CSV. Không ghi tên file thì trả về nội dung dạng chuỗi.

**Quy tắc:**
- Mặc định ghi cả cột nhãn hàng ở đầu mỗi dòng.
- `index=False`: không ghi cột nhãn hàng. Hay dùng vì nhãn `0, 1, 2` thường vô nghĩa.
- Dòng đầu file là tên các cột.
- Ghi vào file thì trả về `None`.
- Ví dụ dưới dùng `.splitlines()` để tách chuỗi kết quả thành list, mỗi phần tử là một dòng của file.

```python
import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": [3, 4]})
print(df.to_csv(index=False).splitlines())
print(df.to_csv().splitlines())
```

**Kết quả khi chạy:**
```text
['a,b', '1,3', '2,4']
[',a,b', '0,1,3', '1,2,4']
```

**⚠ Dễ sai:**
- Quên `index=False`: đọc lại file sẽ có thêm một cột `Unnamed: 0`.

## `.astype()`: đổi kiểu dữ liệu của cột
code: `.astype`
muc: 7.5

`s.astype(kiểu)` trả về Series mới với mọi giá trị đã đổi sang kiểu đó, như `float`, `int`, `str`.

**Quy tắc:**
- `astype(float)`: số nguyên thành số thực (`1` thành `1.0`).
- `astype(int)`: số thực bị cắt phần thập phân (`2.9` thành `2`, không làm tròn).
- `astype(str)`: mọi giá trị thành chuỗi, kiểu cột là `object`.
- Có ô không đổi được (như `"abc"` sang `float`, hay `NaN` sang `int`) thì báo `ValueError`. Khi đó dùng `pd.to_numeric(..., errors="coerce")`.
- Trả bản mới, phải gán lại vào cột.

```python
import pandas as pd
s = pd.Series([1.5, 2.9])
print(s.astype(int).tolist(), s.astype(str).tolist())
try:
    pd.Series(["1", "abc"]).astype(float)
except ValueError as e:
    print(type(e).__name__)
```

**Kết quả khi chạy:**
```text
[1, 2] ['1.5', '2.9']
ValueError
```

**⚠ Dễ sai:**
- Tưởng `astype(int)` làm tròn: `2.9` thành `2`, không phải `3`.

## Thống kê trên bảng: theo cột hay theo hàng, bỏ qua NaN
code: `skipna=`
text: skipna
muc: 7.5

`df.sum()`, `df.mean()`, `df.max()`... trên cả bảng cho một kết quả cho mỗi cột. Thêm `axis=1` thì cho mỗi hàng.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `df.mean()` hay `axis=0` | gộp các hàng lại, ra một số cho mỗi cột |
| `df.mean(axis=1)` | gộp các cột lại, ra một số cho mỗi hàng |

**Quy tắc:**
- Kết quả là Series: nhãn là tên cột (khi `axis=0`) hoặc nhãn hàng (khi `axis=1`).
- Mặc định `skipna=True`: ô `NaN` bị bỏ qua, `mean` chia cho số ô có dữ liệu.
- `skipna=False`: gặp `NaN` thì kết quả là `NaN`.

```python
import pandas as pd
df = pd.DataFrame({"a": [1, 3], "b": [2, None]})
print(df.mean().tolist(), df.mean(axis=1).tolist())
print(df.sum(skipna=False).tolist())
```

**Kết quả khi chạy:**
```text
[2.0, 2.0] [1.5, 3.0]
[4.0, nan]
```

**⚠ Dễ sai:**
- Nhớ ngược `axis`: `axis=1` không phải "cột 1", mà là "tính dọc theo hàng", ra một số cho mỗi hàng.

## `SettingWithCopyWarning`: sửa trên bản sao, bảng gốc không đổi
code: `SettingWithCopyWarning`
text: SettingWithCopyWarning
muc: 7.5

Cảnh báo này hiện khi bạn gán giá trị qua hai lần chọn liên tiếp, như `df[đk]["cột"] = 0`. Lệnh đó có thể không sửa được bảng gốc.

**Quy tắc:**
- `df[đk]` tạo ra một bảng mới (bản sao). `["cột"] = 0` sửa bản sao đó, rồi bản sao bị bỏ. Bảng gốc không đổi.
- Đây là cảnh báo, không phải lỗi: chương trình vẫn chạy tiếp.
- Cách đúng: một lần `.loc` gồm cả hàng và cột: `df.loc[đk, "cột"] = 0`.
- Muốn một bảng con riêng để sửa thì `con = df[đk].copy()`.

```python
import warnings
import pandas as pd
df = pd.DataFrame({"v": [1, 5]})
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    df[df["v"] > 2]["v"] = 0
print(df["v"].tolist(), w[0].category.__name__)
df.loc[df["v"] > 2, "v"] = 0
print(df["v"].tolist())
```

**Kết quả khi chạy:**
```text
[1, 5] SettingWithCopyWarning
[1, 0]
```

**⚠ Dễ sai:**
- Thấy chương trình không báo lỗi nên tưởng đã sửa xong. In lại bảng mới thấy giá trị cũ.

## `.to_dict()`: đổi Series hoặc bảng thành dict
code: `.to_dict`
muc: 7.1

`s.to_dict()` đổi Series thành dict thường: nhãn thành key, giá trị thành value.

**Quy tắc:**
- Series: `{nhãn: giá_trị, ...}`, theo thứ tự đang có trong Series.
- DataFrame: mặc định `{tên_cột: {nhãn_hàng: giá_trị}}`, tức dict lồng dict.
- `orient="records"`: list các dict, mỗi dict là một hàng.
- Hay dùng ở cuối để in kết quả `groupby` gọn trên một dòng.

```python
import pandas as pd
s = pd.Series([3, 1], index=["b", "a"])
print(s.to_dict())
df = pd.DataFrame({"x": [1, 2]}, index=["r1", "r2"])
print(df.to_dict())
print(df.to_dict(orient="records"))
```

**Kết quả khi chạy:**
```text
{'b': 3, 'a': 1}
{'x': {'r1': 1, 'r2': 2}}
[{'x': 1}, {'x': 2}]
```

**⚠ Dễ sai:**
- Tưởng `to_dict()` sắp key theo chữ cái. Nó giữ thứ tự của Series: `b` trước `a`.

## `.merge()`: ghép hai bảng theo cột chung
code: `.merge`, `on=`, `how=`
muc: 7.5

`a.merge(b, on="id", how="left")` ghép hai bảng: hàng nào có cùng giá trị ở cột `id` thì nối với nhau thành một hàng.

| Thấy ở đâu | Nghĩa là gì |
|---|---|
| `how="inner"` (mặc định) | chỉ giữ `id` có ở cả hai bảng |
| `how="left"` | giữ mọi hàng của bảng trái, thiếu bên phải thì `NaN` |
| `how="right"` | giữ mọi hàng của bảng phải |
| `how="outer"` | giữ mọi `id` của cả hai |

**Quy tắc:**
- `on=` là tên cột chung để ghép, phải có ở cả hai bảng.
- `a` là bảng trái, `b` (trong ngoặc) là bảng phải.
- Ví dụ `how="left"`: `id` 1 không có bên `b` nên `ten` là `NaN`; `id` 2 khớp nên lấy `"B"`; `id` 3 chỉ có bên phải nên bị bỏ.

```python
import pandas as pd
a = pd.DataFrame({"id": [1, 2], "v": [10, 20]})
b = pd.DataFrame({"id": [2, 3], "ten": ["B", "C"]})
print(a.merge(b, on="id")["id"].tolist())
print(a.merge(b, on="id", how="left")["ten"].tolist())
print(a.merge(b, on="id", how="outer")["id"].tolist())
```

**Kết quả khi chạy:**
```text
[2]
[nan, 'B']
[1, 2, 3]
```

**⚠ Dễ sai:**
- Quên `how=`: mặc định là `"inner"`, hàng không khớp bị mất mà không báo gì.

## `.duplicated()`: đánh dấu hàng bị trùng
code: `.duplicated`, `.drop_duplicates`, `keep=`, `subset=`
muc: 7.5

`df.duplicated()` trả Series `True`/`False`: hàng nào trùng với một hàng đứng trước thì là `True`.

**Quy tắc:**
- Mặc định `keep="first"`: lần xuất hiện đầu là `False`, các lần sau là `True`.
- `keep="last"`: lần cuối là `False`. `keep=False`: mọi hàng trong nhóm trùng đều `True`.
- `subset=["cột"]`: chỉ so các cột này. Không ghi thì so mọi cột.
- `drop_duplicates(...)` bỏ luôn các hàng `True`, cùng các tham số trên.
- `subset=` cũng dùng được trong `dropna`.

```python
import pandas as pd
df = pd.DataFrame({"k": ["A", "B", "A"], "v": [1, 2, 3]})
print(df.duplicated().tolist())
print(df.duplicated(subset=["k"]).tolist())
print(df.duplicated(subset=["k"], keep=False).tolist())
print(df.drop_duplicates(subset=["k"])["v"].tolist())
```

**Kết quả khi chạy:**
```text
[False, False, False]
[False, False, True]
[True, False, True]
[1, 2]
```

**⚠ Dễ sai:**
- Quên `subset=`: so cả cột `v` khác nhau nên không hàng nào trùng.

## `.pivot()`: đổi bảng dài thành bảng rộng
code: `.pivot`
muc: 7.5

`df.pivot(index="A", columns="B", values="C")` dựng bảng mới: giá trị cột `A` làm nhãn hàng, giá trị cột `B` làm tên cột, ô là giá trị cột `C`.

**Quy tắc:**
- Mỗi cặp (`A`, `B`) chỉ được xuất hiện một lần. Trùng thì báo `ValueError`, phải bỏ trùng trước.
- Cặp nào không có dữ liệu thì ô đó là `NaN`.
- Tên cột mới được sắp theo thứ tự chữ cái (hay số).
- `index=`, `columns=`, `values=` là tên tham số cố định. `"A"`, `"B"`, `"C"` là tên cột của bạn.

```python
import pandas as pd
d = pd.DataFrame({"gio": [1, 1, 2], "tram": ["Y", "X", "X"],
                  "pm": [30, 12, 15]})
print(d.pivot(index="gio", columns="tram", values="pm"))
```

**Kết quả khi chạy:**
```text
tram     X     Y
gio
1     12.0  30.0
2     15.0   NaN
```

**⚠ Dễ sai:**
- Pivot khi còn hàng trùng (cùng giờ, cùng trạm): `ValueError`. Dùng `drop_duplicates` trước.

## `.melt()`: đổi bảng rộng thành bảng dài
code: `.melt`, `id_vars=`, `var_name=`, `value_name=`
muc: 7.5

`df.melt(id_vars="A")` làm ngược `pivot`: mỗi ô của các cột còn lại thành một hàng riêng.

**Quy tắc:**
- `id_vars=`: cột giữ nguyên, được lặp lại cho mỗi hàng mới.
- Các cột khác bị "tan" ra: tên cột vào cột `var_name`, giá trị ô vào cột `value_name`.
- Không ghi thì hai cột mới tên là `variable` và `value`.
- Số hàng mới = số hàng cũ × số cột bị tan.
- Nhãn hàng cũ bị bỏ. Muốn giữ thì `reset_index()` trước để nó thành cột.

```python
import pandas as pd
w = pd.DataFrame({"gio": [1, 2], "X": [12, 15],
                  "Y": [30, 31]})
m = w.melt(id_vars="gio", var_name="tram", value_name="pm")
print(m)
```

**Kết quả khi chạy:**
```text
   gio tram  pm
0    1    X  12
1    2    X  15
2    1    Y  30
3    2    Y  31
```

**⚠ Dễ sai:**
- Quên `reset_index()` khi cột thời gian đang là nhãn hàng (sau `pivot`): mất cột đó sau khi `melt`.

## `pd.concat()`: nối nhiều bảng thành một
code: `pd.concat`, `ignore_index=`
muc: 7.5

`pd.concat([df1, df2])` xếp các bảng chồng lên nhau theo hàng (bảng sau nằm dưới bảng trước).

**Quy tắc:**
- Truyền một list các bảng, không phải từng bảng rời.
- Giữ nhãn cũ của từng bảng, nên nhãn có thể bị lặp.
- `ignore_index=True`: bỏ nhãn cũ, đánh lại `0, 1, 2...`.
- Cột khớp theo tên. Cột chỉ có ở một bảng thì bảng kia điền `NaN`.
- `axis=1`: đặt cạnh nhau theo cột thay vì chồng lên.

```python
import pandas as pd
a = pd.DataFrame({"v": [1, 2]})
b = pd.DataFrame({"v": [3]})
print(pd.concat([a, b]).index.tolist())
print(pd.concat([a, b], ignore_index=True).index.tolist())
```

**Kết quả khi chạy:**
```text
[0, 1, 0]
[0, 1, 2]
```

**⚠ Dễ sai:**
- Viết `pd.concat(a, b)` không có list: lỗi `TypeError`.
