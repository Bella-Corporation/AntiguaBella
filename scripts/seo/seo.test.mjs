// Run with: npm run test:seo   (node --test scripts/seo)
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, cpSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { prerender } from "./prerender.mjs";
import { runChecks, FORBIDDEN_CLAIMS } from "./check.mjs";
import { buildSchema, buildSitemap, buildRobots, outputFileFor } from "./lib.mjs";
import { PAGES, PROPERTY, APP_ONLY_ROUTES, getPage, absoluteUrl } from "../../src/seo/site-data.mjs";

const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));

function fixtureDist() {
  const dir = mkdtempSync(join(tmpdir(), "seo-dist-"));
  cpSync(join(ROOT, "public"), dir, { recursive: true });
  const html = readFileSync(join(ROOT, "index.html"), "utf8").replace(
    '<script type="module" src="/src/main.tsx"></script>',
    '<script type="module" crossorigin src="/assets/index-test.js"></script>',
  );
  writeFileSync(join(dir, "index.html"), html);
  return dir;
}

test("registry: property facts match Property Master v1.2", () => {
  assert.equal(PROPERTY.perVilla.maxGuests, 7);
  assert.equal(PROPERTY.combined.maxGuests, 14);
  assert.equal(PROPERTY.perVilla.bedrooms, 3);
  assert.equal(PROPERTY.perVilla.bathrooms, 2);
  assert.equal(PROPERTY.combined.bedrooms, 6);
});

test("registry: unique paths, titles and descriptions", () => {
  for (const key of ["path", "title", "description"]) {
    const values = PAGES.map((p) => p[key]);
    assert.equal(new Set(values).size, values.length, `duplicate ${key}`);
  }
});

test("registry: page copy contains no forbidden claims", () => {
  for (const page of PAGES) {
    const text = JSON.stringify(page);
    for (const { re, why } of FORBIDDEN_CLAIMS) assert.ok(!re.test(text), `${page.path}: ${why}`);
  }
});

test("schema: VacationRental occupancy and JSON validity", () => {
  const villa = buildSchema(getPage("/stays/antiguabella"));
  const rental = villa["@graph"].find((n) => n["@type"] === "VacationRental");
  assert.equal(rental.containsPlace.occupancy.maxValue, 7);
  const both = buildSchema(getPage("/stays/both-villas"));
  const combined = both["@graph"].find((n) => n["@type"] === "VacationRental");
  assert.equal(combined.containsPlace.occupancy.maxValue, 14);
  assert.doesNotThrow(() => JSON.parse(JSON.stringify(villa)));
});

test("schema: FAQ page carries every question", () => {
  const page = getPage("/faq");
  const faq = buildSchema(page)["@graph"].find((n) => n["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, page.faq.length);
});

test("sitemap and robots", () => {
  const xml = buildSitemap(PAGES, "2026-01-01");
  for (const p of PAGES) assert.ok(xml.includes(`<loc>${absoluteUrl(p.path)}</loc>`));
  for (const r of APP_ONLY_ROUTES) assert.ok(!xml.includes(`<loc>${absoluteUrl(r)}</loc>`));
  assert.match(buildRobots(), /^Sitemap: https:\/\/antiguabella\.com\/sitemap\.xml$/m);
  assert.match(buildRobots(), /^Disallow: \/api\/$/m);
});

test("outputFileFor maps routes to static files", () => {
  assert.equal(outputFileFor("/"), "index.html");
  assert.equal(outputFileFor("/stays/antiguabella"), "stays/antiguabella/index.html");
});

test("prerender + full check on a fixture build passes", () => {
  const dist = fixtureDist();
  try {
    prerender(dist);
    for (const p of PAGES) assert.ok(existsSync(join(dist, outputFileFor(p.path))), p.path);
    const { errors } = runChecks({ distDir: dist });
    assert.deepEqual(errors, []);

    const home = readFileSync(join(dist, "index.html"), "utf8");
    assert.equal((home.match(/<title>/g) ?? []).length, 1, "single title");
    assert.ok(home.includes('/assets/index-test.js'), "app bundle preserved");
    assert.ok(home.includes("data-seo-prerender"), "crawlable body present");

    const notFound = readFileSync(join(dist, "404.html"), "utf8");
    assert.match(notFound, /noindex/);
    assert.ok(!/rel="canonical"/.test(notFound));
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
});

test("prerender is idempotent (running twice does not duplicate tags)", () => {
  const dist = fixtureDist();
  try {
    prerender(dist);
    prerender(dist);
    const html = readFileSync(join(dist, "faq/index.html"), "utf8");
    assert.equal((html.match(/<title>/g) ?? []).length, 1);
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
    assert.equal((html.match(/data-seo-prerender/g) ?? []).length, 2); // style selector + div
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
});

test("checker catches a soft-404 catch-all and wrong occupancy", () => {
  const root = mkdtempSync(join(tmpdir(), "seo-src-"));
  try {
    cpSync(ROOT, root, {
      recursive: true,
      filter: (src) => !/node_modules|\.git$|\/\.git\/|\/public\/media/.test(src),
    });
    const vercelPath = join(root, "vercel.json");
    const v = JSON.parse(readFileSync(vercelPath, "utf8"));
    v.rewrites.push({ source: "/((?!api/).*)", destination: "/index.html" });
    writeFileSync(vercelPath, JSON.stringify(v));
    const listings = join(root, "src/data/listings.ts");
    writeFileSync(listings, readFileSync(listings, "utf8").replace("maxGuests: 7,", "maxGuests: 8,"));
    const { errors } = runChecks({ root });
    assert.ok(errors.some((e) => e.includes("soft 404")), "soft-404 detected");
    assert.ok(errors.some((e) => e.includes("maxGuests 8")), "occupancy drift detected");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
