# Home — thiết kế hiện tại

Nguồn: node 2001:11, frame Home, 1440 × 4863 px. [Ảnh tham chiếu](../reference/home-current.png). Đây là bản đã đọc ngày 2026-11-06; không dùng các ảnh layout đứng bên trái frame. Snapshot phục vụ đối chiếu, không được dùng như ảnh nền để giả dựng trang.

## Tính chất thị giác

Đầu trang có texture giấy kem; nâu đậm, xanh olive và vàng lúa là các màu chủ đạo. Header dùng chữ cao, đậm, hẹp; tiêu đề serif; dòng phụ hero serif nghiêng; body sans-serif. Ảnh chụp thật, hình cắt ghép và minh họa cùng xuất hiện. Chưa trích xuất chính xác font/token: agent đề xuất fallback và token CSS, ghi là ước lượng, không gọi đó là giá trị chính thức Figma.

Khung nội dung phần lớn ở giữa, lề khoảng 190–200 px trên desktop 1440; một số vùng full-bleed. Các mốc y dưới đây lấy theo frame, chỉ để định hướng, không khóa chiều cao cứng trên mọi viewport.

| Vùng          | Mốc y xấp xỉ | Cấu trúc                                                                        |
| ------------- | ------------ | ------------------------------------------------------------------------------- |
| Header + hero | 0–1038       | Header đè/hòa nền hero, typography trái, ảnh người và gạo phải, ruộng phía dưới |
| Số liệu       | 1038–1134    | Dải nâu, bốn nhóm ngang                                                         |
| Our Story     | 1134–1728    | Nền giấy, ảnh trái + chữ phải                                                   |
| Hero Product  | 1728–2715    | Nền nâu, ba thẻ trắng bo góc                                                    |
| Rice Origins  | 2715–3233    | Nền hồng kem, chữ trái + ảnh phải                                               |
| Business CTA  | 3233–3587    | Nền olive, chữ trái + nút vàng phải                                             |
| Stories       | 3587–4396    | Nền hồng kem, ba thẻ có thân nâu                                                |
| Footer        | 4396–4863    | Nền trắng, bốn nhóm thông tin                                                   |

## HOME-01 — header và hero

Header: logo trái; HOME, PRODUCT, PARTNERS, INSIGHT, CONTACT; EN/SE; nút ORDER olive. Giữ nguyên nhãn EN/SE, chưa triển khai đổi ngôn ngữ. Link IDs: home, products, partners, insights, contact, languageEn, languageSe, order.

Hero có H1 “The story of Vietnamese rice,”; xuống dòng theo ảnh ở desktop. Dòng “rooted in the land” nghiêng olive. Bên phải người phụ nữ đội khăn giữa bông lúa; dưới là ruộng, núi, nhà, thúng gạo và hạt thóc. Sau chữ có vòng họa tiết mờ, chim bay, mặt trời và núi vẽ. Không có đoạn mô tả hoặc CTA trong hero hiện tại. Dùng một asset heroComposite trang trí do chủ dự án cung cấp; chữ vẫn là HTML. Asset khi cung cấp phải không chứa chữ đã render để tránh lặp chữ. Không tự tách người/cánh đồng thành các file tưởng tượng. Logo là asset riêng. Khi chưa có ảnh: giữ vùng composition bằng nền CSS và placeholder có tỷ lệ thích hợp; không tạo minh họa mới ngoài yêu cầu.

## HOME-02 — số liệu và câu chuyện

Dải nâu: 30+ / YEARS OF RICE INDUSTRY EXPERIENCE; 30+ / SPECIALTY RICE VARIETIES; 8,000+ / RETAIL POINTS *COMPANY-REPORTED; VN / ROOTED IN VIETNAMESE ORIGINS. Giá trị vàng, nhãn sáng, đường dọc mảnh.

Our Story: ảnh biển vùng nguyên liệu ST25 giữa ruộng lúa trái (asset storyField); chữ phải. Nhãn “- OUR STORY”. “More than rice.” nâu, “A sense of place” olive. Nội dung:

> Bao Minh brings together Vietnam’s distinctive rice-growing regions, farming communities and local knowledge to share the character of Vietnamese rice.

> From specialty varieties to carefully cultivated growing areas, each grain carries a story shaped by land, people and tradition. Our journey is about making those stories visible - from the field to the family table.

Quote nghiêng: “Hành trình minh bạch từ cánh đồng đến bữa cơm Việt”, nét vàng bên trái. Không thêm Meet Bao Minh.

## HOME-03 — sản phẩm

Nền nâu full-width. Nhãn “- HERO PRODUCT”. Tiêu đề “Grains with” trắng / “a story to tell.” vàng. Ba thẻ trắng bo góc, ảnh trên, đường phân cách, nhãn nhỏ, tên serif nâu và mô tả olive phía dưới:

