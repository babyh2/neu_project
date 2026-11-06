import test from "node:test";
import assert from "node:assert/strict";
import { validateFeatures } from "../scripts/feature-state.mjs";

const makeFeature = (id = "HOME-01") => ({
  id,
  kind: "product",
  behavior: "Observable behavior",
  acceptance_criteria: ["Observed criterion"],
  depends_on: [],
  status: "not_started",
  verification: ["Run meaningful check"],
  evidence: [],
  blocker: null,
});
const validate = (...features) =>
  validateFeatures({ schema_version: 1, features }, { checkFiles: false });

test("feature schema accepts a pending feature and rejects invalid/missing fields", () => {
  assert.deepEqual(validate(makeFeature()), []);
  const invalid = makeFeature();
  delete invalid.verification;
  assert.ok(validate(invalid).some((error) => error.includes("verification")));
  assert.ok(validate({ ...makeFeature(), kind: "widget" }).length);
  assert.ok(validate({ ...makeFeature(), status: "done" }).length);
  assert.ok(validate({ ...makeFeature(), acceptance_criteria: [] }).length);
  assert.ok(validate({ ...makeFeature(), depends_on: {} }).length);
  assert.ok(validate({ ...makeFeature(), evidence: null }).length);
});

test("feature schema rejects duplicate IDs, missing references, cycles and competing active work", () => {
  assert.ok(validate(makeFeature(), makeFeature()).some((error) => error.includes("duplicate id")));
  assert.ok(
    validate({ ...makeFeature(), depends_on: ["HOME-99"] }).some((error) =>
      error.includes("missing dependency"),
    ),
  );
  const first = { ...makeFeature(), depends_on: ["HOME-02"] };
  const second = { ...makeFeature("HOME-02"), depends_on: ["HOME-01"] };
  assert.ok(validate(first, second).some((error) => error.includes("cycle")));
  assert.ok(
    validate(
      { ...makeFeature(), status: "active" },
      { ...makeFeature("HOME-02"), status: "active" },
    ).some((error) => error.includes("one feature")),
  );
});

test("passing requires evidence, active requires passed dependencies, blocked requires reason", () => {
  assert.ok(
    validate({ ...makeFeature(), status: "passing" }).some((error) => error.includes("evidence")),
  );
  assert.ok(
    validate(makeFeature(), {
      ...makeFeature("HOME-02"),
      status: "active",
      depends_on: ["HOME-01"],
    }).some((error) => error.includes("not passing")),
  );
  assert.ok(
    validate({ ...makeFeature(), status: "blocked" }).some((error) => error.includes("reason")),
  );
  assert.deepEqual(
    validate({ ...makeFeature(), status: "blocked", blocker: "Missing external input" }),
    [],
  );
});

test("Product IDs extend the schema without adding a done status or relaxing dependencies", () => {
  assert.deepEqual(validate(makeFeature("PRODUCT-01")), []);
  assert.ok(
    validate(makeFeature("CATALOG-01")).some((error) => error.includes("Invalid feature id")),
  );
  assert.ok(
    validate({ ...makeFeature("PRODUCT-01"), status: "done" }).some((error) =>
      error.includes("invalid status"),
    ),
  );
  assert.ok(
    validate({ ...makeFeature("PRODUCT-01"), depends_on: ["PRODUCT-99"] }).some((error) =>
      error.includes("missing dependency"),
    ),
  );
  assert.ok(
    validate(makeFeature("HOME-06"), {
      ...makeFeature("PRODUCT-01"),
      status: "active",
      depends_on: ["HOME-06"],
    }).some((error) => error.includes("not passing")),
  );
});
