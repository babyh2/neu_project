> Lịch sử Home đã hoàn tất. Không dùng prompt này cho Product; dùng docs/prompts/product/session-1.md.

# Prompt phiên 1 — nền tảng, đầu trang và câu chuyện

Dán phần dưới vào chat mới đã gắn thư mục repository chứa AGENTS.md:

```text
Bạn là coding agent triển khai website Bảo Minh từ repository harness hiện tại.
Đọc AGENTS.md, README.md, docs/plans/PROGRESS.md và features.json trước.
Kiểm tra working tree, không ghi đè thay đổi người dùng; Git main hiện chưa commit, giữ nguyên staged/unstaged changes; không stage tự động.
Đọc docs/product.md, docs/design/home.md, docs/contracts.md, docs/architecture.md
và bước HOME-01/02 trong docs/plans/completed/home.md. Dùng snapshot Home trong repo;
không dùng layout tham chiếu cũ bên trái Figma và không phụ thuộc lịch sử chat.

Chọn Node/npm đúng pin, chạy doctor và baseline. Mục tiêu phiên này là HOME-01 rồi HOME-02,
mỗi lần chỉ một feature active, chỉ bắt đầu khi dependencies passing.
Triển khai header, hero, primitives ảnh/link, mobile navigation, số liệu và Our Story.
Giữ monolith Next.js App Router + React + TypeScript hiện có, không đổi stack hoặc thêm backend/API/dịch vụ.
Ảnh/font/href chủ dự án sẽ điền sau: tiêu thụ registry thật, dùng placeholder và link null
đúng contracts; không ảnh screenshot toàn trang, fake anchor hoặc route giả.
Không xây UI trang khác, không khôi phục section từ layout cũ, không thêm CTA hero.

React JSX .tsx, content .ts; Server Components mặc định, client islands cho tương tác.
Không DOM renderer thủ công, custom server, API hoặc backend riêng.
Code theo file-level plan, tự xử lý quyết định nhỏ có thể đảo ngược và ghi giả định.
Kiểm tra trong browser 1440/390 và keyboard, thử registry fixture, null/error media.
Chạy check phù hợp và npm run check; lưu bằng chứng bền vững gắn snapshot.
Nếu browser bị chặn, giữ needs_verification, không passing chỉ vì check tự động đạt.
Thay scaffold Create Next App bằng Home thì cập nhật assertions smoke và docs hiện trạng tương ứng;
không bỏ assertion để che lỗi.

Cuối phiên cập nhật features.json, PROGRESS <=100 dòng, evidence và ghi chú phiên cần thiết.
Không commit/push/deploy. Báo ngắn bằng tiếng Việt: đã làm, kiểm tra thật, phần thiếu,
và hành động tiếp theo. Nếu context sắp hết, bàn giao feature đang dở; không ép làm xong.
```

Stack bắt buộc: Next.js App Router + React + TypeScript strict, Tailwind CSS 4 hiện có (CSS bổ sung khi cần); theo ADR 003.

Repo này đã có Tailwind 4, next.config.ts với caching/prefetch/Turbopack. Giữ skeleton, không create-next-app lại hoặc nâng dependency tùy ý; xem ADR 003. Không sửa .agent.
