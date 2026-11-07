# Bỏ nhãn và hover — 2026-11-07

Owner giao hai việc: bỏ mọi Coming soon và hover nâng nhẹ/nhạt màu trên phần tử bấm được, chạy E2E. Đã đọc entry points/trạng thái/contracts/plan active và guide Link trong Next package; doctor đúng pin. HEAD d62aad4, index và thay đổi có trước giữ nguyên.

ConfiguredLink bỏ nhãn chung; globals.css thêm translate3px/opacity0.88 trong160ms, chỉ link/button enabled và article chứa link thật. Article nâng một lần; reduced motion tắt chuyển động, touch không sticky hover. Không đổi registry hay tạo URL cho text còn null. E2E phát hiện specificity của reduced motion chưa ghi đè hover; đã sửa bằng selector :is, chạy lại kiểm tra.

[Evidence](../../evidence/interactions.md), [Chrome](../../evidence/interactions-browser.json), [full check](../../evidence/interactions-check.json). Script navigation-e2e.mjs mở rộng cả regression navigation và hover, ghi bộ interactions riêng để giữ evidence trước. Historical feature acceptance giữ needs_verification; không stage/commit/push/deploy.
