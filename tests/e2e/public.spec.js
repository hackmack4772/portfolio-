import { readFile } from "node:fs/promises";
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const routes = ['/', '/projects', '/about', '/recruiter','/resume', '/education', '/contact'];
test.beforeEach(async ({page}) => {
  // Deterministic, offline-safe rendering. A separate case tests actual failed network.
  await page.addInitScript(() => {
    sessionStorage.setItem('portfolio:retryAfter', String(Date.now()+60_000));
    if (!localStorage.getItem('theme')) localStorage.setItem('theme','light');
  });
});
for (const size of [{width:1440,height:900},{width:390,height:844},{width:320,height:568},{width:768,height:1024}]) {
  test(`responsive public routes at ${size.width}px`, async ({page}) => {
    await page.setViewportSize(size);
    const errors=[];
    page.on('pageerror', error=>errors.push(error.message));
    for (const route of routes) {
      expect((await page.goto(route)).status()).toBe(200);
      await expect(page.getByRole('heading',{level:1})).toHaveCount(1);
      const width=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
      expect(width[0]).toBeLessThanOrEqual(width[1]);
      await expect(page.locator('meta[name=description]')).toHaveCount(1);
      if(size.width===1440||size.width===390){
        const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
        expect(result.violations).toEqual([]);
      }
    }
    expect(errors).toEqual([]);
  });
}
test('404 returns status and readable page', async ({page}) => {
  expect((await page.goto('/nonexistent/audit-page')).status()).toBe(404);
  await expect(page.getByRole('heading',{level:1})).toHaveText('Page not found');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','noindex, follow');
});
test('mobile menu keyboard and project detail focus restoration', async ({page}) => {
  await page.setViewportSize({width:390,height:844}); await page.goto('/');
  const open=page.getByRole('button',{name:'Open menu'});
  await open.click(); await expect(page.getByRole('dialog',{name:'Navigation menu'})).toBeVisible();
  await page.keyboard.press('Escape'); await expect(open).toBeFocused();
  await open.click(); await page.getByRole('navigation',{name:'Mobile primary'}).getByRole('link',{name:'Projects'}).click();
  await expect(page).toHaveURL(/\/projects$/);
  const trigger=page.getByRole('button',{name:/View details/}).first();
  await trigger.click(); await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape'); await expect(trigger).toBeFocused();
});
test('résumé download and contact form mock', async ({page}) => {
  await page.goto('/resume');
  const downloadPromise=page.waitForEvent('download');
  await page.getByRole('link',{name:'Download résumé'}).first().click();
  const download=await downloadPromise;
  expect(download.suggestedFilename()).toBe('Aamir_Saleem_Lone_Resume.pdf');
  const source = await readFile("src/Assets/resume.pdf");
  expect((await readFile(await download.path())).equals(source)).toBe(true);
  const pdf = await page.getByRole("link",{name:"Open PDF"}).getAttribute("href");
  expect((await (await page.request.get(pdf)).body()).equals(source)).toBe(true);
  for (const url of ["/", "/about", "/resume"]) {
    await page.goto(url);
    await expect(page.getByRole("link",{name:"Download résumé"})).toHaveAttribute("href",pdf);
  }
  await page.route('https://api.emailjs.com/**', route=>route.fulfill({status:200,body:'OK'}));
  await page.goto('/contact');
  await page.getByLabel('Name',{exact:true}).fill('QA Tester');
  await page.getByLabel('Email',{exact:true}).fill('qa@example.com');
  await page.getByLabel('Subject',{exact:true}).fill('Test');
  await page.getByLabel('Message',{exact:true}).fill('This is simulated, not a real email.');
  await page.getByRole('button',{name:'Send message'}).click();
  await expect(page.getByRole('status')).toHaveText('Message sent. Thank you for reaching out.');
});
test('theme persists; offline documents still have content', async ({page,context}) => {
  await page.goto('/');
  await page.getByRole('button',{name:/Switch to dark mode/}).click();
  await page.reload(); await expect(page.getByRole('button',{name:/Switch to light mode/})).toBeVisible();
  await context.setOffline(true);
  // Already-mounted public navigation works without a new network response.
  await page.getByRole('navigation',{name:'Primary',exact:true}).getByRole('link',{name:'Projects'}).click();
  await expect(page.getByRole('heading',{level:1})).toHaveText('Projects & systems');
  await expect(page.getByRole('button',{name:/View details/}).first()).toBeVisible();
});

