# Cấu trúc frontend TodoApp

`src/main.tsx` khởi tạo React và các provider. `src/pages/App.tsx` chọn màn hình đăng nhập hoặc workspace theo phiên.

| Thư mục | Trách nhiệm |
| --- | --- |
| `src/module/login-global/` | Màn hình đăng nhập và hiệu ứng viền của màn hình |
| `src/module/workspace/` | Dashboard, giao diện ngữ cảnh và giao diện Todo |
| `src/api/` | `Fetcher.ts` dùng chung, các hàm gọi API và DTO |
| `src/components/atom/` | Button và TextInput |
| `src/components/global/` | BaseModal và các trạng thái phản hồi |
| `src/utils/hooks/use-case/` | Phiên đăng nhập, workspace đang chọn và thao tác Todo |
| `src/i18n/`, `src/styles/`, `src/types/` | Bản dịch, giao diện và kiểu dữ liệu dùng chung |

Để lần theo một thao tác Todo, bắt đầu ở `src/module/workspace/todos/`, đọc `useWorkspaceTodos.ts` trong `src/utils/hooks/use-case/workspace/`, rồi đến `src/api/workspace/todos/todos.api.ts`. Các màn hình dùng Tailwind theo quy ước hiện tại.
