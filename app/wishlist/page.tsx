"use client";

import Link from "next/link";

import ProductCard from "@/components/shop/ProductCard";
import { products } from "@/components/data/products";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">My Wishlist</h1>
      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-gray-500">Tap the heart on any product to save it here.</p>
          <Link href="/shop" className="mt-6 inline-block rounded-lg bg-pink-600 px-6 py-3 font-semibold text-white">Browse products</Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  );
}
