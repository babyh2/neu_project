# Prompt tiếp tục feature hiện tại

```text
Tiếp tục Bảo Minh từ repository, không cần lịch sử chat. Đọc AGENTS/README/PROGRESS/features,
kiểm tra Git/runtime/baseline. Đọc plan active tương ứng với feature đang dở và spec/contracts liên quan.
Home/PRODUCT-01..04 có QA snapshot cũ; backlog hiện hành docs/plans/active/footer-origins.md.
Thứ tự PRODUCT-05 → ORIGINS-01 → ORIGINS-02 → ORIGINS-03 → ORIGINS-04; đọc ADR005.
Harness-only nếu đang tiếp tục HARNESS-03/04, không tự chuyển sang UI khi prompt chỉ giao harness.
Chọn active/needs_verification trước; nếu không có chọn not_started đầu tiên đủ dependencies passing.
Chỉ một feature active, không dựng lại Home hoặc tự mở trang khác. Giữ Next/React/TS/Tailwind,
registry ảnh/font/href pending và .agent ngoài phạm vi. Không stage/commit/push/deploy.
Kiểm chứng thật, không giả browser/evidence; update features/PROGRESS và bước/file tiếp theo cụ thể.
Nếu context thiếu, dừng ở ranh giới đã kiểm chứng, không chuyển passing hoặc nới tiêu chí cho đủ phiên.
```

## Khi tiếp tục ba trang cuối

Đọc docs/plans/active/remaining-pages.md và docs/prompts/remaining-pages/README.md. Không xây lại harness; PRODUCT-05 đã passing; làm Origins trước UI Partner/Insight/Contact. Ba task -00 đã có context+screenshot sau nâng gói; nếu passing dùng reference sẵn, chỉ reverify khi design đổi. Không dùng metadata-only để code visual, không gửi form/contact thật. SITE-01 là gate6page cuối.
