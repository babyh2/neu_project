# Product — đặc tả quan sát trực tiếp

Ngày đọc: 2026-11-07, Asia/Saigon. [Figma](https://www.figma.com/design/DIheyYC86d4X7oJ9LxJWrt/Website-reBeat?node-id=2003-13). Frame Product **2003:13**, 1440 × 3422 px, nằm bên phải nhóm ảnh layout tham chiếu. [Snapshot](../reference/product-current.png), [metadata](../reference/product-metadata.xml). Chỉ dùng frame này, không dùng loạt image 9..13 bên trái hoặc Home để suy diễn nội dung.

## Những phần thấy được

Nền giấy kem có texture, nâu đậm/olive/vàng lúa. Font heading hero serif; nhãn và tên gạo dùng chữ display hẹp/dày, một số chữ cong hoặc nghiêng; body sans-serif. Chưa có font/token chính thức. Giữ text là HTML/JSX semantic, font fallback và CSS ước lượng có ghi chú; không render tiêu đề thành ảnh để giả giống.

| Vùng            | Mốc y desktop xấp xỉ | Bố cục                                                               |
| --------------- | -------------------- | -------------------------------------------------------------------- |
| Header + hero   | 0–608                | Logo/navigation trên; title trái, artwork lúa/ruộng dưới và bên phải |
| Dải nâu         | 608–637              | Phân cách ngang full width                                           |
| ST25 Ruộng Rươi | 637–1339             | Ảnh trái, title và 5 dòng thuộc tính bên phải                        |
| Dải nâu         | 1339–1368            | Phân cách ngang full width                                           |
| Séng Cù Khoáng  | 1368–2157            | 5 dòng thuộc tính trái, ảnh phải                                     |
| Collections     | 2157–3378            | Nền nâu, heading BAO MINH, 5 cards hàng 3 + 2 giữa                   |
| Mép cuối        | 3378–3422            | Dải nền giấy; không thấy footer                                      |

Các mốc là mô tả reference, không ép chiều cao cứng trên mobile. Nội dung chính desktop thường x≈150–1280, cards rộng khoảng303 px; tái dùng container/tokens của site khi hợp lý, ghi sai khác so Figma.

## Header và hero

Logo BẢO MINH bên trái, menu HOME / PRODUCT / PARTNERS / INSIGHT / CONTACT; EN/SE và nút olive ORDER. Tái dùng Header/MobileNavigation hiện có; Product là current page. Không biến menu disabled thành link giả khi chưa có href.

Nhãn “- THE RICE COLLECTION”. Một H1 hai dòng desktop: **Discover the character / of Vietnamese rice.** Nội dung đầy đủ: “Discover the character of Vietnamese rice.”

Đoạn dưới: “From the distinctive regional varieties to carefully selected specialty rice, explore the grains and stories that make each product unique.” Giữ đúng chữ “the” theo metadata, không tự biên tập.

Artwork có bông lúa trải ngang phía dưới, đồi/ruộng bậc thang bên phải, đàn chim gần phía phải heading; nền giấy/họa tiết mờ. Không có hero CTA, breadcrumb, tìm kiếm, lọc hoặc slideshow được chứng minh. Artwork dự kiến một ảnh không chữ do chủ dự án cung cấp; placeholder CSS trang trí cho tới khi có file.

## Hồ sơ 1 — ST25 Ruộng Rươi

Ảnh bao gạo trong khung chữ nhật viền vàng mảnh bên trái; title bên phải: ST25 olive, Ruộng Rươi vàng. Gần vị trí ảnh 167, 772, 515×427, không phải kích thước file ảnh thật. Phần thông tin có nhãn display đậm và giá trị sans-serif, kẻ ngang mảnh giữa các dòng. Không nút mua hoặc giá.

| Nhãn hiển thị          | Giá trị từ Figma                                                                  |
| ---------------------- | --------------------------------------------------------------------------------- |
| Rice Variety:          | ST25                                                                              |
| Growing Region:        | Ruộng Rươi, Hai Phong, Vietnam                                                    |
| Cultivation Method:    | Ecological organic farming, utilizing natural alluvial soil and nutrients         |
| Grain Characteristics: | Long, slender, white grains. Soft, chewy, fragrant, with a naturally sweet taste. |
| Distintictive Flavor:  | Mildly fragrant and rich in flavor                                                |

## Hồ sơ 2 — Séng Cù Khoáng

Đảo chiều: title/thông tin trái, ảnh bao gạo trong khung viền vàng bên phải (x≈764,y≈1505, 515×427). Séng Cù olive, Khoáng vàng. Năm dòng cùng cấu trúc, divider mảnh. Có thể dùng component dùng lại với props layout, không nhân bản markup và text rải rác.

| Nhãn hiển thị          | Giá trị từ Figma                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Rice Variety:          | Seng Cu                                                                                                                  |
| Growing Region:        | Northwest Vietnam (Lao Cai and Dien Bien)                                                                                |
| Cultivation Method:    | Naturally organic farming, preserving traditional cultivation practices                                                  |
| Grain Characteristics: | Round, plump grains with a naturally milky-white appearance. Chewy texture, mild fragrance, and a naturally sweet taste. |
| Distintictive Flavor:  | Fragrant, chewy, with the rich flavors of the Northwest mountains                                                        |

“Distintictive Flavor” là cách viết hiện có trong layer text; đánh dấu cần biên tập/xác nhận trước phát hành, không âm thầm sửa trong lúc đối chiếu. “Seng Cu” là value, còn title là “Séng Cù”. Các mô tả organic/địa danh là copy trong thiết kế, chưa được xác minh độc lập như một chứng nhận.

## Năm collections

Nền nâu full width, title trắng “BAO MINH” giữa với hai nét vàng hai bên. Hàng đầu 3 card, hàng sau 2 card căn giữa; không tự thành 6 ô hoặc stretch hàng cuối. Card trắng, bo góc lớn, ảnh phía trên, đường mảnh ngang, tên serif nâu, nút ORDER NOW màu xám nhạt viền olive và shadow nhẹ.

| Vị trí      | Tiêu đề                         | Ảnh tham chiếu đang dùng |
| ----------- | ------------------------------- | ------------------------ |
| Hàng 1 trái | Queen Rice Collection           | Bao ST25                 |
| Hàng 1 giữa | Luxury Collection               | Bao Séng Cù              |
| Hàng 1 phải | High-Quality Collection         | Montage nhiều bao gạo    |
| Hàng 2 trái | Aroma Collection                | Bao Séng Cù lặp lại      |
| Hàng 2 phải | OCOP Specialties – 63 Provinces | Bao Séng Cù lặp lại      |

Ảnh lặp trong Figma không chứng minh collection là cùng sản phẩm. Dự kiến ID ảnh và đích đặt hàng riêng để chủ dự án thay sau. Không invent SKU, giá, số sản phẩm, mô tả collection hoặc chứng nhận OCOP.

## Responsive và tương tác: đề xuất cần QA

- Desktop 1440 đối chiếu snapshot; 1024/768 giảm lề/typo và stack khi thiếu chỗ.
- 390/320: H1 wrap tự nhiên, hero artwork không che chữ; hai hồ sơ theo thứ tự title → ảnh → thông tin, tránh đọc sai khi reverse desktop.
- dl/dt/dd (hoặc semantic tương đương) cho thuộc tính; không dùng table rộng gây tràn mobile.
- Cards: desktop 3+2 giữa, tablet2+2+1 giữa hoặc1 cột khi cần, mobile1 cột. Đủ5 card và5 CTA states.
- Header mobile keyboard/Escape/aria theo contract Home; một H1, H2 mỗi hồ sơ/collections, H3 card.
- Không animation/filter/cart/quantity/checkout. ORDER NOW null là span aria-disabled có nhãn Coming soon; khi có href thật mới là link.
- Không thêm footer vì frame không có. Nếu chủ dự án muốn footer toàn site sau, phải ghi scope change và regression Home.

## Chưa chốt

Ảnh/font/crop/URL thật; ý nghĩa EN/SE; exact tokens; typo nhãn Flavor; bản mobile; chủ đích cuối trang không footer. Các điểm này không chặn dựng cấu trúc placeholder; chúng chặn khẳng định pixel-perfect hoặc production-ready.

## Supersession: footer ngày 2026-11-07

Các quan sát no-footer ở trên mô tả snapshot cũ 1440×3422. Yêu cầu mới và Figma hiện tại 1440×3851 có footer `2122:799`; [PNG mới](../reference/product-footer-current.png), [XML mới](../reference/product-footer-metadata.xml). Không ghi đè snapshot cũ hoặc lấy những thay đổi collection/artwork khác vào scope. [ADR005](../decisions/005-shared-footer-rice-origins.md) và [contract mới](../rice-origins-implementation.md) thay quy tắc no-footer cho PRODUCT-05: dùng Footer giống Home hiện tại.
