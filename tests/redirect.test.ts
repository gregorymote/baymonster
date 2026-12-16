import assert from "node:assert/strict";
import { test } from "node:test";
import redirect from "../scripts/redirect-www.mjs";

test("www redirects to HTTPS on the root domain and keeps the path and query", () => {
  for (const path of ["/", "/about/", "/evidence/the-waterline/?from=a%20b&x=1", "//example.com/"]) {
    for (const scheme of ["http", "https"]) {
      const response = redirect.fetch(new Request(`${scheme}://www.baymonster.org${path}`));
      assert.equal(response.status, 301);
      assert.equal(response.headers.get("location"), `https://baymonster.org${path}`);
    }
  }
});
