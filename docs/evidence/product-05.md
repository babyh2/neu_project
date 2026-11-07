# PRODUCT-05 — footer chung Home/Product

- Hoàn tất QA: 2026-11-06T23:53:22.128Z; múi giờ bàn giao Asia/Saigon, ngày 2026-11-07. Các JSON ghi UTC thực của từng lượt.
- HEAD: `6cbb740a7e9d7da2cfeece3af74495344179c30a`, working tree có sẵn thay đổi harness; không stage/commit/reset/push/deploy. Snapshot source/criteria đã QA: `5600eba89e03f4711cf0f40058e3502cf7afd84bccd8b73182d778306573cf87` (working-tree digest, không phải commit).
- Runtime pin Node 24.22.2/npm 11.19.1; Next 16.4.5 production tại 127.0.0.1:3000, Chrome headless/CDP, scale1. Fixture dùng Next dev tại 127.0.0.1:3100.
- Kết quả hiện hành (2026-11-07T00:09:22.361Z): PRODUCT-05 passing cấu trúc placeholder; full check11/11 và audit source/ảnh QA đạt sau khi harness hoàn tất. Ảnh/font/business href/copy phát hành vẫn pending; chưa production-ready/pixel-perfect. Các gate needs_verification bên dưới là lịch sử và được đóng ở phần tái kiểm tra cuối report.

## Thay đổi và phạm vi

site.ts sở hữu nguyên dữ liệu footer readonly/typed ImageId/LinkId; homeContent.footer giữ cùng object reference qua alias. Footer chỉ đổi nguồn đọc sang siteContent, JSX/classes/copy giữ nguyên. ProductPage lắp đúng một Footer ngay sau main, bên trong wrapper Product hiện có; không sửa root layout, Header/logo/nav, sections hay registry values. Không tạo Rice Origins.

QA ảnh phát hiện nhãn placeholder logo/certification của Home cũ bị cắt. Hai selector CSS chỉ nhắm chữ placeholder trong footer: padding/font cỡ9/11px và wrap để đọc đủ nhãn trong khung43×45/86px hiện có. Không đổi font asset, tokens, kích thước khung hay nội dung. Đây là nhãn trạng thái phụ; contact/policy/body giữ cỡ chữ cũ. Text range của nhãn nằm hoàn toàn trong khung ở cả5 widths. Header/main Home/Product được so DOM bằng byte trước/sau; footer Home giữ markup/text/geometry, chỉ typography nhãn phụ được sửa có chủ đích.

## Ánh xạ PRODUCT-05

| Criterion | Evidence và kết quả |
| --- | --- |
| 1: một Footer ngoài main, giống Home | HTTP smoke kiểm cả hai trang: một main, một footer, footer ngay sau main; parity toàn markup. Browser xác nhận tương tự10 page/viewport cases. Product vẫn4 sections,1H1,2profiles×5rows,5collections; Home vẫn7sections,1H1,9vùng gồm Header/Footer. Không thêm contact band/Stories vào Product. |
| 2: shared alias, IDs, values/null/error | Unit test identity homeContent.footer===siteContent.footer, exact address/contact/social/policies/certifications và references trong registries. Fixture12cases trên hai routes×2widths×3states xác nhận src true/null/error và href true/null. [Fixture JSON](product-05-fixture.json), [preservation](product-05-preservation.json). |
| 3: smoke và full check | Thay riêng no-footer assertion bằng parity/one-footer/outside-main, giữ assertions sections/copy/private/missing cũ. [Baseline11/11](product-05-baseline.json), [full check](product-05-check.json), [route matrix](product-05-routes.json). Home/Product200; Rice Origins/detail/private/unimplemented404. |
| 4: responsive, keyboard, fixtures | Bảng ảnh bên dưới: Home/Product cả5widths, footer không overflow/cắt/đè. [Browser DOM/geometry](product-05-after-browser.json), [trước sửa](product-05-before-browser.json), [keyboard](product-05-keyboard.json). Footer markup và tọa độ tương đối của toàn bộ descendants giống nhau giữa hai trang cùng viewport; document scrollWidth=clientWidth. |
| 5: supersession/reverification | Các mệnh đề cũ và invalidation bên dưới; evidence cũ giữ nguyên. HOME-05/06 và Product được reverify; các foundation/dependency tạm invalid được phục hồi theo thứ tự. Snapshot/time gắn tất cả evidence mới. |

