# ADR 005 — Footer chung và Rice Origins

Ngày: 2026-11-07, Asia/Saigon. Yêu cầu mới của chủ dự án: Product dùng footer giống Home; các trang được duyệt sau giữ Header/logo/Footer; trang thứ ba là Rice Origins. Lượt này xây harness, chưa viết UI.

## Quyết định và thay đổi phạm vi

- Yêu cầu mới thay quy tắc no-footer của ADR 004/spec Product cũ. Figma đọc lại: Product `2003:13` nay 1440×3851, có footer `2122:799` ở y≈3375; bản cũ trong repo 1440×3422 là lịch sử, không ghi đè reference/evidence cũ.
- Home hiện tại là chuẩn footer dùng chung, gồm cả cấu trúc placeholder đã QA. Không tận dụng yêu cầu footer để sửa copy policy, thêm Customer Guide, đổi logo hoặc ảnh collection mới từ Figma. Những khác biệt đó ngoài lượt này.
- PRODUCT-05 tái dùng `src/components/Footer.tsx`, chuyển dữ liệu footer từ home.ts sang site.ts, Home giữ alias tương thích. Không cần đưa Header/Footer vào root layout: các page lắp đúng một bộ, tránh nhân đôi Home. Không tạo framework shell khi chưa cần.
- Thứ tự implementation: PRODUCT-05 → ORIGINS-01 → ORIGINS-02 → ORIGINS-03 → ORIGINS-04. Harness cho hai yêu cầu có HARNESS-03/04 riêng, thực hiện tuần tự. Không chạy song song feature.
- `/rice-origins` là route kỹ thuật đã có reservedPath. Không bật href hay thêm menu Rice Origins. Header nhận `activeLinkId="riceOrigins"`; vì không có mục tương ứng, không đánh Home/Product là current page sai.
- Figma chỉ chứng minh bản đồ minh họa và ba thẻ, chưa chứng minh tabs/pins/hover/modal. Triển khai baseline tĩnh có đủ ba thẻ; copy “Select…” giữ theo thiết kế và ghi rõ chưa có interaction được xác nhận. Nếu muốn selector thật phải chốt contract/criteria trước, không giả clickable.
- Không dùng tọa độ/số liệu thật, map SDK, API/geocoding hoặc bản đồ vẽ lại. Chờ ảnh bản đồ do chủ dự án cấp; placeholder có alt và ba thẻ văn bản cung cấp thông tin tương đương.

## Evidence và giới hạn

PRODUCT-01..04 giữ nguyên criteria/evidence cho snapshot cũ; passing đó không chứng minh footer mới. Các câu no-footer là yêu cầu lịch sử được thay bởi PRODUCT-05, không xóa assertion trước khi UI đổi. Khi implementation sửa Product/shared code, ghi phạm vi invalidation và chuyển features liên quan sang needs_verification; reverify trước bước phụ thuộc tiếp theo. Home không bị invalid chỉ vì docs/schema đổi.

Khi PRODUCT-05 thực sự sửa UI, cập nhật riêng mệnh đề no-footer trong criteria PRODUCT-01/03/04 sang footer chung theo ADR005/PRODUCT-05, ghi nguyên văn cũ và lý do trong report product-05; không giảm các tiêu chí khác. Đây là đổi yêu cầu do chủ dự án, không nới criteria để chữa test. Sau đó chạy lại QA tiêu chí còn lại và footer mới, gắn evidence mới cho mọi feature bị ảnh hưởng. Nếu dependency bị invalid, PRODUCT-05 tạm needs_verification (không active với dependency chưa passing); reverify theo dependency order rồi mới passing PRODUCT-05. Khi kiểm tra schema, phải chuyển cả chuỗi downstream phụ thuộc chưa được reverify về needs_verification để không có passing trên dependency chưa passing.

Figma get_design_context Rice Origins đã trả code và screenshot đầy đủ; metadata/PNG lưu ở docs/reference. Lần gọi xuất screenshot riêng tiếp theo bị quota Starter. Không coi quota này là chưa đọc được thiết kế. Không tải business assets/font: chủ dự án cung cấp sau. Mọi UI passing giới hạn cấu trúc placeholder, chưa production-ready.
