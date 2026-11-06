import test from "node:test";
import assert from "node:assert/strict";
import { assets } from "../src/content/assets.ts";
import { links } from "../src/content/links.ts";
import { homeContent } from "../src/content/home.ts";
import { siteContent } from "../src/content/site.ts";
import { productContent } from "../src/content/product.ts";

test("shared navigation keeps Home compatibility and Product route separate from business href", () => {
  assert.equal(homeContent.navigation, siteContent.navigation);
  assert.equal(homeContent.languages, siteContent.languages);
  assert.deepEqual(
    siteContent.navigation.map(({ linkId }) => linkId),
    ["home", "products", "partners", "insights", "contact"],
  );
  assert.equal(links.products.href, null);
  assert.equal(links.products.reservedPath, "/products/");
});

test("Product has typed registry references and pending owner assets/destinations", () => {
  assert.equal(productContent.hero.heading, "Discover the character of Vietnamese rice.");
  assert.equal(productContent.hero.eyebrow, "- THE RICE COLLECTION");
  assert.ok(Object.hasOwn(assets, productContent.hero.artworkId));
  assert.deepEqual(assets.productHeroArtwork, {
    src: null,
    alt: "",
    decorative: true,
    width: null,
    height: null,
  });
  assert.equal(productContent.profiles.length, 2);
  assert.deepEqual(
    productContent.profiles.map(({ id, imageSide }) => [id, imageSide]),
    [
      ["st25", "left"],
      ["seng-cu", "right"],
    ],
  );
  for (const profile of productContent.profiles) {
    assert.ok(Object.hasOwn(assets, profile.imageId));
    assert.equal(profile.attributes.length, 5);
    assert.ok(profile.attributes.every(({ label, value }) => label && value));
  }
  assert.equal(productContent.collections.length, 5);
  assert.deepEqual(
    productContent.collections.map(({ title, imageId, orderLinkId }) => [
      title,
      imageId,
      orderLinkId,
    ]),
    [
      ["Queen Rice Collection", "collectionQueen", "orderQueen"],
      ["Luxury Collection", "collectionLuxury", "orderLuxury"],
      ["High-Quality Collection", "collectionHighQuality", "orderHighQuality"],
      ["Aroma Collection", "collectionAroma", "orderAroma"],
      ["OCOP Specialties – 63 Provinces", "collectionOcop", "orderOcop"],
    ],
  );
  assert.equal(new Set(productContent.collections.map(({ id }) => id)).size, 5);
  for (const collection of productContent.collections) {
    assert.ok(Object.hasOwn(assets, collection.imageId));
    assert.equal(assets[collection.imageId].src, null);
    assert.equal(assets[collection.imageId].decorative, false);
    assert.ok(Object.hasOwn(links, collection.orderLinkId));
    assert.deepEqual(links[collection.orderLinkId], { href: null, reservedPath: null });
  }
});
