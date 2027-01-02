// Inspect a local static export with installed Chromium. No external service required.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { extname, resolve, sep, join } from "node:path";
import { tmpdir } from "node:os";
import { once } from "node:events";
import { setTimeout as wait } from "node:timers/promises";

const root = resolve("out");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".jpeg": "image/jpeg", ".jpg": "image/jpeg", ".png": "image/png" };
const server = createServer(async (request, response) => {
  try {
    const path = new URL(request.url, "http://localhost").pathname;
    const file = resolve(root, path === "/" ? "index.html" : "." + path);
    if (!file.startsWith(root + sep)) throw Error("Invalid asset");
    const data = await readFile(file);
    response.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    response.end(data);
  } catch { response.writeHead(404).end(); }
});

await readFile(join(root, "index.html"));
server.listen(0, "127.0.0.1");
await once(server, "listening");
const origin = "http://127.0.0.1:" + server.address().port;
const profile = await mkdtemp(join(tmpdir(), "portfolio-review-"));
const browser = spawn(process.env.CHROME || "google-chrome-stable", [
  "--headless", "--remote-debugging-pipe", "--no-first-run", "--user-data-dir=" + profile,
], { stdio: ["ignore", "ignore", "inherit", "pipe", "pipe"] });

let serial = 0, buffer = "", sessionId;
const pending = new Map();
const exceptions = [];
browser.stdio[4].setEncoding("utf8").on("data", chunk => {
  buffer += chunk;
  const messages = buffer.split("\0");
  buffer = messages.pop();
  for (const message of messages) {
    const data = JSON.parse(message);
    if (data.method === "Runtime.exceptionThrown") exceptions.push(data.params.exceptionDetails.text);
    pending.get(data.id)?.(data);
  }
});

function send(method, params = {}) {
  const id = ++serial;
  return new Promise((accept, reject) => {
    const timeout = setTimeout(() => reject(Error("Timeout: " + method)), 15000);
    pending.set(id, data => {
      clearTimeout(timeout);
      pending.delete(id);
      if (data.error) reject(Error(data.error.message));
      else accept(data.result);
    });
    browser.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + "\0");
  });
}
async function evaluate(expression) {
  const data = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (data.exceptionDetails) throw Error(data.exceptionDetails.text);
  return data.result.value;
}

