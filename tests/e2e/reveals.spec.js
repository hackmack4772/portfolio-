import { test, expect } from "@playwright/test";

test("mobile cards reveal without stagger and stay still during interaction", async ({page}) => {
  await page.setViewportSize({width:390,height:740});
  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    Element.prototype.animate = function(frames, options) {
      const animation = animate.call(this,frames,options);
      if (this.matches(".p-project")) {
        animation.pause();
        this.reveal = animation;
      }
      return animation;
    };
  });
  await page.goto("/");
  const card = page.locator("#work .p-project").nth(1);
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute("data-revealed","true");
  expect(await card.evaluate(node => node.reveal.effect.getTiming().delay)).toBe(0);
  await card.dispatchEvent("pointerdown");
  expect(await card.evaluate(node => node.reveal.playState)).toBe("idle");
});
