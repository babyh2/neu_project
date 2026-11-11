## Thay đổi chủ dự án ngày 2026-11-11

[ADR007](decisions/007-languages-contact.md) và [plan](plans/active/languages-contact.md) bổ sung năm ngôn ngữ, thay EN/SE bằng dropdown; text thuộc ứng dụng được dịch bằng catalog tĩnh. Contact body theo ảnh và trang nguồn mới: thông tin/form bên trái, map cao toàn cột phải, nút gửi demo local. Các giới hạn layout hai panel bằng nhau/no-submit/ngôn ngữ chỉ link bên dưới là lịch sử cho scope đã thay. Store URL nguồn trả404 nên registry giữ null. Không đổi form sang gửi thật.

## Điều hướng và bản đồ được chủ dự án cấp — 2026-11-07

Chủ dự án yêu cầu bỏ toàn bộ chữ “Coming soon” ngày2026-11-07. Link null tiếp tục là text không tương tác, không tự điền URL. Các link/button hoạt động nâng3px và giảm opacity còn0.88 khi hover bằng chuột; thẻ article nâng cả thẻ một lần. Reduced motion bỏ chuyển động, giữ phản hồi màu và focus bàn phím.

Yêu cầu mới thay thế giới hạn null/no-map lịch sử trong phạm vi sau:

- ORDER và năm collection cards đến Contact; ba thẻ Home đến hai hồ sơ gạo/collections trong Products. View all products đến đầu Products; Read Insight đến topics; business CTA đến Contact.
- Quote CTA đến #partner-inquiry cùng trang; menu hiện tại gạch chân trên desktop và mobile.
- Ba bài Home, sáu bài Insight và Facebook/Shopee/Lazada/TikTok dùng URL được cấp trong links.ts. HTTPS mở tab mới với noopener noreferrer; link nội bộ/anchor cùng tab. Instagram/featured article/policies/ngôn ngữ chưa cấp vẫn null.
- Contact nhúng Google Maps theo địa chỉ công ty hiện có: 123 Dinh Cong Ha, Hanoi, Vietnam; không đoán tọa độ. URL iframe qua links.contactMap. Hai panel bằng width/height, cạnh nhau desktop và xếp dọc mobile. Request bản đồ được duyệt riêng; form vẫn demo local, không gửi dữ liệu nhập cho Google hoặc bên khác.
- Figma MCP lấy được page metadata nhưng hết quota Starter trước context/PNG của reference bên trái Contact. Bố cục bản đồ theo kích thước được yêu cầu trực tiếp; chưa đối chiếu được reference đó.
- Acceptance cũ bị ảnh hưởng giữ needs_verification; [bằng chứng mới](evidence/navigation.md) xác nhận phạm vi điều hướng/map.

# Cập nhật tài nguyên đã được chủ dự án cấp — 2026-11-07

Yêu cầu trực tiếp của chủ dự án ngày 2026-11-07 thay thế các giới hạn placeholder bên dưới cho phạm vi đã được cấp:

- Chủ dự án đã cấp UVN Nhật Ký cho heading, UTM Talling cho header/menu và Unbounded cho body. Font local WOFF2 tại public/assets/fonts; URL/family/weight qua assets registry và FontStyles server component. Xem [nguồn font](../public/assets/fonts/SOURCES.md) và [typography evidence](evidence/typography.md).
- Sáu đích điều hướng Home, Products, Rice Origins, Partners, Insight và Contact đã được xác nhận; Rice Origins có mục menu riêng.
- Ảnh từ `image/` được sao chép vào `public/assets/supplied/`, giữ riêng ảnh Home/Product và tham chiếu qua assets registry. Width/height là metadata PNG thật.
- Hai texture giấy được tải từ asset export của Figma Home 2001:11; không dùng screenshot thiết kế làm UI. URL runtime chỉ là đường dẫn nội bộ.
- Footer chung có năm social icons, hai cột nội dung và hai ảnh chứng nhận theo yêu cầu chủ dự án. Social/policy/order/language URLs chưa cấp vẫn null.
- Hero giữ tỷ lệ và khoảng trong suốt của ảnh xuất; riêng dải lúa Product/Insight được đặt trong khung clip để bỏ phần canvas trống phía dưới, không sửa file ảnh.
- Báo cáo đối chiếu và kiểm thử: [layout resources](evidence/layout-resources.md). Những mục bên dưới mô tả contract placeholder ban đầu và tiếp tục áp dụng cho tài nguyên/đích chưa cấp.

# Contracts ảnh và liên kết

## Nguồn duy nhất

- [assets.ts](../src/content/assets.ts): image/font source, alt, decorative, metadata thực.
- [links.ts](../src/content/links.ts): href thật và reservedPath tương lai.
- src/content/home.ts (đã có): text, thứ tự section và ID tham chiếu registry.

Không gắn URL ảnh/nút rải rác trong component, CSS hoặc content Home. Next.js quản lý assets build và CSS imports; không hardcode _next URL vào UI. Font source cũng nằm registry; khi được cung cấp, loader tạo @font-face một lần hoặc tạo stylesheet được ghi nhận cùng manifest, không dùng Google Fonts bên ngoài tự ý.

