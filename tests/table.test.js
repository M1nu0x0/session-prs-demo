import assert from "node:assert/strict";
import { test } from "node:test";
import { pages } from "../src/table.js";

test("45 rows at 20 a page make 3 pages", () => {
  const rows = Array.from({ length: 45 });

  const count = pages(rows, 20);

  assert.equal(count, 3);
});
