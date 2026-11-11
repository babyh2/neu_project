> Chủ dự án duyệt ngày 2026-11-07: nhúng Google Maps bằng kích thước khung nhập liệu, theo [contract cập nhật](../contracts.md). Giới hạn no-map bên dưới là baseline lịch sử. Form tiếp tục demo local.

# Contact — đặc tả đã đối chiếu Figma context và screenshot

**Thiết kế body hiện hành từ 2026-11-11:** chủ dự án cấp ảnh và [trang Liên hệ](https://gaobaominh.vn/lien-he), thay thiết kế body bên dưới. Theo [ADR007](../decisions/007-languages-contact.md): khung trắng, trái40% chứa thông tin/nút cửa hàng và panel form xám, phải60% Google Maps cao toàn bộ cột; tên/email chung hàng desktop, phone/message full width, nút gửi viền kép xanh. Mobile stack; H1 mới `BAO MINH RICE OFFICE`, thông tin theo nguồn, đủ5ngôn ngữ. Form chỉ demo local/không lưu/không gửi, có accessible labels; href cửa hàng null vì nguồn404. Không phải pixel-match Figma cũ; phần dưới giữ lịch sử tham chiếu.

[Figma2004:78](https://www.figma.com/design/DIheyYC86d4X7oJ9LxJWrt/Website-reBeat?node-id=2004-78),1440×1651; [XML nguồn](../reference/contact-metadata.xml). Đã nhận context đầy đủ và [PNG1440×1651](../reference/contact-current.png), mở xem đối chiếu ngày2026-11-07. [Context prototype bỏ URL tạm](../reference/contact-design-context.txt). Không suy ra bản đồ chỉ vì khoảng trống phải.

Header/logo/menu/languages/ORDER giữ chung. Khung body x77/y195,1276×928. Nội dung bên trái; title `BAO MINH COMPANY` ở x163/y228. Dùng làm H1 duy nhất, không tự đổi thành Contact Us page title trong body. Metadata route dự kiến `Contact | Bao Minh`.

Copy contact nguyên layer:

- `Address: 123 Pho Dinh Cong Ha, Dinh COng Ward, Hoang Mai District, Hanoi, Vietnam`
- `Hotline: (+84) 906 325 885`
- `Email: bm@gaobaominh.vn`

Address Contact khác footer về cách viết. Giữ riêng typed content, đánh dấu editorial pending `Dinh COng`, không sửa footer/siteContent để ép giống. Hotline/email dùng registry phone/email hiện có với ConfiguredLink; href null vẫn text, không tự bịa tel/mailto hoặc map URL từ chữ hiển thị.

Panel x162/y566,422×508, heading `CONTACT US`; bốn ô theo thứ tự Full name, Email, Phone number, Message. Wrappers3 ô đầu348×58, Message348×165. Dùng persistent labels thật thay vì chỉ placeholder; text/email/tel/textarea. Metadata không có dấu required, không ép required hoặc invent policy consent.

**Không thấy submit button, success message, map/iframe, social riêng, hours hoặc additional contact department**. Baseline là section nhập liệu có nhãn, không form submit/Enter navigation. Hiển thị chú thích demo ngắn (hành vi bổ sung được ghi rõ): thông tin chỉ nằm trong bộ nhớ trang và không được gửi. Không tự thêm nút gửi để “hoàn thiện chức năng”; chỉ bổ sung nếu CONTACT-00 có design evidence mới và cập nhật criteria trước.

Footer y1187–1663, hơi vượt height1651; reuse Home footer hiện tại theo ADR005/006. Không copy bộ policy/certification riêng từ Figma hoặc dùng giấy chứng nhận trong screenshot làm asset.

Màu/typography/background đã đối chiếu bên dưới; chưa có mobile frame/crop font thật. Đề xuất cần QA: body container co theo viewport, trường100% cột, textarea tăng tự nhiên, phone/address/email wrap ở320/390/zoom200%; không ép chiều cao928 hoặc giữ khoảng trắng desktop làm mobile quá dài. Screenshot xác nhận phần phải trắng trống, không dựng block map giả hoặc ép thành bố cục2cột có panel thứ hai.

## Visual xác minh từ context và PNG

Nền trang giấy/texture/watermark, body rectangle trắng #ffffff1276×928, x77/y195. H1 olive #677032, UVN Nhat Ky Bold≈35.06px/line-height86.82%; thông tin contact nâu #4d351b, Unbounded28.597px, prefix bold/value light. Phần phải của rectangle trắng hoàn toàn trống: không map image/iframe/element bổ sung. Mobile co container, không giữ width1276px hoặc blank-space cứng.

CONTACT US panel xám #d9d9d9, heading serif nâu, fields trắng; placeholder muted taupe từ opacity màu nâu, không dùng placeholder-only thay labels thật. Các ô chỉ là rectangle/text layers trong prototype; native input behavior là implementation local demo theo ADR006. Không submit button/actions/success ở screenshot/context, không bắt required tự thêm.

Không body image mới. PaperTexture/brandLogo/font và Footer dùng shared modules; footer ảnh/logo/chứng nhận Figma không cấp quyền tạo bản nhánh mới khác Home. Khoảng cách body→footer y1123→1187≈64px là reference desktop, không ép height khi text wrap/errors hoặc zoom.
