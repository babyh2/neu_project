# INSIGHT-01 verification

- Reverification sau sửa nhãn CTA: [nghiệm thu Insight](insight-acceptance.md), snapshot `65b7acf0d52777227ef327a79229c6b7b75334315549e5e6282cc00edf6db80f`; browser5viewport, zoom200%, keyboard và fixture tích hợp đã kiểm lại. Evidence bên dưới là baseline lịch sử.

- Status: passing for the hero and featured baseline. Source snapshot: 9df8bc9034e0a8d7c3c225a2614db7931cf8ccf14fab4a5ea6d1c6ffed197735; browser checked 2026-11-07T05:04:18.198Z.
- Node 24.22.2/npm 11.19.1: doctor exit 0; npm run check exit 0, 11/11, [full check](full-check.json). Earlier check preceded a correction of the featured copy encoding; final check includes the correction.
- [Chrome browser observations](insight-01-browser.json): 1440 and 390 show the title, one H1, featured, four decorative artwork slots, current navigation, and visible first keyboard focus without document horizontal overflow. [1440 screenshot](visual/insight-01-1440.png), [390 screenshot](visual/insight-01-390.png). Reference: [Insight frame](../reference/insight-current.png).
- Contract tests and production HTTP smoke exercise title, route 200, shared footer, current navigation and missing detail 404. Asset source and featured href remain null; featured panel intentionally has no image.
- [Fixture results](insight-01-fixture.json) cover image true/null/error and href true/null at both widths; backups in `artifacts/insight01` and SHA-256 confirm byte-for-byte restoration. [Keyboard results](insight-01-keyboard.json) cover focus and mobile menu open/Escape. Screenshots at both widths were visually inspected; no horizontal overflow was observed.
- Criteria mapping: route, copy and absence of topics stub are covered by HTTP/contracts and browser; shared chrome, four decorative slots and gray featured panel by browser and source; nullable resources and restoration by fixtures. Typography, imagery, texture and business links remain pending. This is not production readiness.
