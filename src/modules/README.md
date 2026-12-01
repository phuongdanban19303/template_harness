<!--
===============================================================================
TÀI LIỆU NÀY LÀ GÌ?
Hướng dẫn vai trò thư mục `src/modules/`.
TÁC DỤNG:
Tổ chức code theo kiến trúc Modular Monolith (mỗi domain một thư mục con:
`routes -> controllers -> services (pure logic) -> repositories`).
Giúp AI đọc đúng phạm vi module đang sửa và dễ tách service khi mở rộng.
===============================================================================
-->

# src/modules/

Khi triển khai dự án mới, tạo thư mục theo từng domain nghiệp vụ tại đây (ví dụ `src/modules/<domain>/`) sau khi qua Checkpoint 1 & 2.
