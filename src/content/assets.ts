import type { ImageAsset, FontAsset } from "./types.ts";
// No supplied assets yet. src is a relative /assets/... URL or an approved https URL.
// Width/height are only set when real media metadata is available.
const pending = (alt: string, decorative = false): ImageAsset => ({
  src: null,
  alt,
  decorative,
  width: null,
  height: null,
});

export const assets = {
  brandLogo: pending("Bao Minh"),
  paperTexture: pending("", true),
  heroComposite: pending("", true),
  storyField: pending("Bao Minh ST25 rice growing region"),
  productSt25: pending("ST25 Ruộng Rươi rice packaging"),
  productSengCu: pending("Séng Cù Khoáng rice packaging"),
  productHeroArtwork: pending("", true),
  collectionQueen: pending("Queen Rice Collection packaging"),
  collectionLuxury: pending("Luxury Collection packaging"),
  collectionHighQuality: pending("High-Quality Collection packaging"),
  collectionAroma: pending("Aroma Collection packaging"),
  collectionOcop: pending("OCOP Specialties – 63 Provinces packaging"),
  productCollection: pending("Bao Minh specialty rice collection"),
  originsField: pending("People visiting a rice field"),
  storyHeritage: pending("Bao Minh at an award ceremony"),
  storySt25: pending("Activities connected with ST25 Ruộng Rươi rice"),
  storyDongPhu: pending("A speaker at an organic agriculture event"),
  certification1: pending("Certification artwork pending"),
  certification2: pending("Verification artwork pending"),
  fontHeading: { src: null, family: null, weight: null },
  fontNavigation: { src: null, family: null, weight: null },
  fontBody: { src: null, family: null, weight: null },
} satisfies Record<string, ImageAsset | FontAsset>;
