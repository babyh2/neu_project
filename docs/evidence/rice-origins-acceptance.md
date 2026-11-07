# ORIGINS-04 — Rice Origins acceptance

**Passing cấu trúc placeholder**, không pixel-perfect/production-ready. QA production **2026-11-07T01:02:28.893Z** (08:02:28 Asia/Saigon); fixture cuối **01:06:37.107Z–01:07:49.104Z**. Git main HEAD `6cbb740`, không commit mới. Snapshot source/requirements `6de5f874f046d613a7928a7bad5ac169f992479a3cb78d241ecb751dc46d3841`, giống đầu phiên vì không đổi code/criteria.

Node24.22.2/npm11.19.1 theo package/lock/.node-version/.npmrc, runtime artifacts/runtime/node-v24.22.2-win-x64. Chrome156.0.8078.80 headless, viewport height900/deviceScale1. Production next start localhost:3000; fixtures dev localhost:3100. [Browser/keyboard/AX/contrast/routes](origins-04-browser.json), [fixtures/restore](origins-04-fixture.json), [baseline](origins-04-baseline.json), [full check cuối](origins-04-check.json), [preservation](origins-04-preservation.json), [PNG dimensions/hash](origins-04-visual-manifest.json).

| Feature/criterion theo features.json | Bằng chứng và kết quả |
| --- | --- |
| ORIGINS-01.1 route/title/H1/chrome/no stub | PASS: HTTP200/title Rice Origins \| Bao Minh,1header/main/footer/H1, H1/copy chính xác; browser và HTTP smoke giữ assertions. Main có hero→regions→place, không section rỗng. |
| ORIGINS-01.2 nav/active/nullable route | PASS: normalized Header/logo/nav/languages/order parity3pages; chỉ khác current HOME/PRODUCT. Origins không aria-current=page, không thêm nav item; links.riceOrigins null/reservedPath giữ nguyên hash. |
| ORIGINS-01.3 typed data/5asset IDs/hero fixtures | PASS: contract tests trong full runner; data/registry không đổi. Fixture hero true/null/error giữ hero/H1/artwork geometry, decorative aria-hidden=true và alt rỗng; restore bytes. |
| ORIGINS-01.4 runner/smoke/browser/regression | PASS: full11/11, browser1440/390 và keyboard nằm trong matrix mới; Home/Product regression exact markup/main geometry so origins-01-after-browser.json. |
| ORIGINS-02.1 map/copy/3stories | PASS: headings/eyebrow/intro/featured rice/categories/descriptions theo typed copy; Northwest gộp, thứ tự Hai Phong→Northwest→Dong Phu. Typo feeatured/disclaimer giữ nguyên. Desktop map trái/cards phải. |
| ORIGINS-02.2 alt/static/fallback | PASS: AX tree, alt registry và placeholders; map/3thumbnails true/null/error, cả3cards luôn có copy. Không button/anchor/tablist/coordinate/API/SDK mới; src và href cuối null. |
| ORIGINS-02.3 responsive/fixture/check | PASS:5widths và200%; map trước cards ở768/390/320; fixture1440/390 mới, geometry/copy giữ; fixture768/320 từ [ORIGINS-02](origins-02.md) tiếp tục hợp lệ vì source không đổi. Full check đạt. |
| ORIGINS-03.1 place copy/3factors/static | PASS: đúng eyebrow/H2/intro và3H3/copy theo spec, olive/white; typed/HTTP/browser assertions. Không icon/ảnh/CTA/claim mới. |
| ORIGINS-03.2 layout/zoom/contrast | PASS:1440/1024 three columns;768/390/320 và200% stack. Body≥4.5:1/large≥3:1, không overflow/cắt/đè. Khác màu ghi bên dưới. |
| ORIGINS-03.3 meaningful checks/regression | PASS: full check11/11 và browser assertions theo content/DOM/geometry; app source byte-identical với snapshot ORIGINS-03, screenshots/time mới. |
| ORIGINS-04.1 full composition/Figma/assumptions | PASS: Header/hero/map+3regions/place+3factors/Footer đủ, đúng thứ tự/landmarks/copy. Đã mở reference1440 và screenshots, khác biệt/pending ghi riêng. |
| ORIGINS-04.2 5widths/zoom/a11y | PASS: matrix dưới;1H1→2sectionH2→6H3, footerH2; AX landmarks/alt, menu Enter/Escape/aria-controls/expanded/current, Tab/focus-visible3px. Đo contrast mọi text đang hiển thị trong trang, loại label logo visually clipped. |
| ORIGINS-04.3 fixtures/routes/no external | PASS:18cases, backup/restore hash,16footer anchors khi true và1anchor khi null/error.13route checks:3routes200,missing/private/region-detail404, không redirect. Production không exception/network failure/external request; fixture chỉ local, missing SVG404 là ca lỗi chủ đích. |
| ORIGINS-04.4 Home/Product regression/invalidation/check | PASS: Home/Product1440/390 markup Header/main/Footer/mainRect bằng evidence ORIGINS-01; footer/header normalized parity cả3pages. Keyboard/menu và fixture footer mới. Không source change nên không invalidate HOME/PRODUCT/ORIGINS-01..03. Full check sau restore đạt. |
| ORIGINS-04.5 report/state/handoff | PASS: report này ánh xạ mọi criterion, ảnh/hash/time/snapshot và pending; features/PROGRESS/session cập nhật, không mở trang thứ tư. |
| PRODUCT-05.1 one shared footer/no extra sections | PASS: mỗi page1Footer ngoài main, ngay sau main; footer markup3pages giống hệt cùng viewport. Home7main sections/Product4main sections/Origins3, đúng các section cũ. |
| PRODUCT-05.2 shared data/registry/error | PASS: full contracts kiểm siteContent.footer/homeContent.footer alias; app/data/registry hash trước=sau. Logo+2cert true/null/error, contact/social/policy href true/null; ảnh local trung tính, không chứng nhận thật. |
| PRODUCT-05.3 smoke assertions/full | PASS: giữ Home/Product profiles/collections/404 smoke, thêm Origins đã có; full11/11 sau fixture. Không đổi assertion/schema/criteria. |
| PRODUCT-05.4 responsive/keyboard/restore | PASS: Origins footer5widths, Home/Product1440/390; footer320/768/1024 trước ở [PRODUCT-05](product-05.md) còn hiệu lực vì shared code không đổi. Fixture18cases và Tab16anchors/Enter điều hướng local, backup/restore bytes. |
| PRODUCT-05.5 supersession/invalidation/limits | PASS: supersession no-footer và reverify HOME-05/06,PRODUCT-01/03/04 giữ trong [report cũ](product-05.md) và [recheck](product-05-recheck.json). Phiên này không sửa source nên không có invalidation mới; chưa nghiệm thu phát hành. |

