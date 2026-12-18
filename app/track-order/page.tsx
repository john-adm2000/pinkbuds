"use client";

import { FormEvent, useState } from "react";

import OrderDetails from "@/components/checkout/OrderDetails";
import { normalizeMobile, Order, ordersStore } from "@/lib/orders";
import { site } from "@/lib/site";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [mobileInput, setMobileInput] = useState("");
  const [result, setResult] = useState<Order | null | undefined>(undefined);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const id = orderId.trim().toUpperCase();
    const mobile = normalizeMobile(mobileInput);
    setResult(ordersStore.get().find((o) => o.id === id && (o.sender.mobile === mobile || o.recipient.mobile === mobile)) ?? null);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold sm:text-3xl">Track your order</h1>
      <form onSubmit={submit} className="mt-6 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <input value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="Order ID (e.g. PB12345678)" aria-label="Order ID" className="rounded-lg border px-4 py-3 outline-none focus:border-pink-500" />
        <input value={mobileInput} onChange={(e) => setMobileInput(e.target.value.replace(/[^\d+ ]/g, "").slice(0, 16))} placeholder="Mobile number" aria-label="Mobile number" inputMode="tel" className="rounded-lg border px-4 py-3 outline-none focus:border-pink-500" />
        <button className="rounded-lg bg-pink-600 px-6 py-3 font-semibold text-white hover:bg-pink-700">Track</button>
      </form>

      {result === null && (
        <p className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
          We couldn&apos;t find that order. Check the details or call us on {site.phone}.
        </p>
      )}
      {result && <div className="mt-8"><OrderDetails order={result} /></div>}
    </div>
  );
}
