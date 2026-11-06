# Trạng thái hiện tại

- Cập nhật: 2026-11-07, Asia/Saigon; report ghi thời điểm UTC.
- Git: main, HEAD `7b6cef2`; giữ toàn bộ staged/unstaged, không stage/commit/push/deploy.
- Runtime pin: Node 24.22.2/npm 11.19.1. `npm run check` đạt 11/11 bước sau khi hoàn nguyên fixture.
- Home: HOME-01..06 passing; [Home QA trước](../evidence/home-acceptance.md) giữ baseline. Header/menu thay đổi trong PRODUCT-01 đã recheck Chrome 1440/390 và keyboard.
- HARNESS-02 passing; [spec Product](../design/product.md), [contract](../product-implementation.md), PNG/XML và [active plan](active/product.md) đã có.
- PRODUCT-01 passing trong phạm vi route `/products`, typed data, shared registry/navigation, Header current page và hero; [report và ảnh Chrome](../evidence/product-01.md).
- Product 390 từng bị cắt ngang; CSS scoped Product đã sửa và xem lại trên Chrome. Product/Home 1440/390, mobile menu/keyboard, fixture src/href true/null/error đã kiểm tra; registry khôi phục byte-for-byte.
- Product 200, Home 200, missing/private 404; Product contract tests chạy trong check runner. Không có Footer, cart, filter, backend hoặc section Product rỗng.
- PRODUCT-02 passing cho cấu trúc placeholder: hai hồ sơ qua `RiceProfile`, full check, Chrome 1440/390, DOM order/copy và fixture ảnh true/null/error; registry đã khôi phục. [Report và ảnh](../evidence/product-02.md).
- PRODUCT-03 passing: 5 collections, Chrome 1440/768/390, 3+2 giữa desktop, link/ảnh true/null/error, registry khôi phục; Home 1440/390 regression. [Report và ảnh](../evidence/product-03.md).
- PRODUCT-04 passing cho cấu trúc placeholder: production Chrome 1440/1024/768/390/320, keyboard/contrast/route/fixture và Home 1440/390. [QA tích hợp và ảnh bền](../evidence/product-acceptance.md). Dev hydration warning của phiên trước không tái hiện trên production `localhost`; theo dõi khi đổi tài nguyên/code.
- Ảnh/font/business href vẫn chờ chủ dự án; `products.href` và Product asset/order IDs vẫn null. Route `/products` mở trực tiếp. Không gọi placeholder là pixel match hoặc production-ready.
- [features.json](features.json) là nguồn trạng thái duy nhất. Product/Home chưa production-ready vì ảnh/font/href/copy chờ chủ dự án. Lịch sử harness ở [session](sessions/2026-11-07-product-harness.md); context thiếu dùng [resume prompt](../prompts/resume.md).
