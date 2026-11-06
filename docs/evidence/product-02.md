# PRODUCT-02 — kiểm tra phần đã triển khai

- Thời điểm: 2026-11-06T18:21:09Z; working tree snapshot `9cb8f36e27dfd6f6744f1a7dff051364db110ba6510028bea3697778056e652d` (trước cập nhật report/status). HEAD `7b6cef2`; không stage/commit.
- Runtime pin: Node 24.22.2/npm 11.19.1; `npm run doctor` đạt. `npm run check` đạt 11/11 bước, gồm format, lint, typecheck, contract, build và HTTP smoke. `full-check.json` lưu kết quả.
- `RiceProfile` dùng chung cho ST25 và Séng Cù, `h2` duy nhất mỗi profile, ảnh `AssetImage`, 5 cặp `dl/dt/dd` theo `product.ts`. Thứ tự DOM title → ảnh → rows. CSS Product đảo cột desktop cho ảnh trái/phải và tạo hai dải nâu; breakpoint 700px xếp dọc.
- Text đúng Product spec, gồm title “Séng Cù”, value “Seng Cu”, và nhãn “Distintictive Flavor”. Nhãn này là typo trong Figma, cần xác nhận trước phát hành. Copy “organic” được giữ theo thiết kế, không tuyên bố chứng nhận.
- `assets.ts` SHA-256 `afdea17fd00c8f8010568d1df980cbdea55f86e4c99b5b9295fb1349e8a1e553`; `links.ts` SHA-256 `333013164168a282e950807c9c26e39e5e7030f36f506f72492a5b624c39f173`. Chưa thay src/href; đều giữ null cho Product.

## Chrome QA bổ sung — 2026-11-06T18:27:13Z

- Chrome responsive 1440×700: [ST25](visual/product-02-1440-chrome.png) ảnh trái/thông tin phải; [Séng Cù](visual/product-02-1440-seng-cu-chrome.png) đảo chiều. Hai divider nâu hiển thị, không thấy chữ tràn ngang trong viewport đã xem.
- Chrome responsive 390×700: [hero](visual/product-02-390-chrome.png), [ST25 rows](visual/product-02-390-rows-chrome.png), [Séng Cù](visual/product-02-390-seng-cu-chrome.png). Accessibility tree theo thứ tự heading → image → list 5 label/value cho cả hai. Full copy được đối chiếu trong tree với spec, gồm nhãn typo và phân biệt “Séng Cù”/“Seng Cu”. Không thấy cắt chữ trong phần đã xem.
- Fixture SVG local cho `productSt25` render ảnh thật trong [true](visual/product-02-image-true-chrome.png). Đổi src sang đường dẫn thiếu render placeholder trong [error](visual/product-02-image-error-chrome.png). Null hiện trong các screenshot baseline. `assets.ts` được khôi phục byte-for-byte: SHA-256 `afdea17fd00c8f8010568d1df980cbdea55f86e4c99b5b9295fb1349e8a1e553`; `links.ts` vẫn `333013164168a282e950807c9c26e39e5e7030f36f506f72492a5b624c39f173`. Fixture file đã xóa.

PRODUCT-02 passing cho cấu trúc placeholder. Chrome có extension và DevTools overlay; các lỗi console từ chúng không được coi là bằng chứng ứng dụng sạch. PRODUCT-04 vẫn cần QA tổng.