| Asset/link                    | Nhãn / tên                                              | Mô tả                                                                                       |
| ----------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| productSt25 / productSt25     | COASTAL FIELDS / ST25 Ruộng Rươi                        | Long, translucent grains; soft, tender rice with a delicate aroma and a gently sweet finish |
| productSengCu / productSengCu | NORTHWEST VIETNAM - HIGHLANDS / Séng Cù Khoáng          | Plump, naturally opaque grains; fragrant, tender rice with a distinctive nutty sweetness.   |
| productCollection / products  | VIETNAMESE SPECIALTY COLLECTION / Explore our portfolio | Discover more varieties and regional specialties in Bao Minh’s wider rice portfolio.        |

Ảnh thẻ ba là montage nhiều bao gạo. Dưới ba thẻ: VIEW ALL PRODUCTS, giữa, gạch chân, link products. Không thêm giá, mua hàng, Rice ID hoặc nút mũi tên tròn từ layout cũ. Dùng một anchor cho cả thẻ nếu có href, tránh anchor lồng nhau.

## HOME-04 — vùng trồng và hợp tác

Rice Origins nền hồng kem nhạt. Trái: “- RICE ORIGINS”; “Every grain” nâu / “has a place.” vàng; đoạn:

> From the rice-ragworm fields of Hai Phong to the highlands of the Northwest, explore the landscapes and growing traditions behind Bao Minh’s featured rice

Bốn chip olive chữ sáng: Hai Phong, Lao Cai, Dien Bien, Dong Phu; các link origin tương ứng. Phải: ảnh nhóm người thăm ruộng, asset originsField. Chuẩn bị ảnh có thể liên kết qua riceOrigins. Bản tĩnh không chứng minh chip là bộ lọc; coi chúng là liên kết tương lai, không tự tạo filter/map.

Business nền olive. Nhãn “- FOR BUSINESS PARTNERS”. “Bring Vietnamese rice” vàng / “to your market.” trắng. Mô tả “Tell us what you looking for. Let’s explore the right rice and partnership together”. Phải: nút vàng CONTACT NOW!, link contact. Không có form.

## HOME-05 — bài viết và footer

Stories nền hồng kem. “- FIELD NOTES & STORIES”; tiêu đề vàng “Stories worth sharing”; liên kết READ INSIGHT ở phải, link insights. Ba thẻ bo góc; ảnh trên, thân nâu, nhãn OUR STORY ở cả ba thẻ, tên vàng, đoạn mô tả và READ STORY:

| Asset/link                    | Tiêu đề                           | Mô tả                                                          |
| ----------------------------- | --------------------------------- | -------------------------------------------------------------- |
| storyHeritage / storyHeritage | Thirty years with Vietnamese rice | A look at Bao Minh’s journey and its work with specialty rice. |
| storySt25 / storySt25         | The ST25 Ruộng Rươi story         | Discover the rice landscape of Chi Minh, Hai Phong             |
| storyDongPhu / storyDongPhu   | Growing organic value in Đồng Phú | Explore a growing-region collaboration and its development.    |

Ảnh lần lượt: sự kiện trao giải, hoạt động có xe/bao hàng, người phát biểu tại sự kiện organic. Không thay bằng ảnh đồng lúa từ layout cũ.

Footer trắng. Nhóm trái logo, contact có icon, rồi Facebook/Shopee/Lazada/TikTok. Nội dung đang quan sát: Address: 123 Dinh Cong Ha Street, Dinh Cong Ward, Hoang Mai District, Hanoi, Vietnam; Điện thoại: 0906325885; CSKH: 1900558863; Email: bm@gaobaominh.vn. Giữ nội dung như snapshot, gắn cờ cần chủ dự án xác nhận trước phát hành, không tự sửa địa giới.

Hai cột giữa đều POLICIES, mỗi cột có bốn Privacy Policy. Giữ cấu trúc desktop nhưng policy1..4 cùng được dùng cho hai cột khi URL được cung cấp; không bịa tên policy. Nhóm phải CERTIFICATION, hai ảnh chứng nhận (assets certification1/2). Chưa khẳng định tổ chức cấp hoặc chuẩn chứng nhận.

## Responsive đề xuất, chưa được thiết kế xác nhận

- 1440: theo trục căn lề và tỷ lệ snapshot; không đặt toàn trang theo tọa độ tuyệt đối.
- 1024: container co theo viewport, giảm lề và font; kiểm tra menu không đè nhau.
- 768: bố cục 2 cột có thể stack khi thiếu chỗ; thẻ chuyển 2 hoặc 1 cột theo nội dung.
- 390 và 320: một cột; hero chữ trên, ảnh dưới/né chữ, không che tiêu đề; thẻ full-width.
- Menu mobile có button mở/đóng, aria-expanded, Escape đóng, tab theo thứ tự; không cần focus trap nếu không dùng modal.
- Footer stack; số liệu có thể 2×2; CTA nút xuống dưới. Nội dung đủ, không horizontal scroll.
- Không animation tự chạy; nếu thêm chuyển động nhẹ phải tôn trọng prefers-reduced-motion.

## Những gì chưa được chứng minh bằng ảnh

Sticky header, hover, animation, mobile layout, đổi ngôn ngữ, đích URL và hành vi ORDER. Không suy diễn các chức năng này từ nút tĩnh. Không có section bốn bước Connected by care hoặc Quality/Rice Identity Card trong Home này.
