# Kiến trúc monolith Next.js

## Stack bắt buộc và hiện trạng

Chủ dự án chốt **Next.js + React + TypeScript**. App Router, TypeScript strict, Tailwind CSS 4 hiện có (CSS bổ sung khi cần); một ứng dụng và một đơn vị triển khai. Phiên bản khai báo ở package.json; resolved versions theo package-lock.json. Không quay về HTML/JS thuần, tách microservice, monorepo hoặc backend riêng.

src/app/layout.tsx là root layout/metadata; page.tsx render Home từ header đến footer (HOME-01..05). src/app/globals.css giữ Tailwind 4 và @theme, có token ước lượng. src/content/types.ts định nghĩa contract; assets.ts và links.ts là typed registries được mọi section Home tiêu thụ. Next.js tự phục vụ /, các route tương lai chưa có trả 404. Không custom HTTP server, API route, DB, Server Action hoặc runtime agent trong sản phẩm.

## Đích triển khai

App page → components/home/HomePage.tsx → section/shared components → content/types. Root layout import globals.css; CSS variables/@theme giữ design tokens, section dùng CSS bổ sung theo bố cục. Nội dung ở content/home.ts, URL chỉ ở registry. Không tạo abstraction cho trang chưa được đặc tả.

Server Components mặc định cho nội dung tĩnh. MobileNavigation là Client Component; AssetImage có thể là client island nhỏ để onError. Không đặt use client ở root/toàn trang chỉ vì menu hoặc ảnh. Props server/client phải serializable. Không document.createElement, innerHTML hoặc createRoot bằng tay; Next quản lý render/hydration.

| Module         | Interface / trách nhiệm                | Input/output và kiểm thử                                     |
| -------------- | -------------------------------------- | ------------------------------------------------------------ |
| Content        | types.ts, assets.ts, links.ts; home.ts | Typed data, không DOM/UI import; contract tests + tsc        |
| Primitives     | AssetImage, ConfiguredLink             | Registry IDs và React children → JSX; null/error/link tests  |
| Home           | HomePage + sections                    | JSX theo design; content + shared components; browser/visual |
| Navigation     | MobileNavigation                       | Client state/keyboard/aria; browser kiểm tra                 |
| Routing/layout | src/app/layout.tsx, page.tsx           | Metadata, shell, route /; production smoke                   |
| Styles         | globals.css + Tailwind utilities       | Responsive, overflow và contrast                             |
| Harness        | scripts/, tests/                       | Exit/report/snapshot; Node local/CI, không import vào app    |

ESLint Next/React/TypeScript chặn app import node:*, scripts/tests/docs. TypeScript strict kiểm tra TS/TSX. Không nested AGENTS khi chưa có quy tắc riêng.

## Mở rộng sau

Trang mới được duyệt mới thêm spec/feature và src/app/<slug>/page.tsx, dùng shared Header/Footer rồi điền href thật. Không route rỗng/fallback Home để giả hoàn thành. Next có thể full-stack nhưng chưa dùng backend ở phạm vi này. Hosting/static export sẽ quyết định sau; hiện build Next mặc định để kiểm chứng, không deploy.

## Khung gốc được giữ

next.config.ts giữ cacheComponents=true, partialPrefetching=true và @tailwindcss/turbopack loader. HOME-01 thay page.tsx/globals.css scaffold bằng giao diện phần đầu; public SVG scaffold vẫn không dùng cho Bảo Minh. Layout bỏ Google font fetch, giữ shell. Không đổi cấu trúc repo hoặc tự nâng TS/React. Xem ADR 003.
