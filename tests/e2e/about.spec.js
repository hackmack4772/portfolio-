import { expect, test } from "@playwright/test";

test("About presents a chronological career story and links to engineering evidence", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("portfolio:retryAfter", String(Date.now() + 60000));
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/about");
    const milestones = page.getByRole("list", { name: "Career milestones" }).getByRole("listitem");
    await expect(milestones).toHaveCount(3);
    await expect(milestones.nth(0)).toContainText("Full Stack Intern");
    await expect(milestones.nth(1)).toContainText("Full Stack Developer");
    await expect(milestones.nth(2)).toContainText("Comviva");
    await expect(page.locator(".p-about-grid img")).toHaveAttribute("src", "/cyber/aamir-white-shirt-640.webp");
    await expect(page.getByRole("link", { name: "View full work history" })).toHaveAttribute("href", "/resume");
    await expect(page.getByRole("link", { name: "Explore the RBAC case study" })).toHaveAttribute("href", "/api-access");
    await expect(page.getByRole("link", { name: "Explore the streaming case study" })).toHaveAttribute("href", "/live-streaming");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
  }
  await page.getByRole("link", { name: "Explore the engineering lab" }).click();
  await expect(page).toHaveURL(/\/#lab$/);
  await expect(page.locator("#lab h2")).toBeInViewport();
});
