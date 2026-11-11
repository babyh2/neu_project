# ADR007 — năm ngôn ngữ và thiết kế Contact mới

Ngày 2026-11-11, Asia/Saigon. Nguồn: chủ dự án yêu cầu triển khai hai task trong phiên hiện tại. [Kế hoạch](../plans/active/languages-contact.md) và features.json là nguồn trạng thái. Đây là thay đổi trên sáu page đã có, không mở lại implementation backlog cũ.

## Ngôn ngữ

English mặc định; thêm Svenska (`sv`, không dùng mã quốc gia `se`), 简体中文 (`zh`), 한국어 (`ko`), 日本語 (`ja`). Dropdown native thay hai link EN/SE cũ. Catalog dịch tĩnh, không gọi dịch vụ dịch, không thêm dependency hoặc route. Server Components giữ assembly; các leaf text/attributes và islands tương tác dùng chung locale provider. Chỉ lưu lựa chọn locale trên thiết bị; dữ liệu form giữ trong memory và không persist.

Locale cập nhật toàn bộ chữ thuộc ứng dụng, alt/ARIA, labels/options/errors/demo, document language/title/description. Tên riêng, sản phẩm, email và số liên hệ giữ danh tính. Chữ in trong ảnh đã cấp và bên trong Google Maps không thuộc DOM ứng dụng. HTML ban đầu vẫn English để giữ static rendering/cache configuration; lựa chọn thiết bị được áp dụng sau hydration. Không tuyên bố đây là SEO với URL riêng cho mỗi ngôn ngữ. Font CJK dùng fallback hệ thống, không tải font ngoài.

## Contact — nguồn thiết kế mới thay Figma cũ trong body

Chủ dự án cấp ảnh trong hội thoại và yêu cầu tham khảo [Liên hệ Gạo Bảo Minh](https://gaobaominh.vn/lien-he). Đã mở nguồn này: heading văn phòng; địa chỉ 123 phố Định Công Hạ, Phường Định Công, Quận Hoàng Mai, Hà Nội; hotline 0906325885; email bm@gaobaominh.vn; Hệ thống cửa hàng; form tên/email/điện thoại/nội dung và Gửi tin nhắn; Google Maps ở phải. Đây là nguồn layout/copy mới, không yêu cầu Figma quota để duyệt lại thay đổi đã được chủ dự án chỉ định.

Body là grid trái khoảng40%, phải60%, gap20px. Bên trái: thông tin và nút cửa hàng, sau đó panel form nền #f5f5f5/border #ddd; tên/email chung hàng, phone/message full width; nút xanh đậm viền kép. Map cao bằng cả cột trái, không chỉ form như yêu cầu 2026-11-07. Trên mobile: thông tin → form → map có chiều cao sử dụng được. Giữ Header/Footer chung, H1 duy nhất, labels accessible có thể visually hidden để khớp placeholder ảnh nguồn; không thêm required ngoài thiết kế.

Cho phép nút gửi trong thiết kế mới, nhưng theo ADR006 chỉ demo local: form preventDefault, không network/action/email/CRM/storage, notice rõ và result khẳng định chưa gửi. Không sao chép backend của website tham chiếu. Google Maps href qua registry: lấy nguyên URL iframe `/maps/embed?pb=…` từ HTML trang nguồn ngày2026-11-11 để hiển thị đúng doanh nghiệp như ảnh. Tham số vị trí được giữ nguyên từ nguồn đã cấp, không đoán tọa độ/API key. Các giới hạn no-submit/body layout cũ ở CONTACT-00..02 là tiêu chí lịch sử; CONTACT-04 là nghiệm thu scope mới.

Đích “Hệ thống cửa hàng” trên nguồn trỏ `/he-thong-cua-hang`, khi mở trả404. Không gắn URL hỏng thành link hoạt động; giữ href=null trong registry và thể hiện disabled cho tới khi có URL hợp lệ. Không điều hướng giả về Contact.

## Harness và invalidation

SITE-02 phụ thuộc HARNESS-01 (baseline hiện có passing); CONTACT-04 phụ thuộc SITE-02. Một feature active; full check + browser evidence riêng cho scope mới. Các acceptance lịch sử vốn needs_verification giữ trạng thái và evidence; không nâng trạng thái toàn bộ site. Khi thay shared text/chrome, bằng chứng layout cũ chỉ còn đúng snapshot cũ trong phạm vi chữ/ngôn ngữ. Không thay stack, cấu hình Next, assets hoặc Git index.
