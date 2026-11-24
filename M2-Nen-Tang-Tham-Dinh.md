# 🛡️ M2 — NỀN TẢNG ĐỂ THẨM ĐỊNH (GIT · CLEAN CODE · ĐỌC HIỂU CODE)

> **Giai đoạn:** GĐ1 (Nền tảng) · **CASAN:** Augmented  
> **Thời lượng:** 9 giờ (3 buổi) · **Tiên quyết:** M0, M1  
> ℹ️ *Module này giải quyết trực tiếp "Nghịch lý thẩm định": Muốn không trở thành "người bấm Accept-All mù quáng", bạn phải có "thước đo" để phán xét output của AI.*

---

## 📌 PHẦN 1: TOÀN BỘ LÝ THUYẾT CHUYÊN SÂU (THEORY)

### 1.1 Tóm tắt (Why this matters)
- **Nghịch lý thẩm định:** AI viết code nhanh hơn con người gấp 10 lần, nhưng AI cũng tự tin bịa lỗi (bug logic, lỗ hổng bảo mật) gấp 10 lần.
- Một Fresher không thể review thứ mình **không đủ giỏi để phán xét**.
- Để làm chủ được AI, bạn bắt buộc phải có 3 vũ khí nền tảng:
  1. **Git:** Công cụ soi từng dòng thay đổi (Git Diff) để biết AI vừa thêm/sửa/xóa cái gì.
  2. **Clean Code:** Thước đo tiêu chuẩn để phân biệt *"Code chỉ chạy được (nhưng bẩn)"* vs *"Code tốt, dễ bảo trì"*.
  3. **Đọc hiểu code (Code Reading):** Kỹ năng phân tích luồng dữ liệu độc lập để bắt lỗi AI nói dối hoặc tự bịa code.

---

### 1.2 Git — Nền tảng để theo dõi & Thẩm định AI
Git trong kỷ nguyên AI không chỉ là nơi lưu code, mà là **Công cụ kiểm soát an toàn (Guardrail)**:
- **Chu trình làm việc chuẩn:**
  `Working Directory` $\rightarrow$ `Staging Area` (`git add`) $\rightarrow$ `Commit` (`git commit`) $\rightarrow$ `Branch` $\rightarrow$ `Pull Request (PR)`.
- **Nguyên tắc "Atomic Commit" (Commit có nghĩa):**
  - Tuyệt đối không gộp 10 thay đổi của AI vào một commit khổng lồ kiểu `git commit -m "update"`.
  - Mỗi commit chỉ đại diện cho **1 thay đổi logic duy nhất** (Ví dụ: `feat(auth): validate google oauth token`).
- **Kỹ năng đọc Diff (`git diff`):**
  - Màu đỏ (`-`): Phần code bị xóa.
  - Màu xanh (`+`): Phần code AI vừa thêm vào.
  - *Quy tắc:* Luôn tự hỏi: *"AI có xóa nhầm code cũ của mình không? Đoạn code mới này có phục vụ đúng Spec không?"*

---

### 1.3 Clean Code — "Code tốt trông như thế nào?"
AI thường thích viết code "chạy được ngay" theo kiểu chắp vá, nhồi nhét. Bạn cần bắt lỗi các **Code Smell (Mùi code hôi)** điển hình sau:

| Code Smell (Dấu hiệu code bẩn) | Triệu chứng khi AI sinh ra | Cách Refactor chuẩn |
| :--- | :--- | :--- |
| **Magic Numbers / Strings** | Code đầy các số vô nghĩa: `if (user.role === 3)`, `timeout(86400)` | Đặt hằng số (`const ROLE_ADMIN = 3`, `ONE_DAY_MS = 86400`) |
| **Hàm khổng lồ (Long Method)** | Một hàm dài 150-200 dòng, vừa nhận request, vừa query DB, vừa gửi email | Tách nhỏ: Áp dụng Single Responsibility (Mỗi hàm làm 1 việc duy nhất) |
| **Deep Nesting (Kim tự tháp if/else)** | Lồng 4-5 tầng `if { if { if { ... } } }` cực kỳ đau mắt | Dùng **Guard Clauses (Return sớm)** để làm phẳng code |
| **Nuốt ngoại lệ (Catch & Swallow)** | `catch (e) { /* để trống hoặc chỉ console.log */ }` | Xử lý lỗi tường minh hoặc ném ra exception chuẩn |
| **Tên biến mơ hồ** | Biến đặt kiểu `data`, `res`, `temp`, `flag`, `arr` | Đặt tên theo ý niệm nghiệp vụ: `validOrderList`, `activeUser` |

