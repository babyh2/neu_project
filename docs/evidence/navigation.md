# Điều hướng và bản đồ — 2026-11-07

Đã hoàn tất phạm vi yêu cầu: menu hiện tại gạch chân, ORDER đến Contact, ba thẻ Home đến đúng phần Products, View all products đến đầu trang, Read Insight đến topics, business CTA đến Contact, năm collections đến Contact, Quote đến inquiry cùng trang, ba bài Home/sáu bài Insight/bốn social dùng URL được cấp. HTTPS mở tab mới với noopener noreferrer; nội bộ dùng cùng tab.

Article Product/Insight giữ semantic article và một anchor thật; CSS mở rộng vùng bấm toàn thẻ, không anchor lồng hoặc giả button. Anchor có tên truy cập chứa tên collection/bài viết. Mobile menu đóng khi chọn link, kể cả đến trang hiện tại.

Contact có Google Maps theo địa chỉ công ty hiện có; desktop hai panel bằng kích thước, mobile xếp dọc và vẫn bằng kích thước. Không hardcode tọa độ. Figma page2001:10 có Contact frame2004:78 và reference bên trái tại x18226; MCP hết quota Starter trước context/PNG reference. Bố cục theo yêu cầu kích thước trực tiếp; chưa claim khớp reference đó.

## Xác minh

- Chrome156 production: **135/135 ca đạt**; [report](navigation-browser.json) ghi UTC thật và snapshot lúc chạy. Chạy lại sau build: `node scripts/navigation-e2e.mjs` (Chrome Windows mặc định; có thể cấu hình CHROME_PATH).
- 30 ca sáu route ×1440/1024/768/390/320: không overflow, một H1, menu hiện tại underline, Escape đóng, không anchor lồng, bốn social đúng target/rel; map/fields bằng width/height, desktop cùng hàng/mobile xếp dọc.
- 36 lượt click nội bộ trên1440/390: ba product cards, View all products, business, Insight topics, Partner inquiry, năm collections và ORDER từ cả sáu trang. Kiểm URL/hash và anchor có trong viewport.
- 66 lượt click ngoài trên1440/390: ba Home stories, sáu Insight cards và bốn social trên cả sáu trang. Bấm phần ảnh/nội dung thẻ, xác nhận tab mới, URL chính xác, rel an toàn và tab gốc giữ nguyên.
- Google Maps document trả200; không JavaScript exception. Keyboard Enter từ collection đến Contact; Contact Enter không submit/query/storage/request gửi dữ liệu, reload xóa giá trị demo.
- Đã xem ảnh Contact [desktop1440](visual/navigation-contact-1440.jpg), [mobile390](visual/navigation-contact-390.jpg), [mobile320](visual/navigation-contact-320.jpg) sau khi đưa iframe vào viewport để tải. Form giữ local demo; request Google Maps được duyệt riêng, không có API/backend mới.
- Full `npm run check` đạt11/11; [report](navigation-check.json) ghi thời điểm/snapshot cuối. Contract tests kiểm URL chính xác/fragment hợp lệ; HTTP smoke kiểm anchor Quote thật.

HEAD d62aad4; không stage/commit/push/deploy; giữ thay đổi font/tài nguyên và tài liệu có trước. Acceptance lịch sử giữ needs_verification: báo cáo này xác nhận phạm vi URL/menu/map và regression nêu trên, không thay thế toàn bộ gate cũ về fixture/zoom/contrast. Link chưa cấp tiếp tục null. Snapshot browser trước khi sửa encoding/hoàn thiện tài liệu; source UI không đổi sau browser. Snapshot full check sau cập nhật tài liệu nằm trong report riêng.
