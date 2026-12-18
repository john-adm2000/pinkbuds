import Image from "next/image";
import Link from "next/link";

import WishlistButton from "./WishlistButton";
import { formatPrice } from "@/lib/productUtils";
import { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-pink-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.bestseller && (
          <span className="absolute left-2 top-2 rounded bg-amber-400 px-2 py-0.5 text-[11px] font-bold text-gray-900">
            BESTSELLER
          </span>
        )}
        <WishlistButton productId={product.id} className="absolute right-2 top-2" />
      </div>

      <div className="p-3">
        <h3 className="line-clamp-1 text-sm font-medium text-gray-800 group-hover:text-pink-600 sm:text-base">
          {product.name}
        </h3>

        <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <span className="font-bold text-gray-900">{formatPrice(product.price)}</span>
          <span className="text-xs text-gray-400 line-through">{formatPrice(product.oldPrice)}</span>
          <span className="text-xs font-semibold text-green-600">{product.discount}</span>
        </div>

        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="rounded bg-green-600 px-1.5 py-0.5 font-semibold text-white">
            {product.rating} ★
          </span>
          <span className="text-gray-500">
            {product.sameDay ? "Earliest: Today" : "Earliest: Tomorrow"}
          </span>
        </div>
      </div>
    </Link>
  );
}
