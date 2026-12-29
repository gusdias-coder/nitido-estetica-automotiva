import test from "node:test";
import assert from "node:assert/strict";
import {
  estimate,
  price,
  validDate,
  changeItem,
  initial,
  toggle,
  today,
} from "../app/catalog.ts";
test("SUV e PPF", () => {
  assert.equal(price(0, 2) + price(1, 2), 48000);
  assert.match(
    estimate({ ...initial, size: 2, items: [0, 1, 3] }),
    /Subtotal estimado.*480,00/,
  );
  assert.equal(estimate({ ...initial, size: 2, items: [3] }), "A consultar");
});
test("Remover proteção limpa peças", () => {
  assert.deepEqual(
    changeItem({ ...initial, items: [3], areas: [1] }, 3),
    initial,
  );
  assert.deepEqual(toggle(toggle([], 2), 2), []);
});
test("Data futura", () => {
  assert.ok(
    !validDate("2020-01-01") && !validDate(today()) && validDate("2099-01-01"),
  );
});
