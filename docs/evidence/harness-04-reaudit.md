# HARNESS-04 — audit trạng thái passing

- Kiểm chứng: 2026-11-06T23:34:05.722Z (2026-11-07 06:34:05, Asia/Saigon). HEAD: `6cbb740a7e9d7da2cfeece3af74495344179c30a`.
- Snapshot đầu lượt/full check: `0f78ec2bfe0bb870e5e1e7c022957276e4402301d8e5ff8b2207d507a6301dce`, khớp evidence harness trước. Git đầu lượt có sẵn thay đổi harness và audit HARNESS-03, không có staged delta; không mô tả tree sạch.
- HARNESS-04 đã passing, dependency HARNESS-03 passing. Chỉ audit và bàn giao, không dựng lại harness hoặc chuyển implementation.

| Criteria HARNESS-04 | Bằng chứng và kết quả audit |
| --- | --- |
| Frame2004:62, PNG/XML/copy và giới hạn | Đã xem [PNG bền](../reference/rice-origins-current.png) và đọc [XML](../reference/rice-origins-metadata.xml): frame1440×2601, hero H1, map2123:1066, Chi Minh - Hai Phong / Lao Cai - Dien Bien / DONG PHU - HA NOI, Natural conditions / Local knowledge / Rice character, Footer2122:852 y2133. [Spec](../design/rice-origins.md) khớp copy vùng/factors và disclaimer, giữ typo feeatured; phân biệt mobile chưa có frame, baseline map tĩnh, ảnh/font/copy editorial pending. Không truy vấn lại Figma live; dùng reference repo được người dùng cho phép, không giả quota hiện tại. |
| ORIGINS schema và negative gates | scripts/feature-state.mjs chấp nhận prefix ORIGINS, giữ schema/status/evidence/dependency/cycle/single-active. tests/harness.test.mjs có positive ORIGINS-01 và negative ORIGIN-01, done, passing thiếu evidence, dependency không tồn tại/chưa passing, hai active, cycle. Full runner đã chạy: contract-tests9/9, gồm Origins planning preserves dependency, single-active and evidence gates. Không sửa test/assertion. |
| Plan/prompts/handoff | README → [plan](../plans/active/footer-origins.md) và [prompt index](../prompts/expansion/README.md) dẫn đúng hai harness prompts và năm implementation prompts. Đã đọc các prompts: mỗi phiên có dependency/stop/evidence/context gates, không tự mở feature sau; [resume](../prompts/resume.md) giữ feature dở. Bước đầu vẫn PRODUCT-05, ORIGINS-01 chờ PRODUCT-05 và HARNESS-04 passing. |
| Full check/preservation, chưa UI | [Full check mới](harness-04-reaudit-check.json):11/11, có command/exit/duration/session/snapshot. Doctor riêng đạt Node24.22.2/npm11.19.1 qua PATH tiến trình, không setup lại deps. [Preservation](harness-04-reaudit-preservation.json) so hashes tất cả file đầu lượt ngoài hai file handoff, HEAD/index và44 protected files cũ; giữ cả audit HARNESS-03. PRODUCT-05/ORIGINS-01..04 vẫn not_started. |

## Contract và bước ở cấp file

[Contract](../rice-origins-implementation.md) quy định RiceOriginsContent/GrowingRegionData/PlaceFactorData, ba regions và ba factors đúng thứ tự. Năm asset IDs chỉ được thêm khi implementation: originsHeroArtwork (decorative/alt rỗng), originsMap/originsHaiPhong/originsNorthwest/originsDongPhu (alt có nghĩa), src/width/height null. links.riceOrigins.href giữ null, reservedPath không là fallback href. Không thêm nav item, coordinates, map SDK/API, href hoặc button/tab giả. Các thẻ văn bản luôn hiện khi ảnh map thiếu/lỗi.

| Phiên được giao sau này | Files/bước đầu trong plan |
| --- | --- |
| PRODUCT-05 | site.ts nhận footer data; home.ts alias; Footer.tsx dùng shared data; ProductPage.tsx lắp một Footer sau main; tests parity/one-footer/outside-main, giữ assertion cũ theo ADR005. |
| ORIGINS-01 | content/rice-origins.ts, năm null asset IDs, app/rice-origins/page.tsx, RiceOriginsPage/OriginsHero; contract test mới phải thêm explicit vào scripts/check.mjs; shared Header/Footer và smoke200/404. |
| ORIGINS-02 | GrowingRegions/RegionCard; map minh họa và đúng ba cards, Northwest gộp; tests copy/order/fallback/fixtures. |
| ORIGINS-03 | PlaceFactors; ba H3/copy, CSS scoped; responsive/zoom/contrast và tests. |
| ORIGINS-04 | Report rice-origins-acceptance; browser5 viewport/zoom/keyboard/fixtures/routes và Home/Product regression, mapping criteria. |

Skill UI/UX đã đọc trong cùng hội thoại tại đường dẫn người dùng chỉ định. Lượt audit này tra bằng py -3: `image alternative text --domain ux -n 2`, kết quả Alt Text phù hợp ảnh thông tin; kết quả Dragging Movements không liên quan nên không áp dụng. Contract đã có alt cho map/thumbnails và alt rỗng cho artwork trang trí; không đổi design/tokens/library hoặc .agent. Không viết code Next.

Không chạy browser app hoặc fixture mới vì criteria HARNESS-04 là harness audit, không phải UI acceptance. PNG thiết kế đã xem chỉ là reference, không phục vụ như UI asset. Full-check.json có sẵn được backup/hash và restore byte-for-byte; bản chạy mới lưu riêng. Không sửa shared code nên không invalidate Home/Product QA; mọi evidence/reference cũ được giữ. Đây là tự audit của agent hiện tại, không phải independent review.

Bàn giao: HARNESS-04 giữ passing, PRODUCT-05 và ORIGINS-* vẫn not_started. Chỉ khi được giao implementation mới dùng [phiên1](../prompts/expansion/session-1.md), đọc Footer.tsx/site.ts/home.ts/ProductPage.tsx và Next bundled guides liên quan trước code; thực hiện invalidation/reverification theo ADR005. Browser/fixtures/hash restore là gate cho implementation, chưa có thì needs_verification. Không claim UI Rice Origins hoàn tất hoặc production-ready.
