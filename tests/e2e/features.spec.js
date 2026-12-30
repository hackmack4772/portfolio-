import { test, expect } from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => sessionStorage.setItem("portfolio:retryAfter", String(Date.now()+60000)));
});
test("engineering lab steps, reset, permissions and narrow screens", async ({page}) => {
  await page.setViewportSize({width:320,height:700});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/#lab");
  const lab=page.locator("#lab");
  const press=name=>lab.getByRole("button",{name,exact:true}).click();
  const status=lab.getByRole("status");
  await expect(lab.locator("h2")).toBeInViewport();
  for (const [name,steps] of Object.entries({
    JWT:[["Send requests","401"],["Refresh once","1 refresh"],["Retry requests","3 × 200"]],
    Kafka:[["Publish event","Offset 42"],["Resume consumer","1 credit"],["Replay event","Still 1 credit"]],
    Redis:[["Read balance","Cache miss"],["Read again","Cache hit"],["Advance 60s","Key expired"]],
    RBAC:[["Viewer","403"],["Editor","403"],["Approver","200 Approved"]]
  })) {
    await press(name);
    for (const [button,outcome] of steps) {
      await press(button);
      await expect(status).toContainText(outcome);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
    if(name!=="RBAC"){await press("Reset");await expect(status).toContainText("Ready");}
  }
});

test("project case studies explore each stage and retain fallback details", async ({page}) => {
  await page.setViewportSize({width:320,height:680});
  await page.goto("/projects");
  for (const name of ["Enterprise Loyalty","Syki -","Sykii -","Rive Streaming","OneSource"]) {
    const button=page.locator(".p-project").filter({hasText:name}).getByRole("button");
    await button.click();
    const dialog=page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    if(name==="OneSource") {
      await expect(dialog).toContainText("Doctor portal");
      await expect(dialog.locator(".p-study")).toHaveCount(0);
    } else {
      const stages=dialog.getByRole("group",{name:"Explore the architecture"}).getByRole("button");
      await expect(stages).toHaveCount(3);
      for(const i of [1,2,0]) {
        const previous=await dialog.getByRole("status").innerText();
        await stages.nth(i).click();
        await expect(dialog.getByRole("status")).not.toHaveText(previous);
        expect(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth)).toBe(true);
      }
    }
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
  }
});