## Browser và ảnh đã xem

| Width | Toàn trang | Footer | Kết quả |
| --- | --- | --- | --- |
| 1440 | [Home](visual/product-05-after-home-1440.png) / [Product](visual/product-05-after-product-1440.png) | [Home footer](visual/product-05-after-home-footer-1440.png) / [Product footer](visual/product-05-after-product-footer-1440.png) | 488.89 px; parity, không overflow |
| 1024 | [Home](visual/product-05-after-home-1024.png) / [Product](visual/product-05-after-product-1024.png) | [Home footer](visual/product-05-after-home-footer-1024.png) / [Product footer](visual/product-05-after-product-footer-1024.png) | 488.89 px; parity, không overflow |
| 768 | [Home](visual/product-05-after-home-768.png) / [Product](visual/product-05-after-product-768.png) | [Home footer](visual/product-05-after-home-footer-768.png) / [Product footer](visual/product-05-after-product-footer-768.png) | 639.17 px; parity, không overflow |
| 390 | [Home](visual/product-05-after-home-390.png) / [Product](visual/product-05-after-product-390.png) | [Home footer](visual/product-05-after-home-footer-390.png) / [Product footer](visual/product-05-after-product-footer-390.png) | 860.16 px; parity, không overflow |
| 320 | [Home](visual/product-05-after-home-320.png) / [Product](visual/product-05-after-product-320.png) | [Home footer](visual/product-05-after-home-footer-320.png) / [Product footer](visual/product-05-after-product-footer-320.png) | 879.66 px; parity, không overflow |

Home1440/390 và Product1440/390 đã xem cả trang; footer1440/1024/768/390/320 được xem riêng. H1/profile/card dài không chồng/cắt; desktop Product3+2, tablet2+2+1, mobile1cột giữ nguyên. Browser DOM main/header giống hệt trước sửa ở cả5viewports; không gọi đây là pixel match. Home footer y4562.31 ở1440, Product y3453.59; chiều cao footer488.89px, Product tổng3942.48px. Frame Product mới1440×3851 (footer bắt đầu≈3375) là tham chiếu; chênh vị trí≈79px và tổng≈91px đến từ placeholder/font/baseline đã có, không sửa Product sections để ép khớp. Home reference/QA cũ giữ giới hạn như [Home acceptance](home-acceptance.md).

Keyboard1440/390 trên cả hai trang: Tab tới footer brand, outline solid3px và nằm trong viewport. Null footer chỉ có1anchor brand,15pending spans không focus; không anchor giả/nested anchors. 390: Tab tới menu, Enter mở aria-expanded=true, current HOME/PRODUCT đúng, Escape đóng=false. Fixture true cho16footer anchors (brand+3contact+4social+8policy), Tab đi qua đủ và focus hiển thị ở cả2routes×2widths. [Focus null](visual/product-05-keyboard-product-390.png), [focus fixture](visual/product-05-fixture-focus-product-390.png).

Heading/alt/aria giữ nguyên: một H1 mỗi trang, footer2H2 POLICIES+1H2 CERTIFICATION; placeholder logo/cert có role=img và nhãn registry, hero trang trí vẫn ẩn. CSS body/contrast tokens không đổi; các đo màu cũ của [Product acceptance](product-acceptance.md) còn áp dụng. Nhãn placeholder giữ màu#685c48, background#eae3d4/#eee9df/#ded6c3; chỉ đổi kích thước/padding/wrap. Production matrix không có console exception/network failure/request ngoài localhost.

## Fixture, backup và restore

