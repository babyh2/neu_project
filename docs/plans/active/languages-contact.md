# Năm ngôn ngữ và Contact mới — yêu cầu 2026-11-11

Nguồn thay đổi: yêu cầu trực tiếp của chủ dự án trong phiên này. Thực hiện tuần tự hai feature độc lập trên sáu page đã có; không yêu cầu nghiệm thu lại toàn bộ backlog trước khi thay đổi. Không stage/commit/push/deploy.

## SITE-02 — ngôn ngữ (thực hiện trước)

- Dropdown native chung desktop/mobile: English, Svenska (`sv`), 简体中文 (`zh`), 한국어 (`ko`), 日本語 (`ja`); mặc định English.
- Catalog tĩnh đủ nội dung sáu page, header/footer, CTA, form/options/errors/demo, alt/ARIA và title. Tên thương hiệu/sản phẩm, địa danh, email, số điện thoại giữ danh tính. Không dịch text nhúng trong ảnh được cấp hoặc nội dung bên trong Google Maps do bên thứ ba quản lý.
- Server Components giữ assembly/layout; client leaves dịch text, các islands tương tác dùng cùng locale. Lưu duy nhất lựa chọn ngôn ngữ trên thiết bị; không lưu dữ liệu form. Đổi locale không reset draft/scroll/route. Cập nhật `html.lang` và metadata text phía client.
- Files: src/content/translations.ts; src/components/i18n/*; text leaves trong components; layout/provider; bỏ hai lựa chọn link ngôn ngữ cũ khỏi UI.
- Harness: test đủ catalog/locale/invalid locale/English fallback, browser 6 routes × 5 locales × desktop/mobile, dropdown keyboard, navigation/reload, form errors/demo và không request dịch/network submit. Full check và snapshot/time/screenshots.

## CONTACT-04 — thiết kế Contact (thực hiện sau SITE-02)

- Nguồn chủ dự án: ảnh trong hội thoại và [trang tham chiếu](https://gaobaominh.vn/lien-he), đã mở ngày 2026-11-11. Nguồn mới thay bố cục Figma Contact cũ trong phạm vi body; shared Header/Footer giữ.
- Khung trắng: cột trái ≈40%, phải ≈60%; trái có heading văn phòng, địa chỉ/hotline/email, nút hệ thống cửa hàng, panel form xám nhạt. Phải là Google Maps đã được cấp URL, cao toàn bộ cột trái. Mobile stack thông tin → form → map.
- Bốn control: tên/email cùng hàng desktop, điện thoại full width, nội dung textarea; nhãn accessible, nút gửi kiểu viền kép xanh. Form chỉ demo local, preventDefault, thông báo không gửi/không lưu; không backend/email/CRM/storage.
- Copy theo nguồn mới, được bản địa hóa đủ năm ngôn ngữ; href chỉ links.ts, không bịa bản đồ hay cửa hàng. URL cửa hàng lấy từ nguồn tham chiếu được chủ dự án yêu cầu.
- Files: content/contact.ts; contact components/CSS; links registry nếu cần; tests Contact/HTTP; cập nhật spec/contract với trace nguồn mới trước UI.
- Browser 1440/1024/768/390/320 và zoom200%, keyboard/focus, no overflow; đối chiếu ảnh nguồn, form no-network/no-persist, regression sáu trang; full check.

## Trạng thái/evidence

Chỉ một feature active. Giữ evidence lịch sử; đánh needs_verification cho phạm vi shared text/layout bị thay đổi. Passing chỉ cho scope mới có evidence đủ, không nâng trạng thái acceptance lịch sử. Evidence bền ghi source snapshot và thời gian thật; ảnh trong docs/evidence/visual. Progress ≤100 dòng.
