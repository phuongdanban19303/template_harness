# 🧠 M1 — BỘ NHỚ DỰ ÁN: OBSIDIAN (+ GIỚI THIỆU SUPERMEMORY)

> **Giai đoạn:** GĐ1 (Nền tảng) · **CASAN:** Curious → Augmented  
> **Thời lượng:** 6 giờ (2 buổi) · **Tiên quyết:** M0  
> ℹ️ *M1 tập trung thực hành dựng Obsidian Vault làm bộ não dự án và giới thiệu khái niệm supermemory (phần cài đặt agent với supermemory nằm ở M3).*

---

## 📌 PHẦN 1: TOÀN BỘ LÝ THUYẾT CHUYÊN SÂU (THEORY)

### 1.1 Tóm tắt (Why this matters)
Chất lượng output của AI phụ thuộc trực tiếp vào **chất lượng ngữ cảnh (Context)** ta cung cấp.
- **Vấn đề cốt lõi:** LLM là mô hình vô trạng thái (*stateless*). Mỗi lần mở một phiên làm việc mới, AI hoàn toàn "mất trí nhớ" về dự án.
- **Hiện tượng Ảo giác (Hallucination):** Khi thiếu ngữ cảnh, AI sẽ tự bịa ra công nghệ, thư viện, hoặc viết code sai lệch hoàn toàn với quy ước dự án.
- **Giải pháp - Context Engineering:** Thay vì mỗi lần chat phải gõ lại prompt dài dòng, ta xây dựng **Bộ não dự án (Vault tri thức)** có cấu trúc bằng Markdown và trỏ AI vào đó để đọc/ghi:
  - *Vault tốt, có cấu trúc, liên kết rõ ràng* $\rightarrow$ AI hiểu đúng và làm chuẩn.
  - *Vault lộn xộn, ghi chú tùy tiện* $\rightarrow$ AI đoán mò và gây lỗi.

---

### 1.2 Obsidian Căn Bản Dưới Góc Nhìn Kỹ Sư Phần Mềm
Obsidian là công cụ ghi chú tệp Markdown cục bộ (Local Markdown Files), hoạt động như một cơ sở tri thức:
1. **Note (Tập tin `.md`):** Một note = **Một đơn vị tri thức nguyên tử** (Atomic note). Tuyệt đối không gom tất cả mọi thứ vào một file duy nhất làm loãng ngữ cảnh của AI.
2. **`[[wikilink]]` (Liên kết hai chiều):** Kết nối giữa các note (Ví dụ: `[[US-001]]` liên kết đến `[[SPEC-001]]`), tạo nên **Knowledge Graph (Đồ thị tri thức)** giúp cả người và AI truy vết nguồn gốc (Traceability).
3. **Frontmatter (YAML Metadata):** Nằm ở đầu tệp giữa cặp `---`, lưu metadata chuẩn hóa cho máy đọc (`id`, `status`, `priority`, `created_at`).
4. **MOC (Map of Content - Bản đồ nội dung):** Note mục lục đóng vai trò điều hướng toàn bộ hệ thống tri thức (thường đặt tên là `_MOC.md`).
5. **Templater Plugin:** Tự động sinh ghi chú từ các khuôn mẫu có sẵn, đảm bảo tính nhất quán trên toàn bộ dự án.

---

### 1.3 Cấu Trúc Vault Chuẩn 8 Thư Mục Cho SDLC

```text
📁 CapstoneVault/
├── 📁 00-Inbox/          # Ghi chép thô, ý tưởng chưa duyệt, biên bản họp
├── 📁 01-Requirements/   # User Stories (US-###), PRD, yêu cầu nghiệp vụ
├── 📁 02-Design/         # Kiến trúc hệ thống, ADR (Quyết định thiết kế), ERD
├── 📁 03-Specs/          # Đặc tả kỹ thuật chi tiết (SPEC-###), API Spec
├── 📁 04-Development/    # Tài liệu kỹ thuật, hướng dẫn cài đặt, task list
├── 📁 05-Testing/        # Test cases, Test run report (TR-###), bug tracking
├── 📁 06-Maintenance/    # Release notes, tài liệu bảo trì, post-mortem
├── 📁 99-Templates/      # Chứa các file template Markdown mẫu cho dự án
└── 📄 _MOC.md            # Bản đồ tri thức trung tâm điều hướng dự án
```

