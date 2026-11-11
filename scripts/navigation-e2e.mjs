import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { links } from "../src/content/links.ts";
import { snapshot } from "./snapshot.mjs";

// Run after npm run build. Uses an isolated Chrome profile and production Next server.
const evidenceName = "interactions";
const output = `artifacts/${evidenceName}`;
mkdirSync(output, { recursive: true });
const base = "http://localhost:3106";
const debug = "http://127.0.0.1:9336";
const delay = (ms) => new Promise((done) => setTimeout(done, ms));
const results = [];
const events = [];
let socket;
let chrome;
let serverLog = "";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "--port", "3106"],
  {
    windowsHide: true,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  },
);
server.stdout.on("data", (data) => (serverLog += data));
server.stderr.on("data", (data) => (serverLog += data));
let call;
let evaluate;
async function until(check, label, timeout = 12000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await check()) return;
    await delay(80);
  }
  throw Error(`Timeout: ${label}`);
}
async function go(path) {
  await call("Page.navigate", { url: base + path });
  await until(
    async () =>
      evaluate(
        `location.pathname === ${JSON.stringify(path)} && document.readyState === 'complete'`,
      ),
    path,
  );
  await evaluate("document.fonts.ready.then(() => true)");
  await delay(180);
}
async function click(selector, edge = false) {
  const point = await evaluate(`(() => {
    const e = document.querySelector(${JSON.stringify(selector)});
    if (!e) throw Error('Missing: ' + ${JSON.stringify(selector)});
    e.scrollIntoView({block:'center'});
    const r=e.getBoundingClientRect();
    return {x:r.x+${edge ? "30" : "r.width/2"},y:r.y+${edge ? "30" : "Math.min(r.height/2,100)"}};
  })()`);
  await call("Input.dispatchMouseEvent", {
    type: "mousePressed",
    ...point,
    button: "left",
    clickCount: 1,
  });
  await call("Input.dispatchMouseEvent", {
    type: "mouseReleased",
    ...point,
    button: "left",
    clickCount: 1,
  });
}
async function internal(selector, href, edge = false) {
  const expected = new URL(href, base);
  await click(selector, edge);
  await until(
    async () =>
      evaluate(
        `location.pathname.split('/').filter(Boolean).join('/') === ${JSON.stringify(expected.pathname.split("/").filter(Boolean).join("/"))} && location.hash === ${JSON.stringify(expected.hash)}`,
      ),
    href,
  );
  if (expected.hash) {
    await until(
      async () =>
        evaluate(
          `(() => { const e=document.getElementById(${JSON.stringify(expected.hash.slice(1))}); if(!e)return false;const r=e.getBoundingClientRect();return r.top >= -2 && r.top < innerHeight; })()`,
        ),
      `visible anchor ${expected.hash}`,
    );
  }
  results.push({ type: "internal-click", selector, href, edge });
}
async function external(selector, href, edge = false) {
  const source = await evaluate("location.href");
  const attributes = await evaluate(
    `(() => { const e=document.querySelector(${JSON.stringify(selector)}); const a=e.matches('a')?e:e.querySelector('a');return {target:a.target,rel:a.rel}; })()`,
  );
  assert.equal(attributes.target, "_blank");
  assert.match(attributes.rel, /noopener/);
  assert.match(attributes.rel, /noreferrer/);
  const before = await (await fetch(debug + "/json/list")).json();
  const start = events.length;
  await click(selector, edge);
  await until(
    () => events.slice(start).some((e) => e.method === "Page.windowOpen" && e.params.url === href),
    `new tab ${href}`,
  );
  let added;
  await until(async () => {
    const after = await (await fetch(debug + "/json/list")).json();
    added = after.find((t) => t.type === "page" && !before.some((b) => b.id === t.id));
    return Boolean(added);
  }, "popup target");
  await call("Target.closeTarget", { targetId: added.id });
  assert.equal(await evaluate("location.href"), source, "external link keeps current tab");
  results.push({ type: "external-click", selector, href, edge, newTab: true });
}
async function image(name) {
  const metrics = await call("Page.getLayoutMetrics");
  const result = await call("Page.captureScreenshot", {
    format: "jpeg",
    quality: 75,
    captureBeyondViewport: true,
    clip: {
      x: 0,
      y: 0,
      width: metrics.cssLayoutViewport.clientWidth,
      height: metrics.cssContentSize.height,
      scale: 1,
    },
  });
  const path = `docs/evidence/visual/${evidenceName}-${name}.jpg`;
  writeFileSync(path, Buffer.from(result.data, "base64"));
  return path;
}
try {
  await until(() => {
    if (server.exitCode !== null) throw Error(serverLog);
    return serverLog.includes("Ready in");
  }, "production server");
  chrome = spawn(
    process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-networking",
      "--remote-debugging-port=9336",
      `--user-data-dir=${resolve(output, `chrome-${Date.now()}`)}`,
      "about:blank",
    ],
    { windowsHide: true, stdio: "ignore" },
  );
  let target;
  await until(async () => {
    try {
      target = (await (await fetch(debug + "/json/list")).json()).find((t) => t.type === "page");
      return Boolean(target);
    } catch {
      return false;
    }
  }, "Chrome");
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await once(socket, "open");
  let id = 0;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const p = pending.get(message.id);
      if (p) {
        pending.delete(message.id);
        if (message.error) p.reject(Error(JSON.stringify(message.error)));
        else p.resolve(message.result);
      }
    } else events.push(message);
  });
  call = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const requestId = ++id;
      pending.set(requestId, { resolve, reject });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });
  evaluate = async (expression) => {
    const r = await call("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (r.exceptionDetails) throw Error(JSON.stringify(r.exceptionDetails));
    return r.result.value;
  };
  await call("Page.enable");
  await call("Runtime.enable");
  await call("Network.enable");
  const routes = ["/", "/products", "/rice-origins", "/partners", "/insights", "/contact"];
  for (const width of [1440, 1024, 768, 390, 320]) {
    await call("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    for (const route of routes) {
      await go(route);
      if (width <= 1100) await click(".menu-toggle");
      const observation = await evaluate(`(() => {
        const current=[...document.querySelectorAll('header a[aria-current="page"]')].filter(e=>e.getBoundingClientRect().width>0);
        const fields=document.querySelector('.contact-fields')?.getBoundingClientRect();
        const left=document.querySelector('.contact-left')?.getBoundingClientRect();
        const map=document.querySelector('.contact-map')?.getBoundingClientRect();
        return {comingSoon:/coming\\s+soon/i.test(document.body.innerText),overflow:document.documentElement.scrollWidth>innerWidth, h1:document.querySelectorAll('h1').length,
          nested:document.querySelectorAll('a a').length, current:current.map(e=>({href:e.pathname,decoration:getComputedStyle(e).textDecorationLine})),
          social:[...document.querySelectorAll('footer a.social-link')].map(e=>({href:e.href,target:e.target,rel:e.rel})),
          map:map&&{width:map.width,height:map.height,x:map.x,y:map.y},fields:fields&&{width:fields.width,height:fields.height,x:fields.x,y:fields.y},left:left&&{width:left.width,height:left.height,x:left.x,y:left.y}};
      })()`);
      assert.equal(observation.overflow, false, `${route}/${width} overflow`);
      assert.equal(observation.comingSoon, false, `${route}/${width}: no Coming soon text`);
      assert.equal(observation.h1, 1);
      assert.equal(observation.nested, 0);
      assert.equal(observation.current.length, 1);
      assert.equal(observation.current[0].href, route);
      assert.ok(observation.current[0].decoration.includes("underline"));
      assert.equal(observation.social.length, 4);
      for (const social of observation.social) {
        assert.equal(social.target, "_blank");
        assert.match(social.rel, /noopener/);
      }
      if (observation.map) {
        if (width >= 768) {
          assert.ok(
            observation.map.width > observation.left.width,
            "Reference map column wider than office/form column",
          );
          assert.ok(
            Math.abs(observation.map.height - observation.left.height) < 1,
            "Map fills the whole office/form column",
          );
          assert.equal(observation.map.y, observation.left.y);
        } else {
          assert.ok(observation.map.y > observation.fields.y + observation.fields.height);
          assert.ok(observation.map.height >= 360, "Usable mobile map height");
        }
      }
      if (width <= 1100) {
        await call("Input.dispatchKeyEvent", {
          type: "keyDown",
          key: "Escape",
          windowsVirtualKeyCode: 27,
        });
        await until(
          async () => evaluate("!document.querySelector('#mobile-menu')"),
          "Escape closes menu",
        );
      }
      if (route === "/contact" && [1440, 390, 320].includes(width)) {
        await evaluate("document.querySelector('.contact-map').scrollIntoView({block:'center'})");
        await delay(2200);
        observation.screenshot = await image(`contact-${width}`);
      }
      results.push({ type: "route-viewport", route, width, ...observation });
    }
  }
  for (const width of [1440, 390]) {
    await call("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    for (const [index, id] of ["productSt25", "productSengCu", "productCollections"].entries()) {
      await go("/");
      await internal(`.product-card:nth-child(${index + 1})`, links[id].href, true);
    }
    await go("/");
    await internal(".products-section .section-view-link", links.products.href);
    assert.ok(await evaluate("scrollY < 5"), "View all products opens top");
    await go("/");
    await internal(".business-link", links.contact.href);
    await go("/");
    await internal(".stories-section .section-view-link", links.insightTopics.href);
    await go("/partners");
    await internal(".partner-quote-link", links.requestQuote.href);
    for (let index = 1; index <= 5; index++) {
      await go("/products");
      await internal(`.product-collection-card:nth-child(${index})`, links.contact.href, true);
    }
    for (const route of routes) {
      await go(route);
      if (width === 390) await click(".menu-toggle");
      await internal(
        width === 390 ? "#mobile-menu .order-link" : ".desktop-actions .order-link",
        links.contact.href,
      );
      assert.equal(
        await evaluate("!!document.querySelector('#mobile-menu')"),
        false,
        "menu closes on navigation",
      );
    }
    await go("/");
    for (const [index, id] of ["storyHeritage", "storySt25", "storyDongPhu"].entries())
      await external(`.story-card:nth-child(${index + 1})`, links[id].href, true);
    await go("/insights");
    for (const [index, id] of [
      "insightHeritage",
      "insightSt25",
      "insightDongPhu",
      "insightIndonesia",
      "insightFoodSafety",
      "insightQueenRice",
    ].entries())
      await external(`.insight-card:nth-child(${index + 1})`, links[id].href, true);
    for (const route of routes) {
      await go(route);
      for (const [index, id] of ["facebook", "shopee", "lazada", "tiktok"].entries())
        await external(`.social-link:nth-child(${index + 1})`, links[id].href);
    }
  }
  await go("/contact");
  await evaluate("document.querySelector('.contact-map').scrollIntoView({block:'center'})");
  await until(
    () =>
      events.some(
        (e) =>
          e.method === "Network.responseReceived" &&
          e.params.type === "Document" &&
          e.params.response.url.includes("google.com/maps") &&
          e.params.response.status === 200,
      ),
    "Google Maps response",
    20000,
  );
  results.push({ type: "map-network", status: 200 });
  await go("/products");
  await evaluate("document.querySelector('.product-collection-order').focus()");
  assert.equal(
    await evaluate("document.activeElement.classList.contains('product-collection-order')"),
    true,
  );
  await call("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Enter",
    windowsVirtualKeyCode: 13,
  });
  await call("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", windowsVirtualKeyCode: 13 });
  await until(async () => evaluate("location.pathname === '/contact'"), "keyboard collection link");
  results.push({ type: "keyboard-collection", destination: "/contact" });
  await go("/contact");
  const formStart = events.length;
  await evaluate(
    "document.querySelector('#contact-name').value='Navigation demo';document.querySelector('#contact-name').focus()",
  );
  await call("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Enter",
    windowsVirtualKeyCode: 13,
  });
  await call("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", windowsVirtualKeyCode: 13 });
  await delay(250);
  assert.equal(
    await evaluate(
      "location.pathname === '/contact' && !location.search && document.querySelectorAll('main form').length === 1 && document.querySelector('.contact-result').textContent.includes('Nothing was sent') && localStorage.length === 0 && sessionStorage.length === 0",
    ),
    true,
  );
  assert.equal(
    events
      .slice(formStart)
      .some(
        (e) =>
          e.method === "Network.requestWillBeSent" &&
          (e.params.request.method !== "GET" || e.params.request.url.includes("Navigation%20demo")),
      ),
    false,
  );
  await go("/contact");
  assert.equal(await evaluate("document.querySelector('#contact-name').value"), "");
  results.push({ type: "contact-demo", enterLocalOnly: true, reloadClears: true });
  await call("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  async function hover(selector, reduced = false) {
    await call("Input.dispatchMouseEvent", { type: "mouseMoved", x: 0, y: 0 });
    await delay(190);
    const read = `(() => {const e=document.querySelector(${JSON.stringify(selector)});const r=e.getBoundingClientRect();const s=getComputedStyle(e);return {x:r.x,y:r.y,width:r.width,height:r.height,opacity:Number(s.opacity),translate:s.translate,transition:s.transitionDuration};})()`;
    await evaluate(
      `document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`,
    );
    const before = await evaluate(read);
    async function captureCard(state) {
      if (selector !== ".product-card" || reduced) return;
      const scrollY = await evaluate("window.scrollY");
      const shot = await call("Page.captureScreenshot", {
        format: "jpeg",
        quality: 85,
        captureBeyondViewport: true,
        clip: {
          x: before.x - 8,
          y: before.y + scrollY - 8,
          width: before.width + 16,
          height: before.height + 16,
          scale: 1,
        },
      });
      writeFileSync(
        `docs/evidence/visual/interactions-hover-${state}.jpg`,
        Buffer.from(shot.data, "base64"),
      );
    }
    await captureCard("before");
    await call("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x: before.x + before.width / 2,
      y: before.y + Math.min(before.height / 2, 90),
    });
    await delay(210);
    const after = await evaluate(read);
    await captureCard("after");
    assert.equal(after.opacity, 0.88, `${selector}: softer color`);
    assert.ok(Math.abs(after.y - before.y - (reduced ? 0 : -3)) < 0.1, `${selector}: lift once`);
    assert.equal(after.width, before.width, "hover keeps width");
    assert.equal(after.height, before.height, "hover keeps height");
    if (reduced) {
      assert.equal(after.translate, "none");
      assert.equal(after.transition, "0s");
    }
    results.push({ type: "hover", selector, reduced, before, after });
  }
  for (const route of routes) {
    await go(route);
    for (const selector of [
      ".desktop-navigation a[aria-current='page']",
      ".desktop-actions .order-link",
      "footer a.social-link",
    ])
      await hover(selector);
    if (route === "/") {
      for (const selector of [
        ".brand",
        ".product-card",
        ".business-link",
        ".story-card",
        ".origins-image-link",
        ".products-section .section-view-link",
      ])
        await hover(selector);
      const disabled = await evaluate(
        "(() => {const e=document.querySelector('.place-chip[aria-disabled]');const s=getComputedStyle(e);return {translate:s.translate,opacity:s.opacity,text:e.textContent,tabIndex:e.tabIndex};})()",
      );
      assert.equal(disabled.translate, "none");
      assert.equal(disabled.opacity, "1");
      assert.equal(disabled.tabIndex, -1);
      results.push({ type: "disabled-link", ...disabled });
    }
    if (route === "/products") await hover(".product-collection-card");
    if (route === "/insights") await hover(".insight-card");
    if (route === "/partners") {
      await hover(".partner-quote-link");
      await until(
        async () => evaluate("!document.querySelector('.partner-inquiry-submit').disabled"),
        "hydrated demo button",
      );
      await hover(".partner-inquiry-submit");
    }
  }
  await go("/");
  await call("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  await hover(".product-card", true);
  await call("Emulation.setEmulatedMedia", { features: [] });
  await call("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await go("/");
  await hover(".menu-toggle");
  await call("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
  await call("Input.dispatchMouseEvent", { type: "mouseMoved", x: 0, y: 0 });
  assert.equal(
    await evaluate("matchMedia('(hover: hover) and (pointer: fine)').matches"),
    false,
    "touch avoids sticky hover",
  );
  results.push({ type: "touch-hover", enabled: false });
  await call("Emulation.setTouchEmulationEnabled", { enabled: false });
  const errors = events.filter((e) => e.method === "Runtime.exceptionThrown");
  assert.equal(errors.length, 0, "no uncaught JS errors");
  const report = {
    checked_at: new Date().toISOString(),
    snapshot: snapshot().digest,
    browser: await call("Browser.getVersion"),
    result: "passed",
    cases: results.length,
    results,
  };
  writeFileSync(
    `docs/evidence/${evidenceName}-browser.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(`Interactions E2E: PASS (${results.length} cases)`);
} catch (error) {
  writeFileSync(
    `${output}/failure.json`,
    JSON.stringify({ error: String(error.stack), results, events: events.slice(-30) }, null, 2),
  );
  console.error(error);
  process.exitCode = 1;
} finally {
  writeFileSync(`${output}/server.log`, serverLog);
  if (call) {
    try {
      await call("Browser.close");
    } catch {
      /* Process may already have stopped. */
    }
  }
  socket?.close();
  chrome?.kill();
  server.kill();
}
