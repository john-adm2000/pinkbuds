"use client";

import Link from "next/link";

import CartLineItem from "@/components/cart/CartLineItem";
import OrderSummary from "@/components/cart/OrderSummary";
import { deliveryGroups, useCart } from "@/context/CartContext";
import { isSlotExpired } from "@/lib/cartValidation";
import { formatDateKey, getShippingMethod } from "@/lib/delivery";
import { formatPrice } from "@/lib/productUtils";
import { useNow } from "@/lib/useNow";

export default function CartPage() {
  const { cart, subtotal } = useCart();
  const now = useNow();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-5xl">🛒</p>
        <h1 className="mt-4 text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-gray-500">Fresh flowers are just a few clicks away.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-lg bg-pink-600 px-6 py-3 font-semibold text-white hover:bg-pink-700">
          Start Shopping
        </Link>
      </div>
    );
  }

  const groups = deliveryGroups(cart, subtotal);
  const expired = new Set(now ? cart.filter((line) => isSlotExpired(line, now)).map((l) => l.lineId) : []);
  const pincodes = new Set(cart.map((line) => line.delivery.pincode));
  const blocked = expired.size > 0 || pincodes.size > 1;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">My Cart</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {pincodes.size > 1 && (
            <p className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Your cart has items for different pincodes ({[...pincodes].join(", ")}). Each order goes to one address — please remove items so they all share a pincode, and place a separate order for the rest.
            </p>
          )}

          {groups.map((group, index) => {
            const method = getShippingMethod(group.delivery.method);
            return (
              <section key={index} className="rounded-xl border bg-white px-5">
                <header className="flex flex-wrap items-center justify-between gap-2 border-b py-3 text-sm">
                  <span>
                    <strong>Delivery {index + 1}:</strong> {formatDateKey(group.delivery.date)} · {method.name} · {group.delivery.slot}
                  </span>
                  <span className="text-gray-500">
                    {group.delivery.city} {group.delivery.pincode} · {group.charge === 0 ? "Free delivery" : `Delivery ${formatPrice(group.charge)}`}
                  </span>
                </header>
                <div className="divide-y">
                  {group.lines.map((line) => (
                    <CartLineItem key={line.lineId} line={line} expired={expired.has(line.lineId)} />
                  ))}
                </div>
              </section>
            );
          })}

          <Link href="/shop" className="inline-block text-sm font-semibold text-pink-600 hover:underline">
            ← Continue shopping
          </Link>
        </div>

        <OrderSummary>
          {blocked ? (
            <button disabled className="mt-5 w-full cursor-not-allowed rounded-lg bg-gray-300 py-3.5 font-semibold text-white">
              Fix cart issues to continue
            </button>
          ) : (
            <Link href="/checkout" className="mt-5 block w-full rounded-lg bg-pink-600 py-3.5 text-center font-semibold text-white hover:bg-pink-700">
              Proceed to Checkout
            </Link>
          )}
        </OrderSummary>
      </div>
    </div>
  );
}
