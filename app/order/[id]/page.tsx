"use client";

import { use } from "react";
import Link from "next/link";

import OrderDetails from "@/components/checkout/OrderDetails";
import { ordersStore } from "@/lib/orders";
import { usePersistentStore } from "@/lib/storage";

export default function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const orders = usePersistentStore(ordersStore);
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Order not found</h1>
        <p className="mt-2 text-gray-500">We couldn&apos;t find order {id} on this device.</p>
        <Link href="/track-order" className="mt-6 inline-block font-semibold text-pink-600">Track an order</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8 text-center">
        <p className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">✓</p>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">Thank you, {order.sender.name.split(" ")[0]}!</h1>
        <p className="mt-2 text-gray-600">
          Your order <strong>{order.id}</strong> is confirmed. We&apos;ve sent the details to {order.sender.email}.
        </p>
      </div>

      <OrderDetails order={order} />

      <div className="mt-8 text-center">
        <Link href="/" className="rounded-lg bg-pink-600 px-6 py-3 font-semibold text-white hover:bg-pink-700">Continue Shopping</Link>
      </div>
    </div>
  );
}
