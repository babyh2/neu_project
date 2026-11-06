# Hạn chế thật

- HOME-06 đã QA cấu trúc tại 1440/1024/768/390/320, contrast và accessibility với placeholder. QA crop/tỷ lệ, alt cuối và pixel fidelity phải chạy lại khi có ảnh/font thật.
- Ảnh/font/href thật, policy/contact/certification và ý nghĩa EN/SE chờ chủ dự án cung cấp hoặc xác nhận; chưa thể nghiệm thu hình ảnh cuối hoặc phát hành.
- Responsive mobile là suy luận từ desktop snapshot; cần đối chiếu thêm khi có thiết kế/ảnh thật.
- App versions giữ theo lockfile; Node/npm default của máy khác pin harness, cần chọn runtime.
- @types/node 20 được kế thừa từ skeleton; đánh giá khi thêm code Node thực sự, hiện UI không dùng Node APIs.
- ESLint 9.39.5 kế thừa có cảnh báo deprecated từ registry; nâng khi lint stack tương thích, không ép peer ranges.
- Main có commit7b6cef2; không suy CI đã chạy từ commit, chưa deploy trong phiên này.
- Không kết luận production-ready chỉ từ build/test harness; hình ảnh thật, accessibility/visual và hosting còn phải xác minh.

## Product pending sau QA cấu trúc

- PRODUCT-01..04 passing với placeholder; [báo cáo QA](evidence/product-acceptance.md) ghi sai khác visual và Home regression. Hydration warning ở dev server phiên trước không tái hiện trong lượt production Chromium; cần theo dõi khi thay tài nguyên/code.
- Chủ dự án cần cung cấp logo, paper texture, hero artwork không chứa chữ, 2 ảnh bao gạo, 5 ảnh collection riêng và font heading/navigation/body có quyền sử dụng; metadata/crop/alt cuối phải QA lại. Ảnh lặp trong frame không chứng minh cùng sản phẩm.
- Cần URL thật và đích tồn tại cho Product menu, ORDER header và 5 ORDER NOW; các route chưa triển khai vẫn 404. Không suy luận checkout. Home còn thiếu URL/ảnh/font/contact/policy/certification theo [Home acceptance](evidence/home-acceptance.md).
- Mobile layout là suy luận từ desktop frame; chủ dự án cần xác nhận. Typo “Distintictive Flavor”, claims organic/địa danh/OCOP, copy marketing, EN/SE và ý định không có Footer Product cần biên tập/xác nhận trước phát hành.