---

### 1.4 Quy Ước Sống Còn Dành Cho AI (Critical Rules)

> [!IMPORTANT]
> **Quy tắc chặn: "Agent chỉ code khi spec APPROVED"**
> - Trạng thái tài liệu trong Frontmatter: `status: draft | reviewed | approved`.
> - **Nếu Spec đang ở `draft` hoặc `reviewed`:** Con người chưa phê duyệt $\rightarrow$ AI Agent **tuyệt đối không được phép sinh code**.
> - **Quy ước mã định danh:**
>   - `US-###`: User Story (Yêu cầu người dùng)
>   - `ADR-###`: Architectural Decision Record (Quyết định kiến trúc)
>   - `SPEC-###`: Feature Specification (Đặc tả tính năng)
>   - `TR-###`: Test Report (Biên bản kiểm thử)
> - **Nguyên tắc truy vết ngược (Backlink):** Mọi dòng code sinh ra phải ứng với một `SPEC-###`, và mỗi `SPEC-###` phải liên kết ngược về `US-###` ban đầu.

---

### 1.5 Mô Hình Bộ Nhớ Kép: Obsidian vs. supermemory

| Tiêu chí | 🧠 Obsidian (Nguồn Chân Lý - Source of Truth) | ⚡ supermemory (Working Memory / Dynamic) |
| :--- | :--- | :--- |
| **Bản chất** | Tri thức **tường minh** (Explicit Knowledge) | Ký ức **động / ngữ nghĩa** (Semantic & Episodic) |
| **Ai tạo & sửa?** | **Con người** viết, duyệt, kiểm soát cấu trúc | **AI Agent** tự động ghi nhận trong quá trình làm việc |
| **Mức độ kiểm soát**| **Rất cao** (Review trực quan, lưu Git version) | **Thấp hơn** (Do vector store / agent quản lý ngầm) |
| **Mục đích dùng** | Lưu User Stories, Spec, ADR, tài liệu chuẩn | Nhớ bối cảnh làm việc xuyên các phiên (lỗi vừa gặp, thói quen dev) |
| **Vị trí học** | **M1** (Dựng ngay hạ tầng này) | **M3** (Cài đặt kỹ thuật & kết nối agent) |

---

## 🛠️ PHẦN 2: BÀI TẬP THỰC HÀNH CHI TIẾT (LAB GUIDE)

---

### LAB 1.1: KHỞI TẠO VAULT VÀ 5 TEMPLATES CHUẨN (⏱️ 60 Phút)

#### 🎯 Mục tiêu
Dựng một Vault Obsidian hoàn chỉnh với 8 thư mục tiêu chuẩn và bộ 5 Templates chuẩn hóa.

#### 📋 Các bước thực hiện
1. Mở Obsidian $\rightarrow$ Chọn **Open folder as vault** $\rightarrow$ Trỏ tới thư mục `CapstoneVault` (hoặc tạo mới tại `c:\Users\Asus\Documents\Learn_AI\CapstoneVault`).
2. Tạo 8 thư mục chuẩn:
   - `00-Inbox`
   - `01-Requirements`
   - `02-Design`
   - `03-Specs`
   - `04-Development`
   - `05-Testing`
   - `06-Maintenance`
   - `99-Templates`
3. Tạo 5 tệp Markdown mẫu trong thư mục `99-Templates/`:

##### 📄 File 1: `99-Templates/T_User_Story.md`
```markdown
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
```

