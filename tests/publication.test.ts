import assert from "node:assert/strict";
import { test } from "node:test";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync, spawnSync } from "node:child_process";

test("the homepage and sitemap include only published records", (t) => {
  // Keep all fixture data, build output and environment settings isolated.
  const cwd = mkdtempSync(join(tmpdir(), "bay-monster-test-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const file of ["src", "public", "astro.config.mjs", "tsconfig.json", "package.json"]) {
    cpSync(file, join(cwd, file), { recursive: true });
  }
  symlinkSync(resolve("node_modules"), join(cwd, "node_modules"), "junction");
  const dataDir = join(cwd, "src/content/evidence");
  rmSync(dataDir, { recursive: true });
  mkdirSync(dataDir);
  const fixture = {
    id: "test", slug: "test-record", title: "Test record", publicationStatus: "published",
    image: "../../assets/crewnecks.webp", imageAlt: "A stitched badge",
    imageDescription: "Dark stitching on fabric.", interpretation: "Test only.",
    ordinaryExplanation: "Embroidery.", credit: "Sample", permissionNote: "Private test note",
    publishedAt: "2026-12-13", sortOrder: 1,
  };
  writeFileSync(join(dataDir, "test.json"), JSON.stringify(fixture));
  writeFileSync(join(dataDir, "draft.json"), JSON.stringify({
    ...fixture, id: "other", slug: "hidden", publicationStatus: "draft", image: null,
  }));
  const args = [resolve("node_modules/astro/bin/astro.mjs"), "build"];
  const env = { ...process.env, SITE_URL: "https://example.com", ALLOW_INDEXING: "true",
    EMAILOCTOPUS_FORM_ID: "00000000-0000-4000-8000-000000000000",
    SHOW_DRAFTS: "true", ASTRO_TELEMETRY_DISABLED: "1" };
  execFileSync(process.execPath, args, { cwd, env, stdio: "inherit" });
  const read = (file: string) => readFileSync(join(cwd, "dist", file), "utf8");
  for (const file of ["index.html", "sitemap.xml"]) {
    assert.match(read(file), /\/evidence\/test-record\//);
    assert.doesNotMatch(read(file), /\/evidence\/hidden\//);
  }
  assert.equal(existsSync(join(cwd, "dist/evidence/hidden")), false);
  assert.equal(existsSync(join(cwd, "dist/evidence/index.html")), false);
  assert.ok(!read("sitemap.xml").includes("https://example.com/evidence/</loc>"));
  assert.equal(existsSync(join(cwd, "dist/shop")), false);
  assert.ok(!read("sitemap.xml").includes("/shop/"));
  const home = read("index.html");
  const id = env.EMAILOCTOPUS_FORM_ID;
  assert.ok(home.includes(`src="https://eocampaign1.com/form/${id}.js"`));
  assert.ok(home.includes(`data-form="${id}"`));
  assert.doesNotMatch(home, /class="sample-fields"/);
  assert.doesNotMatch(read("about/index.html"), /eocampaign1/);
  assert.match(home, /only use your email.*unsubscribe at any time/);
  const detail = read("evidence/test-record/index.html");
  assert.match(detail, /alt="A stitched badge"/);
  assert.match(detail, /canonical" href="https:\/\/example.com\/evidence\/test-record\//);
  assert.match(detail, /content="index, follow"/);
  assert.doesNotMatch(detail, /Private test note/);
  assert.deepEqual(
    [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]),
    ["https://example.com/", "https://example.com/about/", "https://example.com/evidence/test-record/"],
  );
  assert.doesNotMatch(read("sitemap.xml"), /404/);
  assert.match(read("404.html"), /noindex/);

  writeFileSync(join(dataDir, "test.json"), JSON.stringify({ ...fixture, permissionNote: undefined }));
  const incomplete = spawnSync(process.execPath, args, { cwd, env, encoding: "utf8" });
  assert.notEqual(incomplete.status, 0);
  assert.match(incomplete.stderr + incomplete.stdout, /test-record.*needs permissionNote/);
});
