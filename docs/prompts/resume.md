# Prompt tiếp tục phiên đang dở

```text
Tiếp tục dự án Bảo Minh từ repository, không dựa vào lịch sử chat.
Đọc AGENTS.md, README.md, docs/plans/PROGRESS.md, features.json và bước đang dở
trong docs/plans/active/home.md. Kiểm tra working tree, doctor và baseline cần thiết.
Giữ mọi thay đổi người dùng. Chọn feature active/needs_verification trước; nếu không có,
chọn feature not_started đầu tiên có tất cả dependencies passing. Chỉ một feature active.
Đọc product/design/contracts theo phạm vi; giữ monolith, chỉ Home và registry placeholder.
Hoàn thành việc đã đủ thông tin, kiểm chứng thật và lưu evidence gắn snapshot.
Không đổi tiêu chí để đạt, không giả browser QA, không code trang khác/commit/push/deploy.
Cuối phiên cập nhật features và PROGRESS, báo việc xong/chưa xong và điểm tiếp tục cụ thể.
```

Stack bắt buộc: Next.js App Router + React + TypeScript strict, Tailwind CSS 4 hiện có (CSS bổ sung khi cần); theo ADR 003.

Repo này đã có Tailwind 4, next.config.ts với caching/prefetch/Turbopack. Giữ skeleton, không create-next-app lại hoặc nâng dependency tùy ý; xem ADR 003. Không sửa .agent.
