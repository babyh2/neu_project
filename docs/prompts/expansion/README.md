# Prompts — footer và Rice Origins

Lượt hiện tại chỉ xây harness. [Plan](../../plans/active/footer-origins.md) và [features](../../plans/features.json) quyết định trạng thái; không đọc prompt như bằng chứng đã code.

## Tiếp tục xây harness nếu bị ngắt

1. [Harness1 — HARNESS-03](harness-1.md): scope/footer contract/backlog và preservation.
2. [Harness2 — HARNESS-04](harness-2.md): Rice Origins spec/contracts/schema/tasks/prompts và audit.

HARNESS-03/04 đã passing thì không chạy lại; chuyển sang phiên implementation khi được giao triển khai UI.

## Triển khai sau harness, tuần tự

1. [Phiên1 PRODUCT-05](session-1.md): footer giống Home + regression.
2. [Phiên2 ORIGINS-01](session-2.md): route/contracts/shared chrome/hero.
3. [Phiên3 ORIGINS-02](session-3.md): bản đồ minh họa + ba vùng trồng.
4. [Phiên4 ORIGINS-03](session-4.md): Land shapes the grains/ba factors.
5. [Phiên5 ORIGINS-04](session-5.md): QA tích hợp, matrix/regression/evidence.

Mỗi prompt chứa đủ đường dẫn/guard/check/điểm kết thúc, copy nguyên khối text vào chat mới mở đúng repository. Đây là phân chia theo đơn vị kiểm chứng, không cam kết token/model/context size. Phiên quá dài thì dùng [resume](../resume.md), giữ feature đang dở; không chuyển sang feature sau trước dependencies passing. Không cần đọc lại toàn bộ lịch sử Home hoặc nạp tất cả prompts cùng lúc.
