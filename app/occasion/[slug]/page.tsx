import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ListingPage from "@/components/shop/ListingPage";
import { products } from "@/components/data/products";
import { getOccasion, occasions } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return occasions.map((occasion) => ({ slug: occasion.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const occasion = getOccasion((await params).slug);
  return occasion ? { title: `${occasion.name} Flowers & Gifts` } : {};
}

export default async function OccasionPage({ params }: Props) {
  const occasion = getOccasion((await params).slug);

  if (!occasion) notFound();

  return (
    <ListingPage
      title={`${occasion.name} Flowers & Gifts`}
      description={`${occasion.blurb}. Handpicked flowers, cakes and gifts for ${occasion.name.toLowerCase()}, delivered across Delhi NCR.`}
      crumbs={[{ label: "Occasions" }, { label: occasion.name }]}
      products={products.filter((p) => p.occasions.includes(occasion.slug) && !p.addon)}
    />
  );
}
