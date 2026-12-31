import { test, expect } from "@playwright/test";

test("the home page prioritizes one portrait and reuses the shared runtime", async ({page}) => {
  const images = [], runtime = [], errors = [];
  page.on("request", req => {
    const url = new URL(req.url()).pathname;
    if (url === "/cyber/aamir-right.webp") images.push(url);
    if (/\/framework-.*\.js$/.test(url)) runtime.push(url);
  });
  page.on("pageerror", err => errors.push(err.message));
  await page.addInitScript(() => sessionStorage.setItem("portfolio:retryAfter",String(Date.now()+60000)));
  await page.goto("/");
  await expect(page.locator('head link[rel="preload"][as="image"]')).toHaveAttribute("href", "/cyber/aamir-right.webp");
  await expect(page.locator('head link[rel="modulepreload"][href*="/framework-"]')).toHaveCount(1);
  await expect(page.locator(".p-orbit-slot")).toHaveAttribute("data-orbit", /fallback|webgl/);
  await page.getByRole("navigation", {name:"Primary",exact:true}).getByRole("link",{name:"About"}).click();
  await expect(page).toHaveURL(/\/about$/);
  expect(images).toHaveLength(1);
  expect(runtime).toHaveLength(1);
  await page.reload();
  await expect(page.locator('link[href="/cyber/aamir-right.webp"]')).toHaveCount(0);
  expect(images).toHaveLength(1);
  expect(errors).toEqual([]);
});
