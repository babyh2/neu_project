# Hạn chế thật

- HOME-06 đã QA cấu trúc tại 1440/1024/768/390/320, contrast và accessibility với placeholder. QA crop/tỷ lệ, alt cuối và pixel fidelity phải chạy lại khi có ảnh/font thật.
- Ảnh/font/href thật, policy/contact/certification và ý nghĩa EN/SE chờ chủ dự án cung cấp hoặc xác nhận; chưa thể nghiệm thu hình ảnh cuối hoặc phát hành.
- Responsive mobile là suy luận từ desktop snapshot; cần đối chiếu thêm khi có thiết kế/ảnh thật.
- App versions giữ theo lockfile; Node/npm default của máy khác pin harness, cần chọn runtime.
- @types/node 20 được kế thừa từ skeleton; đánh giá khi thêm code Node thực sự, hiện UI không dùng Node APIs.
- ESLint 9.39.5 kế thừa có cảnh báo deprecated từ registry; nâng khi lint stack tương thích, không ép peer ranges.
- Origin GitHub có nhưng main chưa có commit; CI chưa chạy, chưa deploy.
- Không kết luận production-ready chỉ từ build/test harness; hình ảnh thật, accessibility/visual và hosting còn phải xác minh.
