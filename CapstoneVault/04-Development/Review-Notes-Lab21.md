# 📝 BẢNG THẨM ĐỊNH LAB 2.1 (GIT REVIEW NOTES)

- **Người thực hiện:** Sinh viên
- **Nhánh (Branch):** `feature/lab21-git-workflow`
- **So sánh với nhánh gốc:** `main`

---

## 1. Lịch sử các Commit (Git Log)
| Thứ tự | Hash ID | Commit Message (Quy chuẩn Atomic) | Nội dung thay đổi |
| :---: | :---: | :--- | :--- |
| 1 | `562b7ac` | `feat(calc): add basic add function` | Tạo hàm `add(a, b)` cơ bản |
| 2 | `6f7ea4f` | `feat(calc): add input validation for numeric types` | Bổ sung bắt lỗi khi `a`, `b` không phải số hoặc NaN |
| 3 | `2619f2d` | `test(calc): add unit tests for add function` | Viết bộ kiểm thử tự động, chạy pass 100% |

---

## 2. Thẩm định Git Diff (Đóng vai Reviewer)
Khi gõ lệnh `git diff main`, ta thấy sự xuất hiện của 2 file mới:
- `src/calculator.js` (+14 dòng)
- `tests/calculator.test.js` (+12 dòng)

### 💬 2 Nhận xét Review trực tiếp:
1. **Điểm tốt (Pass):** 
   - Thay đổi được chia nhỏ thành 3 commit logic rõ ràng (Không gộp code tính năng chung với code test).
   - Hàm có bắt ngoại lệ `TypeError` khi truyền sai kiểu dữ liệu, chặn được bug runtime.
2. **Góp ý cải tiến (Suggestion):**
   - Cần bổ sung thêm trường hợp tràn số (`Number.MAX_SAFE_INTEGER`) nếu sau này xử lý tính toán số lớn.

---

## 3. Trả lời câu hỏi thẩm định của Lab:
> **Câu hỏi:** *Vì sao một commit khổng lồ (gộp mọi thứ) lại khiến việc thẩm định code (kể cả của AI) trở nên cực kỳ nguy hiểm?*  
> **Trả lời:** Khi commit quá lớn (500 - 1000 dòng diff), reviewer sẽ bị "mù thông tin" (cognitive overload) và có xu hướng lướt qua rồi bấm Accept-All. Việc tách nhỏ từng commit giúp người thẩm định soi được chính xác: *AI đã sửa logic ở đâu, có xóa nhầm code cũ không, và lỗi phát sinh từ bước nào.*
