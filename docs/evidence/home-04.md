# HOME-04 verification

- Checked at: 2026-11-06T12:21:22Z
- Source snapshot SHA-256: `a5a82a76dfe73066d662094fce65a5423b0002f200717d9d2f0ed88260a74d87`
- `npm run check`: passed; [full report](full-check.json).

| Criterion | Evidence |
| --- | --- |
| Rice Origins | [1440](visual/home-05-1440.png) shows text left and image placeholder right on pale pink; [390](visual/home-05-390.png) stacks them. DOM confirms four chips: Hai Phong, Lao Cai, Dien Bien, Dong Phu. Each uses its reserved origin link ID and displays Coming soon while null. No map/filter UI. |
| Business CTA | Olive section, yellow/white heading, design copy and yellow CONTACT NOW! at desktop; button stacks beneath copy on mobile. It uses the `contact` registry ID, currently disabled, with no form/network effect. |
| Scope and layout | No Connected by care or Rice Identity Card section. Chromium at 1440/390 reports no horizontal overflow; missing origins image keeps its aspect ratio. |

Final image/font comparison awaits supplied media.
