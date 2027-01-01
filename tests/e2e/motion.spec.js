import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("portfolio:retryAfter", String(Date.now() + 60_000));
    const animate = Element.prototype.animate;
    window.routeMotion = [];
    Element.prototype.animate = function(frames, options) {
      if (this.matches(".p-hero-copy,.p-page-heading,.p-recruiter-header,.p-study-page > header")) {
        window.routeMotion.push({ duration: options.duration, easing: options.easing,
          title: this.querySelector("h1")?.textContent });
      }
      return animate.call(this, frames, options);
    };
    const scroll = Element.prototype.scrollIntoView;
    window.chapterMotion = [];
    Element.prototype.scrollIntoView = function(options) {
      if (["work","lab","journey","experience","stack","about"].includes(this.id)) {
        window.chapterMotion.push({ id: this.id, behavior: options?.behavior });
      }
      return scroll.call(this, options);
    };
  });
});

test("page entry is consistent, only on navigation, and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  await expect(page.locator(".p-hero-copy")).toBeVisible();
  expect(await page.evaluate(() => window.routeMotion)).toHaveLength(0);
  const nav = page.getByRole("navigation", {name:"Primary",exact:true});
  for (const label of ["Projects","About","Contact"]) {
    await nav.getByRole("link", {name:label,exact:true}).click();
    await expect(page.locator("main")).toBeFocused();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  }
  const entries = await page.evaluate(() => window.routeMotion);
  expect(entries).toHaveLength(3);
  expect(new Set(entries.map(entry => entry.duration))).toEqual(new Set([240]));
  expect(new Set(entries.map(entry => entry.easing)).size).toBe(1);
  await page.emulateMedia({reducedMotion:"reduce"});
  await nav.getByRole("link", {name:"Education",exact:true}).click();
  await expect(page.locator("main")).toBeFocused();
  expect(await page.evaluate(() => window.routeMotion)).toHaveLength(3);
});

test("chapter links smooth only explicit clicks, not document scroll or reduced-motion links", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "On this page" });
  await nav.getByRole("link",{name:"Experience",exact:true}).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect.poll(() => page.evaluate(() => window.chapterMotion.at(-1))).toEqual({id:"experience",behavior:"smooth"});
  await expect(nav.getByRole("link",{name:"Experience",exact:true})).toHaveAttribute("aria-current","location");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  await page.emulateMedia({reducedMotion:"reduce"});
  await nav.getByRole("link",{name:"Story",exact:true}).click();
  await expect(page).toHaveURL(/#journey$/);
  await expect.poll(() => page.evaluate(() => window.chapterMotion.at(-1))).toEqual({id:"journey",behavior:"instant"});
  await expect(page.locator("#journey h2")).toBeInViewport();
  await expect(nav.getByRole("link",{name:"Story",exact:true})).toHaveAttribute("aria-current","location");
  await page.reload();
  await expect(page.locator("#journey h2")).toBeInViewport();
  await expect(nav.getByRole("link",{name:"Story",exact:true})).toHaveAttribute("aria-current","location");
});

test("dialog opening uses the shared motion scale and remains keyboard accessible", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/projects");
  const trigger = page.getByRole("button", {name:/View details/}).first();
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveCSS("animation-duration","0.24s");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.emulateMedia({reducedMotion:"reduce"});
  await trigger.click();
  await expect(dialog).toHaveCSS("animation-name","none");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.getByRole("button", {name:"Open menu"}).click();
  await page.getByRole("navigation", {name:"Mobile primary"}).getByRole("link", {name:"About"}).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("main")).toBeFocused();
});