test('sci-fi artwork and console preserve accessibility and navigation', async ({page}) => {
  await page.addInitScript(()=>localStorage.setItem('theme','dark'));
  await page.goto('/');
  await expect(page.locator('.p-hero-scene img:first-child')).toBeVisible();
  expect(await page.locator('.p-hero-scene img:first-child').evaluate(img=>img.complete && img.naturalWidth>0)).toBeTruthy();
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(result.violations).toEqual([]);
  const trigger=page.getByRole('button',{name:'Open portfolio terminal'});
  await trigger.click();
  const dialog=page.getByRole('dialog',{name:'Portfolio terminal'});
  await expect(dialog).toBeVisible();
  const input=dialog.getByRole('textbox',{name:'Terminal command'});
  await input.fill('whoami'); await input.press('Enter');
  await expect(dialog.getByRole('log')).toContainText('Aamir Saleem Lone');
  await input.press('ArrowUp'); await expect(input).toHaveValue('whoami');
  await page.keyboard.press('Escape'); await expect(trigger).toBeFocused();
  await trigger.click();
  await expect(dialog).toBeVisible();
  const consoleAxe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(consoleAxe.violations).toEqual([]);
  await input.fill('goto projects'); await input.press('Enter');
  await expect(page).toHaveURL(/\/projects$/);
});

