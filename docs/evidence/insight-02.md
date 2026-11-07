# INSIGHT-02 verification

- Reverification sau sửa nhãn CTA: [nghiệm thu Insight](insight-acceptance.md), snapshot `65b7acf0d52777227ef327a79229c6b7b75334315549e5e6282cc00edf6db80f`; browser5viewport, zoom200% và fixture tích hợp đã kiểm lại. Evidence bên dưới là baseline lịch sử.

- Passing for the six-card placeholder implementation. Source snapshot `14d325d37865e91c887fd24b41ebbd15da58f45189551abdc6f8c528df01fe80`, HEAD `6cbb740`; working tree includes prior uncommitted work.
- Node 24.22.2/npm 11.19.1: `npm run check` exit 0, 11/11, [full check](full-check.json). Contracts assert order and distinct nullable IDs; HTTP smoke covers Insight 200 and missing detail 404.
- [Chrome browser](insight-02-browser.json), checked 2026-11-07T05:10:44.217Z, covers 1440/1024/768/390/320, six cards, headings, CTA, no nested anchors or horizontal overflow, and 3/2/1 columns. [Desktop](visual/insight-02-1440.png) and [320 long title](visual/insight-02-fixture-true-320.png) were inspected; featured is outside the grid.
- [Fixtures](insight-02-fixture.json), checked 2026-11-07T05:11:29.937Z, exercise true/null/error image and true/null CTA with a long title at 1440/768/390/320. Assets, links and content were backed up in `artifacts/insight02`, restored byte-for-byte and checked with SHA-256. The local SVG fixture was removed.
- Titles and descriptions follow [design spec](../design/insight.md), including pending editorial typos. Images, fonts and business links remain pending. Integration accessibility, zoom and previous-page regression remain INSIGHT-03; this is not production readiness.
