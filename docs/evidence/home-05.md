# HOME-05 verification

- Checked at: 2026-11-06T12:21:22Z
- Source snapshot SHA-256: `a5a82a76dfe73066d662094fce65a5423b0002f200717d9d2f0ed88260a74d87`
- `npm run check`: passed; [full report](full-check.json).

| Criterion | Evidence |
| --- | --- |
| Stories | [1440](visual/home-05-1440.png) and [390](visual/home-05-390.png) show pale pink section, Read insight and three brown cards with top image, OUR STORY, exact titles/descriptions and READ STORY. All image/link IDs match `homeContent.articles`. Browser DOM confirms three disabled card spans and no fake anchors. |
| Footer | White footer has logo placeholder, snapshot address/phone/customer care/email, four named social placeholders, two POLICIES columns with eight Privacy Policy labels, and two neutral certification placeholders. DOM confirms eight disabled policies and two certification placeholders. No invented certification claims or policy titles. Contact and social links use registry IDs and remain disabled until verified URLs are supplied. |
| Responsive, keyboard and media | Browser screenshots show desktop columns and mobile stack without overlap; document width 1425/375 for 1440/390 viewports. Mobile menu Enter opens (`aria-expanded=true`), Escape closes (`false`). No `<img>` without a src. Broken image fixture in HOME-03 report exercised the shared `AssetImage` fallback. |

Footer contact details are transcribed from the snapshot and require owner confirmation before publication. Final logo, social icons, certification artwork, photos and fonts are pending.