| Rice Origins viewport | Kết quả | Toàn trang / footer |
| --- | --- | --- |
| 1440×900 | Map/cards2cột, factors3cột; PASS | [Page](visual/origins-04-rice-origins-1440.png) / [Footer](visual/origins-04-rice-origins-1440-footer.png) |
| 1024×900 | Map/cards2cột, factors3cột; PASS | [Page](visual/origins-04-rice-origins-1024.png) / [Footer](visual/origins-04-rice-origins-1024-footer.png) |
| 768×900 | Map trước3cards, factors1cột; PASS | [Page](visual/origins-04-rice-origins-768.png) / [Footer](visual/origins-04-rice-origins-768-footer.png) |
| 390×900 | Thumbnail/copy stack, factors1cột; PASS | [Page](visual/origins-04-rice-origins-390.png) / [Footer](visual/origins-04-rice-origins-390-footer.png) |
| 320×900 | Copy dài wrap, không cắt/đè; PASS | [Page](visual/origins-04-rice-origins-320.png) / [Footer](visual/origins-04-rice-origins-320-footer.png) |
| 1440×900,zoom200% | Chrome default zoom2 thực: innerWidth720/DPR2, reflow1cột; PASS | [Page](visual/origins-04-rice-origins-1440-zoom200.png) / [Footer](visual/origins-04-rice-origins-1440-zoom200-footer.png) |

