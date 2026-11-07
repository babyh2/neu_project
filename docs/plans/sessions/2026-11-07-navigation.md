# Điều hướng và bản đồ — 2026-11-07

Yêu cầu chủ dự án: bổ sung URL/anchor/menu active và Google Maps cạnh Contact; ưu tiên hơn giới hạn null/no-map lịch sử. Đã đọc README/PROGRESS/features, active plan, contracts/spec, hướng dẫn Next Link trong package; doctor và baseline check-fast đạt. HEAD thực d62aad4; thay đổi font/tài liệu trước phiên được giữ, không stage/commit/push/deploy.

UI cập nhật links.ts/ConfiguredLink, dùng HTTPS target blank/rel an toàn, internal Next Link. Article cards dùng pseudo-element trên anchor để mở vùng bấm; không nested anchor/onClick giả. Gạch chân shared nav, đóng mobile menu khi chọn link. Contact iframe URL registry, Grid bằng kích thước hai panel, một cột dưới700px. Quote target ID mới; Home dùng riêng collection/topics destinations để giữ menu Products/Insight đến đầu trang.

Đã kiểm Chrome production135ca:30 route/viewport,36internal click,66external click, map200, keyboard collection, Contact no-submit/reload. Đã xem ảnh1440/390/320 có bản đồ tải thật. [Evidence](../../evidence/navigation.md), [browser](../../evidence/navigation-browser.json), [full check](../../evidence/navigation-check.json); script `node scripts/navigation-e2e.mjs` chạy sau build.

Figma MCP lấy page metadata nhưng hết quota Starter trước context/PNG reference map bên trái Contact. Không dùng screenshot làm UI hoặc đoán tọa độ. Full feature acceptance lịch sử giữ needs_verification, đã ghi evidence phạm vi mới; chưa chạy lại toàn bộ gates fixture/zoom/contrast. Instagram/featured/policies/languages/phone/email chưa cấp vẫn null.
