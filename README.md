# NEU project — Bảo Minh Home harness

Harness được tích hợp ngay trong repository này, dựa trên khung Next.js + React + TypeScript + Tailwind CSS 4 đang có. Một monolith. Trang / có đầy đủ cấu trúc Home từ header đến footer dùng registry nullable. HOME-01..06 đã được QA cấu trúc và responsive với placeholder; [báo cáo nghiệm thu](docs/evidence/home-acceptance.md) ghi phạm vi kiểm tra. Ảnh, font và URL thật vẫn thiếu, nên đây chưa phải bản sẵn sàng phát hành.

## Chạy dự án

Chọn Node 24.22.2/npm 11.19.1 (xem [development](docs/development.md)), rồi:

1. npm run setup
2. npm run doctor
3. npm run check
4. npm run dev → [localhost:3000](http://localhost:3000).

Giữ nguyên lệnh dev/build/start của skeleton. Next config giữ cacheComponents, partialPrefetching và Tailwind Turbopack. npm run check chạy format/lint/types/unit, production build và Next HTTP smoke. Kiểm tra tự động không thay thế đối chiếu giao diện Home trong browser.

## Bắt đầu phiên code

Đọc [AGENTS](AGENTS.md), [PROGRESS](docs/plans/PROGRESS.md), [features](docs/plans/features.json), rồi [execution plan](docs/plans/active/home.md). Mở chat mới trong chính folder repository, dùng [prompt phiên 1](docs/prompts/session-1.md); tiếp theo [phiên 2](docs/prompts/session-2.md), [phiên 3](docs/prompts/session-3.md). Nếu đang dở dùng [resume](docs/prompts/resume.md).

Ba phiên là ước lượng theo công việc, không cam kết dung lượng context của model chưa xác định. Mỗi lần một feature, giữ bằng chứng thật và bàn giao khi context sắp hết.

## Tài nguyên do chủ dự án cung cấp sau

- Ảnh/font: [assets.ts](src/content/assets.ts), file thật vào public/assets/.
- Liên kết: [links.ts](src/content/links.ts); href=null cho tới khi có đích thật.
- Ảnh hero, bài viết, sản phẩm, logo/chứng nhận và nội dung policy không được bịa.
- Hướng dẫn đầy đủ: [contracts](docs/contracts.md), [spec Home](docs/design/home.md).

Ảnh [snapshot Home](docs/reference/home-current.png) chỉ là tài liệu tham chiếu; không dùng làm ảnh nền website. Các SVG/logo/link của Create Next App vẫn là scaffold gốc, không phải tài nguyên được duyệt cho Bảo Minh. Google fonts trong layout được thay bằng fallback để build không tải font trước khi chủ dự án cung cấp.

## Git và bảo toàn

Nhánh main chưa có commit, 17 file đã staged khi bắt đầu. Harness không stage/commit/push/deploy; giữ nguyên index. Backups của các file gốc ở artifacts/bootstrap-original/, baseline ở docs/evidence/bootstrap-baseline.json. .agent/ là skill người dùng: không chỉnh sửa, format hoặc lint. Xem [ADR 003](docs/decisions/003-existing-neu-repository.md) và [chỉ mục](docs/index.md).
