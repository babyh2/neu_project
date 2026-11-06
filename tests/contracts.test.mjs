import test from "node:test";
import assert from "node:assert/strict";
import { assets } from "../src/content/assets.ts";
import { links } from "../src/content/links.ts";

test("asset registry distinguishes pending images, decorative content and font metadata", () => {
  for (const [id, value] of Object.entries(assets)) {
    assert.ok(value && "src" in value, id);
    assert.ok(value.src === null || /^\/assets\/(?!.*\.\.)[^?#]+$|^https:\/\//.test(value.src), id);
    if (id.startsWith("font")) {
      assert.ok("family" in value && "weight" in value, id);
    } else {
      assert.equal(typeof value.alt, "string", id);
      assert.equal(typeof value.decorative, "boolean", id);
      if (!value.decorative) assert.ok(value.alt.trim().length, id);
      for (const size of ["width", "height"]) {
        assert.ok(value[size] === null || (Number.isInteger(value[size]) && value[size] > 0), id);
      }
    }
  }
  assert.equal(assets.heroComposite.decorative, true);
});

test("links preserve future route intent without fabricating working destinations", () => {
  assert.equal(links.home.href, "/");
  const safeHref = /^(\/(?!\/)|https:\/\/|mailto:|tel:)/;
  for (const [id, value] of Object.entries(links)) {
    assert.ok(value.href === null || (safeHref.test(value.href) && !value.href.includes("#")), id);
    assert.ok(value.reservedPath === null || /^\/(?!\/)/.test(value.reservedPath), id);
    assert.ok(![undefined, "", "#"].includes(value.href), id);
  }
  assert.equal(links.products.reservedPath, "/products/");
});
