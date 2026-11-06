# HOME-06 — nghiệm thu cấu trúc Home

- Kiểm tra: 2026-11-06T12:32:14Z (19:32:14 Asia/Saigon).
- Source snapshot SHA-256: `79b68a1531c2ae97d63c0a1e68c84a3db45216182f13a6fa39360febca51f8cd`.
- Môi trường: Node 24.22.2/npm 11.19.1; Next 16.4.5 production; Chromium headless, device scale 1.
- Kết luận: cấu trúc và tương tác Home với placeholder đạt. Ảnh, font, URL và nội dung phát hành chưa được duyệt; không kết luận pixel match hoặc production-ready.

| HOME-06 acceptance criterion | Bằng chứng và giới hạn |
| --- | --- |
| Chín vùng và đối chiếu 1440 | Header, hero, stats, Our Story, Hero Product, Rice Origins, Business CTA, Stories, Footer đúng thứ tự trong DOM và [ảnh 1440](visual/home-06-1440.png). So với [snapshot](../reference/home-current.png): mốc stats bắt đầu y=1038 khớp; Our Story kết thúc y=1739 so với khoảng 1728; cuối trang y=5051 so với 4863, lệch +188 px tích lũy. Hero thiếu artwork người/ruộng, mọi ảnh là placeholder, logo/font fallback; khác biệt này không thể nghiệm thu pixel. |
| Responsive 1440/1024/768/390/320 | Ảnh toàn trang: [1440](visual/home-06-1440.png), [1024](visual/home-06-1024.png), [768](visual/home-06-768.png), [390](visual/home-06-390.png), [320](visual/home-06-320.png). Chromium `documentElement.scrollWidth` bằng viewport ở cả năm; kiểm tra bounding box không có phần tử vượt biên hoặc nút bị cắt. Đã xem ảnh, không thấy text chồng hoặc card/ảnh bị cắt; ảnh thật sẽ cần QA lại. |
| Menu và accessibility | 768/390/320: focus bằng bàn phím có outline solid, Enter mở menu (`aria-expanded=true`), Escape đóng (`false`). Một H1; tiêu đề section H2; ảnh thông tin có alt trong registry và placeholder `role=img` với nhãn, artwork hero trang trí ẩn khỏi accessibility. Contrast đo từ token: chữ vàng mới trên hồng 5.69:1, vàng nhạt trên olive 4.45:1 (chữ heading lớn), chữ nâu trên nút vàng 4.79:1; chữ thường olive trên hồng 4.53:1, trắng trên olive 5.00:1. Font thật và ảnh thật phải đo lại. |
| Registry/link/network | Fixture cục bộ `/assets/qa-fixture.svg` và href `/` làm product card có ảnh và anchor thật; ảnh sai `/assets/does-not-exist.svg` phục hồi placeholder. Registry khôi phục byte-for-byte: assets `5ca33c965d81c33aac70b1ec53fa826da5b7ff4ba7839cea7cad4670e0fab765`, links `8468386072d0efa437fe12a3e5110c27ce86fa88f81bbb6d35855d4c207da184`. Trạng thái cuối chỉ ba anchor `/`, không có href giả; reserved routes vẫn 404. Browser không phát request ngoài localhost. |
| Full check/handoff | `npm run check` với runtime pin; [báo cáo máy](full-check.json). README, PROGRESS, tech-debt và feature state phản ánh Home cấu trúc đã QA, tài nguyên phát hành còn thiếu. |

## Chủ dự án cần bổ sung trước phát hành

- File có quyền sử dụng cho logo, paper texture, hero composite không chứa chữ, ảnh Our Story, ba sản phẩm, Rice Origins, ba Stories và hai chứng nhận; metadata/crop/alt cuối trong `assets.ts`.
- Font heading/navigation/body chính thức và quyền dùng; hiện chỉ có Georgia/Arial/Impact fallback.
- URL thật cho Product, Partners, Insight, Contact, ORDER, sản phẩm, vùng trồng, bài viết, social, policy và mailto/tel. Chỉ điền href khi đích có thật; EN/SE cần xác nhận ý nghĩa và nội dung ngôn ngữ.
- Xác nhận địa chỉ, hai số điện thoại, email, văn bản policy, tên/đơn vị chứng nhận và nội dung marketing trước khi xuất bản.

Các thay đổi ảnh/font/CSS/href sau báo cáo này làm mất hiệu lực phần visual/contrast/link tương ứng và cần chuyển feature liên quan sang `needs_verification`.

