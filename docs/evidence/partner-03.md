# PARTNER-03 — inquiry demo local

Ngày 2026-11-07, Asia/Saigon; timestamps UTC thật trong JSON. HEAD `6cbb740`, working tree kế thừa nhiều thay đổi chưa commit. Source snapshot `c742198b64bf997967bcbfa4e62175cf6b843dc51a5775de929db728be0e3031`. **PARTNER-03 passing trong phạm vi demo local/cấu trúc placeholder**. Browser/visual và full check cuối11/11 đạt cùng source snapshot.

## Phạm vi

Chỉ PARTNER-03, phụ thuộc PARTNER-02 passing. Đọc AGENTS/README/PROGRESS/features, plan/contract/ADR006/spec Partner và bundled Next guides Server and Client Components/Forms trước code. Dùng context/PNG đã lưu của PARTNER-00; không gọi Figma lại. Skill UI/UX cục bộ được đọc và tra `inline validation error focus --domain ux` bằng `py -3`; áp dụng error placement/focus trong giới hạn contract, giữ tokens. `python` không có, `py -3` chạy được.

- Thêm InquiryForm client island vào PartnerPage server, typed inquiry definitions và pure validation; CSS chỉ dưới `.partner-page`.
- Đúng9 fields/6required, labels/native controls, hai selects ban đầu rỗng. Options giả định từ4 models và2 Product profiles; notice demo/availability không xác nhận hiện ngay trên form.
- `preventDefault`, validation trim-empty/email/options; inline IDs/aria-invalid/aria-describedby, role alert, focus first invalid. Sau lần submit đầu, sửa giá trị cập nhật lỗi mà không giành focus. Hợp lệ chỉ role status “Demo only. Nothing was sent.”, giữ draft/disclaimer; sửa tiếp xóa result, submit lại được.
- Không action/Server Action/backend/request/navigation/storage. Submit disabled ở SSR/trước hydration và khi JavaScript tắt; hydration dùng useSyncExternalStore. Autocomplete off, draft chỉ trong state.

## Mapping acceptance criteria

| Criterion PARTNER-03 | Kết quả và bằng chứng |
| --- | --- |
| 1 — 9fields/6required, labels/select/options demo | PASS: typed contracts + production HTTP counts6input/2select/1textarea, label-for/name mapping; browser DOM/AX hai combobox; notice và selections đầu/cuối đúng. [Browser](partner-03-browser.json), [extra](partner-03-browser-extra.json). |
| 2 — empty/whitespace/email/errors/focus/correct | PASS:6inline required errors/linked IDs, whitespace vẫn lỗi, malformed email focus businessEmail; correction bỏ errors, live status đúng nguyên văn, disclaimer không mất. Xem9PNG và DOM states trong browser JSON. Không claim đã chạy screen reader thực. |
| 3 — local/no GET/network/persist/fake success | PASS: Enter từ field và submit button; request list rỗng trong toàn thao tác form, URL không query; resubmit sau sửa textarea; reload mọi value/result rỗng. Local/session storage/cookies giữ rỗng; IDB/cache rỗng. No-JS Enter cũng không tạo GET. [Extra](partner-03-browser-extra.json), [fixture](partner-03-fixture.json). |
| 4 — tests/browser/full check/evidence | Browser PASS1440/390/320, keyboard Tab/Enter/Home/ArrowDown/End, multiline textarea, correction/resubmit, no runtime errors. Pure tests empty/whitespace/malformed email/plus-tag/single-label domain/unknown options/optional blank/valid. Full check cuối11/11 đạt, snapshot khớp browser: [check](partner-03-check.json). |

## Visual và regression

Đã mở reference `partner-current.png` và9PNG final empty/invalid/demo ở1440/390/320; [manifest13ảnh + hash](partner-03-visual-manifest.json). Các page/no-JS captures là bổ sung, không thay section review. Interaction/geometry dùng height900/DPR1, desktop emulation; capture section tạm tăng viewport height qua toàn nội dung để tránh Chrome CDP scrollbar đổi layout/crop, rồi restore900. Không chỉnh CSS app để chụp. Đây không phải test thiết bị mobile thật.