## Asset contract đang tồn tại

Image: `{src: string|null, alt: string, decorative: boolean, width: number|null, height: number|null}`. Font: `{src: string|null, family: string|null, weight: string|number|null}`. Không đoán kích thước file thật. src chỉ chấp nhận `/assets/...` hoặc URL https đã được chủ dự án duyệt; không data URL, javascript:, tracking pixel hoặc URL lấy trộm từ Figma.

Nếu src=null: không render img có src rỗng; hiển thị placeholder CSS đúng tỷ lệ thiết kế (tỷ lệ khung khác metadata file). Tài nguyên trang trí để alt="" và aria-hidden nếu phù hợp; placeholder trang trí không cần đọc. Ảnh thông tin phải có mô tả hữu ích. Nếu ảnh cấu hình bị lỗi tải, đổi sang placeholder và giữ tỷ lệ, không để icon ảnh vỡ. Dùng lazy loading dưới fold; hero/logo không lazy. Ảnh thật cần width/height khi biết để hạn chế nhảy layout.

heroComposite dự kiến là artwork không chữ, có nền ruộng + người + thúng gạo. Nếu chủ dự án đưa nhiều lớp riêng, mở rộng registry và ghi thay đổi; không khóa mọi pixel vào một ảnh screenshot. Tạm dùng serif/system sans, không giả nhận font chính thức. Các chứng nhận chưa có ảnh phải dùng placeholder trung tính, không vẽ lại dấu chứng nhận.

## Link contract đang tồn tại

`{href: string|null, reservedPath: string|null}`. reservedPath chỉ là đề xuất quy hoạch, không tự biến thành href. home duy nhất có href="/"; các URL còn lại chờ chủ dự án.

- href hợp lệ: route nội bộ bắt đầu một dấu / (không //), https://, mailto:, tel:.
- href=null: render span hoặc khối không tương tác với aria-disabled="true" và nhãn ngắn “Coming soon” có thể nhìn thấy; không cho vào tab order như một link thật. Logo có thể link /.
- Không dùng href="#", href rỗng, javascript: hoặc handler giả. Chưa có URL nên không hiển thị button có thể bấm mà không làm gì.
- Link nội bộ thật dùng next/link; external/mailto/tel dùng anchor, có focus-visible; không ép tab mới, nếu cần thì rel=noopener noreferrer.
- Ảnh trong card đi cùng link của card; không lồng link. StoryField và hero là ảnh nội dung/trang trí, không tự tạo đích điều hướng.
- Địa danh là link tương lai, không state filter. ORDER chỉ là link tương lai, không checkout.
- EN/SE giữ đúng label; null cho tới khi ý nghĩa/đích được xác nhận. Không triển khai i18n bịa.

## Gắn tài nguyên sau này

1. Chép file đã có quyền sử dụng vào public/assets/.
2. Điền src, alt/metadata vào đúng ID; font điền family/weight.
3. Điền href của ID khi URL/trang đích có thật. Giữ reservedPath để truy nguyên quyết định.
4. Chạy check, mở trình duyệt kiểm tra ảnh tải được, vị trí crop, keyboard và link đích.
5. Chuyển các feature bị ảnh hưởng về needs_verification nếu bằng chứng cũ mất hiệu lực.

Ảnh thật và URL chưa có không chặn nghiệm thu bố cục placeholder; luôn ghi thiếu gì. Không coi placeholder là nghiệm thu phát hành.

## React/TypeScript/Next

Types ở src/content/types.ts; content/props có kiểu rõ, không any. AssetImage và ConfiguredLink trả JSX; không DOM renderer thủ công. Handler onError nằm client island nhỏ. Không truyền src=null vào next/image. Ảnh local đủ metadata có thể dùng next/image; remote chưa cấp URL không mở wildcard remotePatterns. Nếu cần img cho error/placeholder wrapper phải ghi lý do và xử lý lint cục bộ, không tắt toàn bộ rule. Font thật có thể dùng next/font/local sau khi nhận file; không tải font ngoài ở build.

## Product contracts dự kiến

[Product implementation](product-implementation.md) sở hữu tên IDs/data/interfaces dự kiến. Registry hiện tại không bị sửa ở lượt harness. Product route và collection links/ảnh vẫn chờ implementation/tài nguyên; null policy chung giữ nguyên. Không copyProduct link vàoHome hoặc dùng reservedPath như href tự động.

## Contract mở rộng hiện hành

Product contracts phần trên đã triển khai; registry vẫn pending resources. [Footer/Rice Origins contract](rice-origins-implementation.md) sở hữu năm ImageIds dự kiến và shared Footer data. `/rice-origins` được duyệt làm route kỹ thuật, `links.riceOrigins.href` vẫn null và reservedPath không dùng làm href. Không thêm URL/thẻ bấm hoặc map coordinates từ suy đoán.

## Ba trang cuối

[Remaining-pages contract](remaining-pages-implementation.md) sở hữu field IDs/form demo/image/link IDs dự kiến. Giữ partners/insights/contact.href null ngay cả khi route đã implement; reservedPath không fallback href. Partner submit demo và Contact fields không gửi/store dữ liệu, không tự tạo tel/mailto/map/article links.
