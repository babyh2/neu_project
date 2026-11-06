import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { root, readJson } from "./lib.mjs";

export function npmCli() {
  return (
    process.env.npm_execpath ||
    resolve(dirname(process.execPath), "node_modules/npm/bin/npm-cli.js")
  );
}

export function doctor() {
  const expected = readJson("package.json");
  const errors = [];
  if (process.versions.node !== expected.engines.node) {
    errors.push(
      `Node ${expected.engines.node} required; found ${process.versions.node}. Select pinned runtime.`,
    );
  }
  if (readFileSync(resolve(root, ".node-version"), "utf8").trim() !== expected.engines.node) {
    errors.push(".node-version and package.json disagree");
  }
  if (!existsSync(npmCli()))
    errors.push("npm CLI not found. Install the pinned Node distribution including npm.");
  else {
    const result = spawnSync(process.execPath, [npmCli(), "--version"], {
      encoding: "utf8",
      cwd: root,
    });
    if (result.status !== 0 || result.stdout.trim() !== expected.engines.npm) {
      errors.push(
        `npm ${expected.engines.npm} required; found ${result.stdout.trim() || result.error?.message}`,
      );
    }
  }
  if (!existsSync(resolve(root, "package-lock.json")))
    errors.push("Missing package-lock.json; restore it from source.");
  if (errors.length) {
    console.error(errors.join("\n"));
    return 1;
  }
  console.log(
    `Doctor OK: Node ${process.versions.node}; npm ${expected.engines.npm}; ${process.platform}`,
  );
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  process.exitCode = doctor();
