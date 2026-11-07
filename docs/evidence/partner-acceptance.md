# PARTNER-04 — nghiệm thu tích hợp Partner

- Kiểm tra ngày 2026-11-07, Asia/Saigon; thời điểm UTC thực trong từng JSON. HEAD `6cbb740`; working tree kế thừa thay đổi chưa commit. Source snapshot `9c6c4794bd3a8a6ad7d541ee96aff38e80d960d7179ed971ca58f4434df36e3d`.
- Kết luận: **passing trong phạm vi cấu trúc placeholder và form demo local**. Tài nguyên/copy/href còn chờ chủ dự án; không claim gửi inquiry thật, pixel match hoặc production-ready.
- Runtime Node24.22.2/npm11.19.1, Next16.4.5 production; Chrome156.0.8078.80, desktop emulation. Đã đọc reference/context Partner lưu, [spec](../design/partner.md), plan/ADR006/contracts và skill UI/UX local; không gọi lại Figma.

## Mapping PARTNER-00..03

| Feature | Reverification và bằng chứng |
| --- | --- |
| PARTNER-00 | Reference frame2004:100/context/PNG đã lưu và [gate](partner-00.md) passing; đã mở ảnh và so desktop. Typography/asset slots/copy/mobile assumptions tiếp tục theo spec; không lấy ảnh screenshot làm UI. |
| PARTNER-01 | Route200/title/H1/3capabilities/CTA disabled và shared chrome ở5viewport; AX H1 đọc đúng tại từng viewport sau fix bên dưới. Fixture logo/texture/certification và quote true/null/error, keyboard menu,6regression case, HTTP smoke/full check. [Browser](partner-04-browser.json), [fixtures](partner-04-fixture.json), [check](partner-04-check.json). |
| PARTNER-02 | 4models,4steps,3buyer cards, heading/order/copy/disclaimer và responsive ở5viewport; full contract/HTTP tests vẫn đạt. Section markup trước đó giữ nguyên sau loại trừ duy nhất aria-label H1; [browser](partner-04-browser.json), [ảnh](partner-04-visual-manifest.json), [report trước](partner-02.md). Các cards tĩnh, arrows trang trí và semantic list giữ nguyên. |
| PARTNER-03 | Đủ9fields/6required, labels/native selects, empty/whitespace/email invalid → focus/error → sửa → demo → sửa/resubmit ở cả5viewport bằng dữ liệu giả. Không submit request/query/storage; reload mất draft. [Browser form](partner-04-form-browser.json), [report trước](partner-03.md). Implementation form không đổi. |

## Mapping PARTNER-04

| Criterion | Kết quả |
| --- | --- |
| Reference1440, toàn sections/form/chrome và assumptions | PASS. Đã mở ảnh reference và35 section/footer PNG trên5viewport; [manifest](partner-04-visual-manifest.json) có đường dẫn/hash/kích thước. Sáu sections đúng thứ tự; header/logo/Footer dùng chung. Placeholder, fonts, typo và mobile assumptions ghi dưới đây. |
| 1440/1024/768/390/320 + zoom200%, headings/alt/focus/menu/Escape/current/contrast/labels/validation/CTA | PASS trong phạm vi Chrome đã kiểm. [Browser matrix](partner-04-browser.json) có DOM/AX, contrast, menu và screenshot mapping; [form](partner-04-form-browser.json) kiểm keyboard/Enter/native selects/textarea/no request; [contrast chrome](partner-04-chrome-contrast.json). Main text đo tối thiểu4.7904:1, header/footer tối thiểu5.0019:1. Thông tin ảnh null có accessible placeholder;3texture decorative ẩn. CTA null disabled không href. 768/390/320 menu mở bằng Enter, current PARTNERS, Escape đóng/trả focus. |
| 200% và screenshot | Chrome UI thật hiển thị **200%** tại localhost; đã xem hero, footer và submit form rỗng, inline error/focus đầu tiên. Zoom Chrome trả 100%. [Biên bản](partner-04-actual-zoom.json). Ảnh cửa sổ thực được xem trong cuộc hội thoại, CUA không lưu file; ảnh bền bổ sung được chụp bằng headless Chrome với viewport720×450 CSS/DPR2 tương đương bố cục1440×900 ở200%, [7ảnh](partner-04-zoom.json). Không diễn đạt ảnh emulation là ảnh Chrome UI thật. |
| Fixture/route/regression/full check | PASS. Neutral SVG local null/true/error×1440/390 cho logo, paper texture, hai slot chứng nhận; quote href true tạm `/products`, null disabled; Enter theo link nội bộ. Fixture xóa, assets/links restore Buffer/SHA-256. [Fixture](partner-04-fixture.json), [preservation](partner-04-preservation.json). `/`, `/products`, `/rice-origins`, `/partners`200; detail/private/unimplemented routes được kiểm404. Home/Product/Origins ×1440/390 khớp markup/geometry baseline [browser](partner-04-browser.json). Full check11/11: [check](partner-04-check.json). |

