> Plan lịch sử cho PRODUCT-01..04 đã QA. Backlog mới và override no-footer ở [footer-origins](footer-origins.md). Không chạy lại các bước cũ; features.json sở hữu trạng thái.

# Execution plan — Product

Nguồn trạng thái duy nhất: [features](../features.json). [Spec](../../design/product.md), [contracts](../../product-implementation.md). Home đã done/passing với placeholder, không làm lại. Plan này ghi file **dự kiến**, chưa khẳng định chúng đã tồn tại. Mỗi lần một feature active.

## HARNESS-02 — lượt hiện tại

- Kết quả: Product spec đọc từ frame, contract tài nguyên, feature state/validator và prompt dùng được; đóng Home plan.
- Phụ thuộc: HARNESS-01 và HOME-06 passing; đọc code/evidence hiện có.
- File sửa: AGENTS/README/index/product/architecture/contracts/testing/PROGRESS; features.json; feature-state.mjs và harness.test.mjs.
- File tạo: design/product.md, product-implementation.md, plan này, prompts/product, reference PNG/XML, ADR 004 và evidence handoff.
- Contract: không sửa app source/lockfile/.agent, không tạo /products/ route; Home passing giữ nguyên, không đổi enum thành done.
- Xác minh: baseline/full check, schema positive/negative tests PRODUCT, nội bộ links/limits, source/index preservation và audit đọc repo.
- Kết thúc: HARNESS-02 passing với evidence; PRODUCT-* not_started. Rủi ro: tài nguyên thiếu không chặn spec, browser QA sản phẩm chưa có.

## PRODUCT-01 — route, contracts, shared header và hero (phiên 1)

- Kết quả: /products render Product heading/hero thật, các phần chưa làm không scaffold rỗng.
- Phụ thuộc: HARNESS-02 + HOME-06 passing.
- Tạo src/content/registry-types.ts: ImageId/LinkId chung từ registries, không runtime cycle.
- Tạo src/content/site.ts: navigation/languages shared; sửa home.ts re-export IDs và dùng cùng nav, giữ mọi text/data Home.
- Sửa AssetImage/ConfiguredLink/Header/MobileNavigation imports, prop activeLinkId mặc định Home và ariaCurrent forwarding ở ConfiguredLink; Footer chỉ đổi type import khi cần.
- Sửa src/content/assets.ts/links.ts thêm IDs null theo contract; không đổi giá trị cũ.
- Tạo src/content/product.ts: types + hero/data profiles/collections theo spec (có thể khai báo đủ data trước, không giả render đã hoàn thành).
- Tạo src/app/products/page.tsx, components/product/ProductPage.tsx và CollectionHero.tsx; route metadata Product, một H1.
- Sửa globals.css chỉ thêm .product-* hoặc tạo scoped module; dùng token hiện có, không tạo bộ base/theme thứ hai.
- Sửa tests/next-server.test.mjs: thay assertion /products/404 bằng GET /products 200 có heading/metadata; vẫn giữ Home smoke và private/other routes404.
- Bổ sung tests/product-contracts.test.mjs: type/key references, null link/image, số lượng profiles/collections; đưa vào npm test/check entry points.
- Giữ: route kỹ thuật /products, products.href vẫn null; không business links/images thật, không Footer/cart/filter.
- Xác minh: full check; browser 1440/390 và keyboard menu/current page; Home 1440/390 để kiểm tra refactor không đổi UI; thử fixture local và restore registry byte-for-byte.
- Kết thúc: PRODUCT-01 passing với evidence ánh xạ criteria. Rủi ro: imports coupling Home, CSS bleed; nếu chưa có browser giữ needs_verification.

## PRODUCT-02 — hai hồ sơ gạo (phiên 2, trước)

- Kết quả: ST25 ảnh trái/thông tin phải; Séng Cù thông tin trái/ảnh phải; hai divider nâu.
- Phụ thuộc: PRODUCT-01 passing.
- Tạo components/product/RiceProfile.tsx (dùng chung cho cả 2), sửa ProductPage.tsx/product.ts và CSS scoped.
- Interface: RiceProfileData, ảnh qua AssetImage, thuộc tính semantic dl/dt/dd; đúng 5 rows/profile, không giá/CTA tự thêm.
- Sửa/add tests chỉ cho behavior/data thật; không dùng regex source làm bằng chứng visual.
- Xác minh: check, browser 1440/390, thứ tự DOM mobile title→ảnh→rows, nội dung label/value đầy đủ, ảnh null/error không vỡ, Home regressions khi CSS/shared thay đổi.
- Kết thúc: PRODUCT-02 passing. Rủi ro: text dài/hẹp và tên cong chưa có font; ước lượng có ghi chú, không tạo ảnh chữ.

## PRODUCT-03 — collections 3+2 (phiên 2, sau)

- Kết quả: nền nâu, BAO MINH giữa/dividers và đúng 5 collection cards, desktop 3+2 căn giữa.
- Phụ thuộc: PRODUCT-02 passing.
- Tạo components/product/CollectionGrid.tsx, CollectionCard.tsx; sửa ProductPage/product.ts/CSS scoped và contract tests.
- Interface: CollectionData với imageId/orderLinkId riêng; CTA dùng ConfiguredLink, không nested anchor.
- Giữ đúng 5 titles/ORDER NOW; tất cảsrc/href vẫnnull, không suy luận ảnh lặp nghĩa là một sản phẩm.
- Xác minh: check; browser 1440/768/390, hàng cuối giữa, 5 pending CTA, fixture thật/null/error, keyboard không có focus giả.
- Kết thúc: PRODUCT-03 passing. Rủi ro: hàng cuối stretch hoặc collectiontitle dài bị cắt; không thêm footer.

## PRODUCT-04 — QA tích hợp và regression Home (phiên 3)

- Kết quả: Product đủ vùng theo frame3422px và được nghiệm thu cấu trúc, Home không hồi quy.
- Phụ thuộc: PRODUCT-03 passing; đọc QA Home trước và evidence từng bước Product.
- Sửa file thật do lỗi QA; không tái thiết kế, đổiframework hoặc mở trang khác.
- Tạo docs/evidence/product-acceptance.md và visual/product-* ảnh bền; ánh xạ mọi criteria, note placeholder/font/copy bất định.
- Kiểm chứng Product 1440/1024/768/390/320, một H1/heading/alt/focus/contrast, menu keyboard/Escape/aria, không overflow/hydration error/network ngoài được phép.
- Home regression1440/390 + menu/sốsection/registry/text; nếu shared components bị đổi thì invalidate và reverify đúng phần Home bị ảnh hưởng, không làm yếu criteria.
- Kiểm chứng actual href fixture và ảnhnull/error, khôi phục đúngregistry; routeprivate/unimplemented404, Product200.
- Chạy full check; sửa docs hiện trạng/PROGRESS/features/tech-debt; không claim pixel-match khi artwork chưa có.
- Kết thúc: PRODUCT-01..04 passing hoặc ghi rõ needs_verification/blocker thật; không deploy. Rủi ro: browser thiếu hoặc tài nguyên chưa có → nghiệm thu cấu trúc có giới hạn, không production-ready.

## Context và điểm dừng

Ba phiên là partition theo dependencies, không dự đoán token model chưa biết. Đầu phiên chỉ đọc entry points + spec/contract/step liên quan; không nạp mọi lịch sử Home. Nếu sắp hết context, dừng ở feature đủ kiểm chứng gần nhất, cập nhật PROGRESS/file đang sửa và dùng resume prompt. Không đánhpassing để đủ số phiên.
