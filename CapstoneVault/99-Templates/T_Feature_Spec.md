---
id: SPEC-{{title}}
status: draft # draft | reviewed | approved <-- Agent CHỈ CODE khi approved
related_story: "[[US-xxx]]"
created_at: <% tp.file.creation_date("YYYY-MM-DD HH:mm") %>
tags: [spec, technical]
---

# Feature Specification: {{title}}

> **Nguồn gốc:** Liên kết tới story gốc: [[US-xxx]]

### 1. Mục tiêu kỹ thuật (Technical Goal)
[Mô tả ngắn gọn phạm vi và mục tiêu giải pháp kỹ thuật]

### 2. Hợp đồng API / Interface (Contract)
- **Endpoint / Method:** `POST /api/v1/...`
- **Request Payload:**
```json
{}
```
- **Response Payload:**
```json
{}
```

### 3. Ràng buộc & Edge Cases
- [ ] Xử lý lỗi ngoại lệ và dữ liệu không hợp lệ.
- [ ] Xác thực bảo mật và phân quyền.

### 4. Definition of Done (DoD cho AI Agent)
- [ ] Viết đầy đủ Unit Test phủ các kịch bản chính.
- [ ] Code tuân thủ đúng kiến trúc đã thống nhất.
