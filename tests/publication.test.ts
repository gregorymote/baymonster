import assert from "node:assert/strict";
import { test } from "node:test";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync, spawnSync } from "node:child_process";

test("the production archive and sitemap include only published records", (t) => {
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
    image: "../../assets/products/stitching.webp", imageAlt: "A stitched badge",
    imageDescription: "Dark stitching on fabric.", interpretation: "Test only.",
    ordinaryExplanation: "Embroidery.", credit: "Sample", permissionNote: "Private test note",
    publishedAt: "2026-12-13", featured: true, sortOrder: 1,
  };
  writeFileSync(join(dataDir, "test.json"), JSON.stringify(fixture));
  writeFileSync(join(dataDir, "draft.json"), JSON.stringify({
    ...fixture, id: "other", slug: "hidden", publicationStatus: "draft", image: null,
  }));
  const args = [resolve("node_modules/astro/bin/astro.mjs"), "build"];
  const env = { ...process.env, SITE_URL: "https://example.com", ALLOW_INDEXING: "true",
    SHOW_DRAFTS: "true", ENABLE_SALES: "false", ASTRO_TELEMETRY_DISABLED: "1" };
  execFileSync(process.execPath, args, { cwd, env, stdio: "inherit" });
  const read = (file: string) => readFileSync(join(cwd, "dist", file), "utf8");
  for (const file of ["index.html", "evidence/index.html", "sitemap.xml"]) {
    assert.match(read(file), /\/evidence\/test-record\//);
    assert.doesNotMatch(read(file), /\/evidence\/hidden\//);
  }
  assert.equal(existsSync(join(cwd, "dist/evidence/hidden")), false);
  const detail = read("evidence/test-record/index.html");
  assert.match(detail, /alt="A stitched badge"/);
  assert.match(detail, /canonical" href="https:\/\/example.com\/evidence\/test-record\//);
  assert.match(detail, /content="index, follow"/);
  assert.doesNotMatch(detail, /Private test note/);
  assert.doesNotMatch(read("sitemap.xml"), /404/);
  assert.match(read("404.html"), /noindex/);

  writeFileSync(join(dataDir, "test.json"), JSON.stringify({ ...fixture, permissionNote: undefined }));
  const incomplete = spawnSync(process.execPath, args, { cwd, env, encoding: "utf8" });
  assert.notEqual(incomplete.status, 0);
  assert.match(incomplete.stderr + incomplete.stdout, /test-record.*needs permissionNote/);
});
