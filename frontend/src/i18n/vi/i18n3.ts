const translations = {
  appTitle: "Alfred | Quản lý công việc",
  brand: "Alfred",
  homeLabel: "Alfred trang chủ",
  loading: "Đang tải...",

  "login.regionLabel": "Đăng nhập Alfred",
  "login.heading": "Đăng nhập",
  "login.description": "Nhập thông tin tài khoản để tiếp tục.",
  "login.email": "Email",
  "login.emailPlaceholder": "ban@example.com",
  "login.password": "Mật khẩu",
  "login.passwordPlaceholder": "Nhập mật khẩu",
  "login.invalidCredentials": "Email hoặc mật khẩu chưa chính xác. Vui lòng thử lại.",
  "login.unexpectedError": "Đã xảy ra lỗi khi đăng nhập. Vui lòng thử lại.",
  "login.submitting": "Đang đăng nhập...",
  "login.submit": "Đăng nhập",

  "todo.sessionExpired": "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
  "todo.loadError": "Không thể tải công việc.",
  "todo.addError": "Không thể thêm công việc.",
  "todo.deleteError": "Không thể xóa công việc.",
  "todo.updateError": "Không thể cập nhật công việc.",
  "todo.addLabel": "Công việc mới",
  "todo.addPlaceholder": "Thêm một công việc mới...",
  "todo.addButton": "Thêm việc",
  "todo.delete": "Xóa công việc",
  "todo.deleteTodo": "Xóa công việc: {title}",
  "todo.markIncomplete": "Đánh dấu chưa hoàn thành: {title}",
  "todo.markComplete": "Đánh dấu hoàn thành: {title}",
  "todo.loading": "Đang tải công việc...",
  "todo.all": "Tất cả",
  "todo.active": "Đang làm",
  "todo.completed": "Hoàn thành",
  "todo.empty": "Danh sách đang trống",
  "todo.noFilteredTasks": "Chưa có việc nào ở đây",
  "todo.tasksCount": "{count} việc",

  "dashboard.logout": "Đăng xuất",
  "dashboard.defaultName": "bạn",
  "dashboard.greeting": "Chào {name}",
  "dashboard.subtitle": "Mỗi việc nhỏ hoàn thành là một bước tiến lớn.",
  "dashboard.navLabel": "Thanh điều hướng chính",
  "dashboard.todoMode": "Todo",
  "dashboard.workspaceLabel": "KHÔNG GIAN TODO",
  "dashboard.workspaceTitle": "Không gian làm việc",
  "dashboard.overviewLabel": "TỔNG QUAN",
  "dashboard.remainingLabel": "Đang thực hiện",
  "dashboard.completedLabel": "Đã hoàn thành",
  "dashboard.totalLabel": "Tổng công việc",
  "dashboard.progressLabel": "Tiến độ công việc",
  "dashboard.progressCount": "{completed} / {total} hoàn thành",
  "dashboard.listTitle": "Danh sách công việc",
  "dashboard.filterLabel": "Lọc công việc",
} as const;

export type TranslationKey = keyof typeof translations;
type TranslationParams = Record<string, string | number>;

export function t(key: TranslationKey, params: TranslationParams = {}): string {
  return translations[key].replace(/\{(\w+)\}/g, (_match, name: string) => {
    const value = params[name];
    if (value === undefined) {
      throw new Error(`Missing i18n parameter "${name}" for key "${key}"`);
    }

    return String(value);
  });
}