##### 📄 File 2: `99-Templates/T_Feature_Spec.md`
```markdown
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
-[ ] Xử lý lỗi ngoại lệ và dữ liệu không hợp lệ.
- [ ] Xác thực bảo mật và phân quyền.

### 4. Definition of Done (DoD cho AI Agent)
- [ ] Viết đầy đủ Unit Test phủ các kịch bản chính.
- [ ] Code tuân thủ đúng kiến trúc đã thống nhất.
```

##### 📄 File 3: `99-Templates/T_ADR.md`
```markdown
---
id: ADR-{{title}}
status: draft # draft | approved | deprecated | superseded
decided_date: <% tp.file.creation_date("YYYY-MM-DD") %>
tags: [architecture, adr]
---

# ADR: {{title}}

### 1. Bối cảnh & Vấn đề (Context)
[Vấn đề kỹ thuật hoặc bài toán lựa chọn kiến trúc cần giải quyết]

### 2. Các phương án cân nhắc (Options)
1. **Phương án A:** [Ưu điểm / Nhược điểm]
2. **Phương án B:** [Ưu điểm / Nhược điểm]

### 3. Quyết định (Decision)
**Phương án được chọn:** [Tên phương án]  
**Lý do:** [Giải thích ngắn gọn lý do chọn]

### 4. Hệ quả & Đánh đổi (Consequences & Trade-offs)
- **Tích cực:** ...
- **Đánh đổi / Hạn chế:** ...
```

##### 📄 File 4: `99-Templates/T_Test_Report.md`
```markdown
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
```

##### 📄 File 5: `99-Templates/T_Meeting_Note.md`
```markdown
---
title: Họp dự án
date: <% tp.file.creation_date("YYYY-MM-DD") %>
attendees: []
tags: [inbox, meeting]
---

# Biên bản họp: {{title}}

### 1. Mục tiêu cuộc họp
- ...

### 2. Nội dung thống nhất
- ...

### 3. Action Items (Hành động kế tiếp)
- [ ] @ai: Phân tích yêu cầu và chuyển đổi thành [[US-xxx]]
- [ ] @dev: Thẩm định kỹ thuật [[SPEC-xxx]]
```

✅ **Checkpoint:** Mở Vault trên Obsidian thấy đủ 8 thư mục và 5 templates mẫu.

---

### LAB 1.2: THIẾT LẬP `_MOC.md` VÀ LIÊN KẾT ĐỒ THỊ TRI THỨC (⏱️ 90 Phút)

#### 🎯 Mục tiêu
Biến Vault thành một mạng lưới tri thức có liên kết hai chiều (`[[ ]]`) và kiểm tra trên Graph View.

#### 📋 Các bước thực hiện
1. Tạo file `_MOC.md` tại thư mục gốc của Vault với nội dung:
```markdown
---
id: MOC-001
project: Capstone Project
description: Map of Content - Điều hướng tri thức dự án
last_updated: 2026-11-23
---

# 🗺️ BẢN ĐỒ TRI THỨC DỰ ÁN (PROJECT MOC)

Chào mừng AI Agent và Developer đến với bộ não dự án. Mọi truy vấn bắt đầu từ đây:

## 📌 Phân Hệ 1: Yêu cầu & Nghiệp vụ (Requirements)
- [[US-001-Dang-nhap-Google]] — Đăng nhập hệ thống qua Google OAuth2.

## 📐 Phân Hệ 2: Kiến trúc & Quyết định (Design & ADR)
- [[ADR-001-Chon-Database-PostgreSQL]] — Lựa chọn cơ sở dữ liệu quan hệ cho dự án.

## ⚙️ Phân Hệ 3: Kỹ thuật & Đặc tả (Technical Specs)
- [[SPEC-001-Auth-Service]] — Đặc tả API và Flow xác thực Google OAuth.

## 🧪 Phân Hệ 4: Kiểm thử & Đảm bảo chất lượng (QA)
- [[TR-001-Test-Auth-Service]] — Biên bản nghiệm thu kiểm thử xác thực.
```

