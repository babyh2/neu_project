# PRODUCT-04 — QA tích hợp Product và hồi quy Home

- QA: 2026-11-06T18:43:00Z (2026-11-07, Asia/Saigon); branch `main`, HEAD `7b6cef2`; toàn bộ staged/unstaged được giữ, không commit.
- Source snapshot đã xem: `db7590c2307081b09e2fd40c148e74fdf7f39e20175a17060f9b0d12c9c28dd4` từ `docs/evidence/full-check.json`; snapshot là digest working tree theo `docs/testing.md`, không phải commit. Code ứng dụng không sửa trong lượt PRODUCT-04.
- Runtime: Node 24.22.2/npm 11.19.1, Next 16.4.5, React 19.3.0, TS 5.9.3, Tailwind 4.3.4. Chrome headless thật, device scale 1, production `next start` tại `localhost:3000`; fixture dùng dev server `localhost:3100`. Kết quả chẩn đoán chi tiết trong `artifacts/qa-product-results.json` (gitignored); ảnh bằng chứng bền bên dưới.
- Kết luận: PRODUCT-01..04 đạt cấu trúc và tương tác với placeholder. Chưa nghiệm thu hình ảnh cuối, pixel fidelity, business URL, claims hoặc phát hành.

## Ánh xạ tiêu chí

| Feature | Bằng chứng đạt và giới hạn |
| --- | --- |
| PRODUCT-01 | [Báo cáo bước 1](product-01.md) giữ route/hero/shared header/fixture và Home regression. QA này xác nhận lại Product200/Home200, một H1, current Product ngay cả khi `products.href=null`, keyboard menu và không Footer. |
| PRODUCT-02 | [Báo cáo bước 2](product-02.md) giữ dữ liệu và đảo chiều. Chromium hiện có hai H2 profile, ST25 ảnh trái, Séng Cù ảnh phải ở 1440/1024/768; mỗi profile 5 `dt/dd`. Mobile title → ảnh → rows, không cắt chữ. |
| PRODUCT-03 | [Báo cáo bước 3](product-03.md) giữ 5 image/order IDs riêng và CTA nullable. Chromium xác nhận 1440 x card 222/561/900 rồi 392/731 (3+2 giữa), 1024/768 là 2+2+1, 390/320 một cột. 5 CTA pending là `span[aria-disabled=true]`, không link giả hoặc nested anchor. |
| PRODUCT-04: frame và responsive | Header/hero/ST25/Séng Cù/collections đúng thứ tự; không Footer/cart/filter. 5 ảnh toàn trang dưới đây đã xem: không overflow ngang, title/row/CTA không cắt hay đè, ảnh placeholder giữ khung. `documentElement.scrollWidth` lần lượt 1425/1009/753/375/305, bằng vùng hiển thị trừ scrollbar. |
| PRODUCT-04: accessibility | Một H1 chính xác “Discover the character of Vietnamese rice.”; ba H2 (2 hồ sơ, BAO MINH), năm H3 card; placeholder thông tin có `role=img` và tên từ alt registry, hero artwork trang trí ẩn. Focus menu outline solid 3px; Enter mở `aria-expanded=true`, Escape đóng `false`; `aria-current=page` Product ở desktop/mobile dù href null. Tương phản token đo theo WCAG: foreground/nền kem 9.89:1, olive/nền kem 4.51:1, gold-ink/nền kem 5.67:1, placeholder text/nền sáng 5.12:1, nâu/nút 9.14:1, trắng/olive 5.00:1, vàng/nâu 4.79:1. Font/ảnh thật cần đo lại. |
| PRODUCT-04: registry/routes/network | Fixture local SVG + `/products` cho một collection tạo ảnh tải thành công và anchor thật; bốn CTA khác vẫn disabled. Trả null cho placeholder/disabled; ảnh thiếu tạo fallback/disabled. Registry restore đúng SHA-256: `assets.ts` `afdea17fd00c8f8010568d1df980cbdea55f86e4c99b5b9295fb1349e8a1e553`, `links.ts` `333013164168a282e950807c9c26e39e5e7030f36f506f72492a5b624c39f173`. HTTP thực: `/products` và `/` 200; `/products/st25-ruong-ruoi`, `/partners`, `/insights`, `/contact`, `/order`, `/api/private`, `/missing-product04` 404. Lượt Chromium production cuối không có console exception, network failure hoặc request ngoài localhost:3000. |
| PRODUCT-04: Home regression/check | Home [1440](visual/home-product04-1440.png)/[390](visual/home-product04-390.png): 9 vùng tính Header + 7 `main>section` + Footer, một H1, text/section count và ba href `/` như [Home acceptance](home-acceptance.md). Menu Enter/Escape/aria-current Home và focus pass. Chỉ có decorative hero-art vượt hộp nhìn nhưng bị `overflow:hidden`; document không tràn ngang. PRODUCT-04 không sửa shared code nên Home evidence từ PRODUCT-01/03 tiếp tục hợp lệ; lượt này reverify phạm vi header/menu/visual. `npm run check` 11/11 sau khi restore fixture. |

