# Rice Origins và footer — contract triển khai

Nguồn: [spec](design/rice-origins.md), [ADR005](decisions/005-shared-footer-rice-origins.md), [plan](plans/active/footer-origins.md), [nullable chung](contracts.md). Đây là contract **dự kiến**, lượt harness không sửa src/public hoặc registry đang dùng.

## PRODUCT-05: footer dùng chung trước

- `src/components/Footer.tsx` giữ JSX/class hiện có, một footer sau main Product như Home. Không thêm contact CTA band, Stories hoặc toàn bộ Home vào Product.
- `src/content/site.ts` nhận nguyên dữ liệu `homeContent.footer`; `src/content/home.ts` dùng `footer: siteContent.footer` để giữ compatibility. Footer đọc siteContent, không phụ thuộc nội dung Home. `satisfies`/readonly types giữ ImageId/LinkId strict, không any/runtime cycle.
- Header/logo/nav giữ nguyên. Không tạo thêm shell ở root layout làm Home render hai lần header/footer. CSS Product không được ảnh hưởng footer; chỉ sửa selector scoped khi có bằng chứng.
- Giữ nguyên address/contact labels/values/social/policy/certification hiện có; không sửa hai cột POLICIES hiện tại thành nội dung khác, không bịa logo/chứng nhận/tel/mailto/href thật.
- `tests/next-server.test.mjs` đổi assertion no-footer Product thành đúng **một** footer ngoài main; so nội dung footer render Home/Product, giữ các assertions profiles/collections/404 cũ. `tests/product-contracts.test.mjs` kiểm alias footer Home/site và registry references. Không chỉ kiểm import source.

## ORIGINS-01: route và dữ liệu

`src/app/rice-origins/page.tsx`: Server Component, metadata `Rice Origins | Bao Minh`, render `src/components/rice-origins/RiceOriginsPage.tsx`. Page lắp Header → main(OriginsHero → GrowingRegions → PlaceFactors theo tiến độ) → Footer. Chỉ render section đã triển khai, không thêm stub rỗng. `Header activeLinkId="riceOrigins"` tránh default Home current; không sửa navigation để thêm mục hoặc tự map thành PARTNERS.

`src/content/rice-origins.ts`: typed `RiceOriginsContent` gồm hero (eyebrow/heading/artworkId), mapSection (eyebrow/heading/description/mapImageId/regions), placeSection (eyebrow/heading/description/factors). `GrowingRegionData`: id literal hai-phong/northwest/dong-phu, category/title/featuredRice/description/imageId. `PlaceFactorData`: id/title/description, đúng ba phần từ spec. Không URL hoặc coordinates/certification claim trong content. Không ép dùng Home regions vì Home có bốn link khác cấu trúc.

Registry ảnh chỉ thêm ở implementation, mọi src/width/height null lúc chưa có file:

| ID mới             | Semantics                                              | Vị trí                           |
| ------------------ | ------------------------------------------------------ | -------------------------------- |
| originsHeroArtwork | decorative true, alt rỗng                              | Hero ruộng/người/chim, không chữ |
| originsMap         | decorative false, alt mô tả bản đồ minh họa và ba vùng | Map trái                         |
| originsHaiPhong    | decorative false, alt vùng Chi Minh - Hai Phong        | Thẻ1                             |
| originsNorthwest   | decorative false, alt vùng Lao Cai - Dien Bien         | Thẻ2                             |
| originsDongPhu     | decorative false, alt vùng Dong Phu - Ha Noi           | Thẻ3                             |

AssetImage dùng wrapper có tỉ lệ theo design, ảnh thật sau qua assets.ts; không dùng screenshot/Figma URLs tạm. Dùng chung brandLogo/paperTexture/font IDs đã có, không đổi values cũ. Asset dimensions thật chỉ điền khi có file. Không thêm link IDs cho thẻ tĩnh. `links.riceOrigins` đã có `{href:null,reservedPath:"/rice-origins/"}`; giữ nguyên tất cả href cũ. Không biến reservedPath thành fallback href.

## ORIGINS-02/03: sections và dependency

GrowingRegions/RegionCard dùng typed data, semantic section/list/article/H2/H3; bản đồ và cả ba cards luôn hiện, không button/anchor giả. Baseline tĩnh theo ADR005; nếu sau này cần selection thật, phải bổ sung state/keyboard và evidence trước, không ngầm triển khai tablist.

PlaceFactors dùng H2/H3 và ba thẻ trắng, không ảnh/icon bịa. Dùng token globals hiện có và CSS module hoặc `.origins-page`/`.origins-*` scoped. Không thay global selectors/tokens gây regression. Page/sections là Server Components; giữ client islands sẵn có cho menu/ảnh lỗi, không thêm map dependency.

Chiều import: route → page/sections → typed content/shared primitives. content → type registries; UI không import scripts/tests/docs/node:*. Không thêm backend/API/DB/Server Action.

## Xác minh và invalidation

Full check dùng runner hiện có. Test mới `tests/rice-origins-contracts.test.mjs` phải thêm rõ vào `scripts/check.mjs` khi ORIGINS-01 tạo file; `npm test` wildcard tự thấy nhưng runner hiện liệt kê explicit. Smoke bổ sung route200/metadata/H1/shared chrome và giữ private/region-detail404. Các assertion sections thêm cùng bước render, không assert feature chưa làm.

Browser full matrix 1440/1024/768/390/320, zoom200%, keyboard/menu/Escape/focus/contrast; ảnh true/null/error qua fixture local có backup/hash và restore byte-for-byte; href true/null cho shared footer, không sửa business registry thật. Bằng chứng screenshot của app khác screenshot Figma. Khi đổi shared Footer/data/CSS, reverify HOME-05/06 và Product liên quan, ghi phạm vi trước/sau. Chưa browser thì needs_verification, không passing; chưa dữ liệu thật vẫn có thể QA cấu trúc placeholder, chưa nghiệm thu phát hành.
