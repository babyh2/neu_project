# Môi trường hiện tại và commands

## Kế thừa repository

Manifest gốc giữ Next 16.4.5, React/React DOM 19.3.0; TypeScript ^5, ESLint ^9, Tailwind ^4 và @tailwindcss/turbopack ^4. Lockfile thực tế: TS 5.9.3, ESLint 9.39.5, Tailwind/Turbopack adapter 4.3.4. Không nâng React hoặc TS theo bộ harness ngoài repo trước đây. Prettier 3.9.10 là dependency development bổ sung. Manifest mô tả range, lockfile khóa resolved versions; báo cáo ghi môi trường đã kiểm chứng.

Runtime tái lập cho harness: Node 24.22.2/npm 11.19.1, .node-version/.npmrc/packageManager. Máy mặc định hiện Node 20.19.4/npm 11.6.0; không dùng mặc định đó để chạy native TypeScript registry tests của harness. Chọn runtime bằng manager hoặc distribution chính thức; runtime portable hiện có tại artifacts/runtime/node-v24.22.2-win-x64 trên máy này (gitignored, không đảm bảo máy khác). Không thay Node toàn hệ thống.

PowerShell ví dụ: $env:PATH='C:\tools\node-v24.22.2-win-x64;' + $env:PATH; đường dẫn chỉ là ví dụ. Next minimum Node từ bundled docs là 20.9 nhưng test harness dùng pin 24.22.2 để tái lập. macOS/Linux chọn cùng pin.

| Command                       | Hành vi                                                                                       |
| ----------------------------- | --------------------------------------------------------------------------------------------- |
| npm run setup                 | Doctor rồi npm ci; chỉ npm quản lý node_modules, không xóa source                             |
| npm run doctor                | Kiểm tra runtime/npm exact, config và lockfile; sai trả exit 1                                |
| npm run dev                   | Lệnh Next dev gốc, mặc định localhost:3000, HMR                                               |
| npm run build                 | Production build bằng next.config.ts gốc, không deploy                                        |
| npm run start                 | Next production sau build, mặc định cổng 3000                                                 |
| npm run lint                  | ESLint Next/TS cho app và harness, bỏ local skills                                            |
| npm run typecheck             | next typegen rồi tsc --noEmit với strict có sẵn                                               |
| npm run check-fast            | Doctor, npm dependency tree, format, docs/schema, harness syntax, lint, types, unit/contracts |
| npm run check                 | check-fast + production build + HTTP smoke trên Next start cổng tạm                           |
| npm run smoke / npm test      | Có production build trước khi chạy vì có HTTP smoke                                           |
| npm run check-docs            | Nội bộ file links, AGENTS/PROGRESS limits, feature schema/reference/evidence                  |
| npm run format / format:check | Source Home và harness quản lý; không format .agent hoặc artifacts                            |
| npm run snapshot              | SHA-256 source/config/yêu cầu, độc lập với trạng thái staged                                  |

Next nạp .env.local; .env.example không chứa secrets. Check runner tắt telemetry. Muốn đổi port: npm run dev -- --hostname 127.0.0.1 --port 3001. Không cần ảnh/font/href thật để kiểm tra harness. Layout dùng system fallback, không next/font/google; khi có font thật tích hợp next/font/local.

TSConfig giữ settings và aliases, chỉ thu hẹp include vào app/Next config để không typecheck các dự án mẫu bên trong .agent. ESLint/formatter/docs scan/snapshot không đọc local skills. Tailwind tokens dùng src/app/globals.css và @theme hiện có; không dựng hệ token CSS thuần song song.

Mỗi check step tối đa 60s, build 180s, smoke 90s, không retry. Report có session/command/exit/duration/snapshot; logs tạm artifacts/, bằng chứng bền docs/evidence/. Trên Windows phải dừng đúng dev server dự án trước npm ci nếu gặp EBUSY; không kill tất cả Node hoặc xóa source.

## CI và nguồn chính thức

Origin hiện là GitHub, .github/workflows/check.yml dùng cùng setup/check và không deploy. Đã có commit; chưa xác minh CI run từ xa, YAML tồn tại chưa chứng minh CI đã chạy.

Ưu tiên đọc docs đúng version trong node_modules/next/dist/docs/ theo AGENTS: installation.md, TypeScript, cacheComponents và partialPrefetching. Đã đọc các hướng dẫn này khi tích hợp, giữ nguyên hai flags cache đúng cặp và Tailwind loader. Tham khảo [Next installation](https://nextjs.org/docs/app/getting-started/installation), [TypeScript](https://nextjs.org/docs/app/api-reference/config/typescript), [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci).
