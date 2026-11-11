import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { root } from "./lib.mjs";
import { snapshot } from "./snapshot.mjs";
import { npmCli } from "./doctor.mjs";

const mode = process.argv[2];
if (!["fast", "full"].includes(mode)) throw new Error("Expected fast or full");
const started = new Date();
const sessionId = `${started.toISOString().replace(/[:.]/g, "-")}-${mode}`;
const logDir = resolve(root, "artifacts", sessionId);
mkdirSync(logDir, { recursive: true });
const commands = [
  ["doctor", ["scripts/doctor.mjs"]],
  ["dependency-tree", [npmCli(), "ls", "--all", "--omit=optional"]],
  [
    "format",
    [
      "node_modules/prettier/bin/prettier.cjs",
      "--check",
      "AGENTS.md",
      "README.md",
      "docs",
      "scripts",
      "src/app",
      "src/components",
      "src/content",
      "tests",
      "public/assets",
      ".github",
      "package.json",
      "tsconfig.json",
      "next.config.ts",
      "eslint.config.mjs",
      ".prettierrc.json",
    ],
  ],
  ["docs", ["scripts/check-docs.mjs"]],
  ["harness-syntax", ["scripts/check-code.mjs"]],
  [
    "lint",
    [
      "node_modules/eslint/bin/eslint.js",
      "src",
      "scripts",
      "tests",
      "next.config.ts",
      "eslint.config.mjs",
    ],
  ],
  ["route-types", ["node_modules/next/dist/bin/next", "typegen"]],
  ["typecheck", ["node_modules/typescript/bin/tsc", "--noEmit"]],
  [
    "contract-tests",
    [
      "--test",
      "tests/contracts.test.mjs",
      "tests/harness.test.mjs",
      "tests/product-contracts.test.mjs",
      "tests/rice-origins-contracts.test.mjs",
      "tests/partner-contracts.test.mjs",
      "tests/insight-contracts.test.mjs",
      "tests/contact-contracts.test.mjs",
      "tests/localization.test.mjs",
    ],
  ],
];
if (mode === "full") {
  commands.push(["next-build", ["node_modules/next/dist/bin/next", "build"]]);
  commands.push(["http-smoke", ["--test", "tests/next-server.test.mjs"]]);
}
const steps = [];
for (const [name, args] of commands) {
  const time = Date.now();
  const result = spawnSync(process.execPath, args, {
    cwd: root,
    encoding: "utf8",
    timeout: name === "next-build" ? 180000 : name === "http-smoke" ? 90000 : 60000,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });
  const output = `${result.stdout || ""}${result.stderr || ""}${result.error?.message || ""}`;
  writeFileSync(resolve(logDir, `${name}.log`), output);
  const step = {
    name,
    command: ["node", ...args].join(" "),
    exit_code: result.status ?? 1,
    duration_ms: Date.now() - time,
    log: `artifacts/${sessionId}/${name}.log`,
  };
  steps.push(step);
  console.log(`${name}: ${step.exit_code === 0 ? "PASS" : "FAIL"} (${step.duration_ms}ms)`);
  if (step.exit_code !== 0) console.error(output);
}
const report = {
  session_id: sessionId,
  mode,
  checked_at: new Date().toISOString(),
  duration_ms: Date.now() - started.getTime(),
  runtime: { node: process.versions.node, platform: process.platform },
  result: steps.every((step) => step.exit_code === 0) ? "passed" : "failed",
  steps,
  snapshot: snapshot(),
  limitation: "Infrastructure checks only. Product visual/accessibility acceptance remains manual.",
};
mkdirSync(resolve(root, "docs/evidence"), { recursive: true });
const reportPath = `docs/evidence/${mode}-check.json`;
writeFileSync(resolve(root, reportPath), `${JSON.stringify(report, null, 2)}\n`);
console.log(`Report: ${reportPath}; snapshot: ${report.snapshot.digest}`);
process.exitCode = report.result === "passed" ? 0 : 1;
