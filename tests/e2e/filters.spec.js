import { test, expect } from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => sessionStorage.setItem("portfolio:retryAfter",String(Date.now()+60000)));
});

test("project search survives reload, navigation and back without losing characters", async ({page}) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/projects");
  const search = page.getByRole("searchbox");
  const titles = page.locator("article.p-project h2");
  await expect(search).toBeEditable();
  await search.pressSequentially("Kafka");
  await expect(search).toHaveValue("Kafka");
  await expect(titles).toHaveText(["Enterprise Loyalty Platform"]);
  await page.getByRole("combobox",{name:"Category"}).selectOption("backend");
  await page.getByRole("combobox",{name:"Sort"}).selectOption("title");
  await expect(page).toHaveURL(/projects\?q=Kafka&category=backend&sort=title$/);
  await page.reload();
  await expect(titles).toHaveText(["Enterprise Loyalty Platform"]);
  await expect(search).toHaveValue("Kafka");
  await page.getByRole("navigation",{name:"Primary",exact:true}).getByRole("link",{name:"About"}).click();
  await expect(page).toHaveURL(/\/about$/);
  await page.goBack();
  await expect(search).toHaveValue("Kafka");
  await expect(page.getByRole("combobox",{name:"Category"})).toHaveValue("backend");
  await expect(page.getByRole("combobox",{name:"Sort"})).toHaveValue("title");
  expect(errors).toEqual([]);
});

test("partial dates and invalid filters fall back safely and clearing preserves unrelated parameters",async({page})=>{
  await page.goto("/projects?ref=portfolio&sort=date&category=unknown&q=Nothing%20%26%20More");
  await expect(page.getByRole("searchbox")).toHaveValue("Nothing & More");
  await expect(page.getByRole("combobox",{name:"Category"})).toHaveValue("all");
  await expect(page.getByRole("combobox",{name:"Sort"})).toHaveValue("featured");
  await expect(page.locator("select option[value=date]")).toHaveCount(0);
  await page.getByRole("button",{name:"Clear filters"}).click();
  await expect(page).toHaveURL(/projects\?ref=portfolio$/);
  await expect(page.locator("article.p-project")).toHaveCount(9);
});

test("newest first sorts a fully dated collection, including cached timestamps",async({page})=>{
  await page.addInitScript(()=>{
    const projects = [{title:"Old",date:"2024-11-15"},{title:"Recent",date:{seconds:1767225600}}];
    localStorage.setItem("hackmack:portfolio:v4",JSON.stringify({at:Date.now(),data:{projects}}));
  });
  await page.goto("/projects?sort=date");
  await expect(page.getByRole("combobox",{name:"Sort"})).toHaveValue("date");
  await expect(page.locator("article.p-project h2")).toHaveText(["Recent","Old"]);
});

test("a slow script cannot overwrite the first search character", async ({page}) => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route("**/assets/index-*.js", async route => {
    await gate;
    await route.continue();
  });
  const search = page.getByRole("searchbox");
  try {
    await page.goto("/projects", {waitUntil: "commit"});
    await expect(search).toBeDisabled();
    await expect(page.locator(".p-filters select:disabled")).toHaveCount(2);
    await expect(page.locator("article.p-project")).toHaveCount(9);
  } finally {
    release();
  }
  await expect(search).toBeEditable();
  await search.pressSequentially("Kafka");
  await expect(search).toHaveValue("Kafka");
  await expect(page).toHaveURL(/projects\?q=Kafka$/);
});
