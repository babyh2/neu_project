# Product — phiên 1: route, contracts và hero

Dán khối dưới vào chat mới gắn C:\BaiTap\NEU\neu_project.

```text
Triển khai PRODUCT-01 của Bảo Minh trong repository hiện tại, không cần lịch sử chat.
Đọc AGENTS.md, README.md, docs/plans/PROGRESS.md, features.json và bước PRODUCT-01
trong docs/plans/active/product.md. Đọc docs/design/product.md và product-implementation.md.
Chỉ xem QA Home khi cần regression; không nạp toàn bộ lịch sử hoặc dựng lại Home.
Kiểm tra Git hiện tại, giữ mọi staged/unstaged changes; không stage/commit/push/deploy.
Chọn Node/npm pin, chạy doctor/baseline. Chỉ bắt đầu khi HARNESS-02 và HOME-06 passing.

Mục tiêu: route /products, typed Product data, shared registry types/navigation, Header/mobile
current page và hero Product theo frame 2003:13. Dùng App Router, TS strict và Tailwind hiện có.
Giữ cacheComponents/partialPrefetching/Turbopack và package versions. Không re-scaffold.
Thực hiện extraction có compatibility của ImageId/LinkId từ home.ts và shared nav/site data;
không copy Home hoặc tạo runtime cycle. Header mặc định Home, Product có aria-current.
Server Components mặc định, client islands nhỏ. Không footer vì frame Product chưa có.

Ảnh/font/URL chủ dự án cung cấp sau: thêm registry IDs dự kiến với src/href=null đúng contract.
Không bật products.href hoặc thay Home URLs khi chưa được cung cấp. /products là route kỹ thuật
mở trực tiếp. Không giả CTA, ảnh Figma, URL shop, giá, filter/cart/API hoặc trang chi tiết.
Chỉ render header/hero đã làm, không section rỗng để trông như xong cả Product.

Cập nhật smoke Product200/Home200, giữ404 cho private/missing/other routes; thêm contract tests
Product và đưa chúng vào check runner khi tồn tại. Không xóa assertion để che lỗi.
Chạy npm run check, browser Product/Home 1440/390, keyboard/menu/current page và ảnh/link
fixture true/null/error; restore registry byte-for-byte. Lưu evidence gắn snapshot, không giả browser QA.
Nếu chưa có browser giữ needs_verification, không passing chỉ vì build đạt.

Cuối phiên cập nhật features.json, PROGRESS<=100 dòng và report/ảnh bền vững.
Ghi đúng Home regression nếu shared component thay đổi. Nếu context sắp hết, bàn giao file/bước
đang dở qua resume prompt; không nới tiêu chí hoặc tự chuyển PRODUCT-02 active.
```
