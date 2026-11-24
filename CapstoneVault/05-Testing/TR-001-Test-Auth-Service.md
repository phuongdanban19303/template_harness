---
id: TR-001
status: completed
tested_date: 2026-11-23
related_spec: "[[SPEC-001-Auth-Service]]"
tags: [qa, test-report]
---

# Test Report: Nghiệm thu xác thực Google Auth

### 1. Phạm vi kiểm thử
Kiểm thử cho đặc tả: [[SPEC-001-Auth-Service]]

### 2. Kết quả kiểm thử
| Test Case ID | Kịch bản kiểm thử | Kỳ vọng | Thực tế | Trạng thái |
|---|---|---|---|---|
| TC-01 | Đăng nhập tài khoản Google trường | Mã 200, cấp JWT token | Mã 200 | ✅ Pass |
| TC-02 | Tài khoản ngoài trường | Mã 403, từ chối | Mã 403 | ✅ Pass |
