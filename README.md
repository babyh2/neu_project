# Bảo Minh website — harness sáu page

Yêu cầu mới 2026-11-11: [kế hoạch năm ngôn ngữ và Contact mới](docs/plans/active/languages-contact.md), [ADR007](docs/decisions/007-languages-contact.md). SITE-02 thực hiện trước CONTACT-04; trạng thái/evidence xem features.json và PROGRESS. Các đoạn backlog bên dưới là lịch sử, không thay thế yêu cầu mới.

Monolith trong repository này dùng Next.js App Router, React, TypeScript strict và Tailwind 4 hiện có. **Home và Product đã QA cấu trúc với placeholder**: [Home acceptance](docs/evidence/home-acceptance.md), [Product acceptance](docs/evidence/product-acceptance.md). PRODUCT-01..04 passing cho route `/products`, Header/hero, hai hồ sơ gạo và năm collections. Ảnh/font/business href vẫn pending; chưa sẵn sàng phát hành.

## Hoàn tất website theo harness hiện có

Ba trang còn lại và QA6page đã có [plan](docs/plans/active/remaining-pages.md), [contracts](docs/remaining-pages-implementation.md), [specs/nguồn](docs/decisions/006-remaining-pages-harness.md), [prompts implementation](docs/prompts/remaining-pages/README.md). Không mở phiên để xây lại harness. PRODUCT-05 đã reverify passing; tiếp theo ORIGINS-01..04 khi được giao, sau đó Partner → Insight → Contact → SITE-01. Ba frame đã lấy context đầy đủ, metadata và PNG sau nâng gói; cả3task -00 đã passing với [evidence/checks](docs/evidence/design-gates-completion.md). UI tiếp tục đúng dependency, không phải triển khai lại harness.

Product footer và HOME-05/06/Product regression đã reverify passing; full check sau harness đạt11/11, source/55ảnh QA giữ nguyên. [Report PRODUCT-05](docs/evidence/product-05.md), [full check mới](docs/evidence/product-05-recheck.json). features.json là trạng thái hiện hành; QA giới hạn cấu trúc placeholder.

## Footer/Rice Origins — kế hoạch trước

Product footer giống Home đã hoàn tất; tiếp theo trang Rice Origins. Đọc [plan hiện hành](docs/plans/active/footer-origins.md), [prompt index](docs/prompts/expansion/README.md), [spec Rice Origins](docs/design/rice-origins.md), [contract](docs/rice-origins-implementation.md), [ADR005](docs/decisions/005-shared-footer-rice-origins.md). Khi được giao tiếp tục [phiên2 ORIGINS-01](docs/prompts/expansion/session-2.md), chỉ chuyển phiên khi dependencies passing. Các prompt harness và [phiên1 PRODUCT-05](docs/prompts/expansion/session-1.md) giữ làm lịch sử; không chạy lại feature đã passing.

## Product trước đây — prompts lịch sử

Đọc [AGENTS](AGENTS.md), [PROGRESS](docs/plans/PROGRESS.md), [features](docs/plans/features.json), [Product plan](docs/plans/active/product.md). Mở chat mới trong chính repository và dán:

1. [Phiên 1](docs/prompts/product/session-1.md): PRODUCT-01, route/contracts/shared header/hero.
2. [Phiên 2](docs/prompts/product/session-2.md): PRODUCT-02/03, hai hồ sơ gạo và năm collections.
3. [Phiên 3](docs/prompts/product/session-3.md): PRODUCT-04, QA Product và regression Home.

Nếu context không đủ, dùng [resume](docs/prompts/resume.md). Ba phiên chia theo dependency và công việc; chưa biết model/context nên không cam kết token hoặc buộc hoàn thành một phiên dài. Không yêu cầu đọc toàn bộ lịch sử Home.

## Chạy và kiểm tra

Chọn Node 24.22.2/npm 11.19.1; runtime đang có tại artifacts/runtime/node-v24.22.2-win-x64/ trên máy này (gitignored, không đảm bảo trên máy khác). Xem [development](docs/development.md). npm run setup → npm run doctor → npm run check → npm run dev, mặc định [localhost:3000](http://localhost:3000). Không cần setup lại khi dependencies đã đúng và không thay manifest.

Check bao gồm schema/docs, format/lint/types, unit/contracts, production build và HTTP smoke. Browser visual/a11y của trang mới phải có evidence riêng. Không tự nâng packages, đổi Tailwind/caching hoặc re-scaffold app.

## Tài nguyên chờ chủ dự án

Ảnh/font qua [assets.ts](src/content/assets.ts), URL qua [links.ts](src/content/links.ts), file thật ở public/assets/. src/href null là hợp lệ; không tự tải hình/font hoặc bịa URL. [Snapshot Product](docs/reference/product-current.png) chỉ để đối chiếu, không phải business asset. [Thiết kế](docs/design/product.md), [contracts chung](docs/contracts.md), [contract Product](docs/product-implementation.md).

## Git và phạm vi

Đầu lượt mở footer/Rice Origins: main HEAD 6cbb740 (custom product), working tree sạch trước thay đổi harness. Kiểm tra Git thực tế mỗi phiên, không áp dụng mô tả “chưa có commit/17 staged” từ lịch sử bootstrap. Không tự stage/commit/push/deploy hoặc sửa .agent. [Home plan hoàn tất](docs/plans/completed/home.md), [ADR Product](docs/decisions/004-product-harness.md), [chỉ mục](docs/index.md).
