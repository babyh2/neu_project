> Chủ dự án duyệt ngày 2026-11-07: thêm liên kết/anchor và Google Maps theo [contract cập nhật](contracts.md). Giới hạn null/no-map bên dưới là baseline lịch sử cho phần đã được cấp. Form tiếp tục demo local.

# Contracts — Partner, Insight, Contact

**Override chủ dự án 2026-11-11:** [ADR007](decisions/007-languages-contact.md) và [plan](plans/active/languages-contact.md) là contract hiện hành cho năm ngôn ngữ và Contact body mới. Giữ shared server assembly với text leaves được dịch, địa chỉ Contact mới có chủ đích, form được phép có nút submit demo preventDefault, map cao cả cột; các đoạn no-i18n/no-submit/giữ copy Figma cũ phía dưới là baseline lịch sử đã được thay trong scope này.

[ADR006](decisions/006-remaining-pages-harness.md), [plan](plans/active/remaining-pages.md), [Partner](design/partner.md), [Insight](design/insight.md), [Contact](design/contact.md), [nullable chung](contracts.md). Tất cả interfaces/files dưới đây là **dự kiến**; không tạo route/stub hoặc đổi app source ở lượt harness. Ba gate -00 đã có context/PNG/reference; giữ evidence và reverify nếu design đổi trước code.

## Shared chrome và routing

| Page    | Route entry               | Component assembly                 | activeLinkId | Metadata title       |
| ------- | ------------------------- | ---------------------------------- | ------------ | -------------------- |
| Partner | src/app/partners/page.tsx | components/partner/PartnerPage.tsx | partners     | Partners \| Bao Minh |
| Insight | src/app/insights/page.tsx | components/insight/InsightPage.tsx | insights     | Insight \| Bao Minh  |
| Contact | src/app/contact/page.tsx  | components/contact/ContactPage.tsx | contact      | Contact \| Bao Minh  |

Mỗi page đúng Header → main → Footer, không Footer trong main, không thêm vào root layout gây duplicate. Header/AssetImage/ConfiguredLink/Footer dùng module hiện có, siteContent.footer là nguồn chung sau PRODUCT-05. Một H1/page; metadata dùng Next Metadata, ngôn ngữ copy thiết kế không đổi sang site i18n. Route technical200 không phải quyền bật business href; giữ partners/insights/contact.href null cho tới khi được cấp.

## Typed content và registry

Content module riêng `src/content/partner.ts`, `insight.ts`, `contact.ts`, dùng readonly/satisfies/strict ImageId/LinkId; không any, URL literal hoặc UI imports. Registry types có sẵn, không tách lại. UI → content/shared primitives, content → registry types; không imports scripts/tests/docs/node:* hoặc server email modules.

PartnerContent: hero{eyebrow,heading,description,quoteLinkId}; capabilities list3{id,title,description}; models list4{id,title,description}; supply{heading,eyebrow,paragraphs,steps list4}; buyerInfo list3{id,title,description}; inquiry{heading,eyebrow,description,disclaimer,fields}. Các section có heading/eyebrow/intro đúng spec; dùng types bao bọc thay text rải JSX. `InquiryValues` giữ đúng9 field IDs; `InquiryErrors` Partial<Record<fieldId,string>>. Required6 trường đánh * theo spec, email format + trim-empty validation, optional fields không ép. Không dùng regex email quá chặt chặn email hợp lệ; native validity hoặc kiểm tra phù hợp.

InsightContent: hero{eyebrow,heading,description,artworkId}; featured: Omit<StoryCardData,"imageId"> & {imageId:null}; topics{eyebrow,heading,cards readonly6}. StoryCardData{id,title,description,imageId:ImageId,linkId}; featured imageId:null vì panel xám trong Figma, không registry giả; featured riêng, không tự gom thành7 cards grid. ContactContent: companyHeading/address/hotlineLabel/value/phoneLinkId/emailLabel/value/emailLinkId; messageSectionHeading/fields readonly4/demoNotice. Không sửa contact copy để match footer; label names stable phục vụ accessible queries.

| Registry thêm ở implementation                                                                                                    | Contract                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| requestQuote                                                                                                                      | LinkTarget {href:null,reservedPath:null}; Partner hero CTA; không tự href tới form section |
| insightFeaturedStory                                                                                                              | LinkTarget {href:null,reservedPath:null}; featured EXPLORE riêng                           |
| insightHeritage, insightSt25, insightDongPhu, insightIndonesia, insightFoodSafety, insightQueenRice                               | Mỗi ID là LinkTarget riêng {href:null,reservedPath:null}; không tạo article slug/route     |
| insightHeroArtwork                                                                                                                | ImageAsset decorative true, alt rỗng, src/width/height null                                |
| insightHeritageImage, insightSt25Image, insightDongPhuImage, insightIndonesiaImage, insightFoodSafetyImage, insightQueenRiceImage | ImageAsset informative, alt theo slot đã xác minh; src/dimensions null                     |

