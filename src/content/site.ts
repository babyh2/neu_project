import type { LinkId } from "./registry-types.ts";

export const siteContent = {
  navigation: [
    { label: "HOME", linkId: "home" },
    { label: "PRODUCT", linkId: "products" },
    { label: "PARTNERS", linkId: "partners" },
    { label: "INSIGHT", linkId: "insights" },
    { label: "CONTACT", linkId: "contact" },
  ],
  languages: [
    { label: "EN", linkId: "languageEn" },
    { label: "SE", linkId: "languageSe" },
  ],
} as const satisfies {
  navigation: readonly { label: string; linkId: LinkId }[];
  languages: readonly { label: string; linkId: LinkId }[];
};
