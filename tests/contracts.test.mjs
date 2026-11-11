import test from "node:test";
import assert from "node:assert/strict";
import { assets } from "../src/content/assets.ts";
import { links } from "../src/content/links.ts";
import { readFileSync } from "node:fs";

test("asset registry distinguishes pending images, decorative content and font metadata", () => {
  for (const [id, value] of Object.entries(assets)) {
    assert.ok(value && "src" in value, id);
    assert.ok(value.src === null || /^\/assets\/(?!.*\.\.)[^?#]+$|^https:\/\//.test(value.src), id);
    if (id.startsWith("font")) {
      assert.ok("family" in value && "weight" in value, id);
      if (value.src) {
        const font = readFileSync(new URL(`../public${value.src}`, import.meta.url));
        assert.equal(font.toString("ascii", 0, 4), "wOF2", `${id}: local WOFF2 file`);
        assert.ok(value.family && value.weight, `${id}: font metadata`);
      }
    } else {
      assert.equal(typeof value.alt, "string", id);
      assert.equal(typeof value.decorative, "boolean", id);
      if (!value.decorative) assert.ok(value.alt.trim().length, id);
      for (const size of ["width", "height"]) {
        assert.ok(value[size] === null || (Number.isInteger(value[size]) && value[size] > 0), id);
      }
      if (value.src?.startsWith("/assets/supplied/")) {
        const png = readFileSync(new URL(`../public${value.src}`, import.meta.url));
        assert.equal(png.toString("ascii", 1, 4), "PNG", `${id}: supplied PNG exists`);
        assert.equal(value.width, png.readUInt32BE(16), `${id}: actual intrinsic width`);
        assert.equal(value.height, png.readUInt32BE(20), `${id}: actual intrinsic height`);
      }
    }
  }
  assert.equal(assets.heroComposite.decorative, true);
});

test("links preserve future route intent without fabricating working destinations", () => {
  assert.equal(links.home.href, "/");
  const safeHref = /^(\/(?!\/)|https:\/\/|mailto:|tel:)/;
  for (const [id, value] of Object.entries(links)) {
    assert.ok(
      value.href === null ||
        (safeHref.test(value.href) &&
          (!value.href.includes("#") ||
            value.href === "https://www.lazada.vn/#?" ||
            /^\/(?!\/)[^#]*#[a-z][a-z0-9-]*$/.test(value.href))),
      id,
    );
    assert.ok(value.reservedPath === null || /^\/(?!\/)/.test(value.reservedPath), id);
    assert.ok(![undefined, "", "#"].includes(value.href), id);
  }
  assert.equal(links.products.reservedPath, "/products/");
});

test("owner-supplied navigation keeps section targets and exact article/social URLs", () => {
  const heritage = "https://vcci.com.vn/tin-tuc/bao-minh-dua-thuong-hieu-gao-viet-vuon-tam-quoc-te";
  const st25 =
    "https://gaobaominh.vn/han-hoan-chi-minh-hai-phong-voi-mot-mua-lua-st25-ruong-ruoi-dai-thang";
  const dongPhu =
    "https://tienphong.vn/ha-noi-day-manh-chuoi-gia-tri-gao-huu-co-dong-phu-post1852496.tpo";
  const expected = {
    order: "/contact/",
    productSt25: "/products/#product-profile-st25",
    productSengCu: "/products/#product-profile-seng-cu",
    productCollections: "/products/#product-collections-title",
    insightTopics: "/insights/#insight-topics-title",
    requestQuote: "/partners/#partner-inquiry",
    storyHeritage: heritage,
    insightHeritage: heritage,
    storySt25: st25,
    insightSt25: st25,
    storyDongPhu: dongPhu,
    insightDongPhu: dongPhu,
    insightIndonesia:
      "https://gaobaominh.vn/gui-tinh-yeu-nong-san-viet-den-indonesia-gao-bao-minh-cung-tai-nang-tre-ngoai-giao-tai-jakarta",
    insightFoodSafety:
      "https://gaobaominh.vn/gao-bao-minh-tham-gia-hoi-thao-chuyen-doi-so-trong-an-toan-thuc-pham-thu-do-2026",
    insightQueenRice:
      "https://gaobaominh.vn/bo-suu-tap-queen-rice-tinh-hoa-tu-hanh-trinh-gieo-tam-vao-hat-gao-bao-minh",
    facebook: "https://www.facebook.com/baominhrice/",
    shopee: "https://shopee.vn/baominh060723",
    lazada: "https://www.lazada.vn/#?",
    tiktok: "https://www.tiktok.com/@nongsanbaominh.official?is_from_webapp=1&sender_device=pc",
  };
  for (const [id, href] of Object.entries(expected)) assert.equal(links[id].href, href, id);
  const map = new URL(links.contactMap.href);
  assert.equal(map.origin, "https://www.google.com");
  assert.equal(map.pathname, "/maps/embed");
  assert.equal(
    map.searchParams.get("pb"),
    "!1m14!1m8!1m3!1d14900.98386107814!2d105.8271891!3d20.9827753!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135acf5bb5fe715:0x4d130c911c35de5f!2zQ8O0bmcgdHkgY-G7lSBwaOG6p24ga2luaCBkb2FuaCBjaOG6vyBiaeG6v24gbsO0bmcgc-G6o24gQuG6o28gTWluaA!5e0!3m2!1svi!2s!4v1726229042460!5m2!1svi!2s",
    "Exact owner-reference embed, including its business identity; no guessed coordinates",
  );
});
