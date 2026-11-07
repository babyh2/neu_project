import test from "node:test";
import assert from "node:assert/strict";
import { insightContent } from "../src/content/insight.ts";
import { assets } from "../src/content/assets.ts";
import { links } from "../src/content/links.ts";

test("Insight hero and featured preserve source copy and supplied images and nullable article destinations", () => {
  assert.equal(insightContent.hero.heading, "Stories from the fields and beyond.");
  assert.equal(insightContent.featured.title, "Thirty years with Vietnamese rice.");
  assert.equal(
    insightContent.featured.description,
    "A look at Bao Minh journey in the rice sector, \u00edt rice portfolio and \u00edt connections with growing communities.",
  );
  assert.equal(insightContent.featured.imageId, "insightFeatured");
  assert.equal(assets.insightFeatured.src, "/assets/supplied/insightFeatured.png");
  assert.deepEqual(assets[insightContent.hero.artworkId], {
    src: "/assets/supplied/insightHeroArtwork.png",
    alt: "",
    decorative: true,
    width: 1440,
    height: 648,
  });
  assert.deepEqual(links[insightContent.featured.linkId], { href: null, reservedPath: null });
});

test("Insight topics have six distinct supplied images and owner-approved article destinations in design order", () => {
  const cards = insightContent.topics.cards;
  assert.deepEqual(
    cards.map((card) => card.title),
    [
      "Bring Vietnamese rice heritage to the word",
      "ST25 Ruộng Rươi: a story from Hai Phong",
      "Developing the organic rice value chain in Dong Phu",
      "Sharing Vietnamese agricultural products in Indonesia",
      "Digital transformation and food safety",
      "Queen Rice: specialty grains with a story",
    ],
  );
  assert.equal(new Set(cards.map((card) => card.imageId)).size, 6);
  assert.equal(new Set(cards.map((card) => card.linkId)).size, 6);
  for (const card of cards) {
    assert.equal(assets[card.imageId].src, `/assets/supplied/${card.imageId}.png`);
    assert.ok(links[card.linkId].href.startsWith("https://"));
    assert.equal(links[card.linkId].reservedPath, null);
  }
});
