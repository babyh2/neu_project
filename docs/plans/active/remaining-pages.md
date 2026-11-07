# Execution plan — ba trang còn lại và QA toàn dự án

[Features](../features.json) sở hữu trạng thái; [ADR006](../../decisions/006-remaining-pages-harness.md), [contracts](../../remaining-pages-implementation.md), [prompt index](../../prompts/remaining-pages/README.md). Harness đã được xây trực tiếp, không giao phiên sau xây lại. Mọi file dưới đây là dự kiến trừ tài liệu/tests harness đã có.

## HARNESS-05 — chuẩn bị phần còn lại

- Phụ thuộc HARNESS-01 passing; không sửa hoặc “hoàn tất hộ” PRODUCT-05 đang needs_verification và QA Home/Product liên quan. Một feature active.
- Tạo specs Partner/Insight/Contact từ XML và đánh gate visual; ADR006, contract chung, plan này, feature list/dependency, prompt implementation và global QA matrix. Sửa entry points/state/validator/harness tests để tìm được đúng việc.
- Không sửa src/public/config/lock/deps/index/.agent hoặc đổi trạng thái object cũ. Baseline/full check + preservation + audit và source failure nếu có phải báo thật.
- Kết thúc khi schema/links/prompt/gates/preservation có evidence, checks đã chạy và kết quả được phân biệt harness/product. Ba task -00 đã có context/PNG sau nâng gói và được chốt evidence riêng; UI vẫn chưa triển khai. HARNESS-05 passing chỉ chứng minh harness, không nghiệm thu UI.

## Chuỗi implementation trước ba trang này

Giải quyết PRODUCT-05/reverification theo [plan trước](footer-origins.md) → ORIGINS-01..04; không chọn PARTNER-01 vì “tài liệu đã có” khi deps chưa passing. READ feature states thực tế, không theo snapshot PROGRESS cũ. Chưa đủ evidence không chuyển passing.

## PARTNER-00 / INSIGHT-00 / CONTACT-00 — gate visual mỗi trang

- Đây là chuẩn bị design thuộc harness, chỉ phụ thuộc HARNESS-05; cả3gate đã được đọc context/PNG trong lượt hoàn tất sau nâng gói. UI vẫn theo Partner sau ORIGINS-04; Insight sau PARTNER-04; Contact sau INSIGHT-03 tại task -01 tương ứng (ADR006 bổ sung). Không mở UI khi page trước chưa passing.
- Đọc Figma design-to-code skill trước get_design_context; request screenshot default, frame IDs lần lượt2004:100/2004:113/2004:78. Nếu sparse phải lấy visible child contexts. Screenshot chỉ reference docs, không UI asset.
- Files: docs/design/<page>.md cập nhật full visual/copy/source/time/assumptions; docs/reference/<page>-current.png và metadata mới nếu đổi (giữ lịch sử khi cần); contract cập nhật assets/interaction; evidence/<page>-00.md với snapshot/time và layer-slot mapping. Không code UI ở task này.
- Xác minh ảnh lưu mở được, cấu trúc/copy/slots đúng frame, responsive assumptions explicit, full check liên quan. Kết thúc gate passing chỉ khi đã xem context+ảnh thật; quota còn lỗi thì blocked với lý do, không bắt đầu route/hero.

## PARTNER-01 — route/hero/capabilities

- Phụ thuộc PARTNER-00 và ORIGINS-04 passing. Tạo src/content/partner.ts types/data; components/partner/PartnerPage.tsx, PartnerHero.tsx, PartnerCapabilities.tsx; src/app/partners/page.tsx metadata; CSS scoped. Lắp shared Header activeLinkId partners + main + Footer, một H1.
- Registry links.ts chỉ thêm requestQuote null; assets theo gate, không đổi values cũ. Hero/capabilities3 đúng copy, CTA null disabled rõ; không scaffold form/sections rỗng.
- Tạo tests/partner-contracts.test.mjs và thêm runner explicit; HTTP smoke chuyển /partners404 thành200/title/H1/current nav/one-footer. Giữ routes/private checks cũ.
- Full check + browser1440/390, CTA/menu/keyboard/ảnh true/null/error nếu có, Home/Product/Origins shared regression nếu shared sửa. Report partner-01.md. Rủi ro: typo/claims, hero artwork chưa cấp.

