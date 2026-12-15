# Cấu trúc backend TodoApp

`src/main.ts` khởi động NestJS và cấu hình validation. `src/app.module.ts` đăng ký Auth, Ngữ cảnh và Todo.

| Thư mục | Trách nhiệm |
| --- | --- |
| `src/base/authorization/` | Guard JWT |
| `src/base/api/`, `src/base/middleware/` | Phân trang, kiểu phản hồi, lỗi và middleware dùng chung |
| `src/base/db/` | Kết nối PostgreSQL |
| `src/modules/<module>/controllers/` | Route và dữ liệu HTTP đầu vào |
| `src/modules/<module>/services/` | Nghiệp vụ và điều phối đọc, ghi |
| `src/modules/<module>/dtos/`, `interfaces/` | Hợp đồng API và kiểu nội bộ |
| `src/modules/todos/repositories/` | Truy vấn của API Todo cũ |
| `src/shared/` | Enum và kiểu dùng giữa các module |
| `src/migrations/` | Schema ban đầu, migration SQL và script chạy migration |

Để lần theo API, bắt đầu từ controller, đọc DTO của endpoint rồi theo lời gọi vào service. Auth và Todo cũ tiếp tục dùng các hàm truy vấn hiện có. Module AI hiện có hợp đồng DTO.

Với PostgreSQL đã có bảng `users` và `todos`, chạy `npm run migrate:workspaces` từ `backend/` để áp dụng schema workspace nếu môi trường chưa có. Chạy `npm run dev` để tự biên dịch bằng TypeScript và khởi động lại NestJS khi sửa code.
