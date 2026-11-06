# Trạng thái bàn giao

- Cập nhật: 2026-11-06, Asia/Saigon; source snapshot và thời điểm QA cuối ở [báo cáo HOME-06](../evidence/home-acceptance.md).
- Repository: `C:\BaiTap\NEU\neu_project`, main chưa có commit; giữ nguyên 17 file staged và index, không stage/commit/push/deploy.
- HARNESS-01, HOME-01..06 passing về cấu trúc với tài nguyên placeholder; chưa sẵn sàng production. Chỉ Home có UI; route dự kiến vẫn 404.
- HOME-03: ba product card, link/card IDs, ảnh null/true/error và bố cục 1440/390 đã kiểm chứng: [evidence](../evidence/home-03.md).
- HOME-04: Rice Origins và Business CTA đúng thứ tự, bốn chip/ảnh placeholder, desktop/mobile: [evidence](../evidence/home-04.md).
- HOME-05: ba Stories, footer hai cột Policies, contact/social/chứng nhận placeholder; browser/keyboard: [evidence](../evidence/home-05.md).
- Full `npm run check` với Node 24.22.2/npm 11.19.1: [report](../evidence/full-check.json). PATH mặc định là Node 20/npm 11.6 và làm doctor/test fail; chọn runtime trong `artifacts/runtime/`.
- HOME-06: Chromium production 1440/1024/768/390/320, keyboard/Escape, contrast và ảnh bền vững ở [báo cáo](../evidence/home-acceptance.md). Fixture ảnh/href thật và ảnh 404 đạt; registry đã khôi phục byte-for-byte về null.
- Ảnh, logo, font, URL, chính sách và chứng nhận thật chưa có. Chi tiết contact theo snapshot cần chủ dự án xác nhận trước phát hành; không gọi bản này production-ready.
- Tiếp theo: chủ dự án cung cấp ảnh hero/story/product/origins/articles/logo/chứng nhận, font chính thức, URL đích, policy/contact được duyệt và ý nghĩa EN/SE. Sau khi tích hợp, rà lại HOME-01..06 và QA thị giác/browser; chưa gọi placeholder là pixel match.
- Lịch sử phiên: [HOME-01/02](sessions/2026-11-06-home-01-02.md), [HOME-03/05](sessions/2026-11-06-home-03-05.md), [HOME-06](sessions/2026-11-06-home-06.md). Nợ thật: [tech-debt](../tech-debt.md).
