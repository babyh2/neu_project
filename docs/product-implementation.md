> Phạm vi PRODUCT-01..04 lịch sử. Yêu cầu footer mới ở [ADR005](decisions/005-shared-footer-rice-origins.md) và [contract PRODUCT-05](rice-origins-implementation.md) thay mọi chỉ dẫn không dùng Footer bên dưới. Shared types/navigation đã triển khai; không thực hiện refactor lần nữa.

# Product — contracts và ranh giới triển khai

Nguồn giao diện: [Product spec](design/product.md). Quy tắc nullable chung: [contracts](contracts.md). Kế hoạch: [execution plan](plans/active/product.md). Contract này đã được triển khai và QA cấu trúc theo [Product acceptance](evidence/product-acceptance.md); mô tả các bước PRODUCT-01 bên dưới giữ ngữ cảnh kế hoạch ban đầu.

## Route và chia module

- src/app/products/page.tsx là entry được dự kiến; tái dùng layout gốc, có metadata Product riêng.
- src/components/product/ProductPage.tsx lắp Header → CollectionHero → RiceProfile(ST25) → RiceProfile(Séng Cù) → CollectionGrid. Không Footer hoặc Home section khác.
- src/content/product.ts giữ typed text/data, thứ tự hai profiles và năm collections; không URL thẳng trong object.
- Server Components mặc định; chỉ dùng client islands hiện có cho ảnh lỗi/menu. Không API/DB/Server Actions/checkout.

## Shared modules hiện tại phải lưu ý

ImageId và LinkId hiện khai báo trong src/content/home.ts; Header/MobileNavigation cũng đọc navigation từ homeContent. Không tạo Product phụ thuộc Home data bằng copy/paste. PRODUCT-01 sẽ chuyển type IDs sang src/content/registry-types.ts, và shared nav/languages sang src/content/site.ts; home.ts re-export IDs và tham chiếu cùng site data để giữ tương thích. AssetImage/ConfiguredLink/Header/MobileNavigation/Footer chỉ sửa import/props khi cần, phải regression Home. registry-types.ts chỉ type-import registries, tránh runtime cycle.

Header có prop activeLinkId?: LinkId, mặc định home. ConfiguredLink bổ sung prop ariaCurrent?: "page" và forward nhất quán lên span/next Link/anchor; không dùng any. MobileNavigation nhận cùng activeLinkId serializable. Product đánh dấu current page bằng aria-current và class cả khi href chưa có; không dùng disabled href để giả điều hướng. Không bắt buộc refactor Footer vì Product không dùng nó. Không đưa cả app thành Client Component.

## Product content types dự kiến

- RiceProfileData: id stable (st25 hoặc seng-cu), titlePrimary/titleSecondary, imageId: ImageId, attributes: readonly list đúng 5 cặp label/value, imageSide: left/right.
- CollectionData: id, title, imageId: ImageId, orderLinkId: LinkId.
- ProductContent: hero (eyebrow/heading/description/artworkId), profiles list2 và collectionHeading/collections list5.
- Type IDs lấy từ registries, không any/string tùy ý hoặc tạo database schema. Dùng satisfies để kiểm tra literal references.

## Registry assets: hiện có và dự kiến

| ID                         | Tái dùng hay thêm sau        | Contract                                               |
| -------------------------- | ---------------------------- | ------------------------------------------------------ |
| brandLogo, paperTexture    | Hiện có, dùng chung          | Giữ src hiện tại/null                                  |
| productSt25, productSengCu | Hiện có, cho hai RiceProfile | Ảnh thông tin, alt có nghĩa                            |
| productHeroArtwork         | Thêm PRODUCT-01              | Decorative, src=null, alt rỗng; không chữ H1 trong ảnh |
| collectionQueen            | Thêm PRODUCT-01              | src=null, alt collection                               |
| collectionLuxury           | Thêm PRODUCT-01              | src=null, alt collection                               |
| collectionHighQuality      | Thêm PRODUCT-01              | src=null, alt collection                               |
| collectionAroma            | Thêm PRODUCT-01              | src=null, alt collection                               |
| collectionOcop             | Thêm PRODUCT-01              | src=null, alt collection                               |

Không điền src từ screenshot hoặc URL Figma tạm; snapshot chỉ trong docs/reference. Không gán dimensions file thật khi chưa có file. Kích thước wrapper theo spec tách khỏi metadata ảnh. Tái dùng fontHeading/fontNavigation/fontBody chờ chủ dự án.

## Registry links: chờ chủ dự án

products.reservedPath hiện /products/, href=null. Route được triển khai và mở trực tiếp ở PRODUCT-01, nhưng giữ href null theo yêu cầu chưa cung cấp link. Không tự bật Product menu hoặc View all products trên Home, không đổi Home links/assets trong giai đoạn harness. Tương tự order.href vẫn null.

Thêm link IDs PRODUCT-01: orderQueen, orderLuxury, orderHighQuality, orderAroma, orderOcop, tất cả {href:null,reservedPath:null}. Chủ dự án sẽ quyết định external shop/contact/order page sau; không đoán querystring/slug sản phẩm. Không tự gán tất cả tới order để trông như có chức năng.

Mỗi card dùng một ConfiguredLink cho CTA ORDER NOW. Không wrap card trong anchor rồi lồng CTA anchor. Ảnh collection chưa có đích click riêng thì không tự thêm link. href/null cần có kiểm chứng độc lập, CSS giữ được button shape nhưng trạng thái pending rõ, không vào tab order như link thật.

## Bất biến regression

Home code/evidence hiện tại là baseline. Refactor shared types/nav không đổi text, thứ tự section, href/asset cũ, token global hoặc bố cục Home. Không để Product CSS tác động .home-* hoặc generic selectors; prefix .product-* hay scoped CSS module khi cần. Nếu thay đổi shared component có ảnh hưởng thật, báo phạm vi và cập nhật QA Home liên quan; không giữ bằng chứng cũ như thể chưa thay đổi.

Trong lượt harness này toàn bộ src/ và package/configs được giữ nguyên; chỉ scripts/schema/tests và docs thay đổi. Product chỉ được đánh passing sau code + full check + browser evidence đúng criteria.

Mỗi RiceProfile chỉ có một heading H2 semantic; không nhân đôi heading ẩn/hiện để đảo layout mobile. Giữ DOM order đã chốt và dùng CSS grid/order cho desktop.
