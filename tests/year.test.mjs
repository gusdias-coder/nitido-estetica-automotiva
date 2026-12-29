import test from "node:test";
import assert from "node:assert/strict";
import {maxYear, validYear} from "../app/catalog.ts";

test("Ano do veículo é opcional e limitado ao próximo ano-modelo", () => {
  for (const input of ["","1886","2024",String(maxYear)]) assert.ok(validYear(input));
  for (const input of ["1","9999","1885","20a0",String(maxYear+1)]) assert.ok(!validYear(input));
});