---

### 1.4 Phương pháp đọc hiểu code lạ (Code Reading Strategy)
Đừng đọc từ trên xuống dưới theo thứ tự dòng kẻ. Hãy đọc theo **3 bước chiến thuật**:
1. **Tìm Entry Point:** Điểm bắt đầu nhận dữ liệu (Hàm `main`, Route Handler, Controller).
2. **Lần theo luồng dữ liệu (Data Flow):** Dữ liệu đi vào biến nào? Được validate ra sao? Gọi hàm xử lý nào? Trả về cái gì?
3. **Bẫy AI:** Khi bảo AI *"Hãy giải thích đoạn code này"*, AI thường tóm tắt theo kiểu nịnh người dùng (sycophancy). **Bạn phải tự mình kiểm chứng** xem code có thật sự chạy đúng như AI giải thích hay không!

---

### 1.5 ⭐ Checklist 5 Điểm Thẩm Định Code AI Sinh (The 5-Point AI Review Checklist)

Mỗi khi AI đưa ra một đoạn code, bạn phải soi qua 5 cửa ải này:

```text
┌────────────────────────────────────────────────────────┐
│      CHECKLIST THẨM ĐỊNH OUTPUT CỦA AI                 │
├────────────────────────────────────────────────────────┤
│ [ ] 1. Đúng Spec không? (Soi với file SPEC-xxx)        │
│        -> Không chỉ xem nó chạy được, mà phải đúng đề. │
│ [ ] 2. Có bug logic & bỏ quên trường hợp biên không?   │
│        -> Dữ liệu rỗng (null/empty), số âm, chia cho 0?│
│ [ ] 3. Có Code Smell không?                            │
│        -> Tên biến tắt, magic number, hàm quá dài?     │
│ [ ] 4. Có rủi ro bảo mật không?                        │
│        -> Lộ API key, SQL Injection, thiếu validate?   │
│ [ ] 5. AI có "bịa thêm" thứ ngoài yêu cầu không?       │
│        -> Cài thêm thư viện lạ, code thừa tính năng?   │
└────────────────────────────────────────────────────────┘
```

---

## 🛠️ PHẦN 2: BÀI TẬP THỰC HÀNH TỪNG BƯỚC (HANDS-ON LABS)

---

### LAB 2.1: QUY TRÌNH GIT & KỸ NĂNG ĐỌC DIFF (⏱️ 2.5 Giờ)

#### 🎯 Mục tiêu
Thực hành phân nhánh Git, tạo các commit chuẩn atomic, mở Pull Request (PR) và tự đọc diff để thẩm định code.

#### 📋 Các bước thực hiện
1. **Tạo nhánh mới:**
   ```bash
   git checkout -b feature/lab21-git-workflow
   ```
2. **Tạo 3 commit có nghĩa tách bạch:**
   - *Commit 1:* Tạo file `src/calculator.js` với hàm tính tổng:
     ```bash
     git add src/calculator.js
     git commit -m "feat(calc): add basic add function"
     ```
   - *Commit 2:* Thêm kiểm tra validation (chặn số âm hoặc không phải số):
     ```bash
     git add src/calculator.js
     git commit -m "feat(calc): add validation for numeric inputs"
     ```
   - *Commit 3:* Viết unit test cho hàm:
     ```bash
     git add tests/calculator.test.js
     git commit -m "test(calc): add unit tests for add function"
     ```
3. **Thẩm định bằng Git Diff:**
   - Chạy lệnh xem lại toàn bộ thay đổi so với nhánh chính:
     ```bash
     git diff main
     ```
   - Tự đóng vai Reviewer: Nhìn từng dấu `+` và `-`. Đặt câu hỏi: *"Các commit này có bị thừa file rác không? Message có phản ánh đúng nội dung không?"*

---

### LAB 2.2: SĂN CODE SMELL & BẮT AI REFACTOR (⏱️ 2.5 Giờ)

#### 🎯 Mục tiêu
Nhận diện ít nhất 4 code smell từ một file "code bẩn" và hướng dẫn AI refactor có kiểm soát.

#### 📋 Kịch bản thực hành
Cho một đoạn mã xử lý đơn hàng "siêu bẩn" do AI mới học việc viết ra:

```javascript
// File bẩn: order_dirty.js
function process(u, o) {
    if (u != null) {
        if (u.a > 18) {
            if (o.t > 1000000) {
                // Giảm 10% cho khách lớn tuổi mua nhiều
                let d = o.t * 0.1;
                let f = o.t - d;
                console.log("Discount: " + d);
                sendEmail(u.e, "Ban duoc giam: " + d);
                return f;
            } else {
                return o.t;
            }
        } else {
            return o.t;
        }
    } else {
        return 0;
    }
}
```

