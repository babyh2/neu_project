# Phiên sửa layout tài nguyên — 2026-11-07

Chủ dự án yêu cầu đọc Figma Page2, sửa cách đặt ảnh và chữ trên các trang rồi chạy E2E. Xem [report](../../evidence/layout-resources.md). Giữ các thay đổi Git đã có; không stage/commit/push/deploy. Registry assets/links tiếp tục là nguồn duy nhất cho URL.

Đã sửa tỷ lệ/vị trí hero theo desktop Figma và flow mobile, logo/footer, featured media, ảnh Insight và texture; cập nhật test null cũ thành URL/metadata thực và HTTP current navigation. Browser runner dùng Chrome headless/CDP với click chuột/phím, ảnh chụp toàn trang và kiểm tra alpha ảnh dưới chữ hero.

Bàn giao: các feature lịch sử giữ needs_verification; nghiệm thu đầy đủ theo feature criteria và font/URL còn thiếu là việc riêng, không đánh đồng với phạm vi layout/E2E lần này.
