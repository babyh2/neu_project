# Product — phiên 3: QA tích hợp và Home regression

```text
QA Product Bảo Minh từ repository hiện tại. Đọc AGENTS/README/PROGRESS/features,
testing.md, design/product.md, product-implementation.md và bước PRODUCT-04 trong active/product.md.
Kiểm tra Git/runtime/baseline; PRODUCT-03 phải passing. Nếu các bước trước chưa đủ bằng chứng,
xử lý việc dở trước, không bỏ dependency. Giữ Next/React/TS/Tailwind hiện có.

Product phải đủ Header/hero/ST25/Séng Cù/5 collections theo frame 2003:13, không footer/cart/filter.
Kiểm tra Chromium/browser có thật ở1440/1024/768/390/320: overflow, title/row/CTA cắt hoặc đè,
desktop 3+2 giữa, mobile stack đọc được. So1440 với snapshot trong repo, nêu sai khác do ảnh/font pending.
Kiểm tra một H1, heading hierarchy, alt/placeholder, focus, menu keyboard/Escape/aria-current/expanded,
contrast theo testing.md. Không gọi placeholder là pixel-perfect hoặc production-ready.

Thử src/href true/null/error bằng fixture local và restore registry; Product200/Home200,
private/missing/other routes404, không request ngoài chưa được phép. Không bịa URL/ảnh/certification.
Regression Home 1440/390 và keyboard/text/section count dựa vào báo cáo Home trước;
nếu shared code làm bằng chứng cũ mất hiệu lực, invalidate/reverify đúng phần liên quan và ghi rõ.

Sửa lỗi có bằng chứng, giữ toàn bộ assertions/criteria; không retry che lỗi hoặc đổi stack.
Chạy npm run check, tạo docs/evidence/product-acceptance.md ánh xạ PRODUCT-01..04 và ảnh bền
trong docs/evidence/visual/. Gắn snapshot của source đã xem và command thực sự đã chạy.
Nếu không có browser hoặc còn lỗi, giữ needs_verification/blocked đúng nguyên nhân.
Cuối phiên cập nhật docs hiện trạng/features/PROGRESS/tech-debt và danh sách ảnh/font/URL/copy cần chủ
dự án bổ sung. Không stage/commit/push/deploy; context hết thì bàn giao, không nới tiêu chí.
```
