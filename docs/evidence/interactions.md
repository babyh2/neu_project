# Nhãn và hiệu ứng hover — 2026-11-07

Phạm vi owner yêu cầu: bỏ toàn bộ chữ “Coming soon” trên sáu trang; link/button có thể bấm nâng nhẹ và nhạt màu khi hover. Đã bỏ markup nhãn tại ConfiguredLink. Các URL null giữ text không tương tác, không tự tạo liên kết mới.

CSS dùng translateY tương đương3px qua thuộc tính translate, opacity0.88, transition160ms; áp dụng link thật/button enabled. Product/Insight article nâng toàn thẻ một lần, anchor phủ thẻ không chuyển động riêng. Không thay width/height hoặc khoảng bố cục. Hover chỉ hoạt động với chuột/pointer fine; reduced motion giữ nhạt màu nhưng tắt nâng và transition. Focus outline bàn phím giữ nguyên.

## Kiểm thử

- Full `npm run check`:11/11 đạt; [report](interactions-check.json) có UTC/snapshot thật. Node24.22.2/npm11.19.1, HEAD d62aad4.
- E2E production Chrome156: **167/167 ca đạt**; [report](interactions-browser.json) ghi UTC/snapshot và đo hình học hover trước/sau. Chạy lại sau build bằng `node scripts/navigation-e2e.mjs`.
- 30 ca sáu route ×1440/1024/768/390/320 kiểm không còn Coming soon, không tràn ngang, H1/chrome/current-menu và map dimensions; 36 internal clicks,66 external new-tab clicks, Maps200, keyboard collection và Contact no-submit/reload regression giữ.
- Hover đo vị trí/opacity/kích thước cho nav/ORDER/social ở cả sáu trang; Home logo/product/story/business/origins/view-all, Product/Insight articles, Partner Quote/submit, menu mobile. Kiểm reduced motion và touch không giữ hover; text chưa có đích không có hiệu ứng.
- Đã xem ảnh Contact sau xóa nhãn: [1440](visual/interactions-contact-1440.jpg), [390](visual/interactions-contact-390.jpg), [320](visual/interactions-contact-320.jpg). Đã xem card [trước hover](visual/interactions-hover-before.jpg), [sau hover](visual/interactions-hover-after.jpg); E2E xác nhận nâng3px, opacity0.88 và width/height không đổi. Tổng30 ca hover, một ca text disabled và một ca touch bổ sung cho135ca regression.

Acceptance lịch sử giữ needs_verification; evidence cũ có nhãn Coming soon không còn chứng minh UI hiện tại trong phạm vi này. Chưa thay thế đầy đủ gate fixture/zoom/contrast cũ. Giữ thay đổi có trước; không stage/commit/push/deploy, config/dependencies/assets/URL giữ nguyên trong lượt này.
