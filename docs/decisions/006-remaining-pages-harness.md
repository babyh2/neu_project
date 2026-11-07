# ADR 006 — Partner, Insight, Contact và QA toàn site

Trạng thái mới nhất: quota đã giải quyết sau nâng gói, cả3frame đã có context/PNG và gate -00 passing; xem phần bổ sung cuối ADR và [report hoàn tất](../evidence/design-gates-completion.md). Các đoạn mô tả quota bên dưới là bối cảnh quyết định ban đầu.

Ngày 2026-11-07, Asia/Saigon. Chủ dự án xác nhận ba trang Partner/Insight/Contact, yêu cầu xây trực tiếp harness hiện có và viết prompt cho phiên triển khai. Không giao code UI trong lượt này. Kế thừa [ADR005](005-shared-footer-rice-origins.md).

## Phạm vi được duyệt

- Sáu page: Home `/`, Product `/products`, Rice Origins `/rice-origins`, Partner `/partners`, Insight `/insights`, Contact `/contact`. Slug dùng reservedPath đang có, giữ nhãn menu PARTNERS/INSIGHT; không tạo aliases `/partner` hoặc `/insight`.
- Tái dùng Header/logo/Footer và dữ liệu site chung. Không copy Home hoặc chuyển chrome vào root layout làm trùng landmark. Không đổi nav items, languages, ORDER hay bật href khi chủ dự án chưa cấp.
- Thứ tự: hoàn tất PRODUCT-05/reverification đang dở → ORIGINS-01..04 → PARTNER-00..04 → INSIGHT-00..03 → CONTACT-00..03 → SITE-01. Một feature active, không triển khai song song.
- HARNESS-05 xây contracts/spec/tasks/prompts/check gates cho phần mở rộng; phụ thuộc HARNESS-01 để không buộc sửa trạng thái QA đang dở của Product/Home. Mọi task UI mới vẫn phụ thuộc chuỗi nghiệm thu sản phẩm trước.
- Chỉ listing Insight, không article detail/CMS/search/filter/pagination. CTA chưa có href dùng ConfiguredLink disabled, không route bài viết rỗng hoặc tất cả trỏ một nơi cho đủ chức năng.

## Forms: ngoại lệ được giới hạn

Quy tắc cũ “không forms” áp dụng Home/Product/Rice Origins. Partner có inquiry form rõ trong metadata và disclaimer prototype; Contact có bốn ô liên hệ. Mở phạm vi **UI demo cục bộ** cho hai trang này: nhập liệu bằng labels thật, validation và thông báo trung thực; không API/Server Action/CRM/email, không fetch/sendBeacon, không localStorage/cookie/analytics chứa dữ liệu nhập. Chỉ dùng dữ liệu fixture giả khi QA.

Partner submit chỉ xử lý client preventDefault; nếu hợp lệ hiện trạng thái “Demo only. Nothing was sent.”, không “sent/success/received”, không giả ticket/quote/file download. Form draft giữ trong component memory, unmount/reload mất dữ liệu; không hứa lưu. Native button/inputs/selects/textarea, lỗi liên kết aria-describedby và focus tới trường sai đầu tiên, không modal hoặc widget tự chế.

Contact metadata không có nút submit, map hoặc địa chỉ map URL bên phải. Baseline là bốn trường có label trong section, không tự thêm submit hoặc bản đồ/iframe. Nếu design context mới xác nhận thêm control thì cập nhật spec/criteria có trace trước code. Contact body có địa chỉ khác cách viết footer; giữ copy riêng theo layer và ghi pending editorial, không đổi footer toàn site để “đồng nhất”.

## Nguồn thiết kế và gate còn thiếu

Canvas2001:10, file DIheyYC86d4X7oJ9LxJWrt. Frame Partner2004:100 (1440×4137), Insight2004:113 (1440×2749), Contact2004:78 (1440×1651). XML trong docs/reference đã được đọc bằng Figma MCP trong lượt trước, giữ ID/copy/geometry gốc; lần này get_design_context cả ba vẫn trả quota Starter mặc dù người dùng đã đổi tài khoản trên Figma. Connector whoami trả handle Lê Mạnh Hùng, Starter/View. Không lưu email/user ID vào repo.

Metadata chỉ chứng minh structure/copy/coordinates, không chứng minh màu/artwork/crop/tương tác. Không tạo screenshot giả. PARTNER-00, INSIGHT-00, CONTACT-00 là gate đọc high-fidelity context+screenshot từng frame, cập nhật spec/asset slots và evidence trước UI của trang tương ứng. Hiện blocked vì quota. Khi gate mở, không dùng nguyên code tuyệt đối Figma làm implementation, không tải business assets/font vì chủ dự án bổ sung sau.

## Giữ trạng thái và evidence

Đầu lượt có thay đổi PRODUCT-05/source/tests và QA chưa chốt; các feature cũ giữ nguyên object/status/evidence như lúc bắt đầu, không dựa PROGRESS cũ để gán passing. Harness mới không sửa UI/config/deps/registries hoặc khôi phục fixture của phiên khác. Baseline/full check ghi failures thật, không tắt assertion/formatter để che lỗi. Source đang thay đổi bên ngoài lượt harness phải ghi nhận, không claim preservation nếu hash khác.

SITE-01 chỉ passing sau six-page browser/route/fixture/a11y/regression matrix với tài nguyên hiện có, không là production-ready, gửi form thật, deploy hoặc xác nhận claims. Ảnh/font/copy/href còn thiếu được liệt kê trong handoff; có resources mới thì invalidate/reverify phần ảnh hưởng.

## Bổ sung sau nâng gói — đóng visual gates ngày2026-11-07

Connector nay whoami Student/View; get_design_context cả3frame, get_metadata và get_screenshot đều thành công. Đã lưu/mở xem3PNG kích thước tự nhiên và context prototype đã bỏ temporary asset URLs. Blocker quota ở các đoạn trên là lịch sử, đã giải quyết; không lưu email/user ID vào repo. Context trả đầy đủ, không sparse, không cần suy diễn từ metadata-only.

Để hoàn thiện harness toàn site trước UI như chủ dự án yêu cầu, tách dependency **chuẩn bị design** khỏi **thực thi sản phẩm**: PARTNER-00/INSIGHT-00/CONTACT-00 chỉ phụ thuộc HARNESS-05, có thể đóng tuần tự bây giờ mà không code route/sections. Chuyển dependency sản phẩm sang bước đầu mỗi page: PARTNER-01 phụ thuộc PARTNER-00 + ORIGINS-04; INSIGHT-01 phụ thuộc INSIGHT-00 + PARTNER-04; CONTACT-01 phụ thuộc CONTACT-00 + INSIGHT-03. Không bỏ dependency UI hoặc chạy nhiều feature active. Đây là điều chỉnh vị trí gate, không miễn criteria/evidence.

Visual quyết định: Partner hero chỉ olive, không artwork mới; context chỉ dropdown values không full options nên giữ lựa chọn demo ghi giả định. Insight hero lặp cùng ảnh lúa4lần, có6ảnh cards; featured thực sự panel xám không image fill, bỏ ImageId proposed chưa từng triển khai và đặt imageId:null; không invent ảnh featured. Contact phần phải trắng trống, không map/submit. Shared Footer theo Home và resources/src/href nullable vẫn ưu tiên user yêu cầu; không business assets/font downloads hay UI code lần này.

Mobile/interactions không được chứng minh chỉ từ static context: giữ responsive/validation/local form assumptions và QA browser trước product passing. Các task -00 passing là hoàn tất reference/spec/contract, không đồng nghĩa page UI đã triển khai hoặc SITE-01 đạt.
