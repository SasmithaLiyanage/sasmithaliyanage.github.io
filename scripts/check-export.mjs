import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import test from "node:test";

const html = readFileSync("out/index.html", "utf8").split("</body>")[0]
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");

test("the static page contains the full portfolio before hydration", () => {
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  const articles = html.match(/<article\b.*?<\/article>/gs) ?? [];
  assert.equal(articles.length, 10);
  const privateProjects = articles.filter(article => article.includes("Private repository"));
  assert.equal(privateProjects.length, 6);
  assert(privateProjects.some(article => article.includes("Maths LMS")));
  for (const article of privateProjects) assert(!article.includes("github.com"));
  const groups = [...html.matchAll(/<div class="tech-group"[^>]*>(.*?)<\/div>/gs)];
  assert.equal(groups.length, 5);
  const names = groups.flatMap(([, group]) => [...group.matchAll(/<\/svg>([^<]+)<\/span>/g)].map(match => match[1]));
  assert.equal(new Set(names).size, 26);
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
