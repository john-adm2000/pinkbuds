import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ListingPage from "@/components/shop/ListingPage";
import { products } from "@/components/data/products";
import { categories, getCategory } from "@/lib/catalog";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ type?: string }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return category ? { title: `${category.name} Delivery in Delhi NCR`, description: category.tagline } : {};
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { type } = await searchParams;
  const category = getCategory(slug);

  if (!category) notFound();

  return (
    <ListingPage
      title={`${category.name} Delivery in Delhi NCR`}
      description={category.tagline}
      crumbs={[{ label: category.name }]}
      products={products.filter((p) => p.category === category.slug)}
      initialType={type}
    />
  );
}