try {
  await mkdir("review", { recursive: true });
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  ({ sessionId } = await send("Target.attachToTarget", { targetId, flatten: true }));
  await send("Runtime.enable");
  await send("Page.enable");
  for (const [width, height] of [[360,800],[390,844],[430,932],[768,1024],[1024,768],[1280,800],[1440,900],[1920,1080]]) {
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: width % 3 ? "dark" : "light" }] });
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 800 });
    await send("Page.navigate", { url: origin });
    await wait(250);
    await evaluate("document.fonts.ready.then(() => document.querySelector('.picture img').decode())");
    await wait(1050);
    assert(await evaluate("!!document.querySelector('#top.ready')"), "Hydration at " + width);
    assert(await evaluate("document.documentElement.scrollWidth <= innerWidth"), "Overflow at " + width);
    assert(await evaluate("[...document.querySelectorAll('article, .ticker, .actions, .email, .picture')].every(n => n.getBoundingClientRect().right <= innerWidth + 1)"), "Clipped content at " + width);
    const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true,
      clip: { x: 0, y: 0, width, height: await evaluate("document.documentElement.scrollHeight"), scale: 1 } });
    await writeFile("review/" + width + ".png", Buffer.from(data, "base64"));
    if (width === 1280) {
      assert(await evaluate("document.documentElement.classList.contains('lenis')"));
      // Chrome scales injected wheel distances to the emulated viewport.
      await evaluate("addEventListener('wheel', e => window.wheelDeltaCSS = e.deltaY, { once: true, passive: true })");
      await send("Input.dispatchMouseEvent", { type: "mouseWheel", x: 500, y: 450, deltaX: 0, deltaY: 320 });
      const samples = await evaluate(`new Promise(resolve => {
        const start = performance.now();
        const positions = [];
        function record(t) {
          positions.push(scrollY);
          if (t - start < 1500) requestAnimationFrame(record);
          else resolve(positions);
        }
        requestAnimationFrame(record);
      })`);
      const delta = await evaluate("window.wheelDeltaCSS");
      console.log("Wheel delta and final offset:", delta, samples.at(-1));
      assert(samples.some(y => y > 0 && y < delta), "Wheel input should ease into its destination");
      assert(samples.every((y, i) => !i || y >= samples[i - 1]), "Wheel scroll should not bounce");
      assert(Math.abs(samples.at(-1) - delta) <= 1, "Wheel scroll should settle");
      console.log("Wheel scroll positions sampled:", new Set(samples).size);
    }
    if (width === 390) {
      await send("Emulation.setTouchEmulationEnabled", { enabled: true });
      for (const y of [580, 550, 480, 420, 400]) {
        await send("Input.dispatchTouchEvent", {
          type: y === 580 ? "touchStart" : "touchMove", touchPoints: [{ x: 150, y }],
        });
        await wait(60);
      }
      await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await wait(350);
      assert(await evaluate("scrollY > 0 && !document.documentElement.classList.contains('lenis-smooth')"));
      await send("Emulation.setTouchEmulationEnabled", { enabled: false });
    }
    if (width === 1280 || width === 390) {
      await evaluate("scrollTo({ top: innerHeight * .44, behavior: 'instant' })");
      await wait(450);
      assert(await evaluate("parseFloat(document.querySelector('.layer-labels').style.getPropertyValue('--split')) > .7"));
      const split = await send("Page.captureScreenshot", { format: "png" });
      await writeFile("review/split-" + width + ".png", Buffer.from(split.data, "base64"));
      await evaluate("document.querySelector('#toolkit').scrollIntoView({ block: 'center' })");
      await wait(900);
      for (const mode of ["light", "dark"]) {
        if (await evaluate("document.documentElement.dataset.theme") !== mode) {
          await evaluate("document.querySelector('.theme-switch').click()");
        }
        assert.equal(await evaluate("getComputedStyle(document.documentElement).colorScheme"), mode);
        const stack = await send("Page.captureScreenshot", { format: "png" });
        await writeFile("review/stack-" + width + "-" + mode + ".png", Buffer.from(stack.data, "base64"));
      }
      assert.equal(await evaluate("document.querySelectorAll('#toolkit button').length"), 0);
      assert.equal(await evaluate("document.querySelectorAll('.ticker-copy:first-child .tech-logo').length"), 26);
      assert.equal(await evaluate("document.querySelectorAll('.ticker-row').length"), 3);
      await evaluate("localStorage.removeItem('portfolio-theme')");
      await evaluate("document.querySelector('.actions a').click()");
      await wait(1000);
      assert.equal(await evaluate("location.hash"), "#work");
      assert(await evaluate("Math.abs(document.querySelector('#work').getBoundingClientRect().top - document.querySelector('header').offsetHeight - 14) < 3"));
      assert.equal(await evaluate("document.querySelectorAll('#work button:not(article button)').length"), 2);
      await evaluate("document.querySelector('.gallery-heading button').focus()");
      await send("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowLeft" });
      await wait(100);
      assert.equal(await evaluate("document.querySelector('article:not([hidden])').id"), "file-hierarchy");
      await send("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowRight" });
      await wait(100);
      assert.equal(await evaluate("document.querySelector('article:not([hidden])').id"), "ceylonadvisor");
      await wait(450);
      const work = await send("Page.captureScreenshot", { format: "png" });
      await writeFile("review/work-" + width + ".png", Buffer.from(work.data, "base64"));
      const ids = ["ceylonadvisor", "maths-lms", "cafe-pos", "shiftnet", "signal-70",
        "institute-platform", "devos", "pos-system", "gym-management-system", "file-hierarchy"];
      for (let i = 1; i <= ids.length; i++) {
        await evaluate("document.querySelector('[aria-label=\"Next project\"]').click()");
        await wait(100);
        assert.equal(await evaluate("document.querySelector('article:not([hidden])').id"),
          ids[i % ids.length]);
        if (i <= 6) {
          assert(await evaluate("!!document.querySelector('article:not([hidden]) .private-label')"));
          assert(!await evaluate("document.querySelector('article:not([hidden]) a')"));
          if (width === 1280 || i === 1) {
            await wait(600);
            const preview = await send("Page.captureScreenshot", { format: "png" });
            await writeFile("review/" + ids[i] + "-" + width + ".png", Buffer.from(preview.data, "base64"));
          }
        }
        await evaluate("document.querySelector('article:not([hidden]) .project-links button').click()");
        await wait(100);
        assert(await evaluate("!!document.querySelector('article:not([hidden]) .flow')"));
      }
      await evaluate("document.querySelector('header a').click()");
      await wait(200);
    }
    if (width === 390) {
      await evaluate("document.querySelector('.menu').click()");
      await wait(100);
      assert(await evaluate("document.querySelector('#navigation').contains(document.activeElement)"));
      await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape" });
      await wait(100);
      assert(await evaluate("document.activeElement.matches('.menu')"));
    }
  }
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await wait(250);
  assert(await evaluate("!document.querySelector('.playing, canvas, .ticker, html.lenis')"));
  assert.equal(await evaluate("getComputedStyle(document.documentElement).scrollBehavior"), "auto");
  assert.equal(await evaluate("document.querySelectorAll('.tech-list:not(.sr-only) li').length"), 26);
  await evaluate("document.querySelector('.commands').click()");
  await wait(100);
  assert(await evaluate("document.activeElement.matches('[role=combobox]')"));
  assert.deepEqual(exceptions, []);
} finally {
  if (browser.exitCode === null) {
    const exited = once(browser, "exit");
    browser.kill();
    await exited;
  }
  server.close();
  await rm(profile, { force: true, recursive: true, maxRetries: 3 });
}
