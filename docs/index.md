# Chỉ mục và quyền ưu tiên

| Cần biết                    | Nguồn chính                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------------- |
| Quy tắc agent               | [AGENTS](../AGENTS.md), [quy tắc gốc](plans/harness-rules.txt)                                    |
| Phạm vi được chốt           | [source plan](plans/source-plan.md)                                                               |
| Yêu cầu sản phẩm            | [product](product.md)                                                                             |
| Bố cục và nội dung quan sát | [design Home](design/home.md)                                                                     |
| Kiến trúc / trạng thái code | [architecture](architecture.md)                                                                   |
| Contract ảnh/link           | [contracts](contracts.md)                                                                         |
| Môi trường / commands / CI  | [development](development.md)                                                                     |
| Nghiệm thu / bằng chứng     | [testing](testing.md)                                                                             |
| Feature state duy nhất      | [features](plans/features.json)                                                                   |
| Kế hoạch cấp file           | [execution plan](plans/active/home.md)                                                            |
| Điểm tiếp tục               | [PROGRESS](plans/PROGRESS.md)                                                                     |
| Quyết định quan trọng       | [ADR 003](decisions/003-existing-neu-repository.md)                                               |
| Hạn chế thật                | [tech debt](tech-debt.md)                                                                         |
| Phân phiên                  | [phiên 1](prompts/session-1.md), [phiên 2](prompts/session-2.md), [phiên 3](prompts/session-3.md) |

Ưu tiên: chỉ dẫn mới của chủ dự án → phạm vi trong source-plan → product/contracts → design snapshot → giả định ghi trong ADR. Khi có xung đột, ghi bằng chứng và xử lý rõ; không tự đưa section từ layout cũ trở lại. features.json sở hữu trạng thái; PROGRESS chỉ là bản tóm tắt hiện thời, không sở hữu định nghĩa nghiệm thu.

Mỗi phiên chỉ cần đọc entry points và tài liệu của feature đang làm; không đọc toàn bộ nhật ký. Không có hướng dẫn AGENTS lồng nhau ở giai đoạn này.
