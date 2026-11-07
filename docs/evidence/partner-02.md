# PARTNER-02 — models, supply connections, buyer information

Nghiệm thu cấu trúc với placeholder ngày 2026-11-07 (Asia/Saigon). HEAD `6cbb740a7e9d7da2cfeece3af74495344179c30a`; source snapshot `cbf33362f09283bf1ceded8b344e3ffab601267142b11cd8c99564bb5c580a26`. Thời điểm browser thật `2026-11-07T01:37:21.220Z`, fixture `2026-11-07T01:37:57.434Z`; check và thời điểm chốt trong các JSON bên dưới. Runtime Node24.22.2/npm11.19.1; production Chrome156.0.8078.80, DPR1.

## Phạm vi và nguồn

Chỉ PARTNER-02; dependency PARTNER-01 passing lúc bắt đầu. Đã đọc AGENTS/README/PROGRESS/features, plan/contract/ADR006, [spec Partner](../design/partner.md), context lưu và mở [reference PNG](../reference/partner-current.png). PARTNER-00 passing, không gọi Figma lại. Đã đọc bundled guides Next Server/Client Components và CSS trước code. Dùng skill UI/UX local được yêu cầu, query `horizontal scroll responsive text --domain ux` qua `py -3`: chỉ áp dụng fit viewport/readable16px; không dùng gợi ý overflow-hidden hoặc thay tokens/design system. `.agent` nguyên.

Thêm PartnershipModels, SupplyConnections, BuyerInformation dạng Server Components, typed content với tuple4/4/3, nối sau capabilities và trước shared Footer. Không inquiry stub; PARTNER-03 chưa triển khai. Registry IDs/values và shared Header/logo/Footer nguyên. Chỉ thêm CSS scoped `.partner-page`, không sửa selectors cũ.

## Mapping criteria

| Criterion | Kết quả và evidence |
| --- | --- |
| AC1:4models/4steps/3buyers, headings/copy/order/numbering/disclaimer | PASS. [Typed + HTTP full check](partner-02-check.json) kiểm exact records, headings/intros, numbering và 4+4+3 trong HTML; [browser](partner-02-browser.json) kiểm DOM thực ở4viewport. Giữ differnt/opportubities/Supermarrket/retail-redy theo spec; supply disclaimer nguyên văn, buyer MOQ vẫn chỉ “subject to confirmation”. Không có supplier names/volumes/MOQ values/downloads mới. |
| AC2: static models, decorative arrows, semantic order | PASS. Cards là article/h3/p, không link/button/tabindex/selector. Supply là ol có4li; numbering01–04 hiển thị,3arrows aria-hidden; disclaimer được aria-describedby từ ol. AX tree có4listitems, không đọc arrow. Không screenshot diagram/img làm UI; paperTexture chỉ nền decorative qua AssetImage. |
| AC3:1440/768/390/320, long text/contrast/overflow, checks/evidence | PASS. Production DOM count/copy/reading order/geometry, document width và descendants không bị clipping/overflow; tất cả text ratios ≥5.00:1, vượt ngưỡng normal4.5/large3.0. Đã mở xem12section screenshots, kiểm long Retail & Supermarrket/Technical specifications và wrapped supply labels. [Manifest22ảnh](partner-02-visual-manifest.json), [fixtures](partner-02-fixture.json), [preservation](partner-02-preservation.json). |

## Visual review và giới hạn

So reference1440: models4cards trắng viền vàng/bo32 trên olive, buyer3cards cùng family; supply nền giấy với text trái/4boxes #271d1d bên phải/3arrows. Giữ shared container1050 và tokens hiện hành. Typography dùng fallback Georgia/Arial thay UVN Nhat Ky/UTM Talling/Unbounded chưa được cấp; body16px/line-height1.55 và heading wrapping làm cards/section cao hơn reference. Gold text trên trắng dùng token gold-ink #865600 thay vàng reference để đọc được; olive/brown theo shared tokens, không pixel-match. Ở1440 supply heading xuống3dòng thay2 trong reference do font/container fallback. Không ép fixed heights.

Responsive là giả định đã QA:768models2×2/buyers2+1, intro và supply stack;390/320cards1cột, supply giữ thứ tự01→04 dọc. Long labels wrap không cắt/đè; disclaimer luôn hiển thị trước diagram. Mở từng PNG section của4viewport; full-page screenshots bổ sung ngữ cảnh. CDP full-page capture ban đầu tự bỏ scrollbar làm crop lệch; đã chụp lại với overflow-y:scroll chỉ trên document QA, không đổi app source; layout assertions chạy trước thao tác capture này. Ảnh trong manifest là lượt đã sửa crop.

Không có body assets mới. [Six fixtures](partner-02-fixture.json) kiểm paperTexture mới được dùng ở SupplyConnections: null/neutral SVG local/error404 ×1440/390, lazy image được scroll vào view trước assertion. True có naturalWidth160/alt rỗng/aria-hidden, null/error fallback không mất text/steps. Đã mở6ảnh fixture. SVG chỉ fixture, đã xóa; source registry được backup và khôi phục Buffer equality/SHA-256. Không thêm business href hoặc bật requestQuote; CTA/shared-resource fixtures của PARTNER-01 vẫn có hiệu lực vì module/values không đổi.

## Commands và kết quả

| Command | Exit/kết quả |
| --- | --- |
| `npm run doctor` với pinned runtime trong PATH | 0, Node24.22.2/npm11.19.1 |
| `npm run check` trước code | 0,11/11; [baseline](partner-02-baseline.json) |
| `npm run check` lượt đầu sau code | 1; [initial](partner-02-check-initial.json): test text qua PowerShell pipe mất smart quote và HTML assertion chưa bỏ React comment separator. Sửa test để giữ exact Unicode và normalize separator, không bỏ assertion. |
| `node artifacts/partner02/qa.mjs` | 0;4viewport, exact copy/count/order, contrast, AX, không outbound/runtime error, prior Partner hero/capabilities/header/footer parity |
| `node artifacts/partner02/fixtures.mjs` | 0;6production cases,2fixture builds exit0, restore bytes/hash |
| `npm run check` sau restore | 0,11/11; [check](partner-02-check.json) chứa timestamp/commands/exits/logs và cùng source snapshot browser |

Format chỉ các file thay đổi qua Prettier. Baseline browser trước implementation ở `artifacts/partner02/before-browser.json`; raw backup/snapshot/index trong `artifacts/partner02/before.json`, fixtures backup cùng thư mục. Logs chuẩn dưới artifacts theo check report; screenshots/report bền trong docs/evidence. Full-check/fast-check reports dùng chung đã restore về byte đầu phiên sau khi lưu kết quả riêng.

## Preservation và bàn giao

[Preservation](partner-02-preservation.json) xác minh HEAD/index giữ nguyên; source delta đúng8files trong phạm vi, không xóa file, không đổi shared modules/globals/deps/config/cache/aliases. Partner hero/capabilities DOM+geometry và shared chrome khớp baseline4viewport. Không thay behavior dùng chung nên không invalidate Home/Product/Origins hoặc chuỗi dependency trước; HTTP full check vẫn kiểm các route trước và missing/private404. Chỉ PARTNER-02 chuyển active→passing khi browser/check/fixture/visual review đã đủ. Không stage/commit/push/merge/deploy.

Bước tiếp theo khi được giao: PARTNER-03, [prompt](../prompts/remaining-pages/partner-03.md), InquiryForm client island local theo ADR006. Ảnh/font/business href và marketing copy/claims còn chờ chủ dự án; chưa production-ready.
