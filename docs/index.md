# Chỉ mục tài liệu

| Cần biết               | Nguồn chính                                                                                                                                         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bắt đầu                | [AGENTS](../AGENTS.md), [README](../README.md), [PROGRESS](plans/PROGRESS.md)                                                                       |
| Phạm vi và quy tắc gốc | [Product overview](product.md), [rules](plans/harness-rules.txt)                                                                                    |
| Trạng thái duy nhất    | [Features](plans/features.json)                                                                                                                     |
| Công việc hiện tại     | [Năm ngôn ngữ + Contact](plans/active/languages-contact.md), [ADR007](decisions/007-languages-contact.md)                                           |
| Product Figma/spec     | [Spec](design/product.md), [PNG](reference/product-current.png), [XML](reference/product-metadata.xml)                                              |
| Product interfaces     | [Implementation contract](product-implementation.md)                                                                                                |
| Ảnh/link chung         | [Contracts](contracts.md)                                                                                                                           |
| Stack và môi trường    | [Architecture](architecture.md), [Development](development.md)                                                                                      |
| QA/evidence            | [Testing](testing.md), [Home acceptance](evidence/home-acceptance.md), [Product acceptance](evidence/product-acceptance.md)                         |
| Home đã done           | [Completed plan](plans/completed/home.md), [Home design](design/home.md)                                                                            |
| Product prompts        | [Phiên1](prompts/product/session-1.md), [phiên2](prompts/product/session-2.md), [phiên3](prompts/product/session-3.md), [resume](prompts/resume.md) |
| Quyết định             | [ADR004](decisions/004-product-harness.md), [ADR003](decisions/003-existing-neu-repository.md)                                                      |
| Hạn chế thật           | [Tech debt](tech-debt.md)                                                                                                                           |

Chỉ dẫn mới của chủ dự án ưu tiên. features.json sở hữu trạng thái, spec sở hữu nội dung quan sát, Product implementation sở hữu interfaces dự kiến; plan/prompts dẫn tới nguồn chính, không tạo state song song. Chỉ đọc sâu theo feature, không nạp toàn bộ nhật ký Home mỗi phiên.

## Footer và trang thứ ba

[Spec Rice Origins](design/rice-origins.md), [contracts](rice-origins-implementation.md), [ADR005](decisions/005-shared-footer-rice-origins.md), [prompt index](prompts/expansion/README.md), [audit harness](evidence/expansion-harness-audit.md). Product plan/prompts cũ chỉ dùng tham khảo lịch sử; yêu cầu mới ưu tiên mọi no-footer cũ.

## Ba trang cuối và QA sáu page

[Plan](plans/active/remaining-pages.md), [contracts](remaining-pages-implementation.md), [Partner](design/partner.md), [Insight](design/insight.md), [Contact](design/contact.md), [ADR006](decisions/006-remaining-pages-harness.md), [prompt index](prompts/remaining-pages/README.md), [audit](evidence/remaining-pages-harness-audit.md). Task -00 yêu cầu context/screenshot trước code, không lấy metadata làm visual evidence.

[Hoàn tất visual gates sau nâng gói](evidence/design-gates-completion.md):3PNG/context mới, layer-slot mapping và evidence -00; không nhầm với browser QA sản phẩm.