Mỗi ca có thêm ảnh3sections trong manifest để mở native size. Đã mở ảnh desktop/reference,1024,768/320 map,390 hero/factors,320footer/menu,390focus và200% factors. Zoom qua Chrome Settings setDefaultZoom(2), restore zoom ban đầu trong finally; clip capture nhân zoom để không cắt ảnh. Ảnh có scrollbar15px nên width ảnh có thể nhỏ hơn viewport request; cả viewport/clientWidth ghi rõ trong JSON.

Keyboard9cases: Origins5widths và Home/Product1440/390. Tab tới brand/toggle; Enter mở menu, aria-expanded=true/controls=mobile-menu,6items gồm ORDER, nav không thêm Origins; Origins không current, Home/Product current đúng. Tab tới HOME trong menu, Escape đóng. Một pass closed-menu mới kiểm outline solid3px/focus-visible trên toggle rồi Tab tới footer brand đang nằm trong viewport; không claim Escape khôi phục focus từ link đã bị unmount. [Menu320](visual/origins-04-menu-rice-origins-320.png), [focus390](visual/origins-04-focus-rice-origins-390.png). Fixture true Tab đi đủ16footer anchors và Enter anchor cuối tới /products200/title Product | Bao Minh; null/error15disabled spans không focus/không fake href. Không kiểm giả tab/pin selection chưa có trong thiết kế.

| Contrast text/nền computed | Ratio thấp nhất | Kết quả |
| --- | --- | --- |
| Foreground #51371f / cream #f7f3e9 | 9.891:1 | Body/large PASS |
| Gold-ink #865600 / cream hoặc white | 5.666:1 /6.278:1 | H1 accent/H2/H3 PASS |
| White /olive #68753c | 5.002:1 | Body/ORDER PASS |
| Cream /olive (region category) | 4.514:1 | Body PASS |
| Gold-on-olive #fff2bd /olive | 4.451:1 | Bold23px regionH3,32–46px placeH2: large3:1 PASS |
| Placeholder #685c48 /3gradient stops | 4.517:1 | Body PASS, dùng stop tương phản thấp nhất |
| Pending header #6a563d /cream; footer #706958 /white | 6.293:1 /5.454:1 | Body PASS |
| Footer #231f20 /white | 16.300:1 | Body/large PASS |

Không đổi màu phiên này. Sai khác đã có: gold-ink cho text trên cream/white, gold-on-olive cho regionH3/placeH2; olive token #68753c thay #677032 quan sát. H2 place màu vàng nhạt thay trắng reference, H3 factor vàng sẫm thay vàng sáng. Đây là các lựa chọn contrast được ghi ở report ORIGINS-01..03, không áp palette/library mới từ skill. Skill UX đã đọc và tra focus not obscured domainux, phân biệt AA minimum/AAA enhanced, không claim WCAG audit toàn diện.

| Regression | Bằng chứng mới |
| --- | --- |
| Home1440/390 | [1440](visual/origins-04-home-1440.png) / [390](visual/origins-04-home-390.png): main/header/footer/mainRect bằng origins-01-after-browser.json;7main sections, mộtH1, text/9vùng cũ giữ. |
| Product1440/390 | [1440](visual/origins-04-products-1440.png) / [390](visual/origins-04-products-390.png):4main sections,2profiles×5rows,5collections3+2 desktop/1cột mobile; DOM/geometry bằng evidence trước. |
| Shared chrome | Footer markup bằng nhau3pages và same-state fixture footer width/height bằng nhau; normalized Header chỉ loại active class/aria-current khác đúng trang, logo/nav/languages/order không đổi. Menu/keyboard có JSON và ảnh riêng. |

Fixture18cases =3states×3routes×1440/390. Backup files thực trong artifacts/origins04/assets.ts và links.ts;8IDs: originsHeroArtwork/originsMap/3region thumbnails/brandLogo/certification1/2. True9image frames trên Origins (logo lặp header/footer) tải naturalWidth>0; null/error9fallback, thông tin alt/aria-hidden đúng. Home/Product4shared frames được thử. Hero/H1/map/thumbnails/3region/3factor geometry và copy giữ giữa states; footer có thể cao khác giữa href true/null nhưng parity3pages cùng state giữ. [True mobile](visual/origins-04-fixture-true-rice-origins-390-page.png), [null mobile](visual/origins-04-fixture-null-rice-origins-390-page.png), [error mobile](visual/origins-04-fixture-error-rice-origins-390-page.png).

