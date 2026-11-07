import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Opt-in production-browser verification; requires local Chrome and a completed build.
const output = resolve(process.env.LAYOUT_VERIFY_OUTPUT || "artifacts/visual-repair");
mkdirSync(output, { recursive: true });
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", "3119"], {
  stdio: "ignore",
});
const chrome = spawn(
  process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--remote-debugging-port=9227",
    `--user-data-dir=${resolve(`artifacts/visual-repair/chrome-${Date.now()}`)}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
const routes = [
  ["home", "/"],
  ["products", "/products"],
  ["rice-origins", "/rice-origins"],
  ["partners", "/partners"],
  ["insights", "/insights"],
  ["contact", "/contact"],
];
let socket;
try {
  let targets;
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      targets = await (await fetch("http://127.0.0.1:9227/json")).json();
      if ((await fetch("http://localhost:3119/")).ok) break;
    } catch {
      /* Wait for the local processes to become ready. */
    }
    await pause(100);
  }
  socket = new WebSocket(targets.find((target) => target.type === "page").webSocketDebuggerUrl);
  await new Promise((done) => {
    socket.onopen = done;
  });
  let sequence = 0;
  const pending = new Map();
  const errors = [];
  const mutations = [];
  const externalFontRequests = [];
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
    if (message.method === "Runtime.exceptionThrown")
      errors.push(message.params.exceptionDetails.text);
    if (
      message.method === "Network.requestWillBeSent" &&
      !["GET", "HEAD"].includes(message.params.request.method)
    ) {
      mutations.push({ method: message.params.request.method, url: message.params.request.url });
    }
    if (
      message.method === "Network.requestWillBeSent" &&
      message.params.type === "Font" &&
      !message.params.request.url.startsWith("http://localhost:3119/")
    ) {
      externalFontRequests.push(message.params.request.url);
    }
  };
  const command = (method, params = {}) =>
    new Promise((done, reject) => {
      const id = ++sequence;
      const timeout = setTimeout(() => reject(new Error(`CDP timeout: ${method}`)), 15000);
      pending.set(id, (result) => {
        clearTimeout(timeout);
        done(result);
      });
      socket.send(JSON.stringify({ id, method, params }));
    });
  const evaluate = async (expression) => {
    const response = await command("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (response.result.exceptionDetails)
      throw new Error(JSON.stringify(response.result.exceptionDetails));
    return response.result.result.value;
  };
  await command("Page.enable");
  await command("Runtime.enable");
  await command("Network.enable");
  await command("Network.setCacheDisabled", { cacheDisabled: true });
  const click = async (selector) => {
    const point = await evaluate(`(() => {
      const element = [...document.querySelectorAll(${JSON.stringify(selector)})].find(e => e.getBoundingClientRect().width > 0);
      if (!element) return null;
      element.scrollIntoView({block:'center'});
      const r = element.getBoundingClientRect();
      const x=r.x+r.width/2,y=r.y+r.height/2;
      return {x,y,hit:document.elementFromPoint(x,y)?.outerHTML};
    })()`);
    if (!point) return false;
    console.log(JSON.stringify({ click: selector, ...point }));
    const coordinates = { x: point.x, y: point.y };
    await command("Input.dispatchMouseEvent", { type: "mouseMoved", ...coordinates });
    await command("Input.dispatchMouseEvent", {
      type: "mousePressed",
      button: "left",
      clickCount: 1,
      ...coordinates,
    });
    await command("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      button: "left",
      clickCount: 1,
      ...coordinates,
    });
    return true;
  };
  const ready = async (path) => {
    let loaded = false;
    for (let attempt = 0; attempt < 100; attempt++) {
      if (
        await evaluate(
          `location.pathname === ${JSON.stringify(path)} && document.readyState === 'complete' && !!document.querySelector('main')`,
        )
      ) {
        loaded = true;
        break;
      }
      await pause(100);
    }
    if (!loaded) {
      const detail = await evaluate(
        `JSON.stringify({path:location.pathname, title:document.title,body:document.body.innerText.slice(0,200)})`,
      );
      throw new Error(`Navigation did not reach ${path}: ${detail}`);
    }
    await evaluate(`(async () => {
      await Promise.all([
        '400 32px "UVN Nhat Ky"', '700 32px "UVN Nhat Ky"',
        'italic 400 32px "UVN Nhat Ky"', 'italic 700 32px "UVN Nhat Ky"',
        '400 24px "UTM Talling"', '700 24px "UTM Talling"', '400 16px "Unbounded"'
      ].map(font => document.fonts.load(font,'Bảo Minh gạo Ruộng Rươi Séng Cù Việt Nam')));
      await document.fonts.ready;
      await Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    })()`);
  };
  const results = [];
  for (const width of [1440, 1024, 768, 390, 320]) {
    await command("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    for (let index = 0; index < routes.length; index++) {
      const [name, path] = routes[index];
      await command("Page.navigate", { url: `http://localhost:3119${path}` });
      await ready(path);
      const geometry = await evaluate(`(() => {
        const visible = e => e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().height > 0;
        const rect = e => { const r = e.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height}; };
        const main = [...document.querySelectorAll('main')].find(visible);
        const artwork = main.querySelector('.hero-art img,.product-hero-art img,.rice-origins-hero-artwork img,.insight-artwork-image img');
        const collisions = [];
        if (artwork) {
          const canvas = document.createElement('canvas');
          canvas.width = artwork.naturalWidth; canvas.height = artwork.naturalHeight;
          const context = canvas.getContext('2d'); context.drawImage(artwork,0,0);
          const pixels = context.getImageData(0,0,canvas.width,canvas.height).data;
          const imageRect = artwork.getBoundingClientRect();
          const clipRect = (artwork.closest('.insight-artwork') || artwork.parentElement).getBoundingClientRect();
          for (const element of main.querySelectorAll('.hero-copy h1,.hero-copy p,.product-hero-copy h1,.product-hero-description,.rice-origins-hero-heading,.insight-hero h1,.insight-hero-description')) {
            const walker = document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) {
              const node = walker.currentNode;
              for (const match of node.textContent.matchAll(/\\S+/g)) {
                const range = document.createRange(); range.setStart(node,match.index); range.setEnd(node,match.index+match[0].length);
                for (const r of range.getClientRects()) {
                  let touches = false;
                  for (let y=r.top+r.height*.25;y<r.bottom-r.height*.2;y+=3) for(let x=r.left+2;x<r.right-2;x+=3) {
                    if(x<clipRect.left||x>=clipRect.right||y<clipRect.top||y>=clipRect.bottom) continue;
                    const px=Math.floor((x-imageRect.left)/imageRect.width*canvas.width),py=Math.floor((y-imageRect.top)/imageRect.height*canvas.height);
                    if(px>=0&&py>=0&&px<canvas.width&&py<canvas.height&&pixels[(py*canvas.width+px)*4+3]>180) touches=true;
                  }
                  if(touches) collisions.push(match[0]);
                }
              }
            }
          }
        }
        return {
          fonts: {
            faces:[...document.fonts].map(f=>({family:f.family,weight:f.weight,style:f.style,status:f.status})),
            heading:getComputedStyle(main.querySelector('h1')).fontFamily,
            navigation:getComputedStyle(document.querySelector('.desktop-navigation a')).fontFamily,
            body:getComputedStyle(document.body).fontFamily,
          },
          artworkTextCollisions: [...new Set(collisions)],
          overflow: document.documentElement.scrollWidth > innerWidth,
          broken: [...document.images].filter(visible).filter(i => !i.naturalWidth).map(i => i.src),
          footer: [...document.querySelectorAll('footer')].filter(visible).length,
          icons: [...document.querySelectorAll('.footer-social img')].filter(visible).length,
          h1: [...document.querySelectorAll('h1')].filter(visible).length,
          heading: rect(main.querySelector('h1')),
          images: [...document.images].filter(visible).map(i => ({src:new URL(i.src).pathname, natural:[i.naturalWidth,i.naturalHeight],frame:rect(i),fit:getComputedStyle(i).objectFit})),
          clippedText: [...main.querySelectorAll('h1,h2,h3,p')].filter(visible).filter(e => e.scrollWidth > e.clientWidth + 1).map(e=>e.textContent),
        };
      })()`);
      const screenshotPath = `${name}-${width}.png`;
      if ([1440, 390, 320].includes(width)) {
        const metrics = await command("Page.getLayoutMetrics");
        const { width: pageWidth, height } = metrics.result.cssContentSize;
        const shot = await command("Page.captureScreenshot", {
          format: "png",
          captureBeyondViewport: true,
          clip: { x: 0, y: 0, width: pageWidth, height, scale: 1 },
        });
        writeFileSync(resolve(output, screenshotPath), Buffer.from(shot.result.data, "base64"));
      }
      const [, nextPath] = routes[(index + 1) % routes.length];
      if (width <= 1100) await click(".menu-toggle");
      const clicked = await click(`nav a[href="${nextPath}"],nav a[href="${nextPath}/"]`);
      await ready(nextPath);
      const destination = await evaluate("location.pathname");
      results.push({
        width,
        name,
        path,
        ...geometry,
        clicked,
        destination,
        expectedDestination: nextPath,
        screenshot: [1440, 390, 320].includes(width) ? screenshotPath : null,
      });
      console.log(`${width}: ${name} → ${destination}`);
    }
  }
  await command("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await command("Page.navigate", { url: "http://localhost:3119/partners" });
  await ready("/partners");
  await click(".menu-toggle");
  await command("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" });
  await command("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape" });
  const escape = await evaluate(
    `document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'false' && document.activeElement === document.querySelector('.menu-toggle')`,
  );
  await click(".partner-inquiry-form button[type=submit]");
  await pause(100);
  const invalid = await evaluate(
    `document.querySelectorAll('.partner-inquiry-form [aria-invalid=true]').length`,
  );
  for (const [name, value] of Object.entries({
    companyName: "Layout Test Company",
    contactPerson: "Demo Visitor",
    businessEmail: "layout-test@example.com",
    countryMarket: "Demo market",
    message: "Local demo test only",
  })) {
    await evaluate(`document.querySelector('[name=${name}]').focus()`);
    await command("Input.insertText", { text: value });
  }
  for (const name of ["businessType", "interestedProduct"]) {
    await evaluate(`document.querySelector('[name=${name}]').focus()`);
    for (const type of ["keyDown", "keyUp"])
      await command("Input.dispatchKeyEvent", {
        type,
        key: "ArrowDown",
        code: "ArrowDown",
        windowsVirtualKeyCode: 40,
      });
    for (const type of ["keyDown", "keyUp"])
      await command("Input.dispatchKeyEvent", {
        type,
        key: "Enter",
        code: "Enter",
        windowsVirtualKeyCode: 13,
      });
  }
  await click(".partner-inquiry-form button[type=submit]");
  await pause(100);
  const form = await evaluate(
    `({demo:document.querySelector('.partner-inquiry-form').textContent.includes('Demo only. Nothing was sent.'), errors:document.querySelectorAll('.partner-inquiry-form [aria-invalid=true]').length, search:location.search, storage:localStorage.length+sessionStorage.length})`,
  );
  await command("Page.reload");
  await ready("/partners");
  const reset = await evaluate(`document.querySelector('[name=companyName]').value === ''`);
  // A real failed image must keep the shared fallback usable.
  await command("Network.setBlockedURLs", { urls: ["*homeSt25.png*"] });
  await command("Network.setCacheDisabled", { cacheDisabled: true });
  await command("Page.navigate", { url: "http://localhost:3119/" });
  await ready("/");
  await pause(200);
  const fallback = await evaluate(
    `!!document.querySelector('.product-image .asset-placeholder[role="img"]')`,
  );
  const failed = results.filter(
    (r) =>
      r.overflow ||
      r.broken.length ||
      r.footer !== 1 ||
      r.icons !== 5 ||
      r.h1 !== 1 ||
      r.clippedText.length ||
      r.artworkTextCollisions.length ||
      r.fonts.faces.filter((f) => f.status === "loaded").length !== 7 ||
      !r.fonts.heading.includes("UVN Nhat Ky") ||
      !r.fonts.navigation.includes("UTM Talling") ||
      !r.fonts.body.includes("Unbounded") ||
      !r.clicked ||
      r.destination !== r.expectedDestination,
  );
  const report = {
    checked_at: new Date().toISOString(),
    result:
      failed.length ||
      errors.length ||
      !fallback ||
      !escape ||
      invalid !== 6 ||
      !form.demo ||
      form.errors ||
      form.search ||
      form.storage ||
      !reset ||
      mutations.length ||
      externalFontRequests.length
        ? "failed"
        : "passed",
    fallback,
    escape,
    form: { invalid, ...form, reset, mutations },
    errors,
    externalFontRequests,
    results,
  };
  writeFileSync(resolve(output, "browser.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(
    JSON.stringify(
      {
        result: report.result,
        cases: results.length,
        failed: failed.map((r) => ({
          width: r.width,
          name: r.name,
          overflow: r.overflow,
          broken: r.broken,
          clippedText: r.clippedText,
          artworkTextCollisions: r.artworkTextCollisions,
          destination: r.destination,
        })),
        fallback,
        escape,
        form: report.form,
        errors,
      },
      null,
      2,
    ),
  );
  if (report.result !== "passed") process.exitCode = 1;
} finally {
  socket?.close();
  server.kill();
  chrome.kill();
}
