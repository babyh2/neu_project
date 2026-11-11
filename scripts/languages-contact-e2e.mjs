import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { translate, locales, routeMetadata } from "../src/content/translations.ts";
import { snapshot } from "./snapshot.mjs";

// Run after npm run build. Uses an isolated Chrome profile and production Next server.
const evidenceName = process.env.E2E_NAME || "languages";
const output = `artifacts/${evidenceName}`;
mkdirSync(output, { recursive: true });
const base = "http://localhost:3106";
const debug = "http://127.0.0.1:9336";
const delay = (ms) => new Promise((done) => setTimeout(done, ms));
const results = [];
const mapScreenshots = [];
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
async function image(name) {
  await evaluate(
    `(async () => {for(let y=0;y<document.documentElement.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,30));}scrollTo(0,0);await new Promise(r=>setTimeout(r,150));return true;})()`,
  );
  if (name.includes("contact")) {
    await evaluate("document.querySelector('.contact-map')?.scrollIntoView({block:'center'})");
    await delay(1800);
    const mapShot = await call("Page.captureScreenshot", { format: "jpeg", quality: 75 });
    const mapPath = `docs/evidence/visual/${evidenceName}-${name}-map.jpg`;
    writeFileSync(mapPath, Buffer.from(mapShot.data, "base64"));
    mapScreenshots.push(mapPath);
    await evaluate("scrollTo(0,0)");
    await delay(80);
  }
  const metrics = await call("Page.getLayoutMetrics");
  const result = await call("Page.captureScreenshot", {
    format: "jpeg",
    quality: 75,
    captureBeyondViewport: true,
    clip: {
      x: 0,
      y: 0,
      width: metrics.contentSize.width,
      height: metrics.contentSize.height,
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

  // A real keyboard interaction verifies the native dropdown, rather than only dispatching change.
  await call("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await go("/");
  await evaluate(`document.querySelector('.desktop-actions select').focus()`);
  await call("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "ArrowDown",
    code: "ArrowDown",
    windowsVirtualKeyCode: 40,
  });
  await call("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "ArrowDown",
    code: "ArrowDown",
    windowsVirtualKeyCode: 40,
  });
  await until(() => evaluate('document.documentElement.lang === "sv"'), "keyboard chooses Swedish");
  assert.ok(await evaluate('document.activeElement.matches(".language-selector select")'));
  results.push({ type: "native-selector-keyboard", key: "ArrowDown", locale: "sv", focus: true });

  const routes = ["/", "/products", "/rice-origins", "/partners", "/insights", "/contact"];
  const collect = `(() => {
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const result=[];let n;
    while(n=walker.nextNode()) {if(n.parentElement.closest('script,style,.language-selector')||!n.textContent.trim())continue;result.push(n.textContent.trim());}return result;
  })()`;
  async function selectLanguage(code, width) {
    if (width <= 1100) await click(".menu-toggle");
    const selector =
      width <= 1100
        ? "#mobile-menu .language-selector select"
        : ".desktop-actions .language-selector select";
    await evaluate(
      `(() => {const e=document.querySelector(${JSON.stringify(selector)});e.value=${JSON.stringify(code)};e.dispatchEvent(new Event('change',{bubbles:true}));})()`,
    );
    await until(
      () => evaluate(`document.documentElement.lang===${JSON.stringify(code)}`),
      "language " + code,
    );
    if (width <= 1100) await click(".menu-toggle");
    await delay(100);
  }
  for (const width of process.env.E2E_WIDTHS
    ? process.env.E2E_WIDTHS.split(",").map(Number)
    : [1440, 1024, 768, 390, 320]) {
    await call("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    for (const route of process.env.E2E_ROUTES ? process.env.E2E_ROUTES.split(",") : routes) {
      await go(route);
      await selectLanguage("en", width);
      const baseline = await evaluate(collect);
      const englishAttrs = await evaluate(
        `[...document.querySelectorAll('[alt],[aria-label],input[placeholder],textarea[placeholder],iframe[title]')].filter(e=>!e.closest('.language-selector')).map(e=>({alt:e.getAttribute('alt'),aria:e.getAttribute('aria-label'),placeholder:e.getAttribute('placeholder'),title:e.getAttribute('title')}))`,
      );
      for (const { code } of locales) {
        await selectLanguage(code, width);
        const actual = await evaluate(collect);
        assert.deepEqual(
          actual,
          baseline.map((text) => translate(text, code).trim()),
          route + " " + width + " " + code + " full copy",
        );
        const attrs = await evaluate(
          `[...document.querySelectorAll('[alt],[aria-label],input[placeholder],textarea[placeholder],iframe[title]')].filter(e=>!e.closest('.language-selector')).map(e=>({alt:e.getAttribute('alt'),aria:e.getAttribute('aria-label'),placeholder:e.getAttribute('placeholder'),title:e.getAttribute('title')}))`,
        );
        assert.deepEqual(
          attrs,
          englishAttrs.map((record) =>
            Object.fromEntries(
              Object.entries(record).map(([key, value]) => [
                key,
                value === null ? null : translate(value, code),
              ]),
            ),
          ),
          route + " " + code + " accessible attributes",
        );
        const metrics = await evaluate(
          `({width:innerWidth,clientWidth:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,main:document.querySelectorAll('main').length,footer:document.querySelectorAll('footer').length,options:document.querySelector('.language-selector select').options.length,title:document.title,bad:[...document.querySelectorAll('h1,h2,h3,p,input,textarea,select')].filter(e=>{let r=e.getBoundingClientRect();return r.width>0&&(r.left < -2 || r.right>document.documentElement.clientWidth+2)}).map(e=>e.outerHTML.slice(0,140))})`,
        );
        assert.ok(
          metrics.scroll <= metrics.clientWidth + 1,
          route + " " + code + " " + width + " horizontal overflow " + JSON.stringify(metrics),
        );
        assert.equal(metrics.h1, 1);
        assert.equal(metrics.main, 1);
        assert.equal(metrics.footer, 1);
        assert.equal(metrics.options, 5);
        assert.equal(metrics.title, translate(routeMetadata[route].title, code));
        assert.equal(
          await evaluate("document.querySelector('meta[name=\"description\"]').content"),
          translate(routeMetadata[route].description, code),
        );
        assert.deepEqual(metrics.bad, [], route + " " + code + " text/control bounds");
        if (route === "/contact") {
          const geometry = await evaluate(
            `(() => {const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom,right:r.right}};return {left:rect('.contact-left'),map:rect('.contact-map'),fields:rect('.contact-fields'),name:rect('#contact-name'),email:rect('#contact-email'),phone:rect('#contact-phone'),message:rect('#contact-message')};})()`,
          );
          if (width >= 768) {
            assert.ok(
              Math.abs(geometry.map.y - geometry.left.y) < 2,
              "Map aligned with office, not just form",
            );
            assert.ok(
              Math.abs(geometry.map.height - geometry.left.height) < 2,
              "Map fills full left-column height",
            );
            assert.ok(geometry.map.x >= geometry.left.right + 18, "Two columns with gap");
          } else {
            assert.ok(
              geometry.map.y >= geometry.fields.bottom + 20,
              "Mobile office/form/map order",
            );
            assert.ok(geometry.map.height >= 360, "Usable mobile map height");
          }
          if (width > 1000)
            assert.ok(Math.abs(geometry.name.y - geometry.email.y) < 2, "Name/email row");
          assert.ok(geometry.phone.width >= geometry.name.width, "Phone spans form");
          assert.ok(geometry.message.height >= 156, "Message area retains reference size");
          assert.ok(
            await evaluate(
              "document.querySelector('.contact-store').getAttribute('aria-disabled')==='true'",
            ),
          );
          metrics.contact = geometry;
        }
        let screenshot;
        if (width === 1440 || width === 390 || (route === "/contact" && code === "en"))
          screenshot = await image(route.replaceAll("/", "") + "-" + width + "-" + code);
        results.push({
          type: "route-locale-viewport",
          route,
          width,
          locale: code,
          metrics,
          screenshot,
        });
      }
    }
    console.log("Matrix complete: " + width);
  }
  await call("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await go("/partners");
  await selectLanguage("ja", 1440);
  const before = events.length;
  await click(".partner-inquiry-submit");
  await until(
    () => evaluate('document.querySelectorAll("[aria-invalid=true]").length===6'),
    "required validation",
  );
  assert.equal(
    await evaluate('document.querySelector(".partner-field-error").textContent.trim()'),
    translate("This field is required.", "ja"),
  );
  await evaluate(
    `(() => {const e=document.querySelector('#partner-companyName');const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;setter.call(e,'Demo Company');e.dispatchEvent(new Event('input',{bubbles:true}));})()`,
  );
  await selectLanguage("ko", 1440);
  assert.equal(
    await evaluate('document.querySelector("#partner-companyName").value'),
    "Demo Company",
  );
  await evaluate(
    `(() => {const form=document.querySelector('.partner-inquiry-form');for(const e of form.querySelectorAll('input,select,textarea')){const value=e.tagName==='SELECT'?e.options[1].value:e.type==='email'?'demo@example.test':'Demo';const proto=e.tagName==='SELECT'?HTMLSelectElement.prototype:e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(e,value);e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}));}})()`,
  );
  await click(".partner-inquiry-submit");
  await until(
    () => evaluate('document.querySelector("[role=status]").textContent.trim().length>0'),
    "demo result",
  );
  assert.equal(
    await evaluate('document.querySelector("[role=status]").textContent.trim()'),
    translate("Demo only. Nothing was sent.", "ko"),
  );
  assert.equal(
    events
      .slice(before)
      .filter((e) => e.method === "Network.requestWillBeSent" && e.params.request.method === "POST")
      .length,
    0,
  );
  results.push({
    type: "partner-form-localized",
    validation: true,
    draftRetained: true,
    demo: true,
    noPost: true,
  });
  await click('.desktop-navigation a[href^="/contact"]');
  await until(
    () => evaluate('location.pathname.split("/").filter(Boolean).join("/")=="contact"'),
    "navigate with locale",
  );
  assert.equal(await evaluate("document.documentElement.lang"), "ko");
  await call("Page.reload");
  await until(
    () => evaluate('document.readyState==="complete"&&document.documentElement.lang==="ko"'),
    "locale reload",
  );
  assert.equal(await evaluate('Object.keys(localStorage).join(",")'), "bao-minh-language");
  results.push({ type: "preference", navigation: true, reload: true, onlyLocaleStored: true });
  await evaluate('localStorage.setItem("bao-minh-language","invalid")');
  await call("Page.reload");
  await until(
    () => evaluate('document.readyState==="complete"&&document.documentElement.lang==="en"'),
    "invalid saved locale",
  );
  const failedRequests = events.filter(
    (e) =>
      e.method === "Network.requestWillBeSent" &&
      /translate|translation|googleapis/i.test(e.params.request.url) &&
      !e.params.request.url.includes("maps"),
  );
  assert.equal(failedRequests.length, 0, "No remote translation service");
  // The redesigned form is a local demo in every language, with native keyboard controls.
  await go("/contact");
  for (const { code } of locales) {
    await selectLanguage(code, 1440);
    const start = events.length;
    const address = await evaluate("location.href");
    await evaluate(
      `(() => {for(const e of document.querySelectorAll('.contact-fields input,.contact-fields textarea')){e.value=e.type==='email'?'demo@example.test':'Demo fixture';e.dispatchEvent(new Event('input',{bubbles:true}));}})()`,
    );
    await click(".contact-send");
    await until(
      () => evaluate('document.querySelector(".contact-result").textContent.trim().length>0'),
      "contact demo",
    );
    assert.equal(
      await evaluate('document.querySelector(".contact-result").textContent.trim()'),
      translate("Demo only. Nothing was sent.", code),
    );
    assert.equal(await evaluate("location.href"), address);
    assert.equal(
      events
        .slice(start)
        .filter(
          (e) =>
            e.method === "Network.requestWillBeSent" &&
            (e.params.request.method === "POST" ||
              e.params.request.url.includes("demo@example.test")),
        ).length,
      0,
    );
    assert.equal(await evaluate('document.querySelector("#contact-name").value'), "Demo fixture");
    results.push({
      type: "contact-local-demo",
      locale: code,
      noPost: true,
      noNavigation: true,
      draft: true,
    });
  }
  await evaluate('document.querySelector("#contact-name").focus()');
  for (const expected of ["contact-email", "contact-phone", "contact-message", ""]) {
    await call("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "Tab",
      code: "Tab",
      windowsVirtualKeyCode: 9,
    });
    await call("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: "Tab",
      code: "Tab",
      windowsVirtualKeyCode: 9,
    });
    if (expected) assert.equal(await evaluate("document.activeElement.id"), expected);
    else assert.ok(await evaluate('document.activeElement.matches(".contact-send")'));
    assert.ok(
      await evaluate("parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=2"),
    );
  }
  await evaluate('document.querySelector("#contact-name").focus()');
  await call("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
  });
  await call("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
  });
  assert.equal(await evaluate("location.search"), "");
  await call("Page.reload");
  await until(
    () =>
      evaluate(
        'document.readyState === "complete" && document.querySelector("#contact-name")?.value === ""',
      ),
    "contact draft clears on reload",
  );
  assert.equal(await evaluate('Object.keys(localStorage).join(",")'), "bao-minh-language");
  results.push({
    type: "contact-keyboard",
    tabOrder: true,
    focusVisible: true,
    enterNoQuery: true,
    reloadNoDraft: true,
  });

  // Actual browser zoom in this isolated test profile, via Chrome's settings API.
  await call("Emulation.clearDeviceMetricsOverride");
  const windowInfo = await call("Browser.getWindowForTarget");
  await call("Browser.setWindowBounds", {
    windowId: windowInfo.windowId,
    bounds: { width: 1440, height: 1000 },
  });
  await call("Page.navigate", { url: "chrome://settings/appearance" });
  await until(
    () => evaluate('typeof chrome.settingsPrivate?.setDefaultZoom === "function"'),
    "Chrome zoom settings",
  );
  assert.equal(
    await evaluate("new Promise(resolve=>chrome.settingsPrivate.setDefaultZoom(2,resolve))"),
    true,
  );
  assert.equal(
    await evaluate("new Promise(resolve=>chrome.settingsPrivate.getDefaultZoom(resolve))"),
    2,
  );
  await go("/contact");
  await until(() => evaluate("devicePixelRatio>=1.99"), "200% browser zoom");
  const zoom = await evaluate(
    '({dpr:devicePixelRatio,width:innerWidth,clientWidth:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,fields:[...document.querySelectorAll(".contact-fields input,.contact-fields textarea")].length})',
  );
  assert.ok(zoom.scroll <= zoom.clientWidth + 1);
  assert.equal(zoom.fields, 4);
  const zoomScreenshot = await image("contact-real-zoom200");
  results.push({ type: "real-browser-zoom", factor: 2, zoom, screenshot: zoomScreenshot });

  const errors = events.filter((e) => e.method === "Runtime.exceptionThrown");
  assert.equal(errors.length, 0, "no uncaught JS errors");
  const report = {
    checked_at: new Date().toISOString(),
    snapshot: snapshot().digest,
    browser: await call("Browser.getVersion"),
    result: "passed",
    cases: results.length,
    mapScreenshots,
    results,
  };
  writeFileSync(
    `docs/evidence/${evidenceName}-browser.json`,
    JSON.stringify(report, null, 2) + "\n",
  );
  console.log(`Languages/Contact E2E: PASS (${results.length} cases)`);
} catch (error) {
  if (evaluate) {
    console.error(
      await evaluate(
        `JSON.stringify([...document.querySelectorAll('body *')].filter(e=>{let r=e.getBoundingClientRect();return !e.closest('script,style')&&r.width>0&&(r.right>innerWidth+2||r.left < -2)}).map(e=>({tag:e.tagName,cls:e.className,width:e.getBoundingClientRect().width,left:e.getBoundingClientRect().left,right:e.getBoundingClientRect().right,text:e.textContent.slice(0,80)})))`,
      ),
    );
  }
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
