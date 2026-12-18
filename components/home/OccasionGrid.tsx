import Image from "next/image";
import Link from "next/link";

import { occasions } from "@/lib/catalog";

export default function OccasionGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">Shop by Occasion</h2>
      <p className="mt-1 text-sm text-gray-500">Something special for every moment</p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
        {occasions.map((occasion) => (
          <Link key={occasion.slug} href={`/occasion/${occasion.slug}`} className="group relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src={occasion.image} alt={occasion.name} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 p-3 text-white sm:p-4">
              <p className="font-semibold sm:text-lg">{occasion.name}</p>
              <p className="text-xs text-white/80">{occasion.blurb}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
