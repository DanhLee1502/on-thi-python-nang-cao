## 5. OOP

OOP gom dữ liệu và các hàm xử lý dữ liệu đó vào một chỗ, gọi là class. Đề thường mô tả một lớp (sinh viên, phân số, hình học, nhân viên) rồi yêu cầu viết class và các method.

### 5.1 Class, `__init__`, thuộc tính, phương thức ⭐

**Class** là bản thiết kế, **object** là sản phẩm làm ra từ nó. Class quy định object có dữ liệu gì (thuộc tính) và làm được gì (method).

#### Khuôn class phải thuộc ⭐

```python
class Student:
    school = "SGU"                       # thuộc tính lớp: dùng chung
    def __init__(self, name, number=5):  # tự chạy khi tạo object
        self.name = name                 # thuộc tính riêng từng object
        self.number = number
        self.score = [0] * number
    def getAverage(self):
        return sum(self.score) / self.number
    def getHighScore(self):
        return max(self.score)
    def isScholarship(self):             # gọi method khác phải qua self.
        return self.getAverage() > 8.0 and min(self.score) >= 4
    def __str__(self):                   # print(obj), str(obj) gọi hàm này
        return f"Name: {self.name}, Score: {self.score}"

s, t = Student("An"), Student("Binh", 4)
print(t.number, t.score)                 # → 4 [0, 0, 0, 0]
s.score = [9, 8, 9, 10, 8]
print(s)                                 # → Name: An, Score: [9, 8, 9, 10, 8]
print(s.getAverage(), Student.getAverage(s))   # → 8.8 8.8
print(s.getHighScore(), s.isScholarship())     # → 10 True
s.score = [10, 10, 10, 10, 3]            # trung bình 8.6 nhưng có điểm dưới 4
print(s.isScholarship())                 # → False
s.score = [10, 10, 10, 10]               # number vẫn là 5: 40 / 5
print(s.getAverage())                    # → 8.0
```

- `self` là **chính object đang gọi method**. `s.getAverage()` được đổi thành `Student.getAverage(s)`, nên khi gọi **không** truyền `self`.
- `self.name = name`: vế trái lưu vào object, vế phải là tham số, hết hàm là mất. Hai tên không cần giống nhau.
- Gọi method khác mà quên `self.` thì lỗi `NameError`.
- `__str__` phải **`return` chuỗi**, không `print`. Không có `__str__` thì in ra `<__main__.Student object at 0x...>`.
- Muốn chia đúng số điểm đang có thì dùng `len(self.score)`, không dùng `self.number`.

#### Thuộc tính lớp và đếm số object ⭐

- **Đọc** `obj.x`: tìm trong object trước, không có mới tìm trong lớp.
- **Gán** `obj.x = ...`: luôn ghi vào object đó, không đụng tới lớp.

```python
class A:
    school = "SGU"
    count = 0
    def __init__(self):
        A.count += 1             # đúng: tăng bộ đếm chung
s, t = A(), A()
t.school = "BK"                  # tạo school riêng cho t
print(t.school, s.school, A.school)      # → BK SGU SGU
print(A.count, s.count, t.count)         # → 2 2 2

class Dem:
    count = 0
    def __init__(self):
        self.count += 1          # sai: đọc 0 của lớp, ghi 1 vào object
x, y = Dem(), Dem()
print(Dem.count, x.count, y.count)       # → 0 1 1
```

#### Lỗi hay gặp khi viết class ⭐

```python
class A:
    def __init__(this, x):       # self chỉ là tên quen dùng, đổi vẫn chạy
        this.x = x
print(A(7).x)                    # → 7
class B:
    def __init__(self, x):
        x = x                    # quên self.: không lưu gì
class C:
    def hi():                    # quên self: object không có chỗ vào
        return 1
class D:
    def _init_(self, x):         # thiếu gạch dưới: không tự chạy
        self.x = x
for f in [lambda: B(1).x, lambda: C().hi(), lambda: D(1)]:
    try:
        f()
    except (AttributeError, TypeError) as e:
        print(type(e).__name__)
# → AttributeError
# → TypeError
# → TypeError
```

- Tham số **đầu tiên** của method luôn nhận object. Tên gì cũng được, nhưng đi thi cứ viết `self`.
- `__init__`, `__str__`, `__add__`... là tên **bắt buộc**, hai gạch dưới mỗi bên.
- Thông báo của `C().hi()`: `takes 0 positional arguments but 1 was given`. Của `D(1)`: `D() takes no arguments`.

