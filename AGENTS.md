# Bảo Minh — hướng dẫn coding agent

- Monolith Next App Router + React + TypeScript strict + Tailwind CSS 4 hiện có.
- Home có QA placeholder lịch sử; giữ baseline và needs_verification hiện hành theo features.json.
- Trạng thái thực theo features.json; PRODUCT-05 đã reverify passing, tiếp theo ORIGINS-01 khi được giao.
- Next 16.4.5, React 19.3.0, TS 5.9.3, Tailwind 4.3.4 theo lockfile.
- Runtime: Node 24.22.2/npm 11.19.1; nguồn chuẩn package/lock/.node-version/.npmrc.
- Setup: npm run setup; môi trường: npm run doctor; dev: npm run dev (3000).
- Nhanh: npm run check-fast; đầy đủ: npm run check; tài liệu: npm run check-docs.
- Lint: npm run lint; types: npm run typecheck; build/start: npm run build/start.
- Smoke: npm run smoke (sau build); format: npm run format.

## Đầu phiên

1. Đọc README, docs/plans/PROGRESS.md và features.json; kiểm tra Git status/log hiện tại.
2. Giữ staged/unstaged changes; không tự stage/reset/commit; không tin mô tả Git cũ.
3. Đọc plan active và spec/contracts của feature; chỉ một feature active cùng lúc.
4. Chạy doctor/baseline phù hợp; chỉ chọn việc đủ dependencies passing.
5. Không đọc lại toàn bộ lịch sử Home; dùng Home acceptance report khi cần regression.

## Bản đồ nguồn chính

- docs/index.md: chỉ mục; docs/product.md: phạm vi website.
- docs/design/product.md: thiết kế Product và giới hạn suy luận.
- docs/contracts.md: ảnh/URL nullable; docs/product-implementation.md: contract Product.
- docs/architecture.md: hiện trạng/kiến trúc dự kiến; docs/development.md: môi trường.
- docs/testing.md: nghiệm thu và bằng chứng; docs/plans/features.json: trạng thái duy nhất.
- docs/plans/active/footer-origins.md: footer/Origins; active/remaining-pages.md: ba trang + QA6page.
- docs/remaining-pages-implementation.md; docs/design/{partner,insight,contact}.md; prompts/remaining-pages/.
- docs/design/rice-origins.md và docs/rice-origins-implementation.md: spec/contracts trang thứ ba.
- docs/plans/completed/home.md: lịch sử Home; docs/evidence/home-acceptance.md: QA trước.
- src/app: routes; src/components: UI; src/content: typed registries/content.
- scripts/tests: harness; docs/evidence: report bền; artifacts: log/backups gitignored.
- .agent/: local skills người dùng, không format/lint/scan/sửa.

## Bất biến

- Duyệt Home, Product, Rice Origins, Partner, Insight, Contact; detail/checkout/CMS ngoài phạm vi.
- Partner/Contact chỉ form UI demo local theo ADR006, không network/email/CRM/storage hoặc báo gửi thật.
- Ba gate -00 đã có context/PNG; design đổi thì reverify. UI vẫn chờ dependency page trước passing.
- Giai đoạn harness không viết UI; không đổi app source/public hoặc assets/links đang dùng.
- Giai đoạn implementation kế thừa Header/AssetImage/ConfiguredLink, không copy nguyên Home.
- Giữ next.config.ts, cacheComponents/partialPrefetching/Turbopack, aliases và dependencies.
- Server Components mặc định; client islands nhỏ; không backend/API/DB/orchestration.
- URL ảnh/font chỉ assets.ts; href chỉ links.ts. Chưa có dữ liệu: src/href=null.
- reservedPath không phải href; không href="#", javascript:, ảnh/font/chứng nhận bịa.
- /products là route kỹ thuật được lập kế hoạch; không tự điền business href trước khi được cung cấp.
- Yêu cầu mới thay no-footer: Product và trang mới dùng chung Header/logo/Footer như Home (ADR005).
- /rice-origins là route kỹ thuật; href vẫn null, không thêm nav item hoặc bản đồ/API/tọa độ bịa.
- Không dùng screenshot Figma làm UI; Home vẫn giữ tiêu chí QA cũ.
- UI không import scripts/tests/docs/node:*; chỉ tiêu thụ typed content phù hợp.

## Hoàn thành và bàn giao

1. Rà diff, chạy checks liên quan và npm run check; tự động đạt chưa chứng minh visual.
2. Chỉ passing khi có evidence theo criteria; done trong mô tả tương ứng passing trong schema.
3. Evidence gắn commit/snapshot và thời điểm thật; không làm yếu criteria hoặc bỏ assertion.
4. Sửa code liên quan làm evidence cũ mất hiệu lực: needs_verification và chỉ rõ phạm vi.
5. Cập nhật features/PROGRESS <=100 dòng; lịch sử giữ trong docs/plans/sessions/.
6. Context sắp hết: bàn giao feature đang dở và bước/file cụ thể, không ép báo hoàn thành.
7. Không stage/commit/push/merge/deploy, gửi tin ngoài repo, dùng secrets/production khi chưa được yêu cầu.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