Trước thử: backup bytes vào artifacts/product05-backup/ và SHA-256. Dùng SVG local trung tính chữ QA (không logo/chứng nhận thật) cho brandLogo/certification1/certification2; href11IDs contact/social/policy trỏ /products đã200. True:3ảnh tải đủ naturalWidth>0,16anchors,0pending; null/error:0img,3role=img placeholders,1anchor,15pending. Error dùng local missing SVG404; fallback giữ layout. Hai trang có cùng footer markup/kích thước cho mỗi state/width. Xem [true desktop](visual/product-05-fixture-true-product-1440.png), [true mobile](visual/product-05-fixture-true-product-390.png), [null mobile](visual/product-05-fixture-null-product-390.png), [error mobile](visual/product-05-fixture-error-product-390.png).

Khôi phục trong finally và so byte hashes:

- assets.ts: `afdea17fd00c8f8010568d1df980cbdea55f86e4c99b5b9295fb1349e8a1e553`.
- links.ts: `333013164168a282e950807c9c26e39e5e7030f36f506f72492a5b624c39f173`.

Before=after cho cả hai; file SVG đã xóa; public/config/dependencies/aliases và files ngoài scope giữ bytes ban đầu. Dev fixture screenshots có Next developer indicator; việc hot-reload registry khi chuyển state từng phát warning hydration trong dev terminal. Các kết quả state được lấy sau fresh navigation và assert ảnh/link thực; production matrix sạch và full check sau restore đạt. Không dùng dev warning làm bằng chứng production đạt hoặc bỏ qua assertion.

## Supersession và invalidation/reverification

Trước sửa đã chuyển HOME-05/06 và PRODUCT-01/03/04 needs_verification. PRODUCT-02, HARNESS-02/03/04 tạm needs_verification vì chuỗi dependency; PRODUCT-05 giữ needs_verification, không active cùng feature khác khi dependency chưa passing. Không xóa evidence lịch sử. ADR005 yêu cầu thay riêng mệnh đề no-footer khi UI thực sự đổi:

- **PRODUCT-01 cũ:** IDs ảnh/collection/order có typed references và src/href null; không đổi asset/link values cũ, products.href vẫn null; không Footer/backend/cart/filter.
  **Mới:** IDs ảnh/collection/order có typed references và src/href null; không đổi asset/link values cũ, products.href vẫn null; footer chung theo ADR005/PRODUCT-05; không backend/cart/filter.

- **PRODUCT-03 cũ:** Nền nâu, BAO MINH giữa/dividers, đúng 5 titles theo spec; desktop 3+2 căn giữa, mobile1 cột, không thêmFooter.
  **Mới:** Nền nâu, BAO MINH giữa/dividers, đúng 5 titles theo spec; desktop 3+2 căn giữa, mobile1 cột, footer chung theo ADR005/PRODUCT-05.

- **PRODUCT-04 cũ:** Đủ header/hero/ST25/Séng Cù/collections theo frame, không footer/filter/cart; report1440 đối chiếu Figma và ghi sai khác do placeholder/font.
  **Mới:** Đủ header/hero/ST25/Séng Cù/collections theo frame, footer chung theo ADR005/PRODUCT-05, không filter/cart; report1440 đối chiếu Figma và ghi sai khác do placeholder/font.

Các criteria khác giữ nguyên. Đây là supersession đã được chủ dự án yêu cầu, không giảm tiêu chí để làm test pass.

