# Hạn chế thật

- HOME-06 đã QA cấu trúc tại 1440/1024/768/390/320, contrast và accessibility với placeholder. QA crop/tỷ lệ, alt cuối và pixel fidelity phải chạy lại khi có ảnh/font thật.
- Ảnh/font/href thật, policy/contact/certification và ý nghĩa EN/SE chờ chủ dự án cung cấp hoặc xác nhận; chưa thể nghiệm thu hình ảnh cuối hoặc phát hành.
- Responsive mobile là suy luận từ desktop snapshot; cần đối chiếu thêm khi có thiết kế/ảnh thật.
- App versions giữ theo lockfile; Node/npm default của máy khác pin harness, cần chọn runtime.
- @types/node 20 được kế thừa từ skeleton; đánh giá khi thêm code Node thực sự, hiện UI không dùng Node APIs.
- ESLint 9.39.5 kế thừa có cảnh báo deprecated từ registry; nâng khi lint stack tương thích, không ép peer ranges.
- Main HEAD đầu lượt mở footer/Rice Origins là6cbb740; không suy CI đã chạy từ commit, chưa deploy trong phiên này.
- Không kết luận production-ready chỉ từ build/test harness; hình ảnh thật, accessibility/visual và hosting còn phải xác minh.

## Product pending sau QA cấu trúc

- PRODUCT-01..04 passing với placeholder; [báo cáo QA](evidence/product-acceptance.md) ghi sai khác visual và Home regression. Hydration warning ở dev server phiên trước không tái hiện trong lượt production Chromium; cần theo dõi khi thay tài nguyên/code.
- Chủ dự án cần cung cấp logo, paper texture, hero artwork không chứa chữ, 2 ảnh bao gạo, 5 ảnh collection riêng và font heading/navigation/body có quyền sử dụng; metadata/crop/alt cuối phải QA lại. Ảnh lặp trong frame không chứng minh cùng sản phẩm.
- Cần URL thật và đích tồn tại cho Product menu, ORDER header và 5 ORDER NOW; các route chưa triển khai vẫn 404. Không suy luận checkout. Home còn thiếu URL/ảnh/font/contact/policy/certification theo [Home acceptance](evidence/home-acceptance.md).
- Mobile layout là suy luận từ desktop frame; chủ dự án cần xác nhận. Typo “Distintictive Flavor”, claims organic/địa danh/OCOP, copy marketing và EN/SE cần biên tập/xác nhận trước phát hành. Footer giống Home theo ADR005 đã triển khai và PRODUCT-05 passing cấu trúc placeholder; tài nguyên phát hành vẫn pending.

## Rice Origins pending sau harness

- [Spec](design/rice-origins.md) dựa frame2004:62; ảnh hero/map/3 thumbnails và font/URL thật chưa được cấp. Không lấy snapshot thay ảnh sản phẩm.
- Bản đồ là minh họa, vị trí/địa danh/claims organic chưa xác minh để phát hành. Không tự geocode hoặc dùng dịch vụ bản đồ. Baseline thẻ tĩnh; copy “Select…” chưa có interaction design được xác nhận, cần chốt trước khi bổ sung selector thật.
- Typo “feeatured”, copy có tính hướng dẫn biên tập trong factors, mobile/contrast khi có font thật cần QA. Harness passing không có nghĩa trang thứ ba đã tồn tại hoặc đã QA browser.

## Ba trang cuối và giới hạn hiện hành

- Quota Figma trước đây đã giải quyết sau nâng gói Student;3frame đã có context/PNG thật. Source visual desktop đủ cho harness; mobile/layout/interactions và ảnh/font thật vẫn cần QA ở implementation.
- Partner full dropdown options/selection behavior vẫn chưa được static design chứng minh, giữ demo assumption. Insight artwork/6card slots và panel featured xám, Contact phần phải trắng/no-submit đã xác nhận. Mobile/font/resource crops và typo/claims vẫn pending.
- Source PRODUCT-05 và QA/reverification có sẵn ngoài lượt harness phải giữ; PROGRESS cũ từng còn ghi not_started. Chỉ features.json quyết định trạng thái. Baseline có format lỗi src/content/assets.ts trong lúc phiên khác đang có thay đổi, không tự sửa nguồn để che baseline.
