import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => sessionStorage.setItem("portfolio:retryAfter", String(Date.now() + 60_000)));
});

test("a denied approval passes until the simulated permission check is missing", async ({page}) => {
  await page.setViewportSize({width:320, height:700});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/#lab");
  const lab = page.locator("#lab");
  const press = name => lab.getByRole("button", {name, exact:true}).click();
  await press("RBAC");
  const status = lab.getByRole("status");
  const result = async (verdict, expected, observed) => {
    await expect(status).toContainText(verdict);
    await expect(status.locator("dd")).toHaveText([expected, observed]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  };
  const deny = "403 Forbidden", allow = "200 Approved";
  await result("PASS · Editor", deny, deny);
  await press("Simulate a missing check");
  await result("FAIL · Editor", deny, allow);
  await press("Approver");
  await result("PASS · Approver", allow, allow);
  await press("Viewer");
  await result("FAIL · Viewer", deny, allow);
  const checks = await new AxeBuilder({page}).include("#lab").withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
  expect(checks.violations).toEqual([]);
  await press("Restore permission check");
  await result("PASS · Viewer", deny, deny);
  await press("Kafka");
  await press("RBAC");
  await result("PASS · Editor", deny, deny);
});
