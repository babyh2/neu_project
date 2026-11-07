# Đối chiếu ảnh và layout theo Figma — 2026-11-07

Phạm vi: yêu cầu chủ dự án ghép tài nguyên, sửa ảnh/chữ dễ nhìn trên sáu trang và kiểm thử end-to-end. Đã hoàn tất phạm vi sửa layout/tài nguyên và E2E bên dưới.

Nguồn: [Figma Page 2](https://www.figma.com/design/DIheyYC86d4X7oJ9LxJWrt/Website-reBeat?node-id=2001-10). Đọc context và screenshot trực tiếp cho Home 2001:11, Product 2003:13, Rice Origins 2004:62, Partner 2004:100, Insight 2004:113 và Contact 2004:78. Session `6753448c-e0ca-4933-ba94-d9c74b0cfc0b`.

Ảnh nội dung được dùng từ image/ theo mapping owner đã cấp. Chỉ hai texture giấy bổ sung từ export Figma Home; screenshot Figma chỉ dùng đối chiếu. Không có font chính thức, vẫn dùng fallback. Giữ đúng yêu cầu copy footer trực tiếp của owner, kể cả dòng Paymet Guide lặp lại.

Thay đổi: hero desktop giữ composition và không kéo dãn ảnh; mobile tách nội dung và artwork theo flow. Dải lúa có canvas trong suốt dư được clip đúng khung; chữ Insight được đặt phía trên phần lúa thực. Logo nguyên vẹn, không lặp wordmark; ảnh bài viết không crop mất nội dung; footer chia cột responsive. Registry chứa kích thước PNG thật.

Lệnh kiểm tra: `npm run check`, `node scripts/verify-page-layout.mjs` (sau build, Node24/Chrome). Browser script kiểm tra click thật, năm viewport, ảnh/overflow/heading/footer, pixel alpha ảnh đè chữ hero, menu Escape, form demo invalid → correct → submit → reload và fallback khi chặn ảnh. Kết quả: **passing cho phạm vi báo cáo này**.

Đây không phải nghiệm thu toàn bộ các feature lịch sử; features.json tiếp tục needs_verification cho các acceptance đã mất hiệu lực sau thay đổi shared UI.

## Kết quả cuối

- HEAD giữ nguyên 6cbb740, không stage/commit/reset/push/deploy.
- Snapshot: 3c6ffc8fd9896dce233737c63f9c405dafcc8b17fe881314d8cb826e49a19ce5.
- Full check UTC: 2026-11-07T07:12:16.570Z, Node24.22.2/npm11.19.1, **11/11 bước đạt**. [Check bền](layout-resources-check.json).
- Browser UTC: 2026-11-07T07:12:56.378Z, Chrome156 headless production, **30/30 trường hợp**, sáu route ×1440/1024/768/390/320. [Geometry/alpha/form report](layout-resources-browser.json).
- Không ảnh tải hỏng, overflow ngang, heading/paragraph clip ngang hoặc alpha ảnh hero đục chạm chữ trong các vùng được quét; mỗi route hiển thị một H1/một footer/năm icons.
- Click chuột thật qua đủ sáu route; menu Escape trả focus về toggle. Form Partner: sáu lỗi khi rỗng → điền dữ liệu giả → không lỗi và hiện “Demo only. Nothing was sent.” → reload xóa draft. Không mutation request, query hoặc local/session storage. Chặn ảnh Home ST25 trả về placeholder có alt.
- [18 ảnh toàn trang desktop/mobile](layout-resources-visual-manifest.json) tại1440/390/320, PNG gốc ở artifacts/visual-repair. Đã xem tổng quan sáu trang, hero và footer.

## Mapping vị trí ảnh

| Figma / slot | Asset | Renderer và hình học |
| --- | --- | --- |
| Home Group19 2120:793 | heroComposite1440×1031 | Hero.tsx, giữ tỷ lệ, mobile sau copy |
| Product Group21 2122:1064 | productHeroArtwork1440×807 | CollectionHero.tsx, khung clip tới y570, lúa ở chân hero |
| Origins Group13 2098:197 | originsHeroArtwork1440×623 | OriginsHero.tsx, giữ tỷ lệ, mobile sau copy |
| Insight Group18 2116:595 | insightHeroArtwork1440×648 | InsightHero.tsx, khung clip tới y381, phần lúa dưới chữ |
| Home story/products/origins/stories | storyField; homeSt25/homeSengCu/productCollection; originsField; storyHeritage/storySt25/storyDongPhu | Đúng các slot owner cấp, ảnh card không kéo dãn |
| Product profiles và five collections | productSt25/productSengCu; collectionQueen/Luxury/HighQuality/Aroma/Ocop | Hai ảnh profile riêng Product, năm collections cùng ảnh owner chỉ định |
| Insight featured và six topics | insightFeatured và six insight*Image | FeaturedStory/InsightTopics, contain để không mất nội dung bài báo |
| Origins map và three region cards | originsMap/originsHaiPhong/originsNorthwest/originsDongPhu | GrowingRegions, bản đồ tĩnh và đúng thứ tự card |
| Header và footer | brandLogo; five social icons; certification1/2 | Logo nguyên vẹn, không lặp wordmark; ảnh chứng nhận contain |
| Figma Home backgrounds | paperTexture/paperBodyTexture2000×1410 | RootLayout CSS variables từ registry, không URL tạm trong UI |

Typography vẫn dùng system fallback; responsive gần thiết kế, không pixel-match. Social/policy/order/language/detail URL chưa được cung cấp vẫn disabled. Chưa chạy lại toàn bộ zoom/a11y/true-null-error matrix của mọi feature lịch sử; giữ needs_verification.
