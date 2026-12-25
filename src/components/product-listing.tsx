"use client";

import { useEffect, useRef, useState } from "react";
import { ProductGrid } from "@/components/product-grid";
import { PAGE_SIZE } from "@/config/grid";
import { useColumnCount } from "@/hooks/use-column-count";
import { buildGridItems } from "@/lib/grid-items";
import type { Product } from "@/types/product";
import type { RichContentBlock } from "@/types/rich-content";

const ALL_CATEGORIES = "";

type ProductListingProps = {
  products: Product[];
  contentBlocks: RichContentBlock[];
};

export function ProductListing({
  products,
  contentBlocks,
}: ProductListingProps) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const selectRef = useRef<HTMLSelectElement>(null);
  const loadMoreRef = useRef<HTMLParagraphElement>(null);
  const columns = useColumnCount();

  const isFiltered = category !== ALL_CATEGORIES;
  const categories = [...new Set(products.map((product) => product.category))];
  const matchingProducts = isFiltered
    ? products.filter((product) => product.category === category)
    : products;
  const gridItems = buildGridItems({
    products: matchingProducts,
    visibleCount,
    columns,
    blocks: contentBlocks,
  });
  const hasMore = visibleCount < matchingProducts.length;

  // A new observer reports right away if the line is already on screen.
  // Starting one after each batch keeps loading on tall screens.
  useEffect(() => {
    const loadMoreLine = loadMoreRef.current;
    if (!hasMore || !loadMoreLine) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        setVisibleCount(visibleCount + PAGE_SIZE);
      }
    });

    observer.observe(loadMoreLine);
    return () => observer.disconnect();
  }, [hasMore, visibleCount, category]);

  function changeCategory(newCategory: string) {
    setCategory(newCategory);
    setVisibleCount(PAGE_SIZE);
  }

  function clearFilter() {
    changeCategory(ALL_CATEGORIES);
    // The button disappears, so move keyboard focus back to the menu.
    selectRef.current?.focus();
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <label htmlFor="category" className="font-medium">
          Category
        </label>
        <select
          id="category"
          ref={selectRef}
          value={category}
          onChange={(event) => changeCategory(event.target.value)}
          className="rounded border border-gray-400 bg-white px-3 py-2"
        >
          <option value={ALL_CATEGORIES}>All categories</option>
          {categories.map((name) => (
            <option key={name} value={name}>
              {capitalize(name)}
            </option>
          ))}
        </select>
        {isFiltered && (
          <button
            type="button"
            onClick={clearFilter}
            className="cursor-pointer rounded border border-gray-400 px-3 py-2 hover:bg-gray-100"
          >
            Clear filter
          </button>
        )}
      </div>
      <p role="status" className="mb-4 text-sm text-gray-600">
        {matchingProducts.length}{" "}
        {matchingProducts.length === 1 ? "product" : "products"}
      </p>
      <ProductGrid items={gridItems} />
      {hasMore ? (
        <p ref={loadMoreRef} className="py-8 text-center text-gray-600">
          Continue loading products
        </p>
      ) : (
        <p className="py-8 text-center text-gray-600">
          All matching products are shown
        </p>
      )}
    </>
  );
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
