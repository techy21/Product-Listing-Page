import type { Product } from "@/types/product";
import type { RichContentBlock } from "@/types/rich-content";

export type GridItem =
  | { kind: "product"; product: Product }
  | { kind: "content"; block: RichContentBlock };

export type GridLayout = "mobile" | "desktop";

export type ResponsiveGridItem =
  | { kind: "product"; product: Product }
  | { kind: "content"; block: RichContentBlock; layout: GridLayout };

type GridItemsOptions = {
  /** All matching products, not only the visible ones. */
  products: Product[];
  visibleCount: number;
  columns: number;
  blocks: RichContentBlock[];
};

/** Mixes the visible products with the content blocks that are reached. */
export function buildGridItems({
  products,
  visibleCount,
  columns,
  blocks,
}: GridItemsOptions): GridItem[] {
  if (products.length === 0) return [];

  const items: GridItem[] = products
    .slice(0, visibleCount)
    .map((product) => ({ kind: "product", product }));

  // Insert from the last row to the first, so earlier positions stay correct.
  const lastRowFirst = blocks
    .toSorted((a, b) => a.afterRow - b.afterRow)
    .reverse();

  for (const block of lastRowFirst) {
    // Use all matching products here, or the block would move while scrolling.
    const position = Math.min(block.afterRow * columns, products.length);

    if (position <= visibleCount) {
      items.splice(position, 0, { kind: "content", block });
    }
  }

  return items;
}

type ResponsiveGridItemsOptions = Omit<GridItemsOptions, "columns"> & {
  columns: Record<GridLayout, number>;
};

/**
 * Places each block once for mobile and once for desktop. CSS shows the right
 * copy, so the server does not need to know the screen width.
 */
export function buildResponsiveGridItems({
  columns,
  ...options
}: ResponsiveGridItemsOptions): ResponsiveGridItem[] {
  const mobileItems = buildGridItems({ ...options, columns: columns.mobile });
  const desktopItems = buildGridItems({ ...options, columns: columns.desktop });

  // Both lists have the same products, so walk through them together.
  const items: ResponsiveGridItem[] = [];
  let mobileIndex = 0;

  function addMobileContent() {
    for (; mobileIndex < mobileItems.length; mobileIndex++) {
      const item = mobileItems[mobileIndex];
      if (item.kind === "product") return;
      items.push({ ...item, layout: "mobile" });
    }
  }

  for (const item of desktopItems) {
    if (item.kind === "content") {
      items.push({ ...item, layout: "desktop" });
    } else {
      addMobileContent();
      items.push(item);
      mobileIndex++;
    }
  }
  addMobileContent();

  return items;
}
