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

test("mobile chapter tracking reuses positions and adapts to a taller section", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(".p-lens")).toBeVisible();
  const reads = await page.evaluate(async () => {
    const work = document.getElementById("work");
    const rect = work.getBoundingClientRect;
    let count = 0;
    work.getBoundingClientRect = function() {
      count++;
      return rect.call(this);
    };
    try {
      for (let i=1; i<=30; i++) {
        window.scrollTo(0,i*8);
        await new Promise(requestAnimationFrame);
      }
      return count;
    } finally {
      delete work.getBoundingClientRect;
    }
  });
  expect(reads).toBeLessThan(10);
  const active = page.locator(".p-chapters [aria-current]");
  await page.evaluate(() => document.getElementById("lab").scrollIntoView({behavior:"instant"}));
  await expect(active).toHaveText("Lab");
  await page.evaluate(() => {
    document.documentElement.style.overflowAnchor = "none";
    document.getElementById("work").style.paddingBottom = "150vh";
  });
  await expect(active).toHaveText("Work");
});
