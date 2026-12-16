import { test } from "node:test";
import assert from "node:assert/strict";
import { publication, httpsUrl } from "../src/lib/settings.ts";

test("a production origin and explicit opt-in are both required for indexing", () => {
  for (const value of [undefined, "invalid", "http://example.com", "https://example.com/sub"]) {
    assert.deepEqual(publication(value, true, false), { origin: undefined, indexed: false });
  }
  const origin = "https://example.com";
  assert.deepEqual(publication(origin, true, true), { origin: undefined, indexed: false });
  assert.deepEqual(publication(origin, false, false), { origin, indexed: false });
  assert.deepEqual(publication(origin + "/", true, false), { origin, indexed: true });
});

test("external links require a public HTTPS URL without credentials", () => {
  assert.equal(httpsUrl("https://example.com/list")?.href, "https://example.com/list");
  for (const url of [undefined, "https:", "https://", "/list", "http://example.com",
    "https:///example.com", "https://user@example.com", "https://example.com/not valid"]) {
    assert.equal(httpsUrl(url), undefined);
  }
});
