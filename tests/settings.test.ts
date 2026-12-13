import { test } from "node:test";
import assert from "node:assert/strict";
import { publication, checkout, type Sale } from "../src/lib/settings.ts";

test("a production origin and explicit opt-in are both required for indexing", () => {
  for (const value of [undefined, "invalid", "http://example.com", "https://example.com/sub"]) {
    assert.deepEqual(publication(value, true, false), { origin: undefined, indexed: false });
  }
  const origin = "https://example.com";
  assert.deepEqual(publication(origin, true, true), { origin: undefined, indexed: false });
  assert.deepEqual(publication(origin, false, false), { origin, indexed: false });
  assert.deepEqual(publication(origin + "/", true, false), { origin, indexed: true });
});

test("only configured, available merchandise has a hosted checkout link", () => {
  const ready: Sale = { status: "available", price: 10, currency: "USD", checkoutUrl: "https://example.com/item" };
  assert.equal(checkout(ready, true), ready.checkoutUrl);
  assert.equal(checkout(ready, false), undefined);
  for (const change of [
    {status: "preview"}, {status: "sold-out"}, {price: undefined}, {price: -1}, {currency: "?"}
  ] as Partial<Sale>[]) assert.equal(checkout({...ready, ...change}, true), undefined);
  for (const checkoutUrl of [undefined, "https:", "https://", "/checkout", "http://example.com",
    "https:///example.com", "https://user@example.com", "https://example.com/not valid"]) {
    assert.equal(checkout({...ready, checkoutUrl}, true), undefined);
  }
});
