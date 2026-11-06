# Product harness — 2026-11-07

- Yêu cầu: đóng Home, đọc Product, tạo harness/prompts, tài nguyên/link cung cấp sau.
- Product frame2003:13 được xem screenshot và metadata, snapshot1440×3422 lưu trong docs/reference.
- Home đã passing trước lượt này, không cần giả đổi enum done; chuyển plan completed và giữ nguyên feature/evidence.
- Baseline repo main HEAD7b6cef2; full check trước và sau đạt, app/config/lockfile hashes không đổi.
- Schema mở prefix PRODUCT, thêm test positive/negative và task HARNESS-02/PRODUCT-01..04.
- 7 tests và11 steps đạt; chưa triển khai route/UI Product. Không browser Product acceptance claim.
- Handoff: Product session1→session2→session3, hoặc resume khi context thiếu. Không đổi .agent hoặc dependency.
- Evidence: [check](../../evidence/product-harness-check.json), [preservation](../../evidence/product-harness-preservation.json).
