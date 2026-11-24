# 📝 BÁO CÁO LAB 2.2: SĂN CODE SMELL & BẮT AI REFACTOR

- **Mục tiêu:** Nhận diện các "mùi code hôi" từ code do AI viết ẩu và tái cấu trúc (Refactor) để code sạch mà không làm đổi hành vi.

---

## 1. Bảng Đối Chiếu: "Code Smell -> Cách Sửa"

| STT | Code Smell Phát Hiện Được | Vị trí trong code cũ (`order_dirty.js`) | Cách đã Refactor chuẩn (`order_clean.js`) |
| :---: | :--- | :--- | :--- |
| 1 | **Tên biến mơ hồ (Single-letter variables)** | `u`, `o`, `a`, `t`, `d`, `f`, `e` | Đổi tên tường minh: `user`, `order`, `age`, `totalAmount`, `discount`, `finalPrice`, `email` |
| 2 | **Kim tự tháp If/Else (Deep Nesting)** | 4 tầng `if` lồng sâu (`if (u != null) { if (u.a > 18) { if (o.t > 1000000) ... } } }`) | Dùng **Guard Clauses (Return sớm)** để làm phẳng code |
| 3 | **Số ma thuật (Magic Numbers)** | Các con số vô danh: `18`, `1000000`, `0.1` | Khai báo hằng số rõ nghĩa: `MIN_ADULT_AGE`, `HIGH_VALUE_ORDER_THRESHOLD`, `DISCOUNT_RATE` |
| 4 | **Tác dụng phụ ẩn (Hidden Side-Effect)** | Hàm `process` tính tiền nhưng lại tự tiện gọi `sendEmail()` bên trong | Tách hàm `calculateDiscount` thành hàm nguyên chất (Pure Function), tách riêng logic thông báo |

---

## 2. Câu Hỏi Thẩm Định Của Bài Lab
> **Câu hỏi:** *Trong các gợi ý refactor của AI, có khi nào AI gợi ý làm sai hành vi ban đầu không? Dựa vào đâu để kiểm chứng?*  
> **Trả lời:** Có! Rất nhiều lần AI tự ý thay đổi dấu `>` thành `>=` (ví dụ `age > 18` thành `age >= 18`), làm khách 18 tuổi tự nhiên được giảm giá (sai nghiệp vụ gốc).  
> **Vũ khí kiểm chứng:** Luôn viết **bộ Unit Test so sánh song song** (`tests/order_refactor.test.js`). Chạy cả 2 hàm với cùng đầu vào, nếu output giống nhau 100% thì mới được chấp nhận refactor.
