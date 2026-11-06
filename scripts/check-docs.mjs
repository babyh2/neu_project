import { existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { root, files, repoName, readJson } from "./lib.mjs";
import { validateFeatures } from "./feature-state.mjs";

const errors = validateFeatures(readJson("docs/plans/features.json"));
for (const path of files()) {
  if (!path.endsWith(".md")) continue;
  const name = repoName(path);
  const body = readFileSync(path, "utf8");
  const count = body.trimEnd().split(/\r?\n/).length;
  if (name.endsWith("AGENTS.md") && count > (name === "AGENTS.md" ? 100 : 60)) {
    errors.push(`${name}: AGENTS line limit exceeded (${count})`);
  }
  if (name === "docs/plans/PROGRESS.md" && count > 100) errors.push("PROGRESS exceeds 100 lines");
  for (const match of body.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].split("#")[0];
    if (!target || /^[a-z]+:/i.test(target)) continue;
    if (!existsSync(resolve(dirname(path), decodeURIComponent(target)))) {
      errors.push(`${name}: broken relative link ${target}`);
    }
  }
}
for (const path of ["AGENTS.md", "README.md", "docs/index.md", "docs/plans/PROGRESS.md"]) {
  if (!existsSync(resolve(root, path))) errors.push(`Required entry point missing: ${path}`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    "Docs OK: file links, instruction limits, feature schema, dependencies and evidence paths",
  );