#### Đóng gói và `@property`

Đóng gói là giấu dữ liệu bên trong object, bên ngoài đọc và sửa qua method.

| Viết | Ý nghĩa |
|---|---|
| `self._x` | quy ước "nội bộ", Python không cấm |
| `self.__x` | Python đổi tên thành `_TênLớp__x` (name mangling), bên ngoài gọi `obj.__x` lỗi `AttributeError` |
| `@property` | getter: đọc `e.salary`, **không ngoặc** |
| `@salary.setter` | setter: chạy khi gán `e.salary = ...`, chỗ kiểm tra dữ liệu |

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.__salary = salary       # gán thẳng: KHÔNG qua setter
    @property
    def salary(self):
        return self.__salary
    @salary.setter
    def salary(self, value):
        if value < 0:
            raise ValueError("Lương không được âm")
        self.__salary = value

a = Employee("An", 1000)
a.salary = 1500                      # chạy setter
print(a.salary)                      # → 1500
try:
    a.salary = -5                    # raise dừng ngay, lương không đổi
except ValueError as e:              # e là object lỗi, in ra chuỗi thông báo
    print(e)                         # → Lương không được âm
try:
    a.__salary
except AttributeError:
    print("AttributeError")          # → AttributeError
print(a.__dict__)                    # → {'name': 'An', '_Employee__salary': 1500}
print(a._Employee__salary)           # → 1500
a.__salary = 99                      # ngoài class: tạo thêm thuộc tính mới
print(a.salary, a.__salary)          # → 1500 99
try:
    a.salary()                       # tức là 1500()
except TypeError:
    print("TypeError")               # → TypeError
print(Employee("Cu", -100).salary)   # → -100
```

- Việc đổi tên `__x` chỉ xảy ra với code **bên trong** class. Nó không phải khoá bảo mật, chủ yếu để lớp con khỏi đặt trùng tên với lớp cha.
- `obj.__dict__` là dict chứa các thuộc tính riêng của object.
- Ba chỗ phải trùng tên: hàm getter, chữ trong `@salary.setter`, hàm setter.
- Muốn kiểm tra cả lúc tạo object thì trong `__init__` viết `self.salary = salary`.
- **Dễ sai:** trong setter viết `self.salary = value` thì nó tự gọi lại chính nó mãi. Phải gán vào `self.__salary`.

### 5.2 Kế thừa và `super()` ⭐

Lớp con tự có mọi thứ của lớp cha, chỉ viết thêm phần riêng hoặc viết lại phần khác. `super()` dùng để gọi method của lớp cha.

#### Khuôn hình học: kế thừa, ghi đè, đa hình ⭐

```python
import math
class Shape:
    def __init__(self, name, color="red"):
        self.name = name
        self.color = color
    def findarea(self):
        pass                                # chưa biết cách tính, trả về None
    def findperimeter(self):
        pass
    def __str__(self):
        return self.name

class Circle(Shape):                        # Circle kế thừa Shape
    def __init__(self, radius, color="red"):
        super().__init__("Circle", color)   # cha gán name, color
        self.radius = radius
    def findarea(self):                     # ghi đè (override)
        return math.pi * self.radius ** 2
    def findperimeter(self):
        return 2 * math.pi * self.radius

class Rectangle(Shape):
    def __init__(self, width, height, color="red"):
        super().__init__("Rectangle", color)
        self.width = width
        self.height = height
    def findarea(self):
        return self.width * self.height
    def findperimeter(self):
        return 2 * (self.width + self.height)

class Square(Rectangle):                    # kế thừa nhiều tầng
    def __init__(self, length, color="red"):
        super().__init__(length, length, color)
        self.name = "Square"                # chạy sau cùng, đè "Rectangle"

for sh in [Circle(1), Rectangle(2, 3), Square(4)]:   # đa hình
    print(sh, round(sh.findarea(), 2), round(sh.findperimeter(), 2))
