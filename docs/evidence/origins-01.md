# ORIGINS-01 — route, contracts và hero

Kết quả: **passing trong phạm vi cấu trúc placeholder**. Chỉ route/hero được render; ORIGINS-02..04 chưa bắt đầu. Chưa production-ready: artwork, logo, texture, font và business href vẫn chờ chủ dự án. Không stage/commit/push/deploy.

## Snapshot và nguồn

- HEAD `6cbb740a7e9d7da2cfeece3af74495344179c30a`; working tree từ các phiên trước giữ nguyên. Index ban đầu `2696c121637147b3ced09a758aafddd7c55571affe9c4ef8a62e1c98bfe1eb1f`; cuối `1e927aa03263fefa6f74904f0b15cd0430be6e40ff20bf9be140bdc8a9c1e8d1`. Git status refresh cache metadata sau restore làm bytes index khác; toàn bộ staged blob IDs/modes vẫn bằng HEAD gốc, staged diff rỗng. Không stage/reset hoặc ghi khôi phục index.
- Baseline `67041d3a356cec482c4da51e753420218e810580f95682597e4636255bc47873`, [baseline11/11](origins-01-baseline.json).
- Implementation/QA `6c053670f0f55e211db41f3eaa8320d2c9f872e2b18755df5d601f11c0cd2e4e`. Snapshot loại status/evidence/PROGRESS/session/reports để tránh tự tham chiếu; requirements vẫn fingerprinted.
- Full check source cuối: 2026-11-07T00:33:16.408Z (07:33:16 Asia/Saigon); keyboard cuối 2026-11-07T00:35:05.131Z. Thời điểm browser/fixture thực trong JSON tương ứng.
- Đã đọc [spec](../design/rice-origins.md), [contract](../rice-origins-implementation.md), [ADR005](../decisions/005-shared-footer-rice-origins.md), [plan](../plans/active/footer-origins.md), PNG/XML frame2004:62 trong repo. Đã mở PNG; reference đủ cho hero nên không gọi lại Figma, không claim thiết kế mới.
- Đọc Next bundled layouts/pages, server/client, metadata và CSS guides. UI UX Pro Max tra `py -3 .../scripts/search.py "horizontal scroll responsive" --domain ux`; dùng kết quả Horizontal Scroll/Web, giữ content vừa viewport; không thay tokens/library hoặc sửa `.agent`.

## Ánh xạ criteria

| Criteria | Kết quả và bằng chứng |
| --- | --- |
| 1. Route200/metadata/H1/eyebrow/chrome, không stub | Production smoke giữ Home/Product200; Origins200/title/one H1/header/main/footer ngoài main, đúng copy, chỉ một section hero. [Check](origins-01-check.json), [DOM](origins-01-after-browser.json), [desktop](visual/origins-01-after-rice-origins-1440.png), [mobile](visual/origins-01-after-rice-origins-390.png). |
| 2. Nav/logo/languages/order/current/href | Shared component không sửa, Footer markup parity Home, normalized Header parity chỉ bỏ current marker. Origins không current cả desktop/mobile, Home/Product current đúng. Nav năm mục không thêm Rice Origins; href null/reservedPath giữ nguyên. [Keyboard](origins-01-keyboard.json), [menu](visual/origins-01-menu-rice-origins.png), [preservation](origins-01-preservation.json). |
| 3. Typed data/five null IDs/old values/fixtures | Content riêng, readonly interfaces/tuples/literal IDs, không URL/coordinates; map/factor data theo contract chưa render. Đúng năm null IDs/dimensions, hero decorative true/alt rỗng, bốn ảnh thông tin có alt.22 asset/font values cũ deep-equal baseline và links hash không đổi. [Fixture6ca](origins-01-fixture.json), [preservation](origins-01-preservation.json). |
| 4. Tests/full check/browser/regression | Test mới thêm explicit full runner; giữ private/product missing404, thêm Origins missing/region404. Full11/11; Origins/Home/Product1440/390 không document overflow, keyboard/menu/Enter/Escape/focus/footer sáu ca. [Before](origins-01-before-browser.json), [after](origins-01-after-browser.json), [keyboard](origins-01-keyboard.json). |

## Browser và visual

Chrome headless thật qua CDP, production Next localhost3000; fixture dùng Next dev3100. Emulated widths1440/390, height900, DPR1, desktop metrics; scrollbar dọc15px nên client width/ảnh full-page1425/375. Chưa có mobile frame; mobile là suy luận responsive đã QA. Không khẳng định pixel match khi chưa có artwork/font.

Hero desktop eyebrow y≈166, heading hai dòng, artwork wrapper đáy210px, divider12px, kết thúc y635 (Header90 + hero545). Mobile hero562px gồm divider, artwork190px; chữ wrap tự nhiên, không che/cắt. Ảnh production hai widths, fixture true/null/error, focus/menu và regression đã mở xem đại diện; [manifest](origins-01-visual-manifest.json) ghi hash/kích thước mọi ảnh bền.

