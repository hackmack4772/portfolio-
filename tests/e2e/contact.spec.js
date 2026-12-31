import { expect, test } from "@playwright/test";

async function checkFallback(page) {
  const form = page.locator("form");
  await expect(form).toHaveAttribute("method", "post");
  await expect(form.locator("input:disabled, textarea:disabled")).toHaveCount(4);
  await expect(form.locator("button, [type=submit]")).toHaveCount(0);
  await expect(form.getByRole("link", {name: "Email me directly"})).toHaveAttribute("href", /^mailto:.+@/);
  await expect(page).toHaveURL(/\/contact$/);
}

test.describe("static contact page", () => {
  test.use({javaScriptEnabled: false});
  test("offers direct email without accepting a draft", async ({page}) => {
    await page.goto("/contact");
    await checkFallback(page);
  });
});

test("contact stays private until the delayed app bundle hydrates", async ({page}) => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route("**/assets/index-*.js", async route => {
    await gate;
    await route.continue();
  });
  try {
    await page.goto("/contact", {waitUntil: "commit"});
    await checkFallback(page);
  } finally {
    release();
  }
  await expect(page.getByRole("button", {name: "Send message"})).toBeEnabled();
  await expect(page.locator("form input:enabled, form textarea:enabled")).toHaveCount(4);
  await expect(page).toHaveURL(/\/contact$/);
});

test("Enter and repeat submissions send once, stay off the URL and preserve a failed draft", async ({page}) => {
  let attempts = 0;
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route("https://api.emailjs.com/**", async route => {
    attempts++;
    await gate;
    await route.fulfill({status: 500, body: "Simulated failure"});
  });
  await page.goto("/contact");
  const draft = "Private test message";
  await page.getByLabel("Name", {exact:true}).fill("Tester");
  await page.getByLabel("Email", {exact:true}).fill("tester@example.org");
  const subject = page.getByLabel("Subject", {exact:true});
  await subject.fill("Simulated");
  await page.getByLabel("Message", {exact:true}).fill(draft);
  try {
    await subject.press("Enter");
    await expect(page.locator("form button")).toBeDisabled();
    await subject.press("Enter");
    await expect.poll(() => attempts).toBe(1);
  } finally {
    release();
  }
  await expect(page.getByRole("alert")).toContainText("could not be sent");
  await expect(page.getByLabel("Message", {exact:true})).toHaveValue(draft);
  await expect(page.getByRole("button", {name:"Send message"})).toBeEnabled();
  await expect(page).toHaveURL(/\/contact$/);
  expect(attempts).toBe(1);
});
