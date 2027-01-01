import { test, expect } from "@playwright/test";

for (const reducedMotion of ["reduce", "no-preference"]) {
  test(`refresh badge is non-blocking with motion set to ${reducedMotion}`, async ({page}) => {
    await page.setViewportSize({width:320,height:568});
    await page.emulateMedia({reducedMotion});
    await page.goto("/");
    const badge = page.locator("#hm-refresh");
    await expect(badge).toHaveCount(0);
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    await page.route("**/assets/index-*.js", async route => {
      await gate;
      await route.continue();
    });
    try {
      await page.reload({waitUntil:"commit"});
      await expect(badge).toBeVisible();
      await expect(badge).toHaveCSS("pointer-events","none");
      const animation = await badge.evaluate(el => getComputedStyle(el,"::after").animationName);
      expect(animation).toBe(reducedMotion === "reduce" ? "none" : "hm-scan");
      await expect(page.getByRole("heading",{level:1})).toBeVisible();
    } finally {
      release();
    }
    await expect(badge).toHaveCount(0);
    await page.getByRole("link",{name:"Explore my work"}).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(badge).toHaveCount(0);
  });
}
