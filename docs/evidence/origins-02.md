# ORIGINS-02 — map và ba vùng trồng

Kết quả: **passing cấu trúc placeholder**, chỉ ORIGINS-02. HEAD `6cbb740`; snapshot implementation/browser/fixture `55c3c49d352a72070bab680301bb518c8cc3215aa44675c6cd5420b499d6ba3b`. Browser production kết thúc 2026-11-07T00:43:52.706Z; fixture chạy 00:45:40.162Z–00:46:25.045Z; preservation 00:47:00.024Z. Ngày địa phương 2026-11-07, Asia/Saigon. [Full check cuối](origins-02-check.json) chứa thời điểm, commands, exit codes, duration, session ID, log và snapshot đầy đủ.

## Criteria mapping

| Criteria ORIGINS-02 | Implementation và bằng chứng | Kết quả |
| --- | --- | --- |
| Eyebrow/heading/intro, disclaimer, typo; map trái và ba cards đúng thứ tự/copy | GrowingRegions/RegionCard dùng typed mapSection; contract test đối chiếu nguyên copy/order/IDs, HTTP kiểm nội dung render từng article; [browser](origins-02-browser.json) kiểm text và rectangles | Pass |
| Northwest gộp; map AssetImage có alt/fallback; cards luôn hiện; không fake interactions/API | Đúng hai-phong/northwest/dong-phu; semantic section/list/article/H2/H3; không href/button/tabindex/tab/pin; HTTP kiểm semantics và alt fallback, region-detail404 giữ nguyên; [fixture12ca](origins-02-fixture.json) kiểm cả4ảnh | Pass |
| Browser1440/768/390/320 đọc đủ, không overflow/cắt; true/null/error restore; full check | Bốn production widths và12fixture cases, copy/card/media rectangles ổn định; mở xem4ảnh production cùng fixture true1440/320 và error390; [manifest16PNG](origins-02-visual-manifest.json), [preservation](origins-02-preservation.json), [check](origins-02-check.json) | Pass |

## Thay đổi và đối chiếu thiết kế

Thêm `GrowingRegions.tsx`, `RegionCard.tsx`, `regions.css`; RiceOriginsPage lắp section sau hero. Dữ liệu/registry đã có từ ORIGINS-01 giữ nguyên. Thêm test nguyên văn category/title/featuredRice/description/order/IDs và HTTP HTML thực, ba Featured rice, đúng hai sections đã triển khai, không factors. Giữ smoke Home/Product/metadata/footer/private/detail404; không chỉ regex source.

Đã mở [reference desktop](../reference/rice-origins-current.png): heading/intro ở trên, map bên trái/cards olive xếp dọc bên phải. Thumbnail135×133, map aspect739/663; card tự tăng chiều cao theo copy. Dùng tokens sẵn có: gold-ink trên kem và gold-on-olive trên olive để đọc được, không đổi tokens. Nhãn dùng màu kem thay xám tối trong reference để giữ tương phản; font Georgia/Arial fallback và chữ lớn hơn reference nhỏ. Map placeholder không giả địa lý; không vẽ lại biên giới hoặc dùng screenshot làm asset.

Desktop hai cột; <=1000px map trước danh sách, <=600px intro và thumbnail/copy stack. Không mobile frame nên đây là suy luận responsive đã QA. Không khóa chiều cao card/page. Map và cả ba stories có trong DOM ở mọi width và mọi state ảnh.

| Viewport | Bằng chứng production | Quan sát |
| --- | --- | --- |
| 1440×900 | [PNG](visual/origins-02-1440.png) | Map trái, ba cards phải, heading/intro trên; title/copy wrap tự nhiên |
| 768×900 | [PNG](visual/origins-02-768.png) | Map trước cards, thumbnail trái copy phải |
| 390×900 | [PNG](visual/origins-02-390.png) | Intro/map/cards đọc tuần tự, thumbnail trên copy |
| 320×900 | [PNG](visual/origins-02-320.png) | Title dài wrap đủ, không che/cắt hoặc horizontal overflow |