# → Circle 3.14 6.28
# → Rectangle 6 10
# → Square 16 16
sq = Square(4, "blue")
print(sq.__dict__)      # → {'name': 'Square', 'color': 'blue', 'width': 4, 'height': 4}
print([k.__name__ for k in Square.__mro__])   # → ['Square', 'Rectangle', 'Shape', 'object']
print(isinstance(sq, Shape), isinstance(sq, Circle))        # → True False
print(type(sq) == Rectangle, type(sq) == Square)            # → False True
print(Shape("X").findarea())                  # → None
print(round(6, 2), round(6.0, 2))             # → 6 6.0
```

- **Tìm method:** lớp của object trước, không có thì lên cha, rồi lên ông. `Lớp.__mro__` cho xem thứ tự này. Lớp nào cũng ngầm kế thừa `object`.
- **Đa hình:** cùng lời gọi `sh.findarea()`, mỗi object chạy bản của lớp mình.
- `super()` đi tới cha của **lớp đang chứa dòng code đó**, không phải cha của object. `Square(4)` chạy tới `Rectangle.__init__` thì `super()` ở đó đi tới `Shape`.
- `Square(4)` đi qua `__init__` của cả ba lớp nhưng chỉ có **một object**.
- `isinstance(obj, Lớp)` tính cả lớp con. `type(obj) == Lớp` chỉ đúng với đúng lớp tạo ra object.
- `issubclass(Square, Shape)` hỏi lớp này có phải con của lớp kia không. `hasattr(obj, "name")` hỏi object có thuộc tính hay method đó không.
- Kế thừa là quan hệ "**là một**" (Square là một Shape). Object này **chứa** object khác (trạm có nhiều cảm biến, lưu trong `self.sensors = []`) thì là "**có một**", không dùng kế thừa.
- `round` không thêm số 0 ở cuối: số nguyên vào thì số nguyên ra.

#### `super().__init__`: khi nào cần, khi nào lỗi ⭐

```python
class Animal:
    def __init__(self, name, age=1):
        self.name = name
        self.age = age
    def describe(self):
        return "Tên: " + self.name
class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed
    def describe(self):
        base = super().describe()          # lấy phần của cha rồi bổ sung
        return base + ", giống: " + self.breed
class Cat(Animal):                         # không viết __init__: dùng của cha
    pass
class Old(Animal):
    def __init__(self):
        Animal.__init__(self, "Old")       # cách cũ: phải tự truyền self
class BadDog(Animal):
    def __init__(self, breed):             # quên super().__init__
        self.breed = breed
class Wrong(Animal):
    def __init__(self):
        super().__init__(self, "Wrong", 2) # thừa self
print(Dog("Lu", "cỏ").describe())          # → Tên: Lu, giống: cỏ
print(Cat("Mun").describe(), Old().describe())   # → Tên: Mun Tên: Old
b = BadDog("cỏ")                           # tạo vẫn được, chưa lỗi
try:
    b.describe()                           # đọc self.name mới lỗi
except AttributeError:
    print("AttributeError")                # → AttributeError
try:
    Wrong()
except TypeError:
    print("TypeError")                     # → TypeError
```

- Lớp con **đã viết** `__init__` thì `__init__` của cha **không tự chạy**, phải gọi `super().__init__(...)`.
- Truyền cho `super().__init__` đúng những gì `__init__` của cha cần. Lớp con được tự chọn tham số của mình.
- Gặp `AttributeError ... has no attribute` thì kiểm tra lớp con có quên `super().__init__` không.
- **Dễ sai:** `super().__init__(self, "Wrong")` vẫn vừa số đối số nên **không báo lỗi**, nhưng giá trị lệch chỗ: `name` nhận object, tham số sau nhận `"Wrong"`.
- **Dễ sai:** trong `describe` của con viết `self.describe()` thay cho `super().describe()` thì hàm tự gọi mình mãi.

#### 4 tính chất OOP

- **Đóng gói:** giấu dữ liệu, chỉ cho đọc và sửa qua method.
- **Kế thừa:** lớp con dùng lại lớp cha.
- **Đa hình:** cùng lời gọi, mỗi lớp xử lý riêng.
- **Trừu tượng:** chỉ đưa ra tên method cần gọi, giấu cách làm. Ví dụ `Shape` có `findarea`, lớp con tự lo cách tính.

### 5.3 Nạp chồng toán tử (operator overloading) ⭐

Viết toán tử nào thì Python tự gọi method tương ứng: `a + b` là `a.__add__(b)`. Vế **trái** là `self`, vế **phải** là `other`.

| Toán tử | Method | Toán tử | Method |
|---|---|---|---|
| `+` | `__add__` | `==` | `__eq__` |
| `-` | `__sub__` | `!=` | `__ne__` |
| `*` | `__mul__` | `<` | `__lt__` |
| `/` | `__truediv__` | `>` | `__gt__` |
| `//` | `__floordiv__` | `<=` | `__le__` |
| `%` | `__mod__` | `>=` | `__ge__` |
| `print`, `str()` | `__str__` | `len()` | `__len__` |
| hiển thị trong list/console | `__repr__` | `for` | `__iter__` |

