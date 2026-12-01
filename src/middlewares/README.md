<!--
===============================================================================
TÀI LIỆU NÀY LÀ GÌ?
Hướng dẫn vai trò thư mục `src/middlewares/`.
TÁC DỤNG:
Chứa các middleware dùng chung ở tầng biên: xác thực/RBAC, validate request,
chuẩn hóa JSON lỗi (không lộ `error.stack`), rate-limit và che PII khi ghi log.
===============================================================================
-->

# src/middlewares/

Đặt các middleware bảo mật, validate đầu vào và xử lý lỗi tập trung vào đây sau khi `SPEC-###` được duyệt.