## PARTNER-02 — models/supply/buyer info

- Phụ thuộc PARTNER-01. Tạo PartnershipModels.tsx (4cards), SupplyConnections.tsx (ol4steps+decorative arrows), BuyerInformation.tsx (3cards); lắp PartnerPage, typed content/CSS/tests thật.
- Copy/spec đúng, diagram storytelling/disclaimers giữ, không logistics data/catalogue downloads/MOQ bịa, không interactive model selector nếu chưa chốt. Không dùng ảnh screenshot sơ đồ.
- Check + browser1440/768/390/320, long labels/reading order/count/contrast; HTTP/data assertions4+4+3; report partner-02.md. Rủi ro4cards/narrow text/arrow accessibility.

## PARTNER-03 — inquiry local demo

- Phụ thuộc PARTNER-02. Tạo InquiryForm.tsx client island + optional inquiry-validation.ts pure typed validation; PartnerPage lắp, styles scoped, content field definitions đúng9/6required.
- Form không backend, không requests/querystring/storage; disclaimer và live result “Demo only. Nothing was sent.”. Native controls, accessible inline errors/first invalid focus; options theo gate/contracts, không giả gửi inquiry.
- Contract/validation tests invalid-empty/whitespace/email/valid/options; browser empty→errors→correct→demo, Tab/Enter/select/textarea/mobile, reload không persist; Network không submit thật. Fixtures chỉ dữ liệu giả. Full check; partner-03.md. Rủi ro: native submit vô tình GET/lộ query, success giả, thiếu labels.

## PARTNER-04 — QA Partner

- Phụ thuộc PARTNER-03. Full1440/1024/768/390/320+zoom200%; toàn copy/sections/form/chrome, contrast/heading/alt/focus/menu/Escape/current/CTA states; image/link fixtures local restore byte-for-byte; existing routes regression1440/390.
- Files evidence/partner-acceptance.md + screenshots, features/PROGRESS, test/code fixes trong scope nếu có. Mapping PARTNER-00..03, commands/exits/snapshot/time. Không claim real sending/pixel match khi pending. Thiếu browser → needs_verification.

## INSIGHT-01 — route/hero/featured

- Phụ thuộc INSIGHT-00 và PARTNER-04. Tạo src/content/insight.ts; app/insights/page.tsx metadata; components/insight/InsightPage.tsx, InsightHero.tsx, FeaturedStory.tsx; CSS scoped; registry image/link IDs theo contract/gate null. Shared Header active insights/Footer.
- Hero text và featured đúng spec, không thêm topics stub/search/filter/date/byline/detail. Featured CTA riêng nullable.
- Tạo tests/insight-contracts.test.mjs và thêm runner; HTTP /insights200, detail missing404; data/metadata/oneH1/chrome checks. Full check + browser1440/390, null/true/error/keyboard/registry restore; insight-01.md. Rủi ro4 artwork layers/crop/fake story URL.

## INSIGHT-02 — six topics

- Phụ thuộc INSIGHT-01. Tạo InsightTopics.tsx, InsightCard.tsx; lắp page; content/tests/CSS cập nhật. Đúng6 cards3×2 desktop, tablet2/mobile1, đúng order/description/EXPLORE, featured nằm ngoài grid.
- Mỗi media/CTA có ID riêng; không nested anchors, fake article routes/CMS/pagination. Full check + browser1440/768/390/320, long titles/contrast/disabled links, local image/link fixtures restore; report insight-02.md.

## INSIGHT-03 — QA Insight

