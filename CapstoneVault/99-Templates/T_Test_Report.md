---
id: TR-{{title}}
status: completed # in-progress | completed | failed
tested_date: <% tp.file.creation_date("YYYY-MM-DD") %>
related_spec: "[[SPEC-xxx]]"
tags: [qa, test-report]
---

# Test Report: {{title}}

### 1. Phạm vi kiểm thử (Scope)
Kiểm thử cho đặc tả kỹ thuật: [[SPEC-xxx]]

### 2. Kết quả kiểm thử
| Test Case ID | Kịch bản kiểm thử | Kỳ vọng | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-01 | Đăng nhập tài khoản hợp lệ | Mã 200, trả JWT | Mã 200 | ✅ Pass |
| TC-02 | Nhập sai mật khẩu | Mã 401, thông báo lỗi | Mã 401 | ✅ Pass |

### 3. Ghi chú lỗi (Bugs / Issues)
- Không có lỗi nghiêm trọng.