## Ảnh Chromium

| Viewport | Product | Nhận xét |
| --- | --- | --- |
| 1440 | [Toàn trang](visual/product-04-1440.png) | 3+2, desktop đảo chiều, tổng cao khoảng 3454 px kể cả scrollbar so frame 3422 px. |
| 1024 | [Toàn trang](visual/product-04-1024.png) | Hai cột hồ sơ; collections 2+2+1. |
| 768 | [Toàn trang](visual/product-04-768.png) | Menu mobile; hai cột hồ sơ còn đọc được; collections 2+2+1. |
| 390 | [Toàn trang](visual/product-04-390.png) | Stack title/ảnh/rows; 5 cards một cột. |
| 320 | [Toàn trang](visual/product-04-320.png) | Không cắt H1, rows hay OCOP CTA; stack một cột. |

So với [snapshot frame 2003:13](../reference/product-current.png) ở 1440: chiều cao gần (+32 px), các vùng và thứ tự khớp, nhưng thiếu texture giấy, logo thật, chim/lúa/ruộng hero, ảnh hai bao gạo và năm ảnh collection. Font fallback Georgia/Arial/Impact làm shape, line breaks và độ đậm khác thiết kế; profile rows đang trình bày nhãn trên giá trị thay vì cùng hàng. Đây là bố cục placeholder có giới hạn, không phải pixel-perfect. `products.href` và order href vẫn null theo contract, nên menu/CTA hiển thị “Coming soon”.

## Lệnh và kiểm chứng

`npm run doctor` ban đầu báo đúng lỗi với Node hệ thống 20.19.4/npm 11.6.0; chọn runtime pin ở `artifacts/runtime/node-v24.22.2-win-x64` rồi doctor pass. `npm run check` chạy với runtime pin, 11/11 bước pass, có build và smoke production; [machine report](full-check.json) ghi session/command/exit code/duration. `npm run start` phục vụ production browser. CDP Chromium dùng `node artifacts/qa-product.mjs`; fixture dùng `npm run dev -- -p 3100` và `node artifacts/qa-fixture.mjs` (script chẩn đoán gitignored), restore qua `finally`. HTTP route kiểm lại bằng `Invoke-WebRequest`. Sau cập nhật docs/status, full check được chạy lại. Không có assertion hay criteria nào được giảm.

Warning hydration từng thấy trong dev session PRODUCT-03 không xuất hiện ở production Chromium QA này; không có bằng chứng để quy lỗi cho Product code. Theo dõi lại sau khi đưa ảnh/font thật hoặc sửa shared components. Không có request tới domain bên ngoài trong lượt production cuối.

## Cần chủ dự án bổ sung trước phát hành

- Ảnh/logo/texture/artwork có quyền sử dụng, metadata/crop/alt cuối cho 2 profile và 5 collection; không dùng PNG Figma làm asset.
- Font heading/navigation/body và token chính thức; QA lại layout, focus và tương phản khi có font/ảnh thật.
- URL Product navigation, ORDER header, 5 ORDER NOW và đích triển khai thật; Home còn các URL/contact/policy/social/certification trong [Home acceptance](home-acceptance.md).
- Duyệt copy “Distintictive Flavor”, claims organic/địa danh/OCOP, ngôn ngữ EN/SE, mobile spec và chủ đích Product không có Footer.