- Phụ thuộc INSIGHT-02. Full5viewport+zoom200%, featured+grid6, heading/alt/keyboard/focus/menu/contrast/CTA fixture; /insights200 and details404, previous pages1440/390 regression.
- Files evidence/insight-acceptance.md + screenshots/state/progress; fixes trong scope invalidate/reverify đúng. Kết thúc khi report mapping INSIGHT-00..02 đạt, còn tài nguyên/typo editorial rõ.

## CONTACT-01 — route/company contact

- Phụ thuộc CONTACT-00 và INSIGHT-03. Tạo content/contact.ts; app/contact/page.tsx metadata; components/contact/ContactPage.tsx, CompanyContact.tsx; scoped CSS, shared Header active contact/Footer.
- H1 BAO MINH COMPANY, body address/hotline/email đúng spec và riêng footer; phone/email qua existing links null, không tel/mailto/map URL tự điền. Không scaffold fields khi chưa làm.
- tests/contact-contracts.test.mjs + runner, HTTP /contact200/title/H1/current/chrome, private404 giữ. Full check + browser1440/390/320 và local contact href true/null fixtures restore; contact-01.md. Rủi roaddress mismatch/editorial/global footer mutation.

## CONTACT-02 — bốn ô contact demo

- Phụ thuộc CONTACT-01. Tạo ContactFields.tsx (server native uncontrolled controls, client island nhỏ chỉ nếu có lý do), lắp page/CSS/content/tests. Full name/email/phone/message labels và input types đúng; demo notice, không submit action/button hoặc required tự thêm theo metadata hiện có.
- Check + browser1440/768/390/320, zoom200%, Tab/Enter/labels/phone keyboard/textarea/long text/no GET/network/storage; footer không overlap. Report contact-02.md. Nếu gate visual xác nhận submit/map mới thì cập nhật scope/criteria trước, không silent invention.

## CONTACT-03 — QA Contact

- Phụ thuộc CONTACT-02. Full5viewport+zoom200%, contact fields/chrome/links true/null/heading/focus/contrast, route200/private404 và5trang trước regression1440/390.
- Files evidence/contact-acceptance.md + screenshots/features/PROGRESS. Report mapping CONTACT-00..02, nguồn copy khác footer và resources pending, không claim contact delivery. Thiếu browser needs_verification.

## SITE-01 — QA toàn sáu page

- Phụ thuộc rõ HOME-06, PRODUCT-05, ORIGINS-04, PARTNER-04, INSIGHT-03, CONTACT-03 passing. Không thêm feature hoặc sửa URL pending để tạo demo navigation.
- Theo [matrix](../../testing.md): full check;6routes×5viewports, zoom/keyboard/chrome/current/fixtures, null/true/error resources, no network form submission, no fake links/details/private. Desktop compare Figma từng page và regression sections/copy Home/Product, shared footer parity6pages.
- Files docs/evidence/site-acceptance.md với per-page/per-criterion pass/fail/blocked + snapshot/time/browser/runtime/screenshots; route tests nếu lỗi, features/PROGRESS/tech-debt. Có fix shared thì invalidation cascade và reverify; không gán passing hàng loạt.
- Kết thúc nghiệm thu cấu trúc placeholder, danh sách resources/copy/URLs pending và release chưa sẵn sàng rõ. Bất kỳ page thiếu browser/evidence thì SITE-01 needs_verification. Không gửi tin/form thật, publish/deploy hoặc claim production-ready.

## Quản lý context

Mỗi phiên implementation một feature; prompt -00 và QA riêng vì thiết kế/form/visual tốn context. Không buộc token/time cố định. Nếu cửa sổ gần hết, ghi session/state/report và file/bước tiếp theo; resume kiểm lại deps/working tree. Không cần đọc toàn lịch sử Home. Không hỏi xác nhận từng file hoặc tự bắt đầu feature kế tiếp trong cùng prompt.
