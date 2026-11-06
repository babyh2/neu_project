# Product — phiên 2: hai hồ sơ gạo và collections

```text
Tiếp tục Product Bảo Minh từ repository này. Đọc AGENTS/README/PROGRESS/features,
Product spec, product-implementation contracts và bước PRODUCT-02/03 trong active/product.md.
Kiểm tra Git, runtime và baseline. PRODUCT-01 phải passing; nếu dở, kiểm chứng việc dở trước.
Home đã done với placeholder; giữ regression, không làm lại hoặc thay assets/links đã có.

Lần lượt PRODUCT-02 rồi PRODUCT-03, mỗi lần một feature active.
PRODUCT-02: dùng RiceProfile component cho ST25 ảnh trái và Séng Cù ảnh phải desktop,
đủ 5 cặp thuộc tính/profile, divider nâu. Mobile đọc title→ảnh→rows. Text đúng spec, giữ nhãn
Distintictive Flavor theo Figma và note typo; không bịa organic certification/giá/nút mua profile.
PRODUCT-03: collections nền nâu, BAO MINH/dividers, đúng 5 card hàng3+2 giữa desktop.
Queen Rice, Luxury, High-Quality, Aroma, OCOP Specialties – 63 Provinces theo spec.
Mỗi card có ảnh và orderLinkId riêng, ORDER NOW; không nested anchors hoặc giả checkout.

src/href tiếp tục null, dùng AssetImage/ConfiguredLink thật; không tải tài nguyên ngoài.
Không thêm footer/filter/map/slideshow, API/DB/trang detail hoặc đổi framework/dependencies.
CSS Product scoped, không làm bleed global Home. Giữ Server Components/client islands hợp lý.

Kiểm chứng từng feature: check, browser desktop/mobile và grid 768, full copy/DOM order,
image true/null/error và link true/null bằng fixture local; restore registries và lưu report/ảnh.
Không dùng regex source hay build200 làm bằng chứng visual. Home phải regression nếu shared/CSS đổi.
Thiếu browser/evidence thì needs_verification; không ép hoàn thành vì giới hạn phiên.
Cuối phiên cập nhật features/PROGRESS/file tiếp tục; không stage/commit/push/deploy.
```
