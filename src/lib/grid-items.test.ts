import assert from "node:assert/strict";
import { test } from "node:test";
import type { Product } from "@/types/product";
import type { RichContentBlock } from "@/types/rich-content";
import { buildGridItems, buildResponsiveGridItems } from "./grid-items.ts";

function makeProducts(count: number): Product[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    title: `Product ${index + 1}`,
    price: 10,
    category: "test",
    image: "https://example.com/image.png",
    rating: { rate: 4, count: 1 },
  }));
}

function makeBanner(afterRow: number): RichContentBlock {
  return {
    id: "banner",
    type: "promo-banner",
    afterRow,
    props: { title: "Test banner" },
  };
}

/** Returns how many products come before the banner, or -1 if there is none. */
function bannerPosition(options: {
  total: number;
  visibleCount: number;
  columns: number;
  afterRow: number;
}) {
  const items = buildGridItems({
    products: makeProducts(options.total),
    visibleCount: options.visibleCount,
    columns: options.columns,
    blocks: [makeBanner(options.afterRow)],
  });

  // The banner must never remove or reorder products.
  const productIds = items.flatMap((item) =>
    item.kind === "product" ? [item.product.id] : [],
  );
  const expectedCount = Math.min(options.total, options.visibleCount);
  assert.deepEqual(
    productIds,
    makeProducts(expectedCount).map((product) => product.id),
  );

  return items.findIndex((item) => item.kind === "content");
}

test("20 products, row 2: position 8 with 4 columns, 4 with 2 columns", () => {
  const options = { total: 20, visibleCount: 8, afterRow: 2 };

  assert.equal(bannerPosition({ ...options, columns: 4 }), 8);
  assert.equal(bannerPosition({ ...options, columns: 2 }), 4);
});

test("6 products, 4 columns, row 2: after the last product", () => {
  assert.equal(
    bannerPosition({ total: 6, visibleCount: 8, columns: 4, afterRow: 2 }),
    6,
  );
});

test("20 products, 8 visible, 4 columns, row 3: no banner yet", () => {
  assert.equal(
    bannerPosition({ total: 20, visibleCount: 8, columns: 4, afterRow: 3 }),
    -1,
  );
});

test("20 products, 4 columns, row 2: still position 8 when more are visible", () => {
  const options = { total: 20, columns: 4, afterRow: 2 };

  assert.equal(bannerPosition({ ...options, visibleCount: 16 }), 8);
  assert.equal(bannerPosition({ ...options, visibleCount: 20 }), 8);
});

test("0 products: no banner", () => {
  assert.equal(
    bannerPosition({ total: 0, visibleCount: 8, columns: 4, afterRow: 2 }),
    -1,
  );
});

test("both layouts: one banner copy each, and every product once", () => {
  const items = buildResponsiveGridItems({
    products: makeProducts(20),
    visibleCount: 8,
    columns: { mobile: 2, desktop: 4 },
    blocks: [makeBanner(2)],
  });

  assert.deepEqual(
    items.map((item) =>
      item.kind === "product" ? item.product.id : item.layout,
    ),
    [1, 2, 3, 4, "mobile", 5, 6, 7, 8, "desktop"],
  );
});
