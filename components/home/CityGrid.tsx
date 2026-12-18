import Link from "next/link";

import { cities } from "@/lib/delivery";

export default function CityGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">We Deliver Across Delhi NCR</h2>
      <p className="mt-1 text-sm text-gray-500">From our Gurugram studio to your loved one&apos;s doorstep</p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {cities.map((city) => (
          <Link key={city.slug} href={`/city/${city.slug}`} className="rounded-xl border border-pink-100 bg-pink-50/60 p-4 text-center transition hover:border-pink-400 hover:bg-pink-50">
            <p className="font-semibold text-gray-900">{city.name}</p>
            <p className="mt-1 text-xs text-gray-500">{city.areas.slice(0, 2).join(", ")} & more</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
