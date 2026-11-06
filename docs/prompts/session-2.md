> Lịch sử Home đã hoàn tất. Không dùng prompt này cho Product; dùng docs/prompts/product/session-1.md.

# Prompt phiên 2 — phần còn lại của Home

```text
Tiếp tục website Bảo Minh trong repository này, không cần lịch sử chat.
Đọc AGENTS.md, README.md, docs/plans/PROGRESS.md, features.json;
kiểm tra working tree và doctor/baseline. Đọc product/design/contracts và execution plan
cho HOME-03, HOME-04, HOME-05. Dùng thiết kế Home node 2001:11, snapshot trong repo.

Mục tiêu: lần lượt sản phẩm, vùng trồng, business CTA, Stories và footer.
Nếu HOME-01/02 chưa passing, hoàn thành/kiểm chứng việc dở trước; không bỏ dependencies.
Chỉ một feature active. Dùng lại React components/primitives/styles và registry đã có.
Chỉ Home; không đổi stack, không backend/API, không UI trang đích, không form/checkout/i18n tự thêm.
Tài nguyên và URL chủ dự án thêm sau; dùng null đúng contract, giữ IDs/reserved routes.
Đúng màu bố cục và nội dung Home hiện tại, không thêm Connected by care/Rice Identity Card.
Footer giữ chỗ policy/chứng nhận, không bịa nội dung hoặc dấu chứng nhận.

Kiểm tra từng feature trong browser desktop/mobile, ảnh/link null và thật bằng fixture,
keyboard và ảnh lỗi; chạy npm run check. Lưu ảnh/report gắn source snapshot.
Nếu thiếu browser/evidence, giữ needs_verification và nêu chính xác bước còn thiếu.
Kết thúc cập nhật feature state, PROGRESS <=100 dòng và tài liệu hiện trạng.
Không commit/push/deploy. Báo bằng tiếng Việt phần đã kiểm chứng, phần chưa và bước tiếp.
Nếu context không đủ, dừng ở ranh giới feature và bàn giao, không tuyên bố toàn Home xong.
```

Stack bắt buộc: Next.js App Router + React + TypeScript strict, Tailwind CSS 4 hiện có (CSS bổ sung khi cần); theo ADR 003.

Repo này đã có Tailwind 4, next.config.ts với caching/prefetch/Turbopack. Giữ skeleton, không create-next-app lại hoặc nâng dependency tùy ý; xem ADR 003. Không sửa .agent.