| Feature reverified | Phạm vi/điều kiện để phục hồi passing |
| --- | --- |
| HOME-05 | Footer copy/2policies/4social/2cert/alias; Stories DOM/header/main trước/sau giữ nguyên;5widths, keyboard, fixtures và restore đạt. |
| HOME-06 | Home1440/390 regression và cả5widths;7main sections/9vùng,1H1, footer geometry/text, menu/focus/alt, ảnh bền; giới hạn Figma/placeholder từ report cũ vẫn giữ. |
| HARNESS-02 | Phục hồi sau HOME-06; schema/docs/negative checks đầy đủ, evidence harness cũ vẫn là snapshot lịch sử trước implementation. |
| PRODUCT-01 | Header/logo/nav/hero/source DOM không đổi; current Product/menu/keyboard, route200, Home regression; Footer mới thay no-footer. |
| PRODUCT-02 | Profile markup/order/2×5rows, trước/sau không đổi;5widths giữ layout desktop/mobile. Không đổi asset/renderers profile nên fixture riêng ở report cũ còn áp dụng. |
| PRODUCT-03 | Collection markup/5cards/order IDs/disabled CTAs không đổi; grid responsive trước/sau; chỉ no-footer superseded. Fixture collection cũ tiếp tục có hiệu lực vì code/registry values không đổi. |
| PRODUCT-04 | Product5widths, Home regression, semantics/menu/routes; shared footer fixture và snapshot mới bổ sung report cũ. Không gọi report cũ là evidence của footer mới. |
| HARNESS-03/04 | Phục hồi dependency sau Product/Home; full docs/schema/negative checks, spec/contracts/reference và prompts ngoài scope được hash giữ nguyên. Không claim harness cũ bảo toàn source sau implementation. |
| PRODUCT-05 | Dependencies đã phục hồi và UI/fixtures đạt; criteria3 full check còn gate format docs ngoài phiên, PRODUCT-05 needs_verification. ORIGINS-* vẫn not_started. |

## Lệnh và bàn giao

Pinned npm run doctor và npm run check baseline11/11. Đã đọc Next bundled layouts-and-pages/server-and-client-components trước code. Skill UI/UX được chỉ định đã tra “keyboard focus visible” domainux (Focus States/Focus Not Obscured); không đổi design/library/tokens theo khuyến nghị chung.

Sau implementation, lần check đầu phát hiện tham chiếu homeContent còn sót trong Footer; sửa sang siteContent rồi full check11/11 đạt. Sau sửa CSS nhãn, full check11/11 lại đạt. Browser CDP chạy artifacts/product05-browser.mjs before/after và product05-interactions.mjs keyboard/fixture; fixture rerun sau CSS và restore. Lượt full check đạt11/11 trước khi các docs ngoài phiên xuất hiện được lưu riêng [product-05-check.json](product-05-check.json) chứa commands/exit/duration/session/log paths. Git index content/HEAD giữ nguyên; [preservation](product-05-preservation.json).

Tiếp theo chỉ khi được giao: ORIGINS-01, đọc [phiên2](../prompts/expansion/session-2.md); không tự mở trong phiên này. Ảnh/logo/font/contact/social/policy/certification/business destinations và copy phát hành vẫn cần chủ dự án cung cấp/duyệt. Khi thêm chúng phải reverify phạm vi visual/link tương ứng.

## Gate còn thiếu do thay đổi ngoài phiên

Trong khi chốt evidence xuất hiện thêm docs/decisions/006-remaining-pages-harness.md và docs/design/contact.md, insight.md, partner.md (không có ở inventory đầu phiên). Không sửa các file này. Snapshot UI/check thành công trước đó là 5600eba89e03f4711cf0f40058e3502cf7afd84bccd8b73182d778306573cf87; snapshot full check sau khi có docs mới là 40a0362363cbf6831ff7bc953bd1620f645949db9c8ecf4a571808852750fb05. Thay đổi chỉ ở docs không tự invalidate UI theo AGENTS. Lượt mới [product-05-final-check.json](product-05-final-check.json) đạt9/11, fail format và docs. Full check mới nhất còn lỗi ngoài scope: format docs/design/insight.md, docs/design/partner.md, docs/remaining-pages-implementation.md; docs link docs/plans/active/remaining-pages.md → docs/prompts/remaining-pages/README.md chưa tồn tại tại thời điểm kiểm tra. Giữ nguyên các tài liệu đang được thêm ngoài phiên. Vì full-check gate hiện tại chưa đạt, PRODUCT-05 giữ needs_verification; chưa mở ORIGINS. Sau khi tiến trình/chủ sở hữu docs hoàn tất format/link các file, chạy pinned npm run check, lưu report/snapshot mới, xác nhận source/registry không đổi rồi cập nhật PRODUCT-05 passing. Không cần lặp browser nếu chỉ docs đổi.

