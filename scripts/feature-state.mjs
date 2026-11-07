import { existsSync } from "node:fs";
import { localPath } from "./lib.mjs";

export const statuses = ["not_started", "active", "blocked", "needs_verification", "passing"];
const fields = [
  "id",
  "kind",
  "behavior",
  "acceptance_criteria",
  "depends_on",
  "status",
  "verification",
  "evidence",
  "blocker",
];
const text = (value) => typeof value === "string" && value.trim().length > 0;
const stringList = (value, nonempty = false) =>
  Array.isArray(value) && (!nonempty || value.length > 0) && value.every(text);

// This is the executable schema and semantic validator; no orchestration runtime.
export function validateFeatures(data, { checkFiles = true } = {}) {
  const errors = [];
  const fail = (message) => errors.push(message);
  if (!data || data.schema_version !== 1 || !Array.isArray(data.features)) {
    return ["Expected {schema_version: 1, features: [...]}"];
  }
  if (!data.features.length) fail("features must not be empty");
  const byId = new Map();
  let active = 0;
  for (const f of data.features) {
    if (!f || typeof f !== "object" || Array.isArray(f)) {
      fail("Each feature must be an object");
      continue;
    }
    if (Object.keys(f).some((key) => !fields.includes(key))) fail(`${f.id}: unknown field`);
    for (const key of fields) if (!(key in f)) fail(`${f.id}: missing ${key}`);
    if (
      !text(f.id) ||
      !/^(HARNESS|HOME|PRODUCT|ORIGINS|PARTNER|INSIGHT|CONTACT|SITE)-\d{2}$/.test(f.id)
    )
      fail("Invalid feature id");
    if (byId.has(f.id)) fail(`${f.id}: duplicate id`);
    byId.set(f.id, f);
    if (!["foundation", "product"].includes(f.kind)) fail(`${f.id}: invalid kind`);
    if (!text(f.behavior)) fail(`${f.id}: behavior required`);
    if (!stringList(f.acceptance_criteria, true)) fail(`${f.id}: criteria required`);
    if (!stringList(f.depends_on)) fail(`${f.id}: depends_on must be string[]`);
    if (!stringList(f.verification, true)) fail(`${f.id}: verification required`);
    if (!statuses.includes(f.status)) fail(`${f.id}: invalid status`);
    if (f.status === "active") active++;
    if (f.blocker !== null && !text(f.blocker)) fail(`${f.id}: blocker must be null or text`);
    if (f.status === "blocked" && !text(f.blocker)) fail(`${f.id}: blocked needs reason`);
    if (f.status !== "blocked" && f.blocker !== null) fail(`${f.id}: clear resolved blocker`);
    if (!Array.isArray(f.evidence)) {
      fail(`${f.id}: evidence must be array`);
      continue;
    }
    if (f.status === "passing" && !f.evidence.length) fail(`${f.id}: passing needs evidence`);
    for (const e of f.evidence) {
      if (!e || !text(e.path) || !text(e.checked_at) || !text(e.snapshot) || !text(e.result)) {
        fail(`${f.id}: evidence requires path, checked_at, snapshot, result`);
        continue;
      }
      if (Number.isNaN(Date.parse(e.checked_at))) fail(`${f.id}: invalid evidence date`);
      if (!/^[a-f0-9]{64}$/.test(e.snapshot)) fail(`${f.id}: expected SHA-256 snapshot`);
      try {
        const path = localPath(e.path);
        if (checkFiles && !existsSync(path)) fail(`${f.id}: evidence file missing ${e.path}`);
      } catch (error) {
        fail(`${f.id}: ${error.message}`);
      }
    }
  }
  if (active > 1) fail("At most one feature may be active");
  for (const f of byId.values()) {
    if (!Array.isArray(f.depends_on)) continue;
    if (new Set(f.depends_on).size !== f.depends_on.length) fail(`${f.id}: duplicate dependency`);
    for (const id of f.depends_on) {
      if (!byId.has(id)) fail(`${f.id}: missing dependency ${id}`);
      if (["active", "passing"].includes(f.status) && byId.get(id)?.status !== "passing") {
        fail(`${f.id}: dependency ${id} is not passing`);
      }
    }
  }
  const visiting = new Set();
  const visited = new Set();
  function visit(id) {
    if (visiting.has(id)) {
      fail(`${id}: dependency cycle`);
      return;
    }
    if (visited.has(id)) return;
    visiting.add(id);
    const dependencies = byId.get(id)?.depends_on;
    if (Array.isArray(dependencies)) {
      for (const next of dependencies) if (byId.has(next)) visit(next);
    }
    visiting.delete(id);
    visited.add(id);
  }
  for (const id of byId.keys()) visit(id);
  return errors;
}
