# Kiểm chứng và quy tắc bằng chứng

Scope mới ngày2026-11-11 theo [ADR007](decisions/007-languages-contact.md): dùng `node scripts/languages-contact-e2e.mjs` sau build để kiểm6routes×5locales×5viewports, native dropdown keyboard, metadata/alt/ARIA/placeholder, Partner và Contact demo, lưu duy nhất locale, và Chrome zoom thật200% trong profile tách biệt. Default chạy toàn ma trận; E2E_WIDTHS/E2E_ROUTES/E2E_NAME chỉ phục vụ chẩn đoán, report rút gọn không thay full matrix. No-submit/no-map/EN-SE phía dưới là baseline lịch sử trong scope đã thay. Bản đồ là iframe nguyên nguồn owner cấp; ảnh QA có viewport map riêng do Chrome không luôn vẽ iframe ngoài viewport trong full-page screenshot.

## Baseline đang có

Prettier; ESLint Next/React/TypeScript; TypeScript strict; Next production build; harness node --check; docs links/limits; feature schema (custom executable validator); registry contracts; feature-validator negative tests; HTTP smoke thật trên Next start sau build. Các kiểm tra này là automated baseline; Home và Product có QA browser riêng với placeholder tại [Home acceptance](evidence/home-acceptance.md) và [Product acceptance](evidence/product-acceptance.md).

scripts/feature-state.mjs là schema thực thi: kiểm tra field/type/enum bắt buộc, ID trùng, reference thiếu, dependency cycle, một active, phụ thuộc passing trước active/passing, blocker và cấu trúc evidence. Test âm bảo đảm dữ liệu sai bị từ chối. Đây không phải JSON Schema engine đa dụng; chỉ kiểm tra contract feature state của repo.

## Bằng chứng không phụ thuộc Git

`npm run check` tạo docs/evidence/full-check.json với snapshot.digest và entries SHA-256. Snapshot bao gồm code/config/docs/ảnh tham chiếu và tiêu chí feature. Loại trừ node_modules, artifacts, .git, .next, out, tsbuildinfo, next-env.d.ts, .env bí mật, evidence, progress/session notes; .env.example vẫn tính; trong features.json chỉ loại status/evidence/blocker để tránh hash tự tham chiếu. Mọi thay đổi tiêu chí vẫn đổi snapshot. Không diễn giải snapshot là commit.

Evidence entry trong feature: path file có thật, checked_at ISO, snapshot digest 64 ký tự, result giải thích phạm vi. Với visual, tạo report Markdown ở docs/evidence/ có bảng viewport/kết quả và trỏ đến ảnh; ghi snapshot của source đã xem. Có thể chuyển passing khi đang dùng cùng trạng thái kiểm tra; không yêu cầu snapshot cũ bằng digest hiện tại cho mọi feature độc lập. Agent phải đánh giá thay đổi liên quan và invalidate bằng chứng tương ứng. Validator không tự chứng minh nhận xét visual đúng.

## Browser QA cho trang đã có code

- Bổ sung test cho contract/behavior thật: link null vs link thật, ảnh null/error, cấu trúc section và menu mobile.
- Kiểm tra browser ở 1440, 1024, 768, 390, 320 px. 1440 đối chiếu snapshot Figma.
- Ảnh QA lưu artifacts/ nếu chỉ dùng chẩn đoán; ảnh chứng minh passing phải giữ bền ở docs/evidence/visual/ hoặc nơi bằng chứng truy cập được, không chỉ trỏ thư mục đã gitignore.
- Kiểm tra không overflow ngang, chữ không che hình/nút, layout đúng thứ tự, card/ảnh giữ tỷ lệ.
- Keyboard: tab/focus-visible, nav mở/đóng và Escape; một H1, heading có thứ bậc; alt và aria cho placeholder đúng.
- Màu chữ/nền đo tương phản: tối thiểu 4.5:1 cho chữ thường, 3:1 chữ lớn; nếu màu lấy từ ảnh không đạt, ghi khác biệt và điều chỉnh token có lý do.
- Thay tạm một ảnh và một URL bằng fixture được kiểm soát để xác minh registry được tiêu thụ. Sau test trả cấu hình mẫu về null; không ghi URL demo thành production.
- URL nội bộ đã cấu hình phải có trang thật; route reserved chưa có vẫn 404. Không dùng 404 như nghiệm thu link hoạt động.
- Không tải ảnh ngoài hoặc giả nội dung chứng nhận; placeholder phải trung tính, có nhãn thiếu khi cần.

