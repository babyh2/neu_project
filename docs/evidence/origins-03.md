# ORIGINS-03 — What makes a place

Kết quả: **passing cấu trúc placeholder**, chỉ section Land shapes the grains. Browser production lúc **2026-11-07T00:54:36.674Z** (07:54:36 Asia/Saigon); preservation lúc 00:55:06.247Z. Git main HEAD `6cbb740`, không commit mới. Snapshot implementation/browser/check: `6de5f874f046d613a7928a7bad5ac169f992479a3cb78d241ecb751dc46d3841`.

Nguồn: [spec](../design/rice-origins.md), [contract](../rice-origins-implementation.md), [plan](../plans/active/footer-origins.md), [ADR005](../decisions/005-shared-footer-rice-origins.md). ORIGINS-02 passing trước khi bắt đầu; không mở feature khác.

| Criteria ORIGINS-03 | Kết quả và bằng chứng |
| --- | --- |
| 1. Eyebrow/H2/intro, đúng ba H3/copy, olive/white, không icon/CTA/claim mới | PASS. PlaceFactors đọc placeSection typed có sẵn, không sửa content/registry. H2 Land shapes the grains.; Natural conditions → Local knowledge → Rice character. Giữ dấu câu nguyên spec, kể cả Local knowledge không có dấu chấm cuối. Contract test kiểm toàn object bằng copy literal; HTTP kiểm section thực, order sau regions/trước cuối main, đúng ba article/H3/description, không a/button/img/svg/tabindex. |
| 2. Desktop3cột, mobile stack, 4widths và zoom200%, contrast | PASS. [Browser JSON](origins-03-browser.json), ảnh trong bảng dưới; đã mở xem ảnh desktop/tablet/mobile/zoom, so reference desktop. Không overflow/cắt/đè, chiều cao card theo nội dung. Contrast computed styles trong bảng dưới. |
| 3. Typed/HTTP/full checks, ảnh/time/snapshot, regression sections/chrome | PASS. [Full check](origins-03-check.json), [baseline](origins-03-baseline.json), [preservation](origins-03-preservation.json), [ảnh/hash/kích thước](origins-03-visual-manifest.json). Header/Footer/hero markup và hero geometry bằng ORIGINS-02 tại cả4widths; map/cards/thumbnail geometry/copy/order/alt/fallback/interactivity bằng browser JSON trước. |

Node24.22.2/npm11.19.1 từ artifacts/runtime/node-v24.22.2-win-x64 theo pins, doctor OK. Chrome156.0.8078.80 headless; production next start localhost:3000. CDP driver local artifacts/origins03-browser.mjs exit0. Không console error/runtime exception/app request ngoài local. Request chrome:// Settings phục vụ thiết lập zoom được phân biệt với request app.

| Viewport vật lý | Layout/kết quả | Ảnh toàn trang | Ảnh section |
| --- | --- | --- | --- |
| 1440×900,100% | 3cards ngang, intro2cột, H2 wrap2dòng; PASS | [1440](visual/origins-03-1440.png) | [1440 section](visual/origins-03-1440-section.png) |
| 768×900,100% | Intro/cards stack, copy đầy đủ; PASS | [768](visual/origins-03-768.png) | [768 section](visual/origins-03-768-section.png) |
| 390×900,100% | 1cột, đúng reading order; PASS | [390](visual/origins-03-390.png) | [390 section](visual/origins-03-390-section.png) |
| 320×900,100% | 1cột, text wrap tự nhiên, không cắt; PASS | [320](visual/origins-03-320.png) | [320 section](visual/origins-03-320-section.png) |
| 1440×900,200% | Zoom thực Chrome, innerWidth720/devicePixelRatio2; 1cột, PASS | [200%](visual/origins-03-1440-zoom200.png) | [200% section](visual/origins-03-1440-zoom200-section.png) |