- Phép tính (`+ - * /`) **trả về object mới**, không sửa `self`. So sánh trả về `True`/`False`.
- Tên method phải đúng từng chữ. Tên `other` thì tự đặt được (ví dụ `o`).

#### Phân số ⭐

```python
from math import gcd
class PhanSo:
    def __init__(self, tu=0, mau=1):
        if mau == 0:
            raise ValueError("Mẫu số phải khác 0")
        self.tu = tu
        self.mau = mau
        self.rut_gon()                    # tạo ra là tự tối giản
    def rut_gon(self):
        g = gcd(self.tu, self.mau)        # ước chung lớn nhất, không âm
        self.tu //= g
        self.mau //= g
        if self.mau < 0:                  # đưa dấu âm lên tử
            self.tu, self.mau = -self.tu, -self.mau
    def nghich_dao(self):
        return PhanSo(self.mau, self.tu)
    def __add__(self, other):
        return PhanSo(self.tu * other.mau + other.tu * self.mau, self.mau * other.mau)
    def __sub__(self, other):
        return PhanSo(self.tu * other.mau - other.tu * self.mau, self.mau * other.mau)
    def __mul__(self, other):
        return PhanSo(self.tu * other.tu, self.mau * other.mau)
    def __truediv__(self, other):         # nhân với nghịch đảo
        return PhanSo(self.tu * other.mau, self.mau * other.tu)
    def __eq__(self, other):              # nhân chéo
        return self.tu * other.mau == other.tu * self.mau
    def __lt__(self, other):
        return self.tu * other.mau < other.tu * self.mau
    def __str__(self):
        return f"{self.tu}/{self.mau}"

a, b = PhanSo(1, 2), PhanSo(2, 6)         # b tự rút gọn thành 1/3
print(a + b, a - b, a * b, a / b)         # → 5/6 1/6 1/6 3/2
print(b + b, a.nghich_dao())              # → 2/3 2/1
print(a == PhanSo(2, 4), b < a)           # → True True
print(PhanSo(1, -2), PhanSo(0, 5), PhanSo(), PhanSo(-4, -6))   # → -1/2 0/1 0/1 2/3
print(a != b, a > b, b > a)               # → True True False
for f in [lambda: a <= b, lambda: a + 1, lambda: PhanSo(1, 0)]:
    try:
        f()
    except (TypeError, AttributeError, ValueError) as e:
        print(type(e).__name__)
# → TypeError
# → AttributeError
# → ValueError
```

- Không có `__ne__`: Python lấy `__eq__` rồi đảo lại, nên `!=` vẫn chạy.
- Không có `__gt__`: `a > b` được đổi thành `b < a`, nên vẫn chạy.
- Không có `__le__` (và `__ge__`): `a <= b` lỗi `TypeError`. Python không tự ghép `<` với `==`.
- `a + 1`: `other` là số `1`, không có `.mau`, nên `AttributeError`.
- `b + a` gọi `b.__add__(a)`: đổi vế là đổi `self`.
- **Dễ sai:** rút gọn bằng `/=` ra số thực, in `1.0/3.0`. Dùng `//=`.

#### Số phức ⭐

- Nhân: `(a+bi)(c+di) = (ac - bd) + (ad + bc)i`.
- Chia: nhân liên hợp, mẫu `d = c² + d²` của số chia. Thực `(ac + bd) / mẫu`, ảo `(bc - ad) / mẫu`.
- So sánh `<`, `>` theo **độ lớn** `√(a² + b²)`, vì số phức không có thứ tự tự nhiên.

