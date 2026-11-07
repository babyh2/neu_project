# Session — footer và Rice Origins harness

Ngày 2026-11-07, Asia/Saigon. Bắt đầu từ main `6cbb740`, working tree sạch; Home/Product đã QA placeholder. Yêu cầu chỉ xây harness, không implementation UI.

Đã đọc rules người dùng, entry points/state/spec/contracts/tests/manifest, UI/UX skill được chỉ định và Next bundled layouts/pages. Figma canvas2001:10 chứa Product hiện có footer và frame Rice Origins2004:62; đã nhận context+ảnh, lưu reference PNG/XML, xem lại ảnh. Export riêng Rice Origins bị quota sau khi đã có ảnh inline; không bịa blocker thiếu thiết kế.

HARNESS-03 chuẩn hóa scope shared footer, rồi HARNESS-04 xây Rice Origins spec/contracts/file-level plan/schema negative tests/prompts. HARNESS-04 phụ thuộc harness03; implementation Rice Origins chờ PRODUCT-05 passing. Giữ mọi criteria/evidence cũ, ADR005 chỉ dẫn migration no-footer có trace ở phiên triển khai.

Prompt index có hai phiên harness để resume nếu bị ngắt và năm implementation sessions tách theo dependency/đơn vị QA. Mỗi prompt có đường dẫn đọc, giới hạn scope, evidence/check/stop/handoff. Không hứa số token/context chưa biết.

Doctor default Node20/npm11.6 fail; runtime pin trong artifacts và PATH riêng tiến trình giúp baseline full11/11. Kiểm chứng cuối và preservation lưu trong docs/evidence/expansion-harness-*. Không tự stage/commit/push/deploy hoặc sửa app/public/config/registry/.agent. Trạng thái cuối do features/PROGRESS và audit sở hữu, không tích lũy log tại đây.
