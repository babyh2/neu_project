import test from "node:test";
import assert from "node:assert/strict";
import { assets } from "../src/content/assets.ts";
import { links } from "../src/content/links.ts";
import { siteContent } from "../src/content/site.ts";
import { riceOriginsContent } from "../src/content/rice-origins.ts";

test("Origins place factors preserve exact editorial copy and ordered stable IDs", () => {
  assert.deepEqual(riceOriginsContent.placeSection, {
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
  });
});

test("Origins hero copy and registry slots preserve supplied image ownership contracts", () => {
  const { hero, mapSection, placeSection } = riceOriginsContent;
  assert.equal(hero.eyebrow, "- LAND - PEOPLE - TRADITION");
  assert.equal(hero.heading, "Every grain has a place of origin.");
  assert.equal(hero.headingLines.join(" "), hero.heading);
  const ids = [hero.artworkId, mapSection.mapImageId, ...mapSection.regions.map((r) => r.imageId)];
  assert.deepEqual(ids, [
    "originsHeroArtwork",
    "originsMap",
    "originsHaiPhong",
    "originsNorthwest",
    "originsDongPhu",
  ]);
  for (const id of ids) {
    assert.equal(assets[id].src, `/assets/supplied/${id}.png`, id);
    assert.ok(assets[id].width > 0, id);
    assert.ok(assets[id].height > 0, id);
    assert.equal(assets[id].decorative, id === hero.artworkId, id);
    assert.equal(assets[id].alt.length > 0, id !== hero.artworkId, id);
  }
  assert.deepEqual(
    mapSection.regions.map((r) => r.id),
    ["hai-phong", "northwest", "dong-phu"],
  );
  assert.equal(placeSection.factors.length, 3);
  assert.deepEqual(links.riceOrigins, { href: "/rice-origins/", reservedPath: "/rice-origins/" });
  assert.deepEqual(
    siteContent.navigation.map((n) => n.linkId),
    ["home", "products", "riceOrigins", "partners", "insights", "contact"],
  );
});

test("Origins map preserves editorial copy and exactly three ordered growing stories", () => {
  const section = riceOriginsContent.mapSection;
  assert.equal(section.eyebrow, "- EXPLORE THE MAP");
  assert.equal(section.heading, "Three stories. Distinctive landscapes.");
  assert.equal(
    section.description,
    "Select a growing region to explore its feeatured rice, landscape and cultivation story. Map locations are illustrative and should be confirmed with Bao Minh before publication.",
  );
  assert.deepEqual(section.regions, [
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
  ]);
});
