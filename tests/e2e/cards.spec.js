import {test, expect} from "@playwright/test";

test("project artwork supports hover and keyboard focus", async ({page}) => {
  await page.goto("/projects");
  const card = page.locator(".p-project").first();
  const art = card.locator(".p-preview-art");
  await card.hover();
  await expect(art).not.toHaveCSS("transform","none");
  await page.mouse.move(0,0);
  const button = card.getByRole("button");
  await button.focus();
  await expect(art).not.toHaveCSS("transform","none");
  await button.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
});

test.describe("touch cards",()=>{
  test.use({hasTouch:true, viewport:{width:320,height:740}, reducedMotion:"reduce"});
  test("touch opens details without motion or overflow",async({page})=>{
    await page.goto("/projects");
    const card = page.locator(".p-project").first();
    await expect(card.locator(".p-preview-art")).toHaveCSS("transform","none");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
    await card.getByRole("button").tap();
    await expect(page.getByRole("dialog")).toBeVisible();
  });
});
