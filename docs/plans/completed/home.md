# Execution plan — Home (đã hoàn tất)

Home được đóng ngày 2026-11-07 theo xác nhận chủ dự án. HOME-01..06 đã passing với bằng chứng QA cấu trúc/placeholder; lịch sử bên dưới không là backlog hiện tại. Cần QA lại khi thêm tài nguyên thật.

Trạng thái chỉ ở [features.json](../features.json). Giữ IDs ổn định. Các file dưới đây là kế hoạch, không phải khẳng định đã có code. Thay danh sách khi có bằng chứng tốt hơn và ghi lý do. Dùng từng feature làm đơn vị kiểm chứng, không scaffold tất cả section rồi đánh dấu xong.

## Bước 0 — HARNESS-01

- Kết quả: fixture chạy, lệnh thật, documentation/schema/report và prompt đủ dùng.
- Phụ thuộc: quy tắc chủ dự án, snapshot Home.
- File thực: package.json/lockfile/.node-version; next.config.ts/tsconfig/eslint.config.mjs; AGENTS/README; docs; scripts; tests; src/app/layout.tsx, src/app/page.tsx và src/app/globals.css.
- Contract: không biểu diễn fixture như Home; chỉ Home có route thực; registry nullable.
- Xác minh: setup, doctor đúng/sai runtime, lint/typecheck/Next build/check/smoke/check-docs và handoff audit.
- Kết thúc: foundation passing với report và snapshot. Rủi ro: máy nhận chưa chọn Node đúng pin; CI remote chưa chạy.

## Bước 1 — HOME-01 (phiên 1)

- Kết quả: thay scaffold page hiện có bằng header + hero qua typed registry; shared React primitives dùng lại được.
- Phụ thuộc: HARNESS-01 passing; đọc product/design/contracts/architecture.
- Tạo src/content/home.ts: typed text Home và ID tham chiếu, có thể bổ sung dần từng feature.
- Tạo src/components/AssetImage.tsx: <AssetImage assetId={...} />, placeholder/error/alt và tỷ lệ container.
- Tạo src/components/ConfiguredLink.tsx: <ConfiguredLink linkId={...}>children</ConfiguredLink>; null không tương tác.
- Tạo src/components/Header.tsx: navigation semantic, logo, ORDER, EN/SE.
- Tạo src/components/MobileNavigation.tsx: Client Component cho menu mobile toggle, Escape và aria-expanded.
- Tạo src/components/home/HomePage.tsx: <HomePage /> lắp phần đã làm theo thứ tự, không xuất section rỗng.
- Tạo src/components/home/Hero.tsx: heading HTML và lớp ảnh trang trí; không CTA.
- Cập nhật src/app/globals.css: design tokens qua CSS variables/@theme Tailwind hiện có; dùng utilities trong TSX, không tạo hệ base/tokens thứ hai.
- Sửa src/app/page.tsx để render HomePage; layout.tsx giữ metadata và import CSS.
- Sửa tests/contracts.test.mjs khi có contract thực; thêm tests UI/fixture phù hợp nếu công cụ có sẵn.
- Giữ: IDs registry, một H1, URL không rải rác; React JSX, TypeScript strict, Server Components mặc định.
- Xác minh: npm run check; browser 1440/390; cấu hình tạm ảnh/link fixture và lỗi ảnh; keyboard menu.
- Kết thúc: report và ảnh ánh xạ mọi tiêu chí HOME-01; nếu thiếu browser thì needs_verification.
- Rủi ro: asset/font chưa có; dùng placeholder/fallback, không sao chép screenshot thành hero.

## Bước 2 — HOME-02 (phiên 1)

- Kết quả: dải số liệu + Our Story dưới hero.
- Phụ thuộc: HOME-01 passing.
- Tạo src/components/home/Stats.tsx: bốn nhóm có semantic list; Story.tsx: ảnh/heading/quote.
- Sửa content/home.ts cho số liệu và nội dung hai đoạn; components/home/HomePage.tsx ghép thứ tự; src/app/globals.css và Tailwind classes responsive.
- Giữ: text/số liệu đúng design, quote tiếng Việt, không CTA Our Story tự thêm.
- Xác minh: check, browser desktop/mobile, so ảnh/heading/line break.
- Kết thúc: HOME-02 passing, bàn giao phiên 1 trong PROGRESS. Rủi ro: chữ dài khi mobile.

## Bước 3 — HOME-03 (phiên 2)

