# HARNESS-03 — audit trạng thái passing

- Kiểm chứng: 2026-11-06T23:31:23.413Z (2026-11-07 06:31:23, Asia/Saigon). HEAD: `6cbb740a7e9d7da2cfeece3af74495344179c30a`.
- Snapshot đầu lượt và full check: `0f78ec2bfe0bb870e5e1e7c022957276e4402301d8e5ff8b2207d507a6301dce`, khớp evidence harness đã lưu. Working tree đầu lượt đã có thay đổi harness; không phải tree sạch.
- Chỉ audit HARNESS-03 đã passing; HARNESS-02/PRODUCT-04/HOME-06 đều passing. Không dựng lại harness, không chuyển implementation hoặc HARNESS-04.

| Criteria HARNESS-03 | Bằng chứng audit |
| --- | --- |
| Scope override và reference/evidence cũ | [ADR005](../decisions/005-shared-footer-rice-origins.md) supersede no-footer. Đã xem [PNG Product mới](../reference/product-footer-current.png), đối chiếu XML frame2003:13 1440×3851, footer2122:799 y3375 cao476. [Reference cũ](../reference/product-current.png), [Home QA](home-acceptance.md), [Product QA](product-acceptance.md) vẫn nguyên bytes; passing cũ chỉ thuộc snapshot cũ. Không truy vấn lại Figma live trong audit này. |
| PRODUCT-05 đủ contract/tasks/criteria/prompt | [Contract](../rice-origins-implementation.md), [plan](../plans/active/footer-origins.md), features và [prompt](../prompts/expansion/session-1.md) thống nhất: site.ts nhận footer data, home.ts alias, Footer.tsx đổi nguồn, ProductPage.tsx lắp đúng một Footer sau main. Tests kiểm parity/one-footer/outside-main, giữ assertions section/404. README/AGENTS/PROGRESS dẫn đúng điểm bắt đầu. |
| Preservation và checks thật | [Full check mới](harness-03-reaudit-check.json) đạt11/11, có command/exit/duration/session và snapshot. Doctor riêng đạt Node24.22.2/npm11.19.1 bằng PATH tiến trình. [Preservation](harness-03-reaudit-preservation.json) kiểm bytes từng file đầu lượt, HEAD và staged entries. Report full-check.json có sẵn được backup rồi restore byte-for-byte; bản chạy mới lưu riêng. |

Đã đọc Footer.tsx hiện tại: vẫn dùng homeContent.footer, hai cột POLICIES và certification placeholders. ProductPage chưa có Footer; điều này đúng baseline trước PRODUCT-05. Không sửa source/public/config/dependencies/registry; không invalidate UI vì chỉ thêm evidence và cập nhật handoff. Không sửa criteria/status của feature nào.

Đã đọc skill UI/UX được chỉ định; python không có PATH, py -3 chạy query `keyboard focus navigation --domain ux -n 2`, trả Keyboard Navigation và Focus States phù hợp web. Chỉ đối chiếu criteria keyboard/tab order/focus đã có; không đổi tokens/library. Không sửa .agent. Không viết code Next nên không phát sinh thay đổi cần guide API Next.

Không chạy browser app hoặc fixture mới: HARNESS-03 chỉ yêu cầu docs/preservation/full check, không nghiệm thu footer UI mới. Ảnh thiết kế lưu bền chỉ dùng đối chiếu. Browser/fixture true-null-error và restore là gate PRODUCT-05; chưa có evidence đó thì không được passing PRODUCT-05.

Bàn giao: HARNESS-03 giữ passing; PRODUCT-05 vẫn not_started. Khi được giao implementation, đọc prompt phiên1, Footer.tsx/site.ts/home.ts/ProductPage.tsx và Next bundled guide liên quan trước code. Thực hiện invalidation/reverification HOME-05/06, PRODUCT-01/03/04 theo ADR005; full check + Home/Product1440/390 và footer320/768/1024, keyboard/fixtures/hash restore rồi lập product-05.md. Không claim production-ready.
