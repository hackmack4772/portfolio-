import { test, expect } from "@playwright/test";
import { INDEXABLE_ROUTES, getPageSEO, SITE, sitemapXML } from "../../src/data/metadata.js";

test("prerendered metadata, structured data, sitemap and preview images agree", async ({ request }) => {
  for (const route of INDEXABLE_ROUTES) {
    const response = await request.get(route);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const seo = getPageSEO(route);
    expect(html).toContain(`href="${seo.canonical}"`);
    expect(html).toContain(`property="og:image" content="${seo.image}"`);
    const script = html.match(/<script id="route-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(script).not.toBeNull();
    expect(JSON.parse(script[1])).toEqual(seo.schema);
  }
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toBe(sitemapXML());
  for (const route of ["/api-access", "/live-streaming", "/recruiter"]) {
    const image = await request.get(new URL(getPageSEO(route).image).pathname);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toContain("image/jpeg");
    expect((await image.body()).length).toBeGreaterThan(1000);
  }
  const notFound = await request.get("/seo-unknown-url");
  expect(notFound.status()).toBe(404);
  expect(await notFound.text()).toContain('name="robots" content="noindex, follow"');
  const admin = await request.get("/admin");
  expect(await admin.text()).toContain('name="robots" content="noindex, follow"');
});

test("client navigation updates route-specific social previews and structured data", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("portfolio:retryAfter", String(Date.now() + 60_000)));
  await page.goto("/about");
  await page.getByRole("link", { name: "Recruiter overview" }).click();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", SITE + "/social/recruiter.jpg");
  await expect(page.locator('meta[name="twitter:image:alt"]')).toHaveAttribute("content", getPageSEO("/recruiter").tags["twitter:image:alt"]);
  await page.getByRole("link", { name: "Read the access control case study" }).click();
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", SITE + "/api-access");
  await expect.poll(async () => JSON.parse(await page.locator("#route-structured-data").textContent())["@graph"].some(node => node["@type"] === "Article")).toBe(true);
});
