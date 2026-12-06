#!/usr/bin/env node
/**
 * Build-time pre-rendering for AntiguaBella (runs after `vite build`).
 *
 * For every page in src/seo/site-data.mjs it writes dist/<path>/index.html containing:
 *   - the page's own <title>, description, canonical, robots, Open Graph/Twitter tags and JSON-LD
 *   - crawlable static HTML (H1, copy, links) inside #root, replaced by React on mount
 * It also writes dist/_app.html (noindex shell for client-only routes), dist/404.html,
 * dist/sitemap.xml and dist/robots.txt.
 *
 * Dependency-free (Node 18+). Usage: node scripts/seo/prerender.mjs [distDir]
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PAGES } from "../../src/seo/site-data.mjs";
import { MARKER_START, MARKER_END, buildHead, buildBody, buildSitemap, buildRobots, outputFileFor } from "./lib.mjs";

const HIDE_WHEN_JS =
  `    <script>document.documentElement.classList.add("js")</script>\n` +
  `    <style>.js [data-seo-prerender]{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%);white-space:nowrap;border:0}</style>`;

/** If a bundler ever strips the HTML comment markers, rebuild them around the SEO tags. */
export function ensureMarkers(template) {
  if (template.includes(MARKER_START) && template.includes(MARKER_END)) return template;
  const seoTag =
    /\s*<(title>[\s\S]*?<\/title|meta\s+(name|property)="(description|robots|og:[^"]+|twitter:[^"]+)"[^>]*|link\s+rel="canonical"[^>]*)>/g;
  const stripped = template.replace(seoTag, "");
  if (!stripped.includes("</head>")) throw new Error("index.html has no </head>");
  return stripped.replace("</head>", `    ${MARKER_START}\n    ${MARKER_END}\n  </head>`);
}

/** Empty #root again if a previous prerender filled it, so re-running the script is safe. */
export function emptyRoot(html) {
  const open = '<div id="root">';
  const i = html.indexOf(open);
  if (i === -1 || html.startsWith('<div id="root"></div>', i)) return html;
  const after = i + open.length;
  if (!html.startsWith("<div class=\"seo-prerender\"", after)) return html;
  const stop = html.slice(after).search(/<script|<\/body>/);
  if (stop === -1) return html;
  const close = html.lastIndexOf("</div>", after + stop);
  return html.slice(0, after) + "</div>" + html.slice(close + "</div>".length);
}

export function renderDocument(rawTemplate, page, { noindex = false, body = true } = {}) {
  const template = ensureMarkers(rawTemplate);
  const start = template.indexOf(MARKER_START);
  const end = template.indexOf(MARKER_END);
  if (start === -1 || end === -1 || end < start) {
    throw new Error(`index.html is missing the ${MARKER_START} … ${MARKER_END} block`);
  }
  let html =
    template.slice(0, start + MARKER_START.length) +
    "\n" +
    buildHead(page, { noindex }) +
    "\n" +
    HIDE_WHEN_JS +
    "\n    " +
    template.slice(end);
  html = emptyRoot(html);
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error('index.html is missing <div id="root"></div>');
  if (body) html = html.replace(root, `<div id="root">${buildBody(page)}</div>`);
  return html;
}

export function prerender(distDir) {
  const dist = resolve(distDir);
  const template = readFileSync(join(dist, "index.html"), "utf8");
  const written = [];
  const write = (rel, content) => {
    const file = join(dist, rel);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
    written.push(rel);
  };

  // Client-only routes (inquiry form, account, auth): shell without static content, noindex.
  write(
    "_app.html",
    renderDocument(
      template,
      { path: "/request", title: "AntiguaBella", description: "AntiguaBella and AntiguaSoleil villas, Antigua.", h1: "", sections: [], links: [] },
      { noindex: true, body: false },
    ),
  );

  for (const page of PAGES) write(outputFileFor(page.path), renderDocument(template, page));

  // Served by Vercel with HTTP 404 for any unmatched path; React still renders its NotFound view.
  write(
    "404.html",
    renderDocument(
      template,
      {
        path: "/404",
        title: "Page Not Found — AntiguaBella",
        description: "This page does not exist. Browse the AntiguaBella and AntiguaSoleil villas instead.",
        h1: "Page not found",
        sections: [{ paragraphs: ["The page you were looking for does not exist."] }],
        links: [
          { href: "/", label: "Home" },
          { href: "/stays", label: "The villas" },
          { href: "/request", label: "Send an inquiry" },
        ],
      },
      { noindex: true },
    ),
  );

  write("sitemap.xml", buildSitemap(PAGES));
  write("robots.txt", buildRobots());
  return written;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const out = prerender(process.argv[2] ?? "dist");
  console.log(`[seo:prerender] wrote ${out.length} files: ${out.join(", ")}`);
}