11href IDs contact3/social4/policy4 dùng /products là trang local200, không business URL thật,4policy IDs render ở2columns nên tổng16anchors gồm brand. Không click tel/mailto/external. SVG trung tính LOCAL QA ONLY, không tải ảnh/font/chứng nhận ngoài. Restore trong finally, so cả Buffer bytes lẫn SHA-256; SVG public đã xóa. assets.ts before=after `9610efa87f3562c809160dc56ecfa216dcb862c59602ed8a22942e351a27bad6`; links.ts before=after `333013164168a282e950807c9c26e39e5e7030f36f506f72492a5b624c39f173`.

Dev fixture ban đầu dùng127.0.0.1 bị Next chặn dev HMR và error images chưa hydrate/fallback; không đổi allowedDevOrigins/config, dùng localhost đúng origin và fresh navigation, chờ image state ổn định rồi chạy lại đủ18cases exit0. Lượt chẩn đoán sai expected Product title dạng số nhiều cũng được sửa theo metadata hiện hành, không sửa app. Dev screenshots có Next indicator; missing SVG404 được mong đợi. Production events sạch; fixture không external/runtime exception, có1Fetch canceled=true/net::ERR_ABORTED trong ca true/Home1440 khi điều hướng, lưu nguyên trong JSON. Không dùng failed diagnostic run làm passing evidence.

Đối chiếu [Figma PNG1440](../reference/rice-origins-current.png): thứ tự/chrome/olive band/3region/3factor đúng cấu trúc. Header+hero/divider kết thúc y635 so≈635 reference; regions kết thúc1554.27 so≈1553; footer bắt đầu2074.44 so≈2133, page2563.33 so frame2601 có artwork vượt≈2609. Không ép chiều cao: fallback fonts/card body16px/container1050 ảnh hưởng wrap/spacing. H2 map3dòng và place2dòng thay reference2/1; region/cards/media dimensions khác reference; main artwork/map/thumbnail/logo/paper/fonts thật chưa cấp. Footer giữ Home baseline2POLICIES/contact labels/social text/cert placeholders theo ADR005, không copy Customer Guide/icons/cert thật từ reference. Mobile chưa có frame, layout là suy luận đã QA; static map không selection dù copy Select còn đó. Không claim pixel-match.

Lệnh: pinned doctor + baseline full11/11; node artifacts/origins04-browser.mjs exit0 (10page cases,9keyboard,13routes); node artifacts/origins04-fixture.mjs exit0 (18cases); final npm run check11/11 sau restore và cập nhật state/docs. Reports JSON có time/commands/exit/log paths/snapshot. Lượt check giữa phiên phát hiện format features.json do ghi active, đã Prettier đúng file rồi chạy lại; không giảm criteria hoặc đổi validators. git diff --check không lỗi whitespace. Không viết code Next trong phiên, không đổi deps/cache/aliases/config.

Preservation so toàn snapshot trước/sau: không source/requirements/reference nào thay đổi; chỉ status/evidence và progress/session/report/screenshots mới ngoài snapshot. Staged raw entries giữ nguyên; source/public/config/deps/.agent ngoài scope giữ nguyên. Vì không sửa shared code nên không cần invalidate/reverify chuỗi feature cũ; các lượt regression mới bổ sung evidence hiện hành.

Pending trước phát hành: toàn ảnh/font/business href thật; typo feeatured, copy Select chưa có selection được xác nhận, disclaimer map/location và geographic/organic/sensory claims cần Bao Minh xác minh; factors đang là hướng dẫn biên tập. Chưa production-ready. ORIGINS-01..04/PRODUCT-05 passing giới hạn placeholder. PARTNER-01 và UI trang khác vẫn not_started; chỉ khi được giao đọc [prompt Partner](../prompts/remaining-pages/partner-01.md), không chạy lại PARTNER-00 passing. [Session](../plans/sessions/2026-11-07-origins-04.md), [resume](../prompts/resume.md).
