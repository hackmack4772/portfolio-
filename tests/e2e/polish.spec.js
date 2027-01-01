import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => sessionStorage.setItem("portfolio:retryAfter",String(Date.now()+60_000)));
});

test("direct section URLs hydrate without a mismatch and clear their layout hint on navigation", async ({page}) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", msg => {
    if (msg.type() === "error" && /hydration|hydrate|minified react error #(?:418|423|425)/i.test(msg.text())) errors.push(msg.text());
  });
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/#lab");
  await expect(page.locator("main")).toHaveAttribute("data-section-anchor","lab");
  await expect(page.locator("#lab h2").first()).toBeInViewport();
  const chapters = page.getByRole("navigation",{name:"On this page"});
  await expect(chapters.getByRole("link",{name:"Lab",exact:true})).toHaveAttribute("aria-current","location");
  await chapters.getByRole("link",{name:"Experience",exact:true}).click();
  await expect(page.locator("main")).toHaveAttribute("data-section-anchor","experience");
  await expect(page.locator("#experience h2").first()).toBeInViewport();
  await page.getByRole("button",{name:"Open menu"}).click();
  await page.getByRole("navigation",{name:"Mobile primary"}).getByRole("link",{name:"Projects"}).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.locator("main")).not.toHaveAttribute("data-section-anchor",/.+/);
  await expect(page.locator("main")).toBeFocused();
  expect(errors).toEqual([]);
});

for (const [width,height] of [[320,568],[390,844],[667,375]]) {
  test(`mobile menu fits ${width}×${height}, with accessible controls`, async ({page}) => {
    await page.setViewportSize({width,height});
    await page.goto("/projects");
    const trigger = page.getByRole("button",{name:"Open menu"});
    for (const button of await page.locator(".p-nav-actions button:visible").all()) {
      const size = await button.boundingBox();
      expect(size.width).toBeGreaterThanOrEqual(44);
      expect(size.height).toBeGreaterThanOrEqual(44);
    }
    await trigger.click();
    const dialog = page.getByRole("dialog",{name:"Navigation menu"});
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link",{name:"Projects"})).toHaveAttribute("aria-current","page");
    const links = await dialog.getByRole("link").all();
    expect(links).toHaveLength(6);
    for (const link of links) {
      expect((await link.boundingBox()).height).toBeGreaterThanOrEqual(48);
      await expect(link.locator("svg[aria-hidden=true]")).toHaveCount(2);
    }
    const box = await dialog.boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
    expect(box.y + box.height).toBeLessThanOrEqual(height + 1);
    if(width === 390) {
      const result = await new AxeBuilder({page}).include("#mobile-menu").withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
      expect(result.violations).toEqual([]);
    }
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await trigger.click();
    await dialog.getByRole("link",{name:"Contact"}).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.locator("main")).toBeFocused();
  });
}

test("mobile project filters use a compact row without cutting off controls", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/projects");
  const category = page.getByRole("combobox",{name:"Category"});
  const sort = page.getByRole("combobox",{name:"Sort"});
  const a = await category.boundingBox(), b = await sort.boundingBox();
  expect(Math.abs(a.y-b.y)).toBeLessThan(2);
  expect(a.x + a.width).toBeLessThan(b.x);
  expect(a.height).toBeGreaterThanOrEqual(48);
  expect(b.height).toBeGreaterThanOrEqual(48);
  await category.selectOption("backend");
  await expect(page).toHaveURL(/category=backend/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
