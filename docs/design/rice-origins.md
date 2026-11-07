# Rice Origins — đặc tả quan sát

Đọc ngày 2026-11-07, Asia/Saigon từ [Figma frame 2004:62](https://www.figma.com/design/DIheyYC86d4X7oJ9LxJWrt/Website-reBeat?node-id=2004-62), 1440×2601. [PNG từ design context](../reference/rice-origins-current.png), [XML](../reference/rice-origins-metadata.xml). Link người dùng gửi `2001:10` là canvas Page 2; không nhầm các ảnh tham khảo bên trái thành frame cần code. [ADR 005](../decisions/005-shared-footer-rice-origins.md) chốt phần suy luận.

## Thứ tự và hình thức desktop

| Vùng               | Mốc y xấp xỉ | Quan sát                                                                               |
| ------------------ | ------------ | -------------------------------------------------------------------------------------- |
| Header/hero        | 0–623        | Header/logo dùng chung; title bên trái; nông dân, lúa, ruộng bậc thang, chim dưới/phải |
| Divider            | 623–635      | Dải olive mảnh toàn chiều ngang                                                        |
| Explore map        | 635–1553     | Heading trái, intro phải; bản đồ Việt Nam trái, ba thẻ olive xếp dọc phải              |
| What makes a place | 1553–2134    | Nền olive; heading trái/intro phải; ba thẻ trắng ngang                                 |
| Footer             | 2133–2609    | Cùng vùng liên hệ/logo/social/policies/certification; hơi vượt frame 2601              |

Nền giấy kem, màu nâu `#4d351b`, vàng `#dc9721`, olive `#677032` là quan sát từ context, ưu tiên tokens hiện có. Figma dùng UVN Nhat Ky/UTM Talling/Unbounded; chưa có font nên dùng fallback, không tự tải font. Không ép page-height 2601 hoặc áp absolute tọa độ desktop lên mobile. Artwork không gồm text HTML.

## Hero

- Eyebrow: `- LAND - PEOPLE - TRADITION` (2098:131).
- H1 duy nhất: `Every grain has a place of origin.` (2098:130), desktop hai dòng “Every grain has” / “a place of origin.”, dòng sau vàng.
- Artwork nhóm 2098:197: ruộng và người phía dưới, chim bên phải. Không có hero CTA/đoạn mô tả khác được chứng minh.

## Explore the map

Eyebrow `- EXPLORE THE MAP`; H2 `Three stories. Distinctive landscapes.`. Intro nguyên văn:

> Select a growing region to explore its feeatured rice, landscape and cultivation story. Map locations are illustrative and should be confirmed with Bao Minh before publication.

“feeatured” là typo từ layer, giữ để đối chiếu và liệt kê cần biên tập trước phát hành. Bản đồ nhóm 2123:1066, wrapper khoảng739×663, là minh họa có nhãn Lao Cai/Dien Bien/Ha Noi/Hai Phong; không phải dữ liệu địa lý đã xác minh. Không tách tỉnh/biên giới/tọa độ từ PNG.

Ba thẻ cùng kiểu: thumbnail trái khoảng135×133, nhãn xám, title vàng, featured rice và mô tả trắng. Thứ tự bắt buộc:

| Stable id dự kiến | Nhãn                 | Title                | Featured rice    | Mô tả                                                                                |
| ----------------- | -------------------- | -------------------- | ---------------- | ------------------------------------------------------------------------------------ |
| hai-phong         | COASTAL FIELDS       | Chi Minh - Hai Phong | ST25 Ruộng Rươi  | Rice cultivation associated with the local rice-ragworm ecosystem and alluvial soil. |
| northwest         | NORTHWEST HIGHLANDS  | Lao Cai - Dien Bien  | Séng Cù Khoáng   | A highland rice story shaped by local varieties and traditional farming practices.   |
| dong-phu          | ORGANIC GROWING AREA | DONG PHU - HA NOI    | Organic Japonica | A growing-area collaboration and an organic rice story to document in more detail.   |

Northwest là một thẻ gộp, không tạo hai thẻ Lao Cai và Dien Bien hoặc thẻ thứ tư từ Home. Copy organic là nội dung thiết kế, không thêm chứng nhận. Ba thẻ tĩnh, không href/role button/tabindex hoặc tab/pin giả. Tương tác selection chưa được chứng minh; xem ADR005. Giữ nội dung luôn truy cập được khi ảnh bản đồ chưa có/lỗi.

## What makes a place

Eyebrow `- WHAT MAKES A PLACE`; H2 `Land shapes the grains.`. Intro: `For each growing area, the website should connect verifiable geographic information with the product’s sensory identity.` (chuẩn hóa double space trong layer thành một space khi hiển thị).

| H3                 | Mô tả                                                                                                 |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| Natural conditions | Document soil, water, climate, terrain and the local conditions relevant to each rice-growing area.   |
| Local knowledge    | Show the farmers, cooperative and traditional practices that are part of each growing story           |
| Rice character     | Explain how the variety, growing region and cooking characteristics come together in the final grain. |

Thẻ trắng khoảng351×228, title vàng và body tối, khoảng trắng phía trên là quan sát, không tự thêm icon/ảnh/CTA. Tăng độ tương phản title khi cần theo testing.md và ghi sai khác. Không biến copy mang tính hướng dẫn biên tập thành dữ liệu thực địa bịa.

## Shared chrome, responsive và giới hạn

Header nguyên HOME/PRODUCT/PARTNERS/INSIGHT/CONTACT, EN/SE, ORDER; không thêm nav item. Footer giống Home đang có theo yêu cầu mới, không nhân bản phần Policies/Customer Guide của Figma vào nhánh riêng. [Contract](../rice-origins-implementation.md) sở hữu interfaces.

Chưa có mobile frame. Đề xuất cần QA: 1024/768 giảm lề và chuyển stack khi thiếu chỗ; 390/320 hero wrap tự nhiên, map trước ba thẻ, thumbnail stack khi cần; ba factors thành một cột. Chữ đọc được khi zoom200%, không che/tràn hoặc cắt nhãn dài. Không âm thầm ẩn bản đồ/footer trên mobile.

Không có route con/region detail, tabs đã chứng minh, search/filter/cart/form, analytics/map API, animation bắt buộc. Không claim pixel match khi ảnh/font chưa có. Snapshot chỉ trong docs, không import hoặc phục vụ như business asset.
