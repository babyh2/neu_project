# PARTNER-00 — xác minh design Partner

Figma file DIheyYC86d4X7oJ9LxJWrt, frame2004:100,1440×4137. Đã nhận get_design_context đầy đủ kèm ảnh, metadata mới và screenshot native-resolution sau nâng gói. Đã mở xem PNG đã lưu, không chỉ dựa XML. Context không sparse; không cần suy diễn missing child hierarchy.

Nguồn bền: [PNG](../reference/partner-current.png), [XML](../reference/partner-metadata.xml), [prototype reference bỏ URLs tạm](../reference/partner-design-context.txt), [spec](../design/partner.md), [contract](../remaining-pages-implementation.md). Prototype chỉ reference docs, không code UI và không business asset.

| Criteria | Evidence/quan sát |
| --- | --- |
| Context/screenshot đúng frame | Header→olive hero→why3cards→models4cards→supply4steps→buyer3cards→inquiry9fields→Footer, geometry/copy đối chiếu PNG/XML/context |
| Visual/slot mapping | Hero2110:333 olive, H12110:334 trắng80px; capability2113:425 nâu/viền vàng/bo; model2116:449 trắng; supply2116:473 tối; form2116:517 beige và textarea2116:536 trắng |
| Assets/typography | Không body image mới; shared paper/logo/footer; UVN Nhat Ky/UTM Talling/Unbounded observed, owner fonts pending |
| Interactions/assumptions | Dropdown chỉ Importer/ST25+chevrons, không fulloptions/selection flow; demo options theo contract có ghi assumption. No backend, local-only notice/validation planned |
| Không mở UI | Không thêm route/component hoặc sửa src/public/config/deps/links; design-only gate tách khỏi product execution theo ADR006 |

Partner form behavior/native validation/a11y/browser5viewport và mobile chưa được QA ở sản phẩm vì chưa implementation. Fonts/src/href/copy typo/claims vẫn pending, không gọi production-ready. Shared Footer Home ưu tiên user request dù Footer trong Figma khác policy columns. Snapshot/time/full check và preservation cuối ghi trong [report tổng](design-gates-completion.md).

## Audit phiên PARTNER-00 ngày 2026-11-07

Gate đã passing trước phiên này, HARNESS-05 passing; dùng lại context/PNG/spec theo yêu cầu, không gọi Figma lại hoặc tạo UI. Đã mở trực tiếp PNG lưu trong repo và đối chiếu context đã lưu với XML/spec/contract. Hash PNG khớp manifest gốc; không thay reference hoặc suy ra design mới từ metadata. [Audit máy](partner-00-reaudit.json) ghi thời điểm UTC thật, snapshot, hashes và preservation; [full check](partner-00-reaudit-check.json) ghi từng command/exit/duration/log.

| Acceptance criterion | Audit và giới hạn |
| --- | --- |
| Context + screenshot thật, sparse xử lý khi cần | Giữ evidence Figma gốc ở trên; saved context có156 node IDs, frame2004:100; PNG1440×4137 mở xem lại, SHA-256 khớp manifest. Context đầy đủ, không cần child calls mới. Audit này không khẳng định đã gọi lại Figma hoặc design từ xa chưa đổi. |
| Spec/contracts/copy/layout/colors/artwork/interactions/mobile có trace | Đối chiếu olive hero2110:333/H12110:334, capabilities3, models4, supply4, buyer3 và inquiry9fields/6required; panel2116:517/textarea2116:536. Không body artwork mới. Hai dropdown chỉ chứng minh giá trị Importer/ST25 Ruộng Rươi; full options/mobile/card selection vẫn là assumptions đã ghi. Shared Footer Home và registry nullable giữ nguyên. |
| Report/snapshot/time/no UI/quota | Audit/check/preservation mới liên kết ở trên; quota blocker đã giải quyết trong evidence gốc. Không tạo route/component, không đổi source/public/registry/deps/config/aliases; PARTNER-01 vẫn not_started. |

Đã đọc skill UI/UX người dùng chỉ định và tra đúng UX `inline validation field errors`: kết quả Error Placement phù hợp contract hiện có về inline errors/aria-describedby. Không áp dụng generic palette/fonts, href fragment mẫu hoặc đổi validation contract theo gợi ý chung. Lệnh `python` không có trên máy; chạy lại bằng `py -3` đạt. Lệnh capture ban đầu lỗi quoting PowerShell/Node, đã thay bằng file script trong artifacts; snapshot preservation được lấy sau baseline, trước mọi sửa tài liệu của phiên. Baseline chỉ refresh report fast-check dùng chung; không sửa app source.

Browser/fixtures không chạy trong audit design-only: chưa có UI Partner, criteria -00 không yêu cầu browser acceptance. Không thay registry nên không có fixture cần restore; assets/links hashes được kiểm giữ nguyên. Browser1440/390, keyboard/menu/CTA/image fixtures và shared regression cần làm ở PARTNER-01; full matrix/form thuộc PARTNER-03/04. Không gán UI passing dựa trên regex hoặc full check.

Bàn giao: ORIGINS-04 và PARTNER-00 đang passing, dependencies PARTNER-01 đã đủ. Chỉ khi được giao, tiếp tục [prompt PARTNER-01](../prompts/remaining-pages/partner-01.md); không tự chuyển feature trong phiên này. Chưa production-ready.
