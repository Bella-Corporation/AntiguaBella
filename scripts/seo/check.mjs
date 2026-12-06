#!/usr/bin/env node
/**
 * SEO regression checks for AntiguaBella. Dependency-free (Node 18+).
 *
 *   node scripts/seo/check.mjs            source checks only (routes, redirects, property facts)
 *   node scripts/seo/check.mjs dist       source checks + built-output checks (run after prerender)
 *
 * Exit code 1 on any error. Set SEO_CHECK_WARN_ONLY=1 to report errors without failing
 * (emergency use only — e.g. to ship an urgent unrelated fix).
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { PAGES, APP_ONLY_ROUTES, REDIRECTS, ALIAS_REWRITES, PROPERTY, VILLAS, absoluteUrl } from "../../src/seo/site-data.mjs";
import { outputFileFor } from "./lib.mjs";

const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));

export function runChecks({ distDir = null, root = ROOT } = {}) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  const warn = (m) => warnings.push(m);
  const read = (rel) => readFileSync(join(root, rel), "utf8");

  // ---------- registry sanity ----------
  const paths = PAGES.map((p) => p.path);
  if (new Set(paths).size !== paths.length) err("Duplicate page paths in site-data.mjs");
  const titles = PAGES.map((p) => p.title);
  if (new Set(titles).size !== titles.length) err("Duplicate page titles in site-data.mjs");
  const descs = PAGES.map((p) => p.description);
  if (new Set(descs).size !== descs.length) err("Duplicate meta descriptions in site-data.mjs");
  for (const p of PAGES) {
    if (!p.title?.trim()) err(`${p.path}: missing title`);
    if (!p.description?.trim()) err(`${p.path}: missing meta description`);
    if (!p.h1?.trim()) err(`${p.path}: missing H1`);
    if (p.title.length > 90) warn(`${p.path}: title is ${p.title.length} chars (search results show ~60)`);
    if (p.description.length < 50 || p.description.length > 175)
      warn(`${p.path}: description is ${p.description.length} chars (aim for 50–160)`);
  }

  // ---------- routes: every App.tsx route is indexable, app-only or redirected ----------
  const app = read("src/App.tsx");
  const routePaths = [...app.matchAll(/^(?!\s*\{?\s*\/\*)\s*<Route[\s\S]*?path="([^"]+)"/gm)].map((m) => m[1]);
  const covered = new Set([...paths, ...APP_ONLY_ROUTES, ...REDIRECTS.map((r) => r.source), "*"]);
  for (const r of routePaths) {
    if (r === "/stays/:villaId") continue; // concrete villa pages are in PAGES
    if (!covered.has(r)) err(`Route "${r}" in src/App.tsx is not in PAGES, APP_ONLY_ROUTES or REDIRECTS (src/seo/site-data.mjs)`);
  }
  for (const p of PAGES.filter((p) => p.render === "content")) {
    if (!routePaths.includes(p.path)) err(`Content page ${p.path} has no <Route> in src/App.tsx`);
  }

  // ---------- vercel.json mirrors routing ----------
  const vercel = JSON.parse(read("vercel.json"));
  const rewrites = new Map((vercel.rewrites ?? []).map((r) => [r.source, r.destination]));
  for (const route of APP_ONLY_ROUTES) {
    if (rewrites.get(route) !== "/_app.html") err(`vercel.json: missing rewrite ${route} → /_app.html`);
  }
  for (const [source] of rewrites) {
    if (/\(\.\*\)|\/:path\*|\(\(\?!/.test(source)) err(`vercel.json: catch-all rewrite "${source}" turns every unknown URL into HTTP 200 (soft 404)`);
  }
  for (const a of ALIAS_REWRITES) {
    if (rewrites.get(a.source) !== a.destination) err(`vercel.json: missing alias rewrite ${a.source} → ${a.destination}`);
  }
  const redirects = new Map((vercel.redirects ?? []).map((r) => [r.source, r]));
  for (const r of REDIRECTS) {
    const v = redirects.get(r.source);
    if (!v || v.destination !== r.destination || v.permanent !== true) err(`vercel.json: missing permanent redirect ${r.source} → ${r.destination}`);
  }

  // ---------- property facts (Property Master v1.2) ----------
  checkPropertyFacts({ root, read, err, warn });

  // ---------- built output ----------
  if (distDir) checkDist({ dist: resolve(root, distDir), err, warn });

  return { errors, warnings };
}

function walk(dir, exts, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, exts, out);
    else if (exts.includes(extname(name))) out.push(full);
  }
  return out;
}

/** Phrases that contradict Property Master v1.2 or are unsupported claims. */
export const FORBIDDEN_CLAIMS = [
  { re: /\b8 per villa\b|\b16 for both\b|\bmax(imum)? 16\b|\b16 guests\b|\bsleeps 8\b|maximum: 8 overnight/i, why: "occupancy is 7 per villa / 14 combined" },
  { re: /\bbeachfront\b|steps (from|to) the beach|on the beach\b/i, why: "the nearest beach is about a ten-minute walk" },
  { re: /\bprivate pool\b/i, why: "the pool is shared; private only when one party rents both villas" },
  { re: /\bgated\b/i, why: "Property Master says 'fully fenced', not gated" },
  { re: /wheelchair[- ]accessible|\bADA\b/i, why: "accessibility is not verified" },
  { re: /\b5-star\b|five-star|spa-like/i, why: "unsupported marketing claim" },
  { re: /\bdishwasher included\b|\btumble dryer for guests\b/i, why: "no dishwasher; dryer is not a guest amenity" },
];

