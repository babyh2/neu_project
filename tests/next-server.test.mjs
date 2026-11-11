import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { resolve } from "node:path";
import { existsSync } from "node:fs";
import { root } from "../scripts/lib.mjs";
import { riceOriginsContent } from "../src/content/rice-origins.ts";
import { partnerContent } from "../src/content/partner.ts";

test(
  "production Next server renders Home, Product, Rice Origins and Partner, rejecting unavailable pages/private files",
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
      assert.match(html, /A transparent journey from the fields to the Vietnamese table/);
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
      const footerOf = (page) => {
        assert.equal((page.match(/<footer\b/g) ?? []).length, 1, "Exactly one footer");
        assert.equal((page.match(/<main\b/g) ?? []).length, 1, "Exactly one main");
        const main = page.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
        assert.ok(main, "Main closes before footer");
        assert.doesNotMatch(main, /<footer\b/, "Footer is outside main");
        assert.match(page, /<\/main>\s*<footer\b/, "Footer immediately follows main");
        return page.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0];
      };
      assert.equal(footerOf(productHtml), footerOf(html), "Home/Product footer markup parity");
      const origins = await fetch(`${base}/rice-origins`);
      assert.equal(origins.status, 200);
      const originsHtml = await origins.text();
      assert.match(originsHtml, /<title>Rice Origins \| Bao Minh<\/title>/);
      assert.equal((originsHtml.match(/<h1\b/g) ?? []).length, 1);
      assert.match(originsHtml, /Every grain has<!-- --> <span[^>]*>a place of origin\.<\/span>/);
      assert.match(originsHtml, /- LAND - PEOPLE - TRADITION/);
      assert.equal((originsHtml.match(/<header\b/g) ?? []).length, 1);
      assert.equal(footerOf(originsHtml), footerOf(html), "Origins shared footer parity");
      assert.match(originsHtml, /aria-current="page"[^>]*>RICE ORIGINS/);
      assert.equal(
        (originsHtml.match(/<section\b/g) ?? []).length,
        3,
        "Hero, growing regions and place factors",
      );
      const regions = originsHtml.match(
        /<section class="rice-origins-regions"[\s\S]*?<\/section>/,
      )?.[0];
      assert.ok(regions, "Growing regions rendered in HTTP HTML");
      for (const text of [
        riceOriginsContent.mapSection.eyebrow,
        riceOriginsContent.mapSection.heading,
        riceOriginsContent.mapSection.description,
      ])
        assert.ok(regions.includes(text), text);
      const cards = [...regions.matchAll(/<article\b[\s\S]*?<\/article>/g)].map((m) => m[0]);
      assert.equal(cards.length, 3);
      assert.equal((regions.match(/Featured rice:/g) ?? []).length, 3);
      const place = originsHtml.match(
        /<section class="rice-origins-place"[\s\S]*?<\/section>/,
      )?.[0];
      assert.ok(place, "Place factors rendered after regions and before the shared footer");
      assert.ok(originsHtml.indexOf(place) > originsHtml.indexOf(regions));
      assert.ok(originsHtml.indexOf(place) < originsHtml.indexOf("</main>"));
      const expectedPlace = riceOriginsContent.placeSection;
      assert.ok(place.includes(`<h2 id="origins-place-title">${expectedPlace.heading}</h2>`));
      for (const text of [expectedPlace.eyebrow, expectedPlace.description])
        assert.ok(place.includes(text), text);
      const factors = [...place.matchAll(/<article\b[\s\S]*?<\/article>/g)].map((m) => m[0]);
      assert.equal(factors.length, 3);
      for (const [index, factor] of expectedPlace.factors.entries()) {
        assert.ok(
          factors[index].includes(`<h3 id="factor-${factor.id}-title">${factor.title}</h3>`),
        );
        assert.ok(factors[index].includes(`<p>${factor.description}</p>`));
      }
      assert.doesNotMatch(place, /<a\b|<button\b|<img\b|<svg\b|tabindex=|role="(?:button|tab)"/);
      for (const [index, region] of riceOriginsContent.mapSection.regions.entries()) {
        for (const key of ["category", "title", "featuredRice", "description"])
          assert.ok(cards[index].includes(region[key]), `${region.id}/${key}`);
        assert.ok(cards[index].includes(`id="region-${region.id}-title"`));
      }
      assert.doesNotMatch(regions, /<a\b|<button\b|tabindex=|role="(?:button|tab|tablist)"/);
      assert.match(
        regions,
        /<img[^>]*alt="Illustrative map showing the Hai Phong, Northwest and Dong Phu growing areas/,
      );
      const partner = await fetch(`${base}/partners`);
      assert.equal(partner.status, 200);
      const partnerHtml = await partner.text();
      assert.match(partnerHtml, /<title>Partners \| Bao Minh<\/title>/);
      assert.equal((partnerHtml.match(/<h1\b/g) ?? []).length, 1);
      assert.match(
        partnerHtml,
        /<h1\b[^>]*aria-label="Your partner for Vietnamese specialty rice"/,
      );
      assert.equal((partnerHtml.match(/<header\b/g) ?? []).length, 1);
      assert.equal((partnerHtml.match(/<section\b/g) ?? []).length, 6);
      assert.equal(footerOf(partnerHtml), footerOf(html), "Partner shared footer parity");
      assert.match(partnerHtml, /aria-current="page"[^>]*>PARTNERS/);
      for (const line of partnerContent.hero.headingLines) assert.ok(partnerHtml.includes(line));
      assert.ok(partnerHtml.includes(partnerContent.hero.description));
      assert.match(partnerHtml, /href="\/partners#partner-inquiry">REQUEST A QUOTE<\/a>/);
      assert.match(partnerHtml, /id="partner-inquiry"/);
      assert.ok(partnerHtml.includes(partnerContent.capabilitiesSection.heading));
      assert.ok(partnerHtml.includes(partnerContent.capabilitiesSection.intro));
      const capabilitySection = partnerHtml.match(
        /<section class="partner-capabilities"[\s\S]*?<\/section>/,
      )?.[0];
      assert.ok(capabilitySection);
      const capabilityCards = [...capabilitySection.matchAll(/<article\b[\s\S]*?<\/article>/g)].map(
        (m) => m[0],
      );
      assert.equal(capabilityCards.length, 3);
      for (const [index, capability] of partnerContent.capabilities.entries()) {
        assert.ok(capabilityCards[index].includes(capability.title));
        assert.ok(capabilityCards[index].includes(capability.description));
        assert.ok(capabilityCards[index].includes(`id="capability-${capability.id}-title"`));
      }
      assert.equal((partnerHtml.match(/<form\b/g) ?? []).length, 1);
      assert.equal((partnerHtml.match(/<input\b/g) ?? []).length, 6);
      assert.equal(
        (partnerHtml.match(/<select\b/g) ?? []).length,
        3,
        "Two inquiry selects plus shared language selector",
      );
      assert.equal((partnerHtml.match(/<textarea\b/g) ?? []).length, 1);
      const inquiryForm = partnerHtml.match(/<form\b[\s\S]*?<\/form>/)?.[0];
      assert.ok(inquiryForm);
      assert.equal((inquiryForm.match(/required=""/g) ?? []).length, 6);
      assert.doesNotMatch(inquiryForm, /action=|formAction=|method=/);
      assert.match(inquiryForm, /SUBMIT INQUIRY/);
      assert.ok(partnerHtml.includes(partnerContent.inquiry.disclaimer));
      for (const field of partnerContent.inquiry.fields) {
        assert.ok(inquiryForm.includes('for="partner-' + field.id + '"'));
        assert.ok(inquiryForm.includes('name="' + field.id + '"'));
      }
      const escapeHtml = (text) => text.replaceAll("&", "&amp;");
      for (const [className, section, records, prefix] of [
        ["partner-models", partnerContent.modelsSection, partnerContent.models, "model"],
        ["partner-buyers", partnerContent.buyerSection, partnerContent.buyerInfo, "buyer"],
      ]) {
        const rendered = partnerHtml.match(
          new RegExp(`<section class="${className}[^\"]*"[\\s\\S]*?<\\/section>`),
        )?.[0];
        assert.ok(rendered, className);
        for (const text of [section.eyebrow, section.heading, section.intro])
          assert.ok(rendered.includes(escapeHtml(text)), text);
        const cards = [...rendered.matchAll(/<article\b[\s\S]*?<\/article>/g)].map((m) => m[0]);
        assert.equal(cards.length, records.length);
        for (const [index, card] of records.entries()) {
          assert.ok(cards[index].includes(`id="${prefix}-${card.id}-title"`));
          assert.ok(cards[index].includes(escapeHtml(card.title)));
          assert.ok(cards[index].includes(escapeHtml(card.description)));
          assert.ok(
            cards[index].includes(
              `aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>`,
            ),
          );
        }
        assert.doesNotMatch(rendered, /<a\b|<button\b|<input\b|tabindex=|role="(?:button|tab)"/);
      }
      const supply = partnerHtml.match(/<section class="partner-supply"[\s\S]*?<\/section>/)?.[0];
      assert.ok(supply);
      for (const text of [
        partnerContent.supply.eyebrow,
        partnerContent.supply.heading,
        partnerContent.supply.intro,
        partnerContent.supply.disclaimer,
      ])
        assert.ok(supply.includes(escapeHtml(text)), text);
      assert.match(
        supply,
        /<ol class="partner-supply-steps" aria-describedby="partner-supply-disclaimer" role="list">/,
      );
      const steps = [...supply.matchAll(/<li>[\s\S]*?<\/li>/g)].map((m) => m[0]);
      assert.equal(steps.length, 4);
      for (const [index, step] of partnerContent.supply.steps.entries()) {
        assert.ok(steps[index].includes(escapeHtml(step)));
        assert.ok(
          steps[index]
            .replaceAll("<!-- -->", "")
            .includes(`${String(index + 1).padStart(2, "0")} - `),
        );
      }
      assert.equal(
        (supply.match(/class="partner-supply-arrow" aria-hidden="true"/g) ?? []).length,
        3,
      );
      assert.ok(
        partnerHtml.indexOf('class="partner-models') <
          partnerHtml.indexOf('class="partner-supply"'),
      );
      assert.ok(
        partnerHtml.indexOf('class="partner-supply"') <
          partnerHtml.indexOf('class="partner-buyers'),
      );
      const insight = await fetch(`${base}/insights`);
      assert.equal(insight.status, 200);
      const insightHtml = await insight.text();
      assert.match(insightHtml, /<title>Insight \| Bao Minh<\/title>/);
      assert.match(insightHtml, /Stories from the fields and beyond\./);
      assert.match(insightHtml, /Thirty years with Vietnamese rice\./);
      assert.match(insightHtml, /aria-current="page"[^>]*>INSIGHT/);
      assert.equal(footerOf(insightHtml), footerOf(html));
      const contact = await fetch(`${base}/contact`);
      assert.equal(contact.status, 200);
      const contactHtml = await contact.text();
      assert.match(contactHtml, /<title>Contact \| Bao Minh<\/title>/);
      assert.equal((contactHtml.match(/<h1\b/g) ?? []).length, 1);
      assert.match(contactHtml, /BAO MINH RICE OFFICE/);
      assert.match(contactHtml, /aria-current="page"[^>]*>CONTACT/);
      assert.equal(footerOf(contactHtml), footerOf(html));
      assert.equal((contactHtml.match(/<form\b/g) ?? []).length, 1);
      const contactForm = contactHtml.match(/<form\b[\s\S]*?<\/form>/)?.[0];
      assert.ok(contactForm);
      assert.doesNotMatch(contactForm, /action=|formAction=|method=/);
      assert.match(contactForm, /type="submit" disabled=""/);
      assert.match(contactForm, /Nothing is sent or saved/);
      assert.match(contactHtml, /class="contact-map-container"/);
      assert.match(contactHtml, /class="contact-button contact-store" aria-disabled="true"/);
      for (const label of ["Full name", "Email", "Phone number", "Message"])
        assert.ok(contactHtml.includes(label));
      for (const path of [
        "/insights/missing/",
        "/rice-origins/missing/",
        "/rice-origins/hai-phong/",
        "/products/missing/",
        "/partners/missing/",
        "/partner/",
        "/contact/missing/",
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
