import { readdirSync, readFileSync } from "node:fs";
import { resolve, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../", import.meta.url));
export const readJson = (path) => JSON.parse(readFileSync(resolve(root, path), "utf8"));
export const localPath = (path) => {
  if (typeof path !== "string" || !path || path.includes("\\") || /^(\/|[a-z]:)/i.test(path)) {
    throw new Error(`Expected repository-relative POSIX path: ${path}`);
  }
  const absolute = resolve(root, path);
  const rel = relative(root, absolute);
  if (rel.startsWith(`..${sep}`) || rel === ".." || rel === "") {
    throw new Error(`Path outside repository or empty: ${path}`);
  }
  return absolute;
};

export function files(dir = root) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (
      [
        "node_modules",
        ".git",
        "artifacts",
        ".next",
        "out",
        ".agent",
        ".agents",
        ".claude",
        ".codex",
      ].includes(entry.name)
    )
      return [];
    const path = resolve(dir, entry.name);
    if (entry.name.endsWith(".tsbuildinfo")) return [];
    if (entry.isSymbolicLink()) throw new Error(`Symlinks not supported: ${path}`);
    return entry.isDirectory() ? files(path) : [path];
  });
}

export const repoName = (path) => relative(root, path).split(sep).join("/");
