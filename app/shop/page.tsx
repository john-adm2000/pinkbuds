import type { Metadata } from "next";

import ListingPage from "@/components/shop/ListingPage";
import { products } from "@/components/data/products";
import { searchProducts } from "@/lib/productUtils";

export const metadata: Metadata = { title: "Shop All Flowers, Cakes & Gifts" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const results = searchProducts(q, products.filter((p) => !p.addon || q));

  return (
    <ListingPage
      key={q}
      title={q ? `Results for “${q}”` : "Shop All"}
      description={q ? `${results.length} products match your search.` : "Flowers, cakes, combos, plants and gifts delivered across Delhi NCR."}
      crumbs={[{ label: q ? "Search" : "Shop" }]}
      products={results}
    />
  );
}
