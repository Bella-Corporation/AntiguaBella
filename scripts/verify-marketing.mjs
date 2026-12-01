// Checks the marketing build without a browser: node scripts/verify-marketing.mjs
// Needs esbuild, react and react-dom (installed with the project dependencies).
import { createRequire } from "node:module";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const require = createRequire(import.meta.url);
const esbuild = require("esbuild");
const root = path.resolve(import.meta.dirname, "..");
const out = mkdtempSync(path.join(tmpdir(), "mk-"));
let pass = 0, fail = 0;
const check = (name, ok, detail = "") => {
  ok ? pass++ : fail++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok || !detail ? "" : "  -> " + detail}`);
};
const nodePaths = (process.env.NODE_PATH ?? "").split(":").filter(Boolean);
const bundle = async (stdin, file, extra = {}) => {
  const outfile = path.join(out, file);
  await esbuild.build({ stdin: { contents: stdin, resolveDir: root, loader: "tsx" }, bundle: true,
    platform: "node", format: "cjs", jsx: "automatic", outfile, nodePaths, loader: { ".css": "empty" }, ...extra });
  return require(outfile);
};

// 1. Pages
const ssr = await bundle(`
  import { renderToStaticMarkup } from "react-dom/server";
  import App, { resolvePath, ListingAction } from "./src/marketing/MarketingApp";
  import { listings } from "./src/marketing/content";
  export const render = (p, h = "preview.example") => renderToStaticMarkup(<App path={p} host={h} />);
  export const action = (l) => renderToStaticMarkup(<ListingAction listing={l} />);
  export { listings, resolvePath };
`, "ssr.cjs");
const text = (h) => h.replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const routes = ["/", "/villas", "/privacy", "/terms", "/nope"];
const html = Object.fromEntries(routes.map((r) => [r, ssr.render(r)]));
const all = routes.map((r) => text(html[r])).join(" ");

for (const r of routes) check(`${r} has exactly one h1`, (html[r].match(/<h1/g) ?? []).length === 1);
check("unknown path shows not-found", text(html["/nope"]).includes("Page not found"));
check("object-property path is not-found", text(ssr.render("/constructor")).includes("Page not found"));

const banned = {
  "price or currency": /\$\s?\d|US\$|\bUSD\b|per night|\/ ?night|nightly rate|deposit/i,
  "alarm claim": /smoke|carbon|monoxide|detector|alarm/i,
  "sofa bed": /sofa ?bed|couch bed|sleeper/i,
  "indoor couch": /indoor couch/i,
  "unsupported feature": /yoga|open-air|private dining|infinity|salt ?water|chef|concierge-|charter|experience|massage|four-poster|canopy|(?<!en-)suite|alexa|high-speed|wheelchair|accessib|hair ?dryer/i,
  "old locality": /St\. John|Valley Church|St\. Mary/i,
  "direct booking or account": /inquiry|request a stay|sign in|log ?in|create (an )?account|add to bag|your bag|checkout now|pay now/i,
};
for (const [name, re] of Object.entries(banned)) {
  const hit = all.match(re);
  check(`no ${name} in rendered text`, !hit, hit && all.slice(Math.max(0, hit.index - 40), hit.index + 40));
}

const required = [
  "Jennings New Extension, just outside Jolly Harbour", "(not within it)",
  "three bedrooms and two bathrooms", "six bedrooms and four bathrooms",
  "1 king bed, 2 queen beds and 1 fold-out cot", "2 king beds, 4 queen beds and 2 fold-out cots",
  "Approved villa maximum: 8 overnight guests, excluding infants.",
  "Approved maximum: 16 overnight guests, excluding infants, with no more than 8 in either villa.",
  "Villa maximums are not Airbnb booking limits.",
  "The swimming pool is shared when the villas are rented separately.",
  "When your party rents both villas, the pool is private to your party.",
  "there are no bathtubs", "No dishwasher", "no tumble dryer for guest use",
  "no guarantee of speed or reliability", "3 feet at the shallow end and 6 feet at the deep end",
  "about a ten-minute walk", "Check-in is 4:00 p.m. and checkout is 10:00 a.m.",
  "no cameras inside either villa",
];
for (const s of required) check(`states: ${s}`, all.includes(s));
check("no walking time given for Hermitage", !/Hermitage[^.]*minute/i.test(all));

// 2. Booking links
const expected = { bella: "46730249", soleil: "24248006", both: "50937614" };
check("three listings", ssr.listings.length === 3);
check("all booking links are held", ssr.listings.every((l) => l.linkActive === false));
check("no airbnb link on any page", routes.every((r) => !/href="https?:\/\/(www\.)?airbnb/i.test(html[r])));
check("three held notices", (html["/villas"].match(/class="mk-held"/g) ?? []).length === 3);
for (const l of ssr.listings) {
  check(`${l.id} destination is listing ${expected[l.id]}`, l.airbnbUrl === `https://www.airbnb.com/rooms/${expected[l.id]}`);
  const on = ssr.action({ ...l, linkActive: true });
  check(`${l.id} released link renders correctly (simulated)`,
    on.includes(`href="${l.airbnbUrl}"`) && on.includes('rel="noopener noreferrer"') && on.includes('target="_blank"'));
}
check("preview banner off the live host", html["/"].includes("mk-preview"));
check("no preview banner on live host", !ssr.render("/", "www.antiguabella.com").includes("mk-preview"));