## Gate theo feature

Mỗi tiêu chí trong features.json cần chứng cứ riêng hoặc một report ánh xạ nhiều tiêu chí. check toàn bộ đạt vẫn chưa đủ cho HOME-* hoặc PRODUCT-* nếu chưa xem browser. Nếu browser không có, ghi needs_verification và bước kiểm tra còn thiếu, không passing. Không cài dịch vụ browser hoặc dependencies lớn tự ý chỉ để làm đẹp báo cáo; dùng browser sẵn có hoặc bổ sung test tool có lý do rõ.

## Bài kiểm tra bàn giao

Mở repo như phiên mới, chỉ đọc AGENTS → README → PROGRESS → feature/plan liên quan. Phải trả lời được: sản phẩm là gì, fixture khác Home ở đâu, command nào chạy được, file nào sửa đầu tiên, contract giữ gì, tiêu chí nào còn thiếu và hành động tiếp theo. Kết quả lượt harness lưu [handoff audit](evidence/handoff-audit.md).

## Product và regression gate

Theo [Product plan](plans/active/product.md), smoke `/products` trả 200, Home trả 200 và private/missing trả 404. `tests/product-contracts.test.mjs` nằm trong contract-tests của `scripts/check.mjs`; không để test mới ngoài full check. HARNESS-02 đã mở rộng schema PRODUCT mà không đổi status enum.

Product visual:5 viewports,2profiles×5rows,5cards/CTA states, grid3+2; no-footer là baseline lịch sử, được PRODUCT-05 thay theo ADR005. Shared refactor cần Home1440/390 + keyboard/text/sectioncount. Chỉ invalidate bằng chứng Home liên quan đến thay đổi code có ảnh hưởng; docs/snapshot đổi mà src không đổi không tự phủ nhận QA trước.

## Gate footer/Rice Origins

Theo [plan mới](plans/active/footer-origins.md): PRODUCT-05 đổi assertion no-footer cùng implementation thành parity/đúng một footer sau main với Home; giữ tất cả kiểm tra cũ khác. ORIGINS-01 tạo contract test mới và thêm vào explicit list scripts/check.mjs, smoke route200 và giữ private/missing/detail404. Không thêm smoke luôn pass cho route chưa có ở lượt harness.

ORIGINS-04 cần browser1440/1024/768/390/320, zoom200%, keyboard/menu/Escape/aria-current đúng (không có Rice Origins nav item), headings/alt/focus/contrast; map/card/factors và Footer không cắt hoặc overflow. Baseline tĩnh không kiểm tabs giả. Product/Home regression1440/390 và footer parity; fixture local src true/null/error và footer href true/null có hash backup/restore byte-for-byte. Report phải ánh xạ criteria, snapshot/time, ảnh bền, lệnh/exit/log; automated pass không chứng minh visual. Chưa browser → needs_verification. Thay shared footer/data làm HOME-05/06 hoặc Product QA mất hiệu lực phải ghi phạm vi và reverify; chỉ đổi docs/schema không tự invalidate UI.

## Nghiệm thu ba trang cuối và toàn sáu page

[Plan](plans/active/remaining-pages.md), [contract](remaining-pages-implementation.md), [ADR006](decisions/006-remaining-pages-harness.md) mở phạm vi local demo form, không backend. Mỗi gate -00 phải có Figma high-fidelity context+screenshot thật; XML không chứng minh màu/crop/interactions. Quota còn lỗi giữ blocked, không miễn gate để UI passing.

