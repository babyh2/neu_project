# Audit bàn giao trong repository thật

Đọc AGENTS → README → PROGRESS → features/plan, không cần lịch sử chat.

| Cần biết | Câu trả lời từ repository |
| --- | --- |
| Stack và phiên bản? | Next/React/TS/Tailwind hiện có, manifest/lockfile, ADR 003 |
| Đã có Home? | Chưa, page là Create Next App scaffold, HOME-* not_started |
| File đầu sửa? | HOME-01: content/home.ts, shared React image/link/header, Home components, page/globals hiện có |
| Tài nguyên ở đâu? | src/content/assets.ts/links.ts đều nullable; public/assets cho file sau |
| Cách chạy/kiểm tra? | setup/doctor/dev cổng 3000/check; build và Next production HTTP smoke |
| Git phải giữ gì? | Main chưa HEAD, 17 file staged; không stage/commit hoặc đổi index |
| Skill người dùng? | .agent loại khỏi tooling; không chỉnh sửa |
| Hoàn thành bằng gì? | Criteria/evidence/snapshot; browser matrix mới chứng minh UI |
| Phiên tiếp? | prompt phiên 1, hoặc resume nếu đang dở |

Audit bởi agent hiện tại, không giả là subagent độc lập. CI remote và UI sản phẩm chưa được xác minh. Baseline/hash index ban đầu ở bootstrap-baseline.json; kết quả cuối phải dựa trên full-check.json của chính repository này.
