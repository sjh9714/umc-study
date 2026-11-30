import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mockApis, startVite } from "./support/fake-api.mjs";

let server, base, browser;
before(async () => {
  ({ server, base } = await startVite(5188));
  browser = await chromium.launch({ channel: "chrome", headless: true });
});
after(async () => { await browser?.close(); server?.kill(); });

test("카드 크기 설정이 실제 배치에 반영되고 새로고침 뒤 유지된다", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await mockApis(page);
  page.setDefaultTimeout(3000);
  await page.goto(base);
  await page.getByRole("link", { name: "파이트 클럽", exact: true }).waitFor();
  const grid = page.locator('[aria-label="영화 목록"]');
  const before = await grid.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  await page.getByLabel("카드 크기").selectOption("large");
  assert.notEqual(await grid.evaluate(el => getComputedStyle(el).gridTemplateColumns), before);
  await page.reload();
  await page.getByRole("link", { name: "파이트 클럽", exact: true }).waitFor();
  assert.equal(await page.getByLabel("카드 크기").inputValue(), "large");
  assert.notEqual(await grid.evaluate(el => getComputedStyle(el).gridTemplateColumns), before);
  await page.close();
});
