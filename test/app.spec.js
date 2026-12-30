import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

const APP = new URL("../index.html", import.meta.url).href;
const CODE = readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
const LESSONS = [...CODE.matchAll(/\{id:'([^']+)',t:'(?:js|py|web)'/g)].map((m) => m[1]);

test("the course has 14 lessons", () => { expect(LESSONS).toHaveLength(14); });

// Follows the learner's path: two failed attempts reveal the model solution, which must pass every test.
for (const id of LESSONS) {
  test(`lesson ${id}: the model solution passes`, async ({ page }) => {
    test.setTimeout(90_000); // Python lessons download Pyodide on first use
    await page.goto(`${APP}#${id}`);
    const out = page.locator("#out");
    await page.locator("#ed").fill(/^(js|py)-/.test(id) ? "x = 1" : "<p></p>");
    await page.locator("#bCheck").click();
    await expect(out).toContainText("teste kaluan", { timeout: 60_000 });
    await expect(page.locator("#bSol")).toHaveCount(0); // not offered after one try
    await page.locator("#bCheck").click();
    await page.locator("#bSol").click({ timeout: 60_000 });
    await page.locator("#ed").fill(await out.locator("pre code").last().innerText());
    await page.locator("#bCheck").click();
    await expect(out.locator(".banner.ok")).toContainText("+50 XP", { timeout: 60_000 });
  });
}

test("an endless loop is stopped instead of freezing the page", async ({ page }) => {
  await page.goto(`${APP}#${LESSONS[0]}`);
  await page.locator("#ed").fill("while (true) {}");
  await page.locator("#bRun").click();
  await expect(page.locator("#out")).toContainText("Koha mbaroi");
});

test("extra help answers every button", async ({ page }) => {
  await page.goto(`${APP}#${LESSONS[0]}`);
  for (const button of await page.locator("#extraHelp [data-ask]").all()) {
    await page.locator("#tOut").evaluate((el) => { el.textContent = ""; });
    await button.click();
    await expect(page.locator("#tOut")).not.toBeEmpty();
  }
});

test("quiz answers are explained and scored", async ({ page }) => {
  await page.goto(`${APP}#teste`);
  await page.locator("[data-q='js']").click();
  for (let i = 1; i <= 6; i++) {
    await expect(page.locator("#qzBox")).toContainText(`Pyetja ${i} nga 6`);
    await page.locator(".opt").first().click();
    await expect(page.locator(".opt.right")).toHaveCount(1);
    await page.locator("#qNext").click();
  }
  await expect(page.locator("#qzBox")).toContainText("%");
});
