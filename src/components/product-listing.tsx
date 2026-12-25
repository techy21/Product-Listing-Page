"use client";

import { useRef, useState } from "react";
import { ProductGrid } from "@/components/product-grid";
import type { Product } from "@/types/product";

const ALL_CATEGORIES = "";

export function ProductListing({ products }: { products: Product[] }) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const selectRef = useRef<HTMLSelectElement>(null);

  const isFiltered = category !== ALL_CATEGORIES;
  const categories = [...new Set(products.map((product) => product.category))];
  const matchingProducts = isFiltered
    ? products.filter((product) => product.category === category)
    : products;

  function clearFilter() {
    setCategory(ALL_CATEGORIES);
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
          onChange={(event) => setCategory(event.target.value)}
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
      <ProductGrid products={matchingProducts} />
    </>
  );
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
