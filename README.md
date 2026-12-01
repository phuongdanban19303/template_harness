<!--
===============================================================================
TÀI LIỆU NÀY LÀ GÌ?
File `README.md` ở gốc repository — hướng dẫn sử dụng bộ khung AI-Driven
Project Template này cho mọi dự án phần mềm mới.
TÁC DỤNG:
Giải thích cấu trúc 3 tầng (Governance -> Bộ não tri thức docs -> Code src/tests)
và quy trình 6 bước để tái sử dụng nhanh khi clone template sang dự án mới.
===============================================================================
-->

# 🧭 AI-Driven Project Starter Template

Khung dự án chuẩn 3 tầng để phát triển phần mềm có kiểm soát cùng IDE AI (Cursor, Antigravity, Copilot...):

1. **Tầng Governance (Điều khiển AI):** [`AGENTS.md`](AGENTS.md) & [`.agent/skills/`](.agent/skills/)
2. **Tầng Bộ não tri thức (Obsidian Vault):** [`docs/`](docs/_MOC.md) (`00-Inbox/` $\rightarrow$ `06-Maintenance/` & `99-Templates/`)
3. **Tầng Thực thi mã nguồn:** [`src/`](src/modules/README.md) & [`tests/`](tests/unit/README.md) *(trống sẵn ở trạng thái sạch, chỉ viết code sau khi qua Checkpoint 1 & 2)*

---

## 🚀 Cách dùng lại khung này cho một dự án mới

1. **Cập nhật bối cảnh:** Điền tên dự án & Tech Stack vào [`AGENTS.md`](AGENTS.md) và [`package.json`](package.json); copy `.env.example` thành `.env` (không commit `.env`).
2. **Nạp dữ liệu thô (`docs/00-Inbox/`):** Bỏ biên bản họp, email, yêu cầu khách hàng vào đây.
3. **Bóc Requirements (`docs/01-Requirements/`):** Gom thành `EPIC-###` và `US-###` theo [`T_Epic.md`](docs/99-Templates/T_Epic.md) & [`T_User_Story.md`](docs/99-Templates/T_User_Story.md) (trích câu gốc chống AI bịa, giữ `status: draft`, chốt MoSCoW).
4. **Thiết kế kiến trúc (`docs/02-Design/`):** Brainstorm 3 phương án viết `ADR-###` (chống over-engineering) và dựng `Architecture Blueprint`.
5. **Làm từng lát cắt dọc (`1 US = 1 SPEC`):**
   - Dùng `/spec` viết `SPEC-001` cho đúng `US-001` (`status: draft`) $\rightarrow$ Người duyệt sang `approved` (**Checkpoint 1**).
   - Dùng `/plan` lập `PLAN-001` ($\le 5$ phút/task) $\rightarrow$ Người duyệt (**Checkpoint 2**).
   - Dùng `/test` chạy TDD (`RED → GREEN → REFACTOR`) viết test vào `tests/` và code vào `src/`, chạy `npm test` PASS 100%.
   - Dùng `/review-api-vn` kiểm tra và lưu `TR-001` $\rightarrow$ Người duyệt `git diff` (**Checkpoint 3**) rồi mới merge.

---

## 📁 Cấu trúc thư mục
- `AGENTS.md`: Hiến pháp dự án & 3 Checkpoints bắt buộc.
- `.agent/skills/`: Bộ skill chuẩn hóa (`/spec`, `/plan`, `/test`, `/review-api-vn`).
- `docs/`: Obsidian Vault quản lý tri thức xuyên suốt vòng đời SDLC (`_MOC.md` là điểm bắt đầu).
- `src/`: Mã nguồn chia lớp (`middlewares/`, `modules/`, `db/migrations/`).
- `tests/`: Bộ kiểm thử (`unit/`, `integration/`).
