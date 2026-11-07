# PARTNER-01 — route, hero và ba capabilities

Phạm vi: `/partners`, `PartnerPage`, `PartnerHero`, `PartnerCapabilities`, typed content, CSS scoped và `requestQuote` nullable. Không models/supply/buyer/form hoặc stub. Dùng lại [gate Partner](partner-00.md), [spec](../design/partner.md), [context lưu](../reference/partner-design-context.txt) và [PNG Figma](../reference/partner-current.png); không gọi Figma lại, không dùng screenshot làm UI.

HEAD `6cbb740a7e9d7da2cfeece3af74495344179c30a`; source snapshot `60137c23bd005f097fc2dd20f0b36ebd6876a9c39ecf9fb69fc754a55e5e87dc`. Thời điểm UTC thật nằm trong các report JSON dưới đây; phiên ngày 2026-11-07 Asia/Saigon. Node24.22.2/npm11.19.1. Browser Chrome headless cục bộ, version đầy đủ trong [browser report](partner-01-browser.json). Browser connector báo host unavailable; QA dùng runner local qua Chrome DevTools Protocol, không cài dependency hoặc điều khiển browser profile của người dùng.

## Mapping acceptance criteria

| Criterion PARTNER-01 | Evidence và kết quả |
| --- | --- |
| Route200/title/một H1/eyebrow/description/ba capabilities, không section stub | Production HTTP smoke kiểm `/partners`200, title `Partners \| Bao Minh`, một H1 qua ba span, đúng copy và order3articles, đúng2sections. Contract test kiểm exact copy, IDs và nullable destination. Browser kiểm H1 text hoàn chỉnh, headings/reading order/AX và copy. Không form/models/supply/buyer trong DOM. |
| Header active partners/Footer chung đúng1; registry cũ giữ nguyên | `Header activeLinkId="partners"`, main→Footer cùng primitives hiện có. Browser xác nhận một header/main/footer, Footer ngoài main, current PARTNERS ở desktop/menu. Chỉ thêm requestQuote `{href:null,reservedPath:null}`; partners.href vẫn null. Header/logo/Footer/AssetImage/ConfiguredLink/siteContent và globals giữ nguyên. [Preservation](partner-01-preservation.json) và regression markup/geometry xác nhận phạm vi. |
| Explicit contract runner/HTTP tests/full check/browser/fixture/regression | Thêm partner-contracts vào list thật của scripts/check.mjs. Thay `/partners`404 bằng200 assertions và giữ missing/private tests; thêm `/partners/missing`, `/partner`, `/insights`, `/contact`404. [Baseline full](partner-01-baseline.json), [full check cuối](partner-01-check.json), [browser](partner-01-browser.json), [fixtures](partner-01-fixture.json), [manifest PNG](partner-01-visual-manifest.json). |

## Browser và đối chiếu visual

| Viewport | Quan sát trực tiếp và kiểm DOM |
| --- | --- |
| [1440](visual/partner-01-1440.png) | Hero olive, H1 trắng3dòng, quote vàng/brown chữ rõ với Coming soon; why-work nền giấy fallback, cards3cột nâu/viền vàng/số01–03. Đã mở ảnh; không overflow hoặc clipping. |
| [390](visual/partner-01-390.png) | Heading wrap tự nhiên, intro rồi cards1cột, Footer sau nội dung; đọc đủ cả ba descriptions. Đã mở ảnh, không overflow/cắt. |
| [768](visual/partner-01-768.png) và [320](visual/partner-01-320.png) | Kiểm bổ sung: intro/cards stack, heading/card titles wrap, không overflow, chữ không đè/cắt. Đã mở cả hai ảnh. Không thay cho full matrix/zoom ở PARTNER-04. |
| [Menu390](visual/partner-01-menu-390.png) | Tab tới toggle, Enter mở, aria-expanded/controls/current đúng; Escape đóng và giữ focus toggle. Đã mở ảnh menu. |
| [Focus1440](visual/partner-01-focus-1440.png) / [390](visual/partner-01-focus-390.png) | Focus-visible3px; Tab bỏ qua quote null. Desktop đi brand→HOME→footer-brand, mobile brand→menu. Native Enter/char event được phát đầy đủ trong test keyboard. |

Đối chiếu phần được giao với frame2004:100: cùng hero olive không artwork, H1 ba dòng desktop, copy/CTA, why-work title/intro và3cards đúng thứ tự. Hero cao630px sau Header90px, kết thúc y720 như reference. Khác có chủ đích: dùng tokens hiện có (`--olive`, `--foreground`, `--gold`) và fallback Georgia/Arial/Arial Narrow vì owner fonts chưa cấp; H2 desktop wrap3dòng thay2, body16px/line-height1.55 làm cards cao hơn reference; không ép tọa độ hoặc chiều cao để cắt text. Nền paper chưa có src nên dùng background fallback; Footer theo Home, không dựng lại Footer Figma. Footer xuất hiện ngay sau capabilities vì các section tiếp theo chưa được giao. CTA chữ brown trên gold và badge Coming soon thay white/gold nhỏ của prototype để đọc rõ và phản ánh href null. Không claim pixel-perfect.