2. Tạo 3 file thực tế mẫu để thiết lập liên kết chéo:
   - File `01-Requirements/US-001-Dang-nhap-Google.md`:
     ```markdown
     ---
     id: US-001
     status: approved
     priority: high
     ---
     # US-001: Đăng nhập Google
     Là sinh viên, tôi muốn đăng nhập bằng tài khoản Google trường để tiết kiệm thời gian.
     
     Liên kết kỹ thuật:
     - Đặc tả API: [[SPEC-001-Auth-Service]]
     - Quyết định kiến trúc: [[ADR-001-Chon-Database-PostgreSQL]]
     ```
   - File `02-Design/ADR-001-Chon-Database-PostgreSQL.md`:
     ```markdown
     ---
     id: ADR-001
     status: approved
     ---
     # ADR-001: Chọn Database PostgreSQL
     Quyết định chọn PostgreSQL cho nghiệp vụ lưu tài khoản của [[US-001-Dang-nhap-Google]].
     ```
   - File `03-Specs/SPEC-001-Auth-Service.md`:
     ```markdown
     ---
     id: SPEC-001
     status: draft
     related_story: "[[US-001-Dang-nhap-Google]]"
     ---
     # SPEC-001: Luồng xác thực Google Auth
     Đặc tả chi tiết API callback xử lý mã token từ Google.
     ```

3. Mở **Graph View** (phím tắt `Ctrl + G`):
   - Quan sát nốt `_MOC` ở trung tâm và các nhánh kết nối chéo giữa `US-001`, `SPEC-001`, `ADR-001`.

---

### LAB 1.3: CÀI ĐẶT TEMPLATER VÀ THẨM ĐỊNH TỰ ĐỘNG (⏱️ 90 Phút)

#### 🎯 Mục tiêu
Cài đặt plugin Templater để tự động tạo ghi chú và rèn luyện tư duy phản biện thẩm định.

#### 📋 Các bước thực hiện
1. **Cài plugin Templater:**
   - Trong Obsidian: `Settings` $\rightarrow$ `Community plugins` $\rightarrow$ Tắt `Restricted mode`.
   - Chọn `Browse` $\rightarrow$ Tìm `Templater` $\rightarrow$ `Install` và `Enable`.
   - Vào cài đặt của Templater: Tại mục **Template folder location**, chọn trỏ đến `99-Templates`.
2. **Tạo Note bằng Template:**
   - Tạo file mới trong `01-Requirements/`.
   - Nhấn `Alt + E` $\rightarrow$ Chọn `T_User_Story` để tự động điền toàn bộ khung mẫu.
3. **Bài tập phản biện thẩm định (Thảo luận sâu):**
   - *Câu hỏi 1:* Nếu `SPEC-001` đang ở `status: approved` mà `US-001` vẫn là `draft`, nguy cơ gì xảy ra?  
     **Trả lời:** AI Agent sẽ viết code theo giải pháp kỹ thuật chưa được xác nhận nhu cầu người dùng, dẫn đến phát triển sai hướng hoặc thừa tính năng.
   - *Câu hỏi 2:* Vì sao phải có MOC và `[[wikilink]]` thay vì lưu trong các thư mục thông thường?  
     **Trả lời:** Cây thư mục chỉ phân loại 1 chiều. `[[wikilink]]` tạo mạng lưới tri thức đa chiều giúp AI truy vết phụ thuộc (Dependencies) khi mở rộng hoặc refactor code.

---

## 🏁 BẢNG TỔNG KẾT MODULE M1
- [x] Nắm vững nguyên lý Context Engineering cho AI.
- [x] Phân biệt rõ ràng vai trò của Obsidian và supermemory.
- [x] Sở hữu Vault chuẩn 8 thư mục và 5 Templates chuyên nghiệp.
- [x] Nắm chắc quy tắc an toàn: **Agent chỉ sinh code khi spec `approved`**.
