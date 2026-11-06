> Lịch sử Home đã hoàn tất. Không dùng prompt này cho Product; dùng docs/prompts/product/session-1.md.

# Prompt phiên 3 — QA và bàn giao Home

```text
Bạn tiếp tục QA Home Bảo Minh trong repository hiện tại.
Đọc AGENTS.md, README.md, PROGRESS và features.json; kiểm tra working tree và baseline.
Đọc docs/testing.md, design/home.md, contracts.md và bước HOME-06 trong execution plan.
Nếu feature trước chưa passing, xử lý việc dở/verification trước theo dependencies.

Giữ stack bắt buộc Next.js App Router + React + TypeScript strict; không mở rộng trang khác, không tự thêm dịch vụ hay đổi thiết kế.
Mục tiêu HOME-06: tích hợp đủ chín vùng đúng thứ tự Home, kiểm tra browser ở
1440/1024/768/390/320, không overflow, text đè, ảnh/nút cắt; so desktop với snapshot.
Xác minh mobile nav, keyboard/Escape, aria-expanded, heading/alt/focus-visible và contrast.
Thử ảnh thật bằng fixture, ảnh null/error, href thật/null; khôi phục config chưa được cung cấp.
Không coi placeholder/font fallback là khớp pixel hoặc dữ liệu phát hành đã được duyệt.

Sửa lỗi có bằng chứng, bổ sung test hành vi thật nếu phù hợp. Không bỏ assertions/retry che lỗi.
Chạy npm run check (lint, TypeScript, Next build và Next HTTP smoke); tạo docs/evidence/home-acceptance.md ánh xạ từng acceptance criterion,
kèm screenshots bền vững và snapshot SHA-256 của trạng thái đã xem.
Cập nhật bằng chứng mất hiệu lực khi code liên quan thay đổi.
Không đánh passing nếu chưa kiểm tra browser; ghi rõ needs_verification/blocker thật.

Cuối phiên cập nhật feature state, PROGRESS <=100 dòng, README hiện trạng và tech-debt.
Bàn giao danh sách ảnh/font/URL/nội dung cần chủ dự án bổ sung trước phát hành.
Không commit/push/deploy. Báo kết quả thật bằng tiếng Việt, phân biệt hoàn thành cấu trúc
Home với sẵn sàng production. Nếu context thiếu, ghi điểm tiếp tục thay vì nới tiêu chí.
```

Stack bắt buộc: Next.js App Router + React + TypeScript strict, Tailwind CSS 4 hiện có (CSS bổ sung khi cần); theo ADR 003.

Repo này đã có Tailwind 4, next.config.ts với caching/prefetch/Turbopack. Giữ skeleton, không create-next-app lại hoặc nâng dependency tùy ý; xem ADR 003. Không sửa .agent.