Màu tính từ styles thực trong browser: white/olive cho hero, white/brown cho card body, gold/brown cho card title và brown/gold cho quote; [preservation report](partner-01-preservation.json) lưu ratios và thresholds. Card number decorative/aria-hidden; H1→H2→H3, texture decorative, logo/certification fallback có accessible label. Skill UI/UX chỉ tra `keyboard focus visible`, áp dụng guidance Focus States, không thay tokens/design theo palette chung.

## Tài nguyên và fixtures

Sáu cases =3states×1440/390 trong [fixture report](partner-01-fixture.json): brandLogo (Header+Footer), paperTexture, certification1/2 và requestQuote. SVG local ghi rõ LOCAL QA FIXTURE, chỉ thử resource plumbing; không phải logo/chứng nhận thật. Không body image ID mới hoặc download. Backups tại artifacts/partner01/assets.ts và links.ts; report ghi SHA-256 và Buffer byte equality sau restore, SVG tạm đã xóa.

- Null/error:5wrappers giữ geometry phù hợp,4informative placeholders có labels và texture decorative; quote span aria-disabled, không href/tab stop. Error390 lần đầu chưa cuộn tới lazy Footer nên assertion bắt ảnh chưa load; [kết quả đầu](partner-01-fixture-initial.json) giữ nguyên. Runner cuộn đến Footer để kích hoạt lazy images, kiểm fallback rồi chụp lại cả2error cases. Không sửa assertion hoặc UI để che lỗi.
- True: cả5images load src local qua registry; [ảnh390](visual/partner-01-fixture-true-390.png) đã mở xem. Texture test chứa đường chéo lớn theo neutral fixture, không là thiết kế publication. CTA thành link `/products`, Tab focus-visible3px và Enter tới Product title/path đúng ở cả2widths; [focus fixture1440](visual/partner-01-fixture-focus-1440.png) đã mở xem. Restore đưa href về null. Không gửi dữ liệu/form hoặc request ngoài origin.
- [Error390](visual/partner-01-fixture-error-390.png) đã mở xem, fallback đúng sau load failure. Fixtures chạy dev/HMR, có Next dev indicator; page acceptance và regression chạy production. Screenshot content có thể loại scrollbar15px, kích thước PNG thật lưu manifest.

## Regression, checks và preservation

[Baseline browser](partner-01-before-browser.json) lưu Home/Product/Rice Origins1440/390 trước implementation. [Browser cuối](partner-01-browser.json) so6cases: header/main/footer markup SHA-256 và bounding boxes bằng baseline, không overflow. Footer markup của Partner đồng nhất Home qua HTTP; cùng primitives/registry data. Shared modules/globals/config/deps/aliases không sửa; thêm registry ID chưa được các page cũ tiêu thụ không đổi hành vi cũ, nên không invalidate QA trước. Evidence snapshot cũ tiếp tục có giá trị trong phạm vi cũ.

Doctor exit0; baseline full11/11. Full sau implementation đạt; browser phát hiện CSS module không có rendered styles qua loader hiện tại, đã thay bằng CSS scoped `.partner-page` theo contract, giữ config nguyên; build/check và browser chạy lại sau sửa. Hai lỗi assertion của runner đầu là giả định scrollbar phải bằng viewport và bỏ sót HOME anchor, đã sửa theo DOM thật, không nới no-overflow requirement. Keyboard runner ban đầu thiếu char event cho Enter, đã bổ sung và reverify. Final production browser không runtime exceptions hoặc requests ngoài origin.

Rà diff theo baseline của phiên, giữ thay đổi cũ của người dùng. [Preservation](partner-01-preservation.json) ghi HEAD/index hash, allowed delta và source snapshot; report full-check dùng chung được backup/restore, kết quả mới giữ riêng. Không stage/commit/push/deploy. Không sửa .agent hoặc deps/config/cache settings.

Lượt [check trước khi chốt report](partner-01-check-initial.json) exit1 ở docs vì các file preservation/check/manifest chưa được tạo sau khi script báo delta tự sinh next-env.d.ts từ dev. Production build đã đưa file generated về baseline; tạo đủ reports rồi chạy lại full check, không bỏ docs assertions hoặc sửa config.

PARTNER-01 nghiệm thu cấu trúc với placeholder khi checks/browser/restore hoàn tất; tài nguyên font/ảnh/URL thật, copy typo Adevelopment/started/driver và claims cần owner xác minh. PARTNER-02 vẫn not_started; khi được giao tiếp tục [prompt](../prompts/remaining-pages/partner-02.md), chỉ models4/supply4/buyer3. Chưa production-ready.

Chốt PARTNER-01 passing cấu trúc placeholder lúc 2026-11-07T01:29:56.620Z; full check11/11 exit0, source snapshot không đổi so với browser/fixtures. PARTNER-02 vẫn not_started.