function checkPropertyFacts({ root, read, err }) {
  const files = [...walk(join(root, "src"), [".ts", ".tsx", ".mjs"]), join(root, "index.html")].filter(
    (f) => !/\.test\.|\/test\/|site-data\.d\.mts$/.test(f) && !/\/seo\/site-data\.mjs$/.test(f),
  );
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    // Only villa copy matters; skip disabled experience/charter content blocks.
    const lines = text.split("\n");
    lines.forEach((line, i) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
      for (const { re, why } of FORBIDDEN_CLAIMS) {
        if (re.test(line)) err(`${file.replace(root + "/", "")}:${i + 1}: "${line.trim().slice(0, 90)}" — ${why}`);
      }
    });
  }

  // listings.ts villa numbers
  const listings = read("src/data/listings.ts");
  for (const v of VILLAS) {
    const block = listings.split(/\n  \{\n/).find((b) => b.includes(`slug: "${v.slug}"`));
    if (!block) {
      err(`src/data/listings.ts: no listing with slug "${v.slug}"`);
      continue;
    }
    const num = (k) => Number((block.match(new RegExp(`\\b${k}:\\s*(\\d+)`)) ?? [])[1]);
    if (num("maxGuests") !== PROPERTY.perVilla.maxGuests) err(`listings.ts ${v.slug}: maxGuests ${num("maxGuests")} ≠ ${PROPERTY.perVilla.maxGuests}`);
    if (num("bedrooms") !== PROPERTY.perVilla.bedrooms) err(`listings.ts ${v.slug}: bedrooms ≠ ${PROPERTY.perVilla.bedrooms}`);
    if (num("bathrooms") !== PROPERTY.perVilla.bathrooms) err(`listings.ts ${v.slug}: bathrooms ≠ ${PROPERTY.perVilla.bathrooms}`);
  }

  // inquiry form caps
  const request = read("src/pages/Request.tsx");
  const cap = (id) => Number((request.match(new RegExp(`id:\\s*"${id}"[^}]*maxGuests:\\s*(\\d+)`)) ?? [])[1]);
  if (cap("AntiguaBella") !== PROPERTY.perVilla.maxGuests) err(`Request.tsx: AntiguaBella cap ${cap("AntiguaBella")} ≠ ${PROPERTY.perVilla.maxGuests}`);
  if (cap("AntiguaSoleil") !== PROPERTY.perVilla.maxGuests) err(`Request.tsx: AntiguaSoleil cap ${cap("AntiguaSoleil")} ≠ ${PROPERTY.perVilla.maxGuests}`);
  if (cap("BothVillas") !== PROPERTY.combined.maxGuests) err(`Request.tsx: BothVillas cap ${cap("BothVillas")} ≠ ${PROPERTY.combined.maxGuests}`);
}

