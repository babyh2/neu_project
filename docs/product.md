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

Chủ dự án cung cấp ảnh/font/URL sau; src/href=null hợp lệ, chỉ dùng placeholder có semantics đúng. /products là route kỹ thuật được lên kế hoạch; không tự gán business href hoặc bật Home menu. Không Footer Product vì frame không có; không filter/search/price/cart/checkout/forms/API/DB/i18n, detail pages hoặc UI các trang chưa duyệt.

Chỉ kết luận Product hoàn thành cấu trúc khi PRODUCT-01..04 passing với criteria/evidence. Full check đạt chưa thay browser QA; tài nguyên placeholder chưa là pixel match hoặc xác nhận marketing claims.
