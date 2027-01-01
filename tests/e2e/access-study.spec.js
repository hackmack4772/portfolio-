import { test, expect } from "@playwright/test";

test("access study is shareable and interactive on a narrow screen", async ({page}) => {
  const url = "https://hackmack.vercel.app/api-access";
  await page.setViewportSize({width:320,height:760});
  await page.addInitScript(() => Object.defineProperty(navigator,"clipboard",{value:undefined}));
  await page.goto("/recruiter");
  await page.getByRole("link",{name:/Read the access control/}).click();
  await expect(page).toHaveURL(/\/api-access$/);
  const response = await page.reload();
  expect(response.status()).toBe(200);
  expect(await response.text()).toContain("Making access checks repeatable");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",url);
  await page.getByRole("button",{name:"Copy link"}).click();
  await expect(page.getByLabel("Link to copy")).toHaveValue(url);
  await page.getByRole("button",{name:"Simulate a missing check"}).click();
  await expect(page.locator(".p-verdict")).toContainText("FAIL");
  await page.getByRole("button",{name:"Approver"}).click();
  await expect(page.locator(".p-verdict")).toContainText("PASS");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});
