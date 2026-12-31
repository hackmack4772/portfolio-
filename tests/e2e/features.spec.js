import { test, expect } from "@playwright/test";
import { PROFILE } from "../../src/data/profile.js";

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
  for (const name of ["Enterprise Loyalty","Syki - Marketing","Syki - Anonymous","Rive Streaming","OneSource"]) {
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

test.describe("touch scrolling", () => {
  test.use({hasTouch:true,deviceScaleFactor:2});
  test("home stays centered through scrolling and timeline reveals", async ({page}) => {
    for(const width of [320,390,430]) {
      await page.setViewportSize({width,height:820});
      await page.goto("/");
      const drift=await page.evaluate(async()=>{
        const targets=[...document.querySelectorAll(".p-header,.p-lens,.p-hero-copy,.p-chapters,.p-project,.p-timeline-entry,.p-callout")];
        const center=el=>{const rect=el.getBoundingClientRect();return rect.x+rect.width/2;};
        const initial=targets.map(center);
        let error=0;
        const top=id=>document.getElementById(id).offsetTop-220;
        for(const y of [0,70,155,top("work"),top("lab"),top("experience"),top("stack"),top("about"),0]){
          window.scrollTo({left:50,top:y,behavior:"instant"});
          for(let i=0;i<3;i++){
            await new Promise(requestAnimationFrame);
            error=Math.max(error,Math.abs(scrollX),document.documentElement.scrollWidth-innerWidth,
              ...targets.map((el,j)=>Math.abs(center(el)-initial[j])));
          }
        }
        return error;
      });
      expect(drift).toBeLessThan(1);
      await expect(page.locator(".p-header")).toBeInViewport();
    }
  });
});

test("recognition, course certificates and project history", async ({page})=>{
  await page.setViewportSize({width:390,height:844});
  for(const route of ["/","/about","/resume","/education","/projects"]){
    await page.goto(route);
    if(["/","/about","/resume"].includes(route)){
      await expect(page.locator(".p-recognition")).toContainText("Unit Leader’s Discretionary Award");
      await expect(page.locator(".p-recognition a")).toHaveAttribute("href",/linkedin.com\/in\/aamir-saleem-lone/);
    }
    if(["/resume","/education"].includes(route)) await expect(page.locator(".p-credentials").first().locator("dt")).toHaveCount(6);
    if(route==="/projects") await expect(page.getByText("Enterprise PWA migration",{exact:true})).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }
});

test("skills connect to listed projects without horizontal drift", async ({page})=>{
  await page.setViewportSize({width:320,height:700});
  await page.goto("/#stack");
  const map=page.locator(".p-map");
  await expect(map.locator(".p-stars button")).toHaveCount(6);
  const boxes=await map.locator(".p-stars button").evaluateAll(nodes=>nodes.map(node=>{
    const range=document.createRange();
    range.selectNodeContents(node);
    const {x,y,right,bottom,height}=node.getBoundingClientRect();
    return {x,y,right,bottom,height,lines:range.getClientRects().length};
  }));
  for (const [i,a] of boxes.entries()) {
    expect(a.lines).toBe(1);
    expect(a.height).toBeGreaterThanOrEqual(44);
    expect(boxes.slice(i+1).some(b=>a.x<b.right && a.right>b.x && a.y<b.bottom && a.bottom>b.y)).toBe(false);
  }
  for(const button of await map.locator(".p-stars button").all()){
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed","true");
    await expect(map.locator("li").first()).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
  await map.getByRole("button",{name:"Kafka"}).press("Enter");
  const project=map.getByRole("button",{name:"Enterprise Loyalty Platform"});
  await project.focus();
  await project.press("Enter");
  await expect(page.getByRole("dialog")).toContainText("access checks");
  await page.keyboard.press("Escape");
  await expect(project).toBeFocused();
});

test("copy email confirms success and offers a selectable fallback", async ({page})=>{
  await page.setViewportSize({width:320,height:760});
  await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{
    value:{writeText:async value=>{
      if(window.copied)throw Error("Denied");
      window.copied=value;
    }}
  }));
  await page.goto("/contact");
  const button=page.getByRole("button",{name:"Copy email address"});
  await button.press("Enter");
  await expect(button).toHaveText("Copied");
  const email=await page.locator(".p-contact-grid a[href^='mailto:']").first().innerText();
  expect(await page.evaluate(()=>window.copied)).toBe(email);
  await button.click();
  await expect(page.getByLabel("Email to copy")).toHaveValue(email);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test("button lighting follows mouse and respects reduced motion",async({page})=>{
  await page.goto("/");
  const button=page.locator(".p-hero .p-button").first();
  await button.hover();
  await expect(button).toHaveClass(/p-pointer-active/);
  await page.evaluate(() => window.scrollBy({top: 6, behavior: "instant"}));
  await expect.poll(() => button.evaluate(el => parseFloat(el.style.getPropertyValue("--p-my")))).toBeGreaterThan(55);
  await button.hover({position:{x:20,y:20}});
  await expect.poll(() => button.evaluate(el => parseFloat(el.style.getPropertyValue("--p-mx")))).toBeLessThan(25);
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(button).not.toHaveClass(/p-pointer-active/);
});

test("recruiter view is shareable and uses the same résumé", async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  const pdf=await page.getByRole("link",{name:"Download résumé"}).getAttribute("href");
  await page.getByRole("link",{name:"Recruiter overview"}).click();
  await expect(page).toHaveURL(/\/recruiter$/);
  await page.reload();
  await expect(page.locator("h1")).toHaveText("Aamir Saleem Lone");
  await expect(page.getByRole("link",{name:"Download résumé"})).toHaveAttribute("href",pdf);
  await expect(page.locator(".p-brief-award")).toContainText("Q1 FY27");
  await expect(page.locator(".p-brief a[href^='mailto:']")).toBeVisible();
  await page.getByRole("link",{name:"Explore project case studies"}).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("terminal completes commands, restores drafts and downloads the new PDF",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByLabel("Open portfolio terminal").click();
  const input=page.getByLabel("Terminal command");
  await input.fill("arch");
  await input.press("Tab");
  await expect(input).toHaveValue("architecture");
  await input.press("Enter");
  await expect(page.getByRole("log")).toContainText("Request → Policy → Verify");
  await input.fill("draft");
  await input.press("ArrowUp");
  await expect(input).toHaveValue("architecture");
  await input.press("ArrowDown");
  await expect(input).toHaveValue("draft");
  await input.fill("down");
  await input.press("Tab");
  const [file]=await Promise.all([page.waitForEvent("download"),input.press("Enter")]);
  expect(file.suggestedFilename()).toBe("Aamir_Saleem_Lone_Resume.pdf");
  expect(new URL(file.url()).pathname).toBe(await page.locator(".p-hero a[download]").getAttribute("href"));
  await input.fill("goto rec");
  await input.press("Tab");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/recruiter$/);
});

test("hidden console art is optional, quiet and clearable",async ({page})=>{
  await page.setViewportSize({width:320,height:640});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  await page.getByLabel("Open portfolio terminal").click();
  const input=page.getByLabel("Terminal command");
  for(const value of ["banner","orbit","coffee"]){
    await input.fill(value);
    await input.press("Enter");
  }
  const art=page.locator(".p-ascii");
  await expect(art).toHaveCount(2);
  await expect(art.first()).toHaveCSS("animation-name","none");
  await expect(art.first()).toHaveAttribute("aria-hidden","true");
  expect(await page.getByRole("log").evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await input.fill("clear");
  await input.press("Enter");
  await expect(art).toHaveCount(0);
});

test("returning visitors keep separate roles and the PWA project after an older cache loads", async ({page}) => {
  const absentSkills = ["React Native", "JavaScript", "Keycloak", "Jest"];
  const data = {
    skills: PROFILE.skills.filter(skill => !absentSkills.includes(skill.name)),
    about: { experience: [
      { ...PROFILE.about.experience[0], description: "Saved timeline loaded" },
      { company:"Shine Dezign Infonet", position:"Full Stack Developer", period:"Sep 2022 - Sep 2025", location:"Mohali" }
    ] },
    projects: PROFILE.projects.filter(p => p.title !== "Enterprise PWA migration")
      .map(p => ({...p, title: p.title.replace("Syki - Anonymous","Sykii - Anonymous")}))
  };
  await page.addInitScript(saved => {
    localStorage.setItem("hackmack:portfolio:v4", JSON.stringify({at:Date.now(), data:saved}));
  }, data);
  await page.goto("/resume");
  const timeline = page.locator(".p-timeline");
  await expect(timeline).toContainText("Saved timeline loaded");
  await expect(timeline).toContainText("Full Stack Intern");
  await expect(timeline.locator(".p-meta").filter({hasText:"Chandigarh, India"})).toHaveCount(2);
  await expect(timeline).toContainText("15%");
  await expect(timeline).toContainText("20%");
  for (const name of absentSkills) {
    await expect(page.locator(".p-skill-grid").getByText(name, {exact:true})).toHaveCount(1);
  }
  await page.goto("/projects");
  await expect(page.locator("article.p-project")).toHaveCount(9);
  await expect(page.getByRole("heading",{name:"Enterprise PWA migration"})).toBeVisible();
  await expect(page.getByRole("heading",{name:/Syki - Anonymous/})).toBeVisible();
});
