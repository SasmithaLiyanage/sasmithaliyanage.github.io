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
    assert(await evaluate("[...document.querySelectorAll('article, .keys, .actions, .email, .picture')].every(n => n.getBoundingClientRect().right <= innerWidth + 1)"), "Clipped content at " + width);
    const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true,
      clip: { x: 0, y: 0, width, height: await evaluate("document.documentElement.scrollHeight"), scale: 1 } });
    await writeFile("review/" + width + ".png", Buffer.from(data, "base64"));
    if (width === 1280 || width === 390) {
      await evaluate("scrollTo(0, innerHeight * .44)");
      await wait(450);
      assert(await evaluate("parseFloat(document.querySelector('.machine').style.getPropertyValue('--split')) > .7"));
      const split = await send("Page.captureScreenshot", { format: "png" });
      await writeFile("review/split-" + width + ".png", Buffer.from(split.data, "base64"));
      await evaluate("document.querySelector('.actions a').click()");
      await wait(350);
      assert.equal(await evaluate("location.hash"), "#work");
      await evaluate("document.querySelector('.filmstrip button').focus()");
      await send("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowLeft" });
      await wait(100);
      assert(await evaluate("document.activeElement.matches('.filmstrip button:last-child')"));
      await send("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowRight" });
      await wait(100);
      for (let i = 1; i <= 4; i++) {
        await evaluate("document.querySelector('[aria-label=\"Next project\"]').click()");
        await wait(100);
        assert.equal(await evaluate("document.querySelector('article:not([hidden])').id"),
          ["ceylonadvisor", "pos-system", "gym-management-system", "file-hierarchy"][i % 4]);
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
  assert(await evaluate("!document.querySelector('.playing, canvas')"));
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
