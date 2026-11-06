import type { ImageId, LinkId } from "./registry-types.ts";

export type RiceProfileData = {
  id: "st25" | "seng-cu";
  titlePrimary: string;
  titleSecondary: string;
  imageId: ImageId;
  imageSide: "left" | "right";
  attributes: readonly { label: string; value: string }[];
};

export type CollectionData = {
  id: string;
  title: string;
  imageId: ImageId;
  orderLinkId: LinkId;
};

export type ProductContent = {
  hero: { eyebrow: string; heading: string; description: string; artworkId: ImageId };
  profiles: readonly RiceProfileData[];
  collectionHeading: string;
  collections: readonly CollectionData[];
};

export const productContent = {
  hero: {
    eyebrow: "- THE RICE COLLECTION",
    heading: "Discover the character of Vietnamese rice.",
    description:
      "From the distinctive regional varieties to carefully selected specialty rice, explore the grains and stories that make each product unique.",
    artworkId: "productHeroArtwork",
  },
  profiles: [
    {
      id: "st25",
      titlePrimary: "ST25",
      titleSecondary: "Ruộng Rươi",
      imageId: "productSt25",
      imageSide: "left",
      attributes: [
        { label: "Rice Variety:", value: "ST25" },
        { label: "Growing Region:", value: "Ruộng Rươi, Hai Phong, Vietnam" },
        {
          label: "Cultivation Method:",
          value: "Ecological organic farming, utilizing natural alluvial soil and nutrients",
        },
        {
          label: "Grain Characteristics:",
          value:
            "Long, slender, white grains. Soft, chewy, fragrant, with a naturally sweet taste.",
        },
        { label: "Distintictive Flavor:", value: "Mildly fragrant and rich in flavor" },
      ],
    },
    {
      id: "seng-cu",
      titlePrimary: "Séng Cù",
      titleSecondary: "Khoáng",
      imageId: "productSengCu",
      imageSide: "right",
      attributes: [
        { label: "Rice Variety:", value: "Seng Cu" },
        { label: "Growing Region:", value: "Northwest Vietnam (Lao Cai and Dien Bien)" },
        {
          label: "Cultivation Method:",
          value: "Naturally organic farming, preserving traditional cultivation practices",
        },
        {
          label: "Grain Characteristics:",
          value:
            "Round, plump grains with a naturally milky-white appearance. Chewy texture, mild fragrance, and a naturally sweet taste.",
        },
        {
          label: "Distintictive Flavor:",
          value: "Fragrant, chewy, with the rich flavors of the Northwest mountains",
        },
      ],
    },
  ],
  collectionHeading: "BAO MINH",
  collections: [
    {
      id: "queen",
      title: "Queen Rice Collection",
      imageId: "collectionQueen",
      orderLinkId: "orderQueen",
    },
    {
      id: "luxury",
      title: "Luxury Collection",
      imageId: "collectionLuxury",
      orderLinkId: "orderLuxury",
    },
    {
      id: "high-quality",
      title: "High-Quality Collection",
      imageId: "collectionHighQuality",
      orderLinkId: "orderHighQuality",
    },
    {
      id: "aroma",
      title: "Aroma Collection",
      imageId: "collectionAroma",
      orderLinkId: "orderAroma",
    },
    {
      id: "ocop",
      title: "OCOP Specialties – 63 Provinces",
      imageId: "collectionOcop",
      orderLinkId: "orderOcop",
    },
  ],
} as const satisfies ProductContent;