Zoom dùng Chrome Settings WebUI settingsPrivate.setDefaultZoom(2), không CSS zoom/pinch scale. Driver assert viewport/DPR, restore default zoom ban đầu trong finally. Capture clip đổi CSS sang tọa độ ảnh theo zoom để ảnh200% bao trọn section. Width ảnh có thể trừ scrollbar15px; viewport request/clientWidth có trong JSON.

| Text | Computed pair | Ratio | Ngưỡng |
| --- | --- | --- | --- |
| Eyebrow/intro16px | white / olive #68753c | 5.002:1 | 4.5:1 PASS |
| H2 bold32–46px | gold-on-olive #fff2bd / olive | 4.451:1 | large3:1 PASS |
| H3 bold24px | gold-ink #865600 / white | 6.278:1 | large3:1 PASS |
| Body16px | foreground #51371f / white | 10.960:1 | 4.5:1 PASS |

Sai khác có chủ đích: title card vàng sáng reference dùng token gold-ink để đọc rõ trên trắng; H2 dùng gold-on-olive thay trắng reference. Nền olive #68753c hiện hành thay màu quan sát #677032. Không đổi token/global CSS. Chưa có font thật: Georgia/Arial fallback khiến H2 desktop xuống2dòng thay1; container1050px/card334px thay card xấp xỉ351px. Section cao theo nội dung, không ép tọa độ/chiều cao frame. Giữ khoảng trắng trên text card, không lấp bằng icon/ảnh. Responsive dưới1000px stack là suy luận vì chưa có mobile frame.

Đã đọc skill UX người dùng chỉ định, tra text contrast ratio --domain ux bằng py -3: Typography Contrast Readability/Accessibility Color Contrast phù hợp. Chỉ áp dụng contrast4.5:1/large3:1. Đọc bundled Next layouts-and-pages/server-and-client-components trước code; PlaceFactors là Server Component, không library/client island mới.

Baseline check-fast9/9 đạt snapshot ORIGINS-02 `55c3c49d352a72070bab680301bb518c8cc3215aa44675c6cd5420b499d6ba3b`. Full check11/11 đạt: doctor/dependency-tree/format/docs/harness-syntax/lint/route-types/typecheck/contracts/build/HTTP smoke; report JSON chứa commands/exit/logs/time. Lượt đầu phát hiện status in_progress không thuộc schema; sửa active, không đổi validator/criteria và full check lại đạt. Browser chẩn đoán phân biệt request Settings và sửa tọa độ chụp ảnh zoom; ảnh/report cuối từ driver exit0. Không sửa UI sau QA.

Preservation hash mọi file snapshot đầu/cuối: chỉ RiceOriginsPage.tsx và hai tests hiện có đổi; thêm PlaceFactors.tsx/place-factors.css. Staged raw entries giữ nguyên. Shared Header/Footer/globals, Home/Product, hero/regions, content/registry, config/deps/aliases/public giữ nguyên. CSS scoped rice-origins-place nên không invalidate HOME/PRODUCT hoặc ORIGINS-01/02; parity và HTTP smoke xác nhận phạm vi cũ. Footer dịch xuống sau section mới là composition dự kiến.

Section text-only, không src/href mới nên không cần fixture mutation. assets.ts/links.ts hash trước/sau bằng nhau trong preservation; không file public tạm/business registry thay đổi, không fixture cần restore. Fixture true/null/error của ORIGINS-01/02 giữ phạm vi riêng ở report trước; không claim chạy lại toàn fixture matrix phiên này.

Giới hạn: ảnh/font/href thật vẫn pending/null; factors là chỉ dẫn biên tập, chưa là dữ liệu địa lý/sensory xác minh. Typo feeatured/Select/disclaimer/claims cũ giữ nguyên. Chưa pixel-match/production-ready. ORIGINS-04 not_started, chỉ tiếp tục khi được giao; [session](../plans/sessions/2026-11-07-origins-03.md), [resume](../prompts/resume.md).
