import { ProductTile } from "@/components/product-tile";
import { GRID_CLASS_NAME } from "@/config/grid";
import type { Product } from "@/types/product";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className={GRID_CLASS_NAME}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductTile product={product} />
        </li>
      ))}
    </ul>
  );
}