Chrome headless thật qua CDP, DPR1, desktop emulated viewport; scrollbar dọc15px nên ảnh full-page rộng1425/753/375/305. Browser assert document scrollWidth<=clientWidth, không phần tử section vượt viewport, không vùng overflow hidden cắt copy, đúng heading/card order, alt/fallback và zero interactive elements. Production không có console/runtime/network error events. Hero markup, Header/Footer parity với evidence ORIGINS-01 được assert ở1440/390.

## Fixture và khôi phục

Next dev local3100, backup bytes tại artifacts/origins02/assets.ts và links.ts. Chỉ thay bốn IDs originsMap/originsHaiPhong/originsNorthwest/originsDongPhu bằng cùng SVG LOCAL QA IMAGE để kiểm registry injection; null dùng file gốc, error dùng URL local cố ý404. Lazy images được cuộn tới để kiểm loaded/onError thật; không network ngoài. Dev indicator xuất hiện trong ảnh fixture, không thuộc production UI.

| State | 1440 | 768 | 390 | 320 |
| --- | --- | --- | --- | --- |
| true | [PNG](visual/origins-02-fixture-true-1440.png) | [PNG](visual/origins-02-fixture-true-768.png) | [PNG](visual/origins-02-fixture-true-390.png) | [PNG](visual/origins-02-fixture-true-320.png) |
| null | [PNG](visual/origins-02-fixture-null-1440.png) | [PNG](visual/origins-02-fixture-null-768.png) | [PNG](visual/origins-02-fixture-null-390.png) | [PNG](visual/origins-02-fixture-null-320.png) |
| error | [PNG](visual/origins-02-fixture-error-1440.png) | [PNG](visual/origins-02-fixture-error-768.png) | [PNG](visual/origins-02-fixture-error-390.png) | [PNG](visual/origins-02-fixture-error-320.png) |

12/12 passed: mỗi case cả4ảnh loaded+alt ở true, role img/aria-label fallback ở null/error; ba cards/copy luôn hiện, geometry ổn định. Error404 là chủ ý; không runtime exception. Driver lần đầu so textContent tính cả fallback labels nên fail; finally vẫn restore. Sửa driver so story copy riêng, giữ assertion ảnh/geometry độc lập, rerun12ca exit0. Không sửa UI/criteria để chữa test.

Restore trong finally, hash trước=sau: assets `9610efa87f3562c809160dc56ecfa216dcb862c59602ed8a22942e351a27bad6`; links `333013164168a282e950807c9c26e39e5e7030f36f506f72492a5b624c39f173`. SVG tạm đã xóa. [JSON fixture](origins-02-fixture.json) ghi alt, rectangles, text, events, timestamps và hashes.

## Checks, preservation và bàn giao

Node24.22.2/npm11.19.1 đúng pin; doctor và check-fast baseline9/9 passed. Full check cuối11/11 gồm format/docs/schema/syntax/lint/route-types/strict types/contracts/production build/HTTP smoke; [report](origins-02-check.json). Driver artifacts/origins02-browser.mjs và origins02-fixture.mjs exit0. Git diff --check không lỗi whitespace.

[Preservation](origins-02-preservation.json) so mọi file snapshot trước/sau: chỉ3existing source/test files đổi,3files mới đúng scope. Git staged entries nguyên; source Home/Product/Header/Footer/hero/globals/config/deps/aliases/registry/public không đổi. CSS riêng rice-origins-regions/region, không selector global. Không invalidate HOME/PRODUCT vì không sửa shared source; ORIGINS-01 hero/chrome giữ bằng browser parity, section mới thay main composition có chủ đích và được test riêng.

Pending editorial giữ nguyên: “feeatured”, copy “Select” chưa có interaction được xác nhận theo ADR005, disclaimer map, geographic/organic story cần Bao Minh xác minh. Ảnh/font/business href còn null. Đây là QA cấu trúc placeholder, chưa pixel-match hoặc production-ready. Không factors, selection, pins/tabs, coordinates, SDK/API, backend hoặc route con.

features/PROGRESS cập nhật ORIGINS-02 passing, ORIGINS-03/04 vẫn not_started. Bước tiếp **chỉ khi được giao** [ORIGINS-03](../prompts/expansion/session-4.md): PlaceFactors.tsx, scoped CSS, data/HTTP tests và browser/zoom/contrast theo plan. [Session](../plans/sessions/2026-11-07-origins-02.md), [resume](../prompts/resume.md).
