# Prompts triển khai — Partner, Insight, Contact và QA toàn site

Harness đã xây trực tiếp; không dùng prompt này để xây lại harness. [Plan](../../plans/active/remaining-pages.md), [features](../../plans/features.json), [contract](../../remaining-pages-implementation.md) là nguồn chính. Chỉ copy prompt ứng với feature đang được giao và đủ deps passing, không nạp tất cả vào một cửa sổ.

PRODUCT-05 đã passing; trước implementation Partner cần hoàn tất ORIGINS-01..04 qua [prompts trước](../expansion/README.md). Trạng thái thực theo features, không kết luận UI đã xong từ docs. Ba gate -00 đã có context/PNG/evidence từ lượt hoàn thiện harness; nếu passing thì không chạy lại, dùng specs/reference đã lưu. Chỉ reverify khi design thay đổi.

| Phiên | Feature    | Prompt                     |
| ----- | ---------- | -------------------------- |
| 1     | PARTNER-00 | [Mở prompt](partner-00.md) |
| 2     | PARTNER-01 | [Mở prompt](partner-01.md) |
| 3     | PARTNER-02 | [Mở prompt](partner-02.md) |
| 4     | PARTNER-03 | [Mở prompt](partner-03.md) |
| 5     | PARTNER-04 | [Mở prompt](partner-04.md) |
| 6     | INSIGHT-00 | [Mở prompt](insight-00.md) |
| 7     | INSIGHT-01 | [Mở prompt](insight-01.md) |
| 8     | INSIGHT-02 | [Mở prompt](insight-02.md) |
| 9     | INSIGHT-03 | [Mở prompt](insight-03.md) |
| 10    | CONTACT-00 | [Mở prompt](contact-00.md) |
| 11    | CONTACT-01 | [Mở prompt](contact-01.md) |
| 12    | CONTACT-02 | [Mở prompt](contact-02.md) |
| 13    | CONTACT-03 | [Mở prompt](contact-03.md) |
| 14    | SITE-01    | [Mở prompt](site-01.md)    |

Mỗi phiên một feature, chia theo luồng code/visual/form/QA để không ép cửa sổ dài. Không biết model/context nên không cam kết số token. Gần hết context ghi report/state/bước/file rồi dùng [resume](../resume.md); chưa đủ evidence không chuyển passing hoặc tự làm feature tiếp. Ba prompt -00 chỉ xác minh design, không dựng lại harness. SITE-01 là nghiệm thu cấu trúc placeholder6pages, không deploy hay production-ready.
