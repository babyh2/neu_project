# Kiểm chứng và quy tắc bằng chứng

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

Product visual:5 viewports,2profiles×5rows,5cards/CTA states, grid3+2, no-footer. Shared refactor cần Home1440/390 + keyboard/text/sectioncount. Chỉ invalidate bằng chứng Home liên quan đến thay đổi code có ảnh hưởng; docs/snapshot đổi mà src không đổi không tự phủ nhận QA trước.