test('motion is progressive, cursor responsive and accessible', async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  const errors=[];
  const optional=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',request=>{if(/orbitScene-/.test(request.url())) optional.push(request.url());});
  await page.goto('/');
  await expect(page.locator('.p-orbit-slot')).toHaveAttribute('data-orbit','fallback');
  expect(optional).toHaveLength(0);
  await page.mouse.move(1050,260);
  await expect(page.locator('.p-hero')).toHaveClass(/p-pointer-active/);
  await expect.poll(()=>page.locator('.p-hero').evaluate(el=>el.style.getPropertyValue('--p-shift-x'))).not.toBe('');
  const section=page.locator('#work .p-section-heading');
  await section.scrollIntoViewIfNeeded();
  await expect(section).toHaveAttribute('data-revealed','true');
  const card=page.locator('.p-project').first();
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  await expect(card).toHaveClass(/p-pointer-active/);
  // Model Firefox delivering its final scroll event after the hover has landed.
  await page.evaluate(async () => {
    window.dispatchEvent(new Event('scroll'));
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
  });
  await expect(card).toHaveClass(/p-pointer-active/);
  await expect.poll(()=>card.evaluate(el=>el.style.getPropertyValue('--p-rx'))).not.toBe('');
  await card.getByRole('button',{name:/View details/}).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(card.getByRole('button',{name:/View details/})).toBeFocused();
  await page.getByRole('navigation',{name:'Primary',exact:true}).getByRole('link',{name:'About'}).click();
  await expect(page.locator('.p-orbit-slot')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('reduced motion and small screens skip the optional desktop orbit', async ({page}) => {
  const optional=[];
  page.on('request',request=>{if(/orbitScene-/.test(request.url())) optional.push(request.url());});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:1440,height:900});
  await page.goto('/');
  await page.mouse.move(1050,260);
  await expect(page.locator('.p-hero')).not.toHaveClass(/p-pointer-active/);
  await expect(page.locator('.p-orbit-slot')).toBeHidden();
  const section=page.locator('#work .p-section-heading');
  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeVisible();
  await expect(section).not.toHaveAttribute('data-revealed','true');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:390,height:844});
  await page.reload();
  await expect(page.locator('.p-orbit-slot')).toBeHidden();
  await page.mouse.move(200,250);
  await expect(page.locator('.p-hero-scene img:first-child')).toBeVisible();
  expect(optional).toHaveLength(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

for (const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,568]]) {
  test(`portrait framing and chapter navigation at ${width}px`,async({page})=>{
    await page.setViewportSize({width,height});
    await page.addInitScript(()=>localStorage.setItem('theme','dark'));
    await page.goto('/');
    const portrait=page.locator('.p-lens img:first-child');
    await portrait.evaluate(img=>img.decode());
    expect(await portrait.evaluate(img=>img.naturalWidth)).toBe(1254);
    expect(await portrait.evaluate(img=>new URL(img.currentSrc).pathname)).toBe("/cyber/aamir-right.webp");
    if (width === 320 || width === 390) {
      await page.evaluate(() => document.fonts.ready);
      const actions = page.locator('.p-hero .p-actions a');
      await expect(actions).toHaveCount(2);
      await expect(actions.first()).toBeInViewport({ratio:1});
      if (width === 390) await expect(actions.last()).toBeInViewport({ratio:1});
      for (const action of await actions.all()) {
        expect((await action.boundingBox()).height).toBeGreaterThanOrEqual(48);
      }
    }
    const photo=await page.locator('.p-portrait-turn').boundingBox();
    const terminal=await page.locator('.p-hero-code').boundingBox();
    const hero=await page.locator('.p-hero').boundingBox();
    expect(Math.abs(photo.width-photo.height)).toBeLessThan(2);
    expect(photo.y).toBeGreaterThanOrEqual(hero.y);
    expect(photo.y+photo.height*.71).toBeLessThan(terminal.y);
    if (process.env.PORTFOLIO_PREVIEW) await page.screenshot({path:`../audit-evidence/check-${width}.png`});
    const nav=page.getByRole('navigation',{name:'On this page'});
    const link=nav.getByRole('link',{name:'Experience'});
    await link.click();
    await expect(page).toHaveURL(/#experience$/);
    await expect(link).toHaveAttribute('aria-current','location');
    await expect.poll(async()=>Math.round((await page.locator('#experience').boundingBox()).y)).toBeLessThan(165);
    await expect(page.locator('#experience h2')).toBeInViewport();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.emulateMedia({reducedMotion:'reduce'});
    await nav.getByRole('link',{name:'Story'}).click();
    await expect(page.locator('#journey h2')).toBeInViewport();
    const journeyImage = page.locator("#journey img");
    await journeyImage.evaluate(img=>img.decode());
    await expect(journeyImage).toBeInViewport();
    expect(await journeyImage.evaluate(img=>new URL(img.currentSrc).pathname)).toMatch(/^\/cyber\/journey-(600|960)\.webp$/);
    await expect(nav.getByRole('link',{name:'Story'})).toHaveAttribute('aria-current','location');
    await page.reload();
    await expect(page.locator('#journey h2')).toBeInViewport();
    await expect(nav.getByRole('link',{name:'Story'})).toHaveAttribute('aria-current','location');
    if (process.env.PORTFOLIO_PREVIEW) await page.screenshot({path:`../audit-evidence/story-${width}.png`});
  });
}

test('About shows the white shirt portrait and keeps the old polo assets retired', async ({page,request})=>{
  await page.goto('/about');
  const photo=page.locator('.p-about-grid img');
  await photo.evaluate(img=>img.decode());
  expect(await photo.evaluate(img=>new URL(img.currentSrc).pathname)).toBe('/cyber/aamir-white-shirt-640.webp');
  expect(await photo.evaluate(img=>img.naturalWidth)).toBe(640);
  for (const name of ['aamir-polo.webp','aamir-polo-640.webp']) {
    expect((await request.get('/cyber/'+name)).status()).toBe(404);
  }
});


for (const width of [390, 1440]) {
  test(`portrait rotates through both profiles and rear in both directions at ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height: 850});
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.goto('/');
    const lens = page.locator('.p-lens');
    const host = lens.locator('.p-portrait-turn');
    const photo = host.locator('img');
    await expect(photo).toHaveCount(1);
    await photo.evaluate(img=>img.decode());
    await expect(photo).toHaveAttribute('src','/cyber/aamir-right.webp');
    const range = Math.round(await lens.evaluate(el=>el.offsetWidth) * .49);
    const height = await page.evaluate(()=>document.documentElement.scrollHeight);
    for (const quarter of [1,2,3,4,3,2,1,0]) {
      const y = Math.round(range * quarter / 4);
      await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}), y);
      await expect.poll(()=>lens.locator('.p-dial').evaluate(el=>
        -parseFloat(el.style.transform.slice(7)))).toBeCloseTo(360*y/range, 2);
      const left = quarter === 3;
      await expect(host).toHaveCSS('scale',left ? '-1 1' : 'none');
      await expect(photo).toHaveAttribute('src','/cyber/aamir-right.webp');
      const image = await photo.boundingBox();
      const crop = await host.boundingBox();
      // The middle cell contains a profile, the bottom-right cell the rear.
      const cell = [0,1,2,1,0][quarter];
      expect(Math.abs(image.x + (cell+.5)*image.width/3 - (crop.x+crop.width/2))).toBeLessThan(1);
      expect(Math.abs(image.y + (cell+.5)*image.height/3 - (crop.y+crop.height/2))).toBeLessThan(1);
      expect(Math.abs(image.width/3 - crop.width)).toBeLessThan(5);
      const box = await lens.boundingBox();
      if (width <= 700) expect(Math.abs(box.x + box.width/2 - width/2)).toBeLessThan(1);
      expect(await page.evaluate(()=>document.documentElement.scrollHeight)).toBe(height);
    }
    // Drive the full sequence at a consistent cadence. Sparse real frames
    // intentionally skip poses to avoid a backlog on slower renderers.
    const now = Date.now();
    await page.clock.install({time: new Date(now)});
    await page.clock.pauseAt(new Date(now + 1000));
    await host.evaluate((el,y)=>{
      window.seenViews = [];
      const observer = new MutationObserver(()=>{
        window.seenViews.push(Number(el.dataset.view || 0));
        if (!el.dataset.view) observer.disconnect();
      });
      observer.observe(el,{attributes:true,attributeFilter:['data-view']});
      window.scrollTo({top:y,behavior:'instant'});
      window.dispatchEvent(new Event('scroll'));
    },range);
    await page.clock.runFor(900);
    expect(await page.evaluate(()=>window.seenViews)).toEqual(
      [...Array.from({length:15},(_,i)=>i+1), 0]);
    await page.clock.resume();
    await page.emulateMedia({reducedMotion:'reduce'});
    await expect(host).toHaveCSS('scale','none');
    await expect(photo).toHaveCSS('transform','none');
    await expect(lens).toHaveCSS('scale','none');
    await expect(photo).toHaveCSS('opacity','1');
  });
}

test('the selected three-quarter view and its reverse share one exact source frame',async({page})=>{
  const sources = [];
  page.on('request',req=>{
    if (/\/cyber\/aamir-.*\.webp/.test(req.url())) sources.push(new URL(req.url()).pathname);
  });
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  const host = page.locator('.p-portrait-turn');
  const photo = host.locator('img');
  const range = await page.locator('.p-lens').evaluate(el=>Math.round(el.offsetWidth*.49));
  const transforms = [];
  for (const view of [3,13]) {
    await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),Math.round(range*view/16));
    await expect(host).toHaveAttribute('data-view',String(view));
    await expect(host).toHaveCSS('scale',view===3 ? 'none' : '-1 1');
    transforms.push(await photo.evaluate(img=>img.style.transform));
  }
  expect(transforms[0]).toMatch(/translate\(0%, -33\.33/);
  expect(transforms[1]).toBe(transforms[0]);
  expect(sources).toEqual(['/cyber/aamir-right.webp']);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(host).toHaveCSS('scale','none');
  await expect(photo).toHaveCSS('transform','none');
});

test('total experience matches across the hero, bio, terminal and recruiter overview', async ({page})=>{
  await page.clock.setFixedTime(new Date('2026-12-31T08:00:00Z'));
  await page.goto('/');
  await expect(page.locator('.p-proof strong').first()).toHaveText('4+');
  await expect(page.locator('.p-hero-code')).toContainText('experience: "4+ years"');
  await expect(page.locator('#journey')).toContainText('4+ years of experience');
  await page.getByLabel('Open portfolio terminal').click();
  const input=page.getByLabel('Terminal command');
  for (const command of ['whoami','about']) {
    await input.fill(command);
    await input.press('Enter');
  }
  await expect(page.getByRole('log')).toContainText(/4\+ years of experience[\s\S]+4\+ years of experience/);
  await page.goto('/about');
  await expect(page.locator('.p-about-grid')).toContainText('4+ years of experience');
  await page.goto('/recruiter');
  await expect(page.locator('.p-brief')).toContainText('4+ years of experience');
  await expect(page.locator('.p-brief')).toContainText('Full Stack Intern');
});