// 3. Retired routes
const retired = ["/stays", "/stays/antiguabella", "/request", "/request/confirmed", "/book", "/payment", "/bag", "/auth",
  "/reset-password", "/account", "/account/settings", "/support", "/blog", "/sitemap", "/experiences", "/charters", "/concierge"];
const vercel = JSON.parse(readFileSync(path.join(root, "vercel.json"), "utf8"));
const toRe = (s) => new RegExp("^" + s.replace("/:path*", "(/.*)?") + "$");
for (const r of retired) {
  const rule = vercel.redirects.find((x) => toRe(x.source).test(r));
  check(`${r} redirects to /villas (temporary)`, !!rule && rule.destination === "/villas" && rule.permanent === false
    && ssr.resolvePath(r) === "/villas");
}
check("no redirect captures kept pages or sitemap.xml",
  ["/", "/villas", "/privacy", "/terms", "/sitemap.xml"].every((p) => !vercel.redirects.some((x) => toRe(x.source).test(p))));

// 4. Server functions refuse by default and touch no provider
const stub = { name: "stubs", setup(b) {
  b.onResolve({ filter: /^(stripe|resend|@supabase\/supabase-js)$/ }, (a) => ({ path: a.path, namespace: "stub" }));
  b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ loader: "js", contents:
    `const hit=()=>{globalThis.__provider=(globalThis.__provider||0)+1; throw new Error("provider used")};
     class C{constructor(){hit()}} export default C; export { C as Resend, hit as createClient, C as SupabaseClient };` }));
} };
const keys = ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "VITE_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "OWNER_EMAIL", "RESEND_API_KEY"];
keys.forEach((k) => (process.env[k] = "test-placeholder"));
for (const name of ["checkout", "create-payment-intent", "notify", "stripe-webhook"]) {
  const mod = await bundle(`export { default } from "./api/${name}";`, `${name}.cjs`, { plugins: [stub] });
  for (const flag of [undefined, "", "false", "TRUE", "1"]) {
    if (flag === undefined) delete process.env.DIRECT_BOOKING_ENABLED; else process.env.DIRECT_BOOKING_ENABLED = flag;
    for (const method of ["GET", "POST"]) {
      globalThis.__provider = 0;
      let code; const res = { status(c) { code = c; return this; }, json() { return this; } };
      await mod.default({ method, body: {}, headers: {} }, res);
      check(`api/${name} ${method} flag=${JSON.stringify(flag)} -> 410, no provider`, code === 410 && !globalThis.__provider, `got ${code}`);
    }
  }
}

// 5. Default build leaves the full application out (esbuild approximation of the Vite build)
const built = await esbuild.build({ entryPoints: [path.join(root, "src/main.tsx")], bundle: true, minify: true, write: false,
  format: "esm", splitting: true, outdir: path.join(out, "web"), metafile: true, jsx: "automatic", nodePaths,
  define: { "import.meta.env.VITE_SITE_MODE": "undefined", "process.env.NODE_ENV": '"production"' },
  loader: { ".css": "empty" } });
const inputs = Object.keys(built.metafile.inputs).filter((f) => f.includes("src/"));
console.log("      source files in default build:", inputs.map((f) => f.slice(f.indexOf("src/"))).join(", "));
check("default build holds only main + marketing files", inputs.every((f) => /src\/(main\.tsx|marketing\/)/.test(f)));
const js = built.outputFiles.map((f) => f.text).join("");
check("default build has no Stripe, Supabase or API calls", !/supabase|stripe|\/api\/(checkout|create-payment|notify)/i.test(js));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
