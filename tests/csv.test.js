import assert from "node:assert/strict";
import { test } from "node:test";
import { toCsv } from "../src/csv.js";

test("cells are separated by commas", () => {
  const rows = [["id", "name"], ["1", "Ada"]];

  const csv = toCsv(rows);

  assert.equal(csv, "id,name\n1,Ada");
});
