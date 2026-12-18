import Image from "next/image";
import Link from "next/link";

import { categories, unsplash } from "@/lib/catalog";

const items = [
  ...categories.map((c) => ({ label: c.name, href: `/category/${c.slug}`, image: c.image })),
  { label: "Same Day", href: "/collection/same-day", image: unsplash("1591886960571-74d43a9d4166", 400) },
  { label: "Midnight", href: "/collection/midnight", image: unsplash("1559563362-c667ba5f5480", 400) },
  { label: "Birthday", href: "/occasion/birthday", image: unsplash("1464347744102-11db6282f854", 400) },
];

export default function CategoryCircles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="no-scrollbar flex gap-5 overflow-x-auto sm:justify-between">
        {items.map((item) => (
          <Link key={item.label} href={item.href} className="group flex w-20 shrink-0 flex-col items-center gap-2 sm:w-24">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-pink-100 transition group-hover:border-pink-500 sm:h-24 sm:w-24">
              <Image src={item.image} alt={item.label} fill sizes="96px" className="object-cover" />
            </div>
            <span className="text-center text-xs font-medium sm:text-sm">{item.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
