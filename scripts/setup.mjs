import { spawnSync } from "node:child_process";
import { doctor, npmCli } from "./doctor.mjs";
import { root } from "./lib.mjs";

if (doctor()) process.exitCode = 1;
else {
  const result = spawnSync(process.execPath, [npmCli(), "ci"], { cwd: root, stdio: "inherit" });
  process.exitCode = result.status ?? 1;
}