- Kết quả: section sản phẩm thật, ba card không link lồng.
- Phụ thuộc: HOME-02 passing.
- Tạo src/components/home/Products.tsx; chỉ tạo components/Card.tsx nếu có chia sẻ thực với Stories.
- Sửa content/home.ts (3 products), components/home/HomePage.tsx, src/app/globals.css và Tailwind classes.
- Tạo/sửa test contract cho card IDs và clickable/null states khi đã có renderer.
- Giữ: không giá/mua hàng, ảnh/URL từ registry, View all products link products.
- Xác minh: check, browser 1440/390 và keyboard; ảnh và chữ dài trong thẻ không tràn.
- Kết thúc: tiêu chí HOME-03 có report; rủi ro ảnh montage chưa có nên placeholder.

## Bước 4 — HOME-04 (phiên 2)

- Kết quả: vùng trồng và CTA hợp tác.
- Phụ thuộc: HOME-03 passing.
- Tạo src/components/home/Origins.tsx và Business.tsx; cập nhật content/home.ts/components/home/HomePage.tsx/src/app/globals.css và Tailwind classes.
- Giữ: bốn chip là link cấu hình; CONTACT NOW! link contact; không filter/map/form.
- Xác minh: check, browser desktop/mobile, null link trạng thái rõ.
- Kết thúc: HOME-04 passing. Rủi ro: giữ khoảng thở ảnh phải/chữ trái, không copy layout cũ.

## Bước 5 — HOME-05 (phiên 2)

- Kết quả: Stories + footer hoàn thiện cấu trúc trang.
- Phụ thuộc: HOME-04 passing.
- Tạo src/components/home/Stories.tsx; src/components/Footer.tsx dùng lại cho trang sau.
- Sửa content/home.ts, components/home/HomePage.tsx, src/app/globals.css và Tailwind classes và tests liên quan.
- Giữ: policy placeholder trùng nhãn theo snapshot, contact text đúng; không bịa certificate.
- Xác minh: check, browser 1440/390, keyboard; đủ story IDs/social/policy references.
- Kết thúc: HOME-05 passing, PROGRESS chỉ rõ điểm còn thiếu cho QA. Rủi ro: footer desktop nhiều cột.

## Bước 6 — HOME-06 (phiên 3)

- Kết quả: Home tích hợp đủ chín vùng và evidence matrix.
- Phụ thuộc: HOME-05 passing; rà lại bằng chứng các feature trước còn hợp lệ.
- Sửa các file thật bị lỗi từ QA, không tái thiết kế toàn trang hoặc đổi framework.
- Bổ sung tests browser cho hành vi có thật nếu công cụ phù hợp; không dùng regex HTML như bằng chứng visual.
- Tạo docs/evidence/home-acceptance.md và docs/evidence/visual/ ảnh desktop/mobile bền vững.
- Cập nhật tests/next-server.test.mjs để bỏ assertion fixture khi Home thay thế và kiểm tra entry thật.
- Cập nhật README/PROGRESS/features/tech-debt cùng phạm vi đã hoàn thiện; không để doc hiện trạng nói sai.
- Giữ: criteria không bị làm yếu, registry vẫn dễ thay ảnh/URL, các trang sau chưa có UI/route giả.
- Xác minh: check; browser 1440/1024/768/390/320; keyboard, contrast, heading/alt, ảnh error/null/href true/null.
- Kết thúc: mọi tiêu chí HOME-01..06 có evidence hoặc giữ needs_verification rõ lý do.
- Rủi ro: browser không có → không passing; tài nguyên chưa có → chỉ nghiệm thu cấu trúc, không phát hành.

## Khi phiên không đủ context

Dừng ở feature đã kiểm chứng gần nhất. Không chuyển feature đang dở sang passing. Cập nhật PROGRESS với file/bước kế tiếp cụ thể; dùng [resume prompt](../../prompts/resume.md). Không để hai feature active, không đòi đọc lại toàn chat.

## Stack bắt buộc cập nhật

Section là function components .tsx; content/types .ts. page.tsx import HomePage, layout.tsx import CSS/metadata. Không createRoot, document.createElement, custom server, Pages Router hoặc API chưa có nhu cầu. Không use client toàn app. Build/typecheck/lint phải đạt; không ignoreBuildErrors.

## Bảo toàn skeleton và tài nguyên

Không re-scaffold/create-next-app. Giữ cacheComponents/partialPrefetching/Tailwind loader. HOME-01 thay nội dung starter ở page.tsx, tái sử dụng layout/globals; SVG/link Create Next App chỉ là mẫu cũ, không là business assets. Mọi ảnh/font/href Home chờ chủ dự án. Giữ Git index cho tới khi chủ dự án tự stage/commit; không đọc/sửa local skills ngoài phạm vi tác vụ.
