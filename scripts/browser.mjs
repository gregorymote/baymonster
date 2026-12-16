// Run against a local production preview with indexing off, using installed Chrome.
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
  await page.goto("/");
  const entries = await page.locator('#evidence a[href^="/evidence/"]').evaluateAll(links => links.map(link => link.pathname));
  const paths = ["/", "/about/", ...entries, "/not-a-real-page/"];
  for (const width of [375, 768, 1440, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      const response = await page.goto(path);
      assert.equal(response.status(), path === paths.at(-1) ? 404 : 200, path);
      if (path === "/" && await page.locator(".mailing-list .embed").count()) {
        const embed = page.locator(".mailing-list .embed");
        const email = embed.locator('input[type="email"]');
        await email.waitFor({ state: "visible", timeout: 15000 });
        assert.ok(await email.isEnabled());
        assert.ok(await embed.locator('input[type="submit"]').isVisible());
        // The provider replaces its script tag when the form loads.
        const id = (await response.text()).match(/data-form="([^"]+)"/)?.[1];
        assert.ok(id);
        assert.equal(await embed.locator("form").getAttribute("action"), "https://eocampaign1.com/form/" + id);
      }
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(img => { img.loading = "eager"; return img.decode(); }));
      });
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator("link[rel=canonical]").count(), 0);
      assert.match(await page.locator('meta[name=robots]').getAttribute("content"), /noindex/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path + " overflow at " + width);
      if (folder) await page.screenshot({ path: folder + "/" + (path.split("/").at(-2) || "home") + width + ".png", fullPage: true });
      if (width === 375) {
        for (const link of await page.locator("a").evaluateAll(links => links.map(a => a.getAttribute("href")))) {
          const [url, id] = link.split("#");
          if (url && !url.startsWith("https://")) assert.ok(paths.slice(0,-1).includes(url), "Unexpected link " + link);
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
  await page.waitForURL("**/#theories");
  assert.equal(await page.locator("#primary a").first().getAttribute("href"), "/#theories");
  assert.ok(await page.locator("#theories ~ #evidence").count());
  const theories = page.locator("#theories a.theory");
  const links = await theories.evaluateAll(items => items.map(a => a.pathname));
  assert.equal(links.length, 3);
  assert.equal(new Set(links).size, 3);
  for (const [i, path] of links.entries()) {
    const title = await theories.nth(i).locator("h3").textContent();
    await theories.nth(i).click();
    await page.waitForURL("**" + path);
    assert.equal(await page.locator(".reading h2").first().textContent(), title);
    const lens = page.locator(".evidence-photo .lens");
    assert.ok(await lens.isVisible());
    const ratio = await page.locator(".frame").evaluate(frame =>
      frame.querySelector(".lens img").clientWidth / frame.clientWidth);
    assert.ok(Math.abs(ratio - 8) < 0.1);
    await page.locator(".evidence-photo input").focus();
    await page.keyboard.press("Space");
    assert.ok(await lens.isHidden());
    await page.keyboard.press("Space");
    assert.ok(await lens.isVisible());
    await page.locator('.photo-record .actions a[href="/#theories"]').click();
    await page.waitForURL("**/#theories");
  }
  await page.locator(".hero .text-link").click();
  await page.waitForURL("**/#evidence");
  const cards = page.locator("#evidence a.card");
  assert.ok(await cards.count() >= 3);
  await cards.first().click();
  assert.ok(await page.locator(".photo-record .frame > img").isVisible());
  await page.locator('.photo-record .actions a[href="/#evidence"]').click();
  await page.waitForURL("**/#evidence");
  await page.locator(".clipping-link a").click();
  await page.waitForURL("**/evidence/the-bait-thief/");
  assert.ok(await page.locator(".clipping .story p").count() > 1);
  await page.locator(".actions a[href='/#evidence']").click();
  await page.waitForURL("**/#evidence");
  assert.ok(await page.locator("#evidence").isVisible());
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
  await page.locator("footer a[href='/#what-can-we-do']").click();
  await page.waitForURL("**/#what-can-we-do");
  assert.ok(await page.locator("#what-can-we-do img").isVisible());
  if (await page.locator(".sample-fields").count()) {
    assert.equal(await page.locator("#what-can-we-do a, #what-can-we-do form").count(), 0);
    assert.ok(await page.locator(".mailing-list input").isDisabled());
    assert.ok(await page.locator(".mailing-list button").isDisabled());
  }
  await page.locator("footer a[href='/about/']").click();
  await page.waitForURL("**/about/");
  await toggle.click();
  await page.locator('header a[href="/#evidence"]').click();
  await page.waitForURL("**/#evidence");
  await page.waitForFunction(() => Math.abs(document.querySelector("#evidence").getBoundingClientRect().top) < 5);
  const plain = await browser.newPage({baseURL, javaScriptEnabled: false, viewport:{width:375,height:812}});
  await plain.goto("/");
  assert.ok(await plain.locator("#primary").isVisible());
  await plain.locator("summary").first().click();
  assert.ok(await plain.locator("details[open] p").isVisible());
  await plain.locator("#theories a.theory").first().click();
  await plain.locator(".evidence-photo input").uncheck();
  assert.ok(await plain.locator(".overlay").isHidden());
  await plain.locator("header a[href='/#what-can-we-do']").click();
  await plain.waitForURL("**/#what-can-we-do");
  assert.ok(await plain.locator("#what-can-we-do img").isVisible());
  if (await plain.locator(".mailing-list .embed").count()) {
    assert.match(await plain.locator(".embed").innerText(), /JavaScript/);
  }
  assert.deepEqual(errors, []);
  console.log("Navigation, theories, photo overlays, keyboard, FAQ, crewnecks and no-JavaScript checks passed");
} finally {
  await browser.close();
}
