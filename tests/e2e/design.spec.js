import { test, expect } from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("portfolio:retryAfter", String(Date.now() + 60_000));
    localStorage.setItem("theme", "dark");
  });
  await page.emulateMedia({reducedMotion:"reduce"});
});

test("featured work has an editorial layout on desktop and ordered cards on mobile", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  const cards = page.locator(".p-project-showcase .p-project");
  await expect(cards).toHaveCount(3);
  const [lead, second, third] = await Promise.all([0,1,2].map(i=>cards.nth(i).boundingBox()));
  expect(lead.x).toBeLessThan(second.x);
  expect(Math.abs(lead.y-second.y)).toBeLessThan(3);
  expect(third.y).toBeGreaterThan(second.y+second.height);
  expect(lead.height).toBeGreaterThan(second.height+third.height);
  for (const width of [1080,768,390,320]) {
    await page.setViewportSize({width,height:844});
    await expect(cards.first().locator("h3")).toContainText("Enterprise Loyalty Platform");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (width <= 640) {
      const [one,two] = await Promise.all([0,1].map(i=>cards.nth(i).boundingBox()));
      expect(Math.abs(one.x-two.x)).toBeLessThan(2);
      expect(two.y).toBeGreaterThan(one.y+one.height);
    }
  }
});

test("each public project has distinct schematic artwork with no external images",async({page})=>{
  await page.goto("/projects");
  const previews=page.locator(".p-project .p-preview");
  await expect(previews).toHaveCount(9);
  const kinds=await previews.evaluateAll(nodes=>nodes.map(n=>Array.from(n.classList).find(c=>c.startsWith("p-preview-"))));
  expect(new Set(kinds).size).toBe(9);
  for(const preview of await previews.all()){
    await expect(preview).toHaveAttribute("aria-hidden","true");
    await expect(preview.locator("img")).toHaveCount(0);
  }
  await page.getByRole("button",{name:"Switch to light mode"}).click();
  await expect(page.locator("html")).toHaveClass(/light-mode/);
  await expect(previews.first()).toBeVisible();
});

test("hash navigation resolves section layout before updating the chapter marker",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  const nav=page.getByRole("navigation",{name:"On this page"});
  for(const [id,name] of [["experience","Experience"],["journey","Story"],["lab","Lab"]]){
    await nav.getByRole("link",{name,exact:true}).click();
    await expect(page.locator("main")).toHaveAttribute("data-section-anchor",id);
    const section=page.locator(`#${id}`);
    await expect(section).toHaveCSS("content-visibility","visible");
    await expect(nav.getByRole("link",{name,exact:true})).toHaveAttribute("aria-current","location");
    await expect(section.locator("h2")).toBeInViewport();
  }
});
