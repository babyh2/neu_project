# Execution plan — Product footer → Rice Origins

[Features](../features.json) là nguồn trạng thái. [ADR005](../../decisions/005-shared-footer-rice-origins.md), [spec](../../design/rice-origins.md), [contracts](../../rice-origins-implementation.md). Một feature active tại một thời điểm. Plan Product cũ trong active/product.md là lịch sử PRODUCT-01..04, không phải backlog cần chạy lại.

## HARNESS-03 — mở phạm vi footer

- Phụ thuộc: HARNESS-02, PRODUCT-04, HOME-06 passing. Kết quả: ghi nhận yêu cầu footer giống Home, không code UI.
- Files: ADR005 ghi supersession no-footer; contract mới sở hữu cách shared Footer/data; AGENTS/README/product/index/testing/architecture/source-plan/resume cập nhật hướng dẫn hiện hành; features/PROGRESS có task PRODUCT-05 và điểm bắt đầu.
- Giữ src/public/config/deps/index, toàn bộ Home/Product criteria/evidence cũ; thêm reference Product mới, không ghi đè reference cũ.
- Xác minh baseline full check, docs/schema, preservation hashes và audit bàn giao. Kết thúc có evidence cho harness; PRODUCT-05 còn not_started. Rủi ro: nhầm QA Product cũ thành QA footer mới.

## HARNESS-04 — chuẩn bị trang thứ ba

- Phụ thuộc: HARNESS-03 passing, chuẩn bị harness trước implementation là hợp lệ; chưa yêu cầu PRODUCT-05 passing để viết docs.
- Files: design/rice-origins.md sở hữu copy/quan sát/giả định; rice-origins-implementation.md sở hữu types/IDs; reference PNG/XML; features.json ORIGINS-01..04; feature-state.mjs mở prefix ORIGINS; harness.test.mjs positive/negative cases; plan này và prompts/expansion.
- Giữ schema fields/status/evidence/dependency/cycle/single-active gates; không tạo route/stub/test giả UI chưa có. Không sửa .agent; đọc skill thật qua `.claude/skills/ui-ux-pro-max/SKILL.md` trong thư mục người dùng cấp.
- Xác minh full check và test negative dependency/IDs/cycle/active/evidence; audit từ README tìm ra việc đầu. Kết thúc HARNESS-04 passing với evidence, ORIGINS-* not_started. Figma quota không chặn vì đã nhận context+ảnh; ảnh/font/URLs thật chờ chủ dự án.

## PRODUCT-05 — shared footer (phiên triển khai 1)

- Phụ thuộc: HARNESS-03, PRODUCT-04, HOME-06 passing. Kết quả: một footer Product sau main giống Home, Header/logo/nav không đổi.
- Sửa src/content/site.ts sở hữu footer typed data; home.ts giữ alias; components/Footer.tsx đổi nguồn data; components/product/ProductPage.tsx lắp Footer. CSS chỉ nếu cần để tránh bleed. Không đưa Footer vào root layout.
- Sửa tests/product-contracts.test.mjs cho alias/IDs; next-server.test.mjs thay no-footer Product bằng footer parity/one-footer/outside-main. Không xóa kiểm tra section/404/registry cũ. Không thêm Rice Origins route ở bước này.
- Trước sửa đánh giá invalidation: PRODUCT-01/03/04 có no-footer trong scope cũ; HOME-05/06 liên quan shared footer/data. Chuyển cần xác minh, giữ evidence cũ và recheck có report mới; hoàn tất lại dependencies trước khi PRODUCT-05 passing. Không mở feature active thứ hai.
- Xác minh npm run check; Home/Product1440/390, footer320/768/1024, keyboard; true/null/error assets và true/null contact/social/policy links qua fixture local, restore bytes. So markup/text/footer geometry cùng viewport; giữ số section/main/H1/collections Home/Product.
- Kết thúc report docs/evidence/product-05.md ánh xạ criteria, snapshot/time/ảnh bền; PRODUCT-05 passing chỉ khi QA đủ. Rủi ro: duplicate landmarks, data circular import, Product CSS bleed, đổi Home ngoài ý muốn.

## ORIGINS-01 — route, contracts, hero (phiên 2)

