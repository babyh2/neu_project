# Typography theo font owner cấp — 2026-11-07

Phạm vi: áp dụng UVN Nhật Ký cho các tiêu đề (h1/h2/h3), UTM Talling cho header/menu và Unbounded cho body trên sáu trang; giữ dòng hero nghiêng bằng file italic thật. Nguồn được owner chỉ định trong phiên, xem [source/license metadata](../../public/assets/fonts/SOURCES.md), [hash và glyph check](typography-font-files.json).

Bảy WOFF2: UVN regular/bold/italic/bold-italic, UTM regular/bold, Unbounded variable200–900. Đã giữ nguyên glyph và metadata gốc, kiểm toàn bộ mẫu tiếng Việt trong manifest. URL chỉ trong assets.ts; FontStyles là Server Component, sinh font-face một lần, preload ba face chính, display swap, không network ngoài khi dùng website.

Điều chỉnh kèm font: cỡ menu desktop/mobile, line-height heading, nhãn/body Product, số liệu/các card, khoảng label icon footer. Đồng bộ breakpoint menu tại1100 để menu tablet mở thành panel bên dưới header.

Kết quả cuối: **passing cho phạm vi typography, responsive và E2E của phiên này**. Các acceptance lịch sử tiếp tục needs_verification; báo cáo này chỉ xác nhận phạm vi typography, responsive và E2E mới.

## Kết quả kiểm tra

- HEAD6cbb740 giữ nguyên, không stage/commit/push/deploy.
- Snapshot: 6f053ad3afa5a17a27e9c5493f3103ae42c8c45b8c905a56a8819ed03027076a.
- Full check UTC 2026-11-07T09:32:19.240Z: **11/11 bước đạt**, Node24.22.2/npm11.19.1. [Check bền](typography-check.json).
- Browser UTC 2026-11-07T09:33:05.809Z: **30/30 trường hợp đạt**, sáu route ×1440/1024/768/390/320 trên Chrome156 headless production. [Browser report](typography-browser.json).
- Mỗi trường hợp kiểm đủ bảy FontFace ở trạng thái loaded, computed heading là UVN Nhat Ky, navigation là UTM Talling, body là Unbounded. Không request font ngoài origin và không lỗi JavaScript.
- Không ảnh tải hỏng, overflow ngang, heading/paragraph bị clip ngang hoặc phần ảnh hero đục chạm vùng chữ được quét. Mỗi trang một H1/một footer/năm icons.
- Click thật giữa sáu trang; menu mobile/tablet mở và Escape đóng/trả focus. Form Partner: empty → sáu lỗi → sửa và gửi demo → không lỗi → reload mất draft. Không query/storage/mutation request. Chặn ảnh ST25 vẫn có placeholder/alt.
- [18 ảnh JPEG desktop/mobile](typography-visual-manifest.json), PNG gốc ở artifacts/fonts/final-browser. Đã xem hero desktop/mobile320/390, tổng quan sáu trang desktop và footer; chữ tiếng Việt và layout sau font được giữ rõ.

Bằng chứng layout-resources trước đây chỉ áp dụng cho snapshot trước đổi font. Feature acceptance vẫn needs_verification vì chưa chạy lại mọi gate lịch sử về zoom/a11y/fixture; kết quả trên không tự đổi thành nghiệm thu phát hành.
