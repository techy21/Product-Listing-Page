import { ProductTile } from "@/components/product-tile";
import { RichContent } from "@/components/rich-content";
import { GRID_CLASS_NAME, LAYOUT_CLASS_NAMES } from "@/config/grid";
import type { ResponsiveGridItem } from "@/lib/grid-items";

export function ProductGrid({ items }: { items: ResponsiveGridItem[] }) {
  return (
    <ul className={GRID_CLASS_NAME}>
      {items.map((item) =>
        item.kind === "product" ? (
          <li key={`product-${item.product.id}`}>
            <ProductTile product={item.product} />
          </li>
        ) : (
          <li
            key={`content-${item.block.id}-${item.layout}`}
            className={`col-span-full ${LAYOUT_CLASS_NAMES[item.layout]}`}
          >
            <RichContent block={item.block} />
          </li>
        ),
      )}
    </ul>
  );
}
