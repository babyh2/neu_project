import test from "node:test";
import assert from "node:assert/strict";
import { assets } from "../src/content/assets.ts";
import { links } from "../src/content/links.ts";
import { homeContent } from "../src/content/home.ts";
import { siteContent } from "../src/content/site.ts";
import { productContent } from "../src/content/product.ts";

test("shared navigation keeps Home compatibility and six working page destinations", () => {
  assert.equal(homeContent.navigation, siteContent.navigation);
  assert.equal(homeContent.languages, siteContent.languages);
  assert.deepEqual(
    siteContent.navigation.map(({ linkId }) => linkId),
    ["home", "products", "riceOrigins", "partners", "insights", "contact"],
  );
  assert.equal(links.products.href, "/products/");
  assert.equal(links.products.reservedPath, "/products/");
});

test("shared footer preserves Home alias, contact copy and typed registry references", () => {
  assert.equal(homeContent.footer, siteContent.footer);
  const footer = siteContent.footer;
  assert.equal(
    footer.address,
    "123 Dinh Cong Ha Street, Dinh Cong Ward, Hoang Mai District, Hanoi, Vietnam",
  );
  assert.deepEqual(footer.contacts, [
    { label: "Điện thoại:", value: "0906325885", linkId: "phone" },
    { label: "CSKH:", value: "1900558863", linkId: "customerCare" },
    { label: "Email:", value: "bm@gaobaominh.vn", linkId: "email" },
  ]);
  assert.deepEqual(footer.social, [
    { label: "Facebook", linkId: "facebook", imageId: "facebookIcon" },
    { label: "Shopee", linkId: "shopee", imageId: "shopeeIcon" },
    { label: "Lazada", linkId: "lazada", imageId: "lazadaIcon" },
    { label: "TikTok", linkId: "tiktok", imageId: "tiktokIcon" },
    { label: "Instagram", linkId: "instagram", imageId: "instagramIcon" },
  ]);
  assert.deepEqual(footer.social.at(-1), {
    label: "Instagram",
    linkId: "instagram",
    imageId: "instagramIcon",
  });
  assert.deepEqual(footer.policies, ["policy1", "policy2", "policy3", "policy4"]);
  assert.deepEqual(footer.certifications, ["certification1", "certification2"]);
  for (const id of [
    ...footer.contacts.map(({ linkId }) => linkId),
    ...footer.social.map(({ linkId }) => linkId),
    ...footer.policies,
  ]) {
    assert.ok(Object.hasOwn(links, id), id);
    assert.equal(links[id].href, null, id);
  }
  for (const id of footer.certifications) {
    assert.ok(Object.hasOwn(assets, id), id);
    assert.equal(assets[id].src, `/assets/supplied/${id}.png`, id);
    assert.equal(assets[id].decorative, false, id);
  }
});

test("Product has typed registry references and supplied owner assets and pending order destinations", () => {
  assert.equal(productContent.hero.heading, "Discover the character of Vietnamese rice.");
  assert.equal(productContent.hero.eyebrow, "- THE RICE COLLECTION");
  assert.ok(Object.hasOwn(assets, productContent.hero.artworkId));
  assert.deepEqual(assets.productHeroArtwork, {
    src: "/assets/supplied/productHeroArtwork.png",
    alt: "",
    decorative: true,
    width: 1440,
    height: 807,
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
    assert.equal(assets[collection.imageId].src, `/assets/supplied/${collection.imageId}.png`);
    assert.equal(assets[collection.imageId].decorative, false);
    assert.ok(Object.hasOwn(links, collection.orderLinkId));
    assert.deepEqual(links[collection.orderLinkId], { href: null, reservedPath: null });
  }
});