Bổ sung kiểm toán log: report product-05-check.json được dựng lại minh bạch từ11log của session2026-11-06T23-46-34-323Z-full và durations đã ghi ở tool output, vì full-check.json dùng chung đã bị ghi đè bởi các lượt sau. Snapshot5600… khớp source đã QA. Không trình bày report dựng lại như kết quả của working tree mới nhất. Chẩn đoán so pixel bổ sung không dùng làm gate: ở sát cuối trang Product1024 có vùng background cuối trang khác sau khi thêm Footer; DOM/header/main equality và các ảnh QA là bằng chứng regression chính.

### Thay đổi đồng thời cuối phiên

Tại 2026-11-06T23:55:51.450Z, một tiến trình ngoài phiên còn sửa các file có sẵn: `AGENTS.md`, `docs/architecture.md`, `docs/contracts.md`, `docs/index.md`, `docs/plans/source-plan.md`, `docs/product.md`, `docs/prompts/resume.md`, `docs/tech-debt.md`, `README.md`, `scripts/feature-state.mjs`, `tests/harness.test.mjs`; đồng thời thêm HARNESS-05/Partner/Insight/Contact/Site records. Không ghi đè hoặc xóa các thay đổi/records đó. Preservation đầu phiên đã đúng ở thời điểm trước các sửa đổi đồng thời; không khẳng định toàn bộ tree ngoài scope còn cùng hash sau đó. Audit cuối xác nhận app/public vẫn khớp snapshot check gần nhất, config/dependencies không đổi ngoài scope, HEAD/staged content giữ nguyên. Các sửa đổi harness đồng thời chưa nằm trong lượt full check cuối của PRODUCT-05; cần full check sau khi người viết kia hoàn tất. PRODUCT-05 vẫn needs_verification. [Hash ảnh bền](product-05-visual-manifest.json), [audit cuối](product-05-preservation.json).

## Tái kiểm tra sau khi harness hoàn tất — gate đã đóng

- Thời điểm: 2026-11-07T00:09:22.361Z; HEAD 6cbb740a7e9d7da2cfeece3af74495344179c30a; working-tree snapshot `29ed1a7151a4a50f81b5d58c8c290e6588202db6dce078ade1979ccf3836dbd2`.
- Pinned Node24.22.2/npm11.19.1 doctor và npm run check đạt11/11. [Full check mới](product-05-recheck.json) giữ command/exit/duration/session/snapshot; [audit](product-05-recheck-audit.json). Format ba tài liệu và link README của remaining-pages trước đây đã hết lỗi; schema/negative tests harness mới, lint/types, production build và HTTP smoke đều đạt.
- So 42 entries app/public/config/dependencies với snapshot QA cuối: không đổi. assets.ts/links.ts khớp hash restore fixture;55ảnh bền khớp manifest. Vì không đổi UI, browser5viewport/keyboard/12fixture cases trước vẫn có hiệu lực; không claim đã chạy browser mới.
- PRODUCT-05 chuyển passing sau khi dependencies xác nhận passing. HOME-05/06 và PRODUCT-01..04 giữ reverified passing; HARNESS-05 và các feature/gate còn lại được giữ nguyên. Không mở ORIGINS/Partner/Insight/Contact hoặc sửa UI; không stage/commit/push/deploy.

Lượt full check cuối sau khi đồng bộ AGENTS/README/tech-debt: 2026-11-07T00:10:06.515Z, session `2026-11-07T00-09-50-168Z-full`, snapshot `29ed1a7151a4a50f81b5d58c8c290e6588202db6dce078ade1979ccf3836dbd2`,11/11 đạt, exit0. Chỉ cập nhật tài liệu/trạng thái sau audit; không thay app/public.
