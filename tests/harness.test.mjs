import test from "node:test";
import assert from "node:assert/strict";
import { validateFeatures } from "../scripts/feature-state.mjs";
import { readJson } from "../scripts/lib.mjs";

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

test("completed design preparation cannot bypass the preceding page implementation", () => {
  const byId = new Map(readJson("docs/plans/features.json").features.map((f) => [f.id, f]));
  for (const [gate, implementation, previousPage] of [
    ["PARTNER-00", "PARTNER-01", "ORIGINS-04"],
    ["INSIGHT-00", "INSIGHT-01", "PARTNER-04"],
    ["CONTACT-00", "CONTACT-01", "INSIGHT-03"],
  ]) {
    assert.deepEqual(byId.get(gate).depends_on, ["HARNESS-05"]);
    assert.ok(byId.get(implementation).depends_on.includes(gate));
    assert.ok(byId.get(implementation).depends_on.includes(previousPage));
    const evidence = [
      {
        path: "docs/evidence/example.md",
        checked_at: "2026-11-07T00:00:00Z",
        snapshot: "a".repeat(64),
        result: "Design approved",
      },
    ];
    assert.ok(
      validate({ ...makeFeature(gate), status: "passing", evidence }, makeFeature(previousPage), {
        ...makeFeature(implementation),
        status: "active",
        depends_on: [gate, previousPage],
      }).some((error) => error.includes("not passing")),
    );
  }
});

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

test("Origins planning preserves dependency, single-active and evidence gates", () => {
  assert.deepEqual(validate(makeFeature("ORIGINS-01")), []);
  assert.ok(validate(makeFeature("ORIGIN-01")).some((e) => e.includes("Invalid feature id")));
  assert.ok(validate({ ...makeFeature("ORIGINS-01"), status: "done" }).length);
  assert.ok(
    validate({ ...makeFeature("ORIGINS-01"), status: "passing" }).some((e) =>
      e.includes("evidence"),
    ),
  );
  assert.ok(
    validate({ ...makeFeature("ORIGINS-01"), depends_on: ["PRODUCT-99"] }).some((e) =>
      e.includes("missing dependency"),
    ),
  );
  assert.ok(
    validate(makeFeature("PRODUCT-05"), {
      ...makeFeature("ORIGINS-01"),
      status: "active",
      depends_on: ["PRODUCT-05"],
    }).some((e) => e.includes("not passing")),
  );
  assert.ok(
    validate(
      { ...makeFeature("ORIGINS-01"), status: "active" },
      { ...makeFeature("ORIGINS-02"), status: "active" },
    ).some((e) => e.includes("one feature")),
  );
  assert.ok(
    validate(
      { ...makeFeature("ORIGINS-01"), depends_on: ["ORIGINS-02"] },
      { ...makeFeature("ORIGINS-02"), depends_on: ["ORIGINS-01"] },
    ).some((e) => e.includes("cycle")),
  );
});

test("remaining-page namespaces keep evidence, dependency and single-active gates", () => {
  for (const id of [
    "PARTNER-00",
    "PARTNER-04",
    "INSIGHT-00",
    "INSIGHT-03",
    "CONTACT-00",
    "CONTACT-03",
    "SITE-01",
  ]) {
    assert.deepEqual(validate(makeFeature(id)), []);
    assert.ok(
      validate({ ...makeFeature(id), status: "done" }).some((e) => e.includes("invalid status")),
    );
    assert.ok(
      validate({ ...makeFeature(id), status: "passing" }).some((e) => e.includes("evidence")),
    );
  }
  assert.ok(validate(makeFeature("PARTNERS-01")).some((e) => e.includes("Invalid feature id")));
  assert.ok(
    validate({ ...makeFeature("INSIGHT-01"), depends_on: ["PARTNER-99"] }).some((e) =>
      e.includes("missing dependency"),
    ),
  );
  assert.ok(
    validate(makeFeature("PARTNER-04"), {
      ...makeFeature("INSIGHT-01"),
      depends_on: ["PARTNER-04"],
      status: "active",
    }).some((e) => e.includes("not passing")),
  );
  assert.ok(
    validate(
      { ...makeFeature("CONTACT-01"), status: "active" },
      { ...makeFeature("SITE-01"), status: "active" },
    ).some((e) => e.includes("one feature")),
  );
  assert.ok(
    validate(
      { ...makeFeature("PARTNER-01"), depends_on: ["CONTACT-01"] },
      { ...makeFeature("CONTACT-01"), depends_on: ["PARTNER-01"] },
    ).some((e) => e.includes("cycle")),
  );
  const evidence = [
    {
      path: "docs/evidence/example.md",
      checked_at: "2026-11-07T00:00:00Z",
      snapshot: "a".repeat(64),
      result: "Verified fixture",
    },
  ];
  assert.deepEqual(
    validate(
      { ...makeFeature("PARTNER-00"), status: "passing", evidence },
      { ...makeFeature("PARTNER-01"), status: "active", depends_on: ["PARTNER-00"] },
    ),
    [],
  );
  assert.ok(
    validate({ ...makeFeature("CONTACT-00"), status: "blocked" }).some((e) => e.includes("reason")),
  );
});
