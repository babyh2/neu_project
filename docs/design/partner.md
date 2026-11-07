# Partner — đặc tả đã đối chiếu Figma context và screenshot

[Figma2004:100](https://www.figma.com/design/DIheyYC86d4X7oJ9LxJWrt/Website-reBeat?node-id=2004-100), 1440×4137. [XML nguồn](../reference/partner-metadata.xml), đọc từ canvas2001:10 ở lượt trước. Đã nhận context đầy đủ và [PNG1440×4137](../reference/partner-current.png), mở xem đối chiếu ngày2026-11-07. [Context prototype đã bỏ URL tạm](../reference/partner-design-context.txt) chỉ là reference, không app source. [ADR006](../decisions/006-remaining-pages-harness.md) chốt giới hạn suy luận; không suy palette/artwork từ hình chữ nhật layer.

## Bố cục và copy thấy trong metadata

| Vùng               | y desktop xấp xỉ | Nội dung                                                                                                               |
| ------------------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Header/hero        | 0–720            | Shared chrome; eyebrow - LAND - PEOPLE - TRADITION; H1 Your partner for Vietnamese specialty rice; CTA REQUEST A QUOTE |
| Why work           | 790–1218         | - WHY WORK WITH BAO MINH; H2 Built on rice expertise and local connections.; 3 thẻ numbered                            |
| Partnership models | 1301–1909        | - PARTNERSHIP MODELS; H2 Let’s grow together.; 4 thẻ numbered                                                          |
| Supply chain       | 1983–2400        | - SUPPLY CHAIN CONNECTIONS; H2 From growing communities to market partners.; copy trái, 4 bước dọc phải, 3 arrow down  |
| Buyer information  | 2450–2997        | - INFORMATION FOR BUYERS; H2 Let’s get specific.; 3 thẻ numbered                                                       |
| Inquiry            | 3063–3622        | -START A CONVERSATION; H2 Request a business quote.; copy/disclaimer trái, form2 cột phải                              |
| Footer             | 3667–4143        | Shared Footer giống Home, không sửa riêng từ Figma                                                                     |

Hero description nguyên văn: “Explore business opportunities with Bao Minh - from specialty rice sourcing and product selection to distribution and market Adevelopment. Share your requirements and let’s start a conversation.” CTA qua registry requestQuote=null, không tự thêm scroll href hoặc mở email.

Why-work intro: “Use this section to introduce capabilities that are supported by current company records, product dossier and supply agreements.”

| Title               | Description                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------ |
| Rice experience     | More than 30 years of experience in Vietnam’s rice sector, as started in company material. |
| Specialty portfolio | A driver portfolio of specialty and region rice varieties from across Vietnam              |
| Local connections   | Relationships with growers cooperatives and local agricultural communities.                |

Models intro: “Different market needs call for differnt conversations. Select the partnership type that best describes your business.”

| Title                 | Description                                                                    |
| --------------------- | ------------------------------------------------------------------------------ |
| Importer              | Explore Vietnamese rice sourcing for your import market and product portfolio. |
| Distributors          | Discuss distribution opportubities and regional market development.            |
| Retail & Supermarrket | Explore specialty rice products and retail-redy packaging formats.             |
| Food service          | Discuss rice selection for hotels, restaurants and food-service business       |

Supply copy: “Bao Minh’s agricultural partnership story can be presented as a connected value chain - bringing together farmers, cooperatives, experts, businesses and distribution partners.” Disclaimer: “The diagram below is a simplified storytelling framework. Add operational steps supplier names and volumes only after company confirmation.”

Thứ tự 4 bước: `01 - Growing regions & farmers` → `02 - Cooperatives & local partners` → `03 - Bao Minh & Agricultural experts` → `04 - Buyers, distributors & retailers`. Dùng semantic ol/CSS, arrows decorative; không dùng screenshot sơ đồ hoặc thêm nhà cung cấp/volume/thông số thật.

Buyer intro: “For an international B2B website, make product and supply information easy to request and compare.”

| Title                    | Description                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Product catalogue        | Product range, pack sizes, product codes and current availability.                        |
| Technical specifications | Moisture, broken-rice percentage, grain dimensions and other product-specific parameters. |
| Supply & logistics       | Indicative MOQ, lead time, shipment terms and supply capability subject to confirmation.  |

Không có download, file catalogue hay MOQ thực đã xác nhận. Không tự thêm.

## Inquiry form

Intro: “Tell us about your markst, the rice you are looking for and your purchasing requirements.” Disclaimer nguyên văn: “This website prototype demonstrates the inquiry experience. Form submissions are not connected to Bao Minh’s CRM or email system.” Phải hiển thị cạnh form, trước submit, không chỉ trong tài liệu.

| Field ID dự kiến    | Label layer           | Control đề xuất | Required |
| ------------------- | --------------------- | --------------- | -------- |
| companyName         | COMPANY NAME *        | text            | có       |
| contactPerson       | CONTACT PERSON *      | text            | có       |
| businessEmail       | BUSINESS EMAIL *      | email           | có       |
| countryMarket       | COUNTRY / MARKET *    | text            | có       |
| businessType        | BUSINESS TYPE *       | native select   | có       |
| interestedProduct   | INTERESTED PRODUCT *  | native select   | có       |
| estimatedQuantity   | ESTIMATED QUANTITY    | text            | không    |
| packagingPreference | PACKAGING PREFERENCE  | text            | không    |
| message             | MESSAGES/ REQUIREMENT | textarea        | không    |

Nút `SUBMIT INQUIRY`. Placeholder quan sát: Your company; Full name; name@company.com; Country; Importer; ST25 Ruộng Rươi; e.g. 1X20ft container/monthly volume; e.g. 5kg retail bags, private label; Tell us about your market, specifications and requirements......

Dropdown options chỉ thấy giá trị hiển thị; danh sách đầy đủ/selection cards chưa được chứng minh. Context hiện cũng chỉ vẽ hai giá trị Importer/ST25 và icon dropdown, không chứa menu/options hoặc flow chọn card. Quyết định demo: dùng các loại từ4 model titles và2 profiles Product làm lựa chọn demo được ghi rõ giả định, có empty option bắt chọn, không bịa hàng tồn kho. Không auto chọn giá trị như một yêu cầu mua thật. Card models baseline tĩnh; không role button/tab khi chưa có hành vi.

## Chưa xác minh

Các typo Adevelopment/started/driver/differnt/opportubities/Supermarrket/retail-redy/markst là copy gốc, lưu để đối chiếu, chưa tự sửa marketing. Typography/màu/asset slots đã xác minh bên dưới; mobile breakpoints/crop với file owner thật vẫn cần QA. Giả định responsive cần QA: 3/4 cards desktop, giảm cột/stack ở768,1 cột390/320; form2→1 cột, supply ol luôn đúng reading order. Không ép chiều cao frame, không cắt textarea/nhãn dài. Form cục bộ theo contract, không gửi dữ liệu.

## Visual xác minh từ context và PNG

Không có hero photo/artwork riêng: Rectangle43 (2110:333) là nền olive #677032. H1 UVN Nhat Ky Bold80px trắng, xuống3dòng ở1440: Your partner for / Vietnamese specialty / rice. Description và eyebrow trắng; CTA chữ trắng nền vàng #dc9721, góc vuông theo reference. Không tự thêm ruộng/nông dân/birds vào Partner hero.

Why-work nền giấy, title nâu #4d351b, intro phải;3cards nâu #4d351b viền vàng mảnh và bo≈34px, số01/02/03 trắng display UTM Talling, title vàng, body trắng. Models section nền olive, H2 trắng;4cards trắng bo≈32px viền vàng, số/title vàng và body nâu. Buyer section cũng nền olive,3cards trắng cùng family. Supply nền giấy,4step boxes #271d1d dạng chữ nhật, text trắng, arrows vàng giữa các bước; không ảnh sơ đồ.

Inquiry nền giấy: copy trái, panel phải #ded6c7 có viền đen22%,531×555 tại x761/y3067. Input trắng viền đen36%,2cột; textarea fullwidth≈469×115, submit olive fullwidth thấp26px trong Figma. Khi code tăng hit target button/control và font nhỏ để đọc/keyboard đạt testing.md, ghi sai khác a11y có chủ đích. Không bê fixed-height panel gây clipping khi error labels xuất hiện.

Fonts quan sát: H1/H2/title serif UVN Nhat Ky Bold; numbers/nav UTM Talling; body/labels Unbounded (Light/Regular/Medium/SemiBold/ExtraBold). Chưa có font thật, giữ fallback/tokens hiện có. Không chép chính xác chữ nhỏ~11–16px của bản thiết kế nếu làm hỏng đọc hoặc contrast. Màu vàng trên trắng cần kiểm WCAG và dùng token có contrast phù hợp khi cần, ghi rõ so reference.

Slot ảnh: chỉ paperTexture và Header/Footer logo/social/certification dùng chung; không body image mới. Footer Figma có Customer Guide/certification khác placeholder Home; yêu cầu chủ dự án ưu tiên tái dùng shared Footer hiện có, không sửa Home để giống phần này.
