import test from "node:test";
import assert from "node:assert/strict";
import { locales, isLocale, translate, translations } from "../src/content/translations.ts";
import { homeContent } from "../src/content/home.ts";
import { siteContent } from "../src/content/site.ts";
import { productContent } from "../src/content/product.ts";
import { riceOriginsContent } from "../src/content/rice-origins.ts";
import { partnerContent } from "../src/content/partner.ts";
import { insightContent } from "../src/content/insight.ts";
import { contactContent } from "../src/content/contact.ts";
import { assets } from "../src/content/assets.ts";

// Proper names, product identifiers and contact details deliberately retain their identity.
const identities = new Set([
  "BAO MINH",
  "Bao Minh",
  "ST25",
  "ST25 Ruộng Rươi",
  "Séng Cù Khoáng",
  "Séng Cù",
  "Seng Cu",
  "Ruộng Rươi",
  "Khoáng",
  "Hai Phong",
  "Lao Cai",
  "Dien Bien",
  "Dong Phu",
  "Chi Minh - Hai Phong",
  "Lao Cai - Dien Bien",
  "DONG PHU - HA NOI",
  "VN",
  "Facebook",
  "Shopee",
  "Lazada",
  "TikTok",
  "Instagram",
  "name@company.com",
  "bm@gaobaominh.vn",
  "0906325885",
  "1900558863",
  "(+84) 906 325 885",
]);
const structural = new Set([
  "id",
  "linkId",
  "imageId",
  "artworkId",
  "mapImageId",
  "quoteLinkId",
  "imageLinkId",
  "orderLinkId",
  "storeLinkId",
  "type",
  "control",
  "imageSide",
  "policies",
  "certifications",
]);
function copyStrings(value, key = "", path = "") {
  if (structural.has(key)) return [];
  if (key === "value" && !path.includes("attributes")) return [];
  if (typeof value === "string") return /\p{L}/u.test(value) ? [value] : [];
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([k, v]) => copyStrings(v, k, `${path}.${k}`));
}
test("Exactly five supported languages, with English default and validated persisted values", () => {
  assert.deepEqual(
    locales.map(({ code }) => code),
    ["en", "sv", "zh", "ko", "ja"],
  );
  for (const invalid of [null, undefined, "se", "vi", "constructor", {}, 3])
    assert.equal(isLocale(invalid), false);
  assert.equal(translate("HOME", "en"), "HOME");
  assert.equal(translate("constructor", "en"), "constructor");
  assert.equal(translate("Điện thoại:", "en"), "Phone:");
  assert.equal(translate("CSKH:", "en"), "Customer service:");
  assert.equal(
    translate("Hành trình minh bạch từ cánh đồng đến bữa cơm Việt", "en"),
    "A transparent journey from the fields to the Vietnamese table",
  );
  assert.equal(translate("  HOME ", "sv"), "  HEM ");
  assert.equal(translate("ST25", "ja"), "ST25");
});
test("Every owned content string and informative image alt has all four translations or an explicit identity exception", () => {
  const strings = new Set([
    ...[
      homeContent,
      siteContent,
      productContent,
      riceOriginsContent,
      partnerContent,
      insightContent,
      contactContent,
    ].flatMap((v) => copyStrings(v)),
    ...Object.values(assets)
      .filter((a) => "alt" in a && !a.decorative)
      .map((a) => a.alt),
  ]);
  const missing = [...strings].filter((s) => !translations[s] && !identities.has(s));
  assert.deepEqual(
    missing,
    [],
    "Untranslated copy must be added to the catalog, never silently ignored",
  );
  for (const [key, values] of Object.entries(translations)) {
    assert.equal(values.length, 4, key);
    for (const value of values) assert.ok(value.trim(), `Empty translation: ${key}`);
  }
});
