import fs from "node:fs";
import path from "node:path";
import { getPageSEO, INDEXABLE_ROUTES, sitemapXML } from "../src/data/metadata.js";
import { calculateExperience } from "../src/utils/experience.js";
import { renderPage } from "../dist-ssr/server-entry.js";
const dir = process.argv[2] || "dist";
const html = fs
  .readFileSync(path.join(dir, "index.html"), "utf8")
  .replace(
    '<html lang="en">',
    `<html lang="en" data-build-year="${new Date().getFullYear()}" data-build-experience="${calculateExperience().displayYears}">`,
  );
const escape = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const nav =
  '<nav aria-label="Portfolio"><a href="/">Home</a> · <a href="/projects">Projects</a> · <a href="/about">About</a> · <a href="/resume">Résumé</a> · <a href="/education">Education</a> · <a href="/contact">Contact</a></nav>';
function generate(route) {
  const name = route.slice(1) || "index";
  const seo = getPageSEO(route);
  const noindex = !seo.indexable;
  let page = html
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(seo.title)}</title>`)
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      () => `<link rel="canonical" href="${escape(seo.canonical)}" />`,
    );
  for (const [key, value] of Object.entries(seo.tags)) {
    const attribute = key.startsWith("og:") ? "property" : "name";
    const pattern = new RegExp(`<meta ${attribute}="${key}"\\s+content="[^"]*"\\s*\\/>`);
    if (!pattern.test(page)) throw new Error(`Missing metadata template: ${key}`);
    page = page.replace(pattern, () => `<meta ${attribute}="${key}" content="${escape(value)}" />`);
  }
  const schema = JSON.stringify(seo.schema).replace(/</g, "\\u003c");
  page = page.replace(
    /(<script id="route-structured-data" type="application\/ld\+json">)[\s\S]*?(<\/script>)/,
    (_, open, close) => open + schema + close,
  );
  if (!noindex || route === "/404") {
    // Discover React's image preload before the module scripts, without
    // duplicating the portrait URL or requesting it on unrelated routes.
    let markup = renderPage(route);
    const hint = markup.match(/^<link rel="preload" as="image" [^>]*>/)?.[0];
    if (hint) {
      page = page.replace('<meta name="theme-color"', () => hint + '\n  <meta name="theme-color"');
      markup = markup.slice(hint.length);
    }
    page = page.replace(
      /<div id="root" class="root">[\s\S]*?<\/div>/,
      () =>
        `<div id="root" class="root" data-prerender-route="${route}">${markup}</div>`,
    );
  } else
    page = page.replace(
      /<div id="root" class="root">[\s\S]*?<\/div>/,
      `<div id="root" class="root"><main style="max-width:760px;margin:4rem auto;padding:1.5rem;font-family:system-ui"><h1>${escape(seo.title.split(" | ")[0])}</h1><p>${escape(seo.tags.description)}</p>${nav}</main></div>`,
    );
  fs.writeFileSync(path.join(dir, `${name}.html`), page);
}
INDEXABLE_ROUTES.forEach(generate);
generate("/admin");
generate("/404");
fs.writeFileSync(path.join(dir, "sitemap.xml"), sitemapXML());
fs.copyFileSync("vercel.json", path.join(dir, "vercel.json"));
