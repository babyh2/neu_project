# Phạm vi website Bảo Minh

Nguồn trạng thái duy nhất: [features.json](plans/features.json). “Done” trong báo cáo tương ứng **passing**; không thêm enum done. Tiêu chí Home giữ nguyên, Product có IDs riêng.

## Home đã hoàn tất về cấu trúc

HOME-01..06 passing với [QA placeholder](evidence/home-acceptance.md), [plan completed](plans/completed/home.md) và xác nhận chủ dự án ngày 2026-11-07. Code route / có đủ header/hero/sốliệu/story/products/origins/business/stories/footer. Ảnh/font/URL thật vẫn chờ; không đồng nghĩa sẵn sàng phát hành. Không đưa Home trở lại backlog chỉ để mở Product.

## Product được duyệt tiếp theo

[Thiết kế Product](design/product.md), [contract triển khai](product-implementation.md), [file-level plan](plans/active/product.md). Trang listing `/products` gồm shared header, hero, 2 hồ sơ gạo chi tiết và 5 collection cards. PRODUCT-01..04 passing cho cấu trúc placeholder theo [QA tích hợp](evidence/product-acceptance.md). Không có 5 trang collection hoặc 2 trang chi tiết.

| ID         | Kết quả cần đạt                                                              |
| ---------- | ---------------------------------------------------------------------------- |
| HARNESS-02 | Spec/reference, contracts, tasks/schema/prompts và handoff Product đầy đủ    |
| PRODUCT-01 | Route/data/shared nav/typed registry integration và hero, Home không hồi quy |
| PRODUCT-02 | 2 hồ sơ ST25/Séng Cù, thuộc tính và layout đảo chiều                         |
| PRODUCT-03 | 5 collection cards, 3+2 giữa desktop, CTA nullable                           |
| PRODUCT-04 | QA browser/a11y/registry Product và regression Home                          |

## Quy tắc tài nguyên và ngoài phạm vi

Chủ dự án cung cấp ảnh/font/URL sau; src/href=null hợp lệ, chỉ dùng placeholder có semantics đúng. /products là route kỹ thuật được lên kế hoạch; không tự gán business href hoặc bật Home menu. Footer Product được duyệt theo yêu cầu mới/ADR005; không filter/search/price/cart/checkout/forms/API/DB/i18n, detail pages hoặc UI các trang chưa duyệt.

Chỉ kết luận Product hoàn thành cấu trúc khi PRODUCT-01..04 passing với criteria/evidence. Full check đạt chưa thay browser QA; tài nguyên placeholder chưa là pixel match hoặc xác nhận marketing claims.

## Phạm vi mới ngày 2026-11-07

[ADR005](decisions/005-shared-footer-rice-origins.md) thay no-footer lịch sử. PRODUCT-05 thêm shared Footer giống Home; ORIGINS-01..04 triển khai trang thứ ba `/rice-origins` với Header/logo/Footer nguyên, hero, bản đồ minh họa + ba vùng và ba factors. [Plan hiện hành](plans/active/footer-origins.md), [spec](design/rice-origins.md), [contract](rice-origins-implementation.md), [prompts](prompts/expansion/README.md). HARNESS-03/04 chỉ chuẩn bị harness, product tasks chưa được triển khai. Resources vẫn null; không mở region detail, map SDK hoặc navigation mới. PRODUCT-01..04 passing thuộc snapshot trước footer, không chứng minh PRODUCT-05.

## Ba trang cuối được duyệt

Partner `/partners`, Insight listing `/insights`, Contact `/contact` theo [ADR006](decisions/006-remaining-pages-harness.md), [plan](plans/active/remaining-pages.md) và [contracts](remaining-pages-implementation.md). Partner inquiry và Contact fields là UI demo local, không gửi/store dữ liệu. Đây là ngoại lệ có giới hạn cho quy tắc no-forms ở giai đoạn Home/Product/Origins; không mở backend/API/CRM/article details/CMS. SITE-01 nghiệm thu cấu trúc toàn6page, không production-ready. Thứ tự phụ thuộc và trạng thái thực chỉ theo features.json.