```python
class MyComplexNumber:
    def __init__(self, real=0, imag=0):
        self.real = real
        self.imag = imag
    def __add__(self, o):
        return MyComplexNumber(self.real + o.real, self.imag + o.imag)
    def __sub__(self, o):
        return MyComplexNumber(self.real - o.real, self.imag - o.imag)
    def __mul__(self, o):
        return MyComplexNumber(self.real * o.real - self.imag * o.imag,
                               self.real * o.imag + self.imag * o.real)
    def __truediv__(self, o):
        d = o.real ** 2 + o.imag ** 2
        return MyComplexNumber((self.real * o.real + self.imag * o.imag) / d,
                               (self.imag * o.real - self.real * o.imag) / d)
    def modulus(self):
        return (self.real ** 2 + self.imag ** 2) ** 0.5
    def __eq__(self, o):
        return self.real == o.real and self.imag == o.imag
    def __lt__(self, o):
        return self.modulus() < o.modulus()
    def __gt__(self, o):
        return self.modulus() > o.modulus()
    def __str__(self):
        sign = "+" if self.imag >= 0 else "-"
        return f"{self.real} {sign} {abs(self.imag)}i"   # abs: tránh in "3 + -4i"

I, J = MyComplexNumber(10, 2), MyComplexNumber(3, -4)
print(I + J, "|", I - J, "|", I * J)      # → 13 - 2i | 7 + 6i | 38 - 34i
print(I / J, J.modulus())                 # → 0.88 + 1.84i 5.0
print(I > J, J < I, I == MyComplexNumber(10, 2))   # → True True True
print(MyComplexNumber(3, 0))              # → 3 + 0i
```

#### Khi chưa viết method: `==`, `+`, `__repr__` ⭐

```python
class Diem:
    def __init__(self, x):
        self.x = x
    def __str__(self):
        return f"D{self.x}"
p, q = Diem(1), Diem(1)
r = p                                     # thêm tên cho cùng object
print(p == q, r == p, r == q)             # → False True False
try:
    p + q
except TypeError:
    print("TypeError")                    # → TypeError
print(p, "object at" in str([p]))         # → D1 True
class Diem2(Diem):
    def __repr__(self):
        return str(self)
print([Diem2(1), Diem2(2)])               # → [D1, D2]
class ChiRepr:
    def __repr__(self):
        return "R"
print(ChiRepr(), [ChiRepr()])             # → R [R]
```

- Chưa có `__eq__`: `==` chỉ đúng khi hai vế là **cùng một object**, giống `is`.
- Chưa có `__add__`: `p + q` lỗi `TypeError` (`unsupported operand type(s) for +`).
- In **list** chứa object thì dùng `__repr__` của từng phần tử, không dùng `__str__`.
- Có `__repr__` mà không có `__str__` thì `print(obj)` dùng luôn `__repr__`.

**Dễ sai:**

- Trong `__add__` sửa `self.tu` rồi `return self`: `a + b` làm hỏng `a`.
- Quên `return` trong `__add__`: `a + b` ra `None`.
- Phép `/` là `__truediv__`, không phải `__div__`. Phép `//` là `__floordiv__`.

### 5.4 Bài quản lý nhân viên (khung mẫu) ⭐

Bài tổng hợp: lớp cha giữ thông tin chung và bộ đếm, lớp con thêm thông tin riêng, rồi lọc nhân viên theo loại.

