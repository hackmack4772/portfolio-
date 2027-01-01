import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("portfolio:retryAfter", String(Date.now() + 60_000));
    localStorage.setItem("theme", "dark");
  });
  await page.emulateMedia({reducedMotion:"reduce"});
});

test("career milestones display chronological roles, detailed evidence and accessible controls",async({page})=>{
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/#experience");
  const stages=page.getByRole("list",{name:"Explore career milestones"}).getByRole("button");
  const panel=page.getByRole("article",{name:"Selected career milestone"});
  await expect(stages).toHaveCount(3);
  await expect(stages.nth(0)).toContainText("Full Stack Intern");
  await expect(stages.nth(1)).toContainText("Full Stack Developer");
  await expect(stages.nth(2)).toHaveAttribute("aria-pressed","true");
  await expect(panel.getByRole("link",{name:"API authorization case study"})).toHaveAttribute("href","/api-access");
  await stages.nth(1).focus();
  await stages.nth(1).press("Enter");
  await expect(stages.nth(1)).toBeFocused();
  await expect(stages.nth(1)).toHaveAttribute("aria-pressed","true");
  await expect(panel.getByRole("link",{name:"Live streaming case study"})).toHaveAttribute("href","/live-streaming");
  await panel.locator("summary").click();
  await expect(panel.locator("details")).toHaveAttribute("open","");
  await expect(panel).toContainText("20%");
  await page.setViewportSize({width:320,height:740});
  await stages.first().click();
  await expect(panel.getByRole("heading")).toHaveText("Full Stack Intern");
  await expect(panel.getByRole("link",{name:"View full work history"})).toHaveAttribute("href","/resume");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const audit=await new AxeBuilder({page}).include("#experience").withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
  expect(audit.violations).toEqual([]);
});

test("the skills map reports real matches and opens a project on mobile",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/#stack");
  const map=page.locator(".p-map");
  await expect(map.getByRole("status")).toContainText("React in practice");
  await map.getByRole("button",{name:"Kafka",exact:true}).click();
  await expect(map.getByRole("status")).toContainText("1 project");
  const project=map.getByRole("button",{name:/Enterprise Loyalty Platform/});
  await project.click();
  await expect(page.getByRole("dialog")).toContainText("Making access checks repeatable");
  await page.keyboard.press("Escape");
  await expect(project).toBeFocused();
  await page.getByRole("button",{name:"Switch to light mode"}).click();
  const audit=await new AxeBuilder({page}).include("#stack").withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
  expect(audit.violations).toEqual([]);
});

test("lab diagrams follow the RBAC and JWT simulation states",async({page})=>{
  await page.setViewportSize({width:320,height:740});
  await page.goto("/#lab");
  const lab=page.locator("#lab");
  const flow=lab.locator(".p-flow");
  await expect(flow.locator("[aria-current]")).toContainText("Policy check");
  await lab.getByRole("button",{name:"Simulate a missing check"}).click();
  await expect(flow.locator("[aria-current]")).toContainText("Check skipped");
  await expect(lab.getByRole("status")).toContainText("FAIL");
  await lab.getByRole("button",{name:"JWT",exact:true}).click();
  await lab.getByRole("button",{name:"Send requests"}).click();
  await expect(flow.locator("[aria-current]")).toContainText("API");
  await lab.getByRole("button",{name:"Refresh once"}).click();
  await expect(flow.locator("[aria-current]")).toContainText("Auth server");
  await expect(lab.getByRole("status")).toContainText("1 refresh");
  await expect(lab.locator(".p-lab-progress [data-complete=true]")).toHaveCount(2);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});
