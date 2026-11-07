import { siteContent } from "./site.ts";
import type { ImageId, LinkId } from "./registry-types.ts";
export type { ImageId, LinkId } from "./registry-types.ts";

export const homeContent = {
  navigation: siteContent.navigation,
  languages: siteContent.languages,
  hero: {
    heading: "The story of Vietnamese rice,",
    subheading: "rooted in the land",
    imageId: "heroComposite",
  },
  stats: [
    { value: "30+", label: "YEARS OF RICE INDUSTRY EXPERIENCE" },
    { value: "30+", label: "SPECIALTY RICE VARIETIES" },
    { value: "8,000+", label: "RETAIL POINTS *COMPANY-REPORTED" },
    { value: "VN", label: "ROOTED IN VIETNAMESE ORIGINS" },
  ],
  story: {
    eyebrow: "- OUR STORY",
    heading: "More than rice.",
    subheading: "A sense of place",
    paragraphs: [
      "Bao Minh brings together Vietnam’s distinctive rice-growing regions, farming communities and local knowledge to share the character of Vietnamese rice.",
      "From specialty varieties to carefully cultivated growing areas, each grain carries a story shaped by land, people and tradition. Our journey is about making those stories visible - from the field to the family table.",
    ],
    quote: "Hành trình minh bạch từ cánh đồng đến bữa cơm Việt",
    imageId: "storyField",
  },
  products: [
    {
      imageId: "homeSt25",
      linkId: "productSt25",
      label: "COASTAL FIELDS",
      title: "ST25 Ruộng Rươi",
      description:
        "Long, translucent grains; soft, tender rice with a delicate aroma and a gently sweet finish",
    },
    {
      imageId: "homeSengCu",
      linkId: "productSengCu",
      label: "NORTHWEST VIETNAM - HIGHLANDS",
      title: "Séng Cù Khoáng",
      description:
        "Plump, naturally opaque grains; fragrant, tender rice with a distinctive nutty sweetness.",
    },
    {
      imageId: "productCollection",
      linkId: "productCollections",
      label: "VIETNAMESE SPECIALTY COLLECTION",
      title: "Explore our portfolio",
      description:
        "Discover more varieties and regional specialties in Bao Minh’s wider rice portfolio.",
    },
  ],
  origins: {
    imageId: "originsField",
    imageLinkId: "riceOrigins",
    description:
      "From the rice-ragworm fields of Hai Phong to the highlands of the Northwest, explore the landscapes and growing traditions behind Bao Minh’s featured rice",
    places: [
      { label: "Hai Phong", linkId: "originHaiPhong" },
      { label: "Lao Cai", linkId: "originLaoCai" },
      { label: "Dien Bien", linkId: "originDienBien" },
      { label: "Dong Phu", linkId: "originDongPhu" },
    ],
  },
  business: {
    description:
      "Tell us what you looking for. Let’s explore the right rice and partnership together",
    linkId: "contact",
  },
  articles: [
    {
      imageId: "storyHeritage",
      linkId: "storyHeritage",
      title: "Thirty years with Vietnamese rice",
      description: "A look at Bao Minh’s journey and its work with specialty rice.",
    },
    {
      imageId: "storySt25",
      linkId: "storySt25",
      title: "The ST25 Ruộng Rươi story",
      description: "Discover the rice landscape of Chi Minh, Hai Phong",
    },
    {
      imageId: "storyDongPhu",
      linkId: "storyDongPhu",
      title: "Growing organic value in Đồng Phú",
      description: "Explore a growing-region collaboration and its development.",
    },
  ],
  footer: siteContent.footer,
} as const satisfies {
  navigation: readonly { label: string; linkId: LinkId }[];
  languages: readonly { label: string; linkId: LinkId }[];
  hero: { heading: string; subheading: string; imageId: ImageId };
  stats: readonly { value: string; label: string }[];
  story: {
    eyebrow: string;
    heading: string;
    subheading: string;
    paragraphs: readonly string[];
    quote: string;
    imageId: ImageId;
  };
  products: readonly {
    imageId: ImageId;
    linkId: LinkId;
    label: string;
    title: string;
    description: string;
  }[];
  origins: {
    imageId: ImageId;
    imageLinkId: LinkId;
    description: string;
    places: readonly { label: string; linkId: LinkId }[];
  };
  business: { description: string; linkId: LinkId };
  articles: readonly { imageId: ImageId; linkId: LinkId; title: string; description: string }[];
  footer: typeof siteContent.footer;
};
