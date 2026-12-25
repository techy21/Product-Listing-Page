import Image from "next/image";
import { TILE_IMAGE_SIZES } from "@/config/grid";
import type { Product } from "@/types/product";

// The API gives no currency. Canadian dollars is an assumption.
const priceFormatter = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
});

export function ProductTile({ product }: { product: Product }) {
  const { title, price, image, rating } = product;

  return (
    <article className="flex h-full flex-col gap-2 rounded-lg border border-gray-200 p-3 sm:p-4">
      <div className="relative aspect-square">
        <Image
          src={image}
          alt={title}
          fill
          sizes={TILE_IMAGE_SIZES}
          className="object-contain"
        />
      </div>
      <h2 className="line-clamp-2 text-sm font-medium sm:text-base">{title}</h2>
      <p className="font-semibold">{priceFormatter.format(price)}</p>
      <p className="text-sm text-gray-600">
        <span aria-hidden="true">
          ★ {rating.rate.toFixed(1)} ({rating.count})
        </span>
        <span className="sr-only">
          Rated {rating.rate} out of 5 from {rating.count} reviews
        </span>
      </p>
      <button
        type="button"
        aria-label={`Add to Cart: ${title}`}
        className="mt-auto cursor-pointer rounded bg-blue-700 px-3 py-2 text-sm font-medium text-white hover:bg-blue-800"
      >
        Add to Cart
      </button>
    </article>
  );
}