```python
class Employee:
    employee_count = 0                     # thuộc tính lớp: đếm nhân viên
    def __init__(self, emp_id, full_name, birthday, phone, email, emp_type):
        self.emp_id = emp_id
        self.full_name = full_name
        self.birthday = birthday
        self.phone = phone
        self.email = email
        self.emp_type = emp_type           # 0 Experience, 1 Fresher, 2 Intern
        Employee.employee_count += 1
    def show_info(self):                   # end="": không xuống dòng
        print(f"{self.emp_id} | {self.full_name} | {self.birthday} | {self.phone} | {self.email}", end="")

class Experience(Employee):
    def __init__(self, emp_id, full_name, birthday, phone, email, exp_in_year, pro_skill):
        super().__init__(emp_id, full_name, birthday, phone, email, 0)   # tự truyền loại
        self.exp_in_year = exp_in_year
        self.pro_skill = pro_skill
    def show_info(self):
        super().show_info()                # phần chung
        print(f" | {self.exp_in_year} năm | {self.pro_skill}")   # phần riêng

class Intern(Employee):
    def __init__(self, emp_id, full_name, birthday, phone, email, majors, semester, university):
        super().__init__(emp_id, full_name, birthday, phone, email, 2)
        self.majors = majors
        self.semester = semester
        self.university = university
    def show_info(self):
        super().show_info()
        print(f" | {self.majors} | HK{self.semester} | {self.university}")

staff = [Experience("E1", "Le An", "01/01/1990", "0901", "an@x.com", 5, "Python"),
         Intern("I1", "Tran Binh", "02/02/2004", "0907", "binh@x.com", "CNTT", 5, "SGU")]
for e in staff:                            # đa hình
    e.show_info()
# → E1 | Le An | 01/01/1990 | 0901 | an@x.com | 5 năm | Python
# → I1 | Tran Binh | 02/02/2004 | 0907 | binh@x.com | CNTT | HK5 | SGU
interns = [e for e in staff if isinstance(e, Intern)]        # tìm tất cả intern
print([e.full_name for e in interns])      # → ['Tran Binh']
print([e.full_name for e in staff if e.emp_type == 2])       # → ['Tran Binh']
print(len([e for e in staff if isinstance(e, Employee)]))    # → 2
print(Employee.employee_count)             # → 2
```

- Bộ đếm tăng với mọi lớp con vì dòng `+= 1` nằm trong `__init__` của cha, được gọi qua `super().__init__`.
- Đề cần Fresher thì viết `class Fresher(Employee)` theo cùng mẫu, truyền loại `1`.
- Lọc riêng intern phải ghi đúng lớp con `Intern`. `isinstance(e, Employee)` lấy hết mọi người.

**Dễ sai:**

- `self.employee_count += 1`: bộ đếm chung không tăng.
- Quên `super().__init__(...)`: object thiếu `emp_id`, `full_name`..., bộ đếm cũng không tăng.
- Quên `end=""` ở lớp cha: phần riêng bị xuống dòng.
- Trong `show_info` của con viết `self.show_info()`: hàm tự gọi lại mình mãi, lỗi `RecursionError`. Phải là `super().show_info()`.

#### `@classmethod`, `@staticmethod`, lớp trừu tượng

| Viết | Tham số tự nhận | Dùng để |
|---|---|---|
| method thường | `self` (object) | xử lý dữ liệu của object |
| `@classmethod` | `cls` (lớp đứng trước dấu chấm) | tạo object theo cách khác, ví dụ từ một dòng CSV |
| `@staticmethod` | không có | hàm tiện ích đặt trong lớp |
| `@property` không kèm setter | `self` | thuộc tính **chỉ đọc**, gán vào lỗi `AttributeError` |
| `@abstractmethod` trong lớp kế thừa `ABC` | `self` | bắt lớp con phải viết lại method này |

```python
from abc import ABC, abstractmethod
class Sensor(ABC):                       # lớp trừu tượng
    def __init__(self, sid, v):
        self.sid = sid
        self._v = v
    @property
    def v(self):                         # chỉ đọc vì không có setter
        return self._v
    @classmethod
    def from_csv_line(cls, line):
        sid, v = line.split(",")
        return cls(sid, float(v))        # cls là lớp được gọi
    @staticmethod
    def is_valid(v):
        return v >= 0
    @abstractmethod
    def unit(self):
        pass
class PM25(Sensor):
    def unit(self):                      # viết lại đủ thì mới tạo được object
        return "ug/m3"
class Broken(Sensor):                    # thiếu unit: định nghĩa lớp chưa lỗi
    pass

p = PM25.from_csv_line("A01,12.5")
print(type(p).__name__, p.v, p.unit())   # → PM25 12.5 ug/m3
print(PM25.is_valid(-1), p.is_valid(3))  # → False True
try:
    p.v = 20
except AttributeError:
    print("AttributeError")              # → AttributeError
for lop in [Sensor, Broken]:
    try:
        lop("B", 1)                      # tới lúc tạo object mới lỗi
    except TypeError:
        print("TypeError")
# → TypeError
# → TypeError
```

- `@classmethod` và `@staticmethod` gọi được qua cả tên lớp lẫn object.
- Gọi `from_csv_line` qua lớp con thì ra object của **lớp con**, vì code dùng `cls(...)` chứ không ghi cứng tên lớp.
- **Dễ sai:** quên kế thừa `ABC` thì `@abstractmethod` không có tác dụng.
