# HOME-03 verification

- Checked at: 2026-11-06T12:21:22Z
- Source snapshot SHA-256: `a5a82a76dfe73066d662094fce65a5423b0002f200717d9d2f0ed88260a74d87`
- Runtime: Node 24.22.2/npm 11.19.1, Next 16.4.5 production, Chromium.
- `npm run check`: passed; [full report](full-check.json).

| Criterion | Evidence |
| --- | --- |
| Brown section, title, three cards | [1440](visual/home-05-1440.png) and [390](visual/home-05-390.png) show brown background, two-color heading, three rounded white cards with exact labels, names and descriptions, centered View all products. Long labels wrap within cards. Images remain placeholders pending owner assets. |
| IDs and click behavior | `homeContent.products` maps productSt25/productSengCu/productCollection to their asset and link IDs; a single `ConfiguredLink` wraps each card, with no nested anchors. Browser DOM has three disabled card spans when href is null, no fake anchors. No price or purchase action. |
| Fixture/error/responsive | Controlled production fixture changed productSt25 image to `/assets/qa-fixture.svg` and href to `/`: card became an anchor and image loaded. productSengCu pointed to a missing file and rendered its placeholder after hydration. Registry restored to original SHA-256: assets `5ca33c965d81c33aac70b1ec53fa826da5b7ff4ba7839cea7cad4670e0fab765`, links `8468386072d0efa437fe12a3e5110c27ce86fa88f81bbb6d35855d4c207da184`. Chromium document width 1425/375 at viewport 1440/390; no horizontal overflow. |

Visual approval of final photography and fonts remains pending owner resources.
