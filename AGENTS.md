# Bảo Minh — hướng dẫn bắt đầu

- Mục tiêu: dựng Home theo thiết kế đã hoàn thiện, chuẩn bị mở rộng toàn website.
- Lượt hiện tại chỉ xây harness và smoke fixture; Home chưa được triển khai.
- Stack bắt buộc: monolith Next.js App Router + React + TypeScript strict; dùng Tailwind CSS 4 hiện có.
- Next 16.4.5, React 19.3.0, TS 5.9.3, Tailwind 4.3.4 (lockfile); Node 24.22.2/npm 11.19.1.
- Phiên bản chuẩn: package.json, package-lock.json, .node-version, .npmrc.
- Setup: `npm run setup` (doctor rồi npm ci; không xóa dữ liệu dự án).
- Môi trường: `npm run doctor`; phát triển: `npm run dev`.
- Nhanh: `npm run check-fast`; đầy đủ: `npm run check`.
- HTTP smoke: `npm run smoke`; tài liệu/trạng thái: `npm run check-docs`.
- Format: `npm run format`; lint: `npm run lint`; types: `npm run typecheck`.
- Build: `npm run build`; production local: `npm run start`; không sửa lockfile bằng tay.

## Đầu phiên

1. Đọc file này, README.md, docs/plans/PROGRESS.md.
2. Kiểm tra Git; main chưa có commit, giữ nguyên 17 file staged và index; không stage tự động.
3. Đọc docs/plans/features.json và bước liên quan trong plan đang hoạt động.
4. Chạy doctor và baseline phù hợp; báo rõ lỗi có sẵn.
5. Chọn một feature đủ phụ thuộc; chỉ một feature active tại một thời điểm.
6. Đọc tài liệu theo phạm vi trước khi sửa; không giả định agent tự nạp mọi file.

## Bản đồ và nguồn chính

- docs/index.md: điểm vào tài liệu.
- docs/product.md: yêu cầu và nội dung Home có ID ổn định.
- docs/design/home.md: mô tả hình ảnh, đối chiếu Figma và giới hạn suy luận.
- docs/architecture.md: hiện trạng, kiến trúc dự kiến và chiều phụ thuộc.
- docs/contracts.md: assets, links và cách tích hợp trang sau.
- docs/development.md: môi trường, lệnh và CI.
- docs/testing.md: điều kiện kiểm chứng, ảnh responsive và bằng chứng.
- docs/plans/features.json: nguồn duy nhất cho trạng thái feature.
- docs/plans/active/home.md: kế hoạch đến cấp file theo phụ thuộc.
- docs/prompts/: prompt cho ba phiên, chọn theo feature state thực tế.
- src/: code trình duyệt; public/: tài nguyên; scripts/: công cụ phát triển.
- tests/: kiểm thử nền tảng; docs/evidence/: báo cáo bền vững.
- artifacts/: logs/backups bỏ qua trong Git; .agent/ là skill người dùng, không format/lint.

## Bất biến

- Chỉ Home có nội dung triển khai; chưa xây UI các trang còn lại.
- Dữ liệu ảnh chỉ ở src/content/assets.ts; liên kết chỉ ở src/content/links.ts.
- Không bịa ảnh, chứng nhận, policy, ngôn ngữ hoặc URL production.
- URL chưa có dùng null và render placeholder/nhãn không tương tác rõ ràng.
- Không dùng href="#", javascript: hoặc link giả để lấp chỗ trống.
- Route nội bộ dự kiến chưa có trang phải báo 404, không giả lập đã hoàn thành.
- App Router ở src/app; Server Components mặc định; chỉ client hóa phần cần tương tác.
- UI không import scripts/, tests/, docs/ hoặc node:*; Next/React là dependency hợp lệ.
- CSS và cấu trúc Home theo thiết kế hiện tại; không phục hồi layout tham chiếu cũ.
- Không hardcode session/task state trong UI hoặc tạo agent runtime trong sản phẩm.
- Giữ next.config.ts (cacheComponents/partialPrefetching/Turbopack), Tailwind và lockfile.
- Không đổi dependency/dịch vụ khi chưa cần; xem ADR 003 và không sửa .agent/.

## Hoàn thành và bàn giao

1. Kiểm tra diff; chạy kiểm chứng của feature và npm run check.
2. Check tự động đạt không đồng nghĩa giao diện đã giống Figma.
3. Chỉ passing khi mọi acceptance_criteria có bằng chứng phù hợp.
4. Bằng chứng phải có snapshot SHA-256 hoặc commit và thời điểm kiểm tra.
5. Nếu sửa liên quan làm bằng chứng cũ mất hiệu lực: needs_verification.
6. Cập nhật features.json; PROGRESS.md tối đa 100 dòng, không chép nhật ký dài.
7. Ghi lịch sử cần giữ vào docs/plans/sessions/; ghi nợ thật vào tech-debt.md.
8. Khi ngắt: bàn giao lỗi, việc dở, file sửa và hành động kế tiếp; không reset.
9. Không xóa/làm yếu tiêu chí hoặc bỏ kiểm tra để tạo kết quả đạt.
10. Không commit/push/merge/deploy, gửi tin ngoài repo hoặc dùng production khi chưa được yêu cầu.
11. Không log secrets, tải tài nguyên riêng hoặc điền thông tin nhạy cảm vào fixture.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
