# HOME-02 verification

- Checked at: 2026-11-06T12:10:14Z
- Source snapshot SHA-256: `fb2fb69adbaaacd3da19d59be201883a932ec3eedf35b29bec8308eb307c4b93`
- Runtime: Node 24.22.2/npm 11.19.1; Next 16.4.5 production server, Chromium.

| Criterion | Evidence |
| --- | --- |
| Four stats | Browser DOM shows 30+, 30+, 8,000+, VN with all labels from `docs/design/home.md`. Gold values, light labels, thin dividers on brown in [1440 screenshot](visual/home-02-1440.png) and 2×2 at [390](visual/home-02-390.png). |
| Our Story | Desktop image left/text right; two specified paragraphs, eyebrow, two-color heading and Vietnamese quote with gold rule. No Meet Bao Minh link. Screenshot and production HTTP smoke verify content. |
| Mobile/layout | Chromium 390: one-column stack, no horizontal overflow. Placeholder image measured 354×294 px and retains aspect ratio; desktop 491×427 px. |

`npm run check` passed after source changes; see [full check](full-check.json). Media and fonts have not been supplied, so this accepts the placeholder structure and content, not final image fidelity.
