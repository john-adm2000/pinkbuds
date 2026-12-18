import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ListingPage from "@/components/shop/ListingPage";
import { products } from "@/components/data/products";
import { cities, getCity } from "@/lib/delivery";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCity((await params).slug);
  return city
    ? {
        title: `Online Flower Delivery in ${city.name}`,
        description: `Send fresh flowers, cakes and gifts to ${city.name} with same-day and midnight delivery from PinkBuds.`,
      }
    : {};
}

export default async function CityPage({ params }: Props) {
  const city = getCity((await params).slug);

  if (!city) notFound();

  return (
    <ListingPage
      title={`Flower Delivery in ${city.name}`}
      description={`Same-day, fixed-time and midnight delivery of flowers, cakes and gifts across ${city.name}, ${city.state}.`}
      crumbs={[{ label: "Cities" }, { label: city.name }]}
      products={products.filter((p) => !p.addon)}
    >
      <div className="mb-6 flex flex-wrap gap-2">
        <span className="text-sm text-gray-500">Popular areas:</span>
        {city.areas.map((area) => (
          <span key={area} className="rounded-full bg-pink-50 px-3 py-1 text-xs text-pink-700">{area}</span>
        ))}
      </div>
    </ListingPage>
  );
}
