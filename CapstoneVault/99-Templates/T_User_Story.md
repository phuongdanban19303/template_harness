---
id: US-{{title}}
status: draft # draft | reviewed | approved
priority: medium # low | medium | high | critical
created_at: <% tp.file.creation_date("YYYY-MM-DD HH:mm") %>
tags: [requirement, user-story]
---

# User Story: {{title}}

### 1. Tuyên ngôn (User Statement)
- **Là một:** [Vai trò người dùng / Actor]
- **Tôi muốn:** [Hành động mong muốn thực hiện]
- **Để tôi có thể:** [Giá trị hoặc lợi ích nhận được]

### 2. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1:** [Tình huống nghiệp vụ chính]
  - **Given** [Tiền điều kiện]
  - **When** [Hành động kích hoạt]
  - **Then** [Kết quả mong đợi]

### 3. Liên kết liên quan (Traceability)
- Feature Spec: [[SPEC-xxx]]
- Design/ADR: [[ADR-xxx]]
