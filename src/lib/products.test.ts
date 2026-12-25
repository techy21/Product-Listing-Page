import assert from "node:assert/strict";
import { test } from "node:test";
import { uniqueById } from "./products.ts";

test("uniqueById keeps the first product for each id, in the same order", () => {
  const products = [
    { id: 3, title: "first 3" },
    { id: 1, title: "first 1" },
    { id: 3, title: "second 3" },
    { id: 2, title: "first 2" },
    { id: 1, title: "second 1" },
  ];

  assert.deepEqual(uniqueById(products), [
    { id: 3, title: "first 3" },
    { id: 1, title: "first 1" },
    { id: 2, title: "first 2" },
  ]);
});
