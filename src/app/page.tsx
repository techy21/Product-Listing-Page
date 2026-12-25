import { connection } from "next/server";
import { ProductListing } from "@/components/product-listing";
import { getProducts } from "@/lib/products";

export default async function Home() {
  // Fetch on each request, not during the build.
  await connection();
  const products = await getProducts();

  if (products.length === 0) {
    return <p className="py-16 text-center">No products found</p>;
  }

  return <ProductListing products={products} />;
}
