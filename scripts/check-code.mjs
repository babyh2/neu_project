import { spawnSync } from "node:child_process";
import { root, files } from "./lib.mjs";
let failed = false;
for (const path of files().filter((path) => /\.(mjs|js)$/.test(path))) {
  const result = spawnSync(process.execPath, ["--check", path], { cwd: root, encoding: "utf8" });
  if (result.status !== 0) {
    console.error(result.stderr);
    failed = true;
  }
}
process.exitCode = failed ? 1 : 0;
if (!failed)
  console.log("Harness JS syntax OK; application TS/TSX checked by TypeScript and ESLint.");
