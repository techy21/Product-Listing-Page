import type { Product } from "@/types/product";

const DEFAULT_PRODUCTS_API_URL = "https://fakestoreapi.com/products";

export async function getProducts(): Promise<Product[]> {
  const url = process.env.PRODUCTS_API_URL || DEFAULT_PRODUCTS_API_URL;
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Products API returned status ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Products API did not return a list");
  }

  return uniqueById(data.map(toProduct));
}

/** Keeps the first item for each id, in the same order. */
export function uniqueById<T extends { id: number }>(items: T[]): T[] {
  const seenIds = new Set<number>();

  return items.filter((item) => {
    if (seenIds.has(item.id)) return false;
    seenIds.add(item.id);
    return true;
  });
}

/** Checks one API item and keeps only the fields we use. */
function toProduct(item: unknown): Product {
  if (!isProduct(item)) {
    throw new Error("Products API returned an invalid product");
  }

  const { id, title, price, category, image, rating } = item;

  return {
    id,
    title: title.trim(),
    price,
    category,
    image,
    rating: { rate: rating.rate, count: rating.count },
  };
}

function isProduct(value: unknown): value is Product {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.title === "string" &&
    typeof value.price === "number" &&
    typeof value.category === "string" &&
    typeof value.image === "string" &&
    isRecord(value.rating) &&
    typeof value.rating.rate === "number" &&
    typeof value.rating.count === "number"
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