Context/PNG xác nhận Partner/Contact không có body image mới; chỉ shared paperTexture/logo/footer assets. Insight có7ImageIds mới: một hero source lặp4vịtrí và6card images, layer-slot map ở spec; featured chỉ CSS panel xám/imageId:null, không insightFeaturedImage. Không thay một card bằng ảnh Home gần giống. Chỉ registry declarations null ở implementation; ảnh/font thật owner cung cấp sau, không tải business assets từ Figma.

Không thay storyHeritage/storySt25/storyDongPhu trên Home chỉ vì title gần nhau; giữ link/asset compatibility. Không chèn resources vào registries ở lượt harness. Fonts vẫn nullable, không next/font/google/network build mới.

## Form UI local và accessibility

Partner `InquiryForm.tsx` là Client Component nhỏ; page/sections vẫn Server. Dùng event onSubmit preventDefault; button submit type rõ; giữ value/error state trong memory, không HTTP requests/Server Actions, GET querystrings, navigation reload, storage, mailto/CRM hoặc toast báo gửi thật. Required/valid-email kiểm thật, sửa lỗi rồi submit lại; demo result live status không thay mất disclaimer, không xóa dữ liệu ngay khi “submit”. Không tự tạo consent policy/privacy href để hợp thức hóa gửi dữ liệu.

Labels gắn htmlFor/id ổn định, required indicators có text; error inline có id/aria-describedby và aria-invalid. Khi submit sai focus trường sai đầu tiên và thông báo lỗi qua alert; không tự chuyển focus mỗi keystroke. Nếu thêm error summary, focus summary thay first field và nút đi tới field phải dùng button/focus handler để không rải href ngoài registry. Native selects keyboard hoạt động; options demo phải có label rõ, không invent availability/quote amount. Lựa chọn models và Product profiles nếu dùng là giả định documented, không logic gửi mua.

Contact fields chỉ là labeled section controls, không submit button/form action. Không bắt buộc client state nếu chỉ uncontrolled native inputs; nếu cần state dùng client island nhỏ, không toàn page. Enter không gửi hoặc đưa data lên URL. Demo notice “Demo only. Nothing is sent or saved.” là text hành vi bổ sung, ghi trong report như sai khác có chủ đích. Không localStorage/autosave.

## CSS và tests

Giữ tokens globals hiện có; component CSS module hoặc selector dưới `.partner-page`, `.insight-page`, `.contact-page`. Không generic input/button/h2 global selectors gây regression Home/Product/Origins. Responsive suy luận phải browser QA, không overflow hidden che lỗi. Form field targets và focus states đáp ứng testing.md, text/labels không bị clipping ở320/zoom200%.

Khi mỗi page bắt đầu implementation, tạo `tests/partner-contracts.test.mjs`, `tests/insight-contracts.test.mjs`, `tests/contact-contracts.test.mjs` theo bước thật; thêm từng file vào explicit contract-tests list `scripts/check.mjs` cùng PR. Không tạo tests import module chưa tồn tại hoặc smoke always-pass cho route chưa code. Test typed registry data/order/count/labels/options; form validation nên extract pure `src/content/inquiry-validation.ts` nếu cần kiểm logic bằng Node TS tests (content không DOM/Node import), không làm abstraction chỉ để có test. Browser kiểm preventDefault/no outbound/keyboard/aria và DOM, source regex không là visual evidence.

`tests/next-server.test.mjs` sửa route mới200 khi tạo, giữ missing/private/detail404. Assertion `/partners/404` cũ phải chuyển thành200 có title/H1/chrome, không xóa vòng404 toàn bộ. Thêm missing articles `/insights/missing`, `/rice-origins/missing`, `/products/missing`; không bắt dynamic nonexistent redirect về listing. Server smoke giữ metadata/H1/body text, không giả kiểm client validation bằng server HTML.

## Reverification và tài nguyên

Chỉ thêm page/CSS scoped không tự invalidate Home vì snapshot toàn repo đổi. Shared source đổi phải needs_verification cả phạm vi thật và chuỗi deps tương ứng, giữ evidence cũ và reverify đúng thứ tự, không passing với dependency chưa passing. Report từng task gắn snapshot/time/commands/exits/browser screenshots/criteria. UI chưa browser → needs_verification. SITE-01 QA6 pages theo [testing](testing.md), vẫn chưa production-ready khi tài nguyên/copy/backend chưa được cấp.
