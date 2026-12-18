import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ListingPage from "@/components/shop/ListingPage";
import { products } from "@/components/data/products";
import { collections } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

const filters: Record<string, (p: (typeof products)[number]) => boolean> = {
  "same-day": (p) => p.sameDay,
  midnight: (p) => p.midnight,
  bestsellers: (p) => p.bestseller,
};

const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = getCollection((await params).slug);
  return collection ? { title: `${collection.name} in Delhi NCR`, description: collection.tagline } : {};
}

export default async function CollectionPage({ params }: Props) {
  const collection = getCollection((await params).slug);

  if (!collection) notFound();

  return (
    <ListingPage
      title={`${collection.name} in Delhi NCR`}
      description={collection.tagline}
      crumbs={[{ label: collection.name }]}
      products={products.filter((p) => !p.addon && filters[collection.slug](p))}
    />
  );
}
