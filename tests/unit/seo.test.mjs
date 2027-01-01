import { test } from "node:test";
import assert from "node:assert/strict";
import { getPageSEO, INDEXABLE_ROUTES, SITE, sitemapXML } from "../../src/data/metadata.js";

test("all published pages use distinct canonical URLs, titles and a matching sitemap", () => {
  const urls = INDEXABLE_ROUTES.map(route => getPageSEO(route).canonical);
  const titles = INDEXABLE_ROUTES.map(route => getPageSEO(route).title);
  assert.equal(new Set(urls).size, INDEXABLE_ROUTES.length);
  assert.equal(new Set(titles).size, INDEXABLE_ROUTES.length);
  const entries = [...sitemapXML().matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(entries, urls);
  for (const route of INDEXABLE_ROUTES) {
    const seo = getPageSEO(route);
    assert.equal(seo.indexable, true);
    assert.equal(seo.tags["og:url"], seo.canonical);
    assert.equal(seo.tags["og:image"], seo.tags["twitter:image"]);
    assert.ok(seo.tags["og:image:alt"]);
    assert.equal(seo.schema["@graph"].find(node => node["@type"] === "Person")["@id"], SITE + "/#person");
  }
  assert.equal(getPageSEO("/home").canonical, SITE + "/");
  assert.equal(getPageSEO("/about/").canonical, SITE + "/about");
  for (const route of ["/admin", "/admin/dashboard", "/missing"]) {
    const seo = getPageSEO(route);
    assert.equal(seo.indexable, false);
    assert.equal(seo.tags.robots, "noindex, follow");
    assert.equal(seo.schema, null);
    assert.ok(!entries.includes(seo.canonical));
  }
});

test("profile and case study pages have linked entity markup and bespoke images", () => {
  for (const route of ["/about", "/recruiter"]) {
    const page = getPageSEO(route).schema["@graph"].find(node => node["@type"] === "ProfilePage");
    assert.equal(page.mainEntity["@id"], SITE + "/#person");
  }
  for (const route of ["/api-access", "/live-streaming"]) {
    const seo = getPageSEO(route);
    const article = seo.schema["@graph"].find(node => node["@type"] === "Article");
    assert.equal(article.author["@id"], SITE + "/#person");
    assert.equal(article.url, seo.canonical);
    assert.equal(article.image, seo.tags["og:image"]);
    assert.equal(seo.tags["og:type"], "article");
  }
  const images = ["/api-access", "/live-streaming", "/recruiter"].map(route => getPageSEO(route).image);
  assert.equal(new Set(images).size, 3);
  assert.ok(images.every(image => image.startsWith(SITE + "/social/")));
});