## Sửa lỗi và reverify chuỗi

Trước sửa, AX tree tại390/320 đọc H1 thành `Your partner forVietnamese specialtyrice`: CSS responsive làm ranh giới span không còn khoảng trắng trong tên accessibility. Chỉ thêm `aria-label={hero.heading}` vào [PartnerHero](../../src/components/partner/PartnerHero.tsx); visual/copy không đổi. Thêm HTTP smoke assertion trong [next-server.test.mjs](../../tests/next-server.test.mjs). Hai file này là toàn bộ source/test thay đổi so với đầu phiên; không đổi shared Header/Footer/globals/config/deps/registries. PARTNER-01..04 được chuyển `needs_verification`, sau đó reverify theo thứ tự bằng full check, AX 5viewport, section/form parity, fixture và previous-page regression; evidence mới được nối vào từng feature. Các dependency khác không bị invalidated.

## Visual, giới hạn và nguồn chờ

Desktop so reference: hero olive, ba capability cards nâu, bốn model cards trắng/olive, supply bốn bước, ba buyer cards và form nền giấy/panel beige đúng cấu trúc. Shared Footer theo ADR005 thay phần footer tham khảo. Fallback Georgia/Arial/Impact, shared tokens, body16px và controls48px làm geometry/wrapping khác Figma; ảnh logo/texture/chứng nhận/font thật chưa cấp. 768 models2×2, buyers2+1;390/320 một cột. 1024 nhãn gốc dài `Supermarrket` tự ngắt giữa từ nhưng không bị cắt/tràn; single-line input/select có thể cuộn hoặc cắt placeholder dài theo native control. Không sửa copy typo/claims hoặc bịa resources/URLs; owner cần duyệt.

Các assertion document width và phần tử section không vượt viewport; labels/errors/focus được xem. AX tree và role/label đã kiểm nhưng không phải screen reader/device mobile thật. Chrome zoom UI thực được xem ở cửa sổ máy hiện có; ảnh bền zoom khác là emulation ghi rõ. Điều này không chứng minh mọi thiết bị, font hoặc tài nguyên tương lai.

## Commands và fixture

- `npm run doctor` exit0; baseline `npm run check` exit0/11steps [baseline](partner-04-baseline.json). Final `npm run check` exit0/11steps [check](partner-04-check.json), gồm lint/types/contract/production build/HTTP smoke; logs/session/duration trong JSON.
- `node artifacts/partner04/qa.mjs` exit0: production browser matrix, AX/menu/Escape, route +6regression; `node artifacts/partner04/form.mjs` exit0:5viewport invalid/correct/resubmit, no submit network/persist; `node artifacts/partner04/zoom.mjs` exit0: reflow equivalent/error focus; `node artifacts/partner04/contrast.mjs` exit0: chrome contrast.
- `node artifacts/partner04/fixtures.mjs` exit0:6fixture cases, dev server; SVG trung tính chỉ cho QA, đã xóa. Snapshot fixture `ad353c...` cũ hơn final do sau fixture chỉ thêm HTTP assertion; source app giống snapshot cuối. Lần fixture đầu phát hiện lazy images chưa cuộn vào viewport; đã sửa harness chờ ảnh load/fallback rồi chạy đủ6 trường hợp, không hạ assertion.
- Fixture form `Fixture Rice Ltd`, `Demo Buyer`, `demo+rice@example.test` là dữ liệu giả. Không HTTP submit/GET-query/CRM/email/storage, reload xóa draft.
- Registry bytes bằng backup `artifacts/partner04/assets.ts.backup` và `links.ts.backup`; hashes trong [preservation](partner-04-preservation.json). Git index unchanged; không stage/commit/push/deploy. Evidence trỏ source snapshot và UTC thực; scripts/logs/backups ở artifacts/partner04.

## Handoff

PARTNER-04 hoàn tất QA placeholder sau reverify PARTNER-01..03. INSIGHT-01 chỉ triển khai khi được giao và sau khi kiểm dependency/working tree; không mở Contact/SITE-01 trong phiên này. Resources, claims, copy và release vẫn chờ owner.

Full check cuối sau cập nhật state: 2026-11-07T04:56:50.816Z, session `2026-11-07T04-56-26-459Z-full`, 24357ms; snapshot không đổi. Fixture SVG có backup tái tạo đúng literal/hash trong fixture JSON.