Dòng thứ hai dùng token có sẵn `--gold-ink` giúp đọc trên nền kem thay vàng nhạt trong reference, không đổi token. Font Georgia/Arial fallback. Placeholder nền chuyển sắc nhẹ, không giả artwork người/chim/ruộng; artwork sau này không chứa HTML text. Header/Footer giữ placeholder/copy đã QA.

Browser phát hiện CSS module không trả class mapping qua pipeline Tailwind/Turbopack hiện tại dù build/smoke đạt. Chuyển sang `origins.css`, mọi selector riêng `rice-origins-hero*`, không sửa config/globals. Chạy lại full check/browser/fixture sau sửa; evidence cuối đã thay ảnh/test của lượt CSS lỗi. Không suy visual pass từ build pass.

## Fixture và keyboard

Backup bytes `artifacts/origins01/assets.ts`/`links.ts`; true thay riêng originsHeroArtwork bằng SVG LOCAL QA ARTWORK và phone href local `/rice-origins`; null dùng registry gốc; error dùng đường dẫn local cố ý404, chờ AssetImage fallback. Không thay riceOrigins.href hoặc dùng URL bên ngoài. SVG đã xóa trong finally.

| State | 1440 | 390 | Assertions |
| --- | --- | --- | --- |
| true | [Ảnh](visual/origins-01-fixture-true-1440.png) | [Ảnh](visual/origins-01-fixture-true-390.png) | loaded/alt rỗng/aria-hidden, phone anchor local |
| null | [Ảnh](visual/origins-01-fixture-null-1440.png) | [Ảnh](visual/origins-01-fixture-null-390.png) | decorative placeholder, phone disabled |
| error | [Ảnh](visual/origins-01-fixture-error-1440.png) | [Ảnh](visual/origins-01-fixture-error-390.png) | 404 chủ ý, fallback, không runtime exception |

Hero/artwork/heading rectangles bằng nhau giữa ba states cùng viewport. Assets hash trước/sau `9610efa87f3562c809160dc56ecfa216dcb862c59602ed8a22942e351a27bad6`; links `333013164168a282e950807c9c26e39e5e7030f36f506f72492a5b624c39f173`.6ca passed, restore byte-for-byte assert trong finally. Dev indicator có trong fixture; production không có. Console404 chỉ dự kiến ở error fixture; production không error events.

Keyboard6ca Home/Product/Origins×1440/390: brand Tab outline solid3px; mobile Tab tới Menu, Enter mở/Escape đóng, focus giữ tại toggle; current đúng Home/Product và không current sai Origins. Tab tới footer brand thật, destination null không focus giả. [Focus1440](visual/origins-01-keyboard-1440.png), [focus390](visual/origins-01-keyboard-390.png), [results](origins-01-keyboard.json).

Regression Home/Product: main/header/footer markup và main geometry deep-equal trước/sau1440/390; giữ sections/text/profiles/collections. Shared source/CSS/old values không đổi nên không invalidate HOME/PRODUCT; evidence cũ giữ và regression bổ sung. Home có decorative frame vượt viewport trong vùng clip từ baseline; document không overflow, không sửa baseline. [Home1440](visual/origins-01-after-home-1440.png), [Home390](visual/origins-01-after-home-390.png), [Product1440](visual/origins-01-after-products-1440.png), [Product390](visual/origins-01-after-products-390.png).

## Checks và bàn giao

- Node24.22.2/npm11.19.1 pin, doctor passed; `npm run check` exit0,11/11: doctor/dependency tree/format/docs/schema/syntax/lint/route types/strict types/contracts/build/HTTP. Command/duration/session/log: [check](origins-01-check.json).
- Driver local `artifacts/origins01-browser.mjs before/after`, `artifacts/origins01-fixture.mjs`, `artifacts/origins01-keyboard.mjs`: exit0 lượt cuối. Durable JSON/PNG cung cấp kết quả không cần artifact log. Git whitespace diff check passed.
- [Preservation](origins-01-preservation.json):134 files cũ giữ hash; chỉ3 existing implementation/test files thay (assets.ts/check.mjs/next-server.test.mjs),6 source/test files mới. HEAD/staged content giữ (index cache metadata đã refresh); Home/Product/Header/Footer/globals/config/deps/aliases/public không đổi baseline. Status/report cập nhật riêng; không giảm criteria hoặc sửa `.agent`.
- Tiếp theo **chỉ khi được giao** ORIGINS-02: tạo GrowingRegions/RegionCard, lắp mapSection; đọc [phiên3](../prompts/expansion/session-3.md). Không map SDK/API/tọa độ/detail route/href giả. ORIGINS-02..04 giữ not_started.
