import type { ImageId, LinkId } from "./registry-types.ts";

export const insightContent = {
  hero: {
    eyebrow: "- FIELD NOTES & PERSPECTIVES",
    heading: "Stories from the fields and beyond.",
    description:
      "Explore the rice varieties, people, landscapes and ideas shaping the Vietnamese rice journey.",
    artworkId: "insightHeroArtwork" as ImageId,
  },
  featured: {
    title: "Thirty years with Vietnamese rice.",
    description:
      "A look at Bao Minh journey in the rice sector, ít rice portfolio and ít connections with growing communities.",
    imageId: "insightFeatured" as ImageId,
    linkId: "insightFeaturedStory" as LinkId,
  },
  topics: {
    eyebrow: "- EXPLORE TOPICS",
    heading: "Knowledge rooted in the land.",
    cards: [
      {
        title: "Bring Vietnamese rice heritage to the word",
        description:
          "Company milestones, brand development and the journey to introduce Vietnamese rice to wider markets.",
        imageId: "insightHeritageImage",
        linkId: "insightHeritage",
      },
      {
        title: "ST25 Ruộng Rươi: a story from Hai Phong",
        description:
          "Discover the Chi Minh rice landscape the rice-ragworm ecosystem behind this featured rice.",
        imageId: "insightSt25Image",
        linkId: "insightSt25",
      },
      {
        title: "Developing the organic rice value chain in Dong Phu",
        description:
          "New coverage on the growing-area colllaboration and organic rice development in Dong Phu.",
        imageId: "insightDongPhuImage",
        linkId: "insightDongPhu",
      },
      {
        title: "Sharing Vietnamese agricultural products in Indonesia",
        description: "A look at Bao Minh’s participation in an international event in Jakarta.",
        imageId: "insightIndonesiaImage",
        linkId: "insightIndonesia",
      },
      {
        title: "Digital transformation and food safety",
        description:
          "Company participation in a discussion on digital transformation in food safety.",
        imageId: "insightFoodSafetyImage",
        linkId: "insightFoodSafety",
      },
      {
        title: "Queen Rice: specialty grains with a story",
        description:
          "Explore the premium collection and the regional identuty behine selected products.",
        imageId: "insightQueenRiceImage",
        linkId: "insightQueenRice",
      },
    ] satisfies readonly { title: string; description: string; imageId: ImageId; linkId: LinkId }[],
  },
} as const;
