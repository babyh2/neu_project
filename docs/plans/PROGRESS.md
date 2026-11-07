# Trạng thái hiện tại

- 2026-11-07: Bỏ toàn bộ Coming soon; link/button hoạt động hover nâng3px/opacity0.88, article nâng một lần; hỗ trợ reduced motion/touch. Full check11/11, Chrome E2E167/167 đạt, gồm30route/viewport không còn nhãn và30hover checks; [evidence](../evidence/interactions.md). Acceptance lịch sử giữ needs_verification; evidence có nhãn cũ không áp dụng UI mới.

- 2026-11-07: Đã gắn URL/anchor owner cấp, gạch chân menu hiện tại, click toàn thẻ Product/Insight, link ngoài tab mới và Google Maps bằng kích thước Contact fields. Chrome production135/135 ca đạt; [navigation evidence](../evidence/navigation.md). Acceptance lịch sử giữ needs_verification; null-link/no-map evidence cũ không còn áp dụng cho phạm vi đã đổi. Figma hết quota trước reference map bên trái Contact; bố cục theo yêu cầu trực tiếp.

- 2026-11-07: Font owner cấp đã thay fallback: UVN Nhật Ký (heading), UTM Talling (header/menu), Unbounded (body), local WOFF2 đủ tiếng Việt. Full check11/11 và Chrome E2E30/30 đạt, xác minh bảy FontFace loaded/đúng family/không request ngoài; [typography](../evidence/typography.md); evidence layout trước chỉ đúng snapshot cũ, feature acceptance giữ needs_verification.

- 2026-11-07: Đối chiếu Figma sáu trang, sửa tỷ lệ/vị trí hero, khoảng chữ trên mobile, logo/footer và metadata ảnh; thêm texture export Figma. Contract/HTTP assertions đã cập nhật theo tài nguyên/đích owner cấp. Xem [layout resources](../evidence/layout-resources.md); full check11/11 và Chrome E2E30/30 đạt, gồm kiểm alpha ảnh/chữ hero, menu/Escape, form demo và ảnh lỗi. Feature acceptance cũ vẫn needs_verification; báo cáo mới chỉ xác nhận phạm vi sửa layout/tài nguyên và E2E.

- Cập nhật 2026-11-07, Asia/Saigon; timestamps UTC thật trong evidence. HEAD6cbb740, index/thay đổi cũ giữ; không stage/commit/push/deploy.
- PARTNER-04 **passing QA cấu trúc placeholder/demo local**; [report/mapping](../evidence/partner-acceptance.md), [browser](../evidence/partner-04-browser.json), [form](../evidence/partner-04-form-browser.json), [fixture](../evidence/partner-04-fixture.json), [check](../evidence/partner-04-check.json).
- Source snapshot 9c6c4794bd3a8a6ad7d541ee96aff38e80d960d7179ed971ca58f4434df36e3d; Node24.22.2/npm11.19.1, full check11/11. Chrome156 production 1440/1024/768/390/320; real UI zoom200% quan sát, ảnh bền zoom emulation trong [manifest](../evidence/partner-04-visual-manifest.json).
- QA phát hiện AX H1 dính chữ tại mobile; sửa aria-label từ content và thêm HTTP assertion. Đã invalidate/reverify tuần tự PARTNER-01..03 bằng AX5viewport, fixtures, form/regression/full check; cả ba passing lại. Chỉ PartnerHero và next-server test thay so đầu phiên, shared code nguyên.
- Form9fields/6required: invalid→correct→resubmit, keyboard/select/textarea/no request/query/storage, reload mất draft bằng fixture giả; disclaimer và demo-only giữ. Chrome UI200% kiểm error/focus; menu/Escape/current, contrast và placeholder alt đã kiểm.
- Fixture true/null/error×1440/390, neutral SVG đã xóa; assets/links byte-for-byte/SHA-256 restore. Header/Footer/globals/config/deps/.agent và index giữ; Home/Product/Origins regression1440/390 khớp baseline.
- Reference và35section/footer PNG đã xem; 1024 tên model dài ngắt giữa từ, native single-line placeholders có thể cắt/scroll. Fallback fonts, assets/business href, copy/claims chờ owner; không pixel-match/production-ready.
- INSIGHT-00..03 passing QA cấu trúc placeholder; [acceptance](../evidence/insight-acceptance.md), [37ảnh/manifest](../evidence/insight-03-visual-manifest.json), [full check](../evidence/insight-03-check.json)11/11. Source snapshot `65b7acf0d52777227ef327a79229c6b7b75334315549e5e6282cc00edf6db80f`.
- Đã reverify tuần tự01→02→03: Chrome5viewport1440/1024/768/390/320, zoom200% thật, keyboard/menu/Escape/focus/AX/contrast; fixture7ảnh/7CTA true/null/error×1440/390 restore assets/links/index byte-for-byte. Regression Home/Product/Origins/Partner1440/390 đã xem. Ảnh/font/href/typo pending; chưa production-ready. CONTACT-01 chỉ khi được giao.
- Logs/scripts/backups phiên ở artifacts/partner04; thiếu context dùng [resume](../prompts/resume.md), không nới criteria/bỏ browser gates.

- CONTACT-01/02 ?? tri?n khai; full check 11/11 ??t, browser/fixtures ch?a ki?m n?n needs_verification. CONTACT-03 ch?a b?t ??u. Xem [b?n giao](../evidence/contact-implementation.md).
