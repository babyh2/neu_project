# Phiên typography — 2026-11-07

Owner đã cấp ba URL font, yêu cầu thay các fallback trước: UVN Nhật Ký cho tiêu đề, UTM Talling cho sidebar/header, Unbounded cho văn bản thường. [Report](../../evidence/typography.md), [sources](../../../public/assets/fonts/SOURCES.md).

Font files local WOFF2 đầy đủ tiếng Việt; FontStyles server đọc registry, không gọi CDN. Giữ dependencies/config/index và các thay đổi sẵn có. Browser runner được bổ sung kiểm loaded FontFace và computed family trên từng route/viewport, cùng kiểm request font ngoài origin.

Evidence cũ giữ nguyên dưới snapshot cũ. Feature trạng thái needs_verification vì chưa tái nghiệm thu trọn bộ criteria lịch sử; không stage/commit/push/deploy.
