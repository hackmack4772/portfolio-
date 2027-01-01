import { test, expect } from "@playwright/test";

for (const width of [320, 1440]) {
  test("streaming study at " + width, async ({page}) => {
    await page.setViewportSize({width,height:840});
    await page.emulateMedia({ reducedMotion: width === 320 ? "reduce" : "no-preference" });
    await page.goto("/projects");
    await page.locator(".p-project").filter({hasText:"Rive Streaming Platform"}).getByRole("button").click();
    await page.getByRole("link",{name:"Read full case study"}).click();
    await expect(page).toHaveURL(/\/live-streaming$/);
    const response = await page.reload();
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain("Bringing live video");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href","https://hackmack.vercel.app/live-streaming");
    const buttons = page.locator(".p-stream button");
    expect(await buttons.first().evaluate(el=>getComputedStyle(el,"::after").animationName)).toBe(width===320?"none":"stream-flow");
    for(const name of ["Nginx","HLS","React","RTMP"]) {
      const button=buttons.filter({hasText:name});
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed","true");
      await expect(page.locator(".p-stream [role=status] strong")).toContainText(name);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
    }
  });
}
