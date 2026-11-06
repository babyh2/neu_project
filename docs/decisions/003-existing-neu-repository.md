# ADR 003 — tích hợp vào neu_project hiện có

Ngày 2026-11-06, áp dụng theo yêu cầu dùng C:\BaiTap\NEU\neu_project.

Repository có Git main, origin GitHub, chưa HEAD; 17 file staged và .agent untracked. Giữ nguyên Git index, không commit/stage/deploy. Baseline build Next gốc đã đạt trên Node 24.22.2 trước khi chỉnh. Backups gốc ở artifacts/bootstrap-original; baseline hashes trong docs/evidence/bootstrap-baseline.json.

Kế thừa Next 16.4.5/React 19.3.0/TypeScript 5/Tailwind 4, Next config caching/partial prefetching/Turbopack và aliases. Không thay bằng CSS thuần hoặc nâng theo bộ harness rời. Chỉ thêm Prettier và test/scripts/docs/typed registries; pin Node/npm cho harness, giữ resolved app dependencies từ lockfile.

Giữ page.tsx/globals.css/public SVG là scaffold; chưa code Home. Layout chỉ bỏ Google font fetch, dùng fallback trong khi đợi font thật. TS includes thu hẹp để không kéo skill projects vào app build; thêm allowImportingTsExtensions cho native registry tests. .agent không thuộc phạm vi công cụ hoặc snapshot. Nội dung/ảnh/href thật tiếp tục chờ chủ dự án, không dùng SVG Next/Vercel như thương hiệu Bảo Minh.

Ba phiên triển khai giữ nguyên dependency feature, cập nhật file-level plan theo Tailwind/globals.css thực tế. Chưa chọn hosting/backend/API. Một monolith, Server Components mặc định, client islands nhỏ cho tương tác.