### Ma trận SITE-01 bắt buộc

| Đối tượng       | Automated khi đã implement                                           | Browser/evidence                                                                                                     |
| --------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| / Home          | 200, metadata/H1/copy/sections cũ giữ                                | 1440/1024/768/390/320, hero/9vùng/menu/footer regression                                                             |
| /products       | 200,2profiles×5rows,5collections,1footer sau main                    | 5viewports, desktop3+2, CTA states và shared footer parity                                                           |
| /rice-origins   | 200,H1,3regions+3factors                                             | 5viewports, map illustration fallback/reading order, no fake selector                                                |
| /partners       | 200,H1,3capabilities+4models+4steps+3buyer cards,9fields             | 5viewports, form empty→errors→correct→demo, keyboard/select/focus/no network                                         |
| /insights       | 200,H1,featured riêng+6cards                                         | 5viewports, featured/grid3×2→stack, long text/CTA/asset states                                                       |
| /contact        | 200,H1/contact copy/4fields                                          | 5viewports, contact long text/labels/no-submit, no invented map/button                                               |
| Missing/private | article/region/product detail chưa duyệt và private files404         | Không redirect giả về listing hoặc link href="#"/javascript:                                                         |
| Shared chrome   | Một header/main/footer mỗi page, Footer ngoài main, same data/markup | Header/logo/nav/languages/order/footer parity ở cùng viewport; active page đúng, Origins không đánh Home/Product sai |

SITE-01 cần **6×5=30** tổ hợp page/viewport, screenshots bền và kết quả riêng; zoom200% kiểm trên cả6page ở desktop/viewport phù hợp, không coi screenshot matrix tự chứng minh zoom. Mỗi page kiểm headings/alt/current/menu/Escape/tab order/focus visible không che/contrast normal4.5:1,large3:1 và keyboard native controls. Nếu browser unavailable ghi chưa kiểm, không passing.

### Fixtures và hành vi form

- Ảnh true/null/error theo các slot khác hành vi, CTA/href true/null của registry; fixture local kiểm soát được, backup và restore bytes/hash. Không bật registry thật hoặc bịa đích. Giữ logs/artifacts không chứa dữ liệu cá nhân.
- Partner required6/optional3, whitespace/email invalid → aria errors/first invalid focus → sửa → demo-only result; Enter không GET/navigation, browser Network không request submit/API/email/CRM; reload không persist dữ liệu. Không dùng thông tin thật để thử.
- Contact4controls accessible labels/input types, Enter không gửi hoặc đưa dữ liệu vào URL; không submit tự thêm từ suy đoán. No storage và notice demo phải được xem.
- Contract tests page mới phải thêm vào explicit list scripts/check.mjs khi file/module tồn tại. Full runner hiện tại không import module chưa code. Không source-regex test thay browser interaction.

### Báo cáo cuối

docs/evidence/site-acceptance.md phải có: runtime/browser/version/commit+snapshot/time; row per-page/per-criterion với pass/fail/blocked, viewport/image path, commands/exit/log; desktop Figma comparison và khác biệt có chủ đích; fixture backup/restore hashes/no-network observations; invalidation/reverification phạm vi shared; danh sách src/href/font/copy còn pending và release limitation. Không dùng build-pass để gọi tất cả product features passing.

Nếu shared code đổi trong lúc QA, snapshot cũ chỉ cho phạm vi cũ; chuyển needs_verification chuỗi phụ thuộc rồi verify lại theo dependency order. Không thay acceptance criteria để chữa lỗi trừ scope change chủ dự án có ADR/evidence trace. SOURCE đang thay đổi từ phiên khác phải ghi rõ; không sửa/format nguồn người dùng chỉ để full check xanh trong lượt harness.