Desktop giữ copy trái/panel beige phải, controls2cột và textarea fullwidth;390/320 stack một cột. Controls/button≥48px, input text16px, panel auto height cho errors/status. Font fallback và body lớn hơn reference, notice demo bổ sung, empty select labels ngắn, nút48px thay26px Figma là khác biệt có chủ đích. Long placeholders trong input một dòng có native clipping/scroll; labels/errors/result không bị cắt hoặc overlap. Không pixel-match.

Browser extra đo contrast chữ tối thiểu5.0019:1 (normal threshold4.5:1), focus outline rõ. Năm section cũ và HTML Header/Footer khớp PARTNER-02 tại cả3viewport. [Preservation](partner-03-preservation.json): chỉ7source/test files trong scope đổi; Header/logo/Footer/globals/config/lock/deps/.agent và source khác giữ hash. Không sửa shared behavior, không invalidate dependency đã passing; PARTNER-04 vẫn not_started, chưa nghiệm thu toàn Partner/zoom/matrix5viewport.

## Commands, exits và fixtures

Runtime pin Node24.22.2/npm11.19.1 qua PATH `artifacts/runtime/node-v24.22.2-win-x64`. Baseline `npm run doctor` exit0, `npm run check-fast` exit0/9steps: [baseline](partner-03-baseline.json). Không setup lại/dependency change.

- `npm run check` lần đầu exit1: status viết nhầm `in_progress` và smoke cũ đếm5sections. [Log](partner-03-check-initial.json).
- Lần hai exit1: formatter state, set-state-in-effect cho hydration và legacy assertion “no form”; sửa đúng implementation/schema và mở smoke assertions9/6 thay kiểm cấm form. [Log](partner-03-check-second.json). Không bỏ criteria hoặc giảm assertions cũ ngoài gate đã thay bởi feature này.
- Các full checks sau sửa đạt11/11; sau refinement email/placeholder chạy build exit0 và browser lại. Full check cuối exit0/11steps khớp source snapshot ở đầu report; command/exits/duration/session/log paths lưu trong [runner report](partner-03-check.json).
- `node artifacts/partner03/qa.mjs` exit0: toàn3viewport; `node artifacts/partner03/extra.mjs` exit0: contrast/native last-options/storage/no-JS. Browser Chrome156.0.8078.80; thời điểm thật trong JSON. Capture harness đã sửa drift/gutter, không sửa app để che lỗi.
- Fixture chỉ dữ liệu giả `Fixture Rice Ltd`, `Demo Buyer`, `demo+rice@example.test`; JSON/hash ở [fixture](partner-03-fixture.json), backup cục bộ `artifacts/partner03/fixture.json`. Không gửi ra ngoài repo.
- assets.ts/links.ts có backup Buffer/hash tại artifacts/partner03, không bị mutate vì form dùng memory-only fixture; so byte-for-byte sau QA đạt. Không tạo public fixture hoặc URL mới; reload xóa draft. Git index SHA-256 giữ nguyên; không stage/commit/push/deploy. Fast/full runner reports được cập nhật tự động; bản full cũ có backup local.

## Handoff

Còn owner fonts/texture/business href/copy editorial và resource QA như trước, không claim production-ready/gửi inquiry thật. Chỉ tiếp PARTNER-04 khi được giao: full Partner5viewport+zoom200%, fixtures/regression theo plan. Không mở Insight/Contact. Scripts/logs/backups phiên trong artifacts/partner03; evidence bền dưới docs/evidence.

Chốt full check tại `2026-11-07T04:33:43.220Z`, session `2026-11-07T04-33-25-938Z-full`, duration 17282ms. Sau cập nhật trạng thái chỉ metadata/evidence đổi; source snapshot giữ nguyên.
