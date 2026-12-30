import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import test from "node:test";

const html = readFileSync("out/index.html", "utf8").split("</body>")[0]
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");

test("the static page contains the full portfolio before hydration", () => {
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.equal(html.match(/<article\b/g)?.length, 4);
  assert.equal(html.match(/class="keys"/g)?.length, 5);
  const rows = [...html.matchAll(/<div class="keys"[^>]*>(.*?)<\/div>/gs)];
  assert.equal(rows.reduce((count, [, row]) => count + (row.match(/<button /g)?.length ?? 0), 0), 26);
  for (const [, row] of rows) assert.equal(row.match(/tabindex="0"/g)?.length, 1);
  for (const bot of ["byte", "debug", "cache", "ping"]) assert.ok(html.includes("bot " + bot));
  assert.ok(html.includes('src="/portrait.jpeg"'));
  assert.ok(!/night train|carriage\.svg|summit\.png|valley\.svg/i.test(html));
  assert.ok(html.includes("mailto:sasmithaliyanage@gmail.com"));
  assert.ok(html.includes("og:image"));
  for (const id of ["ceylonadvisor", "pos-system", "gym-management-system", "File-Hierarchy-Generator-tool"]) {
    assert.ok(html.includes('href="https://github.com/SasmithaLiyanage/' + id + '"'));
  }
});

test("all internal links and ARIA references have unique targets", () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of html.matchAll(/(?:href="#|aria-(?:controls|labelledby)=")([^"]+)"/g)) {
    assert.ok(ids.includes(id), id);
  }
});

test("exported assets resolve on root GitHub Pages hosting", () => {
  assert.ok(!html.includes("/_next/image?"));
  for (const [, path] of html.matchAll(/(?:src|href)="(\/[^"?]+)/g)) {
    assert.ok(existsSync(join("out", path)), path);
  }
  const dir = "out/_next/static/chunks";
  for (const file of readdirSync(dir).filter(name => name.endsWith(".css"))) {
    const css = readFileSync(join(dir, file), "utf8");
    for (const [, path] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      if (path.startsWith("data:")) continue;
      assert.ok(existsSync(path.startsWith("/") ? join("out", path) : resolve(dir, path)), path);
    }
  }
  assert.ok(existsSync("out/social.png"));
});
