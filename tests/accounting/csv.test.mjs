import test from "node:test";
import assert from "node:assert/strict";
import { csvCell } from "../../src/lib/accounting/csv.ts";
test("escapes quotes, commas and empty values", () => {
  assert.equal(csvCell('a,"b"'), '"a,""b"""');
  assert.equal(csvCell(null), '""');
});
test("neutralizes spreadsheet formulas in user-controlled strings", () => {
  for (const value of ["=1+1", "+SUM(A1)", "-1+2", "@SUM(A1)", "  =1", "\tfoo", "\rfoo", "＝1"]) {
    assert.equal(csvCell(value), '"' + "'" + value + '"');
  }
});
test("preserves ordinary Arabic text and negative numeric values", () => {
  assert.equal(csvCell("الصندوق"), '"الصندوق"');
  assert.equal(csvCell(-12.5), '"-12.5"');
});
