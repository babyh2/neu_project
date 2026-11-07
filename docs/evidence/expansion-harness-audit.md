# Audit bàn giao — footer và Rice Origins harness

Kiểm chứng: 2026-11-06T23:27:13.108Z; main HEAD 6cbb740a7e9d7da2cfeece3af74495344179c30a; snapshot `0f78ec2bfe0bb870e5e1e7c022957276e4402301d8e5ff8b2207d507a6301dce`. Đây là QA harness, không phải QA UI footer/Rice Origins.

## Thử bắt đầu chỉ từ repository

| Câu hỏi | Nơi tìm / kết quả |
| --- | --- |
| Mục tiêu hiện tại? | README → plan footer-origins: harness trước, PRODUCT-05 footer rồi ORIGINS-01..04 |
| Trạng thái nào chuẩn? | features.json; Home/Product passing thuộc QA snapshot trước yêu cầu footer |
| Chạy bằng gì? | development.md/runtime pins; npm run doctor/check; full runner giữ build/HTTP smoke |
| Sửa file đầu tiên nào khi implementation? | site.ts nhận footer data, home.ts alias, Footer.tsx dùng nguồn shared, ProductPage.tsx lắp Footer |
| Khi nào xong? | PRODUCT-05 criteria + full check + browser/footer parity/fixtures/regression có report snapshot/time |
| Trang thứ ba dựa đâu? | design/rice-origins.md, PNG/XML frame2004:62, implementation contract; không bịa map interaction |
| Phiên mới tiếp tục thế nào? | prompts/expansion/README: 2 harness prompts và 5 implementation prompts; resume giữ việc dở |
| Còn thiếu gì? | Ảnh/font/business href, mobile frame/selection interaction/copy editorial xác nhận trước phát hành |

## Scope và giới hạn thật

Yêu cầu người dùng mới thay no-footer. Product Figma nay có footer; reference cũ/evidence cũ giữ nguyên. Footer Home hiện tại là chuẩn parity; không sửa các policy/copy khác từ Figma. Rice Origins đã đọc context đầy đủ và xem screenshot từ MCP; lần xuất screenshot riêng bị quota Starter, lưu ảnh inline đã nhận thành reference repo. Không dùng ảnh đó làm UI.

Skill UI/UX đã đọc tại entry `.claude/skills/ui-ux-pro-max/SKILL.md` trong thư mục người dùng cấp. Tra query `keyboard focus selection --domain ux -n 2` bằng py -3 trả Focus States và Focus Not Obscured (Enhanced); áp dụng visible focus, phân biệt tiêu chí AAA enhanced với AA, không dùng kết quả để đổi visual direction/design system. python không có PATH, py -3 chạy được. Không sửa skill hoặc cài thêm công cụ/dependencies.

Default runtime Node20/npm11.6 làm doctor fail đúng thiết kế; chuyển PATH riêng tiến trình sang runtime Node24.22.2/npm11.19.1 hiện có rồi baseline full check đạt11/11. Không thay runtime toàn máy. Không sửa source/public/registries/config/lockfile hoặc Git staged content; preservation report kiểm riêng bytes nguồn và HEAD/index.

Đây là audit do cùng agent thực hiện, không giả review độc lập. Không chạy browser app vì lượt này không viết UI; các feature implementation vẫn not_started. Bằng chứng automated không xác nhận visual sản phẩm mới.

## Kết quả cuối

Full check đạt11/11: doctor, dependency tree, format, docs/schema, harness syntax, lint, route types, typecheck, contract tests, Next build, HTTP smoke. [Report](expansion-harness-check.json), [preservation](expansion-harness-preservation.json). Toàn bộ source/public/config/deps và feature records cũ giữ nguyên; HEAD/index content giữ nguyên. Negative validator cases ORIGINS được thực thi trong contract-tests.

HARNESS-03 và HARNESS-04 passing theo thứ tự phụ thuộc; PRODUCT-05/ORIGINS-01..04 vẫn not_started. Công việc đầu tiên khi triển khai là PRODUCT-05, không bắt đầu trang thứ ba trước footer passing.
