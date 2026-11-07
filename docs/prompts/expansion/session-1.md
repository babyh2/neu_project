# Phiên triển khai 1 — PRODUCT-05

```text
Làm việc tại C:\BaiTap\NEU\neu_project. Đọc AGENTS.md, README.md, docs/plans/PROGRESS.md,
docs/plans/features.json; git status/log thực tế, giữ staged/unstaged. Chọn runtime pin rồi doctor và baseline.
Đọc docs/plans/active/footer-origins.md, docs/decisions/005-shared-footer-rice-origins.md,
docs/rice-origins-implementation.md và spec liên quan. Một feature active; chỉ làm feature được giao
khi dependencies passing; nếu đã passing thì kiểm tra trạng thái/bàn giao, không làm lại hoặc tự mở feature khác.
Đọc skill .agent/skills/UI_UX_skill/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/SKILL.md;
chỉ tra UX phù hợp, không đổi thiết kế/tokens hoặc thêm library theo gợi ý chung. Không sửa .agent.
Trước code Next đọc guide liên quan trong node_modules/next/dist/docs/. Không đổi deps/config/cache/aliases.
Ảnh/font/href chờ chủ dự án, chỉ registry nullable, không screenshot/Figma URL tạm hoặc href giả.
Không stage/commit/push/deploy, không backend/API/map SDK hoặc route ngoài phạm vi.

Chỉ triển khai shared footer Product giống Home. Phụ thuộc HARNESS-03/PRODUCT-04/HOME-06 passing. Đọc mục PRODUCT-05 trong plan và contract; sửa site.ts/home.ts/Footer.tsx/ProductPage.tsx, tests parity/one-footer/outside-main. Không tạo Rice Origins. Giữ toàn bộ nội dung/links/logo/nav hiện có. Đánh giá invalidation trước sửa và reverify Home/Product liên quan. Browser Home/Product1440/390 và footer320/768/1024, keyboard/fixtures đúng plan. Report docs/evidence/product-05.md.

Chạy checks liên quan và npm run check, browser theo criteria. Lưu evidence thời điểm thật/snapshot,
ảnh bền và mapping criteria; fixture local phải backup/hash/restore byte-for-byte. Rà diff và giữ source ngoài scope.
Nếu sửa shared code, invalidate/reverify QA liên quan; docs đổi không tự invalidate UI.
Chưa browser/evidence giữ needs_verification, không claim passing hay production-ready.
Cập nhật features/PROGRESS <=100 dòng, session nếu cần, ghi file/bước tiếp theo. Nếu context thiếu,
dừng ở ranh giới đã kiểm chứng và dùng docs/prompts/resume.md; không nới criteria để vừa phiên.
```