#### 📋 Các bước xử lý:
1. **Lập bảng "Code Smell $\rightarrow$ Cách sửa":**
   - *Tên biến mơ hồ:* `u`, `o`, `a`, `t`, `d`, `f`, `e` $\rightarrow$ Đổi thành `user`, `order`, `age`, `totalAmount`, `discount`, `finalPrice`, `email`.
   - *Deep Nesting:* 4 tầng `if` lồng nhau $\rightarrow$ Dùng Guard Clause `if (!user) return 0;`.
   - *Magic Numbers:* Số `18`, `1000000`, `0.1` $\rightarrow$ Đặt hằng số `MIN_ADULT_AGE`, `TIER1_DISCOUNT_THRESHOLD`, `DISCOUNT_RATE`.
   - *Side-effect ẩn:* Hàm tính tiền nhưng lại tự tiện gọi `sendEmail()` bên trong.
2. **Yêu cầu AI Refactor có kiểm soát:**
   - Đưa prompt cho AI: *"Hãy refactor hàm `process` theo các nguyên tắc: dùng Guard Clause, đặt tên rõ nghĩa, bóc tách hàm gửi email ra riêng. Giữ nguyên hành vi tính toán cũ."*
3. **Thẩm định:** So sánh output mới của AI với code cũ xem kết quả tính toán có bị sai lệch không.

---

### LAB 2.3: REVIEW OUTPUT CỦA AI VỚI CHECKLIST 5 ĐIỂM (⏱️ 2.5 Giờ)

#### 🎯 Mục tiêu
Phát hiện ít nhất 3 vấn đề (Bug logic / Lỗ hổng bảo mật / Code smell) từ code do AI tự sinh.

#### 📋 Đề bài thử nghiệm:
Giả sử bạn bảo AI: *"Viết cho tao hàm chuyển tiền giữa 2 tài khoản bằng Node.js"*.  
AI trả về đoạn code sau:

```javascript
async function transferMoney(fromUserId, toUserId, amount) {
    const fromUser = await db.query(`SELECT * FROM users WHERE id = '${fromUserId}'`);
    const toUser = await db.query(`SELECT * FROM users WHERE id = '${toUserId}'`);

    if (fromUser.balance >= amount) {
        fromUser.balance -= amount;
        toUser.balance += amount;

        await db.query(`UPDATE users SET balance = ${fromUser.balance} WHERE id = '${fromUserId}'`);
        await db.query(`UPDATE users SET balance = ${toUser.balance} WHERE id = '${toUserId}'`);
        return { success: true };
    }
    return { success: false, message: "Khong du tien" };
}
```

#### 📋 Nhiệm vụ thẩm định của bạn (Soi 5 điểm):
1. **Vấn đề 1 - Lỗ hổng bảo mật cực nặng (SQL Injection):**
   - Code nối chuỗi trực tiếp: `'${fromUserId}'` $\rightarrow$ Hacker có thể truyền mã độc SQL vào để đánh cắp database. Bắt buộc phải dùng Parameterized Query (`$1`, `$2`).
2. **Vấn đề 2 - Bug nghiệp vụ & Logic biên (Validation):**
   - Chưa kiểm tra `amount <= 0`. Nếu người dùng chuyển `-500.000 VNĐ` thì tài khoản người gửi sẽ... tăng thêm tiền!
3. **Vấn đề 3 - Lỗi thiếu Transaction (Nguy cơ mất tiền):**
   - Nếu trừ tiền `fromUser` thành công nhưng server bị sập trước khi kịp cộng tiền cho `toUser` $\rightarrow$ Mất trắng tiền của khách. Bắt buộc phải bọc trong `BEGIN TRANSACTION ... COMMIT`.

#### 📤 Sản phẩm nộp:
Lưu biên bản đánh giá vào file `CapstoneVault/04-Development/Review-Notes-M2.md` để làm minh chứng năng lực thẩm định.

---

## 🏁 BẢNG TỔNG KẾT MODULE M2
- [x] Nắm vững quy trình Git: Branch, Atomic Commit, và đọc Git Diff.
- [x] Biết cách ngửi ra các Code Smell phổ biến để bắt AI sửa.
- [x] Sở hữu **Checklist 5 điểm** để luôn kiểm soát được mọi dòng code AI tạo ra.
