import fs from "node:fs";
import path from "node:path";
import { META, SITE } from "../src/data/metadata.js";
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
function generate(route, meta, noindex = false) {
  const name = route.slice(1) || "index";
  const canonical = SITE + (noindex ? "/" : route);
  let page = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace(
      /<meta name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escape(meta.description)}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonical}" />`,
    )
    .replace(
      /(<meta property="og:(?:title|description|url)"\s+content=")[^"]*("\s*\/>)/g,
      (full, start, end) =>
        start +
        escape(
          start.includes("og:title")
            ? meta.title
            : start.includes("og:description")
              ? meta.description
              : canonical,
        ) +
        end,
    )
    .replace(
      /(<meta name="twitter:(?:title|description)"\s+content=")[^"]*("\s*\/>)/g,
      (full, start, end) =>
        start +
        escape(
          start.includes("twitter:title") ? meta.title : meta.description,
        ) +
        end,
    );
  if (noindex)
    page = page.replace(
      /<meta name="robots" content="[^"]*"\s*\/>/,
      '<meta name="robots" content="noindex, follow" />',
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
      `<div id="root" class="root"><main style="max-width:760px;margin:4rem auto;padding:1.5rem;font-family:system-ui"><h1>${escape(meta.title.split(" | ")[0])}</h1><p>${escape(meta.description)}</p>${nav}</main></div>`,
    );
  fs.writeFileSync(path.join(dir, `${name}.html`), page);
}
Object.entries(META).forEach(([route, meta]) => generate(route, meta));
generate(
  "/admin",
  { title: "Portfolio Admin", description: "Private portfolio management." },
  true,
);
generate(
  "/404",
  {
    title: "Page not found | Aamir Saleem Lone",
    description: "This page does not exist.",
  },
  true,
);
fs.copyFileSync("vercel.json", path.join(dir, "vercel.json"));
