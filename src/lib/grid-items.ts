import type { Product } from "@/types/product";
import type { RichContentBlock } from "@/types/rich-content";

export type GridItem =
  | { kind: "product"; product: Product }
  | { kind: "content"; block: RichContentBlock };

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
