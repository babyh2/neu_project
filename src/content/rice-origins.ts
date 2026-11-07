import type { ImageId } from "./registry-types.ts";

export interface GrowingRegionData {
  readonly id: "hai-phong" | "northwest" | "dong-phu";
  readonly category: string;
  readonly title: string;
  readonly featuredRice: string;
  readonly description: string;
  readonly imageId: ImageId;
}

export interface PlaceFactorData {
  readonly id: "natural-conditions" | "local-knowledge" | "rice-character";
  readonly title: string;
  readonly description: string;
}

export interface RiceOriginsContent {
  readonly hero: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly headingLines: readonly [string, string];
    readonly artworkId: ImageId;
  };
  readonly mapSection: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly description: string;
    readonly mapImageId: ImageId;
    readonly regions: readonly [GrowingRegionData, GrowingRegionData, GrowingRegionData];
  };
  readonly placeSection: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly description: string;
    readonly factors: readonly [PlaceFactorData, PlaceFactorData, PlaceFactorData];
  };
}

export const riceOriginsContent = {
  hero: {
    eyebrow: "- LAND - PEOPLE - TRADITION",
    heading: "Every grain has a place of origin.",
    headingLines: ["Every grain has", "a place of origin."],
    artworkId: "originsHeroArtwork",
  },
  mapSection: {
    eyebrow: "- EXPLORE THE MAP",
    heading: "Three stories. Distinctive landscapes.",
    description:
      "Select a growing region to explore its feeatured rice, landscape and cultivation story. Map locations are illustrative and should be confirmed with Bao Minh before publication.",
    mapImageId: "originsMap",
    regions: [
      {
        id: "hai-phong",
        category: "COASTAL FIELDS",
        title: "Chi Minh - Hai Phong",
        featuredRice: "ST25 Ruộng Rươi",
        description:
          "Rice cultivation associated with the local rice-ragworm ecosystem and alluvial soil.",
        imageId: "originsHaiPhong",
      },
      {
        id: "northwest",
        category: "NORTHWEST HIGHLANDS",
        title: "Lao Cai - Dien Bien",
        featuredRice: "Séng Cù Khoáng",
        description:
          "A highland rice story shaped by local varieties and traditional farming practices.",
        imageId: "originsNorthwest",
      },
      {
        id: "dong-phu",
        category: "ORGANIC GROWING AREA",
        title: "DONG PHU - HA NOI",
        featuredRice: "Organic Japonica",
        description:
          "A growing-area collaboration and an organic rice story to document in more detail.",
        imageId: "originsDongPhu",
      },
    ],
  },
  placeSection: {
    eyebrow: "- WHAT MAKES A PLACE",
    heading: "Land shapes the grains.",
    description:
      "For each growing area, the website should connect verifiable geographic information with the product’s sensory identity.",
    factors: [
      {
        id: "natural-conditions",
        title: "Natural conditions",
        description:
          "Document soil, water, climate, terrain and the local conditions relevant to each rice-growing area.",
      },
      {
        id: "local-knowledge",
        title: "Local knowledge",
        description:
          "Show the farmers, cooperative and traditional practices that are part of each growing story",
      },
      {
        id: "rice-character",
        title: "Rice character",
        description:
          "Explain how the variety, growing region and cooking characteristics come together in the final grain.",
      },
    ],
  },
} as const satisfies RiceOriginsContent;
