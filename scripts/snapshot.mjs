import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { files, repoName } from "./lib.mjs";

// Exclude status/log/report fields to avoid self-referential evidence hashes.
// Requirements and acceptance criteria in features.json remain fingerprinted.
export function snapshot() {
  const entries = files()
    .filter((path) => {
      const name = repoName(path);
      return (
        !name.startsWith("docs/evidence/") &&
        !name.startsWith("docs/plans/sessions/") &&
        name !== "docs/plans/PROGRESS.md" &&
        name !== "next-env.d.ts" &&
        !(name.startsWith(".env") && name !== ".env.example")
      );
    })
    .map((path) => {
      const name = repoName(path);
      let body = readFileSync(path);
      if (name === "docs/plans/features.json") {
        const data = JSON.parse(body);
        data.features = data.features.map(
          ({ status, evidence, blocker, ...requirement }) => requirement,
        );
        body = Buffer.from(JSON.stringify(data));
      }
      return { path: name, sha256: createHash("sha256").update(body).digest("hex") };
    })
    .sort((a, b) => a.path.localeCompare(b.path, "en"));
  return {
    algorithm: "sha256",
    digest: createHash("sha256").update(JSON.stringify(entries)).digest("hex"),
    entries,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(snapshot(), null, 2));
}
