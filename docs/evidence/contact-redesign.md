# CONTACT-04 và SITE-02 — nghiệm thu scope mới

Checked at: 2026-11-11T16:06:04.286Z. HEAD bb96994 + uncommitted working tree; snapshot ff7e32912c09983a310c987c16fa099c6bb12adf5940a2dc9fb4f657e0f4258f. Node24.22.2/npm11.19.1, Chrome/157.0.8103.39. [Plan](../plans/active/languages-contact.md), [ADR007](../decisions/007-languages-contact.md).

## Kết quả

[Full check](contact-redesign-check.json): 11/11 steps, exit0. [Chrome report](contact-redesign-browser.json): 160/160 cases, gồm150 tổ hợp sáu routes × năm locales × 1440/1024/768/390/320. Mỗi case so toàn bộ text nodes với English→catalog, kiểm alt/ARIA/placeholder/title/description, một H1/main/footer, đúng5options, bounds và scrollWidth ≤ documentElement.clientWidth+1 (loại trừ vùng scrollbar).

| Criteria | Bằng chứng | Kết quả |
| --- | --- | --- |
| SITE-02 dropdown/catalog/toàn bộ chữ ứng dụng | 150 matrix cases, native ArrowDown/focus, catalog coverage test; tất cả labels/options/errors/CTA/footer và document.lang/metadata | Pass |
| SITE-02 preference và form | navigation/reload/invalid saved value; locale-only localStorage, Partner errors/demo/draft giữ khi đổi locale, no POST/service dịch | Pass |
| CONTACT-04 thiết kế | 25 Contact locale/viewport cases: map cùng top/height cả cột trái trên desktop, cột map rộng hơn; mobile fields→map cao360px; name/email row trên1000px, stack khi hẹp | Pass |
| CONTACT-04 form | 5 localized local-demo cases; no POST/navigation, draft giữ; Tab đúng4fields→send, outline visible, Enter không query, reload không giữ draft | Pass |
| CONTACT-04 zoom | Chrome settingsPrivate.setDefaultZoom(2) trong profile riêng, getDefaultZoom=2 và DPR2, actual reflow; bounds/4fields và ảnh viewport map | Pass |
| Regression | Cùng full matrix trên Home/Product/Origins/Partner/Insight, English và4locale; HTTP routes/private404/chrome contracts giữ, full check | Pass cho scope thay đổi |

## Đối chiếu nguồn và ảnh

Chủ dự án cấp ảnh trong hội thoại và [Contact nguồn](https://gaobaominh.vn/lien-he). Đã mở và lấy nguyên iframe src của doanh nghiệp từ HTML nguồn. URL nằm duy nhất trong links.ts; contract kiểm nguyên pb/business ID, không đoán tọa độ. Map hiện đúng doanh nghiệp/marker như ảnh. Body trắng, trái thông tin/store button + panel xám, phải map, button xanh viền kép; Header/Footer shared giữ. Khác biệt có chủ đích: default English và4locale mới, nhãn accessible visually hidden, notice demo luôn hiện, body dùng Arial để gần nguồn, field stack trên tablet/mobile tránh cắt placeholder. Không pixel-match Figma cũ.

Đã mở xem Contact1440/1024/768/390/320 (English/Japanese đại diện), Home Swedish1440/390, Product Japanese390, Origins Chinese1440, Partner Korean1440, Insight Japanese390 và zoom200% map. Full screenshots và map viewport screenshots nằm trong results/mapScreenshots của report. Ví dụ:

- [Contact desktop](visual/contact-redesign-contact-1440-en.jpg), [1024](visual/contact-redesign-contact-1024-en.jpg), [768](visual/contact-redesign-contact-768-en.jpg).
- [Japanese mobile](visual/contact-redesign-contact-390-ja.jpg), [320](visual/contact-redesign-contact-320-en.jpg), [map320 thực trong viewport](visual/contact-redesign-contact-320-en-map.jpg).
- [Zoom200% toàn trang](visual/contact-redesign-contact-real-zoom200.jpg), [map trong viewport zoom200%](visual/contact-redesign-contact-real-zoom200-map.jpg). Chrome có thể để trắng iframe ngoài viewport trong ảnh toàn trang; ảnh viewport riêng xác nhận Google Maps thực đã tải, không dùng ảnh giả thay iframe.

Màu Contact: body303030/ffffff 13.20:1; placeholder696969/ffffff 5.49:1; buttonffffff/073b2f 12.53:1. Focus outline3px và keyboard được kiểm.

## Sửa lỗi từ QA và giới hạn

- Swedish stats từng tràn23px tại320: min-width và wrapping đã sửa. Lượt cuối xem ảnh phát hiện English menu lấn vào scrollbar; siết assertion từ innerWidth sang clientWidth và áp dụng responsive logo cho tất cả locale. Chạy lại đủ150 matrix cases sau sửa, không bỏ assertion.
- Contact map dùng exact owner-reference embed thay query map cũ; company address/hotline theo nguồn mới, footer không sửa copy. Name/email stack dưới1000px; map stack dưới768px.
- Đích store từ nguồn /he-thong-cua-hang trả404; storeLocations.href=null và nút hiển thị aria-disabled. Chờ URL hợp lệ, không link404 hay redirect giả.
- Form vẫn demo local, không gửi thật/email/CRM/backend/storage. Chỉ nhớ locale. Chữ nhúng trong ảnh và nội dung Google Maps thuộc bên thứ ba giữ nguyên; tên riêng/mã sản phẩm/số/email giữ danh tính. Catalog chưa có review biên tập độc lập bởi người bản ngữ. Static HTML mặc định English; locale thiết bị áp dụng sau hydration, không URL/SEO riêng từng ngôn ngữ.
- SITE-02 reverified trước CONTACT-04; các acceptance lịch sử giữ needs_verification, SITE-01 chưa được nâng. Old no-submit/EN-SE/equal-map-field evidence không còn áp dụng scope mới. Assets/font URLs/config/dependencies/AGENTS giữ; Git staged diff rỗng ở đầu và cuối, không stage/commit/push/deploy.

Bản English cũng đã dịch hai prefix Footer tiếng Việt và câu quote Home sang tiếng Anh; source content gốc giữ, English overrides và alias dùng chung catalog cho các locale còn lại. HTTP smoke kiểm câu quote tiếng Anh mới, catalog tests kiểm cả ba trường hợp và fallback key không thuộc own properties. Sau thay đổi này đã chạy lại full check và đủ160 Chrome cases ở snapshot nêu trên.
