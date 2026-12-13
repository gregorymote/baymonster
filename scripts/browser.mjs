// Run against the unconfigured production preview, using an installed Chrome.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const baseURL = process.env.PREVIEW_URL || "http://localhost:4321";
const folder = process.env.SCREENSHOTS;
if (folder) await mkdir(folder, {recursive: true});
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
try {
  const page = await browser.newPage({ baseURL });
  page.on("pageerror", error => errors.push(error.message));
  const paths = ["/", "/shop/", "/evidence/", "/about/", "/not-a-real-page/"];
  for (const width of [375, 768, 1440, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      const response = await page.goto(path);
      assert.equal(response.status(), path === paths.at(-1) ? 404 : 200, path);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(img => { img.loading = "eager"; return img.decode(); }));
      });
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator("link[rel=canonical]").count(), 0);
      assert.match(await page.locator('meta[name=robots]').getAttribute("content"), /noindex/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path + " overflow at " + width);
      if (folder) await page.screenshot({ path: folder + "/" + (path.split("/")[1] || "home") + width + ".png", fullPage: true });
      if (width === 375) {
        for (const link of await page.locator("a").evaluateAll(links => links.map(a => a.getAttribute("href")))) {
          const [url, id] = link.split("#");
          if (url) assert.ok(paths.slice(0,4).includes(url), "Unexpected link " + link);
          if (id && !url) assert.equal(await page.locator("#" + id).count(), 1);
        }
      }
    }
    console.log(width, "px passed on all routes");
  }
  await page.goto("/");
  await page.keyboard.press("Tab");
  assert.ok(await page.locator(".skip:focus").count());
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "main");
  await page.locator(".hero .button").click();
  await page.waitForURL("**/evidence/");
  const toggle = page.locator("#toggle");
  await toggle.focus();
  await page.keyboard.press("Enter");
  assert.equal(await toggle.getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Escape");
  assert.equal(await toggle.getAttribute("aria-expanded"), "false");
  await toggle.click();
  await page.locator('header a[href="/#theories"]').click();
  await page.waitForURL("**/#theories");
  for (const summary of await page.locator("summary").all()) {
    await summary.focus();
    await page.keyboard.press("Space");
    assert.equal(await summary.evaluate(s => s.parentElement.open), true);
    await page.keyboard.press("Enter");
  }
  await page.locator(".pitch .button").click();
  await page.waitForURL("**/shop/");
  await page.locator("footer a[href='/about/']").click();
  await page.waitForURL("**/about/");
  const plain = await browser.newPage({baseURL, javaScriptEnabled: false, viewport:{width:375,height:812}});
  await plain.goto("/");
  assert.ok(await plain.locator("#primary").isVisible());
  await plain.locator("summary").first().click();
  assert.ok(await plain.locator("details[open] p").isVisible());
  await plain.locator("header a[href='/shop/']").click();
  await plain.waitForURL("**/shop/");
  assert.ok(await plain.locator(".disclosure").isVisible());
  assert.deepEqual(errors, []);
  console.log("Navigation, keyboard, FAQ and no-JavaScript checks passed");
} finally {
  await browser.close();
}