function attr(html, re) {
  const m = html.match(re);
  return m ? m[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"') : null;
}

function checkDist({ dist, err, warn }) {
  if (!existsSync(dist)) {
    err(`Build output ${dist} not found`);
    return;
  }
  const knownPaths = new Set([...PAGES.map((p) => p.path), ...APP_ONLY_ROUTES, ...REDIRECTS.map((r) => r.source), ...ALIAS_REWRITES.map((a) => a.source)]);
  const seenTitles = new Map();

  for (const page of PAGES) {
    const file = join(dist, outputFileFor(page.path));
    if (!existsSync(file)) {
      err(`${page.path}: pre-rendered file ${outputFileFor(page.path)} missing`);
      continue;
    }
    const html = readFileSync(file, "utf8");
    const title = attr(html, /<title>([^<]*)<\/title>/);
    if ((html.match(/<title>/g) ?? []).length !== 1) err(`${page.path}: expected exactly one <title>`);
    if (!title) err(`${page.path}: no <title>`);
    else if (seenTitles.has(title)) err(`${page.path}: title duplicates ${seenTitles.get(title)}`);
    else seenTitles.set(title, page.path);
    if ((html.match(/<meta name="description"/g) ?? []).length !== 1) err(`${page.path}: expected exactly one meta description`);
    const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/);
    if (canonical !== absoluteUrl(page.path)) err(`${page.path}: canonical is ${canonical}, expected ${absoluteUrl(page.path)}`);
    if (!/<meta name="robots" content="index, follow/.test(html)) err(`${page.path}: not marked indexable`);
    if (attr(html, /<meta property="og:url" content="([^"]+)"/) !== absoluteUrl(page.path)) err(`${page.path}: og:url mismatch`);

    const rootHtml = html.slice(html.indexOf('<div id="root">'));
    const h1s = (rootHtml.match(/<h1[\s>]/g) ?? []).length;
    if (h1s !== 1) err(`${page.path}: static HTML has ${h1s} <h1> elements (expected 1)`);
    const words = rootHtml.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    if (page.render === "content" && words < 120) warn(`${page.path}: only ${words} words of static content`);

    // JSON-LD
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      let data;
      try {
        data = JSON.parse(m[1]);
      } catch (e) {
        err(`${page.path}: JSON-LD does not parse (${e.message})`);
        continue;
      }
      if (data["@context"] !== "https://schema.org") err(`${page.path}: JSON-LD @context must be https://schema.org`);
      for (const node of data["@graph"] ?? []) {
        if (!node["@type"]) err(`${page.path}: JSON-LD node without @type`);
        if (node["@type"] === "VacationRental") {
          const max = node.containsPlace?.occupancy?.maxValue;
          const expected = node.identifier === "both-villas" ? PROPERTY.combined.maxGuests : PROPERTY.perVilla.maxGuests;
          if (max !== expected) err(`${page.path}: VacationRental occupancy ${max} ≠ ${expected}`);
          for (const img of node.image ?? []) {
            const rel = img.replace(/^https?:\/\/[^/]+/, "");
            if (!existsSync(join(dist, rel))) err(`${page.path}: JSON-LD image ${rel} not found in build`);
          }
        }
      }
    }
    if ((page.schema ?? []).length && !html.includes("application/ld+json")) err(`${page.path}: expected JSON-LD`);

    // og:image exists
    const og = attr(html, /<meta property="og:image" content="([^"]+)"/);
    if (!og) err(`${page.path}: missing og:image`);
    else if (!existsSync(join(dist, og.replace(/^https?:\/\/[^/]+/, "")))) err(`${page.path}: og:image ${og} not in build`);

    // internal links
    for (const m of rootHtml.matchAll(/<a href="([^"]+)"/g)) {
      const href = m[1].replace(/&amp;/g, "&");
      if (/^(mailto:|tel:|https?:)/.test(href)) continue;
      const path = href.split(/[?#]/)[0] || "/";
      if (!knownPaths.has(path) && !existsSync(join(dist, path))) err(`${page.path}: broken internal link ${href}`);
    }
  }

  for (const [file, label] of [
    ["404.html", "404 page"],
    ["_app.html", "app shell"],
  ]) {
    const p = join(dist, file);
    if (!existsSync(p)) {
      err(`${label} ${file} missing`);
      continue;
    }
    const html = readFileSync(p, "utf8");
    if (!/<meta name="robots" content="noindex/.test(html)) err(`${file}: must be noindex`);
    if (/rel="canonical"/.test(html)) err(`${file}: must not declare a canonical URL`);
  }

  // sitemap
  const sm = join(dist, "sitemap.xml");
  if (!existsSync(sm)) err("sitemap.xml missing");
  else {
    const xml = readFileSync(sm, "utf8");
    if (!xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) err("sitemap.xml: missing XML declaration");
    if (!/<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/.test(xml)) err("sitemap.xml: missing urlset namespace");
    const opens = (xml.match(/<url>/g) ?? []).length;
    const closes = (xml.match(/<\/url>/g) ?? []).length;
    if (opens !== closes) err("sitemap.xml: unbalanced <url> tags");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const expected = PAGES.map((p) => absoluteUrl(p.path));
    for (const u of expected) if (!locs.includes(u)) err(`sitemap.xml: missing ${u}`);
    for (const u of locs) if (!expected.includes(u)) err(`sitemap.xml: unexpected ${u}`);
    for (const r of APP_ONLY_ROUTES) if (locs.includes(absoluteUrl(r))) err(`sitemap.xml: lists noindex route ${r}`);
  }

  const robots = join(dist, "robots.txt");
  if (!existsSync(robots)) err("robots.txt missing");
  else if (!/^Sitemap: https:\/\/antiguabella\.com\/sitemap\.xml$/m.test(readFileSync(robots, "utf8"))) err("robots.txt: missing Sitemap line");
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const { errors, warnings } = runChecks({ distDir: process.argv[2] ?? null });
  for (const w of warnings) console.warn(`[seo:check] warning: ${w}`);
  for (const e of errors) console.error(`[seo:check] ERROR: ${e}`);
  console.log(`[seo:check] ${errors.length} error(s), ${warnings.length} warning(s)`);
  if (errors.length && process.env.SEO_CHECK_WARN_ONLY !== "1") process.exit(1);
}
