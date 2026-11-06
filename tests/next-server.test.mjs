import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { resolve } from "node:path";
import { existsSync } from "node:fs";
import { root } from "../scripts/lib.mjs";

test(
  "production Next server renders Home and Product, rejecting unavailable pages/private files",
  { timeout: 80000 },
  async () => {
    assert.ok(existsSync(resolve(root, ".next/BUILD_ID")), "Run npm run build before smoke");
    const probe = createServer();
    probe.listen(0, "127.0.0.1");
    await once(probe, "listening");
    const port = probe.address().port;
    await new Promise((done) => probe.close(done));
    const child = spawn(
      process.execPath,
      [
        resolve(root, "node_modules/next/dist/bin/next"),
        "start",
        "--hostname",
        "127.0.0.1",
        "--port",
        String(port),
      ],
      {
        cwd: root,
        env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
        stdio: ["ignore", "pipe", "pipe"],
      },
    );
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    let timer;
    try {
      await new Promise((done, reject) => {
        timer = setTimeout(
          () => reject(new Error(`Next startup timeout: ${stdout}\n${stderr}`)),
          30000,
        );
        child.stdout.on("data", () => {
          if (/Ready in/i.test(stdout)) done();
        });
        child.once("error", reject);
        child.once("exit", (code) => reject(new Error(`Next exited ${code}: ${stderr}`)));
      });
      clearTimeout(timer);
      const base = `http://127.0.0.1:${port}`;
      const home = await fetch(base);
      assert.equal(home.status, 200);
      assert.match(home.headers.get("content-type"), /text\/html/);
      const html = await home.text();
      assert.match(html, /<main/);
      assert.match(html, /The story of Vietnamese rice,/);
      assert.match(html, /rooted in the land/);
      assert.match(html, /YEARS OF RICE INDUSTRY EXPERIENCE/);
      assert.match(html, /A sense of place/);
      assert.match(html, /Hành trình minh bạch từ cánh đồng đến bữa cơm Việt/);
      assert.match(html, /aria-label="Main navigation"/);
      assert.doesNotMatch(html, /To get started, edit|Deploy Now/);
      const resource = html.match(/(?:src|href)="(\/_next\/[^\"]+)"/);
      assert.ok(resource, "Next must emit browser assets");
      assert.equal((await fetch(new URL(resource[1].replaceAll("&amp;", "&"), base))).status, 200);
      const head = await fetch(base, { method: "HEAD" });
      assert.equal(head.status, 200);
      assert.equal(await head.text(), "");
      const product = await fetch(`${base}/products`);
      assert.equal(product.status, 200);
      const productHtml = await product.text();
      assert.match(productHtml, /<title>Product \| Bao Minh<\/title>/);
      assert.match(productHtml, /- THE RICE COLLECTION/);
      assert.match(productHtml, /Discover the character of Vietnamese rice\./);
      assert.match(
        productHtml,
        /From the distinctive regional varieties to carefully selected specialty rice/,
      );
      assert.match(productHtml, /aria-current="page"/);
      assert.match(productHtml, /Rice Variety:/);
      assert.match(productHtml, /Distintictive Flavor:/);
      assert.match(productHtml, /Queen Rice Collection/);
      assert.match(productHtml, /OCOP Specialties/);
      assert.doesNotMatch(productHtml, /<footer/);
      for (const path of [
        "/products/missing/",
        "/partners/",
        "/docs/product.md",
        "/package.json",
        "/.env",
        "/scripts/server.mjs",
        "/assets/missing.png",
      ]) {
        assert.equal((await fetch(`${base}${path}`)).status, 404, path);
      }
    } finally {
      clearTimeout(timer);
      if (child.exitCode === null) {
        child.kill();
        await once(child, "exit");
      }
    }
  },
);