- Phụ thuộc: HARNESS-04 và PRODUCT-05 passing. Đọc spec/contracts và Next bundled layouts-and-pages/server-and-client-components trước viết code.
- Tạo src/content/rice-origins.ts typed data; assets.ts thêm đúng năm IDs null, không đổi values cũ; giữ links.ts. Tạo src/app/rice-origins/page.tsx metadata và components/rice-origins/RiceOriginsPage.tsx, OriginsHero.tsx. Scope CSS riêng, tái dùng Header/Footer.
- Chỉ render hero đã làm, không section rỗng. Header activeLinkId riceOrigins, nav/logo/order/languages nguyên; không aria-current Home/Product sai.
- Tạo tests/rice-origins-contracts.test.mjs kiểm data/IDs/nulls; thêm vào scripts/check.mjs explicit list. Sửa next-server.test.mjs route200/title/H1/one main/header/footer, thêm region detail404; giữ Home/Product smoke.
- Xác minh full check; browser hero1440/390, keyboard/current semantics, ảnh fixture true/null/error restore, Home/Product regression1440/390 vì shared chrome. Kết thúc ORIGINS-01 passing với report origins-01.md. Rủi ro: href route vs business, artwork chưa có/font fallback.

## ORIGINS-02 — bản đồ + ba vùng trồng (phiên 3)

- Phụ thuộc ORIGINS-01 passing. Tạo GrowingRegions.tsx, RegionCard.tsx; page.tsx của components lắp section sau hero; data/CSS sửa khi cần. Không thay src/app route structure.
- Đúng ba cards theo spec, gộp Northwest, map là ảnh minh họa qua AssetImage có alt và fallback; cards tĩnh không anchors/tabs/pins/API hoặc tọa độ tự bịa. Tên/featured rice/intro/typo theo spec; không copy bốn region links từ Home.
- Contract tests kiểm thứ tự/card copy/IDs; HTTP smoke bổ sung 3 title và Featured rice, không chỉ regex source. Browser1440/768/390/320 kiểm heading/map/thumbnails/copy dài/reading order và ảnh true/null/error. Full check, restore fixture.
- Kết thúc ORIGINS-02 passing + origins-02.md. Rủi ro: map quá rộng, ảnh chưa cấp, chữ nhỏ, hiểu “Select” thành yêu cầu tabs dù không có state thiết kế.

## ORIGINS-03 — Land shapes the grains (phiên 4)

- Phụ thuộc ORIGINS-02 passing. Tạo PlaceFactors.tsx; lắp page, data/CSS nếu cần. Ba cards trắng Natural conditions/Local knowledge/Rice character, không icons/ảnh giả, H2/H3 semantic.
- Tests data/HTTP bổ sung 3 factors đúng copy. Full check; browser1440/768/390/320, zoom200%, contrast title vàng/nền trắng và body/olive; ghi sai khác nếu cần dùng token dễ đọc hơn.
- Kết thúc ORIGINS-03 passing + origins-03.md. Rủi ro: giữ chiều cao desktop làm cắt chữ mobile; copy thiết kế có tính editorial chưa xác minh.

## ORIGINS-04 — QA tích hợp (phiên 5)

- Phụ thuộc ORIGINS-03 passing. Không thêm section/tương tác. Sửa code có lỗi trong phạm vi, rồi invalidate/reverify feature liên quan.
- Files: docs/evidence/rice-origins-acceptance.md và ảnh bền; features/PROGRESS/session handoff; tests nếu có regression tái hiện. Đối chiếu toàn criteria ORIGINS-01..04, PRODUCT-05 và shared chrome.
- Full check + browser1440/1024/768/390/320, zoom200%, keyboard/menu/Escape/aria/focus/contrast/headings/alt; src true/null/error và footer href true/null fixtures local restore/hash; GET /,/products,/rice-origins200, missing/private/region-detail404.
- Regression Home/Product1440/390 và shared footer/menu; so Figma desktop và ghi placeholder/font/mobile assumptions. Kết thúc passing chỉ khi report có snapshot/time/screenshots/criteria mapping; thiếu browser → needs_verification. Không gọi production-ready khi resources/copy pending.

## Context và bàn giao

[Prompt index](../../prompts/expansion/README.md) tách hai phiên harness để tái tiếp tục nếu bị ngắt và năm phiên implementation theo dependencies. Không giả định số token/model; mỗi phiên chỉ đọc entry points + feature/spec/contracts cần thiết, không toàn lịch sử Home. Khi gần hết context, lưu report/checks và PROGRESS với file/bước tiếp theo; phiên mới dùng resume. Chưa evidence thì không chuyển passing để ép vừa một cửa sổ.
