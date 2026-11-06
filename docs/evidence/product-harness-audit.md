# Audit bàn giao Product harness

Ngày 2026-11-07. Audit đọc repository bởi agent hiện tại, không giả subagent/browser Product QA.

| Câu hỏi phiên mới | Nguồn / đáp án |
| --- | --- |
| Home xong chưa? | Features HOME-01..06 passing, completed/home và QA placeholder; user xác nhận done |
| Product lấy từ đâu? | Frame2003:13, PNG/XML + design/product.md, không layout image cũ |
| Có gì/không có gì? | Header/hero/2 profiles/5 collections; không footer/filter/price/cart |
| Product đã code chưa? | Chưa, toàn bộ PRODUCT-* not_started, /products/ vẫn404 |
| Đụng file nào đầu? | PRODUCT-01: registry-types/site data, shared Header imports/props, product data/route/hero |
| Assets/links thế nào? | Null contracts; IDs mới chỉ dự kiến, không điềnURL hoặc tải ảnh |
| Kiểm tra ra sao? | Existing check + mới schema tests; implementation cần browser Product và Home regression |
| Phiên mới đọc gì? | AGENTS/README/PROGRESS/features + active Product step + spec/contracts |
| Chia phiên? |3 phiên theo dependencies, resume nếu context thiếu; không token promise |
| Git/source bảo toàn? | Evidence product-harness-preservation.json và baseline; không stage/commit |

Kết quả lệnh thật trong product-harness-check.json được lưu sau khi full check đạt. Không dùng sự tồn tại tài liệu để báo Product UI passing.
