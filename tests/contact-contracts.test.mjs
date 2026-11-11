import test from "node:test";
import assert from "node:assert/strict";
import { contactContent } from "../src/content/contact.ts";
import { links } from "../src/content/links.ts";
test("Contact copy, fields and nullable contact links follow the design contract", () => {
  assert.equal(contactContent.companyHeading, "BAO MINH RICE OFFICE");
  assert.equal(
    contactContent.address,
    "123 Dinh Cong Ha Street, Dinh Cong Ward, Hoang Mai District, Hanoi, Vietnam",
  );
  assert.deepEqual(
    contactContent.fields.map(({ label, type }) => [label, type]),
    [
      ["Full name", "text"],
      ["Email", "email"],
      ["Phone number", "tel"],
      ["Message", "textarea"],
    ],
  );
  assert.equal(links[contactContent.hotline.linkId].href, null);
  assert.equal(links[contactContent.email.linkId].href, null);
  assert.equal(contactContent.hotline.value, "0906325885");
  assert.equal(
    links[contactContent.storeLinkId].href,
    null,
    "Source store destination is 404, not a working link",
  );
  assert.equal(contactContent.sendLabel, "Send message");
  assert.equal(contactContent.demoResult, "Demo only. Nothing was sent.");
});
