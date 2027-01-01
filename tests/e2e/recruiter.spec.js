import { expect, test } from "@playwright/test";

test("recruiter overview presents scoped impact and offers accessible sharing and printing", async ({ page, browserName }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("portfolio:retryAfter", String(Date.now() + 60_000));
    window.print = () => { window.printRequested = true; };
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async value => { window.shareCopied = value; } } });
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/recruiter");
    await expect(page.locator(".p-recruiter-impact-item")).toHaveCount(4);
    await expect(page.locator(".p-recruiter-metric").first()).toContainText("Users served by the platform");
    await expect(page.getByRole("heading", { name: "Education" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Read the access control case study" })).toHaveAttribute("href", "/api-access");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.getByRole("button", { name: "Copy link", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.shareCopied)).toBe("https://hackmack.vercel.app/recruiter");
  await page.getByRole("button", { name: "Print overview" }).click();
  expect(await page.evaluate(() => window.printRequested)).toBe(true);
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("button", { name: "Print overview" })).toBeHidden();
  await expect(page.locator(".p-header")).toBeHidden();
  await expect(page.locator(".p-recruiter-impact")).toBeVisible();
  await expect(page.locator(".p-recruiter-sidebar")).toBeVisible();
  if (browserName === "chromium") {
    const pdf = await page.pdf({ preferCSSPageSize: true, displayHeaderFooter: false });
    const count = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
    expect(count).toBe(1);
  }
});
