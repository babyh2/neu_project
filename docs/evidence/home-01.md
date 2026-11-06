# HOME-01 verification

- Checked at: 2026-11-06T12:07:00Z
- Source snapshot SHA-256: `1328c6eef34f5bfb90e94d15d4ebf56227d09b3f7b4b4c39f3249f564222fca2`
- Runtime: Node 24.22.2, npm 11.19.1; Next 16.4.5 production server.
- `npm run check`: passed; see [full report](full-check.json).

| Criterion | Evidence |
| --- | --- |
| Header and hero | Production screenshots [1440](visual/home-01-1440.png) and [390](visual/home-01-390.png): HOME/PRODUCT/PARTNERS/INSIGHT/CONTACT, EN/SE, ORDER, one H1 and italic line; no hero CTA. Artwork and logo are pending, so placeholder/fallback is expected. |
| Registry and null/error | In browser, null link rendered as disabled span with visible Coming soon; only two Home anchors. Controlled fixture changed `products.href` to `/` and `heroComposite.src` to `/assets/qa-fixture.svg`: PRODUCT became an anchor and image loaded. Invalid image URL fell back to placeholder after hydration. Registry files restored byte-for-byte to their original SHA-256 values `5ca33c965d81c33aac70b1ec53fa826da5b7ff4ba7839cea7cad4670e0fab765` and `8468386072d0efa437fe12a3e5110c27ce86fa88f81bbb6d35855d4c207da184`. |
| Responsive and keyboard | Chromium 1440/390: no horizontal overflow. At 390, focused Menu, Enter opened it with `aria-expanded=true`; Escape closed with `aria-expanded=false`. |

Estimated CSS tokens are documented in `src/app/globals.css`. The snapshot lacks actual imagery and fonts, so this verifies placeholder layout, not final visual fidelity or release readiness.
