import { ProductTile } from "@/components/product-tile";
import { RichContent } from "@/components/rich-content";
import { GRID_CLASS_NAME } from "@/config/grid";
import type { GridItem } from "@/lib/grid-items";

export function ProductGrid({ items }: { items: GridItem[] }) {
  return (
    <ul className={GRID_CLASS_NAME}>
      {items.map((item) =>
        item.kind === "product" ? (
          <li key={`product-${item.product.id}`}>
            <ProductTile product={item.product} />
          </li>
        ) : (
          <li key={`content-${item.block.id}`} className="col-span-full">
            <RichContent block={item.block} />
          </li>
        ),
      )}
    </ul>
  );
}
