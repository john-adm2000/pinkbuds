import Link from "next/link";

import ProductCard from "./ProductCard";
import { Product } from "@/types/product";

type Props = {
  title: string;
  subtitle?: string;
  href?: string;
  products: Product[];
};

export default function ProductRail({ title, subtitle, href, products }: Props) {
  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </div>
        {href && (
          <Link href={href} className="shrink-0 rounded-lg border border-pink-600 px-4 py-1.5 text-sm font-semibold text-pink-600 hover:bg-pink-50">
            View All
          </Link>
        )}
      </div>

      <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2">
        {products.map((product) => (
          <div key={product.id} className="w-44 shrink-0 snap-start sm:w-56">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
