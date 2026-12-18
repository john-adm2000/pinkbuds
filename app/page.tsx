import Link from "next/link";

import CategoryCircles from "@/components/home/CategoryCircles";
import CityGrid from "@/components/home/CityGrid";
import HeroCarousel from "@/components/home/HeroCarousel";
import OccasionGrid from "@/components/home/OccasionGrid";
import WhyUs from "@/components/home/WhyUs";
import ProductRail from "@/components/shop/ProductRail";
import { products } from "@/components/data/products";

const byCategory = (category: string) => products.filter((p) => p.category === category);

export default function Home() {
  return (
    <div className="bg-white">
      <HeroCarousel />
      <CategoryCircles />

      <ProductRail
        title="Best Sellers"
        subtitle="Our most-loved picks this week"
        href="/collection/bestsellers"
        products={products.filter((p) => p.bestseller)}
      />

      <OccasionGrid />

      <ProductRail
        title="Same Day Flower Delivery"
        subtitle="Order now, delivered today in Delhi NCR"
        href="/collection/same-day"
        products={byCategory("flowers").filter((p) => p.sameDay)}
      />

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-8 md:grid-cols-2">
        <Link href="/collection/midnight" className="rounded-2xl bg-gradient-to-br from-rose-700 to-pink-500 p-8 text-white">
          <p className="text-sm uppercase tracking-widest text-white/80">11 PM – 11:59 PM</p>
          <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold">Midnight Delivery</p>
          <p className="mt-2 text-white/90">Roses, cakes and combos to start their special day right.</p>
          <span className="mt-5 inline-block rounded-lg bg-white px-5 py-2 font-semibold text-pink-700">Shop Now</span>
        </Link>
        <Link href="/category/combos" className="rounded-2xl bg-gradient-to-br from-amber-100 to-pink-100 p-8">
          <p className="text-sm uppercase tracking-widest text-pink-700">Better together</p>
          <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold">Flowers + Cake Combos</p>
          <p className="mt-2 text-gray-600">Save up to 25% when you pair blooms with a fresh cake.</p>
          <span className="mt-5 inline-block rounded-lg bg-pink-600 px-5 py-2 font-semibold text-white">Explore Combos</span>
        </Link>
      </section>

      <ProductRail title="Cakes" subtitle="Freshly baked, eggless on request" href="/category/cakes" products={byCategory("cakes")} />
      <ProductRail title="Combos" subtitle="Flowers with cakes, chocolates & teddies" href="/category/combos" products={byCategory("combos")} />
      <ProductRail title="Plants & Gifts" subtitle="Gifts that last" href="/category/plants" products={[...byCategory("plants"), ...byCategory("gifts").filter((p) => !p.addon)]} />

      <CityGrid />
      <WhyUs />

      <section className="mx-auto max-w-7xl px-4 py-8 text-sm leading-7 text-gray-500">
        <h2 className="text-lg font-semibold text-gray-800">Online Flower Delivery in Gurugram & Delhi NCR</h2>
        <p className="mt-2">
          PinkBuds is a Gurugram-based florist delivering fresh flowers, cakes, plants and gifts across Delhi, Gurugram,
          Noida, Greater Noida, Ghaziabad and Faridabad. Choose from roses, lilies, tulips, sunflowers and mixed bouquets,
          pair them with a freshly baked cake, and pick a delivery slot that suits you — standard, fixed-time,
          early-morning or midnight. Every order is hand-tied by our florists on the day of delivery.
        </p>
      </section>
    </div>
  );
}
