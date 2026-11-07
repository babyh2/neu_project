import type { ImageId, LinkId } from "./registry-types.ts";

export const siteContent = {
  navigation: [
    { label: "HOME", linkId: "home" },
    { label: "PRODUCT", linkId: "products" },
    { label: "RICE ORIGINS", linkId: "riceOrigins" },
    { label: "PARTNERS", linkId: "partners" },
    { label: "INSIGHT", linkId: "insights" },
    { label: "CONTACT", linkId: "contact" },
  ],
  languages: [
    { label: "EN", linkId: "languageEn" },
    { label: "SE", linkId: "languageSe" },
  ],
  footer: {
    address: "123 Dinh Cong Ha Street, Dinh Cong Ward, Hoang Mai District, Hanoi, Vietnam",
    contacts: [
      { label: "Điện thoại:", value: "0906325885", linkId: "phone" },
      { label: "CSKH:", value: "1900558863", linkId: "customerCare" },
      { label: "Email:", value: "bm@gaobaominh.vn", linkId: "email" },
    ],
    social: [
      { label: "Facebook", linkId: "facebook", imageId: "facebookIcon" },
      { label: "Shopee", linkId: "shopee", imageId: "shopeeIcon" },
      { label: "Lazada", linkId: "lazada", imageId: "lazadaIcon" },
      { label: "TikTok", linkId: "tiktok", imageId: "tiktokIcon" },
      { label: "Instagram", linkId: "instagram", imageId: "instagramIcon" },
    ],
    policies: ["policy1", "policy2", "policy3", "policy4"],
    certifications: ["certification1", "certification2"],
  },
} as const satisfies {
  navigation: readonly { label: string; linkId: LinkId }[];
  languages: readonly { label: string; linkId: LinkId }[];
  footer: {
    address: string;
    contacts: readonly { label: string; value: string; linkId: LinkId }[];
    social: readonly { label: string; linkId: LinkId; imageId: ImageId }[];
    policies: readonly LinkId[];
    certifications: readonly ImageId[];
  };
};
